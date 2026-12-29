/* ============================================================
   月汐予 · 交互效果
   1. 追光卡片：鼠标位置写入 CSS 变量，光斑跟随
   2. 磁吸按钮：按钮随鼠标轻微位移，离开回弹
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 追光卡片 ---------- */
  function bindGlow(card) {
    if (card.dataset.yxGlow) return;
    card.dataset.yxGlow = '1';
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  }

  function initGlow() {
    document.querySelectorAll('.recent-post-item, .card-widget').forEach(bindGlow);
  }

  /* ---------- 磁吸按钮 ---------- */
  function bindMagnetic(el) {
    if (el.dataset.yxMag) return;
    el.dataset.yxMag = '1';
    var s = 0.3;
    el.addEventListener('mousemove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.transform =
        'translate(' + ((e.clientX - r.left - r.width / 2) * s) + 'px,' +
        ((e.clientY - r.top - r.height / 2) * s) + 'px)';
    });
    el.addEventListener('mouseleave', function () {
      el.style.transform = '';
    });
  }

  function initMag() {
    document.querySelectorAll('.btn, .button, .card-info-button a, #article-container .btn').forEach(bindMagnetic);
  }

  /* ---------- 首页 Hero 注入 ---------- */
  function initHero() {
    var posts = document.getElementById('recent-posts');
    if (!posts || document.getElementById('yx-hero')) return;

    var postCount = document.querySelectorAll('#recent-posts .recent-post-item').length;
    var catLinks = document.querySelectorAll('#aside-content .card-category-list-link');
    var catCount = catLinks.length || 3;

    var hero = document.createElement('section');
    hero.id = 'yx-hero';
    hero.className = 'yx-hero';
    hero.innerHTML =
      '<div class="yx-hero-grid">' +
        '<div class="yx-hero-text">' +
          '<span class="yx-eyebrow">AI · Code · Projects</span>' +
          '<h1 class="yx-hero-title">记录 AI 与编程路上的<br><span class="grad">思考、代码与作品</span></h1>' +
          '<p class="yx-lead">这里是月汐予的技术笔记，分享大模型应用、代码实践与个人项目。把每一次学习，沉淀成可以回看、可以复用的文字与工具。</p>' +
          '<div class="yx-stats">' +
            '<div class="yx-stat"><b class="yx-post-count">' + postCount + '</b><span>技术文章</span></div>' +
            '<div class="yx-stat"><b>' + catCount + '</b><span>分类</span></div>' +
            '<div class="yx-stat"><b>∞</b><span>持续更新</span></div>' +
          '</div>' +
          '<div class="yx-cta">' +
            '<a class="yx-btn yx-btn-primary" href="/archives/">进入文章 →</a>' +
            '<a class="yx-btn yx-btn-ghost" href="/categories/">看看分类</a>' +
          '</div>' +
        '</div>' +
        '<div class="yx-code-card">' +
          '<div class="yx-code-bar"><i></i><i></i><i></i><span class="yx-fname">notes.py</span></div>' +
          '<pre><span class="yx-tk-c"># 把想法交给模型，把结果沉淀成笔记</span>\n' +
          '<span class="yx-tk-k">def</span> <span class="yx-tk-f">learn</span>(topic: <span class="yx-tk-s">str</span>):\n' +
          '    notes = research(topic)\n' +
          '    code  = implement(notes)\n' +
          '    <span class="yx-tk-k">return</span> publish(notes, code)\n\n' +
          '<span class="yx-tk-f">learn</span>(<span class="yx-tk-s">"LLM 应用开发"</span>)\n' +
          '<span class="yx-tk-c"># → 一篇可复用的技术文章</span></pre>' +
        '</div>' +
      '</div>';

    posts.insertBefore(hero, posts.firstChild);
  }

  function init() {
    initGlow();
    initMag();
    initHero();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  document.addEventListener('pjax:complete', init);
})();
