/* ==========================================================================
   board.js — يقرأ الإعدادات من رابط الصفحة ويرسم اللوحة
   أمثلة:
     board.html?t=noir&lang=ar&orient=landscape&cards=framed
     board.html?t=sage&lang=en&orient=portrait&cards=plain
   ========================================================================== */
(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var template = params.get("t") === "sage" ? "sage" : "noir";
  var lang = params.get("lang") === "en" ? "en" : "ar";
  var orient = params.get("orient") === "portrait" ? "portrait" : "landscape";
  var cards = params.get("cards") === "plain" ? "plain" : "framed";

  var html = document.documentElement;
  html.setAttribute("data-template", template);
  html.setAttribute("data-lang", lang);
  html.setAttribute("data-orient", orient);
  html.setAttribute("data-cards", cards);
  html.setAttribute("lang", lang);
  html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

  var data = window.MENU_DATA[template];
  if (!data) { return; }

  var t = {
    ar: {
      name: data.brand.ar,
      tagline: data.brand.taglineAr,
      footer: data.brand.footerAr,
      catTitle: function (c) { return c.titleAr; },
      itemName: function (i) { return i.ar; },
      itemDesc: function (i) { return i.descAr; }
    },
    en: {
      name: data.brand.en,
      tagline: data.brand.taglineEn,
      footer: data.brand.footerEn,
      catTitle: function (c) { return c.titleEn; },
      itemName: function (i) { return i.en; },
      itemDesc: function (i) { return i.descEn; }
    }
  }[lang];

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) { node.className = cls; }
    if (text != null) { node.textContent = text; }
    return node;
  }

  var board = document.getElementById("board");
  board.textContent = "";

  /* ------------------------------------------------------------ الهوية */
  var brand = el("header", "brand");
  brand.appendChild(el("div", "brand__mark", "✦"));
  brand.appendChild(el("h1", "brand__name", t.name));
  brand.appendChild(el("p", "brand__tag", t.tagline));
  brand.appendChild(el("div", "brand__rule"));
  board.appendChild(brand);

  /* ------------------------------------------------------------ الأقسام */
  var sections = el("div", "sections");

  data.categories.forEach(function (cat) {
    var section = el("section", "cat");
    section.appendChild(el("h2", "cat__title", t.catTitle(cat)));

    var list = el("ul", "items");

    cat.items.forEach(function (item) {
      var li = el("li", "item");
      var row = el("div", "item__row");
      row.appendChild(el("span", "item__name", t.itemName(item)));
      row.appendChild(el("span", "item__dots"));
      row.appendChild(el("span", "item__price", item.price));
      li.appendChild(row);

      var desc = t.itemDesc(item);
      if (desc) { li.appendChild(el("p", "item__desc", desc)); }

      list.appendChild(li);
    });

    section.appendChild(list);
    sections.appendChild(section);
  });

  board.appendChild(sections);

  /* ------------------------------------------------------------ التذييل */
  board.appendChild(el("footer", "board__foot", t.footer));

  document.title = t.name + " — Menu Board";
})();
