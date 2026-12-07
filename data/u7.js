AULA.unit({
  n: 7, title: 'En la calle', ko: '거리에서 — 교통수단·교통 표지판·장소 부사·지시형용사·현재완료',
  goal: '교통수단과 교통 표지판을 말하고, 지시형용사와 장소 부사를 쓰며, 현재완료로 경험·오늘 한 일을 말하기',
  can: ['교통수단 (en / a)', '교통 표지판 표현', '장소 부사 복습', '지시형용사·대명사', '현재완료 haber + 과거분사', '🇩🇴 República Dominicana'],
  tags: ['transporte', 'señales de tráfico', 'demostrativos', 'pretérito perfecto', 'calle', 'República Dominicana'],
  vocab: [
    { g: '교통수단 · Los medios de transporte', w: [['el coche / el carro', '자동차', '🚗'], ['el autobús / la guagua (카리브)', '버스', '🚌'], ['el metro', '지하철', '🚇'], ['el tren', '기차', '🚆'], ['el avión', '비행기', '✈️'], ['el barco', '배', '🛳️'], ['la moto / el motoconcho (도미니카 오토바이 택시)', '오토바이', '🏍️'], ['la bicicleta', '자전거', '🚲'], ['el taxi', '택시', '🚕'], ['ir a pie / caminando', '걸어서 가다', '🚶']] },
    { g: '거리 · La calle', w: [['el semáforo', '신호등', '🚦'], ['el paso de peatones', '횡단보도'], ['la acera', '인도'], ['el cruce', '교차로'], ['la rotonda', '로터리'], ['el peatón / la peatona', '보행자'], ['el conductor / la conductora', '운전자'], ['el atasco', '교통 체증']] },
    { g: '교통 표지판 · Señales de tráfico', w: [['Prohibido aparcar / estacionar', '주차 금지', '🅿️'], ['Prohibido girar a la izquierda', '좌회전 금지'], ['Ceda el paso', '양보'], ['Pare / Alto', '정지', '🛑'], ['Velocidad máxima 50', '최고 속도 50'], ['Dirección prohibida', '진입 금지', '⛔'], ['Zona escolar', '어린이 보호구역'], ['Peligro', '위험', '⚠️']] }
  ],
  gram: [
    { h: '교통수단 전치사', p: '탈것은 **en**: en autobús, en metro, en avión. 걸어서는 **a pie**, 말 타고는 **a caballo**.', ex: [['Voy al colegio en metro.', '나는 지하철로 학교에 가.'], ['Mi abuelo va a pie al mercado.', '할아버지는 걸어서 시장에 가셔.']] },
    { h: '지시형용사·지시대명사', t: [['', '이 (este)', '그 (ese)', '저 (aquel)'], ['남성 단수', 'este autobús', 'ese taxi', 'aquel tren'], ['여성 단수', 'esta calle', 'esa moto', 'aquella señal'], ['남성 복수', 'estos coches', 'esos barcos', 'aquellos aviones'], ['여성 복수', 'estas aceras', 'esas bicis', 'aquellas rotondas'], ['중성 대명사', 'esto', 'eso', 'aquello']], tip: '명사 없이 대명사로도 써요: ¿Qué autobús tomas? — **Este**. 정체 모를 것은 중성: ¿Qué es **eso**?' },
    { h: '현재완료 (pretérito perfecto)', t: [['인칭', 'haber', '+ 과거분사'], ['yo', 'he', 'viajado'], ['tú', 'has', 'comido'], ['él / ella / usted', 'ha', 'vivido'], ['nosotros/-as', 'hemos', ''], ['vosotros/-as', 'habéis', ''], ['ellos / ellas / ustedes', 'han', '']], tip: '과거분사: **-ar → -ado**, **-er/-ir → -ido**. 오늘·이번 주·지금까지의 경험: hoy, esta semana, alguna vez, nunca, ya, todavía no.' },
    { h: '불규칙 과거분사', t: [['동사', '과거분사'], ['hacer', 'hecho'], ['ver', 'visto'], ['escribir', 'escrito'], ['poner', 'puesto'], ['volver', 'vuelto'], ['abrir', 'abierto'], ['decir', 'dicho'], ['romper', 'roto']] },
    { h: '🇩🇴 República Dominicana', p: '수도는 **Santo Domingo**로, 아메리카 대륙에서 가장 오래된 유럽식 도시예요. 히스파니올라 섬을 아이티와 나눠 쓰고, **메렝게·바차타** 음악과 **야구**의 나라예요. 버스는 **guagua**, 오토바이 택시는 **motoconcho**라고 불러요.' }
  ],
  ex: [
    { k: 'fill', t: 'EN일까 A일까?', d: 'en 또는 a를 쓰세요.', it: ['Voy al centro [en] autobús.', 'Mi padre va al trabajo [en] coche.', 'Vamos a la playa [a] pie.', 'Viajaremos a Santo Domingo [en] avión.', 'En el campo vamos [a] caballo.'] },
    { k: 'fill', t: '지시형용사', d: '괄호의 거리에 맞게 쓰세요.', it: ['(이) [Este] semáforo está roto.', '(그) [Esa] señal dice “Pare”.', '(저) [Aquellos] coches van muy rápido.', '(이) [Estas] calles son peatonales.', '(저) [Aquella] rotonda es enorme.'] },
    { k: 'fill', t: '현재완료', d: '현재완료로 쓰세요.', it: ['Hoy yo (tomar) [he tomado] el metro.', '¿Tú (viajar) [has viajado] alguna vez en barco?', 'Mi madre (aparcar) [ha aparcado] en una zona prohibida.', 'Nosotros (ver) [hemos visto] un accidente.', 'Ellos (volver) [han vuelto] en taxi.', 'Esta semana yo (hacer) [he hecho] muchas cosas.'] },
    { k: 'match', t: '교통 표지판', d: '표지판과 뜻을 연결하세요.', it: [['🛑', 'Pare'], ['⛔', 'Dirección prohibida'], ['🅿️ con una línea roja', 'Prohibido aparcar'], ['🚸', 'Zona escolar'], ['⚠️', 'Peligro'], ['🔻', 'Ceda el paso']] },
    { k: 'mc', t: '교통수단 듣기', d: '▶를 누르고 알맞은 그림을 고르세요.', it: [['', '🚌|*🚇|🚆', 'el metro'], ['', '*🛳️|✈️|🚗', 'el barco'], ['', '🚲|*🏍️|🚕', 'la moto'], ['', '🚆|🚌|*✈️', 'el avión']] },
    { k: 'mc', t: '현재완료 — 시간 표현', d: '현재완료와 어울리는 표현을 고르세요.', it: [['___ he comido arroz con habichuelas.', 'Ayer|*Hoy|El año pasado'], ['¿___ has estado en Santo Domingo?', '*Alguna vez|Mañana|El lunes pasado'], ['Todavía ___ he visto esa película.', 'ya|*no|siempre']] },
    { k: 'dlg', t: '산토도밍고의 하루', d: '대화를 듣고 질문에 답하세요.', listen: 1, lines: [['Luis', '¿Qué has hecho hoy, Marisol?'], ['Marisol', 'He ido a la Zona Colonial en guagua. ¡Había un atasco enorme!'], ['Luis', '¿Por qué no has tomado el metro?'], ['Marisol', 'Porque esa línea no llega allí. Después he vuelto en motoconcho.'], ['Luis', '¿Has visitado la catedral?'], ['Marisol', 'Sí, es la catedral más antigua de América.']], it: [['Marisol이 간 곳은?', '해변|*식민 구역|공항'], ['갈 때 탄 것은?', '지하철|*버스(guagua)|택시'], ['돌아올 때 탄 것은?', '버스|*오토바이 택시|걸어서']] },
    { k: 'tf', t: '읽기 — 🇩🇴 República Dominicana', d: '글을 읽고 맞으면 Verdadero, 틀리면 Falso.', text: 'Esta semana **he estado** en **Santo Domingo** con mi familia. **Hemos visitado** la Zona Colonial a pie y **hemos visto** muchos edificios antiguos. Mi hermano **ha jugado** al béisbol con unos niños dominicanos. Todavía **no hemos ido** a la playa, pero mañana vamos a ir en autobús.', it: [['Han visitado la Zona Colonial en coche.', false], ['El hermano ha jugado al béisbol.', true], ['Ya han ido a la playa.', false], ['Mañana van a ir a la playa en autobús.', true]] },
    { k: 'write', t: '오늘 내가 한 일', d: '현재완료로 오늘 한 일 4가지(교통수단 포함)와 “한 번도 해 보지 않은 것” 1가지를 쓰세요.', model: 'Hoy me he levantado a las siete y he ido al colegio en autobús. He tenido un examen de matemáticas. Después he vuelto a casa a pie con mi amiga. Nunca he viajado en barco, pero quiero hacerlo.' }
  ]
});
