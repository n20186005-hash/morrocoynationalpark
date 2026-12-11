const googleTravel = "https://www.google.com/travel/hotels/entity/ChgIzoTy1L3YifYYGgwvZy8xamt4Xzd5cXYQAQ";

export const visitLabels = {
  es: { management: "Gestión y cuidado del lugar", travel: "Transporte y punto de salida", hours: "Horarios y tarifas", reviews: "Valoraciones de visitantes", viewReviews: "Ver valoraciones en Google Maps", count: "reseñas", checked: "Fuente consultada el 19 de noviembre de 2026. La cifra puede variar.", lookup: "Consulta la ficha del lugar para ver las valoraciones disponibles." },
  en: { management: "Site management and upkeep", travel: "Transport and departure point", hours: "Hours and fares", reviews: "Visitor ratings", viewReviews: "See ratings on Google Maps", count: "reviews", checked: "Source checked November 19, 2026. The count may change.", lookup: "Check the place listing for available ratings." },
  zh: { management: "管理与维护", travel: "交通方式与出发点", hours: "开放时间与费用", reviews: "游客评分与评价", viewReviews: "在 Google 地图查看评价", count: "条评价", checked: "2026 年 11 月 19 日查阅来源，评价数可能变化。", lookup: "可在此地点的地图页面查看已有评价。" },
};

export const visitDetails: Partial<Record<string, Record<"es" | "en" | "zh", readonly [string, string]>>> = {
  "tucacas-beaches": {
    es: ["Llega por carretera a Tucacas. Para Punta Brava, verifica el tramo final con INPARQUES. Si no está habilitado, consulta las salidas de los muelles de Tucacas.", "Comprueba el horario de acceso al puente y pide por separado el precio del traslado si eliges un cayo."],
    en: ["Travel by road to Tucacas. For Punta Brava, check the final stretch with INPARQUES. If the bridge is unavailable, ask about departures from the Tucacas docks.", "Check bridge access hours and ask separately for transfer fares if you opt for a cay."],
    zh: ["沿公路抵达图卡卡斯。前往蓬塔布拉瓦前，向国家公园管理局查询最后一段桥梁的通行情况。桥梁关闭时，可到镇上码头询问去其他岛屿的船。", "先查询桥梁通行时段。若改为跳岛，另向船家确认往返船费。"],
  },
  "chichiriviche-boat-trips": {
    es: ["Continúa por tierra hasta el frente marítimo de Chichiriviche. El mapa marca Playa Norte. Confirma con la tripulación si tu salida usa ese muelle.", "La disponibilidad y las tarifas dependen de las salidas locales. Confirma el importe por lancha o por persona y la última recogida."],
    en: ["Continue by land to the Chichiriviche waterfront. The map marks Playa Norte. Ask your boat crew whether the trip leaves from that dock.", "Departures and fares depend on local operators. Ask whether the fare is per boat or per person and when the last pickup is."],
    zh: ["走陆路到奇奇里维切海滨。地图标注北滩码头，向船家确认你的船是否从这里出发。", "班次与船费现场查询。问清按船还是按人收费，以及最晚回程时间。"],
  },
  "cayo-sombrero": {
    es: ["Desde Tucacas, confirma el muelle de salida antes de conducir. El enlace de mapa marca el cayo, donde termina el trayecto marítimo.", "Confirma el horario de desembarque y el precio del viaje en el muelle. Acuerda el último horario de regreso."],
    en: ["Confirm which Tucacas dock your boat uses before driving there. The map marks the cay at the end of the crossing.", "Ask at the dock about landing hours and fares. Agree on the latest possible return time."],
    zh: ["从图卡卡斯出发，先确认上船码头再开车。地图标的是船程终点松布雷罗岛。", "在码头确认可登岛时段及船费，并约定最晚返程时间。"],
  },
  "cayo-sal": {
    es: ["Llega al frente marítimo de Chichiriviche y confirma el muelle de salida. El pin marca la playa occidental del cayo.", "Pregunta si hay salidas ese día y cuánto cuesta la ida y vuelta a esa playa."],
    en: ["Go to the Chichiriviche waterfront and confirm your departure dock. The pin marks the cay’s west beach.", "Ask whether boats are running that day and what the round trip to the beach costs."],
    zh: ["先到奇奇里维切海滨确认上船码头。地图定位盐岛西岸海滩。", "向船家查询当天能否出发，以及到该海滩的往返价格。"],
  },
  "cayo-muerto": {
    es: ["El malecón de Chichiriviche sirve de referencia para encontrar los embarcaderos. El pin marca el islote frente a la costa.", "Consulta el primer y último traslado del día y confirma si el precio incluye el regreso."],
    en: ["Use the Chichiriviche promenade to locate nearby docks. The pin marks the islet offshore.", "Ask about the first and last crossing and check whether the fare includes the return."],
    zh: ["以奇奇里维切海滨步道为参照寻找附近码头。地图标的是对岸的小岛。", "查询当天首末班船，并确认报价是否包含回程。"],
  },
} as const;

export const placePins: Record<string, string> = {
  "cayo-sal": "10.94309,-68.26438",
  "cayo-muerto": "10.92961,-68.26066",
};

export const ratings: Record<string, { score: number; count: number; source: string; sourceName?: string; checkedAt?: string }> = {
  "iglesia-carmen-chichiriviche": { score: 5, count: 1, source: "https://www.minube.com.ar/rincon/iglesia-ntra-sra-del-carmen--a3670475", sourceName: "Minube", checkedAt: "2026-12-11" },
  "cayo-sombrero": { score: 4.8, count: 498, source: googleTravel },
  "cayo-sal": { score: 4.8, count: 389, source: googleTravel },
  "cayo-muerto": { score: 4.7, count: 226, source: "https://www.google.co.ve/travel/hotels/La%20Luisa/entity/CgsInNHDrv2wsrrDARAB?ap=MAA&rp=OAFIAg" },
};

export const photos: Record<string, { width: number; height: number; credit: string; source: string; collection?: string }> = {
  "chichiriviche-boat-trips": { width: 960, height: 720, credit: "Elisagartro", source: "https://commons.wikimedia.org/wiki/File:Malec%C3%B3n_de_Chichiriviche,_estado_Falc%C3%B3n._Venezuela.JPG" },
  "tucacas-beaches": { width: 960, height: 720, credit: "Jhonatanro", source: "https://commons.wikimedia.org/wiki/File:Parque_Nacional_Morrocoy_-_Punta_Brava_6.jpg" },
  "cayo-sombrero": { width: 800, height: 1067, credit: "Hireem", source: "https://commons.wikimedia.org/wiki/File:Cayo_Sombrero,_Morrocoy.jpg" },
  "cayo-sal": { width: 800, height: 407, credit: "Rjcastillo", source: "https://commons.wikimedia.org/wiki/File:Cayo_Sal.jpg" },
  "cayo-muerto": { width: 800, height: 378, credit: "Rjcastillo", source: "https://commons.wikimedia.org/wiki/File:Cayo_Muerto_I.jpg" },
  "boca-seca": { width: 800, height: 1071, credit: "Anthony Guillen", source: "https://commons.wikimedia.org/wiki/File:Entrada_a_Boca_Seca.JPG" },
  "los-juanes": { width: 800, height: 600, credit: "Yeimy15", source: "https://commons.wikimedia.org/wiki/File:Piscina_Los_Juanes.jpg" },
  "cayo-playuela": { width: 800, height: 600, credit: "Elianarojas21", source: "https://commons.wikimedia.org/wiki/File:Composici%C3%B3n_perfecta!_Playuela.jpg" },
  "cayo-peraza": { width: 800, height: 600, credit: "Radikaltech", source: "https://commons.wikimedia.org/wiki/File:CAYO_PERAZA_MORROCOY_VENEZUELA.JPG" },
  "cayo-pescadores": { width: 800, height: 199, credit: "EndrinAngel", source: "https://commons.wikimedia.org/wiki/File:Playas_Venezolanas.jpg" },
  "cueva-del-indio": { width: 800, height: 1067, credit: "Yasmira Gil", source: "https://commons.wikimedia.org/wiki/File:Cueva_de_los_Indios._P.N._Morrocoy.jpg" },
  "cayo-azul": { width: 1100, height: 825, credit: "Hireem", source: "https://commons.wikimedia.org/wiki/File:Cayo_Azul_Falcon_Morrocoy.jpg" },
  "playa-mero": { width: 1024, height: 763, credit: "Alice Riobueno", source: "https://commons.wikimedia.org/wiki/File:Cayo_Mero,_Parque_Nacional_Morrocoy_-_Edo_Falc%C3%B3n_3.jpg" },
  "cayo-borracho": { width: 1100, height: 825, credit: "Antolin Martinez A.", source: "https://commons.wikimedia.org/wiki/File:Morrocoy_110514-3.JPG" },
  "playa-sur": { width: 1100, height: 731, credit: "Gianpaolo Silveri", source: "https://commons.wikimedia.org/wiki/File:Playa_Sur,_Chichiriviche.JPG" },
  "cueva-de-la-virgen": { width: 1100, height: 733, credit: "Guanjarcia", source: "https://commons.wikimedia.org/wiki/File:Cueva_de_la_Virgen.jpg" },
  "golfete-de-cuare": { width: 1100, height: 825, credit: "Radikaltech", source: "https://commons.wikimedia.org/wiki/File:CUARE_CHICHIRIVICHE.JPG" },
  "playa-boca-de-aroa": { width: 1100, height: 825, credit: "Maria e. villegas", source: "https://commons.wikimedia.org/wiki/File:Amanecer_en_las_playas_de_boca_de_aroa.jpg" },
  "cayo-varadero": { width: 960, height: 720, credit: "Radikaltech", source: "https://commons.wikimedia.org/wiki/File:VARADERO_CHICHIRIVICHE_VENEZUELA.JPG" },
  "playuelita": { width: 960, height: 720, credit: "José ILIDIO Spinola", source: "https://commons.wikimedia.org/wiki/File:PlayuelitaMorrocoy.jpg" },
  "playa-los-cocos": { width: 330, height: 247, credit: "Vesparobelcar86", source: "https://commons.wikimedia.org/wiki/File:PLAYA_LOS_COCOS_-_CHICHIRIVICHE.JPG" },
  "plaza-bolivar-chichiriviche": { width: 1000, height: 750, credit: "Museo Digital Iturricense", source: "https://elmuseoiturricensedechichiriviche.blogspot.com/p/blog-page_56.html", collection: "" },
  "iglesia-carmen-chichiriviche": { width: 1000, height: 750, credit: "Museo Digital Iturricense", source: "https://elmuseoiturricensedechichiriviche.blogspot.com/p/blog-page_56.html", collection: "" },
  "anfiteatro-eloy-ampiez": { width: 800, height: 450, credit: "Museo Digital Iturricense", source: "https://elmuseoiturricensedechichiriviche.blogspot.com/p/blog-page_56.html", collection: "" },
  "capilla-san-jose-flamenco": { width: 412, height: 284, credit: "Museo Digital Iturricense", source: "https://elmuseoiturricensedechichiriviche.blogspot.com/p/blog-page_56.html", collection: "" },
  "cerro-chichiriviche": { width: 550, height: 356, credit: "Frank Jhonattan Weffer Vásquez", source: "https://frankjhonattanweffervasquez.blogspot.com/p/blog-page_14.html", collection: "" },
  "albuferas-norte-chichiriviche": { width: 1000, height: 750, credit: "Frank Jhonattan Weffer Vásquez", source: "https://frankjhonattanweffervasquez.blogspot.com/p/blog-page_14.html", collection: "" },
  "cayo-pelon": { width: 689, height: 502, credit: "Frank Jhonattan Weffer Vásquez", source: "https://frankjhonattanweffervasquez.blogspot.com/p/blog-page_14.html", collection: "" },
  "tucupido": { width: 320, height: 167, credit: "Frank Jhonattan Weffer Vásquez", source: "https://frankjhonattanweffervasquez.blogspot.com/p/blog-page_14.html", collection: "" },
  "desembocadura-rio-tocuyo": { width: 860, height: 647, credit: "Museo Digital Iturricense", source: "https://elmuseoiturricensedechichiriviche.blogspot.com/p/blog-page_30.html", collection: "" },
  "plaza-bolivar-boca-tocuyo": { width: 480, height: 640, credit: "Pueblos de Venezuela", source: "https://pueblosdevenezuela749620934.wordpress.com/boca-de-tocuyo/", collection: "" },
  "iglesia-san-rafael-boca-tocuyo": { width: 606, height: 454, credit: "Pueblos de Venezuela", source: "https://pueblosdevenezuela749620934.wordpress.com/boca-de-tocuyo/", collection: "" },
  "iglesia-san-miguel-tocuyo": { width: 500, height: 373, credit: "Museo Digital Iturricense", source: "https://elmuseoiturricensedechichiriviche.blogspot.com/p/blog-page_54.html", collection: "" },
  "capilla-divino-nino-sanare": { width: 1000, height: 750, credit: "Museo Digital Iturricense", source: "https://elmuseoiturricensedechichiriviche.blogspot.com/p/blog-page_54.html", collection: "" },
  "laguna-tacarigua-iturriza": { width: 604, height: 339, credit: "Museo Digital Iturricense", source: "https://elmuseoiturricensedechichiriviche.blogspot.com/p/blog-page_30.html", collection: "" },
  "laguna-la-salina-san-juan": { width: 1000, height: 724, credit: "Bitácora y Memorias", source: "https://bitcoraymemoriasblogetmmoires.blogspot.com/2013/06/san-juan-de-los-cayos-falcon.html", collection: "" },
  "playa-san-juan-de-los-cayos": { width: 604, height: 453, credit: "Lourdes Denis Santana", source: "https://fotodenisantana.wordpress.com/san-juan-de-los-cayos/", collection: "" },
  "plaza-bolivar-san-juan-cayos": { width: 1000, height: 543, credit: "Bitácora y Memorias", source: "https://bitcoraymemoriasblogetmmoires.blogspot.com/2013/06/san-juan-de-los-cayos-falcon.html", collection: "" },
  "iglesia-san-juan-bautista-cayos": { width: 604, height: 453, credit: "Lourdes Denis Santana", source: "https://fotodenisantana.wordpress.com/san-juan-de-los-cayos/", collection: "" },
  "cayo-bajo-san-juan": { width: 960, height: 720, credit: "Tairo Bonilla", source: "https://commons.wikimedia.org/wiki/File:Cayo_Bajo,_San_Juan_de_los_Cayos.jpg" },
  "rio-el-mangle": { width: 1000, height: 552, credit: "Bitácora y Memorias", source: "https://bitcoraymemoriasblogetmmoires.blogspot.com/2013/06/san-juan-de-los-cayos-falcon.html", collection: "" },
};
