AULA.unit({
  n: 6, title: 'En el dormitorio', ko: '내 방에서 — 서수·접속사·순서대로 말하기·미래형',
  goal: '서수와 접속사로 긴 문장을 만들고, 순서 표현으로 행동을 이어 말하며, 단순미래형으로 미래를 말하기',
  can: ['서수 1º–10º', '접속사 y · o · pero · porque · cuando', '순서 표현', '단순미래형 규칙·불규칙', '🇵🇾 Paraguay'],
  tags: ['números ordinales', 'conjunciones', 'secuencia', 'futuro simple', 'dormitorio', 'Paraguay'],
  vocab: [
    { g: '서수 · Números ordinales', w: [['primero / primera (1º)', '첫 번째'], ['segundo (2º)', '두 번째'], ['tercero (3º)', '세 번째'], ['cuarto (4º)', '네 번째'], ['quinto (5º)', '다섯 번째'], ['sexto (6º)', '여섯 번째'], ['séptimo (7º)', '일곱 번째'], ['octavo (8º)', '여덟 번째'], ['noveno (9º)', '아홉 번째'], ['décimo (10º)', '열 번째']] },
    { g: '내 방 · Mi dormitorio', w: [['la cama', '침대'], ['la almohada', '베개'], ['la manta', '담요'], ['el escritorio', '책상'], ['el cajón', '서랍'], ['la estantería', '책장'], ['el póster', '포스터'], ['la cortina', '커튼'], ['el enchufe', '콘센트'], ['ordenar la habitación', '방을 정리하다'], ['hacer la cama', '침대를 정리하다']] },
    { g: '접속사와 순서 표현', w: [['y (e)', '그리고 (i-/hi- 앞에서는 e)'], ['o (u)', '또는 (o-/ho- 앞에서는 u)'], ['pero', '하지만'], ['porque', '왜냐하면'], ['cuando', '~할 때'], ['también / tampoco', '~도 / ~도 아니다'], ['primero', '먼저'], ['luego / después', '그다음 / 그 후에'], ['mientras', '~하는 동안'], ['al final / por último', '마지막으로']] }
  ],
  gram: [
    { h: '서수의 형태', p: '서수는 형용사라서 성·수를 맞춰요: la **segunda** planta. **primero·tercero**는 남성 단수 명사 앞에서 **-o가 탈락**: el **primer** piso, el **tercer** cajón.' },
    { h: '접속사 y → e, o → u', p: '발음이 겹치지 않도록 **i-/hi-** 앞에서 y는 **e**, **o-/ho-** 앞에서 o는 **u**가 돼요: padre **e** hijo, siete **u** ocho.' },
    { h: '단순미래형 (futuro simple)', t: [['인칭', '어미 (동사원형 + )', 'estudiar', 'vivir'], ['yo', '-é', 'estudiaré', 'viviré'], ['tú', '-ás', 'estudiarás', 'vivirás'], ['él / ella / usted', '-á', 'estudiará', 'vivirá'], ['nosotros/-as', '-emos', 'estudiaremos', 'viviremos'], ['vosotros/-as', '-éis', 'estudiaréis', 'viviréis'], ['ellos / ellas / ustedes', '-án', 'estudiarán', 'vivirán']], tip: '-ar·-er·-ir 모두 **같은 어미**를 동사원형 뒤에 붙여요!' },
    { h: '미래형 불규칙 어간', t: [['동사', '어간', 'yo'], ['tener', 'tendr-', 'tendré'], ['salir', 'saldr-', 'saldré'], ['poder', 'podr-', 'podré'], ['hacer', 'har-', 'haré'], ['decir', 'dir-', 'diré'], ['querer', 'querr-', 'querré'], ['venir', 'vendr-', 'vendré'], ['poner', 'pondr-', 'pondré']] },
    { h: '🇵🇾 Paraguay', p: '수도는 **Asunción**. 바다가 없는 내륙국이고, 스페인어와 원주민 언어 **과라니어(guaraní)**가 함께 공용어예요. 세계 최대급 수력발전소 **이타이푸 댐**과 섬세한 거미줄 레이스 **ñandutí**로 유명해요.' }
  ],
  ex: [
    { k: 'fill', t: '서수', d: '알맞은 서수를 쓰세요.', it: ['Vivo en el (3º) [tercer] piso.', 'Es mi (1º) [primer] día en el colegio.', 'Mi habitación es la (2ª) [segunda] a la derecha.', 'Los calcetines están en el (4º) [cuarto] cajón.', 'Es la (5ª) [quinta] vez que ordeno mi cuarto.'] },
    { k: 'fill', t: '접속사', d: 'y/e, o/u, pero, porque 중 알맞은 것을 쓰세요.', it: ['Tengo una cama [y] un escritorio.', 'Mi madre [e] hijas están en casa.', '¿Quieres siete [u] ocho galletas?', 'Mi cuarto es pequeño, [pero] es muy bonito.', 'Ordeno la habitación [porque] viene mi abuela.'] },
    { k: 'fill', t: '단순미래형 — 규칙', d: '미래형으로 쓰세요.', it: ['Mañana yo (ordenar) [ordenaré] mi dormitorio.', 'Tú (vivir) [vivirás] en Asunción.', 'Ella (comprar) [comprará] una lámpara.', 'Nosotros (estudiar) [estudiaremos] guaraní.', 'Ellos (volver) [volverán] el lunes.'] },
    { k: 'fill', t: '단순미래형 — 불규칙', d: '미래형으로 쓰세요.', it: ['Yo (tener) [tendré] una habitación más grande.', '¿(hacer) [Harás] los deberes esta noche?', 'Mi hermano (salir) [saldrá] a las ocho.', 'Nosotros (poder) [podremos] pintar las paredes.', 'Mis primos (venir) [vendrán] en julio.'] },
    { k: 'order', t: '순서대로 말하기', d: '문장을 순서대로 배열하세요.', it: ['Primero abro las cortinas.', 'Luego hago la cama.', 'Después pongo los libros en la estantería.', 'Al final limpio el escritorio.'] },
    { k: 'tf', t: '읽기 — 🇵🇾 Paraguay', d: '글을 읽고 맞으면 Verdadero, 틀리면 Falso.', text: 'Me llamo **Rocío** y vivo en **Asunción**, en el **cuarto piso** de un edificio. Mi dormitorio es pequeño, **pero** tiene una ventana grande. En mi casa hablamos **español y guaraní**. El próximo año **tendré** una habitación nueva **porque** nos **mudaremos** a una casa con jardín. **Pondré** un póster de fútbol y un ñandutí que **hará** mi abuela.', it: [['Rocío vive en el tercer piso.', false], ['En su casa hablan dos idiomas.', true], ['El próximo año la familia se mudará.', true], ['Rocío hará un ñandutí.', false]] },
    { k: 'dict', t: '받아쓰기', d: '듣고 쓰세요.', it: ['Mañana ordenaré mi cuarto.', 'Vivo en el primer piso.', 'Primero hago la cama.', 'Tendré una habitación nueva.'] },
    { k: 'write', t: '10년 뒤의 나', d: '단순미래형으로 10년 뒤의 나(사는 곳·직업·내 방·하는 일)를 5문장 이상 쓰고, 접속사 3개 이상을 넣으세요.', model: 'En diez años viviré en Madrid porque estudiaré allí. Seré arquitecta y trabajaré en una empresa grande. Tendré un apartamento pequeño, pero muy luminoso. En mi dormitorio pondré muchas plantas y una estantería con libros. Los fines de semana viajaré o saldré con mis amigos.' }
  ]
});
