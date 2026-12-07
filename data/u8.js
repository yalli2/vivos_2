AULA.unit({
  n: 8, title: 'En la tienda', ko: '가게에서 — 상점·과일과 채소·비교급과 최상급·시간 부사',
  goal: '가게와 식료품을 말하고, 장보기 표현과 비교급·최상급, 시간 부사로 문장 만들기',
  can: ['상점 종류', '과일 · 채소', '장보기 대화', '비교급 más/menos … que, tan … como', '최상급 el más …', '시간 부사', '🇧🇴 Bolivia'],
  tags: ['tiendas', 'frutas', 'verduras', 'comparativos', 'superlativos', 'adverbios de tiempo', 'Bolivia'],
  vocab: [
    { g: '상점 · Tipos de tiendas', w: [['la frutería', '과일 가게', '🍎'], ['la panadería', '빵집', '🥖'], ['la carnicería', '정육점', '🥩'], ['la pescadería', '생선 가게', '🐟'], ['la zapatería', '신발 가게', '👟'], ['la librería', '서점', '📚'], ['la papelería', '문구점', '✏️'], ['la farmacia', '약국'], ['el supermercado', '슈퍼마켓', '🛒'], ['el mercado', '시장']] },
    { g: '과일 · Las frutas', w: [['la manzana', '사과', '🍎'], ['el plátano', '바나나', '🍌'], ['la naranja', '오렌지', '🍊'], ['la fresa', '딸기', '🍓'], ['las uvas', '포도', '🍇'], ['la piña', '파인애플', '🍍'], ['el mango', '망고', '🥭'], ['la sandía', '수박', '🍉'], ['el limón', '레몬', '🍋'], ['la pera', '배(서양배)', '🍐']] },
    { g: '채소 · Las verduras', w: [['la papa / la patata', '감자', '🥔'], ['el tomate', '토마토', '🍅'], ['la cebolla', '양파', '🧅'], ['la zanahoria', '당근', '🥕'], ['la lechuga', '상추', '🥬'], ['el pimiento', '피망', '🫑'], ['el maíz', '옥수수', '🌽'], ['el ajo', '마늘', '🧄']] },
    { g: '장보기 표현', w: [['¿Qué desea?', '무엇을 드릴까요?'], ['Quiero un kilo de tomates.', '토마토 1킬로 주세요.'], ['¿Cuánto cuesta / cuestan?', '얼마예요?'], ['Medio kilo / una docena / una bolsa', '반 킬로 / 한 다스 / 한 봉지'], ['¿Algo más?', '더 필요한 것 있으세요?'], ['Nada más, gracias.', '그게 다예요, 감사합니다.'], ['Es muy caro / barato.', '아주 비싸요 / 싸요.']] },
    { g: '시간 부사', w: [['hoy / ayer / mañana', '오늘 / 어제 / 내일'], ['ahora', '지금'], ['antes / después', '전에 / 후에'], ['pronto / tarde / temprano', '곧 / 늦게 / 일찍'], ['ya / todavía', '이미 / 아직'], ['siempre / nunca', '항상 / 결코']] }
  ],
  gram: [
    { h: '비교급', t: [['종류', '구조', '예'], ['우등', 'más + 형용사 + que', 'El mango es más dulce que el limón.'], ['열등', 'menos + 형용사 + que', 'La pera es menos cara que la piña.'], ['동등', 'tan + 형용사 + como', 'La naranja es tan sana como la manzana.'], ['명사 동등', 'tanto/-a/-os/-as + 명사 + como', 'Tengo tantas fresas como tú.']] },
    { h: '불규칙 비교급', t: [['원급', '비교급'], ['bueno', 'mejor'], ['malo', 'peor'], ['grande (나이)', 'mayor'], ['pequeño (나이)', 'menor']], ex: [['Esta tienda es mejor que aquella.', '이 가게가 저 가게보다 나아.'], ['Mi hermano es mayor que yo.', '형은 나보다 나이가 많아.']] },
    { h: '최상급', p: '**el / la / los / las + (명사) + más / menos + 형용사 + de**: La sandía es **la fruta más grande de** la frutería. 불규칙: **el mejor, el peor**. 절대최상급 **-ísimo**: barato → **baratísimo** (아주아주 싼).' },
    { h: '🇧🇴 Bolivia', p: '헌법상 수도는 **Sucre**, 정부가 있는 곳은 **La Paz**예요. 세계에서 가장 넓은 소금사막 **우유니**, 높은 곳의 호수 **티티카카**가 있어요. 감자 품종이 아주 다양한 안데스 지역의 나라예요.' }
  ],
  ex: [
    { k: 'match', t: '어디서 살까?', d: '물건과 가게를 연결하세요.', it: [['el pan', 'la panadería'], ['el pescado', 'la pescadería'], ['los zapatos', 'la zapatería'], ['un diccionario', 'la librería'], ['la carne', 'la carnicería'], ['los cuadernos', 'la papelería']] },
    { k: 'sort', t: '과일일까 채소일까?', d: '분류하세요.', cats: ['fruta', 'verdura'], it: [['la piña', 0], ['la zanahoria', 1], ['el mango', 0], ['la cebolla', 1], ['la fresa', 0], ['la lechuga', 1], ['la sandía', 0], ['el ajo', 1]] },
    { k: 'fill', t: '비교급', d: 'que, como, más, menos, tan 중 알맞은 것을 쓰세요.', it: ['La sandía es más grande [que] la manzana.', 'El limón es [menos] dulce que el mango.', 'La pera es [tan] barata como el plátano.', 'Este mercado es tan grande [como] el supermercado.', 'Las fresas son [más] caras que las naranjas.'] },
    { k: 'fill', t: '불규칙 비교급·최상급', d: '알맞은 형태를 쓰세요.', it: ['Esta panadería es (bueno) [mejor] que la otra.', 'Mi hermana tiene 10 años; es [menor] que yo.', 'Es la (bueno) [mejor] fruta del mercado.', 'Este tomate está (malo) [peor] que ese.', 'Las papas aquí son (barato) [baratísimas].'] },
    { k: 'mc', t: '가격 듣기', d: '▶를 누르고 들은 가격을 고르세요.', it: [['', '*3,50 €|5,30 €|3,05 €', 'Cuesta tres euros con cincuenta.'], ['', '12 Bs.|*20 Bs.|2 Bs.', 'Son veinte bolivianos.'], ['', '1,75 €|*7,15 €|7,50 €', 'Cuesta siete euros con quince.']] },
    { k: 'dlg', t: '라파스 시장에서', d: '대화를 듣고 질문에 답하세요.', listen: 1, lines: [['Vendedora', 'Buenos días, ¿qué desea?'], ['Cliente', 'Quiero un kilo de papas y medio kilo de tomates.'], ['Vendedora', 'Aquí tiene. ¿Algo más?'], ['Cliente', 'Sí, una piña. ¿Cuánto cuesta?'], ['Vendedora', 'Quince bolivianos. Es la más dulce del mercado.'], ['Cliente', 'Perfecto. Nada más, gracias. ¿Cuánto es todo?'], ['Vendedora', 'Son treinta bolivianos.']], it: [['감자는 얼마나 샀나?', '반 킬로|*1킬로|2킬로'], ['파인애플 가격은?', '*15볼리비아노|50볼리비아노|30볼리비아노'], ['전체 금액은?', '15볼리비아노|*30볼리비아노|13볼리비아노']] },
    { k: 'tf', t: '읽기 — 🇧🇴 Bolivia', d: '글을 읽고 맞으면 Verdadero, 틀리면 Falso.', text: 'En Bolivia hay **más de mil variedades** de papa. Mi abuela vende papas en el mercado de **La Paz**. Dice que sus papas son **las mejores** del mercado. El mercado es **más grande que** el supermercado y los precios son **más baratos**. **Mañana** vamos a ir **temprano** porque los sábados hay mucha gente.', it: [['En Bolivia hay más de mil variedades de papa.', true], ['La abuela vende frutas.', false], ['El supermercado es más grande que el mercado.', false], ['Mañana van a ir temprano.', true]] },
    { k: 'write', t: '두 가게 비교', d: '우리 동네의 두 가게(또는 시장과 마트)를 비교급·최상급으로 비교하고, 내가 자주 사는 과일·채소를 쓰세요.', model: 'Cerca de mi casa hay un mercado y un supermercado. El supermercado es más grande que el mercado, pero el mercado es más barato. Las frutas del mercado son las mejores del barrio. Siempre compro manzanas y fresas allí.' }
  ]
});
