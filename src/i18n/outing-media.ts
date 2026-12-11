type Locale = "es" | "en" | "zh";

export const preciseMapQueries: Partial<Record<string, string>> = {
  "playa-boca-de-aroa": "Playa Boca de Aroa, parroquia Boca de Aroa, municipio José Laurencio Silva, Falcón, Venezuela",
  "playa-los-cocos": "Playa Los Cocos, Avenida Principal Playa Norte, Chichiriviche, municipio Monseñor Iturriza, Falcón, Venezuela",
  "capilla-san-jose-flamenco": "Capilla San José, sector Flamenco, municipio Monseñor Iturriza, Falcón, Venezuela",
  "capilla-divino-nino-sanare": "Capilla del Divino Niño, Sanare, carretera Morón–Coro, municipio Monseñor Iturriza, Falcón, Venezuela",
  "laguna-tacarigua-iturriza": "Laguna de Tacarigua, Tocuyo de la Costa, municipio Monseñor Iturriza, Falcón, Venezuela",
  "desembocadura-rio-tocuyo": "Desembocadura del río Tocuyo, Boca del Tocuyo, municipio Monseñor Iturriza, Falcón, Venezuela",
  "rio-el-mangle": "Caño El Mangle, Boca de Mangle, municipio Acosta, Falcón, Venezuela",
  "cayo-bajo-san-juan": "Cayo Bajo (Cayo Abajo), bahía de San Juan de los Cayos, municipio Acosta, Falcón, Venezuela",
};

type Photo = { file: string; width: number; height: number; credit: string; source: string; caption: Record<Locale, string> };
const plazaSource = "https://elmuseoiturricensedechichiriviche.blogspot.com/p/blog-page_56.html";

export const outingPhotos: Partial<Record<string, Photo[]>> = {
  "plaza-bolivar-chichiriviche": [
    {
      file: "plaza-bolivar-chichiriviche-panorama.webp", width: 735, height: 408, credit: "Museo Digital Iturricense", source: plazaSource,
      caption: { es: "Pérgola y borde de la Plaza Bolívar de Chichiriviche.", en: "Pergola and perimeter of Plaza Bolívar in Chichiriviche.", zh: "奇奇里维切玻利瓦尔广场的廊架和边缘步道。" },
    },
    {
      file: "plaza-bolivar-chichiriviche-murales.webp", width: 959, height: 541, credit: "Museo Digital Iturricense", source: plazaSource,
      caption: { es: "Detalles de los murales documentados en la plaza.", en: "Details from the documented murals around the square.", zh: "当地博物馆记录的广场壁画细部。" },
    },
  ],
  "playa-san-juan-de-los-cayos": [
    {
      file: "playa-san-juan-de-los-cayos-orilla.webp", width: 604, height: 453, credit: "Lourdes Denis Santana",
      source: "https://fotodenisantana.wordpress.com/san-juan-de-los-cayos/",
      caption: { es: "Pesca con red en la orilla de San Juan de los Cayos.", en: "Cast-net fishing on the shore of San Juan de los Cayos.", zh: "圣胡安德洛斯卡约斯海岸的撒网捕鱼。" },
    },
  ],
};
