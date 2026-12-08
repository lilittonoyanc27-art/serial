import type { EpisodeId, GameId } from './types';

export interface GameCatalogItem {
  id: GameId;
  number: number;
  titleEs: string;
  titleArm: string;
  descEs: string;
  descArm: string;
  categoryEs: string;
}

export const GAME_CATALOG: GameCatalogItem[] = [
  {
    id: 'quien-dijo',
    number: 1,
    titleEs: '¿Quién lo dijo?',
    titleArm: 'Ո՞վ է ասել սա',
    descEs: 'Adivina qué personaje de la mansión pronunció la frase exacta.',
    descArm: 'Գուշակիր, թե առանձնատան որ կերպարն է ասել այս արտահայտությունը։',
    categoryEs: 'Diálogos',
  },
  {
    id: 'completa-frase',
    number: 2,
    titleEs: 'Completa la frase',
    titleArm: 'Լրացրու նախադասությունը',
    descEs: 'Inserta la palabra exacta que falta en el diálogo del capítulo.',
    descArm: 'Տեղադրիր սերիայի երկխոսության մեջ պակասող ճիշտ բառը։',
    categoryEs: 'Vocabulario',
  },
  {
    id: 'verdadero-falso',
    number: 3,
    titleEs: 'Verdadero o falso',
    titleArm: 'Ճիշտ է, թե սխալ',
    descEs: 'Determina si cada afirmación corresponde a los hechos del capítulo.',
    descArm: 'Որոշիր՝ արդյոք յուրաքանչյուր պնդում համապատասխանում է սերիայի սյուժեին։',
    categoryEs: 'Comprensión',
  },
  {
    id: 'escucha-responde',
    number: 4,
    titleEs: 'Escucha y responde',
    titleArm: 'Լսիր և պատասխանիր',
    descEs: 'Escucha una réplica real del capítulo y responde a la pregunta.',
    descArm: 'Լսիր սերիայի իրական արտահայտությունը և պատասխանիր հարցին։',
    categoryEs: 'Audición',
  },
  {
    id: 'ordena-palabras',
    number: 5,
    titleEs: 'Ordena las palabras',
    titleArm: 'Դասավորիր բառերը',
    descEs: 'Reconstruye el orden correcto de frases auténticas de la serie.',
    descArm: 'Վերականգնիր սերիայի իրական նախադասությունների ճիշտ բառաշարը։',
    categoryEs: 'Sintaxis',
  },
  {
    id: 'memory',
    number: 6,
    titleEs: 'Memory',
    titleArm: 'Հիշողության խաղ',
    descEs: 'Encuentra los pares entre palabras españolas y su traducción al armenio.',
    descArm: 'Գտիր իսպաներեն և հայերեն բառերի համապատասխան զույգերը։',
    categoryEs: 'Vocabulario',
  },
  {
    id: 'pasapalabra',
    number: 7,
    titleEs: 'Pasapalabra',
    titleArm: 'Պասապալաբրա (27 տառ)',
    descEs: 'El rosco completo de las 27 letras del alfabeto español.',
    descArm: 'Իսպաներենի այբուբենի բոլոր 27 տառերով ամբողջական շրջան։',
    categoryEs: 'Alfabeto',
  },
  {
    id: 'que-paso-despues',
    number: 8,
    titleEs: '¿Qué pasó después?',
    titleArm: 'Ի՞նչ եղավ հետո',
    descEs: 'Anticipa qué sucedió a continuación en las escenas clave.',
    descArm: 'Գուշակիր, թե ինչ տեղի ունեցավ հաջորդ պահին կարևոր տեսարաններում։',
    categoryEs: 'Trama',
  },
  {
    id: 'detective',
    number: 9,
    titleEs: 'El detective',
    titleArm: 'Դետեկտիվը',
    descEs: 'Analiza pistas de la Mansión Di Carlo para resolver cada enigma.',
    descArm: 'Վերլուծիր Դի Կարլո առանձնատան հուշումները և բացահայտիր գաղտնիքը։',
    categoryEs: 'Deducción',
  },
  {
    id: 'millonario',
    number: 10,
    titleEs: '¿Quién quiere ser millonario?',
    titleArm: 'Ո՞վ է ուզում դառնալ միլիոնատեր',
    descEs: '15 preguntas de dificultad creciente con tres comodines.',
    descArm: 'Աճող բարդությամբ 15 հարց՝ երեք հուշման հնարավորությամբ։',
    categoryEs: 'Desafío',
  },
  {
    id: 'traduccion-rapida',
    number: 11,
    titleEs: 'Traducción rápida',
    titleArm: 'Արագ թարգմանություն',
    descEs: 'Traduce expresiones de la serie contra reloj para sumar rachas.',
    descArm: 'Ժամանակի դեմ արագ թարգմանիր սերիայի արտահայտությունները։',
    categoryEs: 'Velocidad',
  },
  {
    id: 'maquina-tiempo',
    number: 12,
    titleEs: 'La máquina del tiempo',
    titleArm: 'Ժամանակի մեքենան',
    descEs: 'Identifica el tiempo verbal y modo gramatical de cada diálogo.',
    descArm: 'Ընտրիր յուրաքանչյուր երկխոսության ճիշտ քերականական ժամանակը։',
    categoryEs: 'Gramática',
  },
  {
    id: 'dialogo-perdido',
    number: 13,
    titleEs: 'El diálogo perdido',
    titleArm: 'Կորած երկխոսությունը',
    descEs: 'Restaura las réplicas que faltan en conversaciones de la serie.',
    descArm: 'Վերականգնիր սերիայի երկխոսությունների բաց թողնված տողերը։',
    categoryEs: 'Diálogos',
  },
  {
    id: 'juego-roles',
    number: 14,
    titleEs: 'Juego de roles',
    titleArm: 'Դերային խաղ',
    descEs: 'Conversa en vivo con Milagros, Ivo, Bernardo o Doña Angélica.',
    descArm: 'Ուղիղ զրուցիր Միլագրոսի, Իվոյի, Բերնարդոյի կամ դոնյա Անխելիկայի հետ։',
    categoryEs: 'Conversación',
  },
  {
    id: 'escape-room',
    number: 15,
    titleEs: 'Escape Room: La Mansión',
    titleArm: 'Փախուստի սենյակ · Առանձնատուն',
    descEs: 'Resuelve cinco retos lingüísticos para abrir cada puerta de la casa.',
    descArm: 'Լուծիր հինգ լեզվական հանելուկ՝ առանձնատան հաջորդ սենյակը բացելու համար։',
    categoryEs: 'Aventura',
  },
];

export interface ChoiceItem {
  es: string;
  arm: string;
}

export interface QuizQuestion {
  id: string;
  promptEs: string;
  promptArm: string;
  quoteEs?: string;
  quoteArm?: string;
  audioTime?: number;
  audioEnd?: number;
  options: ChoiceItem[];
  correctIndex: number;
  explanationEs: string;
  explanationArm: string;
}

export const QUIEN_DIJO_DATA: Record<EpisodeId, QuizQuestion[]> = {
  23: [
    {
      id: 'qd23-1',
      promptEs: '¿Quién dijo esta frase en la cocina?',
      promptArm: 'Ո՞վ է ասել այս արտահայտությունը խոհանոցում։',
      quoteEs: '«¡No digas pavadas, Lina! Yo no pierdo el sueño por ese rubio agrandado.»',
      quoteArm: '«Հիմարություններ մի՛ ասա, Լինա՛։ Ես քունս չեմ կորցնում այդ գոռոզ շիկահերի պատճառով։»',
      options: [
        { es: 'Milagros', arm: 'Միլագրոս' },
        { es: 'Victoria', arm: 'Վիկտորիա' },
        { es: 'Andrea', arm: 'Անդրեա' },
        { es: 'Doña Angélica', arm: 'Դոնյա Անխելիկա' },
      ],
      correctIndex: 0,
      explanationEs: 'Milagros le responde a Lina negando con orgullo que piense en Ivo.',
      explanationArm: 'Միլագրոսը հպարտությամբ պատասխանում է Լինային՝ ժխտելով, որ մտածում է Իվոյի մասին։',
    },
    {
      id: 'qd23-2',
      promptEs: '¿Qué personaje pronunció esta provocación en la escalera?',
      promptArm: 'Ո՞ր կերպարն է ասել այս սադրիչ հարցը աստիճանների վրա։',
      quoteEs: '«Decime la verdad: ¿te dio bronca verme ayer con Andrea?»',
      quoteArm: '«Ասա՛ ինձ ճշմարտությունը՝ բարկացա՞ր, երբ երեկ ինձ տեսար Անդրեայի հետ։»',
      options: [
        { es: 'Federico', arm: 'Ֆեդերիկո' },
        { es: 'Ivo', arm: 'Իվո' },
        { es: 'Rocky', arm: 'Ռոքի' },
        { es: 'Bernardo', arm: 'Բերնարդո' },
      ],
      correctIndex: 1,
      explanationEs: 'Ivo intenta confirmar si Milagros sintió celos al verlo acompañado por Andrea.',
      explanationArm: 'Իվոն փորձում է պարզել՝ արդյոք Միլագրոսը խանդել է իրեն Անդրեայի հետ տեսնելիս։',
    },
    {
      id: 'qd23-3',
      promptEs: '¿Quién consoló a Milagros con estas palabras?',
      promptArm: 'Ո՞վ է մխիթարել Միլագրոսին այս խոսքերով։',
      quoteEs: '«Milagros, vení, sentate acá conmigo. Noté que hoy tenés la mirada triste.»',
      quoteArm: '«Միլագրո՛ս, արի՛, նստի՛ր այստեղ՝ ինձ մոտ։ Նկատեցի, որ այսօր հայացքդ տխուր է։»',
      options: [
        { es: 'Doña Angélica', arm: 'Դոնյա Անխելիկա' },
        { es: 'Andrea', arm: 'Անդրեա' },
        { es: 'Victoria', arm: 'Վիկտորիա' },
        { es: 'Lina', arm: 'Լինա' },
      ],
      correctIndex: 0,
      explanationEs: 'Doña Angélica siempre percibe cuando Milagros extraña a su madre y la protege.',
      explanationArm: 'Դոնյա Անխելիկան միշտ զգում է, երբ Միլագրոսը կարոտում է մորը, և հոգ է տանում նրա մասին։',
    },
    {
      id: 'qd23-4',
      promptEs: '¿Quién dijo esta frase sobre la señorita Victoria?',
      promptArm: 'Ո՞վ է ասել այս արտահայտությունը օրիորդ Վիկտորիայի մասին։',
      quoteEs: '«¡Mirá vos qué pinta tiene hoy la señorita Victoria! Yo me banco cualquier reto con tal de acompañarla.»',
      quoteArm: '«Տե՛ս ինչ շքեղ տեսք ունի այսօր օրիորդ Վիկտորիան։ Ես ցանկացած նկատողություն կհանդուրժեմ, միայն թե ուղեկցեմ նրան։»',
      options: [
        { es: 'Bernardo', arm: 'Բերնարդո' },
        { es: 'Ivo', arm: 'Իվո' },
        { es: 'Rocky', arm: 'Ռոքի' },
        { es: 'Federico', arm: 'Ֆեդերիկո' },
      ],
      correctIndex: 2,
      explanationEs: 'Rocky, el chofer, admira a Victoria y siempre está dispuesto a ayudarla en sus escapadas.',
      explanationArm: 'Վարորդ Ռոքին հիանում է Վիկտորիայով և միշտ պատրաստ է օգնել նրան։',
    },
    {
      id: 'qd23-5',
      promptEs: '¿Quién advirtió a Milagros en el pasillo?',
      promptArm: 'Ո՞վ է զգուշացրել Միլագրոսին միջանցքում։',
      quoteEs: '«Perdón que me meta, Milagros, pero tené mucho cuidado con Andrea: nunca hace nada sin interés.»',
      quoteArm: '«Ներիր, որ միջամտում եմ, Միլագրո՛ս, բայց շատ զգույշ եղիր Անդրեայից․ նա երբեք ոչինչ առանց շահի չի անում։»',
      options: [
        { es: 'Lina', arm: 'Լինա' },
        { es: 'Bernardo', arm: 'Բերնարդո' },
        { es: 'Ivo', arm: 'Իվո' },
        { es: 'Federico', arm: 'Ֆեդերիկո' },
      ],
      correctIndex: 1,
      explanationEs: 'Bernardo escuchó a Andrea acusar a Milagros en el despacho y decidió avisarle.',
      explanationArm: 'Բերնարդոն լսեց Անդրեայի զրույցը աշխատասենյակում և որոշեց զգուշացնել Միլագրոսին։',
    },
  ],
  24: [
    {
      id: 'qd24-1',
      promptEs: '¿Quién pronunció esta promesa de lealtad?',
      promptArm: 'Ո՞վ է տվել հավատարմության այս խոստումը։',
      quoteEs: '«Te doy mi palabra de que jamás te voy a traicionar.»',
      quoteArm: '«Խոսք եմ տալիս քեզ, որ երբեք չեմ դավաճանի քեզ։»',
      options: [
        { es: 'Andrea', arm: 'Անդրեա' },
        { es: 'Milagros', arm: 'Միլագրոս' },
        { es: 'Victoria', arm: 'Վիկտորիա' },
        { es: 'Lina', arm: 'Լինա' },
      ],
      correctIndex: 1,
      explanationEs: 'Milagros defiende la lealtad por encima de todo en el Capítulo 24.',
      explanationArm: '24-րդ սերիայում Միլագրոսը հավատարմությունն ամեն ինչից վեր է դասում։',
    },
    {
      id: 'qd24-2',
      promptEs: '¿Quién confesó estas dudas en la biblioteca?',
      promptArm: 'Ո՞վ է խոստովանել այս կասկածները գրադարանում։',
      quoteEs: '«Siento que me estoy equivocando si sigo adelante con este compromiso.»',
      quoteArm: '«Զգում եմ, որ սխալվում եմ, եթե շարունակեմ այս նշանադրությունը։»',
      options: [
        { es: 'Ivo', arm: 'Իվո' },
        { es: 'Federico', arm: 'Ֆեդերիկո' },
        { es: 'Rocky', arm: 'Ռոքի' },
        { es: 'Bernardo', arm: 'Բերնարդո' },
      ],
      correctIndex: 0,
      explanationEs: 'Ivo duda sobre su compromiso porque no logra olvidar a Milagros.',
      explanationArm: 'Իվոն տատանվում է իր նշանադրության հարցում, քանի որ չի կարող մոռանալ Միլագրոսին։',
    },
    {
      id: 'qd24-3',
      promptEs: '¿Quién frenó con elegancia la ambición de Andrea?',
      promptArm: 'Ո՞վ է նրբորեն կանգնեցրել Անդրեայի հավակնությունները։',
      quoteEs: '«En esta casa he visto pasar muchas ambiciones, y ninguna ha podido comprar el respeto verdadero.»',
      quoteArm: '«Այս տանը ես տեսել եմ բազմաթիվ հավակնություններ, և դրանցից ոչ մեկը չի կարողացել գնել իսկական հարգանքը։»',
      options: [
        { es: 'Milagros', arm: 'Միլագրոս' },
        { es: 'Lina', arm: 'Լինա' },
        { es: 'Doña Angélica', arm: 'Դոնյա Անխելիկա' },
        { es: 'Victoria', arm: 'Վիկտորիա' },
      ],
      correctIndex: 2,
      explanationEs: 'Doña Angélica le deja claro a Andrea que el respeto no se compra con intrigas.',
      explanationArm: 'Դոնյա Անխելիկան հստակ հասկացնում է Անդրեային, որ հարգանքը խարդավանքներով չի գնվում։',
    },
    {
      id: 'qd24-4',
      promptEs: '¿Quién gritó esta advertencia cómica en el patio?',
      promptArm: 'Ո՞վ է բացականչել այս զավեշտալի նախազգուշացումը բակում։',
      quoteEs: '«¡Morgan, mirá dónde pisás! Si me arruinás los zapatos nuevos, te juro que me da un ataque.»',
      quoteArm: '«Մորգա՛ն, նայի՛ր որտեղ ես կոխում։ Եթե փչացնես իմ նոր կոշիկները, երդվում եմ՝ նոպա կստանամ։»',
      options: [
        { es: 'Victoria', arm: 'Վիկտորիա' },
        { es: 'Andrea', arm: 'Անդրեա' },
        { es: 'Milagros', arm: 'Միլագրոս' },
        { es: 'Lina', arm: 'Լինա' },
      ],
      correctIndex: 0,
      explanationEs: 'Victoria llama «Morgan» a Rocky y siempre exagera sus reacciones cómicas.',
      explanationArm: 'Վիկտորիան Ռոքիին անվանում է «Մորգան» և միշտ զավեշտալի կերպով է արձագանքում։',
    },
    {
      id: 'qd24-5',
      promptEs: '¿Quién preguntó por las carpetas privadas en el despacho?',
      promptArm: 'Ո՞վ է հարցրել աշխատասենյակի անձնական թղթապանակների մասին։',
      quoteEs: '«Necesito que revises quién entró ayer en mi despacho. Alguien había movido mis carpetas privadas.»',
      quoteArm: '«Ինձ պետք է, որ ստուգես, թե ով է երեկ մտել իմ աշխատասենյակ։ Ինչ-որ մեկը տեղաշարժել էր իմ անձնական թղթապանակները։»',
      options: [
        { es: 'Ivo', arm: 'Իվո' },
        { es: 'Federico', arm: 'Ֆեդերիկո' },
        { es: 'Bernardo', arm: 'Բերնարդո' },
        { es: 'Rocky', arm: 'Ռոքի' },
      ],
      correctIndex: 1,
      explanationEs: 'Federico teme que alguien descubra sus secretos empresariales y familiares.',
      explanationArm: 'Ֆեդերիկոն վախենում է, որ ինչ-որ մեկը կբացահայտի իր ընտանեկան ու գործնական գաղտնիքները։',
    },
  ],
};

export const COMPLETA_FRASE_DATA: Record<EpisodeId, QuizQuestion[]> = {
  23: [
    {
      id: 'cf23-1',
      promptEs: 'Completa la frase de Milagros:',
      promptArm: 'Լրացրու Միլագրոսի նախադասությունը։',
      quoteEs: '«¡No digas ______, Lina! Yo no pierdo el sueño por ese rubio.»',
      quoteArm: '«______ մի՛ ասա, Լինա՛։ Ես քունս չեմ կորցնում այդ շիկահերի պատճառով։»',
      options: [
        { es: 'pavadas', arm: 'հիմարություններ' },
        { es: 'carpetas', arm: 'թղթապանակներ' },
        { es: 'escaleras', arm: 'աստիճաններ' },
        { es: 'zapatos', arm: 'կոշիկներ' },
      ],
      correctIndex: 0,
      explanationEs: '«No digas pavadas» es la expresión argentina equivalente a «No digas tonterías».',
      explanationArm: '«No digas pavadas» արգենտինական արտահայտությունը նշանակում է «հիմարություններ մի՛ ասա»։',
    },
    {
      id: 'cf23-2',
      promptEs: 'Completa la réplica de Ivo en la escalera:',
      promptArm: 'Լրացրու Իվոյի խոսքը աստիճանների վրա։',
      quoteEs: '«Pará un segundo, Cholito. ¿Por qué me ______ cada vez que paso por acá?»',
      quoteArm: '«Մի վայրկյան կանգնի՛ր, Չոլիտո՛։ Ինչո՞ւ ես ինձանից ______ ամեն անգամ, երբ անցնում եմ այստեղով։»',
      options: [
        { es: 'esquivás', arm: 'խուսափում ես' },
        { es: 'cocinás', arm: 'եփում ես' },
        { es: 'dibujás', arm: 'նկարում ես' },
        { es: 'viajás', arm: 'ճանապարհորդում ես' },
      ],
      correctIndex: 0,
      explanationEs: '«Esquivás» es la forma de voseo del verbo «esquivar» (evitar a alguien).',
      explanationArm: '«Esquivás»-ը «esquivar» (խուսափել) բայի արգենտինական վոսեո ձևն է։',
    },
    {
      id: 'cf23-3',
      promptEs: 'Completa la frase de Milagros con el modismo argentino:',
      promptArm: 'Լրացրու Միլագրոսի նախադասությունը արգենտինական դարձվածքով։',
      quoteEs: '«¡Me da una ______ tremenda que te creas tan importante!»',
      quoteArm: '«Ինձ ահավոր ______ է պատճառում, որ քեզ այդքան կարևոր ես համարում։»',
      options: [
        { es: 'suerte', arm: 'հաջողություն' },
        { es: 'bronca', arm: 'բարկություն' },
        { es: 'calma', arm: 'հանգստություն' },
        { es: 'fiesta', arm: 'տոն' },
      ],
      correctIndex: 1,
      explanationEs: '«Dar bronca» significa provocar rabia o indignación en el español rioplatense.',
      explanationArm: '«Dar bronca» արգենտիներենում նշանակում է բարկություն կամ զայրույթ առաջացնել։',
    },
    {
      id: 'cf23-4',
      promptEs: 'Completa la invitación de Doña Angélica:',
      promptArm: 'Լրացրու դոնյա Անխելիկայի հրավերը։',
      quoteEs: '«Milagros, vení, ______ acá conmigo.»',
      quoteArm: '«Միլագրո՛ս, արի՛, ______ այստեղ՝ ինձ մոտ։»',
      options: [
        { es: 'sentate', arm: 'նստի՛ր' },
        { es: 'corré', arm: 'վազի՛ր' },
        { es: 'dormite', arm: 'քնի՛ր' },
        { es: 'callate', arm: 'լռի՛ր' },
      ],
      correctIndex: 0,
      explanationEs: '«Sentate» es el imperativo voseante de «sentarse» (en España: «siéntate»).',
      explanationArm: '«Sentate»-ն «sentarse» բայի արգենտինական հրամայականն է։',
    },
    {
      id: 'cf23-5',
      promptEs: 'Completa la frase de Milagros en el jardín:',
      promptArm: 'Լրացրու Միլագրոսի խոսքը այգում։',
      quoteEs: '«Cuando me demuestres con hechos quién ______, recién ahí te voy a creer.»',
      quoteArm: '«Երբ գործերով ապացուցես, թե ով ______, միայն այդ ժամանակ կհավատամ քեզ։»',
      options: [
        { es: 'sos', arm: 'ես (vos)' },
        { es: 'soy', arm: 'եմ' },
        { es: 'son', arm: 'են' },
        { es: 'somos', arm: 'ենք' },
      ],
      correctIndex: 0,
      explanationEs: '«Sos» es la forma argentina de «eres» (verbo ser, 2.ª persona singular).',
      explanationArm: '«Sos»-ը «ser» բայի արգենտինական 2-րդ դեմքն է («դու ես»)։',
    },
  ],
  24: [
    {
      id: 'cf24-1',
      promptEs: 'Completa la promesa de Milagros:',
      promptArm: 'Լրացրու Միլագրոսի խոստումը։',
      quoteEs: '«Te doy mi palabra de que jamás te voy a ______.»',
      quoteArm: '«Խոսք եմ տալիս քեզ, որ երբեք չեմ ______ քեզ։»',
      options: [
        { es: 'traicionar', arm: 'դավաճանել' },
        { es: 'desayunar', arm: 'նախաճաշել' },
        { es: 'dibujar', arm: 'նկարել' },
        { es: 'alquilar', arm: 'վարձել' },
      ],
      correctIndex: 0,
      explanationEs: 'Milagros afirma que la lealtad vale más que todo y promete no traicionar.',
      explanationArm: 'Միլագրոսն ընդգծում է հավատարմությունը և խոստանում չդավաճանել։',
    },
    {
      id: 'cf24-2',
      promptEs: 'Completa la exclamación porteña de Milagros:',
      promptArm: 'Լրացրու Միլագրոսի արգենտինական բացականչությունը։',
      quoteEs: '«¡No me ______! Esa mujer se piensa que todos le vamos a obedecer.»',
      quoteArm: '«Մի՛ ______ ինձ։ Այդ կինը կարծում է, թե բոլորս իրեն ենք ենթարկվելու։»',
      options: [
        { es: 'cargues', arm: 'ձեռք առնես' },
        { es: 'cantes', arm: 'երգես' },
        { es: 'compres', arm: 'գնես' },
        { es: 'lleves', arm: 'տանես' },
      ],
      correctIndex: 0,
      explanationEs: '«¡No me cargues!» equivale a «¡No me tomes el pelo!» en Argentina.',
      explanationArm: '«¡No me cargues!» Արգենտինայում նշանակում է «Մի՛ ձեռք առ ինձ»։',
    },
    {
      id: 'cf24-3',
      promptEs: 'Completa la frase de Milagros en el invernadero:',
      promptArm: 'Լրացրու Միլագրոսի նախադասությունը ջերմոցում։',
      quoteEs: '«Yo no me voy a ______ más mentiras.»',
      quoteArm: '«Ես այլևս չեմ ______ ստերը։»',
      options: [
        { es: 'bancar', arm: 'հանդուրժել' },
        { es: 'pintar', arm: 'ներկել' },
        { es: 'nadar', arm: 'լողալ' },
        { es: 'firmar', arm: 'ստորագրել' },
      ],
      correctIndex: 0,
      explanationEs: '«Bancarse algo» significa aguantar o soportar una situación en el español argentino.',
      explanationArm: '«Bancarse algo» նշանակում է հանդուրժել կամ դիմանալ մի բանի։',
    },
    {
      id: 'cf24-4',
      promptEs: 'Completa la frase de Ivo:',
      promptArm: 'Լրացրու Իվոյի խոսքը։',
      quoteEs: '«______ creerme o no, pero nunca había sentido algo así.»',
      quoteArm: '«______ հավատալ ինձ կամ ոչ, բայց երբեք նման բան չէի զգացել։»',
      options: [
        { es: 'Podés', arm: 'Կարող ես' },
        { es: 'Pongo', arm: 'Դնում եմ' },
        { es: 'Pasan', arm: 'Անցնում են' },
        { es: 'Pidió', arm: 'Խնդրեց' },
      ],
      correctIndex: 0,
      explanationEs: '«Podés» es el voseo argentino de «puedes» (presente de poder).',
      explanationArm: '«Podés»-ը «poder» բայի արգենտինական ներկա ձևն է («կարող ես»)։',
    },
    {
      id: 'cf24-5',
      promptEs: 'Completa la frase final de Milagros en el Capítulo 24:',
      promptArm: 'Լրացրու Միլագրոսի եզրափակիչ խոսքը 24-րդ սերիայում։',
      quoteEs: '«El amor verdadero no se esconde detrás de las ______.»',
      quoteArm: '«Իսկական սերը չի թաքնվում ______ հետևում։»',
      options: [
        { es: 'apariencias', arm: 'կեղծ արտաքինի' },
        { es: 'ventanas', arm: 'պատուհանների' },
        { es: 'maletas', arm: 'ճամպրուկների' },
        { es: 'tazas', arm: 'բաժակների' },
      ],
      correctIndex: 0,
      explanationEs: 'Milagros le pide a Ivo coherencia y sinceridad por encima de las apariencias sociales.',
      explanationArm: 'Միլագրոսը Իվոյից պահանջում է անկեղծություն՝ սոցիալական ձևականություններից վեր։',
    },
  ],
};

export const VERDADERO_FALSO_DATA: Record<EpisodeId, QuizQuestion[]> = {
  23: [
    {
      id: 'vf23-1',
      promptEs: 'Milagros admite alegremente ante Lina que no durmió pensando en Ivo.',
      promptArm: 'Միլագրոսը ուրախությամբ խոստովանում է Լինային, որ չի քնել՝ Իվոյի մասին մտածելով։',
      options: [
        { es: 'Verdadero', arm: 'Ճիշտ է' },
        { es: 'Falso', arm: 'Սխալ է' },
      ],
      correctIndex: 1,
      explanationEs: 'Es falso: Milagros responde «¡No digas pavadas!» y niega con orgullo perder el sueño por Ivo.',
      explanationArm: 'Սխալ է․ Միլագրոսը հպարտությամբ ժխտում է՝ ասելով «Հիմարություններ մի՛ ասա»։',
    },
    {
      id: 'vf23-2',
      promptEs: 'Doña Angélica nota que Milagros tiene la mirada triste y la invita a sentarse con ella.',
      promptArm: 'Դոնյա Անխելիկան նկատում է, որ Միլագրոսի հայացքը տխուր է, և հրավիրում է նստել իր կողքին։',
      options: [
        { es: 'Verdadero', arm: 'Ճիշտ է' },
        { es: 'Falso', arm: 'Սխալ է' },
      ],
      correctIndex: 0,
      explanationEs: 'Verdadero: Milagros se desahoga recordando a su madre y su deseo de saber quién era su padre.',
      explanationArm: 'Ճիշտ է․ Միլագրոսը բացվում է նրա առաջ՝ հիշելով մորը և հոր մասին իր երազանքը։',
    },
    {
      id: 'vf23-3',
      promptEs: 'Andrea defiende a Milagros frente a Federico para evitar que la despidan.',
      promptArm: 'Անդրեան պաշտպանում է Միլագրոսին Ֆեդերիկոյի առաջ, որպեսզի նրան չհեռացնեն։',
      options: [
        { es: 'Verdadero', arm: 'Ճիշտ է' },
        { es: 'Falso', arm: 'Սխալ է' },
      ],
      correctIndex: 1,
      explanationEs: 'Falso: todo lo contrario, Andrea acusa a Milagros para conseguir que Federico la despida.',
      explanationArm: 'Սխալ է․ ընդհակառակը, Անդրեան մեղադրում է Միլագրոսին, որպեսզի Ֆեդերիկոն հեռացնի նրան։',
    },
    {
      id: 'vf23-4',
      promptEs: 'Bernardo le aconseja a Milagros que tenga mucho cuidado con Andrea.',
      promptArm: 'Բերնարդոն խորհուրդ է տալիս Միլագրոսին շատ զգույշ լինել Անդրեայից։',
      options: [
        { es: 'Verdadero', arm: 'Ճիշտ է' },
        { es: 'Falso', arm: 'Սխալ է' },
      ],
      correctIndex: 0,
      explanationEs: 'Verdadero: Bernardo sabe que Andrea nunca actúa sin interés y protege discretamente a Mili.',
      explanationArm: 'Ճիշտ է․ Բերնարդոն գիտի, որ Անդրեան առանց շահի ոչինչ չի անում, և զգուշացնում է Միլիին։',
    },
    {
      id: 'vf23-5',
      promptEs: 'En el jardín, Milagros acepta inmediatamente las promesas de Ivo sin pedirle hechos.',
      promptArm: 'Այգում Միլագրոսն անմիջապես հավատում է Իվոյի խոստումներին՝ առանց գործեր պահանջելու։',
      options: [
        { es: 'Verdadero', arm: 'Ճիշտ է' },
        { es: 'Falso', arm: 'Սխալ է' },
      ],
      correctIndex: 1,
      explanationEs: 'Falso: Milagros le dice que «las palabras se las lleva el viento» y exige hechos concretos.',
      explanationArm: 'Սխալ է․ Միլագրոսն ասում է, որ խոսքերը քամին տանում է, և պահանջում է իրական գործեր։',
    },
  ],
  24: [
    {
      id: 'vf24-1',
      promptEs: 'Milagros afirma que en su vida aprendió que la lealtad vale más que todo.',
      promptArm: 'Միլագրոսը նշում է, որ կյանքում սովորել է՝ հավատարմությունն ամեն ինչից թանկ է։',
      options: [
        { es: 'Verdadero', arm: 'Ճիշտ է' },
        { es: 'Falso', arm: 'Սխալ է' },
      ],
      correctIndex: 0,
      explanationEs: 'Verdadero: Milagros da su palabra de que jamás va a traicionar la confianza.',
      explanationArm: 'Ճիշտ է․ Միլագրոսը խոսք է տալիս երբեք չդավաճանել։',
    },
    {
      id: 'vf24-2',
      promptEs: 'Ivo está completamente seguro y feliz con su compromiso oficial.',
      promptArm: 'Իվոն լիովին վստահ և երջանիկ է իր պաշտոնական նշանադրությամբ։',
      options: [
        { es: 'Verdadero', arm: 'Ճիշտ է' },
        { es: 'Falso', arm: 'Սխալ է' },
      ],
      correctIndex: 1,
      explanationEs: 'Falso: Ivo siente que se está equivocando porque no puede dejar de pensar en Milagros.',
      explanationArm: 'Սխալ է․ Իվոն զգում է, որ սխալվում է, քանի որ չի կարողանում մոռանալ Միլագրոսին։',
    },
    {
      id: 'vf24-3',
      promptEs: 'Doña Angélica apoya con entusiasmo los planes de Andrea de manejar la mansión.',
      promptArm: 'Դոնյա Անխելիկան ոգևորությամբ աջակցում է առանձնատունը ղեկավարելու Անդրեայի ծրագրերին։',
      options: [
        { es: 'Verdadero', arm: 'Ճիշտ է' },
        { es: 'Falso', arm: 'Սխալ է' },
      ],
      correctIndex: 1,
      explanationEs: 'Falso: Doña Angélica frena a Andrea recordándole que ninguna ambición compra el respeto verdadero.',
      explanationArm: 'Սխալ է․ դոնյա Անխելիկան հիշեցնում է, որ հավակնությամբ չի կարելի գնել իսկական հարգանք։',
    },
    {
      id: 'vf24-4',
      promptEs: 'Federico sospecha que alguien entró en su despacho y movió sus carpetas privadas.',
      promptArm: 'Ֆեդերիկոն կասկածում է, որ ինչ-որ մեկը մտել է իր աշխատասենյակ և տեղաշարժել անձնական թղթապանակները։',
      options: [
        { es: 'Verdadero', arm: 'Ճիշտ է' },
        { es: 'Falso', arm: 'Սխալ է' },
      ],
      correctIndex: 0,
      explanationEs: 'Verdadero: le pide a Bernardo que investigue quién estuvo en el despacho.',
      explanationArm: 'Ճիշտ է․ նա հանձնարարում է Բերնարդոյին ստուգել, թե ով է մտել աշխատասենյակ։',
    },
    {
      id: 'vf24-5',
      promptEs: 'En el invernadero, Ivo confiesa que nunca había sentido por nadie lo que siente con Milagros.',
      promptArm: 'Ջերմոցում Իվոն խոստովանում է, որ երբեք ոչ ոքի հանդեպ չի զգացել այն, ինչ զգում է Միլագրոսի հետ։',
      options: [
        { es: 'Verdadero', arm: 'Ճիշտ է' },
        { es: 'Falso', arm: 'Սխալ է' },
      ],
      correctIndex: 0,
      explanationEs: 'Verdadero: Ivo abre su corazón y Milagros le pide que lo demuestre sin esconderse.',
      explanationArm: 'Ճիշտ է․ Իվոն բացում է սիրտը, իսկ Միլագրոսը նրանից իրական ապացույց է պահանջում։',
    },
  ],
};

export const ESCUCHA_RESPONDE_DATA: Record<EpisodeId, QuizQuestion[]> = {
  23: [
    {
      id: 'er23-1',
      promptEs: 'Escucha la frase de Bernardo y responde: ¿Qué tendría que haber hecho Milagros?',
      promptArm: 'Լսիր Բերնարդոյի խոսքը և պատասխանիր․ ի՞նչ պետք է արած լիներ Միլագրոսը։',
      quoteEs: 'Milagros, ya tendrías que haber llevado el desayuno al comedor principal.',
      quoteArm: 'Միլագրո՛ս, դու արդեն պետք է նախաճաշը տարած լինեիր գլխավոր ճաշասենյակ։',
      audioTime: 65,
      audioEnd: 73,
      options: [
        { es: 'Llevar el desayuno al comedor principal', arm: 'Նախաճաշը տանել գլխավոր ճաշասենյակ' },
        { es: 'Lavar el auto de Federico', arm: 'Լվանալ Ֆեդերիկոյի մեքենան' },
        { es: 'Ir a comprar un vestido con Victoria', arm: 'Վիկտորիայի հետ զգեստ գնել' },
        { es: 'Ordenar las carpetas de la oficina', arm: 'Դասավորել գրասենյակի թղթապանակները' },
      ],
      correctIndex: 0,
      explanationEs: 'Bernardo le recuerda su tarea en la mañana: llevar el desayuno al comedor.',
      explanationArm: 'Բերնարդոն հիշեցնում է առավոտյան առաջադրանքը՝ նախաճաշը ճաշասենյակ տանելը։',
    },
    {
      id: 'er23-2',
      promptEs: 'Escucha a Milagros en la escalera: ¿Qué le reprocha a Ivo?',
      promptArm: 'Լսիր Միլագրոսին աստիճանների վրա․ ինչի՞ համար է նա կշտամբում Իվոյին։',
      quoteEs: 'Mirá quién habla. Vos me tomás el pelo todo el día y después querés que te sonría.',
      quoteArm: 'Տե՛ս, թե ով է խոսում։ Դու ամբողջ օրը ձեռք ես առնում ինձ, իսկ հետո ուզում ես, որ ժպտամ քեզ։',
      audioTime: 441,
      audioEnd: 451,
      options: [
        { es: 'Que le toma el pelo todo el día', arm: 'Որ նա ամբողջ օրը ձեռք է առնում իրեն' },
        { es: 'Que olvidó su cumpleaños', arm: 'Որ մոռացել է իր ծննդյան օրը' },
        { es: 'Que rompió una taza en la cocina', arm: 'Որ կոտրել է խոհանոցի բաժակը' },
        { es: 'Que no sabe jugar al fútbol', arm: 'Որ չգիտի ֆուտբոլ խաղալ' },
      ],
      correctIndex: 0,
      explanationEs: 'Milagros le reprocha que se burle de ella constantemente y luego espere una sonrisa.',
      explanationArm: 'Միլագրոսը կշտամբում է նրան, որ անընդհատ ձեռք է առնում, իսկ հետո ժպիտ է սպասում։',
    },
    {
      id: 'er23-3',
      promptEs: 'Escucha a Victoria: ¿Por qué le pide ayuda urgente a Lina?',
      promptArm: 'Լսիր Վիկտորիային․ ինչո՞ւ է նա շտապ օգնություն խնդրում Լինայից։',
      quoteEs: '¡Lina, ayudame con este vestido! Si papá se entera de que voy a salir, me mata.',
      quoteArm: 'Լինա՛, օգնի՛ր ինձ այս զգեստի հարցում։ Եթե հայրիկն իմանա, որ դուրս եմ գալու, ինձ կսպանի։',
      audioTime: 1020,
      audioEnd: 1030,
      options: [
        { es: 'Quiere prepararse para salir sin que su padre se entere', arm: 'Ուզում է պատրաստվել դուրս գալու՝ առանց հոր իմանալու' },
        { es: 'Quiere cocinar una torta para Angélica', arm: 'Ուզում է տորթ թխել Անխելիկայի համար' },
        { es: 'Busca las llaves de la biblioteca', arm: 'Փնտրում է գրադարանի բանալիները' },
        { es: 'Quiere cambiar de habitación', arm: 'Ուզում է փոխել իր սենյակը' },
      ],
      correctIndex: 0,
      explanationEs: 'Victoria planea salir a escondidas con la ayuda de Lina y Rocky.',
      explanationArm: 'Վիկտորիան պատրաստվում է գաղտնի դուրս գալ Լինայի և Ռոքիի օգնությամբ։',
    },
    {
      id: 'er23-4',
      promptEs: 'Escucha a Ivo en el jardín: ¿Qué haría si pudiera elegir sin presiones?',
      promptArm: 'Լսիր Իվոյին այգում․ ի՞նչ կաներ նա, եթե կարողանար ընտրել առանց ճնշումների։',
      quoteEs: 'Si yo pudiera elegir sin presiones, me quedaría hablando con vos toda la noche.',
      quoteArm: 'Եթե ես կարողանայի ընտրել առանց ճնշումների, ամբողջ գիշեր կմնայի քեզ հետ զրուցելու։',
      audioTime: 2240,
      audioEnd: 2251,
      options: [
        { es: 'Se quedaría hablando con Milagros toda la noche', arm: 'Ամբողջ գիշեր կմնար Միլագրոսի հետ զրուցելու' },
        { es: 'Se iría de viaje a Europa inmediatamente', arm: 'Անմիջապես կմեկներ Եվրոպա' },
        { es: 'Renunciaría a la empresa esa misma tarde', arm: 'Նույն երեկոյան կհեռանար ընկերությունից' },
        { es: 'Llamaría a Andrea para cenar', arm: 'Կզանգեր Անդրեային՝ ընթրելու' },
      ],
      correctIndex: 0,
      explanationEs: 'Ivo usa el condicional «me quedaría» para expresar su deseo más sincero.',
      explanationArm: 'Իվոն պայմանական եղանակով արտահայտում է Միլագրոսի հետ մնալու իր անկեղծ ցանկությունը։',
    },
  ],
  24: [
    {
      id: 'er24-1',
      promptEs: 'Escucha a Milagros hablando con Bernardo: ¿Qué le molesta de la actitud de Ivo?',
      promptArm: 'Լսիր Միլագրոսի խոսքը Բերնարդոյի հետ․ ի՞նչն է նրան անհանգստացնում Իվոյի պահվածքում։',
      quoteEs: 'Ivo siempre dice una cosa y hace otra, Bernardo. Un día me busca y al otro hace como si no existiera.',
      quoteArm: 'Իվոն միշտ մի բան է ասում, մեկ այլ բան անում, Բերնարդո՛։ Մի օր ինձ է փնտրում, իսկ հաջորդ օրը ձևացնում է, թե գոյություն չունեմ։',
      audioTime: 59,
      audioEnd: 69,
      options: [
        { es: 'Sus contradicciones entre lo que dice y lo que hace', arm: 'Նրա խոսքերի և գործերի հակասությունը' },
        { es: 'Que llega tarde al desayuno', arm: 'Որ ուշանում է նախաճաշից' },
        { es: 'Que discute demasiado con Rocky', arm: 'Որ շատ է վիճում Ռոքիի հետ' },
        { es: 'Que viaja todos los fines de semana', arm: 'Որ ամեն շաբաթ-կիրակի ճամփորդում է' },
      ],
      correctIndex: 0,
      explanationEs: 'Milagros se duele de la inconstancia de Ivo: un día la busca y al siguiente la ignora.',
      explanationArm: 'Միլագրոսը վիրավորված է Իվոյի անկայուն պահվածքից։',
    },
    {
      id: 'er24-2',
      promptEs: 'Escucha a Lina en la cocina: ¿Qué rumor escuchó en el salón?',
      promptArm: 'Լսիր Լինային խոհանոցում․ ի՞նչ լուր է նա լսել հյուրասենյակում։',
      quoteEs: '¿Sabés qué escuché recién en el salón? Que Andrea quiere manejar toda la mansión.',
      quoteArm: 'Գիտե՞ս ինչ լսեցի հենց նոր հյուրասենյակում։ Որ Անդրեան ուզում է ղեկավարել ամբողջ առանձնատունը։',
      audioTime: 840,
      audioEnd: 850,
      options: [
        { es: 'Que Andrea pretende controlar toda la mansión', arm: 'Որ Անդրեան ուզում է ղեկավարել ամբողջ առանձնատունը' },
        { es: 'Que Bernardo se va de vacaciones', arm: 'Որ Բերնարդոն գնում է արձակուրդ' },
        { es: 'Que Victoria ganó un premio de tenis', arm: 'Որ Վիկտորիան թենիսի մրցանակ է շահել' },
        { es: 'Que la cocina va a cerrar el domingo', arm: 'Որ խոհանոցը կիրակի փակ է լինելու' },
      ],
      correctIndex: 0,
      explanationEs: 'Lina le cuenta a Milagros que Andrea busca apoderarse del control de la casa.',
      explanationArm: 'Լինան Միլագրոսին հայտնում է տունը վերահսկելու Անդրեայի ծրագրերի մասին։',
    },
    {
      id: 'er24-3',
      promptEs: 'Escucha a Rocky en el patio: ¿Cómo se siente cuando Victoria le habla de cerca?',
      promptArm: 'Լսիր Ռոքիին բակում․ ինչպե՞ս է նա զգում, երբ Վիկտորիան մոտիկից է խոսում։',
      quoteEs: 'Perdone, señorita Vicky, pero usted me pone nervioso cuando me habla tan de cerca.',
      quoteArm: 'Ներեցե՛ք, օրիորդ Վիքի, բայց Դուք ինձ հուզում եք, երբ այսքան մոտիկից եք խոսում ինձ հետ։',
      audioTime: 1762,
      audioEnd: 1773,
      options: [
        { es: 'Se pone nervioso', arm: 'Հուզվում և նյարդայնանում է' },
        { es: 'Se queda dormido', arm: 'Քնում է' },
        { es: 'Se enoja y se va', arm: 'Բարկանում է և հեռանում' },
        { es: 'No escucha lo que dice', arm: 'Չի լսում նրա խոսքերը' },
      ],
      correctIndex: 0,
      explanationEs: 'Rocky confiesa con timidez que la cercanía de Victoria lo pone nervioso.',
      explanationArm: 'Ռոքին ամաչկոտությամբ խոստովանում է, որ Վիկտորիայի մոտիկությունը հուզում է իրեն։',
    },
    {
      id: 'er24-4',
      promptEs: 'Escucha a Ivo en el invernadero: ¿A quién veía cuando cerraba los ojos?',
      promptArm: 'Լսիր Իվոյին ջերմոցում․ ո՞ւմ էր նա տեսնում, երբ փակում էր աչքերը։',
      quoteEs: 'No pude ir, Cholito. Cuando cerraba los ojos, la única persona que veía eras vos.',
      quoteArm: 'Չկարողացա գնալ, Չոլիտո՛։ Երբ փակում էի աչքերս, միակ մարդը, ում տեսնում էի, դու էիր։',
      audioTime: 2063,
      audioEnd: 2074,
      options: [
        { es: 'A Milagros (la Cholito)', arm: 'Միլագրոսին (Չոլիտոյին)' },
        { es: 'A su padre Federico', arm: 'Իր հորը՝ Ֆեդերիկոյին' },
        { es: 'A Andrea en la oficina', arm: 'Անդրեային գրասենյակում' },
        { es: 'A su hermana Victoria', arm: 'Իր քրոջը՝ Վիկտորիային' },
      ],
      correctIndex: 0,
      explanationEs: 'Ivo admite que no fue a cenar porque solo podía pensar en Milagros.',
      explanationArm: 'Իվոն խոստովանում է, որ չի գնացել ընթրիքի, քանի որ միայն Միլագրոսի մասին էր մտածում։',
    },
  ],
};

export interface WordOrderItem {
  id: string;
  sentence: string;
  arm: string;
  speaker: string;
  hintEs: string;
  hintArm: string;
}

export const ORDENA_PALABRAS_DATA: Record<EpisodeId, WordOrderItem[]> = {
  23: [
    {
      id: 'op23-1',
      sentence: 'No digas pavadas Lina',
      arm: 'Հիմարություններ մի՛ ասա, Լինա՛։',
      speaker: 'Milagros',
      hintEs: 'Imperativo negativo + sustantivo argentino',
      hintArm: 'Ժխտական հրամայական + արգենտինական գոյական',
    },
    {
      id: 'op23-2',
      sentence: 'Decime la verdad ahora mismo',
      arm: 'Ասա՛ ինձ ճշմարտությունը հենց հիմա։',
      speaker: 'Ivo',
      hintEs: 'Imperativo voseante al inicio',
      hintArm: 'Սկսվում է «vos» հրամայականով',
    },
    {
      id: 'op23-3',
      sentence: 'Milagros vení sentate acá conmigo',
      arm: 'Միլագրո՛ս, արի՛, նստի՛ր այստեղ՝ ինձ մոտ։',
      speaker: 'Doña Angélica',
      hintEs: 'Vocativo + dos imperativos argentinos',
      hintArm: 'Կոչական + երկու արգենտինական հրամայական',
    },
    {
      id: 'op23-4',
      sentence: 'Las palabras se las lleva el viento',
      arm: 'Խոսքերը քամին տանում է։',
      speaker: 'Milagros',
      hintEs: 'Refrán famoso en español con pronombres',
      hintArm: 'Հայտնի իսպանական ասացվածք դերանուններով',
    },
    {
      id: 'op23-5',
      sentence: 'Mañana mismo voy a aclarar todo',
      arm: 'Հենց վաղը ամեն ինչ կպարզաբանեմ։',
      speaker: 'Ivo',
      hintEs: 'Perífrasis «ir a + infinitivo»',
      hintArm: '«ir a + անորոշ դերբայ» կառույց',
    },
  ],
  24: [
    {
      id: 'op24-1',
      sentence: 'Jamás te voy a traicionar',
      arm: 'Երբեք չեմ դավաճանի քեզ։',
      speaker: 'Milagros',
      hintEs: 'Adverbio negativo al principio',
      hintArm: 'Ժխտական մակբայը նախադասության սկզբում',
    },
    {
      id: 'op24-2',
      sentence: 'No me cargues por favor',
      arm: 'Խնդրում եմ, մի՛ ձեռք առ ինձ։',
      speaker: 'Milagros',
      hintEs: 'Modismo argentino «no me cargues»',
      hintArm: 'Արգենտինական «no me cargues» դարձվածքը',
    },
    {
      id: 'op24-3',
      sentence: 'Yo no me banco más mentiras',
      arm: 'Ես այլևս չեմ հանդուրժում ստերը։',
      speaker: 'Milagros',
      hintEs: 'Verbo pronominal argentino «bancarse»',
      hintArm: 'Արգենտինական «bancarse» բայը',
    },
    {
      id: 'op24-4',
      sentence: 'La única persona que veía eras vos',
      arm: 'Միակ մարդը, ում տեսնում էի, դու էիր։',
      speaker: 'Ivo',
      hintEs: 'Pretérito imperfecto + voseo',
      hintArm: 'Անցյալ անկատար + վոսեո',
    },
    {
      id: 'op24-5',
      sentence: 'El amor verdadero no se esconde',
      arm: 'Իսկական սերը չի թաքնվում։',
      speaker: 'Milagros',
      hintEs: 'Sujeto + verbo reflexivo negativo',
      hintArm: 'Ենթակա + ժխտական անդրադարձ բայ',
    },
  ],
};

export interface MemoryPair {
  id: string;
  es: string;
  arm: string;
}

export const MEMORY_DATA: Record<EpisodeId, MemoryPair[]> = {
  23: [
    { id: 'm23-1', es: 'Pavadas', arm: 'Հիմարություններ' },
    { id: 'm23-2', es: 'Dar bronca', arm: 'Բարկացնել' },
    { id: 'm23-3', es: 'Esquivar', arm: 'Խուսափել' },
    { id: 'm23-4', es: 'Mucama', arm: 'Սպասուհի' },
    { id: 'm23-5', es: 'Decime', arm: 'Ասա՛ ինձ' },
    { id: 'm23-6', es: 'Agrandado', arm: 'Գոռոզ' },
    { id: 'm23-7', es: 'Despedir', arm: 'Հեռացնել աշխատանքից' },
    { id: 'm23-8', es: 'Tomar el pelo', arm: 'Ձեռք առնել' },
  ],
  24: [
    { id: 'm24-1', es: 'Lealtad', arm: 'Հավատարմություն' },
    { id: 'm24-2', es: 'Traicionar', arm: 'Դավաճանել' },
    { id: 'm24-3', es: 'Bancarse', arm: 'Հանդուրժել' },
    { id: 'm24-4', es: 'No me cargues', arm: 'Մի՛ ձեռք առ ինձ' },
    { id: 'm24-5', es: 'Compromiso', arm: 'Նշանադրություն' },
    { id: 'm24-6', es: 'Apariencias', arm: 'Կեղծ արտաքին' },
    { id: 'm24-7', es: 'Atreverse', arm: 'Համարձակվել' },
    { id: 'm24-8', es: 'Prometida', arm: 'Հարսնացու' },
  ],
};

export interface PasapalabraItem {
  letter: string;
  startsWith: boolean; // true = Empieza por, false = Contiene la
  clueEs: string;
  clueArm: string;
  answer: string;
}

export const PASAPALABRA_DATA: Record<EpisodeId, PasapalabraItem[]> = {
  23: [
    { letter: 'A', startsWith: true, clueEs: 'Adverbio argentino equivalente a «aquí».', clueArm: 'Արգենտինական մակբայ, որը նշանակում է «այստեղ»։', answer: 'acá' },
    { letter: 'B', startsWith: true, clueEs: 'Enojo o rabia muy común en Argentina («dar ...»).', clueArm: 'Բարկություն կամ զայրույթ («dar ...»)։', answer: 'bronca' },
    { letter: 'C', startsWith: true, clueEs: 'Apodo cariñoso con el que Ivo llama a Milagros.', clueArm: 'Միլագրոսի հայտնի մականունը։', answer: 'cholito' },
    { letter: 'D', startsWith: true, clueEs: 'Imperativo argentino de «decir + me».', clueArm: '«Ասա՛ ինձ» արգենտիներենով։', answer: 'decime' },
    { letter: 'E', startsWith: true, clueEs: 'Verbo que significa evitar a alguien cuando pasa cerca.', clueArm: 'Բայ, որը նշանակում է խուսափել մեկից։', answer: 'esquivar' },
    { letter: 'F', startsWith: true, clueEs: 'Padre autoritario de Ivo y Victoria.', clueArm: 'Իվոյի և Վիկտորիայի խիստ հայրը։', answer: 'federico' },
    { letter: 'G', startsWith: true, clueEs: 'Prenda roja que Milagros suele llevar dada vuelta.', clueArm: 'Կարմիր գլխարկը, որը Միլագրոսը շրջած է կրում։', answer: 'gorra' },
    { letter: 'H', startsWith: true, clueEs: 'Acciones reales que Milagros exige a Ivo en vez de palabras.', clueArm: 'Իրական գործեր, որոնք Միլագրոսը պահանջում է Իվոյից։', answer: 'hechos' },
    { letter: 'I', startsWith: true, clueEs: 'Joven heredero de los Di Carlo enamorado de Milagros.', clueArm: 'Դի Կարլոների երիտասարդ ժառանգորդը։', answer: 'ivo' },
    { letter: 'J', startsWith: true, clueEs: 'Lugar de la mansión donde Milagros e Ivo hablan al atardecer.', clueArm: 'Առանձնատան վայրը, որտեղ նրանք զրուցում են մայրամուտին։', answer: 'jardín' },
    { letter: 'K', startsWith: false, clueEs: 'Apodo del chofer que admira a la señorita Victoria (contiene K).', clueArm: 'Վիկտորիային սիրահարված վարորդի անունը (պարունակում է K)։', answer: 'rocky' },
    { letter: 'L', startsWith: true, clueEs: 'Mejor amiga de Milagros en la cocina de la mansión.', clueArm: 'Միլագրոսի լավագույն ընկերուհին խոհանոցում։', answer: 'lina' },
    { letter: 'M', startsWith: true, clueEs: 'Empleada doméstica de una mansión en Argentina.', clueArm: 'Սպասուհի արգենտինական իսպաներենով։', answer: 'mucama' },
    { letter: 'N', startsWith: true, clueEs: 'Reglas de la casa que según Andrea Milagros no respeta.', clueArm: 'Տան կանոններ, որոնք Անդրեայի խոսքով Միլագրոսը չի հարգում։', answer: 'normas' },
    { letter: 'Ñ', startsWith: false, clueEs: 'Lo que Milagros dice no perder por Ivo («no pierdo el ...», contiene Ñ).', clueArm: 'Այն, ինչ Միլագրոսը չի կորցնում Իվոյի պատճառով (քուն, պարունակում է Ñ)։', answer: 'sueño' },
    { letter: 'O', startsWith: true, clueEs: 'Sentimiento que protege Milagros frente a las provocaciones de Ivo.', clueArm: 'Զգացում, որով Միլագրոսը պաշտպանվում է Իվոյից (հպարտություն)։', answer: 'orgullo' },
    { letter: 'P', startsWith: true, clueEs: 'Tonterías o disparates en español argentino.', clueArm: 'Հիմարություններ արգենտիներենով։', answer: 'pavadas' },
    { letter: 'Q', startsWith: true, clueEs: 'Forma voseante de «quieres».', clueArm: '«Դու ուզում ես» արգենտինական ձևով։', answer: 'querés' },
    { letter: 'R', startsWith: true, clueEs: 'Color de cabello con el que Milagros llama a Ivo.', clueArm: 'Շիկահեր (ինչպես Միլագրոսն է անվանում Իվոյին)։', answer: 'rubio' },
    { letter: 'S', startsWith: true, clueEs: 'Forma argentina del verbo «ser» para «vos».', clueArm: '«Դու ես» արգենտիներենով։', answer: 'sos' },
    { letter: 'T', startsWith: true, clueEs: 'Forma voseante de «tienes».', clueArm: '«Դու ունես» արգենտիներենով։', answer: 'tenés' },
    { letter: 'U', startsWith: true, clueEs: 'Adjetivo que describe a alguien sin igual o exclusivo.', clueArm: 'Միակ, անկրկնելի։', answer: 'único' },
    { letter: 'V', startsWith: true, clueEs: 'Pronombre personal argentino que reemplaza a «tú».', clueArm: 'Արգենտինական դերանուն՝ «tú»-ի փոխարեն։', answer: 'vos' },
    { letter: 'W', startsWith: false, clueEs: 'Bebida escocesa que Federico suele servir en su despacho (empieza o contiene W).', clueArm: 'Խմիչք, որը Ֆեդերիկոն երբեմն խմում է աշխատասենյակում։', answer: 'whisky' },
    { letter: 'X', startsWith: false, clueEs: 'Verbo que significa aclarar o dar razones de algo (contiene X).', clueArm: 'Բացատրել (պարունակում է X)։', answer: 'explicar' },
    { letter: 'Y', startsWith: false, clueEs: 'Día anterior a hoy en el que Federico pidió los informes (contiene Y).', clueArm: 'Երեկ (պարունակում է Y)։', answer: 'ayer' },
    { letter: 'Z', startsWith: false, clueEs: 'Órgano simbólico de los sentimientos y del amor (contiene Z).', clueArm: 'Սիրտ (պարունակում է Z)։', answer: 'corazón' },
  ],
  24: [
    { letter: 'A', startsWith: true, clueEs: 'Lo que según Milagros no debe esconder al amor verdadero.', clueArm: 'Կեղծ արտաքին, որի հետևում իսկական սերը չի թաքնվում։', answer: 'apariencias' },
    { letter: 'B', startsWith: true, clueEs: 'Verbo argentino que significa soportar o aguantar.', clueArm: 'Հանդուրժել արգենտինական իսպաներենով։', answer: 'bancar' },
    { letter: 'C', startsWith: true, clueEs: 'Acuerdo de matrimonio sobre el que Ivo tiene dudas.', clueArm: 'Նշանադրություն, որի շուրջ Իվոն կասկածներ ունի։', answer: 'compromiso' },
    { letter: 'D', startsWith: true, clueEs: 'Oficina privada de Federico donde alguien movió carpetas.', clueArm: 'Ֆեդերիկոյի անձնական աշխատասենյակը։', answer: 'despacho' },
    { letter: 'E', startsWith: true, clueEs: 'Verbo que indica cometer un error («me estoy ...»).', clueArm: 'Սխալվել։', answer: 'equivocar' },
    { letter: 'F', startsWith: true, clueEs: 'Tiempo por venir que Andrea dice planear junto a Federico.', clueArm: 'Ապագա։', answer: 'futuro' },
    { letter: 'G', startsWith: true, clueEs: 'Sentimiento profundo o palabra que acompaña a la nobleza (sinónimo de agradecimiento).', clueArm: 'Շնորհակալություն։', answer: 'gratitud' },
    { letter: 'H', startsWith: true, clueEs: 'Verbo auxiliar del pretérito perfecto y pluscuamperfecto.', clueArm: 'Օժանդակ բայ բարդ անցյալ ժամանակներում։', answer: 'haber' },
    { letter: 'I', startsWith: true, clueEs: 'Lugar acristalado del jardín donde conversan Mili e Ivo.', clueArm: 'Ջերմոց, որտեղ զրուցում են Միլին ու Իվոն։', answer: 'invernadero' },
    { letter: 'J', startsWith: true, clueEs: 'Adverbio de negación absoluta: «... te voy a traicionar».', clueArm: 'Երբեք («... չեմ դավաճանի»)։', answer: 'jamás' },
    { letter: 'K', startsWith: false, clueEs: 'Apodo cariñoso de Victoria Di Carlo (contiene K).', clueArm: 'Վիկտորիա Դի Կարլոյի կարճ անունը (պարունակում է K)։', answer: 'vicky' },
    { letter: 'L', startsWith: true, clueEs: 'Valor supremo que Milagros defiende al inicio del Capítulo 24.', clueArm: 'Հավատարմություն։', answer: 'lealtad' },
    { letter: 'M', startsWith: true, clueEs: 'Engaños que Milagros dice no querer bancarse más.', clueArm: 'Ստեր, որոնք Միլագրոսն այլևս չի հանդուրժում։', answer: 'mentiras' },
    { letter: 'N', startsWith: true, clueEs: 'Estado de inquietud que siente Rocky cerca de Victoria.', clueArm: 'Հուզված / նյարդային վիճակ։', answer: 'nervioso' },
    { letter: 'Ñ', startsWith: false, clueEs: 'Tratamiento de respeto para Angélica («... Angélica», contiene Ñ).', clueArm: 'Հարգալից դիմելաձև Անխելիկային (պարունակում է Ñ)։', answer: 'doña' },
    { letter: 'O', startsWith: true, clueEs: 'Acción que Ivo no logra hacer respecto a Milagros.', clueArm: 'Մոռանալ (այն, ինչ Իվոն չի կարողանում անել)։', answer: 'olvidar' },
    { letter: 'P', startsWith: true, clueEs: 'Forma voseante de «puedes».', clueArm: '«Դու կարող ես» արգենտիներենով։', answer: 'podés' },
    { letter: 'Q', startsWith: true, clueEs: 'Verbo que significa permanecer en un lugar.', clueArm: 'Մնալ։', answer: 'quedar' },
    { letter: 'R', startsWith: true, clueEs: 'Valor que según Doña Angélica no se puede comprar.', clueArm: 'Հարգանք, որը փողով չի գնվում։', answer: 'respeto' },
    { letter: 'S', startsWith: true, clueEs: 'Lo que Federico intenta ocultar en sus carpetas privadas.', clueArm: 'Գաղտնիք։', answer: 'secreto' },
    { letter: 'T', startsWith: true, clueEs: 'Romper la confianza de alguien que te quiere.', clueArm: 'Դավաճանել։', answer: 'traicionar' },
    { letter: 'U', startsWith: true, clueEs: 'Pronombre formal con el que Rocky trata a Victoria.', clueArm: '«Դուք» (հարգալից դիմելաձև)։', answer: 'usted' },
    { letter: 'V', startsWith: true, clueEs: 'Lo contrario de la mentira que Milagros exige a Ivo.', clueArm: 'Ճշմարտություն։', answer: 'verdad' },
    { letter: 'W', startsWith: false, clueEs: 'Plataforma o red donde estudiamos hoy este capítulo (empieza por W).', clueArm: 'Վեբ (սկսվում է W-ով)։', answer: 'web' },
    { letter: 'X', startsWith: false, clueEs: 'Verbo que usa Milagros: «hace como si no ...» (contiene X).', clueArm: 'Գոյություն ունենալ (պարունակում է X)։', answer: 'existir' },
    { letter: 'Y', startsWith: true, clueEs: 'Pronombre de primera persona singular.', clueArm: '«Ես» դերանունը։', answer: 'yo' },
    { letter: 'Z', startsWith: true, clueEs: 'Calzado nuevo que Victoria teme que Morgan arruine.', clueArm: 'Կոշիկներ, որոնց համար անհանգստանում է Վիկտորիան։', answer: 'zapatos' },
  ],
};

export const QUE_PASO_DESPUES_DATA: Record<EpisodeId, QuizQuestion[]> = {
  23: [
    {
      id: 'qpd23-1',
      promptEs: 'Ivo detiene a Milagros en la escalera y le pregunta si le dio bronca verlo con Andrea. ¿Qué pasó después?',
      promptArm: 'Իվոն կանգնեցնում է Միլագրոսին աստիճանների վրա և հարցնում Անդրեայի մասին։ Ի՞նչ եղավ հետո։',
      options: [
        { es: 'Milagros se enfada por su arrogancia y le dice que la deje trabajar.', arm: 'Միլագրոսը բարկանում է նրա գոռոզությունից և պահանջում թողնել, որ աշխատի։' },
        { es: 'Milagros le pide disculpas y lo invita a cenar.', arm: 'Միլագրոսը ներողություն է խնդրում և հրավիրում ընթրիքի։' },
        { es: 'Ivo llama a Federico para despedirla.', arm: 'Իվոն կանչում է Ֆեդերիկոյին՝ նրան հեռացնելու։' },
        { es: 'Andrea aparece y felicita a Milagros.', arm: 'Անդրեան հայտնվում է և շնորհավորում Միլագրոսին։' },
      ],
      correctIndex: 0,
      explanationEs: 'Milagros responde con carácter: «¡Hacé tu vida y dejame trabajar!».',
      explanationArm: 'Միլագրոսը բնավորություն է ցույց տալիս և ասում․ «Ապրի՛ր քո կյանքով և թո՛ղ աշխատեմ»։',
    },
    {
      id: 'qpd23-2',
      promptEs: 'Doña Angélica nota que Milagros está triste pensando en su madre. ¿Qué pasó después?',
      promptArm: 'Դոնյա Անխելիկան նկատում է, որ Միլագրոսը տխուր է մոր մասին մտածելիս։ Ի՞նչ եղավ հետո։',
      options: [
        { es: 'Angélica le da esperanza y le asegura que algún día encontrará las respuestas.', arm: 'Անխելիկան հույս է տալիս և վստահեցնում, որ մի օր կգտնի բոլոր պատասխանները։' },
        { es: 'Angélica le prohíbe volver a hablar del pasado.', arm: 'Անխելիկան արգելում է կրկին խոսել անցյալից։' },
        { es: 'Milagros abandona la mansión para siempre.', arm: 'Միլագրոսը ընդմիշտ հեռանում է առանձնատնից։' },
        { es: 'Federico entra y le entrega una carta de su madre.', arm: 'Ֆեդերիկոն մտնում է և տալիս մոր նամակը։' },
      ],
      correctIndex: 0,
      explanationEs: 'Doña Angélica siempre consuela a Milagros con palabras sabias y afectuosas.',
      explanationArm: 'Դոնյա Անխելիկան միշտ ջերմ ու իմաստուն խոսքերով մխիթարում է Միլագրոսին։',
    },
    {
      id: 'qpd23-3',
      promptEs: 'Andrea acusa a Milagros frente a Federico en el despacho. ¿Qué pasó después?',
      promptArm: 'Անդրեան մեղադրում է Միլագրոսին Ֆեդերիկոյի աշխատասենյակում։ Ի՞նչ եղավ հետո։',
      options: [
        { es: 'Bernardo escucha la intriga y advierte a Milagros en el pasillo.', arm: 'Բերնարդոն լսում է խարդավանքը և միջանցքում զգուշացնում Միլագրոսին։' },
        { es: 'Federico despide inmediatamente a Andrea.', arm: 'Ֆեդերիկոն անմիջապես աշխատանքից հեռացնում է Անդրեային։' },
        { es: 'Victoria asume la culpa por Milagros.', arm: 'Վիկտորիան իր վրա է վերցնում մեղքը։' },
        { es: 'Rocky esconde a Milagros en el garaje.', arm: 'Ռոքին թաքցնում է Միլագրոսին ավտոտնակում։' },
      ],
      correctIndex: 0,
      explanationEs: 'El leal mayordomo Bernardo avisa a Milagros para que se cuide de Andrea.',
      explanationArm: 'Հավատարիմ սպասապետ Բերնարդոն զգուշացնում է Միլագրոսին Անդրեայի մասին։',
    },
    {
      id: 'qpd23-4',
      promptEs: 'Al atardecer, Ivo confiesa que se quedaría toda la noche hablando con Mili. ¿Qué pasó después?',
      promptArm: 'Մայրամուտին Իվոն խոստովանում է, որ ամբողջ գիշեր կմնար Միլիի հետ։ Ի՞նչ եղավ հետո։',
      options: [
        { es: 'Milagros le pide hechos y no solo palabras, e Ivo promete aclarar todo mañana.', arm: 'Միլագրոսը գործեր է պահանջում, և Իվոն խոստանում է վաղը ամեն ինչ պարզաբանել։' },
        { es: 'Milagros se ríe y se va a dormir sin responderle.', arm: 'Միլագրոսը ծիծաղում է և առանց պատասխանելու գնում քնելու։' },
        { es: 'Lina interrumpe con un telegrama de España.', arm: 'Լինան ընդհատում է Իսպանիայից հեռագրով։' },
        { es: 'Ivo decide mudarse esa misma noche.', arm: 'Իվոն որոշում է նույն գիշերը տեղափոխվել։' },
      ],
      correctIndex: 0,
      explanationEs: 'Milagros marca límites claros y obliga a Ivo a comprometerse con acciones reales.',
      explanationArm: 'Միլագրոսը հստակ սահմաններ է դնում՝ Իվոյից իրական գործողություններ պահանջելով։',
    },
  ],
  24: [
    {
      id: 'qpd24-1',
      promptEs: 'Lina le cuenta a Milagros el rumor de que Andrea quiere manejar la mansión. ¿Qué pasó después?',
      promptArm: 'Լինան Միլագրոսին պատմում է, որ Անդրեան ուզում է ղեկավարել առանձնատունը։ Ի՞նչ եղավ հետո։',
      options: [
        { es: 'Milagros exclama «¡No me cargues!» y se niega a obedecerla sin chistar.', arm: 'Միլագրոսը բացականչում է «Մի՛ ձեռք առ ինձ» և հրաժարվում անվերապահորեն ենթարկվել։' },
        { es: 'Milagros decide renunciar y volver al convento.', arm: 'Միլագրոսը որոշում է ազատվել աշխատանքից և վերադառնալ վանք։' },
        { es: 'Lina le pide trabajo a Andrea en la oficina.', arm: 'Լինան Անդրեայից աշխատանք է խնդրում գրասենյակում։' },
        { es: 'Bernardo le entrega las llaves a Andrea.', arm: 'Բերնարդոն բանալիները հանձնում է Անդրեային։' },
      ],
      correctIndex: 0,
      explanationEs: 'Milagros mantiene su espíritu rebelde y jamás se somete a las intrigas de Andrea.',
      explanationArm: 'Միլագրոսը պահպանում է իր ապստամբ ոգին և չի ենթարկվում Անդրեային։',
    },
    {
      id: 'qpd24-2',
      promptEs: 'Andrea le insinúa a Doña Angélica que planea un futuro con Federico. ¿Qué pasó después?',
      promptArm: 'Անդրեան դոնյա Անխելիկային ակնարկում է Ֆեդերիկոյի հետ ապագայի մասին։ Ի՞նչ եղավ հետո։',
      options: [
        { es: 'Doña Angélica la frena con serenidad diciendo que ninguna ambición compra el respeto.', arm: 'Դոնյա Անխելիկան հանգիստ կանգնեցնում է նրան՝ ասելով, որ հավակնությամբ հարգանք չի գնվում։' },
        { es: 'Doña Angélica organiza una fiesta de compromiso.', arm: 'Դոնյա Անխելիկան նշանադրության խնջույք է կազմակերպում։' },
        { es: 'Federico entra y le regala un anillo.', arm: 'Ֆեդերիկոն մտնում է և մատանի է նվիրում։' },
        { es: 'Andrea se arrepiente y se disculpa con todos.', arm: 'Անդրեան զղջում է և ներողություն խնդրում բոլորից։' },
      ],
      correctIndex: 0,
      explanationEs: 'La matriarca conoce bien las intenciones de Andrea y no se deja intimidar.',
      explanationArm: 'Տատիկը լավ գիտի Անդրեայի մտադրությունները և չի վախենում նրանից։',
    },
    {
      id: 'qpd24-3',
      promptEs: 'Milagros encuentra a Ivo solo en el invernadero cuando creía que había ido a cenar. ¿Qué pasó después?',
      promptArm: 'Միլագրոսը գտնում է Իվոյին մենակ ջերմոցում, երբ կարծում էր, թե նա ընթրիքի է գնացել։ Ի՞նչ եղավ հետո։',
      options: [
        { es: 'Ivo confiesa que no pudo ir porque solo veía a Milagros al cerrar los ojos.', arm: 'Իվոն խոստովանում է, որ չի կարողացել գնալ, քանի որ աչքերը փակելիս միայն Միլագրոսին էր տեսնում։' },
        { es: 'Ivo le pide que le prepare un café y se marcha.', arm: 'Իվոն խնդրում է սուրճ պատրաստել և հեռանում է։' },
        { es: 'Federico los descubre y cierra el invernadero.', arm: 'Ֆեդերիկոն տեսնում է նրանց և փակում ջերմոցը։' },
        { es: 'Ivo le anuncia la fecha exacta de su boda.', arm: 'Իվոն հայտնում է իր հարսանիքի հստակ օրը։' },
      ],
      correctIndex: 0,
      explanationEs: 'El invernadero se convierte en el escenario de una de las confesiones más sinceras del capítulo.',
      explanationArm: 'Ջերմոցը դառնում է սերիայի ամենաանկեղծ խոստովանության վայրը։',
    },
    {
      id: 'qpd24-4',
      promptEs: 'Ivo jura que nunca sintió por nadie lo que siente cerca de Milagros. ¿Qué pasó después?',
      promptArm: 'Իվոն երդվում է, որ երբեք նման բան չի զգացել։ Ի՞նչ եղավ հետո։',
      options: [
        { es: 'Milagros le pide que lo demuestre con valentía y sin esconderse tras las apariencias.', arm: 'Միլագրոսը պահանջում է ապացուցել դա քաջությամբ՝ առանց կեղծ արտաքինի հետևում թաքնվելու։' },
        { es: 'Milagros huye corriendo hacia la cocina.', arm: 'Միլագրոսը վազելով փախչում է խոհանոց։' },
        { es: 'Victoria interrumpe tocando el piano.', arm: 'Վիկտորիան ընդհատում է դաշնամուր նվագելով։' },
        { es: 'Bernardo anuncia que la cena está lista.', arm: 'Բերնարդոն հայտարարում է, որ ընթրիքը պատրաստ է։' },
      ],
      correctIndex: 0,
      explanationEs: 'Milagros cierra el diálogo con firmeza: «Entonces demostralo, rubio».',
      explanationArm: 'Միլագրոսը վճռականորեն ավարտում է զրույցը․ «Ուրեմն ապացուցի՛ր դա, շիկահե՛ր»։',
    },
  ],
};

export interface DetectiveCase {
  id: string;
  titleEs: string;
  titleArm: string;
  clues: Array<{ es: string; arm: string }>;
  questionEs: string;
  questionArm: string;
  options: ChoiceItem[];
  correctIndex: number;
  solutionEs: string;
  solutionArm: string;
}

export const DETECTIVE_DATA: Record<EpisodeId, DetectiveCase[]> = {
  23: [
    {
      id: 'det23-1',
      titleEs: 'Caso 1 · La fuga misteriosa del vestidor',
      titleArm: 'Գործ 1 · Խորհրդավոր փախուստը հանդերձարանից',
      clues: [
        { es: 'Pista 1: Un vestido elegante desapareció del armario antes del mediodía.', arm: 'Հուշում 1․ Մինչ կեսօրը պահարանից անհետացել է մի շքեղ զգեստ։' },
        { es: 'Pista 2: Lina fue vista susurrando con alguien sobre un auto estacionado en la esquina.', arm: 'Հուշում 2․ Լինային տեսել են շշնջալիս անկյունում կայանած մեքենայի մասին։' },
        { es: 'Pista 3: El chofer dijo que se banca cualquier reto con tal de acompañar a la pasajera.', arm: 'Հուշում 3․ Վարորդն ասաց, որ ցանկացած նկատողություն կհանդուրժի ուղևորուհուն ուղեկցելու համար։' },
      ],
      questionEs: '¿Quién planeaba salir a escondidas de Federico?',
      questionArm: 'Ո՞վ էր պատրաստվում գաղտնի դուրս գալ Ֆեդերիկոյից թաքուն։',
      options: [
        { es: 'Victoria Di Carlo con la ayuda de Lina y Rocky', arm: 'Վիկտորիա Դի Կարլոն՝ Լինայի և Ռոքիի օգնությամբ' },
        { es: 'Andrea Ramos con los informes de la empresa', arm: 'Անդրեա Ռամոսը՝ ընկերության հաշվետվություններով' },
        { es: 'Doña Angélica hacia el convento', arm: 'Դոնյա Անխելիկան՝ դեպի վանք' },
        { es: 'Bernardo hacia el mercado central', arm: 'Բերնարդոն՝ դեպի շուկա' },
      ],
      correctIndex: 0,
      solutionEs: '¡Exacto! Victoria pidió ayuda a Lina con el vestido mientras Rocky esperaba con el auto en la esquina.',
      solutionArm: 'Ճիշտ է․ Վիկտորիան Լինայից օգնություն խնդրեց զգեստի հարցում, մինչ Ռոքին սպասում էր անկյունում։',
    },
    {
      id: 'det23-2',
      titleEs: 'Caso 2 · La trampa en el despacho',
      titleArm: 'Գործ 2 · Թակարդը աշխատասենյակում',
      clues: [
        { es: 'Pista 1: Alguien aseguró ante Federico que una empleada no respeta las normas.', arm: 'Հուշում 1․ Ինչ-որ մեկը Ֆեդերիկոյին վստահեցրեց, որ սպասուհին չի հարգում կանոնները։' },
        { es: 'Pista 2: Federico amenazó con despedir a la empleada aunque su madre se oponga.', arm: 'Հուշում 2․ Ֆեդերիկոն սպառնաց հեռացնել նրան, նույնիսկ եթե մայրը դեմ լինի։' },
        { es: 'Pista 3: Bernardo interceptó a Milagros en el pasillo para prevenirla.', arm: 'Հուշում 3․ Բերնարդոն միջանցքում զգուշացրեց Միլագրոսին։' },
      ],
      questionEs: '¿Quién conspiró contra Milagros frente a Federico?',
      questionArm: 'Ո՞վ էր դավադրություն հյուսում Միլագրոսի դեմ Ֆեդերիկոյի մոտ։',
      options: [
        { es: 'Andrea Ramos', arm: 'Անդրեա Ռամոսը' },
        { es: 'Lina «Butterfly»', arm: 'Լինա «Բաթերֆլայը»' },
        { es: 'Doña Angélica', arm: 'Դոնյա Անխելիկան' },
        { es: 'Rocky «Morgan»', arm: 'Ռոքի «Մորգանը»' },
      ],
      correctIndex: 0,
      solutionEs: 'Andrea busca constantemente desacreditar a Milagros para apartarla de Ivo y de la casa.',
      solutionArm: 'Անդրեան անընդհատ փորձում է վարկաբեկել Միլագրոսին՝ նրան Իվոյից և տնից հեռացնելու համար։',
    },
    {
      id: 'det23-3',
      titleEs: 'Caso 3 · El motivo de la mirada triste',
      titleArm: 'Գործ 3 · Տխուր հայացքի պատճառը',
      clues: [
        { es: 'Pista 1: Ocurrió en la habitación de la matriarca de la familia.', arm: 'Հուշում 1․ Տեղի ունեցավ ընտանիքի տատիկի սենյակում։' },
        { es: 'Pista 2: Milagros mencionó un sueño que tenía desde que era chica.', arm: 'Հուշում 2․ Միլագրոսը հիշատակեց մի երազանք, որն ուներ մանկուց։' },
        { es: 'Pista 3: Doña Angélica prometió que encontrará respuestas que había buscado por años.', arm: 'Հուշում 3․ Դոնյա Անխելիկան ասաց, որ նա կգտնի տարիներով փնտրած պատասխանները։' },
      ],
      questionEs: '¿Qué recuerdo entristeció a Milagros ese día?',
      questionArm: 'Ո՞ր հիշողությունն էր տխրեցրել Միլագրոսին այդ օրը։',
      options: [
        { es: 'El recuerdo de su madre y la incógnita sobre quién era su padre', arm: 'Մոր հիշատակը և այն հարցը, թե ով էր իր հայրը' },
        { es: 'Haber perdido un partido de fútbol en el barrio', arm: 'Թաղամասում ֆուտբոլի խաղում պարտվելը' },
        { es: 'Un viaje cancelado a Córdoba', arm: 'Կորդոբա չեղարկված ուղևորությունը' },
        { es: 'La pérdida de los informes de la constructora', arm: 'Շինարարական ընկերության հաշվետվությունների կորուստը' },
      ],
      correctIndex: 0,
      solutionEs: '¡Caso resuelto! Milagros recordó a su mamá y su deseo profundo de conocer la identidad de su padre.',
      solutionArm: 'Գործը բացահայտված է․ Միլագրոսը հիշեց մորը և իր հոր ինքնությունը իմանալու երազանքը։',
    },
  ],
  24: [
    {
      id: 'det24-1',
      titleEs: 'Caso 1 · El ausente en la cena de compromiso',
      titleArm: 'Գործ 1 · Բացակայողը նշանադրության ընթրիքից',
      clues: [
        { es: 'Pista 1: Todos creían que el joven heredero había salido a cenar con su prometida.', arm: 'Հուշում 1․ Բոլորը կարծում էին, որ երիտասարդ ժառանգորդը գնացել է ընթրելու հարսնացուի հետ։' },
        { es: 'Pista 2: Al anochecer, alguien encendió las luces del invernadero en el jardín.', arm: 'Հուշում 2․ Երեկոյան ինչ-որ մեկը վառեց այգու ջերմոցի լույսերը։' },
        { es: 'Pista 3: Confesó que al cerrar los ojos solo veía a una persona con gorra dada vuelta.', arm: 'Հուշում 3․ Նա խոստովանեց, որ աչքերը փակելիս միայն շրջած գլխարկով աղջկան էր տեսնում։' },
      ],
      questionEs: '¿Por qué no asistió Ivo a la cena?',
      questionArm: 'Ինչո՞ւ Իվոն չգնաց ընթրիքի։',
      options: [
        { es: 'Porque duda de su compromiso y está enamorado de Milagros', arm: 'Քանի որ կասկածում է իր նշանադրությանը և սիրահարված է Միլագրոսին' },
        { es: 'Porque Federico lo encerró en la biblioteca', arm: 'Քանի որ Ֆեդերիկոն փակել էր նրան գրադարանում' },
        { es: 'Porque perdió las llaves del auto de Rocky', arm: 'Քանի որ կորցրել էր Ռոքիի մեքենայի բանալիները' },
        { es: 'Porque Andrea canceló la reserva del restaurante', arm: 'Քանի որ Անդրեան չեղարկել էր ռեստորանի ամրագրումը' },
      ],
      correctIndex: 0,
      solutionEs: '¡Exacto! Las dudas de Ivo sobre su boda y sus sentimientos por Milagros lo retuvieron en la mansión.',
      solutionArm: 'Ճիշտ է․ նշանադրության շուրջ կասկածներն ու Միլագրոսի հանդեպ սերը պահեցին նրան առանձնատանը։',
    },
    {
      id: 'det24-2',
      titleEs: 'Caso 2 · Las carpetas movidas del despacho',
      titleArm: 'Գործ 2 · Տեղաշարժված թղթապանակները աշխատասենյակում',
      clues: [
        { es: 'Pista 1: Federico notó que sus documentos privados no estaban en su orden habitual.', arm: 'Հուշում 1․ Ֆեդերիկոն նկատեց, որ իր անձնական փաստաթղթերը տեղաշարժվել են։' },
        { es: 'Pista 2: Bernardo aseguró que el personal de servicio jamás se atrevería a tocarlos.', arm: 'Հուշում 2․ Բերնարդոն վստահեցրեց, որ անձնակազմից ոչ ոք չէր համարձակվի դիպչել դրանց։' },
        { es: 'Pista 3: En el salón de té, Andrea ya presumía de conocer y planear el futuro con Federico.', arm: 'Հուշում 3․ Թեյասրահում Անդրեան արդեն խոսում էր Ֆեդերիկոյի հետ իր ծրագրերի մասին։' },
      ],
      questionEs: '¿Qué teme realmente Federico al descubrir las carpetas movidas?',
      questionArm: 'Ինչի՞ց է իրականում վախենում Ֆեդերիկոն՝ տեղաշարժված թղթապանակները տեսնելով։',
      options: [
        { es: 'Que salgan a la luz sus secretos del pasado y sus maniobras privadas', arm: 'Որ բացահայտվեն իր անցյալի գաղտնիքներն ու գաղտնի գործերը' },
        { es: 'Que Victoria descubra el precio de sus zapatos', arm: 'Որ Վիկտորիան իմանա իր կոշիկների գինը' },
        { es: 'Que Lina encuentre una receta de cocina', arm: 'Որ Լինան գտնի խոհանոցային բաղադրատոմս' },
        { es: 'Que Bernardo renuncie al día siguiente', arm: 'Որ Բերնարդոն հաջորդ օրը հեռանա աշխատանքից' },
      ],
      correctIndex: 0,
      solutionEs: '¡Bien deducido! Federico vive en tensión constante por ocultar la verdad sobre su pasado familiar.',
      solutionArm: 'Հիանալի եզրակացություն․ Ֆեդերիկոն մշտապես վախենում է, որ իր անցյալի գաղտնիքները կբացահայտվեն։',
    },
    {
      id: 'det24-3',
      titleEs: 'Caso 3 · El incidente de los zapatos nuevos',
      titleArm: 'Գործ 3 · Նոր կոշիկների միջադեպը',
      clues: [
        { es: 'Pista 1: Sucedió en el patio de la mansión durante una clase improvisada.', arm: 'Հուշում 1․ Տեղի ունեցավ առանձնատան բակում՝ հանպատրաստից դասի ժամանակ։' },
        { es: 'Pista 2: Se escuchó un grito con imperativo voseante: «¡Mirá dónde pisás!».', arm: 'Հուշում 2․ Լսվեց բացականչություն՝ «Նայի՛ր որտեղ ես կոխում»։' },
        { es: 'Pista 3: El culpable confesó que se puso nervioso al tenerla tan cerca.', arm: 'Հուշում 3․ Մեղավորը խոստովանեց, որ հուզվեց նրան այդքան մոտ տեսնելիս։' },
      ],
      questionEs: '¿Qué dos personajes protagonizaron esta escena cómica?',
      questionArm: 'Ո՞ր երկու կերպարներն էին այս զավեշտալի տեսարանի հերոսները։',
      options: [
        { es: 'Victoria y Rocky «Morgan»', arm: 'Վիկտորիան և Ռոքի «Մորգանը»' },
        { es: 'Doña Angélica y Federico', arm: 'Դոնյա Անխելիկան և Ֆեդերիկոն' },
        { es: 'Andrea y Bernardo', arm: 'Անդրեան և Բերնարդոն' },
        { es: 'Milagros y Federico', arm: 'Միլագրոսը և Ֆեդերիկոն' },
      ],
      correctIndex: 0,
      solutionEs: '¡Perfecto! Victoria y Rocky protagonizan los momentos más divertidos y tiernos del patio.',
      solutionArm: 'Կատարյալ է․ Վիկտորիան և Ռոքին ստեղծում են բակի ամենազավեշտալի ու քնքուշ պահերը։',
    },
  ],
};
