AULA.unit({
  n: 4, title: 'El extraterrestre', ko: '외계인 — 태양계·SER와 ESTAR·형용사·전치사',
  goal: '행성을 묘사하고, ser와 estar의 차이를 이해하며, 흔한 형용사와 전치사로 문장 만들기',
  can: ['태양계 어휘', 'SER vs ESTAR', '의미가 바뀌는 형용사', '자주 쓰는 형용사', '전치사 a · en · de · con · sin · para · por', '🇻🇪 Venezuela'],
  tags: ['sistema solar', 'ser', 'estar', 'adjetivos', 'preposiciones', 'Venezuela'],
  vocab: [
    { g: '태양계 · El sistema solar', w: [['el sol', '태양', '☀️'], ['la luna', '달', '🌙'], ['la estrella', '별', '⭐'], ['el planeta', '행성', '🪐'], ['Mercurio', '수성'], ['Venus', '금성'], ['la Tierra', '지구', '🌍'], ['Marte', '화성', '🔴'], ['Júpiter', '목성'], ['Saturno', '토성'], ['Urano', '천왕성'], ['Neptuno', '해왕성'], ['el cohete', '로켓', '🚀'], ['el astronauta / la astronauta', '우주비행사', '👨‍🚀'], ['el extraterrestre', '외계인', '👽'], ['la nave espacial', '우주선', '🛸']] },
    { g: '자주 쓰는 형용사', w: [['grande / pequeño', '큰 / 작은'], ['caliente / frío', '뜨거운 / 차가운'], ['rápido / lento', '빠른 / 느린'], ['lejano / cercano', '먼 / 가까운'], ['brillante / oscuro', '밝은 / 어두운'], ['antiguo / moderno', '오래된 / 현대적인'], ['lleno / vacío', '가득 찬 / 빈'], ['limpio / sucio', '깨끗한 / 더러운'], ['abierto / cerrado', '열린 / 닫힌'], ['raro', '이상한']] }
  ],
  gram: [
    { h: 'SER vs ESTAR', t: [['SER — 무엇인가 · 본질', 'ESTAR — 어디에·어떤 상태인가'], ['정체·직업: Es astronauta.', '위치: Marte está lejos del Sol.'], ['국적·출신: Es de Venezuela.', '기분: Estoy nervioso.'], ['재료: La nave es de metal.', '일시적 상태: La sopa está fría.'], ['성격·특징: Júpiter es enorme.', '진행형: Estamos volando.'], ['시간·날짜: Son las tres. Hoy es lunes.', '결과 상태: La puerta está abierta.'], ['사건의 장소: La fiesta es en mi casa.', '안부: ¿Cómo estás?']] },
    { h: '의미가 바뀌는 형용사', t: [['형용사', 'ser +', 'estar +'], ['aburrido', '지루한 사람이다', '지루해하고 있다'], ['listo', '똑똑하다', '준비되었다'], ['malo', '나쁜 사람이다', '아프다'], ['rico', '부자다', '맛있다'], ['verde', '초록색이다', '덜 익었다']] },
    { h: '전치사', t: [['전치사', '쓰임', '예'], ['a', '방향·시간', 'Voy a Marte. A las ocho.'], ['en', '장소·교통', 'Vivo en la Tierra. Viajo en cohete.'], ['de', '출신·소유·재료', 'Soy de Caracas. La nave es de metal.'], ['con / sin', '~와 함께 / ~ 없이', 'Con mi amigo. Sin agua.'], ['para', '목적·대상·기한', 'Este regalo es para ti.'], ['por', '이유·통과·시간대', 'Por la mañana. Por el espacio.']] },
    { h: '🇻🇪 Venezuela', p: '수도는 **Caracas**. 세계에서 가장 높은 폭포 **Salto Ángel**(약 979m)이 있어요. 테이블처럼 평평한 산 **tepuy**가 많고, 남미 독립의 영웅 **시몬 볼리바르**의 고향이에요.' }
  ],
  ex: [
    { k: 'fill', t: 'SER · ESTAR', d: '알맞은 형태를 고르세요.', it: ['El extraterrestre {*es|está} verde y pequeño.', 'Ahora {es|*está} en el jardín de mi casa.', 'Su nave {*es|está} de metal.', 'Hoy el extraterrestre {es|*está} cansado.', 'La Tierra {*es|está} el tercer planeta.', 'Saturno {es|*está} muy lejos de la Tierra.', 'La reunión {*es|está} en la biblioteca.'] },
    { k: 'fill', t: '의미가 바뀌는 형용사', d: '문맥에 맞게 고르세요.', it: ['¡Esta pizza {es|*está} muy rica!', 'Pablo {*es|está} muy listo: siempre saca buenas notas.', '¿{Eres|*Estás} listo? Salimos ya.', 'Mi abuelo {es|*está} malo hoy: tiene fiebre.'] },
    { k: 'fill', t: '전치사', d: 'a, en, de, con, sin, para, por 중 알맞은 것을 쓰세요.', it: ['Viajamos [en] cohete.', 'La astronauta es [de] Venezuela.', 'Este telescopio es [para] mi hermana.', 'No puedo vivir [sin] música.', 'Estudio astronomía [por] la tarde.', 'Voy al planetario [con] mis amigos.'] },
    { k: 'match', t: '반대말', d: '반대말을 연결하세요.', it: [['caliente', 'frío'], ['rápido', 'lento'], ['lleno', 'vacío'], ['brillante', 'oscuro'], ['abierto', 'cerrado'], ['antiguo', 'moderno']] },
    { k: 'mc', t: '태양계 퀴즈', d: '알맞은 답을 고르세요.', it: [['태양에 가장 가까운 행성은?', '*Mercurio|Venus|Marte'], ['고리로 유명한 행성은?', 'Júpiter|*Saturno|Neptuno'], ['“붉은 행성”은?', 'Venus|*Marte|Urano'], ['가장 큰 행성은?', '*Júpiter|Saturno|la Tierra'], ['la Tierra는 태양에서 몇 번째?', 'segundo|*tercero|cuarto']] },
    { k: 'dlg', t: '외계인과의 만남', d: '대화를 듣고 질문에 답하세요.', listen: 1, lines: [['Niña', '¡Hola! ¿Quién eres? ¿De dónde eres?'], ['Zorg', 'Soy Zorg. Soy de Neptuno. Es un planeta azul y muy frío.'], ['Niña', '¿Por qué estás aquí?'], ['Zorg', 'Mi nave está rota. Y estoy un poco triste.'], ['Niña', '¡No pasa nada! Mi padre es ingeniero. Está en casa ahora.'], ['Zorg', '¡Qué bien! Muchas gracias.']], it: [['Zorg의 고향은?', 'Marte|*Neptuno|Saturno'], ['Zorg가 지구에 온 이유는?', '여행|*우주선 고장|친구 방문'], ['Zorg의 기분은?', '기쁨|*조금 슬픔|화남'], ['아이의 아버지 직업은?', '우주비행사|의사|*엔지니어']] },
    { k: 'tf', t: '읽기 — 🇻🇪 Venezuela', d: '글을 읽고 맞으면 Verdadero, 틀리면 Falso.', text: 'Me llamo **Gabriel** y soy de **Caracas**. Me encanta la **astronomía**. Por la noche, cuando el cielo **está despejado**, miro las estrellas con mi telescopio. Este verano vamos a visitar el **Salto Ángel**: es la **cascada más alta** del mundo. Está en un parque nacional lleno de **tepuyes**.', it: [['Gabriel es de Maracaibo.', false], ['Mira las estrellas cuando está nublado.', false], ['El Salto Ángel es la cascada más alta del mundo.', true], ['Los tepuyes están en un parque nacional.', true]] },
    { k: 'write', t: '나의 외계인 친구', d: '외계인 한 명을 만들어 이름·출신 행성(ser), 생김새(ser·tener), 지금 있는 곳과 기분(estar)을 쓰세요.', model: 'Mi amigo extraterrestre se llama Plip. Es de Júpiter. Es pequeño y morado, y tiene tres ojos. Es muy simpático y listo. Ahora está en mi habitación y está contento porque está comiendo kimchi.' }
  ]
});
