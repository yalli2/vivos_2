AULA.unit({
  n: 3, title: 'La naturaleza', ko: '자연 — 날씨·나라 묘사·큰 숫자·현재진행형',
  goal: '자연과 날씨를 hace/estar로 말하고, 나라를 묘사하며, estar + 현재분사로 지금 하는 일을 말하기',
  can: ['자연 어휘', '날씨 (hace · está · hay)', '나라 묘사', '숫자 1.000–1.000.000', '현재분사 만들기', 'estar + 현재분사', '🇨🇱 Chile'],
  tags: ['naturaleza', 'tiempo', 'clima', 'números', 'gerundio', 'presente continuo', 'Chile'],
  vocab: [
    { g: '자연 · La naturaleza', w: [['la montaña', '산', '⛰️'], ['el volcán', '화산', '🌋'], ['el río', '강'], ['el lago', '호수'], ['el mar', '바다', '🌊'], ['la playa', '해변', '🏖️'], ['el desierto', '사막', '🏜️'], ['el bosque', '숲', '🌲'], ['la selva', '정글'], ['la isla', '섬', '🏝️'], ['el glaciar', '빙하', '🧊'], ['el valle', '계곡']] },
    { g: '날씨 · El tiempo', w: [['¿Qué tiempo hace?', '날씨가 어때?'], ['Hace sol / calor / frío.', '해가 난다 / 덥다 / 춥다'], ['Hace buen / mal tiempo.', '날씨가 좋다 / 나쁘다'], ['Hace viento.', '바람이 분다'], ['Está nublado / despejado.', '흐리다 / 맑다', '☁️'], ['Llueve. / Está lloviendo.', '비가 온다 / 비가 오고 있다', '🌧️'], ['Nieva. / Está nevando.', '눈이 온다 / 눈이 오고 있다', '🌨️'], ['Hay niebla / tormenta.', '안개가 꼈다 / 폭풍우가 친다'], ['la temperatura / los grados', '기온 / 도']] },
    { g: '큰 숫자', w: [['mil', '1.000'], ['dos mil', '2.000'], ['diez mil', '10.000'], ['cien mil', '100.000'], ['quinientos mil', '500.000'], ['un millón', '1.000.000'], ['dos millones de habitantes', '인구 200만 명'], ['cuatro mil trescientos kilómetros', '4,300킬로미터']] }
  ],
  gram: [
    { h: '날씨 동사', t: [['구조', '예'], ['hace + 명사', 'hace calor, hace frío, hace sol, hace viento'], ['está + 형용사 / 현재분사', 'está nublado, está lloviendo'], ['hay + 명사', 'hay niebla, hay tormenta'], ['llover / nevar (3인칭만)', 'llueve, nieva']], tip: '“매우 덥다”는 **hace mucho calor** (muy calor ✕).' },
    { h: '현재분사 만들기 (gerundio)', t: [['동사', '규칙', '예'], ['-ar', '→ -ando', 'hablar → hablando'], ['-er / -ir', '→ -iendo', 'comer → comiendo, vivir → viviendo'], ['모음 + -er/-ir', '→ -yendo', 'leer → leyendo, oír → oyendo'], ['e→i / o→u (-ir 어간 변화)', '불규칙', 'dormir → durmiendo, pedir → pidiendo, decir → diciendo']] },
    { h: '현재진행형 estar + 현재분사', p: '**지금 이 순간** 하고 있는 일: *Estoy estudiando.* 재귀동사는 대명사를 앞에 두거나 분사 뒤에 붙여요: *Me estoy duchando.* = *Estoy duchándome.*', ex: [['Está nevando en los Andes.', '안데스에 눈이 내리고 있어.'], ['Mis padres están viendo una película.', '부모님은 영화를 보고 계셔.']] },
    { h: '큰 숫자 규칙', p: '**mil**은 복수형이 없어요: dos **mil** (✕ dos miles). **millón**은 복수 **millones**이고 명사 앞에 **de**: un millón **de** personas. 천 단위는 점(.), 소수점은 쉼표(,)를 써요.' },
    { h: '🇨🇱 Chile', p: '수도는 **Santiago**. 남북으로 약 4,300km에 이르는 길쭉한 나라로, 북쪽에는 세계에서 가장 건조한 **아타카마 사막**, 남쪽에는 **파타고니아의 빙하**가 있어요. 남반구라 **12월이 여름, 7월이 겨울**이에요.' }
  ],
  ex: [
    { k: 'fill', t: '날씨 표현', d: 'hace, está, hay 중 알맞은 것을 쓰세요.', it: ['En Seúl en agosto [hace] mucho calor.', 'Hoy [está] nublado.', 'En la montaña [hay] niebla.', 'En enero [hace] frío en Corea.', '[Está] lloviendo mucho.'] },
    { k: 'fill', t: '현재분사', d: '현재분사를 쓰세요.', it: ['cantar → [cantando]', 'beber → [bebiendo]', 'escribir → [escribiendo]', 'leer → [leyendo]', 'dormir → [durmiendo]', 'pedir → [pidiendo]'] },
    { k: 'fill', t: '지금 뭐 하고 있어?', d: 'estar + 현재분사로 쓰세요.', it: ['Yo (estudiar) [estoy estudiando] para el examen.', 'Mi madre (cocinar) [está cocinando] en la cocina.', 'Nosotros (ver) [estamos viendo] el volcán.', 'Los niños (dormir) [están durmiendo].', '¿Tú (leer) [estás leyendo] un libro?'] },
    { k: 'mc', t: '날씨 듣기', d: '▶를 누르고 알맞은 그림을 고르세요.', it: [['', '☀️|*☁️|🌨️', 'Está nublado.'], ['', '*🌨️|🌧️|🌬️', 'Está nevando.'], ['', '🌫️|*⛈️|☀️', 'Hay tormenta.'], ['', '*🌬️|☁️|🌫️', 'Hace mucho viento.']] },
    { k: 'mc', t: '큰 숫자 듣기', d: '▶를 누르고 들은 숫자를 고르세요.', it: [['', '*2.500|25.000|250', 'dos mil quinientos'], ['', '18.000|80.000|*8.000', 'ocho mil'], ['', '*1.000.000|100.000|10.000', 'un millón'], ['', '4.300|*43.000|430.000', 'cuarenta y tres mil']] },
    { k: 'sort', t: '자연 분류', d: '단어를 분류하세요.', cats: ['물', '땅', '날씨'], it: [['el río', 0], ['la montaña', 1], ['la lluvia', 2], ['el lago', 0], ['el desierto', 1], ['la nieve', 2], ['el mar', 0], ['el valle', 1], ['el viento', 2]] },
    { k: 'tf', t: '읽기 — 🇨🇱 Chile', d: '글을 읽고 맞으면 Verdadero, 틀리면 Falso.', text: 'Chile es un país muy **largo**: tiene más de **cuatro mil** kilómetros de norte a sur. En el norte está el **desierto de Atacama**, donde casi **nunca llueve**. En el centro está **Santiago**, la capital. En el sur hay lagos, volcanes y **glaciares**. Ahora es **diciembre** y en Chile **hace calor**: ¡es verano!', it: [['Chile tiene más de 4.000 km de norte a sur.', true], ['En Atacama llueve mucho.', false], ['Los glaciares están en el norte.', false], ['En diciembre es verano en Chile.', true]] },
    { k: 'dict', t: '받아쓰기', d: '듣고 쓰세요.', it: ['Hace mucho frío.', 'Está lloviendo.', 'Estoy leyendo un libro.', 'Un millón de personas.'] },
    { k: 'write', t: '우리나라 소개와 지금 이 순간', d: '우리나라의 자연·계절별 날씨를 쓰고, 지금 가족이 무엇을 하고 있는지 현재진행형으로 3문장 쓰세요.', model: 'Corea tiene muchas montañas y el mar está en tres lados. En verano hace calor y llueve mucho; en invierno hace frío y a veces nieva. Ahora mi padre está trabajando, mi madre está leyendo y mi hermano está jugando a los videojuegos.' }
  ]
});
