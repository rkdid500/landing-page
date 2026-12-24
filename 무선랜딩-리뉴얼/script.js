// ── 바꾸는 값은 여기 모두 있습니다 ─────────────────────────
const CONFIG = {
  // 상단 시계는 clockFrom 날 0시(한국 시간)부터 48시간 단위로 마감까지 남은 시간을 보여주고, 끝나면 다음 48시간으로 이어집니다.
  // 실제 마감이 48시간마다 있지 않다면 오픈 전에 lastDay를 적어 한 번만 끝나게 해 주세요.
  clockFrom: '2026-12-24',
  // 상담 접수를 완전히 끝내는 날이 정해지면 적어 주세요. 예: '2027-01-31' (그날 24시 이후 시계를 감춥니다)
  lastDay: '',
  // 2026-12-24 운영 페이지에 표시된 금액. 실제 사이트에 옮길 때는 실시간 가격으로 연결합니다.
  phones: [
    { id: 's26', name: '갤럭시 S26', img: 's26', list: 1254000, off: 1405000, url: 'device=device-01-256&offer=official-port-device-01-256-lgu-plus-115' },
    { id: 's26u', name: '갤럭시 S26 울트라', img: 's26u', list: 1797400, off: 1123000, url: 'device=device-05-256&offer=official-device-05-256-skt-best-109' },
    { id: 'fold8', name: '갤럭시 Z 폴드8 와이드', img: 'fold8', list: 2278100, off: 1214000, url: 'device=device-10-256&offer=official-device-10-256-skt-best-109' },
    { id: 'flip8', name: '갤럭시 Z 플립8', img: 'flip8', list: 1683000, off: 1023000, url: 'device=device-08-256&offer=official-port-device-08-256-skt-best-109' },
    { id: 'ip18', name: '아이폰 18 Pro', img: 'ip18', list: 1991000, off: 1127000, url: 'device=device-iphone18-pro-256&offer=official-port-device-17-256-lgu-plus-115-device-iphone18-pro-256' },
  ],
  // 첫 화면 슬라이드 순서. 첫 번째 폰은 index.html에도 적혀 있습니다. 넘어가는 간격은 slideSec(초)입니다.
  // phones에 없는 기종은 신청 폼 관심 모델에 가격 없이 추가됩니다.
  slideSec: 3.5,
  slides: [
    { id: 'fold8', name: '갤럭시 Z 폴드8 와이드', img: 'fold8' },
    { id: 'flip8', name: '갤럭시 Z 플립8', img: 'flip8' },
    { id: 's26', name: '갤럭시 S26', img: 's26' },
    { id: 'ip18', name: '아이폰 18 Pro', img: 'ip18' },
    // 아이폰 듀오는 가격이 나오면 아래 줄 맨 앞의 // 를 지워 다시 넣습니다.
    // { id: 'duo', name: '아이폰 듀오', img: 'duo' },
  ],
  // 상담 신청 현황: 지금은 모두 예시입니다. 실제 접수 자료를 연결한 뒤에만 isSample을 false로 바꾸세요.
  // 이름은 가운데를 가려서 넣고, 전화번호는 넣지 않습니다. items가 비어 있으면 이 구간은 보이지 않습니다.
  live: {
    isSample: true,
    today: 134,
    items: [
      { name: '김*예', phone: 's26u', done: false },
      { name: '이*시', phone: 'ip18', done: false },
      { name: '박*예', phone: 's26', done: true },
      { name: '최*시', phone: 'fold8', done: true },
      { name: '정*예', phone: 'ip18', done: true },
      { name: '강*시', phone: 's26u', done: true },
    ],
  },
  // 먼저 보여줄 사은품 순서 (번호). 앞의 2종은 크게, 모바일 11종, PC 12종이 먼저 보입니다.
  giftsFirst: [7, 3, 12, 14, 19, 30, 13, 9, 24, 31, 43, 28],
}
const GIFTS = `SAKD|추가할인 쿠폰
삼성|갤럭시 버즈4
삼성|갤럭시 버즈4 프로
삼성|갤럭시 버즈4 프로 화이트
애플|에어팟5 무선 충전
애플|에어팟5
애플|에어팟 프로3
애플|에어팟5 무선 충전
애플|비츠 솔로4 헤드폰
애플|비츠 스튜디오 버즈+
애플|애플워치 SE3 GPS 40mm
애플|애플워치 SE3 GPS 44mm
소니|노이즈캔슬링 헤드폰 WH-CH720N
이노스|FHD 삼탠바이미 40형 S4001KU
Beats|비츠 Pill 블루투스 스피커
애플|MagSafe 충전기 1m · Qi2 25W
애플|Apple Pencil Pro
네스프레소|에센자 미니 캡슐 커피머신
네스프레소|버츄오 팝+ 캡슐 커피머신
네스프레소|버츄오 업 캡슐 커피머신
로지텍|MX Master 4 무선 마우스
로지텍|Pebble 2 Combo 키보드·마우스 세트
LG전자|디오스 전자레인지 23L · MW23GD
쿠쿠|3인용 에그 밥솥 CR-0375FW
닌자|블라스트 맥스 무선 블렌더 BC251KR
필립스|핸디형 스팀다리미 STH5020/20
샤오미|67W 보조배터리 10000mAh · 케이블 내장
샤오미|클래식 프로 여행용 캐리어 Pro
샤오미|무선 진공청소기 P30
샤오미|로봇청소기 E10
샤오미|스마트 공기청정기 4 Pro
샤오미|휴대용 포토 프린터 Pro
샤오미|고속 음이온 헤어드라이어
샤오미|미지아 스탠딩 선풍기 Pro 슬림
샤오미|스마트 제습기 Lite
샤오미|전기면도기 S700
샤오미|구강세척기 2
샤오미|진동 전동칫솔
샤오미|체성분 체중계 S400
샤오미|사운드 아웃도어 블루투스 스피커
샤오미|TV 스틱 HD 2세대
보쉬|충전 해머드릴 GSB 120-LI
리빙웰|올스텐 에어프라이어 12L · AF1012
샤오미|스마트 타워 팬 2
샤오미|레드미 워치 6 라이트
샤오미|스마트밴드 11 액티브
씨게이트|One Touch HDD 외장하드 2TB
안방그릴|울트라 그릴 AB1101MF`.split('\n').map((t, i) => { const [brand, name] = t.split('|'); return { n: i + 1, brand, name } })

const $ = id => document.getElementById(id)
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const won = n => n.toLocaleString('ko-KR')

// 마감 시계: 48시간 단위. lastDay를 적으면 그날 24시에 맞춰 한 번만 끝납니다.
const SPAN = 48 * 3600, from = new Date(CONFIG.clockFrom + 'T00:00:00+09:00').getTime() / 1000
const end = CONFIG.lastDay ? new Date(CONFIG.lastDay + 'T23:59:59+09:00').getTime() : Infinity
let timer
function tick() {
  const now = Math.floor(Date.now() / 1000)
  const left = CONFIG.lastDay ? Math.floor(end / 1000) - now : SPAN - 1 - ((now - from) % SPAN + SPAN) % SPAN
  if (Date.now() > end) {
    $('band').classList.add('over')
    $('bandEnd').textContent = '현재 진행 중인 혜택은 상담으로 확인해 주세요'
    clearInterval(timer)
    return
  }
  const p = n => String(n).padStart(2, '0')
  flip('h', p(Math.floor(left / 3600)))
  flip('m', p(Math.floor(left / 60) % 60))
  flip('s', p(left % 60))
}
// 달력 넘기기: 앞 장의 위쪽이 접혀 내려오고, 새 숫자의 아래쪽이 펼쳐집니다.
function flip(id, next) {
  const el = $(id), page = el.querySelector('.pg'), num = page.querySelector('b'), old = num.textContent
  if (old === next) return
  el.querySelectorAll('.leaf').forEach(l => l.remove())
  const leaf = page.cloneNode(true) // 지난 숫자가 적힌 종이
  num.textContent = next
  if (calm || !el.dataset.on || document.hidden) { el.dataset.on = 1; return }
  leaf.classList.add('leaf')
  page.after(leaf)
  leaf.animate([
    { transform: 'rotateX(0)', opacity: 1 },
    { transform: 'rotateX(75deg)', opacity: 1, offset: .6 },
    { transform: 'rotateX(150deg)', opacity: 0 }
  ], { duration: 680, easing: 'cubic-bezier(.45,.05,.6,1)', fill: 'forwards' }).onfinish = () => leaf.remove()
}
{
  const s = Date.now() / 1000, last = CONFIG.lastDay ? end : (from + (Math.floor((s - from) / SPAN) + 1) * SPAN) * 1000 - 1000
  $('bandSr').textContent = new Date(last).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', timeZone: 'Asia/Seoul' }) + ' 밤 12시'
}
timer = setInterval(tick, 1000)
tick()

// 인기폰: 할인액이 출고가보다 크면 기기값 0원과 초과 지원금을 나눠 적습니다.
$('plist').innerHTML = CONFIG.phones.map(p => {
  const price = Math.max(0, p.list - p.off), over = Math.max(0, p.off - p.list)
  return `<article class="ph"><div class="ph-img"><img src="assets/${p.img}.webp" alt="${p.name}" loading="lazy"></div>
  <div class="ph-body"><h3>${p.name}</h3><dl><div><dt>출고가</dt><dd>${won(p.list)}원</dd></div><div><dt>할인 코드</dt><dd>-${won(p.off)}원</dd></div>
  <div class="deal"><dt>싹딜 특별가</dt><dd>${won(price)}<small>원</small></dd></div>${over ? `<div class="over-row"><dt>초과 지원금</dt><dd>+${won(over)}원</dd></div>` : ''}</dl>
  <button class="btn" type="button" data-pick="${p.id}" aria-label="${p.name} 견적 받기">이 폰으로 견적 받기</button>
  <a class="see" href="https://sakd.co.kr/smartphone?${p.url}" target="_blank" rel="noopener" aria-label="${p.name} 통신사 및 요금 조건 확인 (새 창)">통신사·요금 조건 보기</a></div></article>`
}).join('')

const first = CONFIG.giftsFirst.map(n => GIFTS[n - 1])
$('ggrid').innerHTML = [...first, ...GIFTS.filter(g => !first.includes(g))]
  .map(g => `<li><div class="t"><img src="assets/gifts/${g.n}.webp" alt="" width="320" height="298" loading="lazy"></div><small>${g.brand}</small>${g.name.replace(/\S+-\S+/g, "<span class=\"nw\">$&</span>")}</li>`).join('')
$('more').onclick = () => {
  const open = $('ggrid').classList.toggle('open')
  $('more').setAttribute('aria-expanded', open)
  $('more').textContent = open ? '사은품 접기' : '사은품 48종 모두 보기'
  if (!open) $('ggrid').scrollIntoView({ block: 'start' })
}

// 신청 폼
const MODELS = [...CONFIG.phones, ...CONFIG.slides.filter(s => !CONFIG.phones.some(p => p.id === s.id))]
MODELS.forEach(p => $('model').add(new Option(p.name, p.id)))
function choose() {
  const p = MODELS.find(p => p.id === $('model').value)
  $('chosenImg').src = `assets/${p ? p.img : 's26'}.webp`
  $('sum').hidden = !p?.list
  if (p?.list) $('sum').textContent = `${p.name}, 현재 기기값 ${won(Math.max(0, p.list - p.off))}원`
}
$('model').onchange = choose
function goApply() {
  $('apply').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
  setTimeout(() => $('name').focus({ preventScroll: true }), 600)
}
document.addEventListener('click', e => {
  const pick = e.target.closest('[data-pick]')
  if (pick) { $('model').value = pick.dataset.pick; choose(); goApply() }
  else if (e.target.closest('a[href="#apply"]')) { e.preventDefault(); goApply() }
})
$('phone').oninput = e => {
  const d = e.target.value.replace(/\D/g, '').slice(0, 11)
  e.target.value = d.length > 7 ? d.replace(/(\d{3})(\d{3,4})(\d{4})/, '$1-$2-$3') : d.length > 3 ? d.replace(/(\d{3})(\d+)/, '$1-$2') : d
}
$('pv').onclick = () => { $('pvbox').hidden = !$('pvbox').hidden; $('pv').setAttribute('aria-expanded', !$('pvbox').hidden) }
function setErr(id, text) { $('e-' + id).textContent = text; $(id).setAttribute('aria-invalid', !!text); return text ? $(id) : null }
;['name', 'phone', 'agree'].forEach(id => $(id).addEventListener('input', () => setErr(id, '')))
$('form').onsubmit = e => {
  e.preventDefault()
  const bad = [
    setErr('name', $('name').value.trim().length < 2 ? '이름을 입력해 주세요.' : ''),
    setErr('phone', /^01[016789]-\d{3,4}-\d{4}$/.test($('phone').value) ? '' : '휴대폰 번호를 정확히 입력해 주세요.'),
    setErr('agree', $('agree').checked ? '' : '개인정보 수집·이용에 동의해 주세요.'),
  ].find(Boolean)
  $('msg').textContent = ''
  if (bad) return bad.focus()
  // 시안: 아무 데도 전송하지 않습니다. 실제 사이트에 옮길 때 기존 접수 기능을 연결합니다.
  $('msg').textContent = '시안이라 실제로 접수되지 않아요.'
}

// 상담 신청 현황: 휴대폰 알림처럼 맨 위에 한 장씩 내려옵니다. 화면에 보일 때만 움직이고, 손을 올리면 멈춥니다.
const live = CONFIG.live
if (live.items.length) {
  const feed = $('feed')
  $('live').hidden = false
  $('liveCount').textContent = won(live.today)
  $('liveNote').hidden = !live.isSample
  live.items.forEach(it => {
    const p = CONFIG.phones.find(p => p.id === it.phone), li = document.createElement('li')
    li.innerHTML = `<span class="fd-img"><img src="assets/${p.img}.webp" alt="" loading="lazy"></span><span class="fd-txt"><b></b><span>${p.name}</span></span><em class="${it.done ? 'done' : ''}">${it.done ? '상담 완료' : '상담 대기'}</em>`
    li.querySelector('b').textContent = it.name + ' 님'
    feed.append(li)
  })
  let seen = false
  new IntersectionObserver(([e]) => { seen = e.isIntersecting }).observe(feed)
  if (!calm && live.items.length > 4) setInterval(() => {
    if (!seen || document.hidden || feed.matches(':hover')) return
    const step = feed.children[1].offsetTop - feed.children[0].offsetTop, card = feed.lastElementChild
    feed.prepend(card)
    const opt = { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' }
    ;[...feed.children].slice(1).forEach(li => li.animate([{ transform: `translateY(-${step}px)` }, { transform: 'none' }], opt))
    card.animate([{ transform: 'translateY(-40px) scale(.94)', opacity: 0 }, { transform: 'none', opacity: 1 }], opt)
  }, 2800)
}

// 첫 화면 폰 슬라이드: 폰만 옆으로 넘어갑니다. 화면 밖이거나 마우스를 올리면 멈추고, 손가락으로도 넘길 수 있습니다.
{
  const box = $('slider'), stage = $('slStage'), list = CONFIG.slides
  const imgs = list.map((s, i) => {
    if (!i) return stage.firstElementChild
    const m = new Image()
    m.src = `assets/${s.img}.webp`; m.alt = s.name; m.draggable = false
    m.setAttribute('aria-hidden', 'true')
    stage.append(m)
    return m
  })
  imgs[0].draggable = false
  const dots = list.map((s, i) => {
    const b = document.createElement('button')
    b.type = 'button'; b.setAttribute('aria-label', s.name + ' 보기')
    b.onclick = () => show(i, i < cur ? -1 : 1)
    $('slDots').append(b)
    return b
  })
  let cur = 0, timer, seen = true, playing = !calm, x0 = null
  const mark = () => dots.forEach((d, i) => i === cur ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'))
  const wait = () => { clearTimeout(timer); if (playing) timer = setTimeout(auto, CONFIG.slideSec * 1000) }
  function auto() {
    if (seen && !document.hidden && !box.matches(':hover') && !stage.matches(':active')) show(cur + 1, 1)
    else wait()
  }
  function show(to, dir) {
    const next = (to + list.length) % list.length
    if (next !== cur) {
      const a = imgs[cur], b = imgs[next]
      imgs.forEach(m => m.getAnimations().forEach(x => x.cancel()))
      a.classList.remove('on'); a.setAttribute('aria-hidden', 'true')
      b.classList.add('on'); b.removeAttribute('aria-hidden')
      if (!calm) {
        a.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-22 * dir}%)` }], { duration: 220, easing: 'ease-in' })
        b.animate([{ opacity: 0, transform: `translateX(${26 * dir}%)` }, { opacity: 1, transform: 'none' }], { duration: 680, delay: 190, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' })
      }
      cur = next
      $('slName').textContent = list[cur].name
      mark()
    }
    wait()
  }
  const button = () => { $('slPlay').classList.toggle('off', !playing); $('slPlay').setAttribute('aria-label', playing ? '슬라이드 멈추기' : '슬라이드 재생') }
  $('slPlay').onclick = () => { playing = !playing; button(); wait() }
  stage.onpointerdown = e => { x0 = e.clientX }
  stage.onpointerup = e => { const d = x0 === null ? 0 : e.clientX - x0; x0 = null; if (Math.abs(d) > 36) show(cur + (d < 0 ? 1 : -1), d < 0 ? 1 : -1) }
  stage.onpointercancel = () => { x0 = null }
  new IntersectionObserver(([e]) => { seen = e.isIntersecting }).observe(stage)
  mark(); button(); wait()
}

// 신청 폼이 보이면 하단 버튼을 감춥니다.
new IntersectionObserver(([e]) => $('dock').classList.toggle('hide', e.isIntersecting), { threshold: 0.15 }).observe($('apply'))


// 스크롤하면 아래에서 올라오는 효과: 화면에 들어올 때 한 번만, 함께 보이는 것끼리는 차례로 나옵니다.
if (!calm) {
  const RISE = '.why .lead,.why h2,.b,.fine,.guide .lead,.guide h2,.checks li,.phones h2,.ph,.gifts .lead,.gifts h2,.pick,.gift-art,.ggrid li,.more,.live-in>div,.feed,.apply h2,.apply-head>p,.form,.faq h2,.faq details'
  const seen = new IntersectionObserver(list => {
    let n = 0
    list.forEach(({ target: el, isIntersecting, boundingClientRect: r }) => {
      const past = r.bottom <= 0 && r.height > 0   // 이미 지나친 것은 바로 보이게 둡니다.
      if (!isIntersecting && !past) return
      seen.unobserve(el)
      el.style.opacity = ''
      if (isIntersecting) el.animate([{ opacity: 0, transform: 'translateY(44px)' }, { opacity: 1, transform: 'none' }],
        { duration: 650, delay: Math.min(n++, 5) * 90, easing: 'cubic-bezier(.16,.84,.3,1)', fill: 'backwards' })
    })
  }, { rootMargin: '0px 0px -7% 0px' })
  document.querySelectorAll(RISE).forEach(el => {
    if (el.getBoundingClientRect().bottom <= 0) return
    el.style.opacity = 0
    seen.observe(el)
  })
  // 인쇄하거나 신청 폼에 바로 입력할 때 가려진 채 남지 않게 합니다.
  const all = () => document.querySelectorAll(RISE).forEach(el => { el.style.opacity = ''; seen.unobserve(el) })
  addEventListener('beforeprint', all)
  $('form').addEventListener('focusin', () => { $('form').style.opacity = '' })
}
