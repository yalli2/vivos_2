AULA.unit({
  n: 0, title: 'La civilización', ko: '스페인어권 문화 — 축제와 꼭 가 볼 명소',
  goal: '스페인어권의 대표 축제와 명소를 알고, 언제·어디서 무엇을 하는지 간단히 말하기',
  can: ['대표 축제 이름과 시기', '세계적인 명소', '“~에서 …을 축하한다” 말하기', '날짜 표현 복습'],
  tags: ['festivales', 'lugares de interés', 'cultura', 'fechas'],
  vocab: [
    { g: '축제 · Los festivales', w: [['La Tomatina (Buñol, España)', '토마토 축제 — 8월 마지막 수요일', '🍅'], ['Las Fallas (Valencia, España)', '불꽃·인형 태우기 축제 — 3월', '🔥'], ['San Fermín (Pamplona, España)', '소몰이 축제 — 7월', '🐂'], ['La Feria de Abril (Sevilla, España)', '플라멩코 의상과 춤 — 4월', '💃'], ['el Día de Muertos (México)', '망자의 날 — 11월 1~2일', '💀'], ['el Inti Raymi (Cusco, Perú)', '태양의 축제 — 6월 24일', '☀️'], ['el Carnaval de Barranquilla (Colombia)', '카니발 — 2~3월', '🎭'], ['la Nochevieja', '12월 31일 밤 (12알 포도 먹기)', '🍇'], ['la Semana Santa', '부활절 전 성주간', '⛪']] },
    { g: '명소 · Lugares de interés', w: [['la Sagrada Familia (Barcelona)', '사그라다 파밀리아', '⛪'], ['la Alhambra (Granada)', '알람브라 궁전', '🏰'], ['Machu Picchu (Perú)', '마추픽추', '⛰️'], ['Chichén Itzá (México)', '치첸이트사 피라미드', '🛕'], ['el Salar de Uyuni (Bolivia)', '우유니 소금사막'], ['las cataratas del Iguazú (Argentina / Brasil)', '이구아수 폭포', '💦'], ['las islas Galápagos (Ecuador)', '갈라파고스 제도', '🐢'], ['la isla de Pascua (Chile)', '이스터섬 (모아이)', '🗿']] },
    { g: '표현', w: [['celebrar', '기념하다·축하하다'], ['la gente baila / canta', '사람들이 춤춘다 / 노래한다'], ['tirar tomates', '토마토를 던지다'], ['se celebra en…', '…에서 열린다'], ['está en…', '…에 있다'], ['es famoso / famosa por…', '…으로 유명하다'], ['visitar', '방문하다']] }
  ],
  gram: [
    { h: '축제 말하기', p: '**se celebra + 시기 + en + 장소**로 축제를 소개할 수 있어요.', ex: [['La Tomatina se celebra en agosto en Buñol.', '토마티나는 8월에 부뇰에서 열려.'], ['En el Día de Muertos las familias recuerdan a sus seres queridos.', '망자의 날에 가족들은 사랑하는 고인을 기억해.']] },
    { h: '명소 말하기', p: '**위치는 estar**, **특징은 ser**: Machu Picchu **está** en Perú. **Es** una ciudad inca muy antigua.', t: [['질문', '대답'], ['¿Dónde está la Alhambra?', 'Está en Granada, en el sur de España.'], ['¿Cómo es el Salar de Uyuni?', 'Es enorme y blanco.'], ['¿Por qué es famoso?', 'Es famoso por sus paisajes.']] }
  ],
  ex: [
    { k: 'match', t: '축제와 나라', d: '축제와 나라를 연결하세요.', it: [['La Tomatina', 'España'], ['el Día de Muertos', 'México'], ['el Inti Raymi', 'Perú'], ['el Carnaval de Barranquilla', 'Colombia'], ['San Fermín', 'Pamplona']] },
    { k: 'match', t: '명소와 나라', d: '명소와 나라를 연결하세요.', it: [['Machu Picchu', 'Perú'], ['Chichén Itzá', 'México'], ['el Salar de Uyuni', 'Bolivia'], ['las islas Galápagos', 'Ecuador'], ['la isla de Pascua', 'Chile'], ['la Alhambra', 'España']] },
    { k: 'mc', t: '언제 열릴까?', d: '알맞은 시기를 고르세요.', it: [['La Tomatina', '*agosto|diciembre|marzo'], ['Las Fallas de Valencia', 'julio|*marzo|noviembre'], ['El Día de Muertos', 'junio|*noviembre|febrero'], ['El Inti Raymi', '*junio|octubre|enero'], ['La Nochevieja', 'el 1 de enero|*el 31 de diciembre|el 24 de junio']] },
    { k: 'fill', t: 'SER일까 ESTAR일까?', d: '알맞은 것을 고르세요.', it: ['Chichén Itzá {es|*está} en México.', 'La Sagrada Familia {*es|está} una iglesia muy famosa.', 'Las cataratas del Iguazú {son|*están} entre Argentina y Brasil.', 'El Salar de Uyuni {*es|está} enorme.'] },
    { k: 'tf', t: '읽기 — 12알의 포도', d: '글을 읽고 맞으면 Verdadero, 틀리면 Falso.', text: 'En España, la **Nochevieja** es una noche muy especial. A las doce, la gente come **doce uvas**: una uva con cada campanada del reloj. Muchas personas miran las campanadas en la **televisión** o van a la **Puerta del Sol** de Madrid. Dicen que las uvas traen **buena suerte** para los doce meses del nuevo año.', it: [['La Nochevieja es el 31 de diciembre.', true], ['La gente come doce tomates.', false], ['Muchas personas van a la Puerta del Sol.', true], ['Las uvas son para tener buena suerte.', true]] },
    { k: 'order', t: '문장 만들기', d: '단어를 바른 순서로 배열하세요.', it: ['La Tomatina se celebra en Buñol.', 'Machu Picchu está en Perú.', 'Quiero visitar las islas Galápagos.', 'El Día de Muertos es muy colorido.'] },
    { k: 'write', t: '가고 싶은 축제·명소', d: '가장 가 보고 싶은 축제나 명소를 골라 어디에 있는지, 언제인지, 왜 가고 싶은지 쓰세요.', model: 'Quiero ir al Inti Raymi. Se celebra el 24 de junio en Cusco, en Perú. Es la fiesta del sol de los incas. Me gusta porque hay música, bailes y ropa tradicional.' }
  ]
});
