// Meta 카탈로그의 데이터 소스별 상품 수·최근 업로드 기록·상품 설명 첫 줄을 출력한다 (조회 전용, 아무것도 바꾸지 않는다)
// 아임웹이 별도 피드로 상품을 올려 우리 정보를 덮는지 확인할 때 쓴다. 저장소가 공개라 로그도 공개된다.
//
// 환경변수: META_CATALOG_TOKEN, META_CATALOG_ID
const GRAPH = process.env.META_GRAPH_BASE || 'https://graph.facebook.com/v27.0' // 덮어쓰기는 로컬 시험용

// Graph API 조회. 실패해도 나머지 항목은 계속 보도록 오류 문구를 출력하고 null을 돌려준다
async function read(pathname) {
  try {
    const res = await fetch(`${GRAPH}/${pathname}`, {
      headers: { Authorization: `Bearer ${process.env.META_CATALOG_TOKEN}` },
      signal: AbortSignal.timeout(30_000),
    })
    const json = await res.json()
    if (json.error) throw new Error(`code ${json.error.code}: ${json.error.message}`)
    return json
  } catch (e) {
    console.log(`  ! 조회 실패 (${pathname.split('?')[0].split('/').pop()}): ${e.message}`)
    return null
  }
}

// 주소에서 쿼리를 떼어 낸다 (서명·계정 정보가 로그에 남지 않게)
const bare = (url) => (url ? url.split('?')[0].replace(/\/\/[^/@]*@/, '//') : '-')

if (!process.env.META_CATALOG_TOKEN || !process.env.META_CATALOG_ID) {
  console.log('키가 없어 건너뜀')
  process.exit(0)
}

const feeds = await read(
  `${process.env.META_CATALOG_ID}/product_feeds?fields=id,name,ingestion_source_type,created_time,product_count,deletion_enabled,schedule,update_schedule&limit=100`,
)
for (const f of feeds?.data ?? []) {
  console.log(`\n■ ${f.name} (${f.id})`)
  console.log(`  종류 ${f.ingestion_source_type ?? '-'} / 생성 ${f.created_time ?? '-'} / 상품 ${f.product_count ?? '-'}개 / 누락 상품 삭제 ${f.deletion_enabled ?? '-'}`)
  console.log(`  예약 ${bare(f.schedule?.url)} / 추가 예약 ${bare(f.update_schedule?.url)}`)

  const uploads = await read(
    `${f.id}/uploads?fields=start_time,end_time,input_method,url,num_detected_items,num_persisted_items,num_deleted_items,error_count&limit=8`,
  )
  for (const u of uploads?.data ?? []) {
    console.log(
      `  업로드 ${u.start_time} ${u.input_method ?? '-'} ${bare(u.url)} 감지 ${u.num_detected_items ?? '-'} 저장 ${u.num_persisted_items ?? '-'} 삭제 ${u.num_deleted_items ?? '-'} 오류 ${u.error_count ?? '-'}`,
    )
  }

  const products = await read(`${f.id}/products?fields=retailer_id,name,availability,description,additional_image_urls&limit=50`)
  for (const p of products?.data ?? []) {
    const text = (p.description ?? '').replace(/\s+/g, ' ')
    const kind = /\[소재\]/.test(text) ? '우리 새 설명' : /<주문 전 안내|<필수 안내/.test(text) ? '아임웹 원문' : '기타'
    console.log(`  상품 ${p.retailer_id} | ${p.name} | ${p.availability} | ${kind} | 추가 사진 ${p.additional_image_urls?.length ?? 0} | ${text.slice(0, 40)}`)
  }
}
