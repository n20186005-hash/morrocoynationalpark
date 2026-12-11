// Advice specific to the visit, kept beside its equivalent in each language.
type Note = [route: string, question: string, answer: string];
type Locale = "es" | "en" | "zh";

function notes(es: Note, en: Note, zh: Note): Record<Locale, Note> {
  return { es, en, zh };
}

export const outingDetails: Partial<Record<string, Record<Locale, Note>>> = {
  "cayo-azul": notes(
    ["Después de bajar, bordea la zona de arena antes de acercarte al mangle. Desde ese límite puedes explicar el paisaje de la foto sin pisar raíces.", "¿Dónde se aprecian mejor los tonos del agua?", "Desde un tramo abierto fuera de la zona de maniobra. Fotografía primero hacia mar abierto y luego vuelve la vista hacia la vegetación."],
    ["After landing, follow the sand before nearing the mangrove edge. The boundary gives you a view of the roots without stepping onto them.", "Where can I see the water colours most clearly?", "Choose open sand away from turning boats. Take one frame toward the sea and another back toward the vegetation."],
    ["登岸后先沿沙地走，再接近红树林边缘。从沙地与植被的交界看根系，无需踩进去。", "在哪看水色层次比较清楚？", "选船只掉头区域以外的开阔沙地。先朝外海拍一张，再回头拍植被。"]),
  "playa-mero": notes(
    ["Antes de recorrer el arenal, identifica el lugar de desembarque por un árbol o una curva de costa. Al volver, esa referencia es más útil que buscar la lancha en el agua.", "¿Conviene caminar hacia Playuela para volver?", "Acuerda por cuál playa te recogerán. Para un traslado de ida y vuelta a Mero, regresa al punto acordado en Mero."],
    ["Before following the beach, pick a tree or bend that marks where you landed. That landmark is easier to find on the return walk than a moving boat.", "Should I walk toward Playuela to get back?", "Agree which beach the crew will use. On a round trip to Mero, return to the agreed point on Mero."],
    ["沿沙滩出发前，用一棵树或岸线弯道记住下船处。折返时找固定地标，比在水面找船更容易。", "返程要往普拉尤埃拉走吗？", "先确认在哪片海滩接船。若订的是梅罗往返，就回梅罗约好的位置。"]),
  "cayo-borracho": notes(
    ["Observa primero los extremos del cayo durante la aproximación. Si desembarcas, limita la caminata al arenal que queda a la vista de la recogida.", "¿Una visita panorámica permite ver la forma completa del cayo?", "Pide un punto de vista más abierto durante la aproximación; desde muy cerca, una sola orilla ocupa casi todo el encuadre."],
    ["Pick out both ends of the cay on the approach. If you land, keep your walk on the beach within sight of the pickup point.", "Can I see the whole cay on a sightseeing pass?", "Ask for a wider view on the approach. Close in, a single stretch of shore fills most of the frame."],
    ["接近岛屿时先看清两端。能登岸的话，在仍看得见接船点的沙岸范围内走一段。", "不下船能看到整座岛吗？", "接近时请船家从开阔水面经过。靠得太近，镜头通常只能容下一段岸线。"]),
  "playa-sur": notes(
    ["Desde el acceso, busca un tramo que puedas recorrer y desandar por la arena. Haz una pausa mirando de vuelta al pueblo antes de regresar a la calle.", "¿Qué tramo elijo si solo quiero ver la costa?", "La arena junto al acceso sirve para ver la curva de la costa y volver al pueblo sin cruzar vegetación."],
    ["From the entrance, choose a stretch you can walk out and back on the sand. Pause to look back toward town before returning to the street.", "Where should I go for a short coastal view?", "The sand near the entrance gives you a view of the bend in the coast and a direct way back into town."],
    ["下滩后选一段能沿沙地原路折返的岸线。回街上前停一下，回望镇子的方向。", "只想短暂停留看海，走哪一段？", "入口旁的沙地就能看岸线弯曲，折返也无需穿过植被。"]),
  "cueva-de-la-virgen": notes(
    ["Durante la aproximación, identifica primero el farallón y luego la imagen. La secuencia muestra cómo el santuario ocupa un hueco natural en vez de un edificio separado.", "¿Por qué mirar primero la pared completa?", "La vista amplia sitúa el santuario respecto al agua. Después puedes encuadrar la imagen desde el asiento cuando la lancha se estabilice."],
    ["On the approach, find the bluff first and then the image. The sequence reveals how the shrine occupies a natural recess in the rock.", "Why look at the whole cliff first?", "A wide view shows the shrine’s position above the water. Then frame the image from your seat once the boat steadies."],
    ["乘船接近时先找整面崖壁，再找圣像，便能看清圣所如何利用天然岩龛。", "为什么先看整面崖壁？", "广角能交代圣所与水面的相对位置。船身平稳后，再从座位上取圣像近景。"]),
  "golfete-de-cuare": notes(
    ["Empieza con la vista abierta de la bahía, después mira un borde de raíces sin seguir a las aves. Al regresar, compara ambos ambientes desde el mismo lado de la embarcación.", "¿Conviene acercarse al mangle para buscar aves?", "Pide que mantengan la distancia y examina el borde con prismáticos. Los claros entre ramas suelen ofrecer un campo de visión más limpio."],
    ["Start with open water, then study a line of roots without following birds. On the way back, compare both habitats from the same side of the boat.", "Should the boat go closer to the mangroves to look for birds?", "Ask the crew to hold back and use binoculars. Gaps between branches provide a clearer view."],
    ["先看开阔海湾，再观察一段近岸根系，不追随鸟群。回程从船的同一侧比较这两种环境。", "想找水鸟，要请船靠近红树林吗？", "请船家保持距离，用望远镜扫视枝条间的空隙，视野通常更清楚。"]),
  "playa-boca-de-aroa": notes(
    ["Orientado desde el acceso, elige primero caminar en paralelo al mar. Al ver que el arenal cambia hacia el sector de la boca del río, vuelve por el tramo de playa que ya conoces.", "¿Es buena idea usar la desembocadura como atajo?", "Úsala como referencia lejana. Haz la ida y vuelta por la arena abierta y sal por tu entrada original."],
    ["From the entrance, start parallel to the sea. When the sand changes toward the river-mouth area, turn back along the stretch you already know.", "Can I use the river mouth as a shortcut?", "Use it as a distant landmark. Walk out and back on the open sand and leave by your original entrance."],
    ["从入口沿平行海岸的方向走。沙地开始向河口地貌过渡时，沿走过的岸段折返。", "可以经河口抄近路吗？", "把河口当作远处地标。沿开阔沙地原路往返，再从原入口离开。"]),
  "cayo-varadero": notes(
    ["Fíjate en qué lado quedó el agua abierta al desembarcar. Conserva esa orientación al caminar por la arena para volver a la misma orilla, aunque veas otras lanchas en un extremo distinto.", "¿Puedo acordar que me recojan en otra playa?", "Solo si la tripulación confirma por adelantado el punto exacto. Para una primera visita es más sencillo volver a la orilla de desembarque."],
    ["Notice which way open water lies when you land. Use it to return to the same shore even if you see boats elsewhere on the cay.", "Can I arrange pickup on another beach?", "Only if the crew agrees on the exact spot beforehand. For a first visit, returning to your landing beach is simpler."],
    ["下船时认清开阔海面在哪一侧。沿沙地走时用这个方向辨位，别跟着其他船改到另一段岸。", "可以叫船到另一片海滩接吗？", "只有双方事先约好确切位置才这样安排。第一次来，回到下船的岸段最直接。"]),
  "playuelita": notes(
    ["Primero mira la curva del arenal desde el desembarque. Al acercarte al extremo con vegetación, toma la foto desde la arena en lugar de buscar un paso entre las plantas.", "¿Qué hago si el itinerario dice solo Playuela?", "Pregunta al operador si Playuelita está incluida, cuánto dura la parada y dónde recogerá a los pasajeros."],
    ["Read the curve of the sand from the landing first. Near the vegetated end, take your photo from the beach instead of looking for a way through the plants.", "What if the itinerary lists only Playuela?", "Ask whether Playuelita is included, how long the stop lasts and where the crew picks up."],
    ["先从登岸处看清沙岸弯曲方向。走到植被一端时留在沙地拍照，不找穿过草木的小路。", "船程只写 Playuela 怎么办？", "问清是否包含 Playuelita、停留多久，以及在哪里接船。"]),
  "playa-los-cocos": notes(
    ["El paseo más sencillo combina un tramo de arena y el regreso por el mismo acceso a la avenida. Si después embarcas, calcula el tiempo desde la avenida hasta tu muelle antes de bajar.", "¿La marca de Los Cocos sirve para pedir la recogida del barco?", "Úsala para visitar la playa. Para embarcar, comparte con el lanchero el punto de su muelle o embarcadero."],
    ["Walk a stretch of sand and return to the avenue by the same access. If you have a boat booked, allow for the walk from the avenue to your departure dock.", "Can I use the Los Cocos map pin for boat pickup?", "Use it for the beach visit. For boarding, share the crew’s actual dock location."],
    ["沿沙滩短走后从原通道返回大道。若还要出海，下滩前先预留从大道走到约定码头的时间。", "能把海滩定位发给船家当接人点吗？", "这个定位用于到海滩。登船则另用船家确认的码头定位。"]),
  "plaza-bolivar-chichiriviche": notes(
    ["Haz una vuelta desde el busto hacia los murales y sal por el lado del templo. El cambio de perspectiva separa la plaza cívica de la fachada religiosa.", "¿Dónde se ven mejor los murales?", "Desde el paseo que bordea la plaza; acércate de frente para leer las figuras y retrocede para incluir el busto."],
    ["Walk from the bust toward the murals and exit on the church side. The change in view sets the civic square apart from the church frontage.", "Where is the best view of the murals?", "Use the path along the square. Approach front-on to read the figures, then step back to include the bust."],
    ["从胸像走向壁画，最后从教堂一侧离开，沿途可比较公共广场与宗教建筑的不同尺度。", "在哪里看壁画比较清楚？", "从广场边步道正面看图案，再退后把胸像也拍进去。"]),
  "iglesia-carmen-chichiriviche": notes(
    ["Ubica la torre desde la plaza; después recorre la acera para ver cómo el color y los marcos destacan las aberturas.", "¿Cómo incluyo la torre y la fachada sin invadir la calle?", "Busca un encuadre diagonal desde la plaza, manteniendo despejado el paso hacia la iglesia."],
    ["Locate the tower from the square, then follow the pavement to see how trim and colour pick out the facade openings.", "How can I fit the tower and front in one frame without stepping into the street?", "Use a diagonal view from the square and keep the approach to the church clear."],
    ["先在广场辨认侧塔，再沿人行道观察色带和边框如何突出门窗。", "怎样不走进车道就把侧塔和正面一起拍下？", "从广场斜向取景，给教堂入口留出通道。"]),
  "anfiteatro-eloy-ampiez": notes(
    ["Si está abierto, observa primero el conjunto desde detrás de las gradas; desde un lateral compara su altura con la baja plataforma escénica.", "¿Vale la pena si no hay función?", "Si el recinto está abierto, sí: la forma de las gradas y el mural se aprecian sin esperar a que empiece un espectáculo."],
    ["If open, read the space from behind the seating first, then compare the raised rows with the low stage from one side.", "Is it worth a stop between performances?", "If the venue is open, yes. You can study the seating and mural without waiting for a performance."],
    ["开放时先站在座席后方看全场，再从侧面比较阶梯座席与较低的舞台平台。", "没有演出时值得去吗？", "只要开放，就能看清座席与壁画的布置，不必等演出。"]),
  "capilla-san-jose-flamenco": notes(
    ["Empieza con una vista frontal del remate. Luego desplázate a un lado, desde el espacio público, para distinguir la piedra del borde del arco.", "¿Qué detalle distingue este templo pequeño?", "Busca la relación entre el arco grande de la puerta, el óculo y la cruz de remate."],
    ["Start square-on to see the roofline, then move to one side on public ground to distinguish the stonework around the arch.", "Which detail best identifies the chapel?", "Look for the relationship between the large door arch, circular opening and cross at the top."],
    ["先正面观察檐口，再从公共区域移到侧面，看门拱周边的石材。", "怎样一眼辨认这座小堂？", "看大门拱、圆形开口和顶部十字架在立面上如何排列。"]),
  "cerro-chichiriviche": notes(
    ["En la travesía, mira primero el perfil general y luego los tramos donde la roca queda expuesta al borde del agua.", "¿Puedo combinar el cerro con las grutas?", "Pide al operador que distinga la vista panorámica del cerro de las paradas de cada gruta y aclare la posibilidad de desembarcar en cada una."],
    ["From the boat, read the outline first, then look for places where exposed rock meets the water.", "Can I combine the hill and the grottos?", "Ask the crew to distinguish the panoramic view of the hill from each grotto stop and explain where landing is possible."],
    ["在船上先辨认山崖整体轮廓，再找裸露岩壁接触水面的岸段。", "能和两处岩洞一起游吗？", "让船家分开说明整段山崖的观景安排，以及各岩洞能否靠岸。"]),
  "albuferas-norte-chichiriviche": notes(
    ["Quédate unos minutos en un punto estable de observación antes de cambiar de sitio. Recorre con prismáticos primero el agua abierta y luego las orillas someras.", "¿Cómo distingo esta parada del Golfete de Cuare?", "Aquí buscas las lagunas del sector Playa Norte; para el golfete, organiza una navegación aparte hacia la bahía de Cuare."],
    ["Give a stable viewing point a few minutes before moving. Scan the open water first, then the shallow margins.", "How do I distinguish this stop from Golfete de Cuare?", "Look for the lagoons in the Playa Norte area. A visit to the golfete is a separate boat outing into Cuare Bay."],
    ["在一个稳固位置停留几分钟再移动。用望远镜先扫开阔水面，再看浅水边缘。", "这站和夸雷湾有何区别？", "这里看的是北滩片区的潟湖，夸雷湾则另外安排乘船。"]),
  "cayo-pelon": notes(
    ["Pide una aproximación que permita mirar el banco de arena antes de quedar a su altura. Desde un ángulo oblicuo se distingue el contraste con el agua exterior.", "¿Qué hago si el banco casi no sobresale?", "Mantén la visita panorámica y observa la transición de color desde la lancha, sin contar con una caminata."],
    ["Ask to see the sandbank on the approach. Viewing it at an angle makes the contrast with deeper-looking water easier to see.", "What if almost none of the bank is above water?", "Keep the stop as a sightseeing pass and watch the colour change from the boat."],
    ["请船家在并行以前先从斜方向接近沙洲，更容易看到浅沙与外侧水面的色差。", "沙洲几乎没露出水面怎么办？", "保留船上观景，观察水色过渡，无须安排上岸步行。"]),
  "tucupido": notes(
    ["Compara el recodo al entrar y al salir: en el regreso se ve de nuevo dónde termina la orilla baja y empieza el agua abierta.", "¿El nombre del cayo basta para identificar la playa?", "Muestra la ficha de Playa Tucupido y confirma el punto de llegada antes de salir, especialmente si la ruta incluye Cayo Azul."],
    ["Compare the inlet on the way in and out. On the return you can see again where the low shoreline gives way to open water.", "Is the cay name enough to identify the beach?", "Show the Playa Tucupido listing and confirm the arrival point, especially on an itinerary with Cayo Azul."],
    ["往返各观察一次水湾转折，回程时再辨认低岸在哪里让位给开阔水面。", "只说岛名就能找到这片海滩吗？", "出发前出示 Playa Tucupido 的地图，尤其在同一船程也去阿苏尔岛时，先确认两处停靠点。"]),
  "desembocadura-rio-tocuyo": notes(
    ["Desde suelo firme, sigue con la vista la ribera hacia el mar. Incluye ambos márgenes en una primera fotografía y luego encuadra la vegetación de una sola orilla.", "¿Uso el mapa del pueblo o el de la desembocadura?", "Usa primero el del pueblo para orientarte, y el de la desembocadura para identificar el tramo de río. Pregunta por el acceso público antes de salir del caserío."],
    ["From firm ground, trace the bank toward the sea. Frame both sides first, then isolate the vegetation on one bank.", "Should I use the village map or the river-mouth map?", "Use the village for orientation and the marked river mouth to identify the reach. Ask about public access before leaving the settlement."],
    ["从稳固地面顺河岸看向大海。先把两岸拍进一张，再选一侧植被拍细节。", "用镇子的定位还是河口定位？", "用镇子定位认方向，再用河口定位识别河段。离开聚落前问清公共通道。"]),
  "plaza-bolivar-boca-tocuyo": notes(
    ["Recorre el borde sombreado y vuelve hacia el busto para comparar los dos encuadres. Remata el paseo en el lado que mira al templo.", "¿Mejor fotografiar la plaza desde el centro o desde el borde?", "El borde deja incluir árboles, busto y templo en la misma toma sin interrumpir el paso."],
    ["Follow the shaded edge, then turn toward the bust to compare the two views. Finish on the side facing the church.", "Is the centre or the edge better for photographs?", "The edge fits trees, bust and church into a single frame and keeps the walkway clear."],
    ["先沿树荫下的边缘走，再回看胸像比较两种取景角度，最后到面向教堂的一侧。", "从广场中央还是边缘拍更好？", "边缘更容易把树、胸像和教堂一起拍进去，也方便给行人让路。"]),
  "iglesia-san-rafael-boca-tocuyo": notes(
    ["Primero toma perspectiva desde la plaza. Desde el exterior del templo, compara los tonos del marco de la puerta con la torre antes de mirar la placa.", "¿Puedo hacer toda la visita desde la calle?", "Sí, la fachada y su relación con la plaza son visibles desde fuera. Acércate a la placa solo si el paso está abierto."],
    ["Start with the view from the square. From outside the church, compare the trim around the doorway with the tower before looking for the plaque.", "Can I make this an exterior-only visit?", "Yes. The front and its relationship to the square can be seen outside. Approach the plaque only if the way is open."],
    ["先在广场看完整立面，再从教堂外对比入口饰线与钟楼，最后找外墙铭牌。", "全程在街上也能看吗？", "可以，立面与广场的位置关系从外面就看得清。通道开放时再靠近铭牌。"]),
  "iglesia-san-miguel-tocuyo": notes(
    ["Contempla primero el frente desde la plaza, después desplázate un poco al costado para distinguir el acceso principal del volumen lateral.", "¿Cómo cambia la visita el día de fiesta?", "Prioriza el espacio que necesite la procesión. Consulta el programa antes de contar con una visita tranquila al interior."],
    ["Look at the front from across the square, then move slightly to one side to distinguish the entrance from the rest of the building.", "How does the feast day change the visit?", "Give the procession room and check the programme before planning a quiet interior visit."],
    ["先从广场对面看教堂正面，再向侧方移几步，分辨主入口与侧部体量。", "节庆当天怎么安排参观？", "给巡游留足空间。想安静参观室内，先看看活动日程。"]),
  "capilla-divino-nino-sanare": notes(
    ["Desde un lugar permitido al costado de la vía observa la capilla con la ladera de fondo. Si puedes acercarte por un acceso seguro, compara la fachada blanca con los bordes rojos.", "¿Me detengo solo para una foto desde el coche?", "No pares en la calzada. Utiliza un lugar autorizado fuera del tráfico antes de sacar la cámara."],
    ["From a permitted spot beside the road, view the chapel against the hillside. If there is a safe approach, compare its white facade with the red trim.", "Can I stop in the road just for a photo?", "Use a permitted spot clear of traffic before taking a photograph."],
    ["先在公路外允许停留的位置看小堂与林坡。有安全通道时再靠近看白墙和红色边框。", "能在车道上停车拍一张吗？", "应驶离车流，在允许停车的位置停妥再拍。"]),
  "laguna-tacarigua-iturriza": notes(
    ["Si encuentras una vista pública, mira primero el contorno completo del agua y luego los sectores donde la vegetación une los campos con la orilla.", "¿Hace falta acercarse a la reserva?", "Puedes observar el paisaje desde un punto público. Si el acceso acaba en una finca o una instalación de agua, no continúes."],
    ["Where a public view is available, trace the waterline first, then find where vegetation meets the fields behind it.", "Do I need to reach the reserve’s edge?", "The landscape can be seen from a public viewpoint. Turn back if the approach ends at a farm or water facility."],
    ["如找到公共观察点，先看完整水面轮廓，再辨认湖岸植被与田地相接的位置。", "需要走到储水湖岸边吗？", "在公共位置就能观察景观。若通道尽头是农场或供水设施，到那里之前折返。"]),
  "laguna-la-salina-san-juan": notes(
    ["Desde el primer claro público, compara una franja de agua con otra más somera. Si las aves cambian de posición, obsérvalas desde el mismo punto.", "¿Hay que ir a la playa para ver la laguna?", "Orienta cada parada por separado. Pregunta en el pueblo por una vista pública de La Salina y reserva la playa para el siguiente tramo."],
    ["From the first clear public view, compare a strip of water with a shallower patch. Watch moving birds from the same spot.", "Do I go through the beach to see the lagoon?", "Locate the stops separately. Ask in town for a public view of La Salina and leave the beach for the next leg."],
    ["从第一个视野开阔的公共点观察，比较水面与较浅的边缘。鸟群移动时留在原位。", "要先去海滩才能看盐湖吗？", "把它们当两站。先在镇上问盐湖的公共观察位置，再另走海滩一段。"]),
  "playa-san-juan-de-los-cayos": notes(
    ["Camina desde el acceso hacia una vista más despejada de la bahía. Haz la vuelta por la arena y usa el perfil de los cayos como referencia, sin juntar esta parada con el embarque.", "¿Qué encuadre muestra la escala de la bahía?", "Fotografía desde atrás de la orilla con arena en primer plano y deja espacio para los cayos en el horizonte."],
    ["From the public approach, walk toward a wider view of the bay. Return along the sand and use the outlines of the cays for orientation.", "What frame shows the bay’s scale?", "Shoot back from the waterline with sand in the foreground and space for the cays on the horizon."],
    ["进入海滩后走到海湾视野更开阔的一段，折返时沿沙地走，并用离岸小岛轮廓认方向。", "怎样拍出海湾的尺度？", "从水线后方拍，把沙滩留在前景，远处给岛屿和海平线留足空间。"]),
  "plaza-bolivar-san-juan-cayos": notes(
    ["Recorre dos lados de la plaza: el arbolado sirve para descansar y desde el lado opuesto se lee mejor el frente del templo.", "¿Cómo enlazo la plaza con la playa?", "Termina aquí el paseo por el casco, después usa el enlace de la playa para orientarte hacia su entrada terrestre."],
    ["Walk two sides of the square. Use the tree-lined edge for shade and the opposite side for a clear view of the church front.", "How do I link the square with the beach?", "Finish your walk through the town centre, then use the beach’s own map to find its mainland entrance."],
    ["走广场的两侧，树荫一侧适合休息，对侧更容易看清教堂立面。", "怎么从广场接着去海滩？", "先走完镇中心，再用海滩专属地图找它的陆路入口。"]),
  "iglesia-san-juan-bautista-cayos": notes(
    ["Desde la plaza observa primero la torre completa, luego avanza por el espacio público junto a la nave para ver cómo cambia la escala del edificio en diagonal.", "¿Qué detalle da contexto a la foto?", "Incluye una porción de la plaza o su arbolado; así se ve la posición de la iglesia dentro del centro del pueblo."],
    ["See the tower as a whole from the square. Then follow the public side of the nave to see the building’s scale from an angle.", "What adds context to a photograph?", "Include part of the square or its trees to show the church’s position in the centre of town."],
    ["先从广场看完整钟楼，再沿中殿旁的公共区域走几步，从斜侧体会建筑尺度。", "照片怎样交代教堂和镇中心的关系？", "把一部分广场或广场树木拍进画面，能看出教堂在镇中心的位置。"]),
  "cayo-bajo-san-juan": notes(
    ["Mientras te alejas de la costa, conserva a la vista el perfil de la bahía; cerca del islote, compara la orilla norte con el agua abierta desde un asiento.", "¿La visita a la playa del pueblo incluye el cayo?", "Son dos paradas. Si quieres navegar, fija por separado el embarcadero, el paso por Cayo Bajo y el regreso."],
    ["Keep sight of the bay’s outline as you leave shore. Close to the cay, compare the north shore with the open water from a seat.", "Does a visit to the town beach include the cay?", "They are separate stops. Agree on the departure point, Cayo Bajo stop and return separately with your boat crew."],
    ["离岸时回望海湾轮廓，接近小岛后坐在船上比较北岸与外侧的开阔水面。", "去镇上海滩就能顺便登岛吗？", "两处分别安排。想出海时，另向船家确认码头、巴霍岛停靠方式和返程。"]),
  "rio-el-mangle": notes(
    ["Busca primero la desembocadura visual del corredor desde donde sea accesible. Cambia de perspectiva solo por un paso peatonal; la alineación de las dos orillas explica la forma del caño.", "¿Qué puedo ver sin recorrer el canal en lancha?", "El trazado y los manglares ya se aprecian desde un espacio público con vista al cauce. Mantente fuera del tráfico y del agua."],
    ["Find a public view down the water corridor. Change angles only via pedestrian space. The alignment of both banks shows the channel’s shape.", "What can I see without taking a boat?", "The route of the channel and its mangroves are visible from public ground overlooking the water. Stay clear of traffic and the water’s edge."],
    ["从公共位置沿水道远望。只经步行通道换角度，两岸的走向就能呈现水道形状。", "不坐船能看到什么？", "从能望见水道的公共地面可观察河道走向和红树林，远离车流和水边。"]),
};
