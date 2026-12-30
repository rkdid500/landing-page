const PHONES = [
  ['flip8', '갤럭시 Z 플립8'], ['s26', '갤럭시 S26'], ['ip18', '아이폰 18 Pro'], ['fold8', '갤럭시 Z 폴드8 와이드'],
]
const img = ([id, name], cls = '') => `<img class="${cls} p-${id}" src="../assets/${id}.webp" alt="${name}" draggable="false">`
const cta = '<a class="btn cta" href="../#apply">최대혜택 견적 받기</a>'
const top_ = '<span class="t-top">내 조건에 맞는 혜택</span>'
const line = `<h1>${top_}<span class="t-big"><span class="row">최대 <em><span class="wv">130</span>만원</em></span> <span class="row">혜택!</span></span></h1>`
const slider = `<div class="ph-box"><div class="stage" id="stage">${PHONES.map((p, i) => img(p, i ? '' : 'on')).join('')}</div>
  <p class="nm" id="nm" aria-live="off">${PHONES[0][1]}</p></div>`

document.getElementById('main').innerHTML = {
  a: `<section class="x"><div class="x-in"><div class="txt">${line}${cta}</div>${slider}</div></section>`,
  b: `<section class="x"><div class="x-in"><h1>${top_}<span class="b1">최대</span> <em class="b2">130</em><span class="b3">만원 <span>혜택!</span></span></h1>${slider}${cta}</div></section>`,
  c: `<section class="x"><div class="x-in"><div class="txt">${line}${cta}</div><div class="crew">${[1, 2, 3, 0].map(i => img(PHONES[i])).join('')}</div></div></section>`,
  d: `<section class="x"><div class="x-in"><div class="txt">${line}${cta}</div>${slider}</div></section>`,
}[V]
document.querySelector(`.switch [href="?v=${V}"]`).setAttribute('aria-current', 'page')

// 마감 시계: 매일 밤 12시(한국 시간)
const pad = n => String(n).padStart(2, '0')
const tick = () => {
  const left = 86400 - Math.floor((Date.now() / 1000 + 32400) % 86400)
  h.textContent = pad(Math.floor(left / 3600) % 24); m.textContent = pad(Math.floor(left / 60) % 60); s.textContent = pad(left % 60)
}
tick(); setInterval(tick, 1000)

const st = document.getElementById('stage')
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches
if (st) {
  const ims = [...st.children]; let cur = 0, x0 = null, timer
  const show = (to, dir) => {
    const next = (to + ims.length) % ims.length
    ims[cur].classList.remove('on'); ims[next].classList.add('on')
    if (!calm) {
      ims[cur].animate([{ opacity: 1, translate: '0' }, { opacity: 0, translate: `${-18 * dir}% 0` }], { duration: 220, easing: 'ease-in' })
      ims[next].animate([{ opacity: 0, translate: `${22 * dir}% 0` }, { opacity: 1, translate: '0' }], { duration: 700, delay: 190, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' })
    }
    cur = next; document.getElementById('nm').textContent = PHONES[cur][1]; wait()
  }
  const wait = () => { clearTimeout(timer); if (!calm) timer = setTimeout(() => document.hidden ? wait() : show(cur + 1, 1), 3500) }
  st.onpointerdown = e => { x0 = e.clientX }
  st.onpointerup = e => { const d = x0 === null ? 0 : e.clientX - x0; x0 = null; if (Math.abs(d) > 36) show(cur + (d < 0 ? 1 : -1), d < 0 ? 1 : -1) }
  const p = +q.get('p'); if (p) show(p, 1); else wait()
}
