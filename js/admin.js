(() => {
  'use strict';
  const S = JSON.parse(document.getElementById('seed').textContent), B = S.base;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  if (sessionStorage.getItem('rxc_demo_login') !== '1') { location.replace(`${B}/admin-login`); return; }
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(`rxc_${k}`)) ?? d; } catch { return d; } };
  const set = (k, v) => localStorage.setItem(`rxc_${k}`, JSON.stringify(v));
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const when = (iso) => new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(iso));
  const today = () => new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10);
  const A = () => get('demo_admin', {});
  const save = (s, what) => { if (what) s.log = [{ at: new Date().toISOString(), what }, ...(s.log ?? [])].slice(0, 300); set('demo_admin', s); };
  const EX = '<span class="ex">예시</span>', NM = '<span class="nm">미측정</span>';
  const STATUS = { new: '새 문의', called: '연락함', done: '완료', cancel: '취소' };

  if (!A().seeded) {
    const at = (h) => new Date(Date.now() - h * 36e5).toISOString();
    set('demo_inquiries', [...get('demo_inquiries', []),
      { id: 'ex1', example: true, at: at(3), status: 'new', name: '김○○', phone: '010-0000-0001', treatmentArea: '국가지원 보청기', preferredTime: '오전', symptom: '아버지가 청각장애 등록을 하셨는데 지원금을 받으려면 무엇부터 해야 하는지 궁금합니다.', referralAnswer: 'naver_search' },
      { id: 'ex2', example: true, at: at(27), status: 'called', name: '이○○', phone: '010-0000-0002', treatmentArea: '보청기 상담', preferredTime: '오후', symptom: '귓속형과 오픈형을 둘 다 착용해 보고 싶습니다.', referralAnswer: 'ai', memo: '금요일 오후 방문' }]);
    const s = A(); s.seeded = today(); save(s);
  }

  function ask(msg, ok) { const d = $('#dlg'); $('p', d).textContent = msg; d.showModal(); $$('button', d).forEach((b) => { b.onclick = () => { d.close(); if (b.value === 'ok') ok(); }; }); }
  const bad = (t) => S.rules.map(([r, why]) => [new RegExp(r).exec(t)?.[0], why]).find((x) => x[0]);
  const head = (t, sub = '') => `<h1>${t}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}`;
  const waiting = () => S.posts.filter((x) => x.ask && !A().ok?.[x.p]);
  const fresh = () => get('demo_inquiries', []).filter((x) => x.status === 'new');

  const V = {
    home: ['오늘 할 일', () => {
      const q = fresh(), w = waiting(), n = A().notice;
      const li = [q.length && `<li><a href="#inbox">새 문의 ${q.length}건에 전화하기</a><span>${esc(q[0].name)} 님 · ${esc(q[0].treatmentArea || '상담')}</span></li>`, w.length && `<li><a href="#posts">새 글 ${w.length}편 확인하기</a><span>대표님이 주신 질문으로 쓴 글입니다.</span></li>`].filter(Boolean).join('');
      return `${head('오늘 할 일')}${li ? `<ul class="todo">${li}</ul>` : '<p class="empty">지금은 할 일이 없습니다.</p>'}
      <h2>휴무 공지</h2><p>${n?.text ? `${esc(n.text)} <a href="#notice">바꾸기</a>` : '올린 공지가 없습니다.<br><a href="#notice">공지 올리기</a>'}</p>
      <h2>최근 바꾼 내용</h2>${logTable((A().log ?? []).slice(0, 5))}`;
    }],
    inbox: ['상담 문의', () => {
      const l = get('demo_inquiries', []);
      return `${head('상담 문의', '홈페이지에서 남긴 상담 신청이 여기에 모입니다.')}<p><button type="button" class="btn line" id="csv">엑셀 파일로 받기</button></p>
      <div class="cards">${l.map((x) => `<article class="card" data-id="${esc(x.id)}"><header><b>${esc(x.name)}</b> <a href="tel:${esc(x.phone.replace(/\D/g, ''))}">${esc(x.phone)}</a>${x.example ? EX : ''}<time>${when(x.at)}</time></header>
      <p>${esc(x.symptom) || '남긴 글이 없습니다.'}</p><dl><div><dt>상담 분야</dt><dd>${esc(x.treatmentArea || '선택 안 함')}</dd></div><div><dt>희망 시간</dt><dd>${esc(x.preferredTime || '선택 안 함')}</dd></div><div><dt>알게 된 곳</dt><dd>${esc(REF[x.referralAnswer] ?? (x.referralAnswer || '선택 안 함'))}${x.patientQuestion ? ` — “${esc(x.patientQuestion)}”` : ''}</dd></div></dl>
      <div class="row"><label>상태<select data-st>${Object.entries(STATUS).map(([k, v]) => `<option value="${k}"${k === x.status ? ' selected' : ''}>${v}</option>`).join('')}</select></label><label class="grow">메모<input data-memo maxlength="100" value="${esc(x.memo)}"></label></div></article>`).join('') || '<p class="empty">아직 문의가 없습니다.</p>'}</div>`;
    }],
    posts: ['글 관리', () => {
      const ok = A().ok ?? {}, mine = S.posts.filter((x) => x.ask);
      return `${head('글 관리', '대표님이 주신 질문 4가지로 쓴 글입니다. 읽어 보시고 맞으면 확인을 눌러 주세요.')}
      <div class="cards">${mine.map((x) => `<article class="card" data-p="${x.p}"><header><b>${esc(x.t)}</b><span class="st${ok[x.p] ? ' on' : ''}">${ok[x.p] ? '확인함' : '확인 전'}</span></header><p>주신 질문: “${esc(x.ask)}”<br>${x.isNew ? '새로 쓴 글입니다.' : '원래 있던 글을 질문에 맞춰 고쳤습니다.'}${x.wait ? '<br><strong class="warn">렉스톤을 독일 브랜드로 소개할 근거 자료가 필요합니다.</strong>' : ''}</p><div class="row"><a class="btn line" href="${B}${x.p}" target="_blank" rel="noopener">글 보기</a><button type="button" class="btn" data-ok>${ok[x.p] ? '확인 취소' : '확인'}</button></div></article>`).join('')}</div>
      <h2>전체 글 ${S.posts.length}편</h2><div class="scroll"><table><thead><tr><th>제목</th><th>분류</th><th>날짜</th></tr></thead><tbody>${[...S.posts].sort((a, b) => b.d.localeCompare(a.d)).map((x) => `<tr><td><a href="${B}${x.p}" target="_blank" rel="noopener">${esc(x.t)}</a></td><td class="nw">${esc(x.c)}</td><td class="nw">${x.d}</td></tr>`).join('')}</tbody></table></div>`;
    }],
    notice: ['휴무 공지', () => {
      const n = A().notice ?? {};
      return `${head('휴무 공지', '모든 페이지 맨 위에 한 줄로 보입니다. 끝나는 날이 지나면 저절로 내려갑니다.')}
      <form class="form" id="nf"><label class="wide">공지 글<input name="text" maxlength="60" required value="${esc(n.text)}" placeholder="예: 1월 1일(금)은 쉽니다. 4일(월)부터 상담합니다."></label><label>시작하는 날<input type="date" name="from" value="${esc(n.from)}"></label><label>끝나는 날<input type="date" name="to" value="${esc(n.to)}"></label><p class="warn wide" aria-live="polite"></p><div class="row wide"><button class="btn">공지 올리기</button>${n.text ? '<button type="button" class="btn line" id="nd">공지 내리기</button>' : ''}</div></form>`;
    }],
    edit: ['문구 수정', () => `${head('문구 수정', '아래 화면에서 고칠 글을 누르고 바로 써 넣으세요. 보청기 광고에 쓸 수 없는 말은 저장되지 않습니다.')}
      <div class="tabs">${S.edit.map(([p, t], i) => `<button type="button" data-go="${p}" aria-pressed="${!i}">${esc(t)}</button>`).join('')}</div><div class="tabs wide-only"><button type="button" data-w="pc" aria-pressed="true">PC 화면</button><button type="button" data-w="m" aria-pressed="false">휴대폰 화면</button></div><div class="edbox" id="eb"><iframe id="ed" title="문구 수정 화면" src="${B}/?edit=1"></iframe></div><p><button type="button" class="btn line" id="reset">모두 처음 글로 되돌리기</button></p>`],
    monitor: ['모니터', monitor],
    log: ['변경 기록', () => `${head('변경 기록')}${logTable(A().log ?? [])}`],
    link: ['연동', () => `${head('연동', '홈페이지를 정식으로 열 때 연결하는 항목입니다.')}<div class="scroll"><table><thead><tr><th>항목</th><th>하는 일</th><th>상태</th></tr></thead><tbody>
      <tr><td>문의 알림</td><td>상담 신청이 오면 담당자 휴대전화로 알림</td><td class="nw">연결 전</td></tr><tr><td>구글·네이버 검색 등록</td><td>검색 결과에 홈페이지 노출, 검색어별 방문 확인</td><td class="nw">연결 전</td></tr><tr><td>주간 성과 정리</td><td>그로스AX가 방문·문의 수를 모아 매주 달라진 점을 정리</td><td class="nw">연결 전</td></tr></tbody></table></div>`],
  };
  const REF = { naver_search: '네이버 검색', naver_blog_cafe: '네이버 블로그·카페', map_place: '지도/플레이스', ai: 'AI 답변', friend: '지인 소개' };
  function logTable(l) { return l.length ? `<div class="scroll"><table><thead><tr><th>시각</th><th>바꾼 내용</th></tr></thead><tbody>${l.map((x) => `<tr><td class="nw">${when(x.at)}</td><td>${esc(x.what)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="empty">아직 바꾼 내용이 없습니다.</p>'; }

  function monitor() {
    let x = 20261223; const r = () => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; };
    const end = Date.now() + 9 * 36e5 - 864e5, days = Array.from({ length: 30 }, (_, i) => { const d = new Date(end - (29 - i) * 864e5), off = [0, 6].includes(d.getUTCDay()); return { d: `${d.getUTCMonth() + 1}/${d.getUTCDate()}`, off, v: Math.round((off ? 6 : 17) + r() * 11 + i * 0.25) }; });
    const sum = (a, b) => days.slice(a, b).reduce((t, d) => t + d.v, 0), w = sum(23, 30), p = sum(16, 23), max = Math.max(...days.map((d) => d.v));
    const diff = (a, b) => { const n = Math.round((a - b) / b * 100); if (!n) return '<span class="df eq">그대로</span>'; return `<span class="df ${n < 0 ? 'dn' : ''}">${n < 0 ? '▼' : '▲'} ${Math.abs(n)}%</span>`; };
    const k = (t, a, b, u = '') => `<div><dt>${t}</dt><dd><b>${a}${u}</b><small>지난주 ${b}${u} ${diff(a, b)}</small></dd></div>`, m = (t, why) => `<div><dt>${t}</dt><dd><b class="nm">미측정</b><small>${why}</small></dd></div>`;
    const N = innerWidth < 600 ? 14 : 30; // 휴대폰은 옆으로 밀지 않게 2주만
    const src = [['네이버 검색', .44, .47], ['구글 검색', .16, .15], ['AI 답변', .07, .04], ['기타(다음·빙·SNS·광고)', .11, .12], ['직접 방문·홈페이지 안 이동', .22, .22]], ev = get('demo_events', []), cnt = (t) => ev.filter((e) => e.t === t).length;
    const top = [['/', '홈', .27], ...['/blog/hearing-aid-support-steps', '/blog/in-ear-vs-behind-ear-hearing-aids', '/blog/how-to-clean-hearing-aids', '/blog/german-hearing-aid-strengths'].map((q, i) => [q, S.posts.find((y) => y.p === q).t, [.15, .11, .08, .06][i]])], views = Math.round(w * 2.3);
    const asks = [...S.posts.filter((y) => y.ask).map((y) => y.t), '청주에서 보청기 상담받을 곳을 알려 주세요', '청주 렉스톤 보청기 센터는 어디인가요?'];
    return `${head('모니터', '최근 7일을 지난주와 비교합니다.')}<p class="note">${EX} 표시는 화면을 보여 드리려고 넣은 숫자입니다.<br>홈페이지를 정식으로 열면 실제 숫자로 바뀝니다.<br>지금 이 브라우저에서 기록된 실제 이용: 페이지 보기 ${cnt('view')}번 · 전화 단추 ${cnt('phone_click')}번 · 상담 신청 ${cnt('consult_submitted')}번 · 자가체크 완료 ${cnt('selfcheck_completed')}번</p>
    <h2>최근 7일 ${EX}</h2><dl class="kpi">${k('방문', w, p, '명')}${k('조회수', views, Math.round(p * 2.1), '회')}${k('상담 접수', 5, 4, '건')}${k('전화·상담 단추', 19, 16, '번')}</dl>
    <h2>날짜별 방문 ${N}일 ${EX}</h2><figure class="chart"><svg viewBox="0 0 ${46 + N * 22.6} 190" role="img" aria-label="날짜별 방문 ${N}일 막대그래프(예시 값). 가장 많은 날 ${max}명">${[0, .5, 1].map((g) => `<line x1="34" x2="${42 + N * 22.6}" y1="${160 - g * 140}" y2="${160 - g * 140}"/><text x="28" y="${164 - g * 140}" text-anchor="end">${Math.round(max * g)}</text>`).join('')}${days.slice(-N).map((d, i) => `<rect class="${i >= N - 7 ? 'now' : ''}" x="${40 + i * 22.6}" y="${160 - d.v / max * 140}" width="16" height="${d.v / max * 140}"><title>${d.d} 방문 ${d.v}명</title></rect>${i % 7 === (N - 2) % 7 ? `<text x="${48 + i * 22.6}" y="180" text-anchor="middle">${d.d}</text>` : ''}`).join('')}</svg><figcaption>진한 막대가 최근 7일입니다.<br>주말에는 방문이 줄어듭니다.</figcaption></figure>
    <h2>들어온 경로 ${EX}</h2><div class="scroll"><table class="num"><thead><tr><th>경로</th><th>최근 7일</th><th>지난주</th><th>변화</th></tr></thead><tbody>${src.map(([t, a, b]) => [t, Math.round(w * a), Math.round(p * b)]).map(([t, a, b]) => `<tr><td>${t}</td><td>${a}</td><td>${b}</td><td>${diff(a, b)}</td></tr>`).join('')}</tbody></table></div>
    <h2>많이 본 페이지 ${EX}</h2><div class="scroll"><table class="num"><thead><tr><th>페이지</th><th>조회수</th></tr></thead><tbody>${top.map(([q, t, a]) => `<tr><td><a href="${B}${q}" target="_blank" rel="noopener">${esc(t)}</a></td><td>${Math.round(views * a)}</td></tr>`).join('')}</tbody></table></div>
    <h2>AI 답과 검색</h2><p>손님이 묻는 말 그대로 AI에 물어, 답에 센터 이름이나 홈페이지 주소가 나오는지 매주 확인합니다.</p><dl class="kpi three">${m('답에 센터 이름이 나온 비율', '정식 오픈 뒤 첫 월요일 09:00에 측정')}${m('답에 홈페이지 링크가 붙은 비율', '정식 오픈 뒤 첫 월요일 09:00에 측정')}${m('구글·네이버 검색에 나오는 페이지', '검색 등록 뒤 매주 월요일에 확인')}</dl><div class="scroll"><table class="ai"><thead><tr><th>질문</th><th>ChatGPT</th><th>Gemini</th><th>Claude</th></tr></thead><tbody>${asks.map((q) => `<tr><td>${esc(q)}</td><td>${NM}</td><td>${NM}</td><td>${NM}</td></tr>`).join('')}</tbody></table></div>
    <h2>AI·검색 준비 상태</h2><div class="scroll"><table><tbody>${S.aeo.map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div>`;
  }

  const bind = {
    inbox() {
      const l = get('demo_inquiries', []);
      $$('.card').forEach((c) => { const x = l.find((y) => String(y.id) === c.dataset.id);
        $('[data-st]', c).onchange = (e) => { x.status = e.target.value; set('demo_inquiries', l); save(A(), `${x.name} 님 문의 → ${STATUS[x.status]}`); nav(); };
        $('[data-memo]', c).onchange = (e) => { x.memo = e.target.value; set('demo_inquiries', l); }; });
      $('#csv').onclick = () => {
        const cell = (v) => { const s = String(v ?? ''); return `"${(/^[=+\-@\t]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`; };
        const t = [['시각', '이름', '연락처', '상담 분야', '희망 시간', '내용', '상태', '메모'], ...l.map((x) => [when(x.at), x.name, x.phone, x.treatmentArea, x.preferredTime, x.symptom, STATUS[x.status], x.memo])].map((r) => r.map(cell).join(',')).join('\r\n');
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff', t], { type: 'text/csv' })); a.download = `상담문의_${today()}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      };
    },
    posts() { $$('[data-ok]').forEach((b) => { b.onclick = () => { const p = b.closest('.card').dataset.p, s = A(); s.ok ??= {}; if (s.ok[p]) delete s.ok[p]; else s.ok[p] = today(); save(s, `글 ${s.ok[p] ? '확인' : '확인 취소'} — ${S.posts.find((x) => x.p === p).t}`); draw(); }; }); },
    notice() {
      $('#nf').onsubmit = (e) => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.target)), w = $('.warn', e.target), h = bad(d.text); d.text = d.text.trim();
        if (h) { w.textContent = `"${h[0]}" — ${h[1]}`; return; } if (d.from && d.to && d.from > d.to) { w.textContent = '끝나는 날이 시작하는 날보다 빠릅니다.'; return; }
        const s = A(); s.notice = d; save(s, `휴무 공지 올림 — ${d.text}`); draw(); };
      const x = $('#nd'); if (x) x.onclick = () => { const s = A(); delete s.notice; save(s, '휴무 공지 내림'); draw(); };
    },
    edit() {
      $$('[data-go]').forEach((b) => { b.onclick = () => { $$('[data-go]').forEach((o) => o.setAttribute('aria-pressed', String(o === b))); $('#ed').src = `${B}${b.dataset.go}?edit=1`; }; });
      let mode = 'pc'; const fit = () => { const box = $('#eb'), e = $('#ed'); if (!box) return; const w = box.clientWidth, k = innerWidth <= 860 || mode === 'm' ? 1 : Math.min(1, w / 1280); e.style.width = k < 1 || (mode === 'pc' && innerWidth > 860) ? `${Math.max(1280, w)}px` : mode === 'm' && innerWidth > 860 ? '390px' : '100%'; e.style.transform = `scale(${k})`; e.style.height = `${box.clientHeight / k}px`; };
      $$('[data-w]').forEach((b) => { b.onclick = () => { mode = b.dataset.w; $$('[data-w]').forEach((o) => o.setAttribute('aria-pressed', String(o === b))); fit(); }; });
      fit(); onresize = fit;
      $('#reset').onclick = () => ask('고친 글을 모두 처음 글로 되돌릴까요?', () => { const s = A(); delete s.texts; save(s, '고친 글을 모두 처음 글로 되돌림'); $('#ed').contentWindow.location.reload(); });
    },
  };
  const cur = () => { const h = location.hash.slice(1); return V[h] ? h : !h && /\/admin\/monitor(\.html)?$/.test(location.pathname) ? 'monitor' : 'home'; };
  function nav() { const n = { inbox: fresh().length, posts: waiting().length }; $('#nav').innerHTML = Object.entries(V).map(([k, [t]]) => `<a href="${k === 'monitor' ? `${B}/admin/monitor` : `${B}/admin#${k}`}"${k === cur() ? ' aria-current="page"' : ''}>${t}${n[k] ? `<i>${n[k]}</i>` : ''}</a>`).join(''); $('#nav [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' }); }
  function draw() { const k = cur(); nav(); $('#view').innerHTML = V[k][1](); bind[k]?.(); document.title = `${V[k][0]} | 관리자`; }
  addEventListener('hashchange', () => { draw(); scrollTo(0, 0); });
  $('#logout').onclick = () => { sessionStorage.removeItem('rxc_demo_login'); location.href = `${B}/admin-login`; };
  $('#app').hidden = false; draw();
})();
