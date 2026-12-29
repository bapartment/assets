// Meta(페이스북·인스타그램) 커머스 카탈로그 피드를 만든다 → meta/catalog.csv (CSV, UTF-8 BOM 없음)
// - 원본은 아임웹이 만드는 sophilo.co/feed/facebook.cm. 카탈로그가 이미 이 피드의 상품 ID(105, 105샴페인 골드 …)로
//   연동돼 있어 ID·컬러 변형·가격·재고는 그대로 쓰고, 나머지를 정리한다.
// - 아임웹 피드는 숨김·테스트 상품까지 전부 내보낸다 → 네이버 EP와 같은 기준으로 거른다
//   (sitemap.xml에 있고, 카테고리에 속하고, 이름에 test·테스트가 없고, 판매 중지가 아닌 상품만).
// - 아임웹 상품 설명에는 화면 표시 규칙(<상품 설명>, [[01 컬러]], [image-start]… 등)이 섞여 있어
//   그대로 보내면 Meta에 그 글자가 노출된다 → DESCRIPTIONS의 정리된 문안을 쓰고, 없는 상품은 원문에서 자동 추출한다.
// - 상품이 0개이거나 필수 칸이 비면 파일을 쓰지 않고 실패(exit 1)한다 → 기존 피드가 그대로 남는다.
//
// 사용: node scripts/meta-catalog.mjs [출력경로]
// 커머스 관리자의 기존 데이터 소스(facebook.cm) 피드 URL을 https://bapartment.github.io/assets/meta/catalog.csv로 바꿔 쓴다.
import fs from 'node:fs'
import path from 'node:path'

const SITE = 'https://sophilo.co'
const SOURCE = `${SITE}/feed/facebook.cm`
const OUT = process.argv[2] || 'meta/catalog.csv'
const BRAND = 'SOPHILO'
const UA = 'Mozilla/5.0 (compatible; sophilo-meta-catalog/1.0)'

const COLUMNS = [
  'id', 'item_group_id', 'title', 'description', 'availability', 'condition', 'price', 'sale_price',
  'link', 'image_link', 'additional_image_link', 'brand', 'google_product_category', 'product_type',
  'color', 'material', 'gender', 'age_group',
]
const REQUIRED = ['id', 'title', 'description', 'availability', 'condition', 'price', 'link', 'image_link', 'brand']

// 쇼핑몰 카테고리(브레드크럼) → 구글 상품 카테고리 ID. 새 카테고리가 생기면 여기에 추가한다 (없으면 실패)
const GOOGLE_CATEGORY = {
  Necklaces: '196', // Apparel & Accessories > Jewelry > Necklaces
  Bracelets: '191', // Apparel & Accessories > Jewelry > Bracelets
  Pendants: '192', // Apparel & Accessories > Jewelry > Charms & Pendants
}

// Meta 노출용 상품 설명 (상품번호 → 문안). 아임웹 상세 설명 원문을 옮겨 정리한 것이라
// 소재·치수·스톤·배송 조건이 바뀌면 여기도 같이 고친다. 없는 상품은 원문에서 자동 추출한다
// 메타는 굵은 글씨·태그를 못 써서 [소제목]과 빈 줄로만 구분한다
const METAL = ['소재', '14K 솔리드 골드', '옐로 골드 · 샴페인 골드']
const STONES = [
  '스톤',
  '랩그로운 다이아몬드 VVS1 (감정서 동봉)',
  '- 라운드 0.2ct',
  '- 프린세스 0.18ct',
  '천연석',
  '- 그린 사파이어 · 그린 투어말린 · 블루 사파이어',
]
const PENDANT_ONLY = ['구성', '펜던트 단품 (체인 미포함)']
const SERVICE = ['보증 및 배송', '제품 보증서 포함', '구매 후 1년 제조 결함 무상 수선', '전 제품 무료 배송']
// 설명 끝 여백. 끝의 빈 줄은 수집할 때 잘릴 수 있어 눈에 안 보이는 글자(U+2800)를 한 줄씩 둔다
const TAIL_SPACE = '\n\u2800\n\u2800'

// 소개 문단들과 [소제목, ...줄] 묶음들을 설명 한 덩어리로 만든다
const describe = (intro, ...sections) =>
  [...intro, ...sections.map(([title, ...lines]) => [`[${title}]`, ...lines].join('\n'))].join('\n\n')

const DESCRIPTIONS = {
  105: describe(
    [
      '14K 솔리드 골드 커스텀 이니셜 목걸이.',
      '알파벳 레터 펜던트와 스톤 펜던트를 골라 조합해 나만의 의미를 담는 소필로 킵세이크 컬렉션 네크리스입니다.',
    ],
    METAL,
    ['체인', '링크 체인 또는 박스 체인', '길이 45cm (40cm · 42cm 위치에 조절 고리)'],
    ['기본 구성', '체인 + 레터 펜던트 1개', '스톤 펜던트는 선택 추가', '옵션에 따라 가격이 달라집니다'],
    STONES,
    SERVICE,
  ),
  104: describe(
    [
      '14K 솔리드 골드 커스텀 이니셜 팔찌.',
      '알파벳 레터 펜던트와 스톤 펜던트를 골라 조합해 나만의 의미를 담는 소필로 킵세이크 컬렉션 브레이슬릿입니다.',
    ],
    METAL,
    ['체인', '링크 체인 또는 박스 체인', '길이 17cm (16cm 위치에 조절 고리)'],
    ['기본 구성', '체인 + 레터 펜던트 1개', '스톤 펜던트는 선택 추가', '옵션에 따라 가격이 달라집니다'],
    STONES,
    SERVICE,
  ),
  103: describe(
    [
      '14K 솔리드 골드 알파벳 이니셜 펜던트.',
      '나의 이니셜, 소중한 사람의 이름 첫 글자를 골라 킵세이크 네크리스·브레이슬릿이나 가지고 있는 체인에 더하는 단품 펜던트입니다.',
    ],
    METAL,
    ['크기', '약 6×10mm, 고리 내경 약 3.5mm', '개당 약 0.24g (알파벳에 따라 다름)'],
    PENDANT_ONLY,
    SERVICE,
  ),
  102: describe(
    [
      '14K 솔리드 골드 스톤 펜던트.',
      '컷과 컬러가 다른 랩그로운 다이아몬드와 천연석 중에서 골라 킵세이크 네크리스·브레이슬릿이나 가지고 있는 체인에 더하는 단품 펜던트입니다.',
    ],
    METAL,
    STONES,
    ['크기', '고리 내경 약 3.5mm', '금 중량 개당 약 0.18g (스톤 제외)'],
    PENDANT_ONLY,
    SERVICE,
  ),
}

const fail = (msg) => {
  console.error(`✖ ${msg}`)
  process.exit(1)
}

// 주소를 받아 본문 텍스트를 돌려준다 (실패 시 1회 재시도)
async function fetchText(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return await res.text()
    } catch (e) {
      if (attempt >= 2) fail(`${url} 요청 실패: ${e.message}`)
      await new Promise((r) => setTimeout(r, 3000))
    }
  }
}

// RFC 4180 CSV 문자열을 행 배열(문자열 배열의 배열)로 파싱한다
function parseCsv(text) {
  const rows = []
  let row = []
  let field = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') (field += '"'), i++
      else if (c === '"') quoted = false
      else field += c
    } else if (c === '"') quoted = true
    else if (c === ',') row.push(field), (field = '')
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++
      row.push(field), rows.push(row), (row = []), (field = '')
    } else field += c
  }
  if (field || row.length) row.push(field), rows.push(row)
  return rows.filter((r) => r.some((v) => v !== ''))
}

// 값 하나를 CSV 칸으로 감싼다 (쉼표·따옴표·줄바꿈이 있으면 따옴표로)
const csvCell = (v) => {
  const s = String(v ?? '')
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

// HTML 엔티티를 글자로 바꾼다
const decode = (s) =>
  String(s ?? '')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&middot;/g, '·')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/&times;/g, '×')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&amp;/g, '&')

// 한 줄 텍스트로 정리 (태그 제거, 공백 하나로)
const oneLine = (s) => decode(String(s ?? '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()

// DESCRIPTIONS에 없는 상품용: 아임웹 설명 원문에서 <상품 설명> 부분만 뽑아 평문으로 만든다
function autoDescription(raw) {
  const text = decode(raw)
    .replace(/\[([a-z-]+)-start\][\s\S]*?\[\1-end\]/g, ' ') // 화면 표시용 데이터 블록
    .replace(/<br\s*\/?>/gi, '\n')
  const sections = {}
  let current = ''
  for (const part of text.split(/(<[^<>]{1,30}>)/)) {
    const head = /^<([^<>]+)>$/.exec(part)
    if (head) current = head[1].replace(/\*/g, '').trim()
    else sections[current] = (sections[current] ?? '') + part
  }
  // 문장 끝 마침표 뒤에 공백 없이 붙은 다음 문장을 줄바꿈으로 떼고, [[소제목]]은 지운다
  const tidy = (s) =>
    (s ?? '')
      .replace(/\[\[[^\]]*\]\]/g, '\n')
      .replace(/([다요]\.)(?=\S)/g, '$1\n')
      .split('\n')
      .map((l) => l.replace(/\s+/g, ' ').trim())
      .filter(Boolean)
      .join('\n')
  // <소재 및 제품 정보>는 화면에서 표로 그려지는 칸이라 평문으로 옮기면 라벨과 값이 붙는다 → <상품 설명>만 쓴다
  return tidy(sections['상품 설명'])
}

// 페이지의 JSON-LD 블록을 전부 파싱해 @type별로 모은다
function readJsonLd(html) {
  const out = {}
  for (const m of html.matchAll(/<script type=['"]application\/ld\+json['"]>([\s\S]*?)<\/script>/g)) {
    try {
      const d = JSON.parse(m[1])
      ;(out[d['@type']] ??= []).push(d)
    } catch {
      /* 다른 위젯의 깨진 JSON-LD는 무시 */
    }
  }
  return out
}

// 상세 페이지 갤러리의 원본 사진 주소. JSON-LD의 사진은 아임웹이 600×600으로 잘라 둔 썸네일이라 쓰지 않는다.
// 압축 주소(cdn-optimized)는 WebP로 나올 수 있어 원본 JPG 주소로 바꾼다
function readGallery(html) {
  return [...html.matchAll(/<img class="xzoom-gallery" src="([^"?]+)/g)].map((m) =>
    m[1].replace('://cdn-optimized.imweb.me/', '://cdn.imweb.me/'),
  )
}

// 상세 페이지에서 카탈로그에 넣을지와 카테고리·추가 이미지·SEO 제목을 읽는다. 뺄 상품이면 skip 사유를 돌려준다
function readDetail(html) {
  const ld = readJsonLd(html)
  const product = ld.Product?.[0]
  if (!product) return { skip: 'Product JSON-LD 없음' }
  const crumbs = (ld.BreadcrumbList ?? []).map((b) => b.itemListElement.map((x) => oneLine(x.name)))
  if (!crumbs.length) return { skip: '카테고리 미분류(숨김·테스트 상품)' }
  if (/\btest\b|테스트/i.test(product.name)) return { skip: '테스트 상품' }

  // 네이버 EP와 같은 규칙: 'All'·컬렉션이 아닌 분류(Necklaces 등)가 카테고리, 컬렉션은 상품 유형 뒤에 붙인다
  const mids = crumbs.map((c) => c[1]).filter(Boolean)
  const collection = mids.find((n) => /collection/i.test(n)) ?? ''
  const category = mids.find((n) => n !== 'All' && n !== collection) ?? ''

  const images = readGallery(html)
  if (!images.length) fail(`${oneLine(product.name)} 상세 페이지 갤러리에서 사진을 찾지 못함 (아임웹 마크업 변경 의심)`)
  return {
    category,
    collection,
    images,
    price: Math.round(Number(product.offers?.price)),
  }
}

// ---- 실행 ----
const source = parseCsv(await fetchText(SOURCE))
const header = source.shift()
if (!header?.includes('id') || !header.includes('item_group_id')) fail('facebook.cm 헤더 형식이 바뀜')
const items = source.map((r) => Object.fromEntries(header.map((h, i) => [h, (r[i] ?? '').trim()])))
if (!items.length) fail('facebook.cm에 상품이 없음')

const sitemap = await fetchText(`${SITE}/sitemap.xml`)
const listed = new Set([...sitemap.matchAll(/\/shop_view\/(\d+)/g)].map((m) => m[1]))

const details = {}
const rows = []
for (const item of items) {
  const idx = item.item_group_id
  if (!(idx in details)) {
    if (!listed.has(idx)) details[idx] = { skip: 'sitemap에 없음(숨김·삭제)' }
    else if (item.availability === 'discontinued') details[idx] = { skip: '판매 중지' }
    else details[idx] = readDetail(await fetchText(`${SITE}/shop_view/?idx=${idx}`))
    const d = details[idx]
    console.log(d.skip ? `- ${idx} 제외: ${d.skip} (${item.title})` : `✔ ${idx} ${item.title} [${d.category}]`)
  }
  const d = details[idx]
  if (d.skip) continue

  const gcat = GOOGLE_CATEGORY[d.category]
  if (!gcat) fail(`${idx} 카테고리 "${d.category}"의 구글 상품 카테고리가 GOOGLE_CATEGORY에 없음`)

  const won = (v) => {
    const n = Number(String(v).replace(/[^\d.]/g, ''))
    return n > 0 ? `${Math.round(n)} KRW` : ''
  }
  const price = won(item.price)
  const sale = won(item.sale_price)
  // 상세 페이지 판매가와 피드 가격이 다르면 Meta가 상품을 거절할 수 있어 경고만 남긴다
  const listedPrice = Number.parseInt(sale || price, 10)
  if (d.price > 0 && listedPrice !== d.price) console.warn(`! ${item.id} 피드 가격 ${listedPrice} ≠ 상세 페이지 ${d.price}`)

  const image = item.image_link.replace(/^http:\/\//, 'https://')
  const extra = []
  for (const u of d.images) {
    if (u === image || extra.length >= 10 || [...extra, u].join(',').length > 2000) continue
    extra.push(u)
  }

  rows.push({
    id: item.id,
    item_group_id: idx,
    // 상품명은 아임웹 상품명 그대로 (영문, 예: Keepsake Letter Pendant)
    title: oneLine(item.title).slice(0, 150),
    description: `${(DESCRIPTIONS[idx] ?? autoDescription(item.description)).slice(0, 4900)}${TAIL_SPACE}`,
    availability: ['in stock', 'out of stock', 'preorder', 'available for order'].includes(item.availability)
      ? item.availability
      : 'out of stock',
    condition: 'new',
    price,
    sale_price: sale && sale !== price ? sale : '',
    link: `${SITE}/shop_view/?idx=${idx}`,
    image_link: image,
    additional_image_link: extra.join(','),
    brand: BRAND,
    google_product_category: gcat,
    product_type: [d.category, d.collection].filter(Boolean).join(' > '),
    color: oneLine(item.color),
    material: '14K Gold',
    gender: 'female',
    age_group: 'adult',
  })
}

if (!rows.length) fail('카탈로그에 넣을 상품이 0개')
for (const r of rows) {
  const missing = REQUIRED.filter((c) => !r[c])
  if (missing.length) fail(`${r.id} 필수 칸 누락: ${missing.join(', ')}`)
}

const body = [COLUMNS.join(','), ...rows.map((r) => COLUMNS.map((c) => csvCell(r[c])).join(','))].join('\n') + '\n'
fs.mkdirSync(path.dirname(OUT), { recursive: true })
fs.writeFileSync(OUT, body, 'utf8')
console.log(`→ ${OUT} (${rows.length}개 항목, ${new Set(rows.map((r) => r.item_group_id)).size}개 상품)`)
