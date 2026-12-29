/*!
 * SRABD chatbot widget - one file, no dependencies. English + Bangla.
 * Embed: see README
 */
(function () {
  "use strict";
  if (window.__srabdChatbot) return;
  window.__srabdChatbot = true;

  var script = document.currentScript;
  var JOURNALS = [
    ["Bangladesh Journal of Food and Nutrition", "https://bjfn.org/index.php/bjfn"],
    ["Asia Pacific Journal of Surgical Advances", "https://apjsa.org/index.php/apjsa"],
    ["Asia Pacific Journal of Medical Innovations", "https://apjmi.org/index.php/apjmi"],
    ["Asia Pacific Journal of Cancer Research", "https://apjcr.org/index.php/apjcr"],
    ["Asia Pacific Journal of Nursing Research", "https://apjnr.org/index.php/apjnr"],
    ["TAJ: Journal of Teachers Association", "https://tajrmc.com"],
    ["IAR Journal of Medicine and Surgery Research", "https://jmsrp.org/index.php/jmsrp"],
    ["Barind Medical College Journal", "https://bmcj.org/index.php/bmcj"],
    ["Journal of Netrokona Medical College", "https://nmcj.org/jnmc"],
    ["Naogaon Medical College Journal", "https://nmcjournal.org/nmcjournal"],
    ["Bangladesh Journal of Advanced Clinical Research", "https://bjacr.org"],
    ["International Journal of Forensic Expert Alliance", "https://feabd.com"]
  ];
  var journalList = JOURNALS.map(function (j) {
    return "- [" + j[0] + "](" + j[1] + ")";
  }).join("\n");

  // ---------- texts: edit freely ----------
  var LANGS = {
    en: {
      toggle: "বাংলা",
      subtitle: "Ask about our journals & services",
      placeholder: "Type your question…",
      nudge: "Need help? Tap to ask",
      greeting:
        "Assalamu alaikum! 👋 I'm the SRABD assistant. Tap a topic below or type your question (English or বাংলা).",
      menuTitle: "Tap any question:",
      error: function (e, phone) {
        return "Sorry, I couldn't answer right now (" + e + "). Please call **" + phone + "**.";
      },
      chips: [
        {
          label: "📚 Our journals",
          q: "Show me your journals",
          a: "SRABD hosts **12 journals**:\n" + journalList
        },
        { label: "✍️ How to submit", q: "How do I submit my paper?", a: "SUBMIT" },
        { label: "💰 Fees & waivers", q: "What are the publication charges (APC)? Is there a waiver?" },
        { label: "⏱ Review time", q: "How long does peer review take?" },
        { label: "❓ More questions", menu: true },
        { label: "📞 Contact", q: "How can I contact SRABD?", a: "CONTACT" }
      ],
      menu: [
        { q: "How can I check whether a journal is indexed?", a: "HOWCHECK" },
        { q: "Is your journal in Scopus or Web of Science?" },
        { q: "Does the journal have an impact factor?" },
        { q: "Which journal is right for my paper?" },
        { q: "What article types do you accept?" },
        { q: "Are your journals open access? Which licence?" },
        { q: "Do articles get a DOI?" },
        { q: "How do you check plagiarism and AI-generated text?" },
        { q: "What are the ethics requirements for submission?" },
        { q: "Is your journal predatory? How can I verify?" },
        { q: "What services does SRABD offer researchers?" },
        { q: "How can I become a reviewer or editor?" },
        { q: "How can my institution start or host a journal?" }
      ],
      answers: {
        CONTACT:
          "📞 **Phone:** +880 1717 505 678\n📍 **Address:** Laxmipur, Jhawtola, Rajshahi-6000, Bangladesh\n🌐 [Contact section](https://www.srabd.org/#contact)",
        SUBMIT:
          "Each journal takes submissions on **its own website**:\n1. Open your journal from the list (tap **Our journals**)\n2. Register or log in\n3. Choose **Submissions / Make a submission** and follow the author guidelines\n\nNot sure which journal fits? Tell me your subject and I'll suggest one.",
        HOWCHECK:
          "**Check indexing yourself (2 minutes):**\n- **Scopus:** [scopus.com/sources](https://www.scopus.com/sources)\n- **Web of Science:** [Master Journal List](https://mjl.clarivate.com)\n- **ISSN:** [portal.issn.org](https://portal.issn.org)\n\nTell me which of our journals you're interested in and I'll share what is confirmed about it."
      }
    },
    bn: {
      toggle: "English",
      subtitle: "আমাদের জার্নাল ও সেবা সম্পর্কে জানুন",
      placeholder: "আপনার প্রশ্ন লিখুন…",
      nudge: "সাহায্য লাগবে? ট্যাপ করুন",
      greeting:
        "আসসালামু আলাইকুম! 👋 আমি SRABD সহকারী। নিচের কোনো বিষয়ে ট্যাপ করুন, অথবা আপনার প্রশ্ন লিখুন (বাংলা বা English)।",
      menuTitle: "যেকোনো প্রশ্নে ট্যাপ করুন:",
      error: function (e, phone) {
        return "দুঃখিত, এখন উত্তর দিতে পারছি না (" + e + ")। অনুগ্রহ করে **" + phone + "** নম্বরে কল করুন।";
      },
      chips: [
        {
          label: "📚 জার্নালসমূহ",
          q: "আপনাদের জার্নালগুলো দেখান",
          a: "SRABD-তে **১২টি জার্নাল** আছে:\n" + journalList
        },
        { label: "✍️ কীভাবে সাবমিট করব?", q: "কীভাবে আমার পেপার সাবমিট করব?", a: "SUBMIT" },
        { label: "💰 ফি ও ওয়েভার", q: "প্রকাশনা ফি (APC) কত? ওয়েভার আছে কি?" },
        { label: "⏱ রিভিউ সময়", q: "পিয়ার রিভিউ করতে কত সময় লাগে?" },
        { label: "❓ আরও প্রশ্ন", menu: true },
        { label: "📞 যোগাযোগ", q: "SRABD-এর সাথে কীভাবে যোগাযোগ করব?", a: "CONTACT" }
      ],
      menu: [
        { q: "কোনো জার্নাল ইনডেক্সড কি না কীভাবে যাচাই করব?", a: "HOWCHECK" },
        { q: "আপনাদের জার্নাল কি Scopus বা Web of Science-এ আছে?" },
        { q: "জার্নালের কি ইমপ্যাক্ট ফ্যাক্টর আছে?" },
        { q: "আমার পেপারের জন্য কোন জার্নাল উপযুক্ত?" },
        { q: "কোন ধরনের প্রবন্ধ নেওয়া হয়?" },
        { q: "জার্নালগুলো কি ওপেন অ্যাকসেস? কোন লাইসেন্স?" },
        { q: "প্রবন্ধে কি DOI দেওয়া হয়?" },
        { q: "প্লেজিয়ারিজম ও এআই-তৈরি লেখা কীভাবে যাচাই হয়?" },
        { q: "সাবমিশনের জন্য নৈতিকতার শর্ত কী?" },
        { q: "আপনাদের জার্নাল কি প্রিডেটরি? কীভাবে যাচাই করব?" },
        { q: "SRABD গবেষকদের কী সেবা দেয়?" },
        { q: "রিভিউয়ার বা সম্পাদক হতে কী করতে হবে?" },
        { q: "আমার প্রতিষ্ঠান কীভাবে জার্নাল শুরু বা হোস্ট করবে?" }
      ],
      answers: {
        CONTACT:
          "📞 **ফোন:** +880 1717 505 678\n📍 **ঠিকানা:** লক্ষ্মীপুর, ঝাউতলা, রাজশাহী-৬০০০, বাংলাদেশ\n🌐 [যোগাযোগ সেকশন](https://www.srabd.org/#contact)",
        SUBMIT:
          "প্রতিটি জার্নাল **নিজস্ব ওয়েবসাইটে** সাবমিশন নেয়:\n1. **জার্নালসমূহ** থেকে আপনার জার্নাল খুলুন\n2. রেজিস্টার বা লগইন করুন\n3. **Submissions / Make a submission** বেছে নিয়ে লেখকের নির্দেশিকা অনুসরণ করুন\n\nকোন জার্নাল মানানসই বুঝতে না পারলে আপনার বিষয় বলুন, আমি প্রস্তাব করব।",
        HOWCHECK:
          "**নিজে ইনডেক্সিং যাচাই করুন (২ মিনিট):**\n- **Scopus:** [scopus.com/sources](https://www.scopus.com/sources)\n- **Web of Science:** [Master Journal List](https://mjl.clarivate.com)\n- **ISSN:** [portal.issn.org](https://portal.issn.org)\n\nআমাদের কোন জার্নাল নিয়ে জানতে চান বলুন, সেটির নিশ্চিত তথ্য জানাব।"
      }
    }
  };

  var cfg = {
    api: (script && script.getAttribute("data-api")) || "",
    title: "SRABD Assistant",
    color: "#1e3f7a",
    accent: "#f58220",
    side: "right", // "right" or "left"
    phone: "+880 1717 505 678",
    lang: "" // "en" or "bn"; empty = remembered choice, else page language, else English
  };
  var user = window.SRABD_CHATBOT || {};
  for (var k in user) if (Object.prototype.hasOwnProperty.call(user, k)) cfg[k] = user[k];

  // ---------- helpers ----------
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function inline(t) {
    t = t.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    t = t.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>');
    t = t.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    return t;
  }
  // Tiny, safe markdown: everything is HTML-escaped first, then a few patterns are re-enabled.
  function md(src) {
    var lines = esc(src).split(/\n/);
    var out = [];
    var list = null;
    function close() {
      if (list) out.push("</" + list + ">");
      list = null;
    }
    lines.forEach(function (line) {
      var ul = /^\s*[-*•]\s+(.*)$/.exec(line);
      var ol = /^\s*\d+[.)]\s+(.*)$/.exec(line);
      if (ul || ol) {
        var want = ul ? "ul" : "ol";
        if (list !== want) {
          close();
          out.push("<" + want + ">");
          list = want;
        }
        out.push("<li>" + inline((ul || ol)[1]) + "</li>");
      } else {
        close();
        out.push(line.trim() ? "<p>" + inline(line) + "</p>" : "");
      }
    });
    close();
    return out.join("");
  }
  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(sessionStorage.getItem(key) || "null");
      sessionStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
    return null;
  }

  var lang = cfg.lang || store("srabd_chat_lang") || (/^bn/i.test(document.documentElement.lang || "") ? "bn" : "en");
  if (!LANGS[lang]) lang = "en";
  function T() {
    return LANGS[lang];
  }

  // ---------- UI (inside a shadow root so the host site's CSS can't break it) ----------
  var host = document.createElement("div");
  host.id = "srabd-chatbot-root";
  var root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
  var side = cfg.side === "left" ? "left" : "right";

  root.innerHTML =
    "<style>" +
    ":host{all:initial}" +
    "*{box-sizing:border-box;font-family:'Segoe UI','Noto Sans Bengali','Kalpurush',Nirmala UI,system-ui,-apple-system,Roboto,Arial,sans-serif}" +
    ".wrap{position:fixed;bottom:20px;" + side + ":20px;z-index:2147483000;font-size:15px;line-height:1.5;color:#1b2a41}" +
    ".launch{position:relative;width:64px;height:64px;border-radius:50%;border:0;padding:0;cursor:pointer;background:" + cfg.color + ";" +
    "box-shadow:0 6px 20px rgba(20,40,90,.35);display:flex;align-items:center;justify-content:center;transform:translateY(calc(var(--lift,0px) * -1));transition:transform .25s ease-out}" +
    ".launch:hover{filter:brightness(1.12)}.launch svg{position:absolute;overflow:visible;pointer-events:none}" +
    ".book{width:44px;height:44px}.orbit{left:-6px;top:-6px;width:76px;height:76px;fill:none}" +
    ".think .page{transform-origin:24px 0;animation:flip .5s linear infinite}@keyframes flip{from{transform:scaleX(1)}to{transform:scaleX(-1)}}" +
    ".x-mark,.x-badge,.x-zz,.x-shut{opacity:0;transition:opacity .25s,transform .3s}" +
    ".x-mark{transform:translateY(-10px)}.mail .x-mark{opacity:1;transform:none}" +
    ".badge .x-badge,.sleep .x-zz,.end .x-shut{opacity:1}.badge .book,.end .book{opacity:0}" +
    ".book{transition:transform .5s,opacity .25s}.sleep .book{transform:scaleY(.55)}.sleep .x-zz{animation:zz 2s ease-in-out infinite}@keyframes zz{50%{transform:translateY(-6px)}}" +
    "@media(prefers-reduced-motion:reduce){.page,.x-zz{animation:none!important}}" +
    ".nudge{position:absolute;bottom:calc(78px + var(--lift,0px));" + side + ":0;background:#fff;color:" + cfg.color + ";padding:9px 14px;border-radius:14px;white-space:nowrap;" +
    "font-weight:600;box-shadow:0 4px 16px rgba(0,0,0,.18);cursor:pointer;transition:bottom .25s ease-out;animation:pop .35s ease}" +
    ".nudge[hidden],.panel[hidden]{display:none}" +
    "@keyframes pop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}" +
    ".panel{position:absolute;bottom:78px;" + side + ":0;width:380px;max-width:calc(100vw - 24px);height:560px;max-height:calc(100vh - 114px);" +
    "background:#fff;border-radius:16px;box-shadow:0 12px 40px rgba(15,30,70,.28);display:flex;flex-direction:column;overflow:hidden;animation:pop .25s ease}" +
    ".head{background:linear-gradient(135deg," + cfg.color + ",#2a5298);color:#fff;padding:12px 12px 12px 16px;display:flex;align-items:center;gap:8px}" +
    ".head b{display:block;font-size:16px}.head span{font-size:12px;opacity:.85}" +
    ".head .t{flex:1;min-width:0}.x{background:none;border:0;color:#fff;font-size:24px;cursor:pointer;line-height:1;padding:4px 8px}" +
    ".lang{border:1.5px solid rgba(255,255,255,.7);background:transparent;color:#fff;border-radius:999px;padding:3px 10px;font-size:12.5px;font-weight:600;cursor:pointer;white-space:nowrap}" +
    ".lang:hover{background:rgba(255,255,255,.18)}" +
    ".msgs{flex:1;overflow-y:auto;padding:14px;background:#f3f6fb;display:flex;flex-direction:column;gap:10px}" +
    ".m{max-width:88%;padding:9px 13px;border-radius:14px;word-wrap:break-word;overflow-wrap:anywhere}" +
    ".m p{margin:0 0 6px}.m p:last-child{margin:0}.m ul,.m ol{margin:4px 0;padding-left:20px}.m li{margin:2px 0}" +
    ".m a{color:#1a56b8}.bot{background:#fff;border:1px solid #e1e8f3;align-self:flex-start;border-bottom-left-radius:4px}" +
    ".me{background:" + cfg.color + ";color:#fff;align-self:flex-end;border-bottom-right-radius:4px}.me a{color:#fff}" +
    ".menu{max-width:96%}.menu .ttl{font-weight:600;margin-bottom:6px;color:" + cfg.color + "}" +
    ".opt{display:block;width:100%;text-align:left;margin:5px 0 0;padding:8px 11px;border:1.5px solid #d3deee;background:#f8fbff;color:#1b2a41;border-radius:10px;font-size:14px;cursor:pointer}" +
    ".opt:hover{border-color:" + cfg.color + ";background:#eaf1fc}" +
    ".dots{display:inline-flex;gap:4px;padding:4px 0}.dots i{width:7px;height:7px;border-radius:50%;background:#98a6bf;animation:b 1s infinite}" +
    ".dots i:nth-child(2){animation-delay:.15s}.dots i:nth-child(3){animation-delay:.3s}" +
    "@keyframes b{0%,60%,100%{transform:none;opacity:.5}30%{transform:translateY(-5px);opacity:1}}" +
    ".chips{display:flex;gap:8px;overflow-x:auto;padding:10px 12px 6px;background:#fff;border-top:1px solid #e6ecf5;scrollbar-width:thin}" +
    ".chip{flex:none;border:1.5px solid " + cfg.color + ";background:#fff;color:" + cfg.color + ";border-radius:999px;padding:6px 12px;font-size:13.5px;font-weight:600;cursor:pointer;white-space:nowrap}" +
    ".chip:hover{background:" + cfg.color + ";color:#fff}" +
    "form{display:flex;gap:8px;padding:8px 12px 12px;background:#fff}" +
    "input{flex:1;border:1.5px solid #cfd9ea;border-radius:999px;padding:10px 14px;font-size:15px;outline:none;min-width:0}" +
    "input:focus{border-color:" + cfg.color + "}" +
    ".send{border:0;border-radius:50%;width:42px;height:42px;background:" + cfg.accent + ";cursor:pointer;display:flex;align-items:center;justify-content:center}" +
    ".send svg{width:20px;height:20px;fill:#fff}.send:disabled{opacity:.5;cursor:default}" +
    "@media(max-width:480px){.wrap{bottom:14px;" + side + ":14px}.panel{position:fixed;left:8px;right:8px;bottom:86px;width:auto;max-width:none;height:calc(100vh - 114px)}}" +
    "</style>" +
    '<div class="wrap">' +
    '<div class="nudge" hidden></div>' +
    '<div class="panel" hidden role="dialog" aria-label="Chat">' +
    '<div class="head"><div class="t"><b></b><span></span></div><button class="lang" type="button"></button><button class="x" aria-label="Close chat">×</button></div>' +
    '<div class="msgs" aria-live="polite"></div>' +
    '<div class="chips"></div>' +
    '<form><input type="text" maxlength="800" aria-label="Your question" autocomplete="off">' +
    '<button class="send" aria-label="Send"><svg viewBox="0 0 24 24"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg></button></form>' +
    "</div>" +
    '<button class="launch" aria-label="Open chat">' +
    '<svg class="orbit" viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="35" stroke="' + cfg.accent + '" stroke-opacity=".25" stroke-width="3"/>' +
    '<circle class="ring" cx="38" cy="38" r="35" pathLength="100" stroke="' + cfg.accent + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="0 100" transform="rotate(-90 38 38)"/>' +
    '<g class="spark"><circle cx="38" cy="3" r="6" fill="' + cfg.accent + '" stroke="#fff" stroke-width="2"/></g></svg>' +
    '<svg class="book" viewBox="0 0 48 48" aria-hidden="true">' +
    '<path d="M24 13C19 9 11 9 5 11v26c6-2 14-2 19 2 5-4 13-4 19-2V11c-6-2-14-2-19 2z" fill="#fff"/>' +
    '<path d="M24 13v26M10 18h9M10 24h9M10 30h7M29 18h9M29 24h9M31 30h7" stroke="' + cfg.color + '" stroke-width="2" stroke-linecap="round" fill="none"/>' +
    '<path class="page" d="M24 13C29 8 35 7 41 8v26c-6-1-12 1-17 5z" fill="#dce8fb" stroke="' + cfg.accent + '" stroke-width="1.5" stroke-linejoin="round"/>' +
    '</svg>' +
    '<svg class="orbit" viewBox="0 0 76 76" aria-hidden="true">' +
    '<g class="x-shut"><rect x="25" y="21" width="28" height="34" rx="3" fill="#fff"/><path d="M31 21v34" stroke="' + cfg.color + '" stroke-width="2"/><circle cx="43" cy="38" r="7" fill="' + cfg.accent + '"/></g>' +
    '<g class="x-badge"><text class="x-code" x="38" y="43" text-anchor="middle" font-size="13" font-weight="700" fill="#fff"></text></g>' +
    '<path class="x-mark" d="M54 8h12v22l-6-5-6 5z" fill="' + cfg.accent + '" stroke="#fff" stroke-width="1.5"/>' +
    '<text class="x-zz" x="52" y="10" font-size="15" font-weight="700" fill="' + cfg.color + '">z z</text>' +
    '</svg></button>' +
    "</div>";

  function $(sel) {
    return root.querySelector(sel);
  }
  var panel = $(".panel"), nudge = $(".nudge"), msgs = $(".msgs"), chips = $(".chips");
  var form = $("form"), input = $("input"), sendBtn = $(".send"), launch = $(".launch"), langBtn = $(".lang");

  // ---------- scroll-linked icon: pages turn, ring fills, button climbs ----------
  var wrap = $(".wrap"), page = $(".page"), ring = $(".ring"), spark = $(".spark");
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ticking = false;
  function paint() {
    ticking = false;
    var y = window.pageYOffset || 0;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    ring.setAttribute("stroke-dasharray", p * 100 + " 100");
    ring.style.opacity = p > 0 ? 1 : 0;
    if (calm) return;
    spark.setAttribute("transform", "rotate(" + p * 360 + " 38 38)");
    // one page turns for every 180px scrolled; scrolling up turns it back
    var turn = Math.cos(((Math.max(0, y) % 180) / 180) * Math.PI);
    page.setAttribute("transform", "translate(24 0) scale(" + turn + " 1) translate(-24 0)");
    var climb = panel.hidden ? p * Math.min(220, window.innerHeight * 0.3) : 0;
    wrap.style.setProperty("--lift", climb + "px");
  }
  function queuePaint() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(paint);
  }
  window.addEventListener("scroll", queuePaint, { passive: true });
  window.addEventListener("resize", queuePaint);

  // ---------- chat logic ----------
  var history = store("srabd_chat_history") || []; // [{role, content}]
  var busy = false;

  function add(role, text) {
    var d = document.createElement("div");
    d.className = "m " + (role === "user" ? "me" : "bot");
    d.innerHTML = role === "user" ? "<p>" + esc(text) + "</p>" : md(text);
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
    return d;
  }
  function remember(role, content) {
    history.push({ role: role, content: content });
    history = history.slice(-20);
    store("srabd_chat_history", history);
  }
  function resolveAnswer(a) {
    if (!a) return null;
    return T().answers[a] || a;
  }

  // ---------- polite backup answers (used when the server cannot be reached) ----------
  var BACKUP = {
    en: {
      hello: "Wa alaikum assalam / Hello, Sir/Madam. Thank you for contacting SRABD. How may I help you? You may ask about our journals, submission, indexing, fees or review time.",
      thanks: "You are most welcome, Sir/Madam. We wish you every success with your research.",
      fees: "Thank you for your question, Sir/Madam. I do not have confirmed fee or waiver information at this moment. Kindly check the journal's author guidelines, or call **{p}** before submitting.",
      review: "Thank you for your question, Sir/Madam. I do not have a confirmed review time at this moment. Kindly check the journal's author guidelines, or call **{p}**.",
      other: "Thank you for your message, Sir/Madam. I am sorry, I am unable to give a detailed answer at this moment. Our team will be glad to assist you at **{p}** or through the [contact section](https://www.srabd.org/#contact)."
    },
    bn: {
      hello: "ওয়ালাইকুম আসসালাম, স্যার/ম্যাডাম। SRABD-তে যোগাযোগ করার জন্য ধন্যবাদ। কীভাবে সহযোগিতা করতে পারি? জার্নাল, সাবমিশন, ইনডেক্সিং, ফি বা রিভিউ সময় সম্পর্কে জানতে পারেন।",
      thanks: "আপনাকেও ধন্যবাদ, স্যার/ম্যাডাম। আপনার গবেষণার সর্বাঙ্গীণ সাফল্য কামনা করি।",
      fees: "প্রশ্নের জন্য ধন্যবাদ, স্যার/ম্যাডাম। এই মুহূর্তে ফি বা ওয়েভারের নিশ্চিত তথ্য আমার কাছে নেই। সাবমিশনের আগে অনুগ্রহ করে জার্নালের লেখক নির্দেশিকা দেখুন অথবা **{p}** নম্বরে কল করুন।",
      review: "প্রশ্নের জন্য ধন্যবাদ, স্যার/ম্যাডাম। এই মুহূর্তে রিভিউ সময়ের নিশ্চিত তথ্য আমার কাছে নেই। অনুগ্রহ করে জার্নালের লেখক নির্দেশিকা দেখুন অথবা **{p}** নম্বরে কল করুন।",
      other: "আপনার বার্তার জন্য ধন্যবাদ, স্যার/ম্যাডাম। দুঃখিত, এই মুহূর্তে বিস্তারিত উত্তর দিতে পারছি না। আমাদের টিম আপনাকে সানন্দে সহযোগিতা করবে: **{p}** অথবা [যোগাযোগ সেকশন](https://www.srabd.org/#contact)।"
    }
  };
  function backup(q) {
    var s = q.toLowerCase().trim();
    var bn = /[\u0980-\u09FF]/.test(s) || /\b(ami|amar|apnar|apnader|koto|kivabe|kibhabe|ache|chai|korbo|dhonnobad)\b/.test(s) || lang === "bn";
    var L = bn ? "bn" : "en";
    var key = "other";
    var ans = null;
    if (/\b(fee|fees|apc|charge|charges|cost|waiver|koto taka)\b|ফি|খরচ|ওয়েভার/.test(s)) key = "fees";
    else if (/index|scopus|web of science|ইনডেক্স/.test(s)) ans = "HOWCHECK";
    else if (/review|কতদিন|কত সময়|রিভিউ/.test(s)) key = "review";
    else if (/submi|সাবমিট|জমা/.test(s)) ans = "SUBMIT";
    else if (/contact|phone|address|email|যোগাযোগ|ফোন|ঠিকানা/.test(s)) ans = "CONTACT";
    else if (/\b(thanks|thank you|dhonnobad)\b|ধন্যবাদ/.test(s)) key = "thanks";
    else if (/^(hi|hii+|hello|hey|salam|assalamu ?alaikum|good (morning|afternoon|evening))\b|^(হাই|হ্যালো|সালাম|আসসালামু)/.test(s)) key = "hello";
    if (ans) return (bn ? "ধন্যবাদ, স্যার/ম্যাডাম।\n\n" : "Thank you, Sir/Madam.\n\n") + LANGS[L].answers[ans];
    return BACKUP[L][key].replace("{p}", cfg.phone);
  }

  function ask(question, localAnswer) {
    if (busy) return;
    question = String(question || "").trim();
    if (!question) return;
    add("user", question);
    remember("user", question);

    var local = resolveAnswer(localAnswer);
    if (local) {
      add("bot", local);
      remember("assistant", local);
      return;
    }
    if (!cfg.api || cfg.api.indexOf("YOUR-SUBDOMAIN") !== -1) {
      console.warn("SRABD chatbot: set data-api to your Cloudflare Worker URL.");
      var offline = backup(question);
      add("bot", offline);
      remember("assistant", offline);
      return;
    }

    busy = true;
    wrap.classList.add("think");
    sendBtn.disabled = true;
    var typing = document.createElement("div");
    typing.className = "m bot";
    typing.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>';
    msgs.appendChild(typing);
    msgs.scrollTop = msgs.scrollHeight;

    fetch(cfg.api, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history.slice(-10) })
    })
      .then(function (r) {
        return r.json().then(function (j) {
          if (!r.ok) throw new Error(j && j.error ? j.error : "Request failed");
          return j;
        });
      })
      .then(function (j) {
        typing.remove();
        add("bot", j.reply);
        remember("assistant", j.reply);
      })
      .catch(function (e) {
        typing.remove();
        console.warn("SRABD chatbot:", e.message); // technical detail stays in the console
        var fallback = backup(question);
        add("bot", fallback);
        remember("assistant", fallback);
      })
      .then(function () {
        busy = false;
        wrap.classList.remove("think");
        if (panel.hidden) wrap.classList.add("mail");
        sendBtn.disabled = false;
        if (!panel.hidden) input.focus();
      });
  }

  function showMenu() {
    var d = document.createElement("div");
    d.className = "m bot menu";
    var ttl = document.createElement("div");
    ttl.className = "ttl";
    ttl.textContent = T().menuTitle;
    d.appendChild(ttl);
    T().menu.forEach(function (it) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "opt";
      b.textContent = it.q;
      b.addEventListener("click", function () {
        ask(it.q, it.a);
      });
      d.appendChild(b);
    });
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function renderChips() {
    chips.innerHTML = "";
    T().chips.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = c.label;
      b.addEventListener("click", function () {
        if (c.menu) showMenu();
        else ask(c.q, c.a);
      });
      chips.appendChild(b);
    });
  }

  function renderChrome() {
    $(".head b").textContent = cfg.title;
    $(".head span").textContent = T().subtitle;
    nudge.textContent = T().nudge;
    input.placeholder = T().placeholder;
    langBtn.textContent = T().toggle;
    langBtn.setAttribute("aria-label", lang === "en" ? "বাংলায় দেখুন" : "Switch to English");
    renderChips();
  }
  function renderMessages() {
    msgs.innerHTML = "";
    add("bot", T().greeting);
    history.forEach(function (m) {
      add(m.role, m.content);
    });
  }

  langBtn.addEventListener("click", function () {
    lang = lang === "en" ? "bn" : "en";
    store("srabd_chat_lang", lang);
    renderChrome();
    if (!history.length) renderMessages(); // fresh chat: show the greeting in the new language
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = input.value;
    input.value = "";
    ask(v);
  });

  function open() {
    panel.hidden = false;
    wrap.classList.remove("mail", "sleep");
    nudge.hidden = true;
    queuePaint();
    store("srabd_chat_open", true);
    if (!msgs.children.length) renderMessages();
    msgs.scrollTop = msgs.scrollHeight;
    setTimeout(function () {
      input.focus();
    }, 50);
  }
  function close() {
    panel.hidden = true;
    store("srabd_chat_open", false);
    queuePaint();
  }
  launch.addEventListener("click", function () {
    panel.hidden ? open() : close();
  });
  nudge.addEventListener("click", function () {
    if (callMode) { location.href = "tel:" + cfg.phone.replace(/[^+0-9]/g, ""); return; }
    var q = hintQ;
    open();
    if (q) input.value = q;
  });
  $(".x").addEventListener("click", close);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !panel.hidden) close();
  });

  // ---------- smart icon: section hints, journal badge, end seal, sleep ----------
  var HINTS = [
    { re: /journal|জার্নাল/i, en: ["Looking for a journal?", "Which journal suits my research?"], bn: ["জার্নাল খুঁজছেন?", "আমার গবেষণার জন্য কোন জার্নাল ভালো?"] },
    { re: /service|সেবা/i, en: ["Need a service?", "What services do you offer?"], bn: ["কোন সেবা লাগবে?", "আপনারা কী কী সেবা দেন?"] },
    { re: /submit|জমা/i, en: ["Ready to submit?", "How do I submit a paper?"], bn: ["পেপার জমা দেবেন?", "পেপার কীভাবে জমা দেব?"] }
  ];
  var seen = {}, hintQ = "", callMode = false, hideTimer, idleTimer, scanTimer, atEnd = false;
  function hint(text, q, tel) {
    if (!panel.hidden) return;
    hintQ = q; callMode = !!tel;
    nudge.textContent = text;
    nudge.hidden = false;
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { nudge.hidden = true; }, 6000);
  }
  function scan() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var end = max > 100 && window.pageYOffset >= max - 8;
    wrap.classList.toggle("end", end);
    if (end) {
      if (!atEnd) hint("📞 " + cfg.phone, "", true);
      atEnd = true;
      return;
    }
    atEnd = false;
    var heads = document.querySelectorAll("h2,h3");
    for (var i = 0; i < heads.length; i++) {
      var top = heads[i].getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.6) continue;
      for (var k = 0; k < HINTS.length; k++) {
        if (!seen[k] && HINTS[k].re.test(heads[i].textContent)) {
          seen[k] = true;
          hint(HINTS[k][lang][0], HINTS[k][lang][1]);
          return;
        }
      }
    }
  }
  function wake() {
    wrap.classList.remove("sleep");
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function () {
      if (panel.hidden && !busy) wrap.classList.add("sleep");
    }, 20000);
  }
  ["scroll", "pointermove", "pointerdown", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, wake, { passive: true });
  });
  window.addEventListener("scroll", function () {
    clearTimeout(scanTimer);
    scanTimer = setTimeout(scan, 200);
  }, { passive: true });
  var CODES = { "bjfn.org": "BJFN", "apjsa.org": "APJSA", "apjmi.org": "APJMI", "apjcr.org": "APJCR", "apjnr.org": "APJNR", "tajrmc.com": "TAJ", "jmsrp.org": "IAR", "bmcj.org": "BMCJ", "nmcj.org": "NMCJ", "nmcjournal.org": "NAMCJ", "bjacr.org": "BJACR", "feabd.com": "FEA" };
  function badge(e) {
    var a = e.target.closest && e.target.closest("a[href]");
    var code = a && CODES[a.hostname.replace(/^www\./, "")];
    if (code) $(".x-code").textContent = code;
    wrap.classList.toggle("badge", !!code);
  }
  document.addEventListener("pointerover", badge);
  wake();

  function mount() {
    renderChrome();
    document.body.appendChild(host);
    queuePaint();
    if (store("srabd_chat_open")) open();
    else if (!store("srabd_chat_nudged")) {
      setTimeout(function () {
        if (panel.hidden) nudge.hidden = false;
        store("srabd_chat_nudged", true);
      }, 2500);
    }
  }
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
})();
