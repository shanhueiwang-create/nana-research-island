(() => {
  'use strict';
  const all = window.NANA_INSIGHTS_ARTICLES || [];
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const categories = [...new Set(all.map(a => a.category))];
  $('#category').innerHTML += categories.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
  $('#count').textContent = `${all.length} 篇文章`;
  function render() {
    const q = $('#search').value.trim().toLowerCase(), c = $('#category').value;
    const items = all.filter(a => (!c || a.category === c) && [a.id,a.title,a.englishTitle,a.summary,a.category,a.theory,...a.keywords].join(' ').toLowerCase().includes(q));
    $('#empty').hidden = items.length > 0;
    $('#articles').innerHTML = items.map(a => `
      <article class="article-card">
        <div class="cover"><img src="${esc(a.image)}" alt="${esc(a.imageAlt || a.title+'主題海報')}" loading="lazy"></div>
        <div class="card-body"><div class="meta"><span>${esc(a.id)}</span><span>${esc(a.date)}</span><span>${esc(a.category)}</span></div>
          <h3>${esc(a.title)}</h3><p class="english">${esc(a.englishTitle)}</p><p>${esc(a.summary)}</p>
          <div class="theory">📖 ${esc(a.theory)}</div><div class="keywords">${a.keywords.map(k=>`<span>${esc(k)}</span>`).join('')}</div>
        </div>
        <div class="actions">
          ${a.page ? `<a class="primary" href="${esc(a.page)}">📖 閱讀島內導讀</a>` : ''}
          ${a.pdf ? `<a class="${a.page?'':'primary'}" href="${esc(a.pdf)}" target="_blank" rel="noopener">📖 閱讀完整 PDF</a><a href="${esc(a.pdf)}" download>⬇ 下載典藏</a>` : ''}
          ${a.external ? `<a href="${esc(a.external)}" target="_blank" rel="noopener noreferrer">↗ ${a.page?'華珊派官網原文':'華珊派官網新聞'}</a>` : ''}
        </div>
        <details><summary>查看引用資訊</summary><p>${esc(a.author)}（${esc(a.date.slice(0,4))}）。〈${esc(a.title)}〉。娜娜教授觀點館，華珊派夢想學院。</p></details>
      </article>`).join('');
  }
  $('#search').addEventListener('input',render);
  $('#category').addEventListener('change',render);
  render();
})();
