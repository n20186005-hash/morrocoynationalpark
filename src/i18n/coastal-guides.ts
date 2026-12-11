type Locale = "es" | "en" | "zh";

type CoastalCopy = {
  title: string;
  intro: string;
  advice: string;
  heritage: string;
  observation: string;
  camera: string;
  location: string;
  access: string;
  steps: string[];
  question: string;
  answer: string;
  faq: [question: string, answer: string][];
};

export type CoastalGuide = {
  slug: string;
  mapQuery: string;
  area: "Tucacas" | "Chichiriviche" | "Boca de Tocuyo" | "Tocuyo de la Costa" | "San Juan de los Cayos" | "Boca de Mangle";
  kind?: "square" | "church" | "venue" | "wetland" | "landscape";
  management?: { name: string; source: string; text: Record<Locale, string> };
  access: "boat" | "road";
  protection?: "morrocoy" | "cuare";
  sources: [string, string][];
  copy: Record<Locale, CoastalCopy>;
};

export const morrocoySource = "https://www.inparques.gob.ve/Parques%20Nacionales/morrocoy.html";
export const cuareSource = "https://inparques.gob.ve/Refugios/cuare.html";
const beachInventory = "https://www.inparques.gob.ve/wp-content/uploads/2019/02/Listado.pdf";
const tucacasGuide = "https://www.welcomesudamerica.com/tucacas/";
const islandGuide = "https://www.welcomesudamerica.com/morrocoy/";

type Content = [
  title: string, tagline: string, advice: string, setting: string, observation: string,
  camera: string, access: string, onArrival: string, beforeLeaving: string,
  faq: [string, string][],
];

function coastalGuide(
  slug: string, name: string, area: "Tucacas" | "Chichiriviche", access: CoastalGuide["access"],
  protection: CoastalGuide["protection"], sources: CoastalGuide["sources"],
  es: Content, en: Content, zh: Content,
): CoastalGuide {
  const areas = { Tucacas: "图卡卡斯", Chichiriviche: "奇奇里维切" };
  const translate = (text: Content, locale: Locale): CoastalCopy => {
    const [title, intro, advice, heritage, observation, camera, directions, onArrival, beforeLeaving, faq] = text;
    const location = locale === "zh" ? `委内瑞拉法尔孔州，${areas[area]}一带，${title}` : `${name}, sector ${area}, Falcón, Venezuela`;
    const [[question, answer], ...otherQuestions] = faq;
    return { title, intro, advice, heritage, observation, camera, location, access: directions, steps: [directions, onArrival, beforeLeaving], question, answer, faq: otherQuestions };
  };
  return {
    slug, area, access, protection, sources,
    mapQuery: `${name}, ${area}, Falcón, Venezuela`,
    copy: { es: translate(es, "es"), en: translate(en, "en"), zh: translate(zh, "zh") },
  };
}

export const localShoreCare: Partial<Record<string, NonNullable<CoastalGuide["management"]>>> = {
  "playa-boca-de-aroa": {
    name: "Municipio José Laurencio Silva",
    source: "https://lamananadigital.com/alcaldia-reactivo-servicio-de-recoleccion-de-basura-en-boca-de-aroa/",
    text: {
      es: "Boca de Aroa está en el municipio José Laurencio Silva, cuya alcaldía presta el servicio de aseo urbano. El comité turístico comunal también ha organizado jornadas de limpieza de la orilla.",
      en: "Boca de Aroa is in José Laurencio Silva municipality, which provides local waste collection. The community tourism committee has also organised shoreline clean-ups.",
      zh: "博卡德阿罗阿位于何塞·劳伦西奥·席尔瓦市，市政府负责当地垃圾清运。社区旅游委员会也组织过海滩清洁活动。",
    },
  },
  "playa-los-cocos": {
    name: "Municipio Monseñor Iturriza",
    source: "https://elmuseoiturricensedechichiriviche.blogspot.com/p/blog-page_82.html",
    text: {
      es: "Los Cocos es una playa continental de Chichiriviche, en el municipio Monseñor Iturriza. La galería local documenta el litoral y sus accesos; consulta en la localidad los avisos de uso de la playa.",
      en: "Los Cocos is a mainland beach in Chichiriviche, within Monseñor Iturriza municipality. The local gallery documents its coastline and approaches. Check for any beach notices in town.",
      zh: "洛斯科科斯是蒙塞尼奥尔伊图里萨市奇奇里维切的大陆海滩。当地影像档案记录了海岸与入口，使用安排可查看现场公告。",
    },
  },
};

export const coastalGuides = [
  coastalGuide("cayo-azul", "Cayo Azul Morrocoy", "Tucacas", "boat", "morrocoy",
    [["INPARQUES", morrocoySource], ["INPARQUES (PDF)", beachInventory]],
    ["Cayo Azul", "En Cayo Azul, el motivo de la visita es el contraste entre la arena clara y las franjas de color del agua.",
      "Reserva una parada con desembarque en Azul si quieres caminar por la arena. Pide que figure por nombre en el recorrido.",
      "Cayo Azul figura como Playa Azul en el inventario de playas de INPARQUES. El arenal forma parte del mosaico de cayos y bajos de Morrocoy.",
      "Observa desde tierra cómo cambian los tonos al pasar de la orilla al agua abierta.", "Desde la arena, encuadra en diagonal las franjas de agua. Para incluir la silueta del cayo, haz la toma desde la lancha al retirarte.",
      "En Tucacas, pide una lancha con destino Cayo Azul y acuerda el punto de desembarque.", "Al bajar, identifica un tramo de arena alejado de la maniobra de las lanchas.", "Regresa por la misma orilla al punto acordado con la tripulación.",
      [["¿Playa Azul y Cayo Azul se visitan por separado?", "Para organizar esta parada, usa cualquiera de los dos nombres y muestra el mapa del cayo."], ["¿Cómo sé que tendré tiempo en la playa?", "Acuerda la duración en tierra y la hora de recogida al reservar."], ["¿Dónde espero de vuelta?", "En la parte seca de la playa acordada, fuera de la trayectoria de las embarcaciones."]]],
    ["Cayo Azul", "Pale sand and bands of differently coloured water are the main reasons to visit Cayo Azul.",
      "Book a landing on Azul if you want to walk on the sand. Ask for the cay by name when you agree the itinerary.",
      "INPARQUES lists it as Playa Azul in its beach inventory. The sandy shore is part of Morrocoy’s network of cays and shallows.",
      "From land, look for the change in water colour between the shoreline and the open sea.", "Frame the bands of water diagonally from the sand. Shoot from the boat as you leave for an outline of the cay.",
      "At Tucacas, ask for a boat to Cayo Azul and agree where you will land.", "Once ashore, look for a stretch of sand away from boats turning in.", "Follow the same shoreline back to your agreed pickup point.",
      [["Are Playa Azul and Cayo Azul separate stops?", "For this stop, use either name and show the map of the cay."], ["How do I make sure I get time on the beach?", "Agree how long you will spend ashore and when you will be picked up as you book."], ["Where should I wait for the return boat?", "Wait on dry sand at the agreed point, clear of arriving boats."]]],
    ["阿苏尔岛（Cayo Azul）", "阿苏尔岛适合看浅色沙滩和近岸水面的层次。",
      "想上岸散步，订船时把阿苏尔岛登岸明确写进船程。",
      "国家公园管理局的海滩名录使用 Playa Azul 这个名称。这片沙岸是莫罗科伊岛屿与浅滩海域的一部分。",
      "站在岸上看水色从沙滩边缘过渡到外海。", "站在沙地上斜拍层层水色。想拍小岛全貌，离岛时从船上回望。",
      "在图卡卡斯找前往阿苏尔岛的船，先约定靠岸点。", "登岸后找一段远离船只掉头区域的沙滩。", "沿原岸线走回约定的接船点。",
      [["Playa Azul 和 Cayo Azul 要分开去吗？", "订这一站时两种叫法都可用，出示岛屿地图定位。"], ["怎么确保有足够时间在沙滩上？", "订船时约定上岸停留时长和接船时间。"], ["返程在哪等船？", "在约定地点的干沙上候船，避开船只靠岸路线。"]]]),
  coastalGuide("playa-mero", "Playa Mero Morrocoy", "Tucacas", "boat", "morrocoy",
    [["INPARQUES", morrocoySource], ["WelcomeSudamérica", islandGuide]],
    ["Playa Mero", "Playa Mero se recorre a pie por un arenal con vegetación justo detrás.", "Pide desembarcar en Mero. Si compartes el viaje con quienes van a Playuela, confirma qué paradas hace la lancha.", "La arena y el mangle muestran dos ambientes protegidos de la costa de Morrocoy.", "Compara el borde abierto frente al agua con el límite de vegetación detrás del arenal.", "Encuadra la línea de arena con el mangle en segundo plano desde el espacio abierto.",
      "Sal de un muelle de Tucacas con destino Playa Mero.", "Camina junto al agua sin entrar en zonas de raíces.", "Vuelve al sector de desembarque por el arenal.",
      [["¿Sirve reservar solamente Playuela?", "Pide Mero por nombre para asegurar tu parada."], ["¿Puedo combinar ambas playas?", "Pregunta al operador por el enlace y el tiempo en cada una."], ["¿Dónde espero el regreso?", "En el punto de recogida de Mero acordado antes de salir."]]],
    ["Playa Mero", "Walk Playa Mero’s sandy shore with coastal vegetation just behind it.", "Ask to land at Mero. If you share a boat with visitors heading to Playuela, confirm which stops the boat makes.", "Sand and mangrove meet here, bringing together two of Morrocoy’s protected shore habitats.", "Compare the open waterline with the edge of the vegetation behind the beach.", "Use a clear stretch of shore to frame the line of sand with mangroves behind it.",
      "Take a boat from Tucacas to Playa Mero.", "Walk by the water and keep clear of exposed roots.", "Return along the sand to the landing area.",
      [["Can I just book Playuela?", "Ask for Mero by name to secure your stop."], ["Can I do both beaches?", "Ask the operator about the connection and time at each stop."], ["Where should I wait for the return?", "Wait at the Mero pickup point agreed before departure."]]],
    ["梅罗海滩（Playa Mero）", "梅罗海滩适合沿沙岸步行，近处就能看到岸后植被。", "订船时指定在梅罗靠岸。若与前往普拉尤埃拉海滩的人共船，先问清停靠顺序。", "这里的沙滩与红树林紧邻，能在一站观察公园的两种海岸环境。", "比较开阔水边与沙滩后方的植被边缘。", "在开阔沙地上取景，让沙岸延伸，红树林留在画面后方。",
      "从图卡卡斯码头搭船到梅罗海滩。", "顺水边走，避开裸露的树根。", "沿沙岸回到最初靠岸一带。",
      [["只订普拉尤埃拉海滩的船可以吗？", "要到梅罗，订船时明确说出海滩名。"], ["能把两片海滩排在一起吗？", "向船家问清两站怎么衔接，各停留多久。"], ["在哪里等返程船？", "在出发前约定的梅罗海滩接船处等候。"]]]),
  coastalGuide("cayo-borracho", "Cayo Borracho Morrocoy", "Chichiriviche", "boat", "morrocoy",
    [["INPARQUES", morrocoySource], ["WelcomeSudamérica", islandGuide]],
    ["Cayo Borracho", "La travesía a Cayo Borracho permite ver cómo cambia el horizonte al dejar atrás la costa continental.", "Pregunta expresamente si el recorrido incluye tiempo en tierra o una vista desde el agua.", "La costa de Borracho forma parte del conjunto insular de Morrocoy, donde la arena y la vegetación separan el agua abierta del interior del cayo.", "Mira la forma de la orilla antes de que la lancha gire para acercarse.", "Desde un asiento de la lancha, encuadra todo el perfil y deja margen para el horizonte.",
      "En Chichiriviche, pide un recorrido que indique Cayo Borracho como destino.", "Reconoce el perfil del cayo desde la lancha. Si puedes bajar, conserva a la vista el punto de recogida.", "Confirma el lugar de regreso antes de cerrar el recorrido.",
      [["¿Se puede contratar desde tierra?", "Sí, consulta los operadores del frente marítimo de Chichiriviche."], ["¿Una parada panorámica incluye playa?", "Pregunta si tienes desembarque y cuánto dura."], ["¿Qué llevo si paso un rato en tierra?", "Agua, protección solar y una bolsa para llevar de vuelta tus residuos."]]],
    ["Cayo Borracho", "The crossing to Cayo Borracho changes the view of the horizon as the mainland recedes.", "Ask whether your itinerary includes time ashore or a view from the water.", "Borracho belongs to Morrocoy’s cluster of offshore cays, where a narrow stretch of sand and vegetation marks the divide between the island and open water.", "Look at the shore’s outline before the boat turns in.", "From a seat on the boat, frame the whole outline and leave space for the horizon.",
      "On the Chichiriviche waterfront, ask for a trip that names Cayo Borracho as a destination.", "Identify the cay from the boat. If you can land, keep the pickup point in view.", "Confirm where the boat will return before finalizing the trip.",
      [["Can I arrange the trip on the mainland?", "Yes. Ask waterfront boat operators in Chichiriviche."], ["Does a sightseeing stop include beach time?", "Ask whether there is a landing and how long it lasts."], ["What should I carry if I spend time ashore?", "Bring water, sun protection and a bag for your rubbish."]]],
    ["博拉乔岛（Cayo Borracho）", "去博拉乔岛的途中，大陆渐远，外海的天际线随之展开。", "订船时问清这站能否上岸，还是只在水上观景。", "博拉乔岛是莫罗科伊离岸岛群的一部分，窄沙岸和植被把外海与岛内分隔开来。", "船转向靠岸前，先辨认整条岸线的形状。", "坐在船上拍下岛屿轮廓，给海平线留出空间。",
      "在奇奇里维切海滨找明确前往博拉乔岛的船。", "先从船上辨认岛形。获准上岸时，记住接船位置。", "订好船程前确认最终回到哪座码头。",
      [["可以在大陆上订船吗？", "可以，到奇奇里维切海滨向船家询问。"], ["船上观景停靠包括沙滩时间吗？", "订船时问清能否上岸及停留时长。"], ["如果上岸停留要带什么？", "带饮水、防晒用品和装垃圾带回的袋子。"]]]),
  coastalGuide("playa-sur", "Playa Sur Chichiriviche", "Chichiriviche", "road", "cuare",
    [["INPARQUES (PDF)", beachInventory], ["INPARQUES", cuareSource]],
    ["Playa Sur de Chichiriviche", "Una playa continental al sur del pueblo, útil para una caminata sin reservar una lancha a los cayos.", "Busca Playa Sur de Chichiriviche en el mapa y visita el sector de día para identificar el acceso.", "El inventario de INPARQUES identifica esta playa del lado de Cuare. El entorno conecta el litoral del pueblo con el paisaje del refugio.", "Camina donde la arena se mantiene abierta y evita entrar en la vegetación de ribera.", "La vista desde la franja de arena permite encuadrar la curva de costa sin salir de la playa.",
      "Desde Chichiriviche, sigue el acceso terrestre hacia Playa Sur.", "Ubica la entrada, baja a la arena por el paso habilitado y elige un tramo corto.", "Vuelve por donde entraste antes de continuar al centro.",
      [["¿Hace falta contratar un peñero?", "No para visitar esta playa continental."], ["¿Se puede hacer el mismo día que un cayo?", "Sí. Deja margen para volver al muelle desde la playa."], ["¿Cómo evito ir a otra Playa Sur?", "Usa el nombre completo de Chichiriviche en el mapa."]]],
    ["Playa Sur, Chichiriviche", "This mainland beach south of town works for a walk without booking a boat to the cays.", "Select Playa Sur in Chichiriviche on the map and go in daylight so you can identify the beach access.", "The INPARQUES inventory identifies this beach on the Cuare side, where the town’s coastline meets the refuge landscape.", "Stay on open sand and give the shoreline vegetation room.", "Frame the curve of the coast from the open sand without leaving the beach.",
      "From Chichiriviche, take the mainland approach to Playa Sur.", "Identify the entrance and use the open path down to a short stretch of sand.", "Leave by the same entrance before continuing into town.",
      [["Do I need a boat?", "No, this is a mainland beach."], ["Can I visit on the same day as a cay?", "Yes. Leave time to get back to your dock."], ["How do I pick the right Playa Sur?", "Use the full name with Chichiriviche when opening the map."]]],
    ["奇奇里维切南滩（Playa Sur）", "镇南的大陆海滩，走一小段就能看海，不用预订出海船。", "地图选奇奇里维切南滩，白天来更容易辨认下滩入口。", "国家公园管理局的海滩名录把这一带列在夸雷一侧，镇上海岸与保护区景观在此相接。", "沿开阔沙地步行，给岸边植被留出空间。", "站在开阔沙地就能拍下海岸曲线。",
      "从奇奇里维切镇走陆路到南滩。", "找到入口，从开放通道下到沙滩，选一段短路线。", "从同一入口离开，再返回镇中心。",
      [["需要搭小艇吗？", "游览这片大陆海滩无需搭船。"], ["可以和跳岛安排在同一天吗？", "可以，预留从海滩返回上船码头的时间。"], ["如何避免走错同名海滩？", "在地图上选带奇奇里维切地名的南滩。"]]]),
  coastalGuide("cueva-de-la-virgen", "Cueva de la Virgen Cuare", "Chichiriviche", "boat", "cuare",
    [["INPARQUES", cuareSource]],
    ["Cueva de la Virgen", "Una imagen devocional junto al farallón de Cuare distingue esta gruta de la cercana Cueva del Indio.", "Pide una parada en el santuario. Antes de subir a la embarcación, pregunta si la maniobra del día permite acercarse a la roca.", "El santuario utiliza un abrigo abierto en la pared caliza del Cerro Chichiriviche. INPARQUES lo describe como uno de los santuarios de roca del refugio.", "Busca el contraste entre la imagen, la pared vertical y el agua al pie del farallón.", "Encuadra la imagen y la pared desde el asiento. Evita ocupar el espacio que necesita el lanchero para maniobrar.",
      "En el malecón de Chichiriviche, acuerda una salida hacia el santuario de Cuare.", "Identifica la gruta desde la embarcación y sigue las instrucciones de la tripulación.", "Si visitas también la Cueva del Indio, comprueba que el regreso desde ambas paradas figure en el trato.",
      [["¿Es la misma gruta que la Cueva del Indio?", "Son paradas distintas del mismo sector de farallones."], ["¿Se llega caminando?", "El acceso para visitantes es por agua."], ["¿Puedo verla sin bajar?", "Pregunta por la vista desde la lancha si no hay desembarque."]]],
    ["Cueva de la Virgen", "A devotional image against Cuare’s cliff distinguishes this grotto from the nearby Cueva del Indio.", "Ask the crew to stop at the shrine. Before boarding, ask how close the boat can get to the rock that day.", "The shrine occupies an open recess in the limestone of Cerro Chichiriviche. INPARQUES describes it as one of the refuge’s rock sanctuaries.", "Look for the contrast between the image, the vertical cliff and the water at its foot.", "Frame the image and cliff from your seat. Leave room for the skipper to manoeuvre.",
      "Arrange a trip to the Cuare shrine on the Chichiriviche waterfront.", "Identify the grotto from the boat and follow the crew’s instructions.", "If you also visit Cueva del Indio, make sure the quote includes the complete trip.",
      [["Is this the same as Cueva del Indio?", "They are separate stops on the same stretch of cliffs."], ["Can I reach it on foot?", "Visitor access is by water."], ["Can I see it from the boat?", "Ask for a view from the boat if landing is unavailable."]]],
    ["圣母洞（Cueva de la Virgen）", "夸雷崖壁下的圣像是这里的辨认标志。附近的原住民洞是另一处停靠点。", "订船时指定圣母洞，登船前问清当天船只能靠岩壁多近。", "圣所位于奇奇里维切山石灰岩壁的露天岩龛。国家公园管理局将它列为保护区的岩壁圣所之一。", "留意圣像、垂直岩壁和崖脚水面三者的相对位置。", "在船上坐着取景，拍下圣像与岩壁，给船家留出操作空间。",
      "到奇奇里维切海滨约船去夸雷圣母洞。", "先从船上辨认洞口，再按船员指示行动。", "若还要去原住民洞，确认报价涵盖两站和回程。",
      [["圣母洞和原住民洞是同一个吗？", "两处在同一段崖壁，但分别靠船停留。"], ["可以步行到洞口吗？", "游客从水路抵达。"], ["不下船能看到吗？", "当天无法靠岸时，可请船家安排船上观景。"]]]),
  coastalGuide("golfete-de-cuare", "Golfete de Cuare Refugio de Fauna Silvestre", "Chichiriviche", "boat", "cuare",
    [["INPARQUES", cuareSource]],
    ["Golfete de Cuare", "La bahía de Cuare se visita para observar manglares, orillas fangosas y aves desde el agua.", "Pide una navegación lenta dedicada al humedal. Lleva binoculares para observar sin acercar la lancha a las aves.", "El Refugio de Fauna Silvestre Cuare se decretó en 1972 y fue el primer sitio Ramsar de Venezuela, según INPARQUES.", "Alterna la vista entre las raíces junto a la orilla y los espacios abiertos de la bahía.", "Usa un objetivo largo desde un asiento estable para aislar las aves sobre el agua.",
      "Organiza desde Chichiriviche un trayecto de observación por el Golfete de Cuare.", "Entra despacio en la bahía y deja espacio a las aves de la orilla.", "Antes de volver, observa la transición entre el canal de manglar y el agua abierta.",
      [["¿Se pueden garantizar flamencos?", "La presencia cambia. Lleva binoculares y disfruta también de los manglares y otras aves."], ["¿Es una salida de playa?", "Organiza esta salida para observar el humedal desde la embarcación."], ["¿Qué hago si las aves levantan vuelo al acercarnos?", "Pide a la tripulación más distancia y evita seguirlas."]]],
    ["Golfete de Cuare", "Visit Cuare’s bay to observe mangroves, mudflats and birds from the water.", "Arrange a slow trip focused on the wetland. Binoculars let you watch birds without bringing the boat close.", "The Cuare Wildlife Refuge was designated in 1972 and became Venezuela’s first Ramsar site, according to INPARQUES.", "Alternate between the mangrove roots near the banks and the open parts of the bay.", "Use a long lens from a steady seat to pick out birds over the water.",
      "Arrange a wildlife-watching trip into Golfete de Cuare from Chichiriviche.", "Enter the bay slowly, giving shoreline birds space.", "Before heading back, watch how the mangrove channel opens out into the bay.",
      [["Will I definitely see flamingos?", "Sightings vary. Bring binoculars and spend time on mangroves and other birds too."], ["Is this a beach outing?", "Plan this outing around viewing the wetland from a boat."], ["What if birds take flight as we approach?", "Ask the crew to give them more space and avoid following them."]]],
    ["夸雷湾（Golfete de Cuare）", "在夸雷湾乘船观察红树林、泥滩和水鸟。", "单独约一段慢速湿地船程。带望远镜，船也可以与鸟群保持距离。", "国家公园管理局记载，夸雷野生动物保护区设立于 1972 年，是委内瑞拉首处《拉姆萨尔公约》湿地。", "在靠岸红树林根系与海湾开阔水面之间来回观察。", "坐稳后用长焦取景，从水面上单独框出鸟群。",
      "从奇奇里维切安排前往夸雷湾的观鸟船。", "缓慢进入海湾，与岸边觅食的鸟群保持距离。", "回程前看一看红树林水道是怎样向开阔海湾展开的。",
      [["一定能看到火烈鸟吗？", "鸟群活动会变化。带望远镜，也留时间看其他水鸟和红树林。"], ["这是海滩行程吗？", "把这一站安排为船上湿地观察。"], ["船一靠近鸟就飞怎么办？", "请船家拉开距离，避免追随鸟群。"]]]),
  coastalGuide("playa-boca-de-aroa", "Playa Boca de Aroa", "Tucacas", "road", undefined,
    [["WelcomeSudamérica", tucacasGuide]],
    ["Playa de Boca de Aroa", "Boca de Aroa ofrece una parada de costa continental al sur de Tucacas, apropiada para caminar por la arena.", "Organiza la visita como una salida terrestre y usa el mapa de Boca de Aroa antes de seguir hacia Tucacas.", "La playa se asocia con la población costera de Boca de Aroa. Aquí el paisaje se abre directamente hacia el golfo Triste.", "Observa el perfil largo del arenal y la transición hacia la desembocadura en la zona.", "Usa el arenal en primer plano para dar profundidad a una foto tomada al amanecer.",
      "Toma la carretera de la costa hasta Boca de Aroa y localiza el acceso a la playa.", "Camina en paralelo al mar por el tramo de arena abierto.", "Regresa por el mismo acceso para continuar hacia Tucacas.",
      [["¿Necesito un bote?", "La playa se visita desde el pueblo por tierra."], ["¿Dónde busco un acceso?", "Dirígete a Boca de Aroa y usa el acceso habilitado a la playa."], ["¿Cómo la combino con Morrocoy?", "Hazla como parada terrestre antes o después de un día de cayos."]]],
    ["Boca de Aroa Beach", "Boca de Aroa is a mainland stop south of Tucacas, suited to a walk on the sand.", "Plan it as a mainland visit and use the Boca de Aroa map before continuing to Tucacas.", "The beach belongs to the coastal landscape of the Boca de Aroa settlement and faces the Gulf of Triste.", "Look along the length of the sand and notice how it changes toward the river mouth in the area.", "Use the sand in the foreground to give a sunrise photo depth.",
      "Follow the coastal road to Boca de Aroa and locate beach access.", "Follow the open sand parallel to the sea.", "Return to your entrance before continuing to Tucacas.",
      [["Do I need a boat?", "Reach the beach on land from the settlement."], ["Where can I find access?", "Head for Boca de Aroa and use the designated beach approach."], ["How do I combine it with Morrocoy?", "Make it a mainland stop before or after a cay day."]]],
    ["博卡德阿罗阿海滩（Boca de Aroa）", "图卡卡斯以南的大陆海岸，适合停下来沿沙滩短走。", "把它安排成陆路一站，继续往图卡卡斯前先按博卡德阿罗阿的地图定位。", "沙滩依托同名沿海聚落，面向特里斯特湾。", "沿长沙岸远望，观察它向附近河口过渡时的变化。", "日出拍摄时把开阔沙面放在前景，带出远处海面。",
      "沿海岸公路到博卡德阿罗阿，找到海滩入口。", "顺开阔沙岸与海平行步行。", "从原入口离开，再继续前往图卡卡斯。",
      [["需要坐船吗？", "从镇上走陆路即可到这片沙滩。"], ["到哪里找入口？", "到博卡德阿罗阿后，沿开放的下滩通道走。"], ["怎么和莫罗科伊一起玩？", "把海滩安排为跳岛前后的一处陆上停靠。"]]]),
  coastalGuide("cayo-varadero", "Isla Varadero Morrocoy", "Chichiriviche", "boat", "morrocoy",
    [["INPARQUES", morrocoySource], ["INPARQUES (PDF)", beachInventory]],
    ["Cayo Varadero", "Varadero es una isla de Morrocoy frente al sector de Chichiriviche. Su orilla permite comparar el agua de la playa con el horizonte abierto.", "Muestra el mapa del Varadero de Falcón y pregunta en qué lado hará la parada la lancha.", "Varadero aparece por nombre en el inventario de playas de INPARQUES y forma parte de los destinos insulares del parque.", "Desde la playa, observa la separación entre la arena de desembarque y el agua abierta.", "Fotografía la línea de costa con la vegetación detrás, desde un tramo alejado del desembarque.",
      "Pide una salida a Isla Varadero desde el frente marítimo de Chichiriviche.", "Al llegar, reconoce la playa acordada y deja libre el paso de los pasajeros.", "Regresa al mismo lado del cayo para la recogida.",
      [["¿Cómo encuentro el Varadero correcto?", "Busca Isla Varadero, Morrocoy, Falcón."], ["¿Puedo elegir la playa al reservar?", "Muestra la ubicación al operador y pregunta dónde puede desembarcar."], ["¿Dónde espero a la tripulación?", "En el lado de la isla acordado al llegar."]]],
    ["Cayo Varadero", "Varadero is an island in Morrocoy off Chichiriviche. Look from the beach to the open horizon.", "Show the crew the map for Varadero in Falcón and ask which side of the island they use.", "Varadero appears by name in the INPARQUES beach inventory and is one of the park’s offshore destinations.", "From the beach, look at the boundary between the landing sand and the open water.", "Frame the shoreline with the vegetation behind it from a spot clear of the landing.",
      "Arrange a trip to Isla Varadero from the Chichiriviche waterfront.", "At arrival, identify the agreed beach and keep the passenger route clear.", "Return to the same side of the cay for pickup.",
      [["How do I identify the right Varadero?", "Search for Isla Varadero, Morrocoy, Falcón."], ["Can I choose a beach when booking?", "Show the crew the location and ask where they can land."], ["Where should I wait for the crew?", "On the side of the island agreed when you arrived."]]],
    ["巴拉德罗岛（Cayo Varadero）", "奇奇里维切外海的莫罗科伊岛屿，登岸后可从沙滩望向开阔海面。", "出示法尔孔州巴拉德罗岛的地图，问清船停在哪一侧。", "国家公园管理局的海滩名录列有巴拉德罗。这里是公园的离岸游览点之一。", "从沙滩观察登岸沙地与外侧开阔水面的分界。", "避开上下船处，拍下岸线和后方植被。",
      "在奇奇里维切海滨订到巴拉德罗岛的船。", "到达后认清约定的沙滩，给上下船的游客让出通道。", "返程回到小岛同一侧的约定位置。",
      [["怎么找到正确的巴拉德罗？", "在地图使用 Isla Varadero、Morrocoy 和 Falcón 一起搜索。"], ["订船时能指定靠哪片沙滩吗？", "先把位置给船家看，问清实际可靠岸的地方。"], ["到哪里等船？", "在登岛时约好的岛岸一侧等候。"]]]),
  coastalGuide("playuelita", "Playa Playuelita Morrocoy", "Tucacas", "boat", "morrocoy",
    [["INPARQUES", morrocoySource], ["Mapitt", "https://mapitt.com/explorar/playa-mayorquina-q31996970"]],
    ["Playa Playuelita", "Playuelita es un arenal pequeño del sector de Playuela y Mero, con una línea de orilla fácil de recorrer a pie.", "Usa el nombre completo al contratar el traslado. Para un recorrido que también pasa por Playuela, fija cuánto tiempo tendrás en Playuelita.", "La playa forma parte del conjunto de arenales del sur de Morrocoy. La vegetación de borde separa visualmente esta parada de las playas vecinas.", "Identifica el extremo del arenal y observa cómo la orilla se cierra junto a la vegetación.", "Desde un extremo abierto, usa la curva de la orilla para conducir la vista hacia el agua.",
      "Desde Tucacas, pide desembarcar en Playa Playuelita.", "Reconoce el punto de recogida y recorre la arena hacia el extremo con vegetación.", "Regresa por la franja abierta antes de la hora convenida.",
      [["¿Playuela y Playuelita son la misma parada?", "Para acordar la bajada, usa Playuelita por nombre y muestra su ubicación."], ["¿Sirve como visita corta?", "Sí. Acuerda con el operador tiempo para caminar y volver a embarcar."], ["¿Dónde conviene hacer fotos?", "Desde el extremo del arenal que deja ver su curva sin invadir la vegetación."]]],
    ["Playa Playuelita", "Playuelita is a small sandy shore in the Playuela and Mero area with an easy walk along the waterline.", "Use its full name when booking. If the trip also stops at Playuela, agree how long you get at Playuelita.", "The beach is part of the cluster of sandy shores in southern Morrocoy. Coastal vegetation marks out this stop from neighbouring beaches.", "Pick out the end of the sand and watch how the waterline curves in beside the vegetation.", "From a clear end of the beach, use the line of the shore to lead the eye into the water.",
      "Ask for a landing on Playa Playuelita when you book in Tucacas.", "Identify the pickup point and walk the sand toward the vegetated end.", "Return along the open shore before your agreed pickup.",
      [["Are Playuela and Playuelita the same stop?", "Use the full name Playuelita and show its location when arranging the landing."], ["Is it worth a short stop?", "Yes. Set aside enough time to walk the sand and reboard."], ["Where is a good photo spot?", "Use the end of the open sand where you can see the curve without stepping into vegetation."]]],
    ["普拉尤埃利塔海滩（Playuelita）", "普拉尤埃拉和梅罗一带的小沙滩，适合顺水边短走。", "订船时用完整名称。若也停靠普拉尤埃拉，提前约定在普拉尤埃利塔的停留时间。", "这片海滩属于莫罗科伊南部沙岸群。边缘的海岸植被让这里与相邻海滩在视野中分开。", "辨认沙滩尽头，看看水边在植被旁如何收拢。", "从沙滩开阔的一端取景，让岸线把视线引向水面。",
      "在图卡卡斯订船时指定在普拉尤埃利塔下船。", "先认清接船点，再沿沙岸朝植被一端走。", "在约定时间前从开阔沙岸折返。",
      [["普拉尤埃拉与普拉尤埃利塔是同一个停靠点吗？", "约下船地点时用普拉尤埃利塔全名并出示地图。"], ["适合只停一小段时间吗？", "可以，预留沿沙滩短走和折返登船的时间。"], ["哪里拍照比较合适？", "站在沙滩开敞的一端，可以拍下弯岸，无须进入植被。"]]]),
  coastalGuide("playa-los-cocos", "Playa Los Cocos Avenida Principal Playa Norte", "Chichiriviche", "road", undefined,
    [["Trip.com", "https://www.trip.com/travel-guide/attraction/monsenor-iturriza/playa-los-cocos-136952168/"]],
    ["Playa Los Cocos", "La orilla de Los Cocos ofrece una parada a pie junto a la avenida de Playa Norte, con vistas de la costa de Chichiriviche.", "Usa el punto específico de Los Cocos. Si después tienes una lancha, confírmale por separado a la tripulación dónde debes embarcar.", "La playa ocupa un tramo del frente costero de Chichiriviche, donde una visita de arena y agua se puede combinar con un paseo por el pueblo.", "Observa la perspectiva a lo largo de la costa desde la parte abierta de la orilla.", "Toma la vista desde la arena en diagonal, sin acercarte a zonas de maniobra de embarcaciones.",
      "Sigue la avenida principal de Playa Norte hacia Playa Los Cocos.", "Entra por el paso habilitado y recorre un tramo corto de la orilla.", "Vuelve a la avenida para continuar por tierra al centro o al muelle acordado.",
      [["¿Se necesita lancha para llegar?", "No, la orilla se alcanza por la avenida principal de Playa Norte."], ["¿Puedo combinarla con los cayos?", "Sí, pero cuenta el trayecto hasta tu embarcadero y no uses el pin de la playa para esperar la lancha."], ["¿Es una alternativa a Playa Sur?", "Sí. Los Cocos queda en el sector de Playa Norte, útil si tu itinerario terrestre pasa por esa avenida."]]],
    ["Playa Los Cocos", "Los Cocos is a walk-up beach off the main road by Playa Norte, with views along the Chichiriviche coast.", "Use the specific Los Cocos pin. If you have a boat booked afterwards, confirm your boarding point separately with the crew.", "This shore sits on the waterfront of Chichiriviche, where a short beach visit fits into a walk through town.", "Look down the length of the coast from the open stretch of shore.", "Shoot diagonally from the sand, clear of areas where boats turn towards land.",
      "Follow the main Playa Norte road to Playa Los Cocos.", "Use the open beach approach and walk a short stretch along the water.", "Head back to the avenue to continue into town or to your agreed dock.",
      [["Do I need a boat to get here?", "No, reach the beach from the main Playa Norte road."], ["Can I combine it with a cay trip?", "Yes. Allow time to reach your dock and use its location when arranging pickup."], ["Is it an alternative to Playa Sur?", "Yes. Los Cocos is in the Playa Norte area, useful when your onshore plans already take you along that avenue."]]],
    ["洛斯科科斯海滩（Playa Los Cocos）", "从北滩大道步行可到洛斯科科斯海滩，沿岸望出去就是奇奇里维切海滨。", "地图选洛斯科科斯海滩。游览后若有出海行程，另向船家确认登船位置。", "这片沙岸位于奇奇里维切镇上海滨，适合和镇上散步排在一起。", "从开阔的岸边沿海岸线远望。", "在沙地斜拍岸线，取景时远离船只掉头靠岸的水域。",
      "沿北滩大道前往洛斯科科斯海滩。", "从开放通道下滩，沿水边短走一段。", "回到大道，再步行去镇中心或约定的码头。",
      [["要搭船才能到吗？", "不用，从北滩大道沿陆路进入海滩。"], ["能和跳岛同一天游览吗？", "可以，留出步行到码头的时间，约船时使用码头自己的定位。"], ["它能替代南滩吗？", "可以。若当天的镇上行程靠近北滩大道，去洛斯科科斯更顺路。"]]]),
];

export const cuareManagement = {
  es: "Este sector pertenece al Refugio de Fauna Silvestre Cuare. INPARQUES publica la ficha del refugio y las pautas para recorrer sus aguas sin perturbar a las aves.",
  en: "This area is part of the Cuare Wildlife Refuge. INPARQUES publishes the refuge information and guidance on navigating its waters without disturbing birds.",
  zh: "这里属于夸雷野生动物保护区。委内瑞拉国家公园管理局发布保护区资料，以及如何在水域行船而不惊扰鸟群的指引。",
};

export function coastalPlanning(guide: CoastalGuide, locale: Locale) {
  const byBoat = guide.access === "boat";
  const name = guide.area;
  const zhName = {
    Tucacas: "图卡卡斯", Chichiriviche: "奇奇里维切", "Boca de Tocuyo": "博卡德尔托库约",
    "Tocuyo de la Costa": "托库约德拉科斯塔", "San Juan de los Cayos": "圣胡安德洛斯卡约斯", "Boca de Mangle": "博卡德曼格莱",
  }[name];
  const kind = guide.kind;
  const byFoot = kind === "square" || kind === "church" || kind === "venue";
  const observation = kind === "wetland" || kind === "landscape";
  const categories = {
    square: ["Plaza pública", "Public square", "公共广场"],
    church: ["Templo", "Church", "教堂"],
    venue: ["Recinto cultural", "Cultural venue", "文化场馆"],
    wetland: ["Humedal", "Wetland", "湿地"],
    landscape: ["Mirada al paisaje", "Landscape viewing", "地貌观察"],
  };
  return {
    es: {
      baseName: name,
      type: kind ? categories[kind][0] : byBoat ? "Salida en lancha" : "Playa continental",
      hours: byFoot ? "Visita el exterior con luz de día. Si planeas entrar, consulta la programación local." : byBoat ? "Pregunta al operador por la primera salida y acuerda la última recogida antes de embarcar." : "La visita a pie es más sencilla con luz de día. Revisa los avisos en el acceso.",
      fees: observation ? "Consulta las condiciones del punto de observación antes de desplazarte." : byFoot ? "El paseo exterior se puede hacer por separado. Consulta las condiciones de cualquier visita interior o evento." : byBoat ? "Solicita el precio completo de ida y vuelta y pregunta si se cobra por persona o por lancha." : "Consulta en el acceso si el estacionamiento o los servicios tienen cobro separado.",
      rules: observation ? "Observa desde accesos públicos y mantente en terreno firme." : byFoot ? "Mantén libres las entradas y respeta las actividades que se estén realizando." : byBoat ? "Lleva agua y protección solar. Mantén libre la zona de embarque y regresa con tus residuos." : "Usa el acceso habilitado, mantente fuera de la desembocadura y deja libre el paso al bajar a la playa.",
      stay: byBoat ? `Para salir temprano, busca alojamiento en ${name} cerca del embarcadero acordado.` : "Elige alojamiento en la costa continental si vas a enlazar varias paradas por carretera.",
    },
    en: {
      baseName: name,
      type: kind ? categories[kind][1] : byBoat ? "Boat trip" : "Mainland beach",
      hours: byFoot ? "Visit the exterior in daylight. Check the local schedule if you plan to go inside." : byBoat ? "Ask the operator about the first departure and agree the last pickup before boarding." : "Daylight makes the approach on foot easier. Follow notices posted at the entrance.",
      fees: observation ? "Check the conditions at your viewing point before setting out." : byFoot ? "You can visit the exterior on its own. Check any conditions for indoor visits or events." : byBoat ? "Request a round-trip quote and check whether it is per person or per boat." : "Ask at the entrance whether parking or services carry a separate charge.",
      rules: observation ? "Stay on firm ground on the public approach." : byFoot ? "Keep entrances clear and give scheduled activities room." : byBoat ? "Bring water and sun protection, keep boarding areas clear and take your rubbish back." : "Use the open entrance, stay out of river mouths and leave the path down to the beach clear.",
      stay: byBoat ? `For an early start, look for accommodation in ${name} near your agreed dock.` : "Choose accommodation on the mainland if you plan to link several stops by road.",
    },
    zh: {
      baseName: zhName,
      type: kind ? categories[kind][2] : byBoat ? "乘船游览" : "大陆海滩",
      hours: byFoot ? "白天适合参观外部。若要进入室内，先查看当地安排。" : byBoat ? "向船家查当天首班船，登船前约定最晚接船时间。" : "白天更容易沿步行通道抵达。通行情况请看入口公告。",
      fees: observation ? "出发前先查询观察点的进入条件。" : byFoot ? "可单独游览外部空间。入内参观或参加活动，请查看对应安排。" : byBoat ? "问清往返总价，以及按人还是按船收费。" : "在入口询问停车与现场服务是否另外收费。",
      rules: observation ? "从公共通道观察，留在稳固地面。" : byFoot ? "为出入口留出通道，避开正在进行的活动。" : byBoat ? "携带饮水与防晒用品，为上下船留出空间，离开时带走垃圾。" : "使用开放入口，远离入海口，不占用下滩通道。",
      stay: byBoat ? `打算搭早船时，优先找${zhName}约定码头附近的住宿。` : "若计划串联几处陆路景点，可住在大陆海岸一带。",
    },
  }[locale];
}
