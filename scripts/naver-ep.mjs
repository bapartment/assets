// 네이버 가격비교(쇼핑) 전체 EP를 만든다 → naver/ep.txt (TSV, UTF-8 BOM 없음)
// - 상품 목록은 sophilo.co/sitemap.xml의 shop_view 주소에서, 상품 정보는 각 상세 페이지의
//   schema.org Product·BreadcrumbList(JSON-LD)와 아임웹 initDetail 데이터에서 읽는다.
// - 카테고리에 속하지 않은 상품(숨김·테스트)과 품절 상품은 EP에서 뺀다.
// - 필수 컬럼이 하나라도 비거나 상품이 0개면 파일을 쓰지 않고 실패(exit 1)한다
//   → 기존 EP가 그대로 남고, GitHub 실패 알림 메일로 확인한다.
//
// 사용: node scripts/naver-ep.mjs [출력경로]
// 가이드: 네이버 가격비교 상품정보연동 포맷 제작 가이드 (EP 3.0)
import fs from 'node:fs'
import path from 'node:path'

const SITE = 'https://sophilo.co'
const OUT = process.argv[2] || 'naver/ep.txt'
const BRAND = '소필로'
const UA = 'Mozilla/5.0 (compatible; sophilo-naver-ep/1.0)'

// 헤더에 선언하는 컬럼 — 값이 없는 권장 컬럼은 빈 칸으로 둔다
const COLUMNS = [
  'id', 'title', 'price_pc', 'normal_price', 'link', 'image_link', 'add_image_link',
  'category_name1', 'category_name2', 'brand', 'search_tag',
  'review_count', 'satisfylevel', 'shipping',
]
// 네이버 노출용 상품명을 직접 정하는 상품 (상품번호 → 상품명). 없으면 SEO <title>로 자동 생성
// - 102: 2026-12-17 '랩다이아 천연석'을 넣어 변경. 옵션을 포괄하는 표현이라 네이버 상품명 규칙에 걸리면 '…14K 골드 펜던트'로 되돌린다
const TITLE_OVERRIDES = {
  102: '소필로 킵세이크 스톤 펜던트 14K 골드 랩다이아 천연석 펜던트',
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
  for (const t of new Set(keywords.split(',').map((s) => s.trim()).filter(Boolean))) {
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
  const { row, skip } = toRow(idx, await fetchText(`${SITE}/shop_view/?idx=${idx}`))
  if (skip) {
    console.log(`- ${idx} 제외: ${skip}`)
    continue
  }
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
