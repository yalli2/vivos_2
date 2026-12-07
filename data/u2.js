AULA.unit({
  n: 2, title: 'El tiempo libre', ko: '여가 시간 — 취미·운동·음악·JUGAR·ENCANTAR·의문사',
  goal: '여가 활동을 말하고, jugar · encantar를 쓰며, 의문사로 질문하고 식당에서 주문하기',
  can: ['여가 활동 어휘', '운동 · 음악', 'JUGAR (u→ue)', 'ENCANTAR', '의문사', '식당에서 주문', '🇨🇴 Colombia'],
  tags: ['ocio', 'deportes', 'música', 'jugar', 'encantar', 'interrogativos', 'restaurante', 'Colombia'],
  vocab: [
    { g: '여가 활동', w: [['leer', '읽다', '📖'], ['bailar', '춤추다', '💃'], ['cantar', '노래하다', '🎤'], ['dibujar / pintar', '그리다 / 칠하다', '🎨'], ['navegar por internet', '인터넷 서핑하다'], ['ver la tele / series', 'TV·드라마를 보다', '📺'], ['salir con amigos', '친구들과 놀러 나가다'], ['ir de compras', '쇼핑하러 가다', '🛍️'], ['montar en bici', '자전거를 타다', '🚲'], ['cocinar', '요리하다'], ['tocar la guitarra / el piano', '기타 / 피아노를 치다', '🎸']] },
    { g: '운동 · Los deportes', w: [['el fútbol', '축구', '⚽'], ['el baloncesto', '농구', '🏀'], ['el tenis', '테니스', '🎾'], ['el voleibol', '배구', '🏐'], ['el béisbol', '야구', '⚾'], ['la natación', '수영', '🏊'], ['el ciclismo', '사이클', '🚴'], ['el atletismo', '육상'], ['hacer yoga / deporte', '요가 / 운동을 하다']] },
    { g: '음악 · La música', w: [['el pop', '팝'], ['el rock', '록'], ['la salsa', '살사'], ['la cumbia', '쿰비아 (콜롬비아 전통 리듬)'], ['el reguetón', '레게톤'], ['la música clásica', '클래식'], ['el cantante / la cantante', '가수'], ['el concierto', '콘서트']] },
    { g: '식당에서', w: [['¿Qué quieres pedir?', '뭐 주문할래?'], ['Para mí, una arepa, por favor.', '저는 아레파 하나 주세요.'], ['¿Algo de beber?', '마실 것은요?'], ['Un jugo de lulo, por favor.', '룰로 주스 하나 주세요.'], ['La cuenta, por favor.', '계산서 주세요.'], ['¿Cuánto es?', '얼마예요?']] }
  ],
  gram: [
    { h: 'JUGAR (u→ue) — 경기·놀이', t: [['인칭', 'jugar'], ['yo', 'juego'], ['tú', 'juegas'], ['él / ella / usted', 'juega'], ['nosotros/-as', 'jugamos'], ['vosotros/-as', 'jugáis'], ['ellos / ellas / ustedes', 'juegan']], tip: '**jugar + a + el = al**: Juego **al** fútbol. 악기는 jugar가 아니라 **tocar**: Toco el piano. 운동 종목에 따라 **hacer**(yoga, natación)나 **practicar**도 써요.' },
    { h: 'ENCANTAR (아주 좋아하다)', p: 'gustar와 같은 구조예요. **me encanta** + 단수·동사원형 / **me encantan** + 복수. encantar 앞에는 muy·mucho를 쓰지 않아요.', ex: [['Me encanta bailar salsa.', '나는 살사 추는 걸 정말 좋아해.'], ['A mi hermano le encantan los videojuegos.', '내 동생은 비디오 게임을 정말 좋아해.']] },
    { h: '의문사', t: [['의문사', '뜻', '예'], ['¿Qué?', '무엇', '¿Qué haces los domingos?'], ['¿Quién / Quiénes?', '누구', '¿Quién es tu cantante favorito?'], ['¿Dónde?', '어디', '¿Dónde juegas al tenis?'], ['¿Cuándo?', '언제', '¿Cuándo es el concierto?'], ['¿Cómo?', '어떻게', '¿Cómo vas al gimnasio?'], ['¿Por qué?', '왜', '¿Por qué te gusta el rock?'], ['¿Cuánto/-a/-os/-as?', '얼마나', '¿Cuántas horas juegas?'], ['¿Cuál / Cuáles?', '어느 것', '¿Cuál es tu deporte favorito?']], tip: '의문사에는 항상 **악센트**! 대답 “왜냐하면”은 띄어 쓰는 **porque**.' },
    { h: '🇨🇴 Colombia', p: '수도는 **Bogotá**. 세계적인 커피 생산국이고, 가수 **Shakira**와 **Carlos Vives**, 쿰비아·바예나토 음악의 나라예요. 옥수수 반죽 빵 **arepa**를 즐겨 먹어요.' }
  ],
  ex: [
    { k: 'fill', t: 'JUGAR · TOCAR · HACER', d: '알맞은 동사를 고르세요.', it: ['Mi primo {*juega|toca|hace} al béisbol.', 'Yo {juego|*toco|hago} la guitarra.', 'Mi madre {juega|toca|*hace} yoga los martes.', 'Nosotros {*jugamos|tocamos|hacemos} al voleibol en el patio.'] },
    { k: 'fill', t: 'JUGAR 변화', d: '알맞은 jugar의 형태를 쓰세요.', it: ['Yo [juego] al tenis con mi padre.', '¿Tú [juegas] a los videojuegos?', 'Ella [juega] al baloncesto muy bien.', 'Nosotros [jugamos] al fútbol los sábados.', 'Ellos [juegan] en el parque.'] },
    { k: 'fill', t: 'ENCANTA / ENCANTAN', d: '알맞은 형태를 쓰세요.', it: ['Me [encanta] la cumbia.', 'A Lucía le [encantan] los conciertos.', '¿Te [encanta] bailar?', 'Nos [encantan] las arepas.'] },
    { k: 'match', t: '질문과 대답', d: '질문에 맞는 대답을 연결하세요.', it: [['¿Qué haces en tu tiempo libre?', 'Leo y monto en bici.'], ['¿Dónde juegas al fútbol?', 'En el parque, cerca de mi casa.'], ['¿Cuándo vas al concierto?', 'El viernes por la noche.'], ['¿Por qué te gusta la natación?', 'Porque es relajante.'], ['¿Quién es tu cantante favorita?', 'Shakira.'], ['¿Cuántas horas ves la tele?', 'Una hora al día.']] },
    { k: 'fill', t: '의문사 고르기', d: '알맞은 의문사를 쓰세요.', it: ['¿[Cuál] es tu deporte favorito? — El tenis.', '¿[Cómo] vas al colegio? — En metro.', '¿[Por qué] estudias español? — Porque me gusta viajar.', '¿[Cuántos] hermanos tienes? — Dos.', '¿[Dónde] vives? — En Medellín.'] },
    { k: 'dlg', t: '보고타의 식당에서', d: '대화를 듣고 질문에 답하세요.', listen: 1, lines: [['Camarero', 'Buenas tardes. ¿Qué van a pedir?'], ['Andrea', 'Para mí, una arepa con queso, por favor.'], ['Felipe', 'Yo quiero un ajiaco, la sopa típica de Bogotá.'], ['Camarero', '¿Y de beber?'], ['Andrea', 'Un jugo de lulo.'], ['Felipe', 'Para mí, agua, por favor. Después, la cuenta.']], it: [['Andrea가 주문한 음식은?', '*치즈 아레파|아히아코|엠파나다'], ['아히아코는?', '디저트|*보고타 전통 수프|음료'], ['Felipe가 마시는 것은?', '룰로 주스|커피|*물']] },
    { k: 'tf', t: '읽기 — 🇨🇴 Colombia', d: '글을 읽고 맞으면 Verdadero, 틀리면 Falso.', text: 'Soy **Julián**, de **Cali**, la capital de la **salsa**. En mi tiempo libre me encanta **bailar** con mis primos. También juego al **fútbol** los domingos. No me gusta mucho ver la tele: prefiero **tocar la guitarra**. Mi padre trabaja en una **finca de café** cerca de Cali.', it: [['Julián es de Bogotá.', false], ['A Julián le encanta bailar.', true], ['Julián juega al fútbol los domingos.', true], ['Su padre trabaja en una finca de café.', true]] },
    { k: 'dict', t: '받아쓰기', d: '듣고 쓰세요.', it: ['Me encanta bailar.', 'Juego al baloncesto.', '¿Por qué te gusta el tenis?', 'La cuenta, por favor.'] },
    { k: 'write', t: '나의 여가 시간', d: '여가에 하는 일, 좋아하는 운동과 음악, 그 이유를 encantar와 porque를 넣어 쓰세요.', model: 'En mi tiempo libre me encanta leer y escuchar música. Juego al bádminton los sábados con mi hermano. Me gusta el pop coreano porque es muy alegre. A veces salgo con mis amigos y vamos al cine.' }
  ]
});
