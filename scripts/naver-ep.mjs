// 네이버 가격비교(쇼핑) 전체 EP를 만든다 → naver/ep.txt (TSV, UTF-8 BOM 없음)
// - 상품 목록은 sophilo.co/sitemap.xml의 shop_view 주소에서, 상품 정보는 각 상세 페이지의
//   schema.org Product·BreadcrumbList(JSON-LD)와 아임웹 initDetail 데이터에서 읽는다.
// - 카테고리에 속하지 않은 상품(숨김·테스트)과 품절 상품은 EP에서 뺀다.
// - 대표 이미지는 원본(og:image)을 가운데 기준 정방형으로 잘라 naver/img/에 저장하고 그 주소를 쓴다.
//   아임웹 /thumbnail/ 이미지는 세로 사진의 위쪽만 남긴 정방형이라 제품이 아래로 쏠리거나 잘린다.
// - 필수 컬럼이 하나라도 비거나 상품이 0개면 파일을 쓰지 않고 실패(exit 1)한다
//   → 기존 EP가 그대로 남고, GitHub 실패 알림 메일로 확인한다.
//
// 사용: npm install --no-save sharp && node scripts/naver-ep.mjs [출력경로]
// 가이드: 네이버 가격비교 상품정보연동 포맷 제작 가이드 (EP 3.0)
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const SITE = 'https://sophilo.co'
const OUT = process.argv[2] || 'naver/ep.txt'
const IMG_DIR = path.join(path.dirname(OUT), 'img')
const IMG_BASE = 'https://bapartment.github.io/assets/naver/img'
const IMG_SIZE = 1000
const BRAND = '소필로'
const UA = 'Mozilla/5.0 (compatible; sophilo-naver-ep/1.0)'

// 헤더에 선언하는 컬럼 — 값이 없는 권장 컬럼은 빈 칸으로 둔다
const COLUMNS = [
  'id', 'title', 'price_pc', 'normal_price', 'link', 'image_link', 'add_image_link',
  'category_name1', 'category_name2', 'brand', 'search_tag',
  'review_count', 'satisfylevel', 'shipping',
]
// 네이버 노출용 상품명을 직접 정하는 상품 (상품번호 → 상품명). 없으면 SEO <title>로 자동 생성
// - 2026-12-29: 검색어(알파벳·이니셜 팔찌/목걸이·랩그로운 다이아몬드)를 넣어 4개 모두 직접 지정. 같은 단어는 반복하지 않는다
// - 102의 '랩그로운 다이아몬드 천연석'은 옵션을 포괄하는 표현이라 네이버 상품명 규칙에 걸리면 '…14K 골드 참'으로 되돌린다
const TITLE_OVERRIDES = {
  102: '소필로 킵세이크 스톤 펜던트 14K 골드 랩그로운 다이아몬드 천연석 참',
  103: '소필로 킵세이크 레터 펜던트 14K 골드 알파벳 이니셜 참',
  104: '소필로 킵세이크 브레이슬릿 14K 골드 체인 알파벳 이니셜 팔찌',
  105: '소필로 킵세이크 네크리스 14K 골드 체인 알파벳 이니셜 목걸이',
}

// 검색 태그를 직접 정하는 상품 (최대 10개, '|'로 이은 길이 100자 이내). 없으면 페이지 keywords로 자동 생성
const TAG_OVERRIDES = {
  102: ['랩그로운다이아몬드', '랩다이아펜던트', '천연석펜던트', '사파이어펜던트', '14K펜던트', '목걸이펜던트', '팔찌참', '킵세이크', '소필로', 'SOPHILO'],
  103: ['이니셜펜던트', '알파벳펜던트', '레터펜던트', '이니셜참', '14K펜던트', '목걸이펜던트', '팔찌참', '킵세이크', '소필로', 'SOPHILO'],
  104: ['이니셜팔찌', '알파벳팔찌', '레터팔찌', '14K팔찌', '골드팔찌', '체인팔찌', '커스텀팔찌', '킵세이크', '소필로', 'SOPHILO'],
  105: ['이니셜목걸이', '알파벳목걸이', '레터목걸이', '14K목걸이', '골드목걸이', '체인목걸이', '커스텀목걸이', '킵세이크', '소필로', 'SOPHILO'],
}

const REQUIRED = ['id', 'title', 'price_pc', 'link', 'image_link', 'category_name1', 'shipping']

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

// 상세 페이지의 원본 대표 이미지를 가운데 기준 정방형 JPG로 저장하고 공개 주소를 돌려준다.
// 파일명에 원본 파일명을 넣어, 아임웹에서 사진을 바꾸면 주소도 바뀌고 안 바뀌면 다시 만들지 않는다
async function squareImage(idx, html) {
  const src = /<meta[^>]*property=["']og:image["'][^>]*content=["']([^"'?]+)/.exec(html)?.[1]
  const name = /\/upload\/[^/]+\/(\w+)\.(?:jpe?g|png|webp)$/i.exec(src ?? '')?.[1]
  if (!name) fail(`${idx} 원본 대표 이미지(og:image)를 찾지 못함`)
  const file = `${idx}-${name}.jpg`
  const out = path.join(IMG_DIR, file)
  if (!fs.existsSync(out)) {
    try {
      const res = await fetch(`${src}?w=1920`, { headers: { 'User-Agent': UA } })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const jpg = await sharp(Buffer.from(await res.arrayBuffer()))
        .rotate()
        .resize(IMG_SIZE, IMG_SIZE, { fit: 'cover', position: 'centre' })
        .flatten({ background: '#fff' })
        .jpeg({ quality: 88 })
        .toBuffer()
      fs.mkdirSync(IMG_DIR, { recursive: true })
      fs.writeFileSync(out, jpg)
    } catch (e) {
      fail(`${idx} 대표 이미지 생성 실패: ${e.message}`)
    }
  }
  return `${IMG_BASE}/${file}`
}

// HTML 엔티티·태그를 걷어내고 EP에 금지된 탭·줄바꿈 등 제어문자를 공백 하나로 정리
const clean = (s) =>
  String(s ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/[\u0000-\u001f\u007f ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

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

// 상세 페이지 하나를 EP 한 행(컬럼명 → 값)으로 바꾼다. EP에서 뺄 상품이면 null과 사유를 돌려준다
function toRow(idx, html) {
  const ld = readJsonLd(html)
  const product = ld.Product?.[0]
  if (!product) return { skip: 'Product JSON-LD 없음' }

  const crumbs = (ld.BreadcrumbList ?? []).map((b) => b.itemListElement.map((x) => clean(x.name)))
  if (!crumbs.length) return { skip: '카테고리 미분류(숨김·테스트 상품)' }
  if (/\btest\b|테스트/i.test(product.name)) return { skip: '테스트 상품' }

  const offer = product.offers ?? {}
  const soldout = /"is_soldout":true/.test(html) || !/InStock/.test(offer.availability ?? '')
  if (soldout) return { skip: '품절' }

  // 쇼핑몰 카테고리: 'All'·컬렉션이 아닌 분류(Necklaces 등)를 대분류로, 컬렉션을 중분류로
  const mids = crumbs.map((c) => c[1]).filter(Boolean)
  const collection = mids.find((n) => /collection/i.test(n)) ?? ''
  const category = mids.find((n) => n !== 'All' && n !== collection) ?? collection

  // 상품명: SEO용 <title>의 "킵세이크 네크리스 | 14K 골드 목걸이" 부분 + 브랜드
  const pageTitle = clean(/<title>([\s\S]*?)<\/title>/.exec(html)?.[1])
  const titleBody = pageTitle.split('|').slice(0, -1).map((s) => s.trim()).filter(Boolean).join(' ')
  const title = (TITLE_OVERRIDES[idx] ?? `${BRAND} ${titleBody || clean(product.name)}`).slice(0, 100)

  const price = Math.round(Number(offer.price))
  const strike = Math.round(Number(offer.priceSpecification?.price))
  const images = (product.image ?? []).map((u) => u.trim()).filter((u) => /^https:\/\//.test(u))
  const addImages = []
  for (const u of images.slice(1, 11)) {
    if ([...addImages, u].join('|').length > 2000) break
    addImages.push(u)
  }

  const keywords = clean(/<meta name='keywords' content='([^']*)'/.exec(html)?.[1])
  const tags = []
  for (const t of new Set(TAG_OVERRIDES[idx] ?? keywords.split(',').map((s) => s.trim()).filter(Boolean))) {
    if (tags.length >= 10 || [...tags, t].join('|').length > 100) break
    tags.push(t)
  }

  const rating = product.aggregateRating
  const reviews = Number(rating?.reviewCount ?? 0)

  // 배송비: 상품에 연결된 배송 템플릿의 기본 배송비 (무료면 0)
  const shippingLd = (ld.OnlineStore?.[0]?.hasShippingService?.shippingConditions ?? [])[0]
  const shipping = shippingLd?.shippingRate?.value

  return {
    row: {
      id: String(idx),
      title,
      price_pc: price > 0 ? String(price) : '',
      normal_price: strike > price ? String(strike) : '',
      link: `${SITE}/shop_view/?idx=${idx}`,
      image_link: images[0] ?? '',
      add_image_link: addImages.join('|'),
      category_name1: category.slice(0, 50),
      category_name2: collection && collection !== category ? collection.slice(0, 50) : '',
      brand: BRAND,
      search_tag: tags.join('|'),
      review_count: reviews > 0 ? String(reviews) : '',
      satisfylevel: reviews > 0 ? Number(rating.ratingValue).toFixed(2) : '',
      shipping: Number.isInteger(shipping) ? String(shipping) : '',
    },
  }
}

const sitemap = await fetchText(`${SITE}/sitemap.xml`)
const ids = [...new Set([...sitemap.matchAll(/\/shop_view\/(\d+)/g)].map((m) => Number(m[1])))].sort((a, b) => a - b)
if (!ids.length) fail('sitemap.xml에서 상품을 찾지 못함')

const rows = []
for (const idx of ids) {
  const html = await fetchText(`${SITE}/shop_view/?idx=${idx}`)
  const { row, skip } = toRow(idx, html)
  if (skip) {
    console.log(`- ${idx} 제외: ${skip}`)
    continue
  }
  if (row.image_link) row.image_link = await squareImage(idx, html)
  const missing = REQUIRED.filter((c) => !row[c])
  if (missing.length) fail(`${idx} 필수 컬럼 누락: ${missing.join(', ')}`)
  console.log(`✔ ${idx} ${row.title} ${row.price_pc}원`)
  rows.push(row)
}
if (!rows.length) fail('EP에 넣을 상품이 0개')

const lines = [COLUMNS.join('\t'), ...rows.map((r) => COLUMNS.map((c) => clean(r[c])).join('\t'))]
const body = lines.join('\n') + '\n'
fs.mkdirSync(path.dirname(OUT), { recursive: true })
fs.writeFileSync(OUT, body, 'utf8')
console.log(`→ ${OUT} (${rows.length}개 상품)`)
