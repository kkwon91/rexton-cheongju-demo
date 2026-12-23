(() => {
  'use strict';
  const D = {"base":"/rexton-cheongju-demo","demo":true,"terms":[{"meaning":"높낮이가 다른 순수한 소리를 들려주고, 들을 수 있는 가장 작은 소리를 재는 검사","term":"순음 청력검사"},{"meaning":"낱말을 듣고 따라 말하며 말을 알아듣는 정도를 보는 검사","term":"어음 청력검사"},{"meaning":"소리의 높낮이별 청력 결과를 그린 그래프","term":"청력도(오디오그램)"},{"meaning":"소리의 크기를 나타내는 단위. 숫자가 클수록 더 큰 소리여야 들린다는 뜻","term":"dB(데시벨)"},{"meaning":"귓구멍 안에 들어가도록 귀 모양에 맞춰 만드는 보청기","term":"귓속형"},{"meaning":"본체는 귀 뒤에 걸고 가는 선으로 귓속 스피커에 소리를 보내는 형태","term":"RIC(오픈형)"},{"meaning":"들리지 않는 쪽 소리를 반대쪽 귀로 보내 주는 방식","term":"크로스(CROS)"},{"meaning":"청력 결과에 맞춰 보청기 소리를 조절하는 일","term":"피팅"},{"meaning":"건강보험이 장애인 보조기기 구입비를 지급하는 제도","term":"보조기기 급여"},{"meaning":"구입한 보청기가 처방에 맞는지 처방전을 발급한 이비인후과에서 확인해 주는 서류","term":"검수확인서"},{"meaning":"보청기를 구입하고 1년이 지난 뒤부터 해마다 한 번 점검·조절하는 관리. 비용을 청구할 수 있음(고시 용어로는 구입 뒤 단계의 적합관리)","term":"연 1회 적합관리"},{"meaning":"청력 측정 · 보청기 선택과 피팅 · 착용 뒤 적응을 돕는 보청기 전문 인력. 국가자격이 아닌 등록 민간자격","term":"청능사"},{"meaning":"보청기 소리에 익숙해지고 말을 알아듣는 연습을 하는 과정","term":"청능재활"},{"meaning":"보청기 소리가 새어 나와 다시 들어가며 나는 '삐' 소리","term":"피드백(하울링)"},{"meaning":"귀지가 보청기 안으로 들어가지 않게 막는 작은 부품","term":"귀지 필터"}],"selfcheck":{"ageBands":[{"key":"10s20s","label":"10~20대"},{"key":"30s","label":"30대"},{"key":"40s","label":"40대"},{"key":"50s","label":"50대"},{"key":"60s","label":"60대"},{"key":"70plus","label":"70대 이상"}],"areas":[{"bonus":[{"ages":["60s","70plus"],"choice":0,"points":1,"questionId":"h3"}],"consultArea":"청력검사","hint":"TV 소리 · 전화 통화 · 시끄러운 곳의 대화","href":"/hearing-test","icon":"p-ear","key":"hearing","label":"청력 (귀)","levels":[{"advice":"지금은 듣는 데 불편을 느끼는 신호가 거의 보이지 않습니다. 불편한 상황이 생기면 그때 청력검사로 확인해 보세요.","label":"괜찮음","level":0,"title":"지금은 괜찮아 보여요"},{"advice":"듣는 데 가벼운 불편이 있습니다. 비슷한 상황이 늘어나면 청력검사로 지금 상태를 확인해 보세요.","label":"가벼움","level":1,"title":"조금 더 지켜보셔도 돼요"},{"advice":"일상에서 듣는 데 불편을 느끼는 상황이 여러 가지입니다. 청력검사로 어느 높이의 소리가 얼마나 작게 들리는지 확인해 보세요.","label":"검사 권장","level":2,"title":"청력검사를 받아 보세요"},{"advice":"갑자기 안 들리게 됐거나 통증 · 진물 · 어지럼이 함께 있으면 보청기보다 이비인후과 진료가 먼저입니다. 가까운 시일 안에 진료를 받으세요.","label":"진료 먼저","level":3,"title":"이비인후과 진료를 먼저 받으세요"}],"questions":[{"choices":[{"label":"예","points":2},{"label":"가끔 그래요","points":1},{"label":"아니요","points":0}],"id":"h1","text":"가족보다 TV나 라디오 소리를 크게 틀게 되나요?"},{"choices":[{"label":"예","points":2},{"label":"가끔 그래요","points":1},{"label":"아니요","points":0}],"id":"h2","text":"전화 통화에서 상대 말을 되묻는 일이 잦나요?"},{"choices":[{"label":"예","points":2},{"label":"가끔 그래요","points":1},{"label":"아니요","points":0}],"id":"h3","text":"식당이나 모임처럼 여럿이 말하는 자리에서 대화를 따라가기 어렵나요?"},{"choices":[{"label":"예","points":2},{"label":"가끔 그래요","points":1},{"label":"아니요","points":0}],"id":"h4","text":"가족이나 주변에서 잘 알아듣지 못한다는 말을 들은 적이 있나요?"},{"choices":[{"label":"예","points":1},{"label":"가끔 그래요","points":1},{"label":"아니요","points":0}],"id":"h5","text":"아이 목소리 · 새소리 · 초인종처럼 높은 소리가 잘 안 들리나요?"},{"choices":[{"label":"예","points":1},{"label":"가끔 그래요","points":1},{"label":"아니요","points":0}],"id":"h6","text":"마스크를 쓴 사람의 말을 알아듣기 어렵나요?"},{"choices":[{"label":"예","points":1},{"label":"가끔 그래요","points":1},{"label":"아니요","points":0}],"id":"h7","text":"주변이 조용할 때 귀에서 '삐' 하거나 '웅' 하는 소리가 자주 들리나요?"},{"choices":[{"label":"예","points":3,"red":true},{"label":"아니요","points":0}],"id":"h8","text":"최근 며칠 사이 한쪽 귀가 갑자기 잘 안 들리게 됐나요?","why":"갑자기 생긴 청력 저하는 빨리 이비인후과 진료를 받아야 합니다."},{"choices":[{"label":"예","points":3,"red":true},{"label":"아니요","points":0}],"id":"h9","text":"귀가 아프거나 진물이 나거나, 어지럼이 함께 있나요?","why":"통증 · 진물 · 어지럼은 귀 질환의 신호일 수 있어 진료가 먼저입니다."},{"choices":[{"label":"받은 적 없어요","points":1},{"label":"3년이 넘었어요","points":1},{"label":"3년 안에 받았어요","points":0}],"id":"h10","text":"청력검사를 마지막으로 받은 때는 언제인가요?"}]}]},"form":"<form class=\"consult-form\" id=\"consult-form-{{CODE}}\"><h3>상담 신청</h3><div class=\"consult-field\"><label for=\"consult-name{{ID}}\">이름</label><input autoComplete=\"name\" id=\"consult-name{{ID}}\" maxLength=\"120\" placeholder=\"성함을 입력해 주세요\" required=\"\" type=\"text\" name=\"name\"/></div><div class=\"consult-field\"><label for=\"consult-phone{{ID}}\">연락처</label><input autoComplete=\"tel\" id=\"consult-phone{{ID}}\" inputMode=\"numeric\" maxLength=\"13\" placeholder=\"010-0000-0000\" required=\"\" type=\"tel\" name=\"phone\" value=\"\"/></div><div class=\"consult-field\"><label for=\"consult-area{{ID}}\">상담 항목 <small>(선택)</small></label><select id=\"consult-area{{ID}}\" name=\"treatmentArea\"><option value=\"\" selected=\"\">선택해 주세요</option><option value=\"청력검사\">청력검사</option><option value=\"보청기 상담\">보청기 상담</option><option value=\"국가지원 보청기\">국가지원 보청기</option><option value=\"보청기 점검·관리\">보청기 점검·관리</option><option value=\"기타\">기타</option></select></div><div class=\"consult-field\"><label for=\"consult-time{{ID}}\">연락받기 편한 시간대 <small>(선택)</small></label><select id=\"consult-time{{ID}}\" name=\"preferredTime\"><option value=\"\" selected=\"\">선택해 주세요</option><option value=\"언제든 괜찮아요\">언제든 괜찮아요</option><option value=\"오전\">오전</option><option value=\"오후\">오후</option></select></div><div class=\"consult-field\"><label for=\"consult-symptom{{ID}}\">증상·문의 내용 <small>(선택)</small></label><textarea id=\"consult-symptom{{ID}}\" maxLength=\"1000\" name=\"symptom\" placeholder=\"예: TV 소리를 자꾸 키우게 돼요 / 부모님이 대화를 잘 못 알아들으세요\" rows=\"3\"></textarea></div><div class=\"consult-field\"><label for=\"consult-referral{{ID}}\">어디서 알고 오셨나요? <small>(선택)</small></label><select id=\"consult-referral{{ID}}\" name=\"referralAnswer\"><option value=\"\" selected=\"\">선택해 주세요</option><option value=\"naver_search\">네이버 검색</option><option value=\"naver_blog_cafe\">네이버 블로그·카페</option><option value=\"map_place\">지도/플레이스</option><option value=\"instagram\">인스타그램</option><option value=\"youtube\">유튜브</option><option value=\"ai\">AI에 물어봄(챗GPT·제미나이 등)</option><option value=\"friend\">지인 소개</option><option value=\"other\">기타</option></select></div><div class=\"consult-consent-row\"><label class=\"consult-consent\" for=\"consult-consent{{ID}}\"><input id=\"consult-consent{{ID}}\" required=\"\" type=\"checkbox\" name=\"consent\"/><span>개인정보수집·이용동의</span></label><button aria-controls=\"consult-consent-detail{{ID}}\" aria-expanded=\"false\" class=\"consult-consent-more\" type=\"button\">[자세히 보기]</button></div><button class=\"consult-submit\" type=\"submit\">상담 신청하기</button></form>","rules":[["완치|완벽(히|하게) 들","효과를 약속하는 말입니다. \"도움이 될 수 있습니다\"처럼 바꿔 주세요."],["100\\s*%|무조건|확실히 들","결과를 단정하는 말입니다. 사람마다 다를 수 있다고 적어 주세요."],["최고|최상|최저가|업계\\s*1위|유일","근거 자료가 없으면 쓸 수 없는 말입니다."],["난청(을|이)?\\s*(치료|개선|회복)|청력(을|이)?\\s*(회복|되찾|좋아)","보청기는 청력을 회복시키는 기기가 아닙니다. \"잘 듣도록 돕는다\"로 바꿔 주세요."],["공짜|무료 보청기|전액 지원","지원 대상과 본인 부담이 사람마다 달라 오해를 줄 수 있습니다."],["부작용(이)?\\s*(전혀\\s*)?없","의료기기 광고에 쓸 수 없는 말입니다."],["독일산|독일제|독일\\s*직수입","제조국은 제품마다 다를 수 있습니다. 제품 표시를 확인한 뒤 적어 주세요."]]};
  const B = D.base;
  const PHONE = '043-256-5600', TEL = 'tel:0432565600';
  const KEY = (k) => `rxc_${k}`;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const path = () => { const p = location.pathname.slice(B.length).replace(/\.html$/, '').replace(/(.)\/$/, '$1'); return p === '/index' || !p ? '/' : p; };
  const store = {
    get(k, d = null) { try { return JSON.parse(localStorage.getItem(KEY(k))) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(KEY(k), JSON.stringify(v)); } catch { /* 저장이 막힌 브라우저 */ } },
  };
  const lucide = (name, size, sw, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-${name}" aria-hidden="true">${body}</svg>`;

  const SIZES = [{ label: '보통', mark: '가', value: '0' }, { label: '크게', mark: '가+', value: '1' }, { label: '아주 크게', mark: '가++', value: '2' }];
  const sizeNow = () => document.documentElement.dataset.textSize ?? '0';
  function paintSize() {
    const v = sizeNow(), i = Math.max(0, SIZES.findIndex((s) => s.value === v)), cur = SIZES[i], nxt = SIZES[(i + 1) % SIZES.length];
    $$('.text-size-btn').forEach((b) => b.setAttribute('aria-pressed', String(b.classList.contains(`is-${v}`))));
    $$('.quick-text').forEach((b) => {
      b.setAttribute('aria-label', `글자 크기: 지금 ${cur.label}, 누르면 ${nxt.label}`);
      $('.quick-text-mark', b).textContent = cur.mark;
      b.dataset.next = nxt.value;
    });
  }
  function setSize(v) {
    if (v === '0') delete document.documentElement.dataset.textSize; else document.documentElement.dataset.textSize = v;
    try { localStorage.setItem(KEY('text-size'), v); } catch { /* 저장 없이 이 화면에만 적용 */ }
    paintSize();
  }
  $$('.text-size-btn').forEach((b) => b.addEventListener('click', () => setSize(/is-(\d)/.exec(b.className)[1])));
  $$('.quick-text').forEach((b) => b.addEventListener('click', () => setSize(b.dataset.next)));
  paintSize();

  $$('form.header-search').forEach((form) => {
    const input = $('input', form), openBtn = $('.header-search-open', form);
    const GLASS = '<path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle>';
    const mk = (cls, label, type, svg) => { const b = document.createElement('button'); b.type = type; b.className = cls; b.setAttribute('aria-label', label); b.innerHTML = svg; return b; };
    const go = mk('header-search-go', '검색', 'submit', lucide('search', 16, 2.2, GLASS));
    const x = mk('header-search-close', '검색창 닫기', 'button', lucide('x', 16, 2.2, '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>'));
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    const onDown = (e) => { if (!form.contains(e.target)) close(); };
    function open() {
      form.classList.add('is-open'); input.setAttribute('aria-hidden', 'false'); input.tabIndex = 0;
      openBtn.replaceWith(go, x); input.focus();
      document.addEventListener('keydown', onKey); document.addEventListener('mousedown', onDown);
    }
    function close() {
      if (!form.classList.contains('is-open')) return;
      form.classList.remove('is-open'); input.setAttribute('aria-hidden', 'true'); input.tabIndex = -1;
      x.remove(); go.replaceWith(openBtn);
      document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDown);
    }
    openBtn.addEventListener('click', open); x.addEventListener('click', close);
  });

  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('details.mobile-nav nav a');
    if (a) a.closest('details')?.removeAttribute('open');
  });
  $$('a.header-login').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    const back = path() + location.search;
    const ok = back.length <= 300 && back.startsWith('/') && !back.startsWith('//') && !/^\/(api|login|admin-login|register)(\/|\?|$)/u.test(back);
    location.assign(`${B}/login${ok ? `?next=${encodeURIComponent(back)}` : ''}`);
  }));

  const hero = $('section.hero');
  if (hero) {
    const photos = $$('.hero-photo', hero), picks = $$('.hero-pick', hero).slice(0, photos.length), panels = $$('.hero-mobile-panel', hero);
    let now = 0, timer = 0;
    const show = (i) => {
      now = i;
      photos.forEach((p, k) => p.classList.toggle('is-active', k === i));
      picks.forEach((p, k) => p.classList.toggle('is-active', k === i));
      panels.forEach((p, k) => { p.classList.toggle('is-active', k === i); p.setAttribute('aria-hidden', String(k !== i)); });
    };
    if (photos.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => show((now + 1) % photos.length), 5400);
    picks.forEach((p, i) => { const hold = () => { show(i); clearInterval(timer); }; p.addEventListener('mouseenter', hold); p.addEventListener('focus', hold); });
  }

  {
    const SKIP = 'a, button, h1, h3, script, style, .term-tip, .term-tip-pop, [data-no-tip], .sc-wrap, form';
    const WHERE = 'main .st-section p, main .st-section li, main .st-section td, main .st-section dd, main .st-summary p, main .st-summary dd, main .blog-body p, main .blog-body li, main .blog-body td, main .blog-answer, main .ans-detail, main .v3-body, main .health-body p, main .health-body dd, main .home-credentials-inner h2';
    const terms = D.terms.map((t) => ({ ...t, key: t.term.replace(/\s*\([^)]*\)\s*/gu, '').trim() })).filter((t) => t.key.length >= 2).sort((a, b) => b.key.length - a.key.length);
    const used = new Set();
    let opened = null, count = 0;
    const close = () => { if (opened) { opened.setAttribute('aria-expanded', 'false'); opened.classList.remove('is-open'); opened = null; } };
    const place = (btn) => {
      const pop = $('.term-tip-pop', btn);
      if (!pop) return;
      const r = btn.getBoundingClientRect(), w = Math.min(300, innerWidth - 24);
      pop.style.width = `${w}px`;
      pop.style.left = `${Math.max(12, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 12))}px`;
      const y = r.bottom + 10;
      pop.style.top = `${y + pop.offsetHeight > innerHeight - 90 ? Math.max(12, r.top - pop.offsetHeight - 10) : y}px`;
    };
    setTimeout(() => {
      for (const el of $$(WHERE)) {
        if (el.closest(SKIP)) continue;
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement?.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
        const nodes = [];
        for (let n = walker.nextNode(); n; n = walker.nextNode()) nodes.push(n);
        for (const node of nodes) {
          for (const t of terms) {
            if (used.has(t.key)) continue;
            const at = node.data.indexOf(t.key);
            if (at < 0) continue;
            used.add(t.key);
            const hit = node.splitText(at);
            hit.splitText(t.key.length);
            const id = `term-tip-${count++}`, btn = document.createElement('button');
            btn.type = 'button'; btn.className = 'term-tip'; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-describedby', id); btn.textContent = t.key;
            const pop = document.createElement('span');
            pop.className = 'term-tip-pop'; pop.id = id; pop.setAttribute('role', 'tooltip');
            const strong = document.createElement('strong');
            strong.textContent = t.term; pop.append(strong, document.createTextNode(t.meaning)); btn.append(pop); hit.replaceWith(btn);
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              const same = opened === btn;
              close();
              if (!same) { opened = btn; btn.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); place(btn); }
            });
            btn.addEventListener('mouseenter', () => place(btn)); btn.addEventListener('focus', () => place(btn));
            break;
          }
        }
      }
    }, 120);
    document.addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    addEventListener('scroll', close, { passive: true });
  }

  const digits = (s) => { let n = s.replace(/\D/g, ''); if (n.startsWith('82') && n.length >= 11) n = `0${n.slice(2)}`; return n; };
  function typing(s) {
    const n = digits(s).slice(0, 11), c = (...x) => { let i = 0; return x.map((l) => n.slice(i, (i += l))).filter(Boolean).join('-'); };
    if (n.startsWith('02')) return n.length <= 2 ? n : n.length <= 5 ? c(2, 3) : n.length <= 9 ? c(2, 3, 4) : c(2, 4, 4);
    return n.length <= 3 ? n : n.length <= 6 ? c(3, 3) : n.length <= 10 ? c(3, 3, 4) : c(3, 4, 4);
  }
  function normalPhone(s) {
    const n = digits(s), t = n.startsWith('02') ? n.slice(2) : n.slice(3);
    if (t.length >= 7) {
      const run = (d) => [...t].every((c, i) => i === 0 || Number(c) === Number(t[i - 1]) + d);
      if (/^(\d)\1*$/.test(t) || run(1) || run(-1)) return null;
    }
    const cut = (a, b) => `${n.slice(0, a)}-${n.slice(a, b)}-${n.slice(b)}`;
    if (/^01[016789]\d{7,8}$/.test(n) || /^0[3-6]\d\d{7,8}$/.test(n) || /^070\d{8}$/.test(n)) return n.length === 11 ? cut(3, 7) : cut(3, 6);
    if (/^02\d{7,8}$/.test(n)) return n.length === 10 ? cut(2, 6) : cut(2, 5);
    return null;
  }
  const PHONE_ERR = '휴대폰 번호를 010-0000-0000 형식으로 입력해 주세요.';

  const AI = [['chatgpt', ['chatgpt.com', 'chat.openai.com'], ['chatgpt.com', 'chatgpt', 'chat.openai.com', 'openai']], ['perplexity', ['perplexity.ai'], ['perplexity.ai', 'perplexity']], ['gemini', ['gemini.google.com', 'bard.google.com'], ['gemini.google.com', 'gemini', 'bard']], ['copilot', ['copilot.microsoft.com'], ['copilot.microsoft.com', 'copilot']], ['claude', ['claude.ai'], ['claude.ai', 'claude']]];
  const visit = (() => {
    try {
      const had = JSON.parse(sessionStorage.getItem(KEY('aivisit')));
      if (had?.landingPath) return had;
      const u = new URL(location.href), h = document.referrer ? new URL(document.referrer).hostname.toLowerCase().replace(/^(www|m)\./u, '') : null, utm = (u.searchParams.get('utm_source') ?? '').trim().toLowerCase();
      const hit = AI.find(([, hosts]) => h && hosts.some((x) => h === x || h.endsWith(`.${x}`))) ?? AI.find(([, , names]) => utm && names.includes(utm));
      const v = { aiSource: hit?.[0] ?? null, at: new Date().toISOString(), landingPath: path() };
      sessionStorage.setItem(KEY('aivisit'), JSON.stringify(v));
      return v;
    } catch { return { aiSource: null, landingPath: path() }; }
  })();

  let uid = 0;
  const DETAIL = (id) => `<dl class="consult-consent-detail" id="${id}"><div><dt>수집 항목</dt><dd>이름, 연락처 (선택: 상담 항목, 희망 시간대, 증상·문의 내용, 알게 된 경로, AI에 한 질문)</dd></div><div><dt>이용 목적</dt><dd>상담 연락과 상담 진행</dd></div><div><dt>보유 기간</dt><dd>신청일부터 1년간 보관한 뒤 삭제하며, 그 전에도 삭제를 요청하시면 바로 삭제해 드립니다.</dd></div><div><dt>동의 거부</dt><dd>동의하지 않으실 수 있으며, 이 경우 온라인 상담 신청은 어렵습니다. 전화(${PHONE})로는 상담하실 수 있습니다.</dd></div></dl>`;
  async function send(body) {
    if (D.demo) {
      const list = store.get('demo_inquiries', []);
      list.unshift({ id: Date.now().toString(36), at: new Date().toISOString(), status: 'new', ...body });
      store.set('demo_inquiries', list.slice(0, 200));
      return;
    }
    const r = await fetch(`${B}/api/inquiries`, { body: JSON.stringify(body), headers: { 'content-type': 'application/json' }, method: 'POST' });
    if (!r.ok) { const j = await r.json().catch(() => null); throw Object.assign(new Error(j?.error ?? '상담 신청을 받지 못했습니다. 잠시 후 다시 시도해 주세요.'), { field: j?.field, known: true }); }
  }
  const DEMO_NOTE = '데모 화면이라 실제 센터에는 전달되지 않았습니다. 관리자 화면의 상담 문의에서 볼 수 있습니다.';

  function wireForm(form, { source, onDone } = {}) {
    const f = (n) => form.elements[n], phone = f('phone'), submit = $('.consult-submit', form), row = $('.consult-consent-row', form), more = $('.consult-consent-more', form), ref = f('referralAnswer');
    const sfx = phone.id.replace('consult-phone', '');
    let busy = false, status = null, dlg = null;
    const phoneError = (msg) => {
      $('.consult-field-error', form)?.remove();
      if (!msg) { phone.removeAttribute('aria-invalid'); phone.removeAttribute('aria-describedby'); return; }
      phone.setAttribute('aria-invalid', 'true'); phone.setAttribute('aria-describedby', `consult-phone-error${sfx}`);
      phone.insertAdjacentHTML('afterend', `<p class="consult-field-error" id="consult-phone-error${sfx}">${esc(msg)}</p>`);
    };
    const say = (kind, msg) => {
      status?.remove(); status = null;
      if (!msg) return;
      status = document.createElement('p'); status.setAttribute('aria-live', 'polite'); status.className = `consult-status is-${kind}`; status.textContent = msg; submit.after(status);
    };
    const fail = (msg) => {
      say('error', msg);
      dlg?.remove();
      dlg = document.createElement('dialog'); dlg.className = 'consult-fail'; dlg.setAttribute('aria-labelledby', `consult-fail-title${sfx}`);
      dlg.innerHTML = `<h3 id="consult-fail-title${sfx}">상담 신청을 받지 못했습니다</h3><p>${esc(msg)}</p><p class="consult-fail-sub">잠시 후 다시 신청하시거나 아래 연락처로 문의해 주세요.</p><div class="consult-fail-actions"><a class="is-tel" href="${TEL}"><span class="st-call-label">전화 상담</span><span class="st-call-num">${PHONE}</span></a><button type="button">신청서로 돌아가기</button></div>`;
      form.append(dlg); $('button', dlg).addEventListener('click', () => dlg.close()); dlg.showModal();
    };
    const aiField = () => {
      const had = $('input[name="patientQuestion"]', form)?.closest('.consult-field');
      if (ref.value !== 'ai') { had?.remove(); return; }
      if (had) return;
      ref.closest('.consult-field').insertAdjacentHTML('afterend', `<div class="consult-field"><label for="consult-ai-question${sfx}">어떤 질문을 하셨나요? <small>(선택)</small></label><input aria-describedby="consult-ai-question-note${sfx}" autocomplete="off" id="consult-ai-question${sfx}" maxlength="100" name="patientQuestion" placeholder="예: 저녁에도 상담할 수 있나요?" type="text"/><p class="consult-field-note" id="consult-ai-question-note${sfx}">적지 않으셔도 상담에는 영향이 없습니다. 건강 정보는 적지 마세요.</p></div>`);
    };
    if (visit.aiSource && !ref.value) ref.value = 'ai';
    aiField(); ref.addEventListener('change', aiField);
    phone.addEventListener('input', () => { phone.value = typing(phone.value); phoneError(null); });
    phone.addEventListener('blur', () => phoneError(phone.value && !normalPhone(phone.value) ? PHONE_ERR : null));
    more.addEventListener('click', () => {
      const id = `consult-consent-detail${sfx}`, had = document.getElementById(id);
      if (had) had.remove(); else row.insertAdjacentHTML('afterend', DETAIL(id));
      more.setAttribute('aria-expanded', String(!had)); more.textContent = had ? '[자세히 보기]' : '[접기]';
    });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (busy) return;
      if (!normalPhone(phone.value)) { phoneError(PHONE_ERR); phone.focus(); return; }
      busy = true; submit.disabled = true; submit.textContent = '신청하는 중…'; say();
      const v = (n) => f(n)?.value || undefined;
      try {
        await send({ consent: f('consent').checked, name: f('name').value, phone: phone.value, preferredTime: v('preferredTime'), firstVisit: visit, referralAnswer: v('referralAnswer'), patientQuestion: ref.value === 'ai' ? v('patientQuestion') : undefined, source: `${source.label} · ${path()}`, symptom: f('symptom').value, treatmentArea: v('treatmentArea') });
        form.reset(); phoneError(null); aiField();
        say('ok', `상담 신청을 받았습니다. 내용을 확인한 뒤 희망하신 시간에 연락드리겠습니다.${D.demo ? ` ${DEMO_NOTE}` : ''}`);
        track('consult_submitted');
        onDone?.();
      } catch (err) {
        if (err.field === 'phone') { phoneError(err.message); say('error', err.message); } else fail(err.known ? err.message : '네트워크 연결이 불안정해 신청을 보내지 못했습니다.');
      } finally { busy = false; submit.disabled = false; submit.textContent = '상담 신청하기'; }
    });
  }
  function makeForm(source, { area = '', symptom = '', onDone } = {}) {
    const box = document.createElement('div');
    box.innerHTML = D.form.replaceAll('{{ID}}', `_m${++uid}_`).replaceAll('{{CODE}}', source.code);
    const form = box.firstElementChild;
    if (area) form.elements.treatmentArea.value = area;
    if (symptom) form.elements.symptom.defaultValue = symptom;
    wireForm(form, { source, onDone });
    return form;
  }
  $$('form.consult-form').forEach((form) => wireForm(form, { source: { code: 'home-form', label: '홈 하단 상담 폼' } }));

  const modal = document.createElement('dialog');
  modal.setAttribute('aria-label', '상담 신청'); modal.className = 'sc-consult'; document.body.append(modal);
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
  modal.addEventListener('close', () => modal.replaceChildren());
  function openConsult(source) {
    modal.innerHTML = '<div class="sc-consult-body"><button aria-label="닫기" class="sc-consult-close" type="button">×</button><div class="sc-consult-head"><small>이름과 연락처를 남겨 주세요. 연락받기 편한 시간대를 선택하시면 그 시간에 연락드립니다.</small></div></div>';
    const body = modal.firstElementChild;
    const form = makeForm(source, { onDone: () => {
      const done = document.createElement('div'); done.className = 'sc-consult-done';
      done.innerHTML = `<strong>상담 신청을 받았습니다.</strong><p>내용을 확인한 뒤 희망하신 시간에 연락드리겠습니다.${D.demo ? `<br>${DEMO_NOTE}` : ''}</p><button class="sc-btn" type="button">확인</button>`;
      $('.sc-btn', done).addEventListener('click', () => modal.close()); form.replaceWith(done);
    } });
    body.append(form);
    $('.sc-consult-close', modal).addEventListener('click', () => modal.close());
    if (!modal.open) modal.showModal();
  }
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const a = e.target.closest?.(`a[href="${B}/#consult"], a[href="#consult"]`);
    if (!a) return;
    e.preventDefault();
    const src = a.closest('.quick-menu') ? { code: 'quick', label: '퀵메뉴' } : a.closest('.mobile-nav') ? { code: 'mobile-nav', label: '모바일 메뉴' } : a.closest('.site-header') ? { code: 'gnb', label: '상단 메뉴(GNB)' } : a.closest('footer') ? { code: 'footer', label: '푸터' } : a.closest('.hero') ? { code: 'hero', label: '메인 슬라이드' } : { code: 'body', label: '본문 버튼' };
    a.closest('details')?.removeAttribute('open');
    openConsult(src);
  }, true);

  const HOLIDAYS = new Set(['2026-01-01', '2026-02-16', '2026-02-17', '2026-02-18', '2026-03-01', '2026-03-02', '2026-05-01', '2026-05-05', '2026-05-24', '2026-05-25', '2026-06-03', '2026-06-06', '2026-07-17', '2026-08-15', '2026-08-17', '2026-09-24', '2026-09-25', '2026-09-26', '2026-10-03', '2026-10-05', '2026-10-09', '2026-12-25', '2027-01-01', '2027-02-06', '2027-02-07', '2027-02-08', '2027-02-09', '2027-03-01', '2027-05-01', '2027-05-03', '2027-05-05', '2027-05-13', '2027-06-06', '2027-07-17', '2027-07-19', '2027-08-15', '2027-08-16', '2027-09-14', '2027-09-15', '2027-09-16', '2027-10-03', '2027-10-04', '2027-10-09', '2027-10-11', '2027-12-25', '2027-12-27']);
  function isOpen(now = new Date()) {
    const k = new Date(now.getTime() + 324e5), d = k.getUTCDay(), hm = `${String(k.getUTCHours()).padStart(2, '0')}:${String(k.getUTCMinutes()).padStart(2, '0')}`;
    return !HOLIDAYS.has(k.toISOString().slice(0, 10)) && d >= 1 && d <= 5 && hm >= '09:00' && hm < '18:00';
  }
  const care = $('.article-care');
  if (care && isOpen()) {
    $('.article-care-actions', care).innerHTML = `<a class="st-btn st-call-btn" href="${TEL}"><span class="st-call-label">지금 영업 중 · 전화 걸기</span><span class="st-call-num">${PHONE}</span></a>`;
    $('.article-care-note', care)?.remove();
  }

  const nextData = $('#rx-next-read');
  if (nextData) {
    const nx = JSON.parse(nextData.textContent), bar = document.createElement('div'), before = $('main footer.blog-sources');
    let closed = false;
    bar.className = 'next-read-bar'; bar.dataset.fbSection = '다음 글 띠'; bar.setAttribute('role', 'complementary'); bar.setAttribute('aria-label', '다음 글');
    bar.innerHTML = `<a href="${B}${esc(nx.href)}"><small>다음 글</small><b>${esc(nx.title)}</b><em aria-hidden="true">→</em></a><button aria-label="다음 글 안내 닫기" type="button">×</button>`;
    const check = () => {
      const max = document.documentElement.scrollHeight - innerHeight, on = !closed && max > 0 && scrollY / max >= 0.6;
      if (on && !bar.isConnected) { if (before) before.before(bar); else $('main').append(bar); } else if (!on && bar.isConnected) bar.remove();
    };
    $('button', bar).addEventListener('click', () => { closed = true; check(); });
    check(); addEventListener('scroll', check, { passive: true });
  }

  const agree = $('.login-consent input');
  if (agree) {
    const box = $('.login-buttons'), hint = $('.login-consent-hint'), q = new URLSearchParams(location.search), err = q.get('error');
    const paint = () => { box.classList.toggle('is-locked', !agree.checked); box.setAttribute('aria-disabled', String(!agree.checked)); box.inert = !agree.checked; if (agree.checked) hint.remove(); else box.after(hint); };
    agree.addEventListener('change', paint); paint();
    const MSG = { kakao_unavailable: '카카오 로그인을 준비 중입니다. 네이버로 로그인해 주세요.', naver_unavailable: '네이버 로그인을 준비 중입니다. 카카오로 로그인해 주세요.' };
    if (path() === '/login' && MSG[err]) $('.login-card').insertAdjacentHTML('afterbegin', `<p class="auth-alert" role="alert">${MSG[err]}</p>`);
    $$('a', box).forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); location.assign(`${B}/login?error=${a.classList.contains('kakao-login') ? 'kakao' : 'naver'}_unavailable`); }));
  }

  if (path() === '/health-guide' && new URLSearchParams(location.search).get('q')?.trim()) {
    const q = new URLSearchParams(location.search).get('q').trim(), body = $('.health-body');
    $('.health-search input').value = q;
    body.classList.remove('is-hub'); body.replaceChildren();
    fetch(`${B}/data/search.json`).then((r) => r.json()).then((S) => { body.innerHTML = window.rxSearch(q, S); });
  }
  const norm = (s) => s.toLowerCase().replace(/\s+/g, '');
  const SAME = { 지원금: '지원', 보조금: '지원', 국가지원: '지원', 가격: '가격', 비용: '비용' };
  window.rxSearch = (q, S) => {
    const words = [...new Set((/^보청기지원/.test(q.replace(/\s/g, '')) ? q.replace(/보청기\s*(?=지원)/, '보청기 ') : q).split(/\s+/).filter(Boolean).map((w) => SAME[w] ?? norm(w)))];
    const rest = words.filter((w) => w !== '보청기');
    const has = (t, w) => t.includes(w);
    const pick = (list, ws, every) => list.filter((x) => (every ? ws.every((w) => has(x.t, w)) : ws.some((w) => has(x.t, w))));
    const faqs = S.faqs.map((x) => ({ ...x, h: norm(x.q), b: norm(x.a), t: norm(`${x.q}${x.a}${x.k ?? ''}`) }));
    let hit = pick(faqs, words, true);
    if (!hit.length && rest.length) hit = pick(faqs, rest, false);
    if (!hit.length && rest.length < words.length) hit = pick(faqs, ['보청기'], true);
    const score = (x) => words.reduce((n, w) => n + (has(x.h, w) ? 2 : has(x.b, w) ? 1 : 0), 0);
    hit = hit.map((x, i) => ({ x, i })).sort((a, b) => score(b.x) - score(a.x) || a.i - b.i).map((o) => o.x).slice(0, 30);
    const answer = words.length > 1 ? S.answers.map((a) => ({ a, k: a.k.map(norm) })).find(({ k }) => words.every((w) => k.some((x) => x.includes(w) || w.includes(x))))?.a : null;
    const pages = hit.length || answer || q.length < 2 ? [] : S.pages.filter((p) => words.every((w) => has(norm(p.q + p.a + p.t), w))).slice(0, 8);
    const self = /보청기|청력|난청|귀|안\s*들/.test(q) ? `<p class="health-selfcheck"><a href="${B}/symptom-check?area=hearing">증상이 걱정되면 2분 자가체크를 참고해 보세요 →</a></p>` : '';
    const list = [...hit.map((x) => [x, `${esc(x.label)} 건강정보 더 보기 →`]), ...pages.map((x) => [x, '자세히 보기 →'])];
    return `<section aria-label="검색 결과"><h2 class="health-h2">‘${esc(q)}’ 검색 결과</h2>${self}${answer ? answer.html : ''}${list.length ? `<div class="blog-faq">${list.map(([x, m]) => `<details><summary>${esc(x.q)}</summary><p>${esc(x.a)}</p><a class="health-more" href="${B}${x.href}">${m}</a></details>`).join('')}</div>` : ''}${!list.length && !answer ? '<p class="blog-empty">찾으시는 내용이 없습니다. 다른 검색어를 입력하거나 상담으로 문의해 주세요.</p>' : ''}</section>`;
  };

  const card = $('.sc-card');
  if (card) selfCheck(card);
  function selfCheck(root) {
    const { ageBands, areas } = D.selfcheck, area0 = new URLSearchParams(location.search).get('area');
    const icon = (n, size) => `<svg aria-hidden="true" class="sketch-icon" fill="none" height="${size}" viewBox="0 0 64 64" width="${size}"><g class="sketch-icon-fill"><use href="${B}/sketch-icons.svg#${n}-fill"></use></g><use href="${B}/sketch-icons.svg#${n}-ink"></use></svg>`;
    let area = areas.find((a) => a.key === area0)?.key, age, sex, ans = {}, st = area ? { kind: 'age' } : { kind: 'area' }, started, finished;
    const C = () => areas.find((a) => a.key === area);

    function result(a) {
      let score = 0, max = 0; const red = [];
      for (const q of a.questions) {
        max += Math.max(...q.choices.map((c) => c.points));
        const c = q.choices[ans[q.id] ?? -1];
        if (c) { score += c.points; if (c.red) red.push(q.text); }
      }
      for (const b of a.bonus ?? []) if (ans[b.questionId] === b.choice && (!b.ages || b.ages.includes(age)) && (!b.sex || b.sex === sex)) score += b.points;
      const r = max > 0 ? score / max : 0;
      let level = r >= 0.45 ? 2 : r >= 0.2 ? 1 : 0;
      if (red.length) level = 3;
      const c = level === 0 ? r / 0.2 : level === 1 ? (r - 0.2) / 0.25 : level === 2 ? (r - 0.45) / 0.55 : Math.min(1, r / 0.6);
      const g = Math.round(25 * level + 24 * Math.min(1, Math.max(0, c)));
      return { gauge: Math.max(level === 0 ? 4 : g, g), level, red, score };
    }

    const COLORS = ['#2f8a5c', '#c99a1c', '#d9772b', '#a3253f'], INK = '#3a1f2c';
    const pt = (deg, r) => { const a = deg * Math.PI / 180; return [150 + r * Math.cos(a), 158 - r * Math.sin(a)]; };
    const arc = (a, b, r, n = 10) => Array.from({ length: n + 1 }, (_, i) => pt(a + (b - a) * i / n, r));
    function curve(p, loop = false) {
      const f = (n) => n.toFixed(1), s = loop ? [...p, p[0], p[1]] : p, at = (i) => s[Math.max(0, Math.min(s.length - 1, i))];
      let d = `M${f(s[0][0])} ${f(s[0][1])}`;
      const n = loop ? p.length : s.length - 1;
      for (let i = 0; i < n; i += 1) {
        const [a, b, c, e] = [at(loop && i === 0 ? p.length - 1 : i - 1), at(i), at(i + 1), at(i + 2)];
        d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
      }
      return loop ? `${d}Z` : d;
    }
    const shake = (p, k, rnd) => p.map(([x, y]) => [x + (rnd() - 0.5) * 2 * k, y + (rnd() - 0.5) * 2 * k]);
    function wedge(i, k, rnd, dx = 0, dy = 0) {
      const a = 180 - 45 * i - 1.2, b = 180 - (i + 1) * 45 + 1.2, mv = (p) => p.map(([x, y]) => [x + dx, y + dy]);
      const out = curve(shake(mv(arc(a, b, 122)), k, rnd)), back = curve(shake(mv(arc(b, a, 84)), k, rnd)).replace(/^M/, 'L');
      return `${out}${back}Z`;
    }
    function gauge(labels, level, value) {
      let seed = 7;
      const rnd = () => { seed = seed + 1831565813 >>> 0; let e = Math.imul(seed ^ seed >>> 15, 1 | seed); e ^= e + Math.imul(e ^ e >>> 7, 61 | e); return ((e ^ e >>> 14) >>> 0) / 4294967296; };
      const turn = 1.8 * Math.max(0, Math.min(100, value));
      const needle = curve(shake([[151, 152.5], [98, 155.8], [54, 158], [98, 160.2], [151, 163.5]], 0.5, rnd), true), line = curve(shake([[154, 157], [90, 157.4], [51, 158.5]], 0.9, rnd));
      const clip = wedge(level, 0, rnd);
      const wash = COLORS.map((c, i) => `<path d="${wedge(i, 1.2, rnd, 2, 2.5)}" fill="${c}" opacity="${i === level ? 0.85 : 0.18}"></path>`).join('');
      const hatch = Array.from({ length: 40 }, (_, i) => { const x = 20 + 7 * i; return `<path d="M${x} 164L${x + 150} 8"></path>`; }).join('');
      const rims = [122, 84].map((r) => `<g><path d="${curve(shake(arc(181, -1, r, 18), 0.6, rnd))}" stroke-width="2"></path><path d="${curve(shake(arc(183, -3, r + 1, 18), 1.2, rnd))}" opacity=".35" stroke-width=".9"></path></g>`).join('');
      const spokes = [180, 135, 90, 45, 0].map((d) => `<path d="${curve(shake([pt(d, 81), pt(d, 125)], 0.6, rnd))}" stroke-width="1.6"></path>`).join('');
      const active = `<path d="${wedge(level, 0.7, rnd)}" stroke="${COLORS[level]}" stroke-width="2.4"></path>`;
      const names = labels.map((t, i) => {
        const [x1, y1] = pt(180 - 45 * i - 2, 99), [x2, y2] = pt(180 - (i + 1) * 45 + 2, 99), on = i === level;
        return `<g><path d="M${x1.toFixed(1)} ${y1.toFixed(1)}A99 99 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" id="sc-gauge-label-${i}"></path><text fill="${on ? '#fff' : '#6f5a64'}" font-size="${on ? 13 : 12}" font-weight="${on ? 800 : 700}" letter-spacing="1"><textPath href="#sc-gauge-label-${i}" startOffset="50%" text-anchor="middle">${esc(t)}</textPath></text></g>`;
      }).join('');
      return `<svg aria-label="결과 단계 ${esc(labels[level] ?? '')}" class="sc-gauge" role="img" viewBox="18 26 268 146"><defs><clipPath id="sc-gauge-active"><path d="${clip}"></path></clipPath></defs>${wash}<g clip-path="url(#sc-gauge-active)" opacity=".35" stroke="#fff" stroke-linecap="round" stroke-width="1.4">${hatch}</g><g fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${rims}${spokes}${active}</g>${names}<g class="sc-gauge-needle" style="transform:rotate(${turn}deg);transform-origin:150px 158px"><path d="${needle}" fill="${INK}"></path><path d="${line}" fill="none" opacity=".4" stroke="${INK}" stroke-linecap="round" stroke-width="1"></path></g><circle cx="150" cy="158" fill="#fff" r="9" stroke="${INK}" stroke-width="2.2"></circle><circle cx="150" cy="158" fill="${COLORS[level]}" r="4"></circle></svg>`;
    }

    const go = (next) => { st = next; draw(); };
    const pane = (eyebrow, title, rest, why = '') => `<section aria-labelledby="sc-q" class="sc-pane"><p class="sc-eyebrow">${eyebrow}</p><h2 id="sc-q">${title}</h2>${why}${rest}</section>`;
    function draw(first = false) {
      const a = C(), N = a?.questions.length ?? 10, k = st.kind;
      if (area && k !== 'area' && started !== area) { started = area; finished = false; track('selfcheck_start'); }
      const stepNo = k === 'area' ? 0 : k === 'age' ? 1 : k === 'sex' ? 2 : k === 'q' ? 3 : 4;
      const pct = Math.round((k === 'area' ? 0 : k === 'age' ? 1 : k === 'sex' ? 2 : k === 'q' ? 3 + st.index : 3 + N) / (3 + N) * 100);
      if (first && k === 'area') { bind(); return; }
      let bar = $('.sc-progress', root);
      bar.setAttribute('aria-label', `진행 ${pct}%`); bar.setAttribute('aria-valuenow', pct); bar.firstElementChild.style.width = `${pct}%`;
      $$('.sc-steps li', root).forEach((li, i) => { li.className = i < stepNo ? 'is-done' : i === stepNo ? 'is-now' : ''; if (!li.className) li.removeAttribute('class'); if (i === stepNo) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
      const oldBack = $('.sc-back', root), needBack = k !== 'area' && k !== 'result';
      if (needBack && !oldBack) $('.sc-steps', root).insertAdjacentHTML('afterend', '<button class="sc-back" type="button">← 이전</button>'); else if (!needBack) oldBack?.remove();
      let html;
      if (k === 'area') html = pane('1단계', '어디가 신경 쓰이세요?', `<div class="sc-areas">${areas.map((x) => `<button aria-pressed="${area === x.key}" class="sc-area" data-v="${x.key}" type="button">${icon(x.icon, 64)}<strong>${esc(x.label)}</strong><small>${esc(x.hint)}</small></button>`).join('')}</div>`);
      else if (k === 'age') html = pane(`2단계 · ${esc(a.label)}`, '연령대를 골라 주세요.', `<div class="sc-chips">${ageBands.map((x) => `<button aria-pressed="${age === x.key}" data-v="${x.key}" type="button">${esc(x.label)}</button>`).join('')}</div>`);
      else if (k === 'sex') html = pane(`3단계 · ${esc(a.label)}`, '성별을 골라 주세요.', `<div class="sc-chips sc-chips-lg">${[['female', '여성'], ['male', '남성']].map(([v, t]) => `<button aria-pressed="${sex === v}" data-v="${v}" type="button">${icon('person', 40)}${t}</button>`).join('')}</div>`);
      else if (k === 'q') {
        const q = a.questions[st.index];
        html = pane(`문항 ${st.index + 1} / ${N} · ${esc(a.label)}`, esc(q.text), `<div class="sc-choices">${q.choices.map((c, i) => `<button aria-pressed="${ans[q.id] === i}" data-v="${i}" type="button">${esc(c.label)}<span aria-hidden="true">→</span></button>`).join('')}</div>`, q.why ? `<p class="sc-why">왜 묻나요? ${esc(q.why)}</p>` : '');
      } else {
        const r = result(a), L = a.levels[r.level];
        html = `<section aria-labelledby="sc-result" aria-live="polite" class="sc-pane sc-result"><p class="sc-eyebrow">결과 · ${esc(a.label)}</p><div class="sc-result-head">${gauge(a.levels.map((x) => x.label), r.level, r.gauge)}<div><span class="sc-level is-${r.level}">${esc(L.label)}</span><h2 id="sc-result">${esc(L.title)}</h2><p>${esc(L.advice)}</p></div></div>${r.red.length ? `<div class="sc-flags"><strong>바로 확인이 필요한 응답</strong><ul>${r.red.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}<div class="sc-actions"><button class="sc-btn" type="button">이 결과로 상담 신청</button><a class="sc-btn sc-btn-line" href="${B}${a.href}">${esc(a.label.replace(/\s*\(.*\)/, ''))} 상담 안내</a></div><p class="sc-note">이 결과는 진단이 아닙니다. 질환의 원인 확인과 진단은 의료기관에서 받으세요.</p></section>`;
        if (!finished) { finished = true; track('selfcheck_completed', { level: L.label, age, sex }); }
      }
      $('.sc-pane', root).outerHTML = html;
      bind();
    }
    function bind() {
      const back = $('.sc-back', root);
      if (back) back.onclick = () => go(st.kind === 'q' ? (st.index === 0 ? { kind: 'sex' } : { kind: 'q', index: st.index - 1 }) : st.kind === 'sex' ? { kind: 'age' } : { kind: 'area' });
      if (st.kind === 'result') { $('.sc-actions button', root).onclick = consult; return; }
      $$('.sc-pane button', root).forEach((b, i) => { b.onclick = () => {
        const v = b.dataset.v ?? areas[i].key;
        if (st.kind === 'area') { area = v; ans = {}; go({ kind: 'age' }); }
        else if (st.kind === 'age') { age = v; go({ kind: 'sex' }); }
        else if (st.kind === 'sex') { sex = v; go({ kind: 'q', index: 0 }); }
        else { const a = C(); ans[a.questions[st.index].id] = Number(v); go(st.index + 1 < a.questions.length ? { kind: 'q', index: st.index + 1 } : { kind: 'result' }); }
      }; });
    }
    function consult() {
      const a = C(), r = result(a), L = a.levels[r.level], dlg = document.createElement('dialog');
      dlg.setAttribute('aria-labelledby', 'sc-consult-title'); dlg.className = 'sc-consult';
      dlg.innerHTML = `<div class="sc-consult-body"><button aria-label="닫기" class="sc-consult-close" type="button">×</button><div class="sc-consult-head"><span class="sc-level is-${r.level}">${esc(L.label)}</span><p id="sc-consult-title">${esc(a.label)} 자가진단 결과로 상담을 신청합니다.</p><small>결과는 미리 채워 드렸습니다. 이름과 연락처만 남겨 주세요.</small></div></div>`;
      const symptom = `[2분 자가진단] ${a.label} · ${ageBands.find((x) => x.key === age)?.label ?? ''} · ${sex === 'male' ? '남성' : '여성'}\n결과: ${L.label}${r.red.length ? ` (확인 필요: ${r.red.join(' / ')})` : ''}`;
      const form = makeForm({ code: 'selfcheck', label: '2분 자가진단 결과' }, { area: a.consultArea, symptom, onDone: () => {
        const done = document.createElement('div'); done.className = 'sc-consult-done';
        done.innerHTML = `<strong>신청이 접수되었습니다.</strong><p>확인 후 영업시간 안에 전화드리겠습니다.${D.demo ? `<br>${DEMO_NOTE}` : ''}</p><button class="sc-btn" type="button">확인</button>`;
        $('.sc-btn', done).onclick = () => dlg.close(); form.replaceWith(done);
      } });
      dlg.firstElementChild.append(form);
      dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener('close', () => dlg.remove());
      $('.sc-consult-close', dlg).onclick = () => dlg.close();
      document.body.append(dlg); dlg.showModal();
    }
    draw(true);
  }

  function track(name, detail) { document.dispatchEvent(new CustomEvent('rx:track', { detail: { name, ...detail } })); }
  document.addEventListener('click', (e) => { if (e.target.closest?.('a[href^="tel:"]')) track('phone_click'); }, true);
})();
