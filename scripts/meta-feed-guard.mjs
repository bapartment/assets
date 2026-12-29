// Meta 카탈로그의 데이터 소스 주소가 아임웹 기본 피드(facebook.cm)로 돌아가 있으면 우리 피드로 되돌린다.
// - 주소가 맞으면 조회만 하고 끝낸다. 다르면 주소를 바꾸고, 바뀌었는지 다시 읽어 확인한 뒤 바로 가져오게 한다.
// - 전체 교체 방식이라 우리 피드에 없는 상품(테스트·구버전)은 카탈로그에서 빠진다.
//   그래서 바꾸기 전에 우리 피드가 정상인지 먼저 확인한다 (빈 파일로 카탈로그를 비우는 일 방지).
// - 기본 데이터 소스가 둘 이상이면 어느 것을 고칠지 추측하지 않고 실패한다 → META_FEED_ID로 지정한다.
//
// 환경변수: META_CATALOG_TOKEN(catalog_management 권한의 시스템 사용자 토큰), META_CATALOG_ID, META_FEED_ID(선택)
// API 문서: https://developers.facebook.com/docs/marketing-api/reference/product-feed
import fs from 'node:fs'

const FEED_URL = 'https://bapartment.github.io/assets/meta/catalog.csv'
const GRAPH = process.env.META_GRAPH_BASE || 'https://graph.facebook.com/v27.0' // 덮어쓰기는 로컬 시험용
const TOKEN = process.env.META_CATALOG_TOKEN
const CATALOG_ID = process.env.META_CATALOG_ID
const FEED_ID = process.env.META_FEED_ID
const SCHEDULE = { interval: 'DAILY', hour: 5, minute: 30, timezone: 'Asia/Seoul', url: FEED_URL }

// 실행 로그와 GitHub 실행 요약에 같이 남긴다
function report(message) {
  console.log(message)
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${message}\n\n`)
}

// 사유를 남기고 실패로 끝낸다 (GitHub 실패 알림 메일로 확인)
function fail(message) {
  report(`✖ ${message}`)
  process.exit(1)
}

// Graph API 호출. params를 주면 POST. 토큰은 주소에 남지 않게 헤더로 보낸다
async function graph(pathname, params) {
  const res = await fetch(`${GRAPH}/${pathname}`, {
    method: params ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${TOKEN}` },
    body: params ? new URLSearchParams(params) : undefined,
    signal: AbortSignal.timeout(30_000),
  })
  const json = await res.json().catch(() => ({}))
  if (!res.ok || json.error) {
    const e = json.error ?? {}
    throw new Error(`Meta API 오류 (HTTP ${res.status}, code ${e.code ?? '-'}): ${e.message ?? '응답 없음'}`)
  }
  return json
}

// 데이터 소스에 걸린 주소가 전부 우리 피드인지 (전체 교체 일정은 반드시 있어야 하고, 추가 업데이트 일정은 없어도 된다)
function isOurs(feed) {
  return feed.schedule?.url === FEED_URL && (!feed.update_schedule || feed.update_schedule.url === FEED_URL)
}

// 로그용: 지금 걸린 주소
function currentUrls(feed) {
  return [feed.schedule?.url, feed.update_schedule?.url].filter(Boolean).join(', ') || '예약 주소 없음'
}

// 우리 피드가 실제로 열리고 상품이 들어 있는지 확인한다
async function checkOurFeed() {
  const res = await fetch(FEED_URL, { signal: AbortSignal.timeout(30_000) })
  const text = res.ok ? await res.text() : ''
  if (!text.startsWith('id,') || !/\n\d+[^,\n]*,\d+,/.test(text)) {
    throw new Error(`우리 피드가 비정상이라 주소를 바꾸지 않음 (HTTP ${res.status})`)
  }
}

// 확인 → 복구 → 재확인 → 즉시 가져오기
async function main() {
  if (!TOKEN || !CATALOG_ID) {
    report('META_CATALOG_TOKEN·META_CATALOG_ID가 아직 없어 건너뜀')
    return
  }

  const fields = 'id,name,ingestion_source_type,schedule,update_schedule'
  const { data = [] } = await graph(`${CATALOG_ID}/product_feeds?fields=${fields}&limit=100`)
  const primary = data.filter((f) => !/supplementary/i.test(f.ingestion_source_type ?? ''))
  const listing = primary.map((f) => `- ${f.name} (${f.id}): ${currentUrls(f)}`).join('\n')

  if (!primary.length) fail('카탈로그에 데이터 소스가 없음')
  if (!FEED_ID && primary.length > 1) fail(`데이터 소스가 ${primary.length}개라 META_FEED_ID 지정이 필요함\n${listing}`)
  const feed = FEED_ID ? primary.find((f) => f.id === FEED_ID) : primary[0]
  if (!feed) fail(`META_FEED_ID에 해당하는 데이터 소스가 카탈로그에 없음\n${listing}`)

  if (isOurs(feed)) {
    report('✔ 우리 피드 주소 그대로임')
  } else {
    await checkOurFeed()
    const before = currentUrls(feed)
    const schedule = JSON.stringify(SCHEDULE)
    const params = { schedule, deletion_enabled: 'true' }
    if (feed.update_schedule) params.update_schedule = schedule
    await graph(feed.id, params)

    const after = await graph(`${feed.id}?fields=schedule,update_schedule`)
    if (!isOurs(after)) fail(`주소를 바꿨지만 반영되지 않음: ${currentUrls(after)}`)
    // 워크플로의 다음 단계가 이 값을 보고 이슈에 기록한다. 가져오기가 실패해도 주소를 되돌린 사실은 남긴다
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `restored=true\nbefore=${before}\n`)
    await graph(`${feed.id}/uploads`, { url: FEED_URL })
    console.log('::warning::Meta 카탈로그 주소가 바뀌어 있어 우리 피드로 되돌림')
    report(`↺ ${new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })} 복구함: ${before} → ${FEED_URL}`)
  }

  // 아임웹이 데이터 소스를 새로 만든 경우. 삭제는 상품까지 지우므로 사람이 판단한다
  const extra = primary.filter((f) => f !== feed && /facebook\.cm/.test(currentUrls(f)))
  if (extra.length) fail(`아임웹 데이터 소스가 따로 있음\n${extra.map((f) => `- ${f.name} (${f.id})`).join('\n')}`)
}

main().catch((e) => fail(e.message))
