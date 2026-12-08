// data.js의 PORTFOLIO를 화면에 그립니다. 텍스트는 textContent로만 넣어 HTML이 섞이지 않게 합니다.
(function () {
  "use strict";
  var D = PORTFOLIO;

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function tagList(items) {
    var ul = el("ul", "tags");
    items.forEach(function (t) { ul.appendChild(el("li", null, t)); });
    return ul;
  }

  function pcr(p) {
    var dl = el("dl", "pcr");
    [["문제", p.problem], ["해결", p.solution], ["성과", p.result]].forEach(function (pair) {
      var row = el("div");
      row.appendChild(el("dt", null, pair[0]));
      row.appendChild(el("dd", null, pair[1]));
      dl.appendChild(row);
    });
    return dl;
  }

  // 히어로
  document.getElementById("hero-role").textContent = D.role;
  document.getElementById("hero-title").textContent = D.tagline;
  var intro = document.getElementById("hero-intro");
  D.intro.forEach(function (t) { intro.appendChild(el("p", null, t)); });
  document.getElementById("brand").textContent = D.name;
  document.getElementById("footer-text").textContent = D.name + " · " + D.role + " 포트폴리오";

  // 프로젝트 카드
  var dialog = document.getElementById("project-dialog");
  var lastFocus = null;
  var cards = document.getElementById("project-cards");

  D.projects.forEach(function (p) {
    var card = el("button", "card");
    card.type = "button";
    card.setAttribute("aria-haspopup", "dialog");

    card.appendChild(el("h3", null, p.title));
    card.appendChild(el("p", "sub", p.subtitle));

    var meta = el("div", "meta");
    [p.period, p.team, p.role].forEach(function (m) { meta.appendChild(el("span", null, m)); });
    card.appendChild(meta);

    card.appendChild(pcr(p));
    card.appendChild(tagList(p.stack));
    card.appendChild(el("span", "more", "상세 보기 →"));

    card.addEventListener("click", function () { openProject(p, card); });
    cards.appendChild(card);
  });

  function openProject(p, opener) {
    lastFocus = opener;
    document.getElementById("dialog-title").textContent = p.title;
    document.getElementById("dialog-sub").textContent = p.subtitle + " · " + p.period + " · " + p.team;

    var body = document.getElementById("dialog-body");
    body.textContent = "";

    body.appendChild(el("h3", null, "담당 역할"));
    body.appendChild(el("p", null, p.role));

    body.appendChild(el("h3", null, "문제 · 해결 · 성과"));
    body.appendChild(pcr(p));

    if (p.features.length) {
      body.appendChild(el("h3", null, "주요 기능"));
      var dl = el("dl", "feat");
      p.features.forEach(function (f) {
        dl.appendChild(el("dt", null, f[0]));
        dl.appendChild(el("dd", null, f[1]));
      });
      body.appendChild(dl);
    }

    if (p.cases.length) {
      body.appendChild(el("h3", null, "문제 해결 사례"));
      p.cases.forEach(function (c) {
        var box = el("div", "case");
        box.appendChild(el("h4", null, c.title));
        var d = el("dl");
        [["문제", c.problem], ["원인", c.cause], ["해결", c.fix], ["배움", c.learned]].forEach(function (pair) {
          var row = el("div");
          row.appendChild(el("dt", null, pair[0]));
          row.appendChild(el("dd", null, pair[1]));
          d.appendChild(row);
        });
        box.appendChild(d);
        body.appendChild(box);
      });
    }

    if (p.tradeoffs.length) {
      body.appendChild(el("h3", null, "의도적으로 남긴 트레이드오프"));
      var ul = el("ul");
      p.tradeoffs.forEach(function (t) { ul.appendChild(el("li", null, t)); });
      body.appendChild(ul);
    }

    body.appendChild(el("h3", null, "기술 스택"));
    body.appendChild(tagList(p.stack));

    if (p.links.length) {
      body.appendChild(el("h3", null, "링크"));
      var links = el("ul");
      p.links.forEach(function (l) {
        var li = el("li");
        var a = el("a", null, l.label);
        a.href = l.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        li.appendChild(a);
        links.appendChild(li);
      });
      body.appendChild(links);
    }

    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    dialog.scrollTop = 0;
  }

  function closeDialog() {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  document.getElementById("dialog-close").addEventListener("click", closeDialog);
  dialog.addEventListener("click", function (e) { if (e.target === dialog) closeDialog(); });
  dialog.addEventListener("close", function () { if (lastFocus) lastFocus.focus(); });

  // 기술 스택
  var groups = document.getElementById("skill-groups");
  D.skills.forEach(function (g) {
    var wrap = el("div", "skill-group");
    wrap.appendChild(el("h3", null, g.group));
    var dl = el("dl", "skill-list");
    g.items.forEach(function (it) {
      var row = el("div", "skill-row");
      row.appendChild(el("dt", null, it[0]));
      row.appendChild(el("dd", null, it[1]));
      dl.appendChild(row);
    });
    wrap.appendChild(dl);
    groups.appendChild(wrap);
  });

  // 경력 · 교육 · 활동
  var tl = document.getElementById("timeline");
  [["교육", D.timeline.education], ["경력", D.timeline.experience], ["자격 정보", D.timeline.certificates], ["활동", D.timeline.activities]]
    .forEach(function (sec) {
      var box = el("div");
      box.appendChild(el("h3", null, sec[0]));
      var ul = el("ul", "tl");
      sec[1].forEach(function (it) {
        var li = el("li");
        li.appendChild(el("span", "when", it.period));
        if (it.url) {
          var a = el("a", "what", it.title);
          a.href = it.url; a.target = "_blank"; a.rel = "noopener noreferrer";
          li.appendChild(a);
        } else {
          li.appendChild(el("span", "what", it.title));
        }
        if (it.note) li.appendChild(el("span", "note", it.note));
        ul.appendChild(li);
      });
      box.appendChild(ul);
      tl.appendChild(box);
    });

  // 연락처
  var list = document.getElementById("contact-list");
  var mail = el("li");
  mail.appendChild(el("span", null, "이메일"));
  var ma = el("a", null, D.contact.email);
  ma.href = "mailto:" + D.contact.email;
  mail.appendChild(ma);
  list.appendChild(mail);

  var gh = el("li");
  gh.appendChild(el("span", null, "GitHub"));
  var ga = el("a", null, D.contact.github.replace("https://", ""));
  ga.href = D.contact.github;
  ga.target = "_blank";
  ga.rel = "noopener noreferrer";
  gh.appendChild(ga);
  list.appendChild(gh);
})();
