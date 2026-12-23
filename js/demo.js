(() => {
  'use strict';
  const D = {"base":"/rexton-cheongju-demo","demo":true,"terms":[{"meaning":"높낮이가 다른 순수한 소리를 들려주고, 들을 수 있는 가장 작은 소리를 재는 검사","term":"순음 청력검사"},{"meaning":"낱말을 듣고 따라 말하며 말을 알아듣는 정도를 보는 검사","term":"어음 청력검사"},{"meaning":"소리의 높낮이별 청력 결과를 그린 그래프","term":"청력도(오디오그램)"},{"meaning":"소리의 크기를 나타내는 단위. 숫자가 클수록 더 큰 소리여야 들린다는 뜻","term":"dB(데시벨)"},{"meaning":"귓구멍 안에 들어가도록 귀 모양에 맞춰 만드는 보청기","term":"귓속형"},{"meaning":"본체는 귀 뒤에 걸고 가는 선으로 귓속 스피커에 소리를 보내는 형태","term":"RIC(오픈형)"},{"meaning":"들리지 않는 쪽 소리를 반대쪽 귀로 보내 주는 방식","term":"크로스(CROS)"},{"meaning":"청력 결과에 맞춰 보청기 소리를 조절하는 일","term":"피팅"},{"meaning":"건강보험이 장애인 보조기기 구입비를 지급하는 제도","term":"보조기기 급여"},{"meaning":"구입한 보청기가 처방에 맞는지 처방전을 발급한 이비인후과에서 확인해 주는 서류","term":"검수확인서"},{"meaning":"보청기를 구입하고 1년이 지난 뒤부터 해마다 한 번 점검·조절하는 관리. 비용을 청구할 수 있음(고시 용어로는 구입 뒤 단계의 적합관리)","term":"연 1회 적합관리"},{"meaning":"청력 측정 · 보청기 선택과 피팅 · 착용 뒤 적응을 돕는 보청기 전문 인력. 국가자격이 아닌 등록 민간자격","term":"청능사"},{"meaning":"보청기 소리에 익숙해지고 말을 알아듣는 연습을 하는 과정","term":"청능재활"},{"meaning":"보청기 소리가 새어 나와 다시 들어가며 나는 '삐' 소리","term":"피드백(하울링)"},{"meaning":"귀지가 보청기 안으로 들어가지 않게 막는 작은 부품","term":"귀지 필터"}],"selfcheck":{"ageBands":[{"key":"10s20s","label":"10~20대"},{"key":"30s","label":"30대"},{"key":"40s","label":"40대"},{"key":"50s","label":"50대"},{"key":"60s","label":"60대"},{"key":"70plus","label":"70대 이상"}],"areas":[{"bonus":[{"ages":["60s","70plus"],"choice":0,"points":1,"questionId":"h3"}],"consultArea":"청력검사","hint":"TV 소리 · 전화 통화 · 시끄러운 곳의 대화","href":"/hearing-test","icon":"p-ear","key":"hearing","label":"청력 (귀)","levels":[{"advice":"지금은 듣는 데 불편을 느끼는 신호가 거의 보이지 않습니다. 불편한 상황이 생기면 그때 청력검사로 확인해 보세요.","label":"괜찮음","level":0,"title":"지금은 괜찮아 보여요"},{"advice":"듣는 데 가벼운 불편이 있습니다. 비슷한 상황이 늘어나면 청력검사로 지금 상태를 확인해 보세요.","label":"가벼움","level":1,"title":"조금 더 지켜보셔도 돼요"},{"advice":"일상에서 듣는 데 불편을 느끼는 상황이 여러 가지입니다. 청력검사로 어느 높이의 소리가 얼마나 작게 들리는지 확인해 보세요.","label":"검사 권장","level":2,"title":"청력검사를 받아 보세요"},{"advice":"갑자기 안 들리게 됐거나 통증 · 진물 · 어지럼이 함께 있으면 보청기보다 이비인후과 진료가 먼저입니다. 가까운 시일 안에 진료를 받으세요.","label":"진료 먼저","level":3,"title":"이비인후과 진료를 먼저 받으세요"}],"questions":[{"choices":[{"label":"예","points":2},{"label":"가끔 그래요","points":1},{"label":"아니요","points":0}],"id":"h1","text":"가족보다 TV나 라디오 소리를 크게 틀게 되나요?"},{"choices":[{"label":"예","points":2},{"label":"가끔 그래요","points":1},{"label":"아니요","points":0}],"id":"h2","text":"전화 통화에서 상대 말을 되묻는 일이 잦나요?"},{"choices":[{"label":"예","points":2},{"label":"가끔 그래요","points":1},{"label":"아니요","points":0}],"id":"h3","text":"식당이나 모임처럼 여럿이 말하는 자리에서 대화를 따라가기 어렵나요?"},{"choices":[{"label":"예","points":2},{"label":"가끔 그래요","points":1},{"label":"아니요","points":0}],"id":"h4","text":"가족이나 주변에서 잘 알아듣지 못한다는 말을 들은 적이 있나요?"},{"choices":[{"label":"예","points":1},{"label":"가끔 그래요","points":1},{"label":"아니요","points":0}],"id":"h5","text":"아이 목소리 · 새소리 · 초인종처럼 높은 소리가 잘 안 들리나요?"},{"choices":[{"label":"예","points":1},{"label":"가끔 그래요","points":1},{"label":"아니요","points":0}],"id":"h6","text":"마스크를 쓴 사람의 말을 알아듣기 어렵나요?"},{"choices":[{"label":"예","points":1},{"label":"가끔 그래요","points":1},{"label":"아니요","points":0}],"id":"h7","text":"주변이 조용할 때 귀에서 '삐' 하거나 '웅' 하는 소리가 자주 들리나요?"},{"choices":[{"label":"예","points":3,"red":true},{"label":"아니요","points":0}],"id":"h8","text":"최근 며칠 사이 한쪽 귀가 갑자기 잘 안 들리게 됐나요?","why":"갑자기 생긴 청력 저하는 빨리 이비인후과 진료를 받아야 합니다."},{"choices":[{"label":"예","points":3,"red":true},{"label":"아니요","points":0}],"id":"h9","text":"귀가 아프거나 진물이 나거나, 어지럼이 함께 있나요?","why":"통증 · 진물 · 어지럼은 귀 질환의 신호일 수 있어 진료가 먼저입니다."},{"choices":[{"label":"받은 적 없어요","points":1},{"label":"3년이 넘었어요","points":1},{"label":"3년 안에 받았어요","points":0}],"id":"h10","text":"청력검사를 마지막으로 받은 때는 언제인가요?"}]}]},"form":"<form class=\"consult-form\" id=\"consult-form-{{CODE}}\"><h3>상담 신청</h3><div class=\"consult-field\"><label for=\"consult-name{{ID}}\">이름</label><input autoComplete=\"name\" id=\"consult-name{{ID}}\" maxLength=\"120\" placeholder=\"성함을 입력해 주세요\" required=\"\" type=\"text\" name=\"name\"/></div><div class=\"consult-field\"><label for=\"consult-phone{{ID}}\">연락처</label><input autoComplete=\"tel\" id=\"consult-phone{{ID}}\" inputMode=\"numeric\" maxLength=\"13\" placeholder=\"010-0000-0000\" required=\"\" type=\"tel\" name=\"phone\" value=\"\"/></div><div class=\"consult-field\"><label for=\"consult-area{{ID}}\">상담 항목 <small>(선택)</small></label><select id=\"consult-area{{ID}}\" name=\"treatmentArea\"><option value=\"\" selected=\"\">선택해 주세요</option><option value=\"청력검사\">청력검사</option><option value=\"보청기 상담\">보청기 상담</option><option value=\"국가지원 보청기\">국가지원 보청기</option><option value=\"보청기 점검·관리\">보청기 점검·관리</option><option value=\"기타\">기타</option></select></div><div class=\"consult-field\"><label for=\"consult-time{{ID}}\">연락받기 편한 시간대 <small>(선택)</small></label><select id=\"consult-time{{ID}}\" name=\"preferredTime\"><option value=\"\" selected=\"\">선택해 주세요</option><option value=\"언제든 괜찮아요\">언제든 괜찮아요</option><option value=\"오전\">오전</option><option value=\"오후\">오후</option></select></div><div class=\"consult-field\"><label for=\"consult-symptom{{ID}}\">증상·문의 내용 <small>(선택)</small></label><textarea id=\"consult-symptom{{ID}}\" maxLength=\"1000\" name=\"symptom\" placeholder=\"예: TV 소리를 자꾸 키우게 돼요 / 부모님이 대화를 잘 못 알아들으세요\" rows=\"3\"></textarea></div><div class=\"consult-field\"><label for=\"consult-referral{{ID}}\">어디서 알고 오셨나요? <small>(선택)</small></label><select id=\"consult-referral{{ID}}\" name=\"referralAnswer\"><option value=\"\" selected=\"\">선택해 주세요</option><option value=\"naver_search\">네이버 검색</option><option value=\"naver_blog_cafe\">네이버 블로그·카페</option><option value=\"map_place\">지도/플레이스</option><option value=\"instagram\">인스타그램</option><option value=\"youtube\">유튜브</option><option value=\"ai\">AI에 물어봄(챗GPT·제미나이 등)</option><option value=\"friend\">지인 소개</option><option value=\"other\">기타</option></select></div><div class=\"consult-consent-row\"><label class=\"consult-consent\" for=\"consult-consent{{ID}}\"><input id=\"consult-consent{{ID}}\" required=\"\" type=\"checkbox\" name=\"consent\"/><span>개인정보수집·이용동의</span></label><button aria-controls=\"consult-consent-detail{{ID}}\" aria-expanded=\"false\" class=\"consult-consent-more\" type=\"button\">[자세히 보기]</button></div><button class=\"consult-submit\" type=\"submit\">상담 신청하기</button></form>","rules":[["완치|완벽(히|하게) 들","효과를 약속하는 말입니다. \"도움이 될 수 있습니다\"처럼 바꿔 주세요."],["100\\s*%|무조건|확실히 들","결과를 단정하는 말입니다. 사람마다 다를 수 있다고 적어 주세요."],["최고|최상|최저가|업계\\s*1위|유일","근거 자료가 없으면 쓸 수 없는 말입니다."],["난청(을|이)?\\s*(치료|개선|회복)|청력(을|이)?\\s*(회복|되찾|좋아)","보청기는 청력을 회복시키는 기기가 아닙니다. \"잘 듣도록 돕는다\"로 바꿔 주세요."],["공짜|무료 보청기|전액 지원","지원 대상과 본인 부담이 사람마다 달라 오해를 줄 수 있습니다."],["부작용(이)?\\s*(전혀\\s*)?없","의료기기 광고에 쓸 수 없는 말입니다."],["독일산|독일제|독일\\s*직수입","제조국은 제품마다 다를 수 있습니다. 제품 표시를 확인한 뒤 적어 주세요."]]}, B = D.base;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(`rxc_${k}`)) ?? d; } catch { return d; } };
  const set = (k, v) => { try { localStorage.setItem(`rxc_${k}`, JSON.stringify(v)); } catch { /* 저장이 막힌 브라우저 */ } };
  const p = location.pathname.slice(B.length).replace(/\.html$/, '').replace(/(.)\/$/, '$1'), path = p === '/index' || !p ? '/' : p;
  const login = () => { try { return sessionStorage.getItem('rxc_demo_login') === '1'; } catch { return false; } };
  const today = () => new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10);
  const editing = login() && new URLSearchParams(location.search).get('edit') === '1';
  const A = get('demo_admin', {});

  const INLINE = /^(BR|SUP|STRONG|B|EM|I|A|SMALL|SPAN|U)$/;
  const plain = (e) => e.textContent.replace(/\s+/g, ' ').trim();
  function fields() {
    const out = [];
    for (const e of $$('main *')) {
      if (e.closest('form, dialog, svg, script, style, nav, .sc-wrap, button') || out.some((x) => x.contains(e))) continue;
      if (![...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim())) continue;
      if ([...e.querySelectorAll('*')].every((c) => INLINE.test(c.tagName))) out.push(e);
    }
    return out;
  }
  const list = fields(), org = list.map((e) => [plain(e), e.innerHTML]);
  const mine = A.texts?.[path] ?? [];
  for (const t of mine) { const i = org[t.i]?.[0] === t.o ? t.i : org.findIndex((x) => x[0] === t.o); if (i >= 0) list[i].innerHTML = t.h; }

  const c = A.notice;
  if (c?.text && (!c.from || c.from <= today()) && (!c.to || c.to >= today())) {
    const n = document.createElement('div'); n.className = 'rx-notice'; n.setAttribute('role', 'status'); n.innerHTML = '<div class="clinical-shell"></div>'; n.firstChild.textContent = c.text;
    $('.top-bar')?.after(n);
  }

  const lf = path === '/admin-login' && $('.auth-form');
  if (lf) {
    const msg = document.createElement('p'); msg.className = 'rx-login-msg'; msg.setAttribute('aria-live', 'polite');
    const tip = document.createElement('p'); tip.className = 'rx-login-tip'; tip.textContent = '시연용 계정 — 아이디 rexton, 비밀번호 demo1234';
    lf.append(msg, tip);
    lf.addEventListener('submit', (e) => {
      e.preventDefault();
      if (lf.elements.email.value.trim() === 'rexton' && lf.elements.password.value === 'demo1234') { sessionStorage.setItem('rxc_demo_login', '1'); location.href = `${B}/admin`; } else msg.textContent = '입력한 정보를 다시 확인해 주세요.';
    });
  }

  if (!login()) {
    const h = document.referrer ? new URL(document.referrer).hostname : '';
    const src = !h ? 'direct' : h === location.hostname ? 'internal' : /naver/.test(h) ? 'naver' : /google/.test(h) ? 'google' : /chatgpt|openai|gemini|claude|perplexity|copilot/.test(h) ? 'ai' : 'etc';
    const add = (t) => { const l = get('demo_events', []); l.push({ d: today(), t, p: path, s: src }); set('demo_events', l.slice(-500)); };
    add('view'); document.addEventListener('rx:track', (e) => add(e.detail.name));
  }
  if (!editing) return;

  document.documentElement.classList.add('rx-editing');
  const bar = document.createElement('div'); bar.className = 'rx-editbar'; bar.innerHTML = '<span>점선 칸을 누르면 글을 고칠 수 있습니다. 다른 곳을 누르면 저장됩니다.</span><b aria-live="polite"></b>'; document.body.append(bar);
  const say = (t, bad) => { const b = $('b', bar); b.textContent = t; b.className = bad ? 'is-bad' : ''; };
  list.forEach((e) => e.classList.add('rx-field'));
  let now = null, before = '';
  const clean = (e) => { const d = e.cloneNode(true); d.classList.remove('rx-field'); $$('*', d).forEach((x) => { if (!INLINE.test(x.tagName)) x.replaceWith(...x.childNodes); else [...x.attributes].forEach((a) => { if (!/^(class|href|id|target|rel)$/.test(a.name) || /javascript:/i.test(a.value)) x.removeAttribute(a.name); }); }); return d.innerHTML; };
  function done() {
    const e = now; if (!e) return; now = null; e.removeAttribute('contenteditable');
    if (e.innerHTML === before) return;
    const hit = D.rules.map(([r, why]) => [new RegExp(r).exec(e.textContent)?.[0], why]).find((x) => x[0]);
    if (hit) { e.innerHTML = before; say(`"${hit[0]}" — ${hit[1]}`, true); return; }
    if (!plain(e)) { e.innerHTML = before; say('빈 칸으로는 저장할 수 없습니다.', true); return; }
    const i = list.indexOf(e), s = get('demo_admin', {});
    const both = org.flatMap((x, j) => (j === i || (x[1] === org[i][1] && !list[j].offsetParent) ? [j] : []));
    s.texts ??= {}; s.texts[path] = (s.texts[path] ?? []).filter((x) => !both.includes(x.i));
    const h = clean(e); if (h !== org[i][1]) both.forEach((j) => s.texts[path].push({ i: j, o: org[j][0], h }));
    both.forEach((j) => { if (j !== i) list[j].innerHTML = h; });
    s.log = [{ at: new Date().toISOString(), what: `문구 수정 (${path === '/' ? '홈' : path}) — ${plain(e).slice(0, 40)}` }, ...(s.log ?? [])].slice(0, 300);
    set('demo_admin', s); say('저장했습니다.');
  }
  addEventListener('click', (ev) => {
    const e = ev.target.closest?.('.rx-field');
    if (ev.target.closest?.('a, button, summary, form') && !(e && e === now)) { ev.preventDefault(); if (!e && !ev.target.closest('summary')) ev.stopPropagation(); }
    if (e === now && e) return;
    done(); if (!e) return;
    now = e; before = e.innerHTML; e.contentEditable = 'true'; e.focus(); say('');
  }, true);
  addEventListener('paste', (ev) => { if (!now) return; ev.preventDefault(); document.execCommand('insertText', false, ev.clipboardData.getData('text/plain')); }, true);
  addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && now) { now.innerHTML = before; now.blur(); done(); } });
  addEventListener('blur', done);
})();
