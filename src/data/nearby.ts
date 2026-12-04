import type { Locale } from '../i18n/config';
import { morePlaces } from './ushuaia-guides';
import { regionalPlaces } from './regional-guides';

type Guide = [name: string, intro: string, about: string, route: string, access: string, photo: string];
export interface Place {
  slug: string;
  query: string;
  address: string;
  source: string;
  photoSource: string;
  copy: Record<Locale, Guide>;
}

export const places: Place[] = [
  {
    slug: 'casa-beban', query: 'Antigua Casa Beban, Ushuaia', address: 'Av. Maipú, entre G. Pluschow y A. Sobral',
    source: 'https://turismoushuaia.com/prestador/casa-beban/', photoSource: 'https://antigua-casa-beban.wheree.com/',
    copy: {
      es: ['Casa Beban', 'Una casa histórica de madera en la costanera.', 'La Municipalidad de Ushuaia recuperó la casa como parte del proyecto Pueblo Viejo. En 1994 abrió como centro cultural y de exposiciones.', 'Desde Plaza Islas Malvinas, seguí Maipú hacia el oeste. Mirá el alero y la carpintería de la fachada antes de entrar a la exposición.', 'Entrada gratuita. Turismo municipal indica lunes a viernes de 10 a 18 y visitas guiadas a las 11 y a las 16.', 'Desde la vereda, encuadrá el alero y los detalles de madera del frente.'],
      en: ['Casa Beban', 'A historic wooden house on the waterfront.', 'Ushuaia City Council restored the house through the Pueblo Viejo project. It opened as a cultural and exhibition centre in 1994.', 'Follow Maipú west from Plaza Islas Malvinas. Look at the eaves and woodwork before heading inside for the exhibition.', 'Free admission. The city tourism office lists Monday to Friday, 10 am to 6 pm, with guided visits at 11 am and 4 pm.', 'Frame the eaves and the front woodwork from the pavement.'],
      zh: ['贝班故居', '乌斯怀亚海滨的一座历史木屋。', '乌斯怀亚市政府通过 Pueblo Viejo 项目修复这座宅邸。这里于 1994 年作为文化展览中心开放。', '从马尔维纳斯广场沿迈普大道向西。先看屋檐和外立面的木作，再入内看展。', '免费入场。市旅游局公布的时间为周一至周五 10:00–18:00，导览在 11:00 和 16:00 开始。', '站在人行道上，将屋檐和正面木饰一起拍进画面。'],
      it: ['Casa Beban', 'Una storica casa in legno sul lungomare.', 'Il Comune di Ushuaia ha recuperato la casa con il progetto Pueblo Viejo. Nel 1994 è diventata un centro culturale ed espositivo.', 'Da Plaza Islas Malvinas segui Maipú verso ovest. Osserva la gronda e le decorazioni in legno prima di entrare alla mostra.', 'Ingresso gratuito. L’ufficio turistico indica apertura dal lunedì al venerdì dalle 10 alle 18, con visite guidate alle 11 e alle 16.', 'Dal marciapiede inquadra la gronda e le decorazioni in legno della facciata.'],
      de: ['Casa Beban', 'Ein historisches Holzhaus an der Uferstraße.', 'Die Stadt Ushuaia restaurierte das Haus im Projekt Pueblo Viejo. Seit 1994 dient es als Kultur- und Ausstellungszentrum.', 'Folge der Avenida Maipú vom Plaza Islas Malvinas nach Westen. Betrachte den Dachüberstand und die Holzarbeiten vor dem Ausstellungsbesuch.', 'Eintritt frei. Laut Tourismusamt Montag bis Freitag von 10 bis 18 Uhr geöffnet, Führungen um 11 und 16 Uhr.', 'Fotografiere den Dachüberstand und die Holzverzierungen vom Gehweg aus.'],
    },
  },
  {
    slug: 'bahia-encerrada', query: 'Reserva Natural Urbana Bahía Encerrada, Ushuaia', address: 'Av. Costanera Prefectura Naval Argentina y 12 de Octubre',
    source: 'https://turismoushuaia.com/prestador/reserva-bahia-encerrada/', photoSource: 'https://www.ushuaia-info.com.ar/instantes/?item=202208291705',
    copy: {
      es: ['Reserva Bahía Encerrada', 'Un humedal urbano para observar aves junto a la costanera.', 'La bahía está protegida como reserva natural urbana. La ficha municipal identifica a la Asociación Bahía Encerrada como contacto de la reserva.', 'Entrá por Costanera y 12 de Octubre. Seguí el sendero de borde hasta el mirador Mingo Moreno para observar las aves.', 'Acceso gratuito y sin horario fijo. Mantenete en los senderos señalizados.', 'Desde el mirador, usá los pastos de la orilla como primer plano y las montañas como fondo.'],
      en: ['Bahía Encerrada Nature Reserve', 'A waterfront wetland for birdwatching within the city.', 'The bay is protected as an urban nature reserve. The city tourism listing names Asociación Bahía Encerrada as its contact.', 'Enter at Costanera and 12 de Octubre. Follow the shoreline path to the Mingo Moreno viewpoint to watch for birds.', 'Free access with no fixed opening hours. Stay on the marked paths.', 'From the viewpoint, frame the grasses in the foreground and the mountains behind the bay.'],
      zh: ['恩塞拉达湾自然保护区', '乌斯怀亚海滨一处适合观鸟的城市湿地。', '这片海湾是城市自然保护区。市旅游局把恩塞拉达湾协会列为保护区联系机构。', '从滨海道与十月十二日大道交点进入，沿岸走到明戈·莫雷诺观景台观鸟。', '免费开放，步道无固定开放时段。请沿有标记的路径行走。', '从观景台取景，用岸边草丛作前景，以海湾后方的山脉作背景。'],
      it: ['Riserva naturale Bahía Encerrada', 'Una zona umida urbana per osservare gli uccelli sul lungomare.', 'La baia è protetta come riserva naturale urbana. La scheda comunale indica l’associazione Bahía Encerrada come contatto.', 'Parti da Costanera e 12 de Octubre. Segui il sentiero costiero fino al belvedere Mingo Moreno per osservare gli uccelli.', 'Accesso gratuito e senza orari fissi. Rimani sui sentieri segnalati.', 'Dal belvedere inquadra le erbe della riva in primo piano e le montagne sullo sfondo.'],
      de: ['Naturreservat Bahía Encerrada', 'Ein städtisches Feuchtgebiet zur Vogelbeobachtung am Ufer.', 'Die Bucht ist als städtisches Naturreservat geschützt. Das Tourismusamt nennt die Asociación Bahía Encerrada als Kontakt.', 'Beginne an der Kreuzung Costanera und 12 de Octubre. Folge dem Uferpfad zur Aussichtsplattform Mingo Moreno und beobachte von dort die Vögel.', 'Kostenloser Zugang ohne feste Öffnungszeiten. Bleib auf den markierten Wegen.', 'Fotografiere von der Plattform aus mit den Ufergräsern im Vordergrund und den Bergen im Hintergrund.'],
    },
  },
  {
    slug: 'museo-maritimo-y-presidio', query: 'Museo Marítimo y del Presidio de Ushuaia, Yaganes y Gobernador Paz', address: 'Yaganes y Gobernador Paz',
    source: 'https://turismoushuaia.com/actividad/museo-maritimo-presidio-ushuaia/', photoSource: 'https://www.alain-collet.com/Andes/Patagonie/044.html',
    copy: {
      es: ['Museo Marítimo y ex Presidio', 'Historia marítima, penitenciaria y antártica en los pabellones de la antigua cárcel.', 'El Museo Marítimo y del Presidio gestiona las visitas al complejo. Los pabellones reúnen relatos de naufragios, expediciones a la Antártida e historias de quienes cumplieron condena aquí.', 'Desde la plaza, seguí Maipú hacia el este y doblá en Yaganes. Empezá por el pabellón histórico y después recorré las salas marítimas.', 'El museo cobra entrada. Consultá horarios y tarifas para tu fecha antes de salir.', 'El ancla exterior permite encuadrar la entrada y los techos de los pabellones.'],
      en: ['Maritime Museum and Former Prison', 'Maritime, prison and Antarctic history inside the old cell blocks.', 'The Maritime and Prison Museum runs visits to the complex. The wings tell stories of shipwrecks, Antarctic expeditions and people imprisoned here.', 'Follow Maipú east from the plaza and turn onto Yaganes. Start in the historic wing and then explore the maritime galleries.', 'Admission is ticketed. Check the hours and prices for your date before setting out.', 'Frame the outdoor anchor with the entrance and the roofs of the cell blocks.'],
      zh: ['乌斯怀亚海事博物馆与旧监狱', '在昔日监区了解航海、监狱和南极探索历史。', '海事与监狱博物馆负责馆区参观。旧监区讲述沉船、南极探险与曾关押在这里的人们的经历。', '从广场沿迈普大道向东，转入亚加内斯街。先看历史监区，再走到海事展厅。', '博物馆须购票。出发前查看当天的开放时间和票价。', '从室外船锚旁取景，把入口和监区屋顶一起纳入画面。'],
      it: ['Museo Marittimo ed ex carcere', 'Storia marittima, carceraria e antartica nei padiglioni dell’ex prigione.', 'Il Museo Marittimo e del Presidio gestisce le visite. Le ali raccontano naufragi, spedizioni in Antartide e la vita delle persone detenute qui.', 'Dalla piazza segui Maipú verso est e svolta in Yaganes. Inizia dal padiglione storico e prosegui nelle sale marittime.', 'L’ingresso è a pagamento. Controlla orari e tariffe per la data della visita.', 'Inquadra l’ancora esterna insieme all’ingresso e ai tetti dei padiglioni.'],
      de: ['Maritimes Museum und ehemaliges Gefängnis', 'See-, Gefängnis- und Antarktisgeschichte in den alten Gefängnisflügeln.', 'Das Maritime und Gefängnismuseum betreut die Besuche im Komplex. Die Flügel erzählen von Schiffsunglücken, Antarktisexpeditionen und ehemaligen Gefangenen.', 'Gehe vom Platz auf der Avenida Maipú nach Osten und biege in die Calle Yaganes ein. Beginne im historischen Flügel und besuche danach die maritimen Säle.', 'Der Eintritt ist kostenpflichtig. Prüfe Öffnungszeiten und Preise für deinen Besuchstag.', 'Nimm den Anker im Freien zusammen mit dem Eingang und den Dächern der Gefängnisflügel ins Bild.'],
    },
  },
  {
    slug: 'faro-les-eclaireurs', query: 'Faro Les Éclaireurs, Canal Beagle, Ushuaia', address: 'Islotes Les Éclaireurs, Canal Beagle',
    source: 'https://turismoushuaia.com/actividad/faro-les-eclaireurs/', photoSource: 'https://fstoppers.com/media/559387',
    copy: {
      es: ['Faro Les Éclaireurs', 'Una torre roja y blanca sobre un islote del Canal Beagle.', 'El faro forma parte de las señales del Servicio de Hidrografía Naval argentino y guía a los navegantes del canal. La novela de Julio Verne se asocia al faro de San Juan de Salvamento, en Isla de los Estados.', 'Caminá al Muelle Turístico de Ushuaia. Elegí una navegación que incluya los islotes Les Éclaireurs y observá el faro desde el barco.', 'Cada operador publica sus horarios y tarifas. Reservá la excursión desde el puerto de Ushuaia.', 'Desde cubierta, esperá a tener la torre despejada y usá las montañas como fondo.'],
      en: ['Les Éclaireurs Lighthouse', 'A red-and-white tower on a rocky islet in the Beagle Channel.', 'Argentina’s Naval Hydrographic Service maintains this aid, which guides boats through the channel. Jules Verne’s novel is associated with the San Juan de Salvamento lighthouse on Isla de los Estados.', 'Walk to Ushuaia’s tourist pier. Choose a boat trip that includes the Les Éclaireurs islets and view the lighthouse from the boat.', 'Each operator publishes its own sailing times and fares. Book a trip departing from Ushuaia’s harbour.', 'From the deck, wait for a clear view of the tower and frame it against the mountains.'],
      zh: ['莱塞克勒尔灯塔', '比格尔海峡岩石小岛上的红白灯塔。', '这座灯塔由阿根廷海军水文局维护，为海峡船只导航。与儒勒·凡尔纳小说相关的是位于 Isla de los Estados 的圣胡安德萨尔瓦门托灯塔。', '步行至乌斯怀亚旅游码头，选一趟途经莱塞克勒尔群岛的游船，从船上观览灯塔。', '各运营商公布各自的班次和费用。预订从乌斯怀亚港出发的行程。', '在甲板上等塔身无遮挡时取景，用远山作背景。'],
      it: ['Faro Les Éclaireurs', 'Una torre rossa e bianca su un isolotto roccioso del Canale di Beagle.', 'Il Servizio idrografico navale argentino cura il faro, che guida le imbarcazioni nel canale. Il romanzo di Jules Verne è associato al faro di San Juan de Salvamento, sull’Isla de los Estados.', 'Raggiungi a piedi il molo turistico di Ushuaia. Scegli un’escursione che includa gli isolotti Les Éclaireurs e osserva il faro dalla barca.', 'Orari e prezzi dipendono dall’operatore. Prenota un’escursione in partenza dal porto di Ushuaia.', 'Dal ponte attendi che la torre sia ben visibile e inquadrala con le montagne sullo sfondo.'],
      de: ['Leuchtturm Les Éclaireurs', 'Ein rot-weißer Turm auf einer Felseninsel im Beagle-Kanal.', 'Der argentinische hydrographische Dienst der Marine betreut den Leuchtturm. Er weist Schiffen den Weg durch den Kanal. Mit Jules Vernes Roman ist der Leuchtturm San Juan de Salvamento auf der Isla de los Estados verbunden.', 'Gehe zum Touristenpier von Ushuaia. Wähle eine Bootsfahrt zu den Les-Éclaireurs-Inseln und betrachte den Leuchtturm vom Boot aus.', 'Die Anbieter veröffentlichen eigene Fahrpläne und Preise. Buche eine Tour mit Abfahrt im Hafen von Ushuaia.', 'Warte an Deck auf einen freien Blick und fotografiere den Turm vor der Bergkulisse.'],
    },
  },
  ...morePlaces,
  ...regionalPlaces,
];

export const nearbyTitle: Record<Locale, string> = {
  es: 'Lugares cerca de Plaza Islas Malvinas', en: 'Places near Plaza Islas Malvinas',
  zh: '马尔维纳斯广场周边游览', it: 'Luoghi vicino a Plaza Islas Malvinas',
  de: 'Sehenswürdigkeiten nahe dem Plaza Islas Malvinas',
};

export const placePath = (locale: Locale, slug: string) => `/${locale}/nearby/${slug}`;
export const mapsSearch = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
