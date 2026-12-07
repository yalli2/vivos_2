AULA.unit({
  n: 9, title: 'El repaso y los lugares de interés', ko: '총정리 — 1~8과 복습 · 흥미로운 장소 · 스페인어권 퀴즈',
  goal: '재귀동사·현재진행형·ser/estar·가까운 미래·미래형·현재완료·비교급을 한꺼번에 복습하고 스페인어권 상식을 확인하기',
  can: ['시제 한눈에 보기', 'ser / estar 복습', '비교급 복습', '흥미로운 장소 소개', '스페인어권 퀴즈'],
  tags: ['repaso', 'lugares de interés', 'quiz', 'tiempos verbales'],
  vocab: [
    { g: '흥미로운 장소 · Lugares de interés', w: [['la Mitad del Mundo (Ecuador)', '적도 기념비'], ['el Caño Cristales (Colombia)', '“다섯 색의 강”'], ['las Torres del Paine (Chile)', '파타고니아의 화강암 봉우리'], ['el Salto Ángel (Venezuela)', '세계 최고 높이의 폭포'], ['Colonia del Sacramento (Uruguay)', '돌길의 식민 도시'], ['la represa de Itaipú (Paraguay)', '이타이푸 댐'], ['la Zona Colonial (Santo Domingo)', '산토도밍고 식민 구역'], ['el lago Titicaca (Bolivia / Perú)', '티티카카 호수']] },
    { g: '여행 표현', w: [['He estado en…', '…에 가 본 적 있어'], ['Voy a visitar…', '…에 갈 거야'], ['Visitaré…', '…에 방문할 거야'], ['Es el lugar más bonito que conozco.', '내가 아는 가장 아름다운 곳이야.'], ['Está a … kilómetros de…', '…에서 …킬로미터 떨어져 있어'], ['Merece la pena.', '그럴 만한 가치가 있어.']] }
  ],
  gram: [
    { h: '시제 한눈에 보기', t: [['시제', '언제', '예 (viajar)'], ['현재', '습관·지금의 사실', 'Viajo mucho.'], ['현재진행', '지금 이 순간', 'Estoy viajando.'], ['현재완료', '오늘·경험', 'He viajado a Chile.'], ['ir a + 동사원형', '가까운 미래·계획', 'Voy a viajar en julio.'], ['단순미래', '미래·예측', 'Viajaré por todo el mundo.']] },
    { h: '재귀동사와 대명사 위치', p: '활용된 동사 앞: **Me levanto**. 동사원형·현재분사 뒤에 붙일 수도: Voy a **levantarme** / Estoy **duchándome**.' },
    { h: '비교 정리', p: '**más / menos … que**, **tan … como**, **el más … de**, **mejor / peor / mayor / menor**, **-ísimo**.' }
  ],
  ex: [
    { k: 'fill', t: '시제 고르기', d: '문맥에 맞게 괄호 안 동사를 바꾸세요.', it: ['Normalmente yo (levantarse) [me levanto] a las siete.', 'Ahora mismo mi madre (cocinar) [está cocinando].', 'Hoy nosotros (ver) [hemos visto] un documental sobre Chile.', 'El sábado ellos (ir) [van a ir] al parque natural.', 'En el futuro yo (tener) [tendré] un perro.', 'Esta semana tú (hacer) [has hecho] todos los deberes.'] },
    { k: 'fill', t: 'SER · ESTAR · HAY', d: '알맞은 것을 고르세요.', it: ['El lago Titicaca {es|*está} entre Bolivia y Perú.', 'El Salto Ángel {*es|está} la cascada más alta del mundo.', 'En Uruguay {son|están|*hay} muchas vacas.', 'Hoy {es|*está} nublado en Quito.', 'La guía {*es|está} dominicana.'] },
    { k: 'fill', t: '비교급', d: '빈칸을 채우세요.', it: ['Chile es más largo [que] Uruguay.', 'Este museo es [tan] interesante como aquel.', 'Es el lugar [más] bonito del país.', 'Mi hermana es [menor] que yo.'] },
    { k: 'match', t: '장소와 나라', d: '장소와 나라를 연결하세요.', it: [['la Mitad del Mundo', 'Ecuador'], ['las Torres del Paine', 'Chile'], ['Caño Cristales', 'Colombia'], ['Colonia del Sacramento', 'Uruguay'], ['Itaipú', 'Paraguay'], ['el Salto Ángel', 'Venezuela']] },
    { k: 'mc', t: '스페인어권 퀴즈', d: '알맞은 답을 고르세요.', it: [['과라니어가 공용어인 나라는?', 'Bolivia|*Paraguay|Uruguay'], ['미국 달러를 쓰는 나라는?', '*Ecuador|Chile|Colombia'], ['12월에 여름인 나라는?', 'República Dominicana|*Chile|Venezuela'], ['버스를 guagua라고 부르는 곳은?', 'Chile|*República Dominicana|Bolivia'], ['우유니 소금사막이 있는 나라는?', 'Perú|*Bolivia|Argentina'], ['1930년 첫 월드컵 우승국은?', 'Argentina|Brasil|*Uruguay'], ['쿰비아 음악과 arepa의 나라는?', '*Colombia|Paraguay|Chile'], ['갈라파고스 제도가 있는 나라는?', 'Perú|*Ecuador|Venezuela']] },
    { k: 'tf', t: '읽기 — 남미 여행 계획', d: '글을 읽고 맞으면 Verdadero, 틀리면 Falso.', text: 'Mi familia viaja mucho. Este año **hemos estado** en **Bolivia**. **Hemos visto** el lago Titicaca: es **más grande que** muchos mares pequeños. Ahora **estamos preparando** las maletas porque mañana **vamos a ir** a Chile. En el futuro **visitaré** la Patagonia porque dicen que es **el lugar más bonito** de Sudamérica.', it: [['Este año han estado en Bolivia.', true], ['Ahora están preparando las maletas.', true], ['Mañana van a ir a Colombia.', false], ['Ya han visitado la Patagonia.', false]] },
    { k: 'order', t: '문장 만들기', d: '단어를 바른 순서로 배열하세요.', it: ['Nunca he estado en Sudamérica.', 'Mañana voy a visitar el museo.', 'Este lugar es el más bonito del mundo.', 'Ahora estamos viajando en tren.'] },
    { k: 'write', t: '나의 여행 이야기', d: '가 본 곳(현재완료), 지금 하는 일(현재진행), 다음 계획(ir a / 미래형), 비교 문장을 모두 넣어 6문장 이상 쓰세요.', model: 'He estado en Jeju con mi familia. Es la isla más bonita de Corea. Ahora estoy estudiando español porque el próximo verano voy a viajar a Ecuador. Visitaré Quito y las islas Galápagos. Dicen que Quito es más alto que muchas ciudades del mundo.' }
  ]
});
