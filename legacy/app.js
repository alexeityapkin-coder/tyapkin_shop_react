var $ = function (s, r) {
  return (r || document).querySelector(s);
};

var $$ = function (s, r) {
  return [].slice.call((r || document).querySelectorAll(s));
};

var IC = {
  phone:
    '<rect x="72" y="14" width="56" height="132" rx="10" fill="#1c2233"/>' +
    '<rect x="77" y="20" width="46" height="120" rx="6" fill="url(#sg)"/>' +
    '<circle cx="100" cy="27" r="2" fill="#1c2233"/>' +
    '<rect x="88" y="124" width="24" height="3" rx="1.5" fill="#fff" opacity=".7"/>',
  laptop:
    '<rect x="40" y="30" width="120" height="78" rx="7" fill="#1c2233"/>' +
    '<rect x="45" y="35" width="110" height="68" rx="3" fill="url(#sg)"/>' +
    '<path d="M22 114h156l-10 14H32z" fill="#c9d0de"/>' +
    '<rect x="85" y="114" width="30" height="3" rx="1.5" fill="#9aa4b8"/>',
  head:
    '<path d="M50 90V80a50 50 0 0 1 100 0v10" fill="none" stroke="#1c2233" stroke-width="10" stroke-linecap="round"/>' +
    '<rect x="36" y="82" width="28" height="48" rx="13" fill="url(#sg)" stroke="#1c2233" stroke-width="5"/>' +
    '<rect x="136" y="82" width="28" height="48" rx="13" fill="url(#sg)" stroke="#1c2233" stroke-width="5"/>',
  watch:
    '<rect x="82" y="8" width="36" height="144" rx="14" fill="#2a3147"/>' +
    '<rect x="62" y="40" width="76" height="80" rx="22" fill="#1c2233"/>' +
    '<rect x="68" y="46" width="64" height="68" rx="17" fill="url(#sg)"/>' +
    '<path d="M100 62v18l12 8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>',
  tv:
    '<rect x="22" y="22" width="156" height="92" rx="6" fill="#1c2233"/>' +
    '<rect x="27" y="27" width="146" height="82" rx="3" fill="url(#sg)"/>' +
    '<path d="M80 134h40M100 114v20" stroke="#9aa4b8" stroke-width="6" stroke-linecap="round"/>',
  tab:
    '<rect x="34" y="22" width="132" height="110" rx="12" fill="#1c2233"/>' +
    '<rect x="41" y="29" width="118" height="96" rx="6" fill="url(#sg)"/>',
  spk:
    '<rect x="66" y="30" width="68" height="100" rx="34" fill="#1c2233"/>' +
    '<circle cx="100" cy="64" r="16" fill="url(#sg)"/>' +
    '<circle cx="100" cy="102" r="12" fill="#2a3147" stroke="#9aa4b8" stroke-width="3"/>',
  cam:
    '<rect x="28" y="52" width="144" height="78" rx="10" fill="#1c2233"/>' +
    '<path d="M62 52l8-14h36l8 14z" fill="#2a3147"/>' +
    '<circle cx="100" cy="92" r="30" fill="#2a3147" stroke="#9aa4b8" stroke-width="4"/>' +
    '<circle cx="100" cy="92" r="20" fill="url(#sg)"/>' +
    '<circle cx="152" cy="68" r="4" fill="#ff6b6b"/>'
};

function svg(t) {
  return '<svg viewBox="0 0 200 160" role="img" aria-label="' + t + '">' + IC[t] + '</svg>';
}

var P = [
  { id: 1, n: "Nova X Pro 256 ГБ", c: "Смартфоны", t: "phone", p: 89990, o: 99990, r: 4.9, h: 225, tag: "Хит" },
  { id: 2, n: "AeroBook 14 OLED", c: "Ноутбуки", t: "laptop", p: 119990, o: 134990, r: 4.8, h: 210, tag: "−11%" },
  { id: 3, n: "SoundCore Studio ANC", c: "Аудио", t: "head", p: 24990, o: 29990, r: 4.7, h: 170, tag: "Новинка" },
  { id: 4, n: "Pulse Watch 5", c: "Гаджеты", t: "watch", p: 18990, o: 21990, r: 4.6, h: 145, tag: "" },
  { id: 5, n: "Vision 55″ 4K QLED", c: "ТВ", t: "tv", p: 64990, o: 74990, r: 4.8, h: 200, tag: "−13%" },
  { id: 6, n: "TabPro 11 Wi-Fi", c: "Планшеты", t: "tab", p: 42990, o: 47990, r: 4.7, h: 280, tag: "" },
  { id: 7, n: "BoomBox Mini 360", c: "Аудио", t: "spk", p: 9990, o: 12990, r: 4.5, h: 20, tag: "Хит" },
  { id: 8, n: "Lumix Z50 Mirrorless", c: "Фото", t: "cam", p: 76990, o: 84990, r: 4.9, h: 335, tag: "Новинка" }
];

var ADV = [
  ["🚚", "Доставка за 1 день", "Курьером по Москве и области, по России — от 2 дней. Бесплатно от 5 000 ₽."],
  ["🛡️", "Официальная гарантия", "Оригинальная техника с гарантией производителя до 3 лет."],
  ["↩️", "Возврат 30 дней", "Не подошло устройство? Вернём деньги без лишних вопросов."],
  ["💳", "Рассрочка 0%", "До 24 месяцев без переплат и скрытых комиссий."],
  ["🔧", "Свой сервисный центр", "Диагностика и ремонт в день обращения, оригинальные запчасти."],
  ["🎧", "Поддержка 24/7", "Консультанты на связи в чате, по телефону и по почте."]
];

var RV = [
  ["Анна Морозова", "Купила AeroBook — доставили на следующий день, всё в идеальном состоянии. Консультант помог выбрать конфигурацию.", 5],
  ["Дмитрий Волков", "Лучшие цены на смартфоны, которые нашёл. Оформил рассрочку за пять минут, без звонков и бумаг.", 5],
  ["Екатерина Лебедева", "Наушники пришли с гарантией, а при обмене размера не возникло никаких проблем. Рекомендую.", 5],
  ["Сергей Новиков", "Телевизор привезли и помогли повесить. Качество картинки отличное, сервис на высоте.", 4]
];

var FQ = [
  ["Как быстро вы доставляете заказ?", "По Москве доставляем на следующий день, по России — от 2 до 7 дней. Точный срок покажем при оформлении."],
  ["Какая гарантия на технику?", "Вся техника имеет официальную гарантию производителя — от 1 до 3 лет. Гарантийный талон выдаём вместе с заказом."],
  ["Можно ли вернуть товар?", "Да, в течение 30 дней при сохранении товарного вида и комплектации. Деньги вернём на карту за 1–3 дня."],
  ["Есть ли рассрочка?", "Да, рассрочка 0% на срок до 24 месяцев. Решение по заявке приходит за несколько минут."],
  ["Как оплатить заказ?", "Банковской картой онлайн, при получении наличными или картой, через СБП и в рассрочку."],
  ["Где находится магазин?", "Москва, ул. Тверская, д. 12, стр. 1. Работаем ежедневно с 9:00 до 21:00."]
];

var money = function (n) {
  return n.toLocaleString("ru-RU") + " ₽";
};

var stars = function (n) {
  return "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n));
};

/* состояние */
var S = { user: null, cart: [], orders: [], fav: [] };

function save() {
  try {
    localStorage.setItem("ts", JSON.stringify(S));
  } catch (e) {}
}

try {
  var d = JSON.parse(localStorage.getItem("ts") || "null");
  if (d) S = d;
} catch (e) {}

function toast(t) {
  var e = $("#toast");
  e.textContent = t;
  e.classList.add("on");
  clearTimeout(toast.t);
  toast.t = setTimeout(function () {
    e.classList.remove("on");
  }, 1800);
}

/* рендер */
$$("[data-i]").forEach(function (e) {
  e.innerHTML = svg(e.dataset.i);
});

function card(p) {
  var f = S.fav.indexOf(p.id) > -1;
  return (
    '<article class="card">' +
      '<div class="pimg" style="--h:' + p.h + '">' +
        svg(p.t) +
        (p.tag ? '<span class="tag">' + p.tag + '</span>' : '') +
        '<button class="fv' + (f ? ' on' : '') + '" data-f="' + p.id + '" aria-label="В избранное">' + (f ? '♥' : '♡') + '</button>' +
      '</div>' +
      '<div class="pb">' +
        '<small>' + p.c + '</small>' +
        '<h3>' + p.n + '</h3>' +
        '<div class="stars">' + stars(p.r) + ' <small>' + String(p.r).replace(".", ",") + '</small></div>' +
        '<div class="pr"><b>' + money(p.p) + '</b><s>' + money(p.o) + '</s></div>' +
        '<button class="btn p" data-a="' + p.id + '" style="margin-top:10px">В корзину</button>' +
      '</div>' +
    '</article>'
  );
}

if ($("#hits")) {
  $("#hits").innerHTML = P
    .filter(function (p) { return p.r >= 4.8; })
    .slice(0, 4)
    .map(card)
    .join("");
}

var CATS = ["Все"].concat(
  P.map(function (p) { return p.c; })
   .filter(function (c, i, a) { return a.indexOf(c) === i; })
);

var EM = { "Смартфоны": "📱", "Ноутбуки": "💻", "Аудио": "🎧", "Гаджеты": "⌚", "ТВ": "📺", "Планшеты": "📲", "Фото": "📷" };

if ($("#cats")) {
  $("#cats").innerHTML = CATS
    .slice(1)
    .map(function (c) {
      return '<div class="cat" data-cat="' + c + '" tabindex="0"><span>' + EM[c] + '</span>' + c + '</div>';
    })
    .join("");
}

var cur = "Все", q = "";

if ($("#bar")) {
  $("#bar").innerHTML =
    CATS.map(function (c) {
      return '<button class="chip" data-c="' + c + '">' + c + '</button>';
    }).join("") +
    '<input id="q" type="search" placeholder="Поиск по каталогу" aria-label="Поиск">';
}

function list() {
  var r = P.filter(function (p) {
    return (cur == "Все" || p.c == cur) && p.n.toLowerCase().indexOf(q) > -1;
  });

  $("#all").innerHTML = r.map(card).join("");
  $("#empty").style.display = r.length ? "none" : "block";

  $$(".chip").forEach(function (c) {
    c.classList.toggle("on", c.dataset.c == cur);
  });
}

$$("[data-adv]").forEach(function (e) {
  e.innerHTML = ADV
    .slice(0, +e.dataset.adv)
    .map(function (a) {
      return '<div class="fc"><div class="e">' + a[0] + '</div><h3>' + a[1] + '</h3><p>' + a[2] + '</p></div>';
    })
    .join("");
});

$$("[data-rv]").forEach(function (e) {
  e.innerHTML = RV
    .slice(0, 3)
    .map(function (r) {
      return (
        '<div class="rv">' +
          '<div class="stars">' + stars(r[2]) + '</div>' +
          '<p>' + r[1] + '</p>' +
          '<div class="who">' +
            '<div class="av">' + r[0].split(" ").map(function (w) { return w[0]; }).join("") + '</div>' +
            '<div><b>' + r[0] + '</b><small>Проверенная покупка</small></div>' +
          '</div>' +
        '</div>'
      );
    })
    .join("");
});

$$("[data-faq]").forEach(function (e) {
  e.innerHTML = FQ
    .map(function (f) {
      return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>';
    })
    .join("");
});

/* роутер */
function route() {
  var h = document.body.dataset.page;

  $$("nav a").forEach(function (a) {
    a.classList.toggle("on", a.dataset.p == h);
  });

  if (h == "products") {
    var c = new URLSearchParams(location.search).get("cat");
    if (c && CATS.indexOf(c) > -1) cur = c;
    list();
  }
}

/* тема */
function eff() {
  var t = document.documentElement.dataset.theme;
  return t || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light");
}

function setT(t) {
  document.documentElement.dataset.theme = t;
  $("#th").textContent = t == "dark" ? "☀️" : "🌙";

  try {
    localStorage.setItem("tt", t);
  } catch (e) {}
}

try {
  var tt = localStorage.getItem("tt");
  if (tt) document.documentElement.dataset.theme = tt;
} catch (e) {}

$("#th").onclick = function () {
  setT(eff() == "dark" ? "light" : "dark");
};

$("#th").textContent = eff() == "dark" ? "☀️" : "🌙";

/* корзина */
function cart() {
  var n = S.cart.reduce(function (a, c) { return a + c.q; }, 0);
  $("#cc").textContent = n;

  var b = $("#drb"),
      f = $("#drf");

  if (!S.cart.length) {
    b.innerHTML = '<p style="color:var(--mt);padding:30px 0">Корзина пуста. Добавьте товары из каталога.</p>';
    f.innerHTML = "";
    return;
  }

  var tot = 0;

  b.innerHTML = S.cart
    .map(function (c) {
      var p = P[c.id - 1];
      tot += p.p * c.q;

      return (
        '<div class="li">' +
          '<div><b>' + p.n + '</b><small>' + money(p.p) + ' × ' + c.q + '</small></div>' +
          '<div class="row" style="gap:6px;flex-wrap:nowrap">' +
            '<button class="ib" data-m="' + c.id + '">−</button>' +
            '<button class="ib" data-pl="' + c.id + '">+</button>' +
          '</div>' +
        '</div>'
      );
    })
    .join("");

  f.innerHTML =
    '<div class="li" style="border:0"><b>Итого</b><b>' + money(tot) + '</b></div>' +
    '<button class="btn p" style="width:100%" id="buy">Оформить заказ</button>';

  save();
}

function add(id) {
  var c = S.cart.filter(function (x) { return x.id == id; })[0];

  c ? c.q++ : S.cart.push({ id: id, q: 1 });

  cart();
  toast("Товар добавлен в корзину");
}

/* кабинет */
function accUI() {
  var u = S.user,
      b = $("#accbody");

  $("#accn").textContent = u ? u.name.split(" ")[0] : "Войти";

  if (!u) {
    b.innerHTML =
      '<h2>Личный кабинет</h2>' +
      '<p style="color:var(--mt);margin:0">Войдите, чтобы видеть заказы и избранное.</p>' +
      '<div class="tabs"><button class="on" data-t="in">Вход</button><button data-t="up">Регистрация</button></div>' +
      '<form id="af">' +
        '<div id="nm" style="display:none"><label for="an">Имя</label><input id="an" placeholder="Иван Иванов"></div>' +
        '<label for="ae">Почта</label><input id="ae" type="email" required placeholder="you@mail.ru">' +
        '<label for="ap">Пароль</label><input id="ap" type="password" required minlength="4" placeholder="Не менее 4 символов">' +
        '<button class="btn p" style="width:100%;margin-top:20px" id="as">Войти</button>' +
      '</form>' +
      '<button class="btn" style="width:100%;margin-top:10px" data-x>Закрыть</button>';
    return;
  }

  var o = S.orders.length
    ? S.orders
        .map(function (x) {
          return (
            '<div class="li">' +
              '<div><b>Заказ №' + x.id + '</b><small>' + x.d + ' · ' + x.n + ' поз.</small></div>' +
              '<div style="text-align:right"><b>' + money(x.s) + '</b><small style="color:var(--ok)">В обработке</small></div>' +
            '</div>'
          );
        })
        .join("")
    : '<p style="color:var(--mt)">Заказов пока нет. Оформите первый в каталоге.</p>';

  b.innerHTML =
    '<div class="who" style="margin-bottom:14px">' +
      '<div class="av">' + u.name[0] + '</div>' +
      '<div><b>' + u.name + '</b><small>' + u.email + '</small></div>' +
    '</div>' +
    '<div class="row" style="margin:14px 0">' +
      '<div class="st" style="flex:1;padding:14px"><b style="font-size:24px">' + S.orders.length + '</b><span>заказов</span></div>' +
      '<div class="st" style="flex:1;padding:14px"><b style="font-size:24px">' + S.fav.length + '</b><span>в избранном</span></div>' +
    '</div>' +
    '<h3 style="font-size:18px">История заказов</h3>' + o +
    '<div class="row" style="margin-top:20px">' +
      '<button class="btn" data-out style="flex:1">Выйти</button>' +
      '<button class="btn p" data-x style="flex:1">Закрыть</button>' +
    '</div>';
}

/* события */
document.addEventListener("click", function (e) {
  var t = e.target.closest("button,.cat,a");
  if (!t) return;

  if (t.dataset.a) add(+t.dataset.a);

  if (t.dataset.f) {
    var i = S.fav.indexOf(+t.dataset.f);
    i > -1 ? S.fav.splice(i, 1) : S.fav.push(+t.dataset.f);
    save();
    t.classList.toggle("on");
    t.textContent = i > -1 ? "♡" : "♥";
    accUI();
  }

  if (t.dataset.c) {
    cur = t.dataset.c;
    list();
  }

  if (t.dataset.cat) {
    cur = t.dataset.cat;
    location.href = "products.html?cat=" + encodeURIComponent(cur);
  }

  if (t.dataset.m) {
    var c = S.cart.filter(function (x) { return x.id == t.dataset.m; })[0];
    if (--c.q < 1) S.cart.splice(S.cart.indexOf(c), 1);
    cart();
  }

  if (t.dataset.pl) add(+t.dataset.pl);

  if (t.dataset.t) {
    $$(".tabs button").forEach(function (b) {
      b.classList.toggle("on", b == t);
    });

    var up = t.dataset.t == "up";
    $("#nm").style.display = up ? "block" : "none";
    $("#as").textContent = up ? "Создать аккаунт" : "Войти";
  }

  if (t.dataset.x !== undefined) $("#acc").classList.remove("on");

  if (t.dataset.out !== undefined) {
    S.user = null;
    save();
    accUI();
    toast("Вы вышли из аккаунта");
  }

  if (t.dataset.chat !== undefined) chat(true);

  if (t.id == "buy") {
    if (!S.user) {
      $("#dr").classList.remove("on");
      $("#acc").classList.add("on");
      toast("Войдите, чтобы оформить заказ");
      return;
    }

    var s = S.cart.reduce(function (a, c) {
      return a + P[c.id - 1].p * c.q;
    }, 0);

    S.orders.unshift({
      id: Math.floor(100000 + Math.random() * 899999),
      d: new Date().toLocaleDateString("ru-RU"),
      n: S.cart.length,
      s: s
    });

    S.cart = [];
    cart();
    accUI();
    $("#dr").classList.remove("on");
    toast("Заказ оформлен, он появился в кабинете");
  }
});

document.addEventListener("input", function (e) {
  if (e.target.id == "q") {
    q = e.target.value.toLowerCase();
    list();
  }
});

document.addEventListener("submit", function (e) {
  if (e.target.id == "af") {
    e.preventDefault();

    var em = $("#ae").value,
        nm = $("#an").value.trim();

    S.user = { name: nm || em.split("@")[0], email: em };
    save();
    accUI();
    toast("Добро пожаловать, " + S.user.name + "!");
  }
});

$("#accb").onclick = function () {
  accUI();
  $("#acc").classList.add("on");
};

$("#acc").onclick = function (e) {
  if (e.target.id == "acc") e.target.classList.remove("on");
};

$("#cartb").onclick = function () {
  $("#dr").classList.add("on");
};

$("#drx").onclick = function () {
  $("#dr").classList.remove("on");
};

$("#bg").onclick = function () {
  $("#nav").classList.toggle("open");
};

document.addEventListener("keydown", function (e) {
  if (e.key == "Escape") {
    $("#acc").classList.remove("on");
    $("#dr").classList.remove("on");
    $("#cw").classList.remove("on");
  }
});

/* чат */
var greeted = false;

function msg(t, c) {
  var m = document.createElement("div");
  m.className = "m " + c;
  m.textContent = t;
  $("#ms").appendChild(m);
  $("#ms").scrollTop = 1e5;
}

function chat(o) {
  $("#cw").classList.toggle("on", o);

  if (o && !greeted) {
    greeted = true;
    msg("Здравствуйте! Я консультант ТяпкинShop. Помогу выбрать технику, расскажу о доставке, гарантии и оплате. О чём хотите узнать?", "b");

    $("#qs").innerHTML = ["Доставка", "Гарантия", "Оплата", "Режим работы"]
      .map(function (x) {
        return '<button class="chip" type="button">' + x + '</button>';
      })
      .join("");
  }

  if (o) $("#ci").focus();
}

function reply(t) {
  t = t.toLowerCase();

  var R = [
    ["доставк|курьер|привез", "Доставляем по Москве на следующий день, по России — от 2 дней. Заказ от 5 000 ₽ доставляем бесплатно."],
    ["гарант|ремонт|сервис", "На всю технику действует официальная гарантия производителя от 1 до 3 лет. Есть свой сервисный центр."],
    ["оплат|карт|рассроч|кредит", "Принимаем карты, СБП и наличные при получении. Есть рассрочка 0% до 24 месяцев."],
    ["вернут|возврат|обмен", "Вернуть товар можно в течение 30 дней при сохранении комплектации и товарного вида."],
    ["цен|скидк|акци|дешев", "Актуальные цены и скидки указаны в каталоге. Подписчики получают персональные предложения на почту."],
    ["время|работ|график|часы|режим", "Мы работаем ежедневно с 9:00 до 21:00. Чат отвечает круглосуточно."],
    ["адрес|где|находит|карт|как добрат", "Мы в центре Москвы: ул. Тверская, д. 12, стр. 1. Карта есть на странице «О нас»."],
    ["телефон|позвон|связ|почт", "Позвоните нам: +7 (495) 123-45-67 или напишите на alex@gmail.com."],
    ["телефон|смартфон|ноут|наушник|телевиз|планшет|камер|фото", "Все модели есть в разделе «Товары». Подскажите бюджет и задачи, и я предложу подходящие варианты."],
    ["привет|здравств|добрый", "Здравствуйте! Чем могу помочь?"],
    ["спасибо|благодар", "Всегда рады помочь! Если появятся вопросы, пишите."]
  ];

  for (var i = 0; i < R.length; i++) {
    if (new RegExp(R[i][0]).test(t)) return R[i][1];
  }

  return "Спасибо за сообщение! Я передал вопрос менеджеру, он ответит в ближайшие минуты. А пока можете спросить про доставку, гарантию или оплату.";
}

function send(t) {
  if (!t) return;

  msg(t, "u");

  var ty = document.createElement("div");
  ty.className = "m b";
  ty.textContent = "Печатает…";
  $("#ms").appendChild(ty);
  $("#ms").scrollTop = 1e5;

  setTimeout(function () {
    ty.remove();
    msg(reply(t), "b");
  }, 900);
}

$("#cfb").onclick = function () {
  chat(!$("#cw").classList.contains("on"));
};

$("#cx").onclick = function () {
  chat(false);
};

$("#cf").onsubmit = function (e) {
  e.preventDefault();
  var v = $("#ci").value.trim();
  $("#ci").value = "";
  send(v);
};

$("#qs").onclick = function (e) {
  if (e.target.classList.contains("chip")) {
    send(e.target.textContent);
    $("#qs").innerHTML = "";
  }
};

cart();
accUI();
route();

/* ===== Отзывы (страница «Преимущества») ===== */
(function () {
  const wrap = document.querySelector("[data-rv]");
  if (!wrap) return;

  const KEY = "ts_reviews_adv_v1";
  const modal = document.getElementById("rvModal");
  const form = document.getElementById("rvForm");
  const stars = document.getElementById("rvStars");
  const ratingInput = document.getElementById("rvRating");
  const nameEl = document.getElementById("rvName");
  const textEl = document.getElementById("rvText");

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (m) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));

  const load = () => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {
      return [];
    }
  };

  const save = (list) => localStorage.setItem(KEY, JSON.stringify(list));

  const fmtDate = (ts) =>
    new Date(ts).toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

  function render() {
    const list = load().sort((a, b) => b.ts - a.ts);

    if (!list.length) {
      wrap.innerHTML = '<div class="rv-empty" style="grid-column:1/-1">Пока нет отзывов. Будьте первым!</div>';
      return;
    }

    wrap.innerHTML = list
      .map(
        (r) => `
      <article class="rv">
        <div class="rv-top">
          <span class="rv-name">${esc(r.name)}</span>
          <span class="rv-date">${esc(fmtDate(r.ts))}</span>
        </div>
        <div class="rv-rate" aria-label="Оценка: ${r.rating} из 5">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</div>
        <p class="rv-text">${esc(r.text)}</p>
      </article>`
      )
      .join("");
  }

  function setRating(v) {
    ratingInput.value = v;

    stars.querySelectorAll(".star").forEach((b) => {
      b.classList.toggle("on", +b.dataset.v <= v);
    });
  }

  stars.addEventListener("click", (e) => {
    const b = e.target.closest(".star");
    if (b) setRating(+b.dataset.v);
  });

  stars.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") setRating(Math.min(5, +ratingInput.value + 1));
    if (e.key === "ArrowLeft") setRating(Math.max(1, +ratingInput.value - 1));
  });

  function openModal() {
    form.reset();
    setRating(5);
    modal.classList.add("open");
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
    setTimeout(() => nameEl.focus(), 50);
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.style.display = "";
    document.body.style.overflow = "";
  }

  document.getElementById("rvOpen")?.addEventListener("click", openModal);
  document.getElementById("rvClose")?.addEventListener("click", closeModal);
  document.getElementById("rvCancel")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = nameEl.value.trim();
    const text = textEl.value.trim();
    const rating = +ratingInput.value || 5;

    if (name.length < 2) {
      nameEl.focus();
      nameEl.reportValidity();
      return;
    }

    if (text.length < 10) {
      textEl.setCustomValidity("Напишите хотя бы 10 символов");
      textEl.reportValidity();
      textEl.setCustomValidity("");
      return;
    }

    const list = load();
    list.push({ id: Date.now(), name, text, rating, ts: Date.now() });
    save(list);
    render();
    closeModal();

    if (window.toast) window.toast("Спасибо за отзыв!");
  });

  render();
})();