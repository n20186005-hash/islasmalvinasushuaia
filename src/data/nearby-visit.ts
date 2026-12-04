import type { Locale } from '../i18n/config';

type VisitKind = 'city' | 'park' | 'boat' | 'trail' | 'operator' | 'drive';
type VisitCopy = [type: string, transport: string, lodging: string, advice: string];

export const visits: { kind: VisitKind; slugs: string[]; copy: Record<Locale, VisitCopy> }[] = [
  {
    kind: "city",
    slugs: ["casa-beban","museo-maritimo-y-presidio","museo-del-fin-del-mundo","espacio-pensar-malvinas","paseo-de-artesanos","plaza-civica","iglesia-merced","casa-pena","parque-yatana","bahia-encerrada"],
    copy: {
      es: ["Paseo urbano","Salí de la costanera a pie y agrupá las paradas del centro en el mismo recorrido.","Alojate cerca de Maipú o San Martín si vas a combinar varios museos y la costanera a pie.","Organizá primero las visitas de interior y dejá las plazas y fachadas para los intervalos."],
      en: ["City walk","Start on foot from the waterfront and group downtown stops into one walk.","Stay near Maipú or San Martín to combine museums and the waterfront on foot.","Schedule indoor visits first and use the time between them for squares and façades."],
      zh: ["市区步行","从海滨步行出发，把市中心的几处景点排进同一段路线。","想步行串联博物馆和海滨，可住在迈普大道或圣马丁大道附近。","先安排室内参观，再把广场和建筑外观穿插在两个场馆之间。"],
      it: ["Passeggiata urbana","Parti a piedi dal lungomare e raggruppa le tappe del centro in un unico percorso.","Alloggia vicino a Maipú o San Martín per unire musei e lungomare a piedi.","Organizza prima le visite al chiuso e inserisci piazze e facciate negli intervalli."],
      de: ["Stadtspaziergang","Beginne zu Fuß am Ufer und verbinde die Stationen im Zentrum zu einem Spaziergang.","Eine Unterkunft nahe Maipú oder San Martín erleichtert den Fußweg zu Museen und Ufer.","Plane zuerst die Innenbesuche und besichtige Plätze und Fassaden dazwischen."],
    },
  },
  {
    kind: "park",
    slugs: ["lago-acigami","bahia-lapataia","ensenada-zaratiegui"],
    copy: {
      es: ["Sector de parque nacional","Entrá por la RN 3 desde Ushuaia y usá el estacionamiento señalizado del sector.","Dormí en Ushuaia para dedicar el día al parque. Para acampar, elegí un sector habilitado y seguí el registro oficial.","Mantené la visita en los senderos habilitados y reservá tiempo para salir antes del cierre del parque."],
      en: ["National park sector","Enter from Ushuaia on RN 3 and use the sector’s designated car park.","Base yourself in Ushuaia for a park day. For camping, use an approved area and follow the official registration process.","Stay on authorised trails and leave enough time to exit before the park closes."],
      zh: ["国家公园片区","从乌斯怀亚沿 3 号国道入园，把车停在这一片区的指定停车区。","可住乌斯怀亚，留一整天给国家公园。露营请选择开放营地并按公园要求登记。","沿开放步道游览，并为闭园前离开预留时间。"],
      it: ["Settore del parco nazionale","Entra da Ushuaia sulla RN 3 e usa il parcheggio segnalato del settore.","Fai base a Ushuaia per dedicare una giornata al parco. Per il campeggio scegli un’area autorizzata e segui la procedura di registrazione.","Rimani sui sentieri aperti e lascia abbastanza tempo per uscire prima della chiusura."],
      de: ["Bereich im Nationalpark","Fahre von Ushuaia über die RN 3 hinein und nutze den ausgeschilderten Parkplatz.","Übernachte in Ushuaia für einen Tagesausflug in den Park. Nutze beim Zelten zugelassene Plätze und melde dich wie vorgeschrieben an.","Bleib auf freigegebenen Wegen und plane Zeit bis zum Verlassen des Parks vor der Schließung ein."],
    },
  },
  {
    kind: "boat",
    slugs: ["faro-les-eclaireurs","isla-martillo","islas-bridges"],
    copy: {
      es: ["Excursión marítima","Usá el muelle indicado en la reserva. Guardá el nombre del operador junto con el de la isla o el faro.","El centro de Ushuaia facilita llegar al puerto; para Isla Martillo, revisá si la reserva incluye traslado al embarque.","Separá la hora de presentación de la hora de salida y seguí las instrucciones de la tripulación."],
      en: ["Boat excursion","Use the pier on your booking. Save the operator’s name alongside the destination.","Central Ushuaia is convenient for the port. For Martillo Island, check whether the booking includes transfer to the departure point.","Note the check-in time separately from departure and follow the crew’s instructions."],
      zh: ["海峡游船","以预订凭证上的码头为准，把运营商名称和目的地一起存下来。","住乌斯怀亚市中心方便到港口。去马蒂略岛时，留意预订是否含到登船点的接送。","把报到时间和开船时间分别记下来，并按船员指引行动。"],
      it: ["Escursione in battello","Usa il molo indicato nella prenotazione e annota il nome dell’operatore insieme alla destinazione.","Il centro di Ushuaia è comodo per il porto. Per Isla Martillo verifica se il trasferimento all’imbarco è compreso.","Distingui l’orario di presentazione da quello di partenza e segui le istruzioni dell’equipaggio."],
      de: ["Bootsausflug","Nutze den Anleger auf der Buchung und speichere den Namen des Betreibers zusammen mit dem Ziel.","Das Zentrum von Ushuaia liegt günstig zum Hafen. Prüfe für Isla Martillo, ob der Transfer zur Anlegestelle enthalten ist.","Merke dir Meldezeit und Abfahrt getrennt und folge den Anweisungen der Besatzung."],
    },
  },
  {
    kind: "trail",
    slugs: ["glaciar-martial","laguna-esmeralda","cascada-velo-de-novia","laguna-turquesa","glaciar-vinciguerra","laguna-del-caminante","cerro-alarken"],
    copy: {
      es: ["Sendero de naturaleza","Navegá hasta el acceso de la senda y acordá el regreso desde ese punto, antes de empezar a caminar.","Hacé base en Ushuaia y prepará la mochila y el transporte la tarde anterior.","Fijá una hora de regreso antes de salir y seguí la senda marcada."],
      en: ["Nature trail","Navigate to the trailhead and arrange your ride back from that point before setting off.","Base yourself in Ushuaia and organise your pack and transport the day before.","Set a turnaround time before leaving and follow the marked path."],
      zh: ["自然步道","导航到步道入口，出发前先安排好从入口返程的交通。","可住在乌斯怀亚，前一天下午备好背包并安排交通。","出发前定下折返时间，沿有标记的步道行走。"],
      it: ["Sentiero nella natura","Raggiungi l’imbocco del sentiero e organizza il rientro da lì prima di partire a piedi.","Fai base a Ushuaia e prepara zaino e trasporto il giorno prima.","Fissa un orario per tornare indietro e segui il sentiero segnalato."],
      de: ["Naturwanderweg","Navigiere zum Einstieg und organisiere vor dem Aufbruch die Rückfahrt von dort.","Übernachte in Ushuaia und bereite Rucksack und Transport am Vortag vor.","Lege eine Umkehrzeit fest und bleib auf dem markierten Weg."],
    },
  },
  {
    kind: "operator",
    slugs: ["tren-del-fin-del-mundo","estancia-harberton","cerro-castor"],
    copy: {
      es: ["Visita con operador","Guardá el punto de encuentro del operador y seguí la ruta indicada en tu reserva.","Usá Ushuaia como base y coordiná el transporte con el primer horario reservado.","Llevá a mano la reserva y revisá qué servicios cubre antes de contratar extras."],
      en: ["Operator-run visit","Save the operator’s meeting point and follow the route on your booking.","Use Ushuaia as a base and coordinate transport with your first booked time slot.","Keep your booking handy and check what it covers before paying for extras."],
      zh: ["运营方安排的游览","保存运营方集合点，按预约凭证上的路线前往。","以乌斯怀亚为住宿基地，按最早预订的时段安排交通。","把预约凭证放在手边，另外付款前先看预订已包含哪些服务。"],
      it: ["Visita con operatore","Salva il punto d’incontro e segui il percorso indicato nella prenotazione.","Fai base a Ushuaia e coordina il trasporto con il primo orario prenotato.","Tieni a portata la prenotazione e verifica cosa comprende prima di acquistare extra."],
      de: ["Besuch mit Betreiber","Speichere den Treffpunkt und folge der Anfahrt auf deiner Buchung.","Nutze Ushuaia als Ausgangsort und stimme den Transport auf den ersten gebuchten Termin ab.","Halte die Buchung bereit und prüfe die enthaltenen Leistungen vor weiteren Ausgaben."],
    },
  },
  {
    kind: "drive",
    slugs: ["playa-larga","paso-garibaldi","lago-escondido","lago-fagnano","cabo-san-pablo"],
    copy: {
      es: ["Paseo por carretera","Guardá el acceso público de esta página como destino; estacioná antes de continuar a pie.","Para el paseo costero cercano, quedate en Ushuaia. Para explorar el extremo oriental del Fagnano, Tolhuin permite repartir la ruta en dos días.","Descargá el mapa de la ruta y definí dónde termina la etapa antes de salir."],
      en: ["Roadside outing","Save the public access on this page as your destination. Park before continuing on foot.","Stay in Ushuaia for the nearby coast. For the eastern end of Lake Fagnano, a night in Tolhuin can split the drive over two days.","Download the route map and set the end point of the day’s drive before leaving."],
      zh: ["自驾游览","将本页公共入口存作目的地，停车后再步行游览。","游览乌斯怀亚近郊海岸可住市区。若要深入法尼亚诺湖东端，可以住托尔温，把车程分成两天。","出发前下载路线地图，并确定当天行程的终点。"],
      it: ["Escursione su strada","Salva come meta l’accesso pubblico di questa pagina e parcheggia prima di proseguire a piedi.","Alloggia a Ushuaia per la costa vicina. Per l’estremità orientale del Fagnano, una notte a Tolhuin divide il viaggio in due giorni.","Scarica la mappa stradale e decidi dove termina la tappa prima di partire."],
      de: ["Ausflug mit dem Auto","Speichere den öffentlichen Zugang dieser Seite als Ziel. Parke, bevor du zu Fuß weitergehst.","Für die nahe Küste eignet sich Ushuaia. Für das Ostende des Fagnano-Sees lässt sich die Fahrt mit einer Nacht in Tolhuin aufteilen.","Lade die Straßenkarte herunter und lege das Ende der Tagesetappe vor der Abfahrt fest."],
    },
  },
];

type Admission = {
  slugs: string[];
  schedule: string;
  tickets: string;
  copy: Record<Locale, [hours: string, price: string, tip: string]>;
};

const park = 'https://www.argentina.gob.ar/parquesnacionales/patagonia-austral/parque-nacional-tierra-del-fuego';

export const admission: Admission[] = [
  {
    slugs: ['lago-acigami', 'bahia-lapataia', 'ensenada-zaratiegui'],
    schedule: park + '/horarios-como-llegar',
    tickets: park + '/tarifas',
    copy: {
      es: ['Diciembre–febrero, 08:00–21:00. Marzo, octubre y noviembre, 08:00–20:00. Abril–septiembre, 09:00–18:00.', 'Tarifa general del parque: ARS 40.000 desde junio de 2026. La tabla oficial incluye descuentos y exenciones.', 'Comprá la entrada del parque, que cubre el acceso al sector durante la visita.'],
      en: ['December–February, 08:00–21:00. March, October and November, 08:00–20:00. April–September, 09:00–18:00.', 'General park admission is ARS 40,000 from June 2026. The official tariff lists discounts and exemptions.', 'Buy park admission, which covers access to this sector during your visit.'],
      zh: ['12 月至 2 月 08:00–21:00。3 月、10 月和 11 月 08:00–20:00。4 月至 9 月 09:00–18:00。', '自 2026 年 6 月起，国家公园普通票为 40,000 阿根廷比索。优惠及免票条件见官方票价表。', '购买国家公园入园票，即可在本次游览中进入这一片区。'],
      it: ['Dicembre–febbraio, 08:00–21:00. Marzo, ottobre e novembre, 08:00–20:00. Aprile–settembre, 09:00–18:00.', 'Ingresso ordinario al parco: 40.000 ARS da giugno 2026. Il tariffario ufficiale indica riduzioni ed esenzioni.', 'Acquista l’ingresso al parco, che comprende l’accesso a questo settore durante la visita.'],
      de: ['Dezember–Februar 08:00–21:00 Uhr. März, Oktober und November 08:00–20:00 Uhr. April–September 09:00–18:00 Uhr.', 'Regulärer Parkeintritt ab Juni 2026: 40.000 ARS. Die offizielle Preisliste nennt Ermäßigungen und Befreiungen.', 'Kaufe den Parkeintritt. Er umfasst den Zugang zu diesem Bereich während des Besuchs.'],
    },
  },
  {
    slugs: ['museo-maritimo-y-presidio'],
    schedule: 'https://museomaritimo.com/readme',
    tickets: 'https://museomaritimo.com/readme',
    copy: {
      es: ['Horario habitual: todos los días de 10:00 a 20:00, último ingreso 19:30. El museo publica excepciones por festivos.', 'Adultos: ARS 50.000 desde octubre de 2026. Menores de 12 años acompañados ingresan gratis.', 'Comprá en la boletería del museo, en Yaganes y Gobernador Paz.'],
      en: ['Regular hours are daily 10:00–20:00, last entry 19:30. The museum lists holiday exceptions.', 'Adults: ARS 50,000 from October 2026. Accompanied children under 12 enter free.', 'Buy tickets at the museum box office at Yaganes and Gobernador Paz.'],
      zh: ['常规每天 10:00–20:00，19:30 停止入场。节日安排见博物馆公告。', '自 2026 年 10 月起成人票为 50,000 阿根廷比索。由成人陪同的未满 12 岁儿童免费。', '在亚加内斯街与戈韦尔纳多尔·帕斯街交会处的博物馆售票处买票。'],
      it: ['Orario ordinario ogni giorno 10:00–20:00, ultimo ingresso 19:30. Il museo pubblica le variazioni festive.', 'Adulti: 50.000 ARS da ottobre 2026. I minori di 12 anni accompagnati entrano gratis.', 'Acquista alla biglietteria del museo tra Yaganes e Gobernador Paz.'],
      de: ['Regulär täglich 10:00–20:00 Uhr, letzter Einlass 19:30 Uhr. Feiertagsabweichungen stehen auf der Museumsseite.', 'Erwachsene: 50.000 ARS ab Oktober 2026. Kinder unter 12 Jahren in Begleitung haben freien Eintritt.', 'Kaufe die Karten an der Museumskasse an der Ecke Yaganes und Gobernador Paz.'],
    },
  },
  {
    slugs: ['museo-del-fin-del-mundo'],
    schedule: 'https://mfm.tierradelfuego.gob.ar/',
    tickets: 'https://mfm.tierradelfuego.gob.ar/',
    copy: {
      es: ['Lunes a viernes 10:00–19:00, sábado 13:00–19:00. Domingos y feriados cerrado.', 'Desde octubre de 2026: extranjeros ARS 11.000, argentinos ARS 5.500. Residentes provinciales, gratis.', 'Pagá con un medio digital. El ticket permite visitar las dos sedes durante tres días.'],
      en: ['Monday–Friday 10:00–19:00, Saturday 13:00–19:00. Closed Sundays and public holidays.', 'From October 2026: foreign visitors ARS 11,000, Argentine visitors ARS 5,500. Provincial residents enter free.', 'Pay digitally. One ticket covers both branches for three days.'],
      zh: ['周一至周五 10:00–19:00，周六 13:00–19:00。周日及公共假日闭馆。', '自 2026 年 10 月起，外国游客 11,000 阿根廷比索，阿根廷游客 5,500 比索。火地岛省居民免费。', '使用电子支付。一张票三天内可参观两处馆址。'],
      it: ['Lunedì–venerdì 10:00–19:00, sabato 13:00–19:00. Chiuso la domenica e nei festivi.', 'Da ottobre 2026: stranieri 11.000 ARS, argentini 5.500 ARS. Ingresso gratuito per i residenti della provincia.', 'Paga con un mezzo digitale. Un biglietto vale tre giorni per entrambe le sedi.'],
      de: ['Montag–Freitag 10:00–19:00 Uhr, Samstag 13:00–19:00 Uhr. Sonntags und feiertags geschlossen.', 'Ab Oktober 2026: ausländische Gäste 11.000 ARS, argentinische Gäste 5.500 ARS. Einwohner der Provinz haben freien Eintritt.', 'Bezahle digital. Ein Ticket gilt drei Tage für beide Standorte.'],
    },
  },
  {
    slugs: ['espacio-pensar-malvinas'],
    schedule: 'https://turismoushuaia.com/prestador/espacio-pensar-malvinas/',
    tickets: 'https://turismoushuaia.com/prestador/espacio-pensar-malvinas/',
    copy: {
      es: ['Lunes a viernes 10:00–17:00. Cerrado en feriados y asuetos administrativos.', 'Entrada gratuita y visitas guiadas gratuitas.', 'Para organizar una visita en grupo, usá el contacto de la ficha municipal.'],
      en: ['Monday–Friday 10:00–17:00. Closed on public and administrative holidays.', 'Free admission and free guided visits.', 'For a group visit, use the contact in the city tourism listing.'],
      zh: ['周一至周五 10:00–17:00。公共假日和行政休假日闭馆。', '免费入场，导览免费。', '团队参观可通过市旅游局页面上的联系方式安排。'],
      it: ['Lunedì–venerdì 10:00–17:00. Chiuso nei festivi e nelle giornate di chiusura amministrativa.', 'Ingresso e visite guidate gratuiti.', 'Per i gruppi, usa il contatto nella scheda turistica comunale.'],
      de: ['Montag–Freitag 10:00–17:00 Uhr. An Feiertagen und Schließtagen der Verwaltung geschlossen.', 'Eintritt und Führungen sind kostenlos.', 'Gruppen nutzen die Kontaktangaben des städtischen Tourismusbüros.'],
    },
  },
];

export const visitTips: Record<string, Record<Locale, string>> = {
  "casa-beban": { es: "Empezá por la fachada exterior y guardá el interior para el horario de exposiciones.", en: "Start with the exterior and save the interior for exhibition hours.", zh: "先看木屋外观，按展览开放时段再入内。", it: "Inizia dalla facciata e visita l’interno durante l’apertura delle mostre.", de: "Beginne draußen und besuche das Innere während der Ausstellungszeiten." },
  "bahia-encerrada": { es: "Para observar aves, empezá por el mirador antes de recorrer el borde de la bahía.", en: "Start at the lookout for birdwatching before following the shoreline.", zh: "先到观景台观鸟，再沿湾岸走一段。", it: "Per osservare gli uccelli inizia dal belvedere, poi segui la riva.", de: "Beginne zur Vogelbeobachtung am Aussichtspunkt und folge danach dem Ufer." },
  "museo-maritimo-y-presidio": { es: "Si vas con poco tiempo, empezá por el pabellón histórico; elegí después las salas marítimas que más te interesen.", en: "If time is short, start in the historic prison wing and pick your preferred maritime galleries afterwards.", zh: "时间有限的话，先走历史监区，再挑感兴趣的海事展厅。", it: "Con poco tempo inizia dal padiglione storico e scegli poi le sale marittime che ti interessano.", de: "Bei wenig Zeit beginne im historischen Gefängnisflügel und wähle danach die maritimen Säle aus." },
  "faro-les-eclaireurs": { es: "Al reservar, buscá una salida que nombre expresamente Les Éclaireurs y prepará la foto para hacerla desde cubierta.", en: "Book a sailing that names Les Éclaireurs and plan to photograph it from the deck.", zh: "预订时选明确经过这座灯塔的航线，准备从甲板取景。", it: "Prenota un giro che indichi Les Éclaireurs e prepara la foto dal ponte.", de: "Buche eine Fahrt mit Les Éclaireurs im Programm und plane das Foto vom Deck." },
  "museo-del-fin-del-mundo": { es: "Marcá Maipú 173 como primera parada y Maipú 465 como segunda si querés recorrer las dos sedes.", en: "Save Maipú 173 as your first stop and Maipú 465 as your second to visit both sites.", zh: "想走两处馆址，先存迈普大道 173 号，再存 465 号。", it: "Segna Maipú 173 come prima tappa e Maipú 465 come seconda per vedere entrambe le sedi.", de: "Speichere Maipú 173 als erste und Maipú 465 als zweite Station für beide Häuser." },
  "espacio-pensar-malvinas": { es: "Reservá el interior para un día de semana y recorré también a pie la plaza conmemorativa.", en: "Plan the indoor visit on a weekday and walk through the memorial square as part of the same stop.", zh: "把入馆安排在工作日，同一站也步行看看旁边的纪念广场。", it: "Visita l’interno in un giorno feriale e percorri a piedi anche la piazza commemorativa.", de: "Plane den Innenbesuch werktags und gehe bei derselben Station über den Gedenkplatz." },
  "glaciar-martial": { es: "Usá el Mirador de los Coihues como punto intermedio y decidí allí cuánto más querés caminar.", en: "Use the Coihues lookout as an intermediate stop and decide there how far to continue.", zh: "把 Coihues 观景台作为中途站，再决定还要走多远。", it: "Usa il belvedere dei Coihues come tappa intermedia e decidi lì se continuare.", de: "Nutze den Mirador de los Coihues als Zwischenziel und entscheide dort über den weiteren Weg." },
  "laguna-esmeralda": { es: "Reservá tiempo para los 9 km de ida y vuelta y no cuentes la pausa en la laguna como tiempo de marcha.", en: "Allow time for the 9 km return walk and budget separately for a stop at the lake.", zh: "按约 9 公里往返留足徒步时间，湖边停留另计。", it: "Prevedi tempo per i 9 km complessivi e aggiungi separatamente la sosta al lago.", de: "Plane Zeit für rund 9 km hin und zurück sowie eine zusätzliche Pause am See ein." },
  "paseo-de-artesanos": { es: "Si vas a comprar, completá primero el recorrido de los puestos antes de elegir la pieza.", en: "If shopping, browse the stalls first before choosing a piece.", zh: "如要买手工艺品，先看完各摊再挑选。", it: "Se vuoi acquistare, visita prima tutti i banchi e poi scegli il pezzo.", de: "Sieh dir beim Einkauf zuerst die Stände an und wähle danach ein Stück." },
  "tren-del-fin-del-mundo": { es: "Antes de subir, distinguí la hora del tren de tu traslado de regreso desde el parque.", en: "Before boarding, distinguish your train time from your return transport from the park.", zh: "登车前分别确认火车时刻和从公园返程的交通。", it: "Prima di salire, distingui l’orario del treno da quello del rientro dal parco.", de: "Unterscheide vor dem Einsteigen Zugzeit und Rückfahrt aus dem Park." },
  "cascada-velo-de-novia": { es: "Al programar la caminata, identificá el acceso sobre la RN 3 antes de salir de la ciudad.", en: "Identify the RN 3 trail entrance before leaving town for the walk.", zh: "离开市区前先在地图上找好 3 号国道旁的步道入口。", it: "Individua l’accesso sulla RN 3 prima di uscire dalla città.", de: "Suche den Einstieg an der RN 3, bevor du die Stadt verlässt." },
  "estancia-harberton": { es: "Guardá por separado la reserva de la estancia y la de cualquier navegación que sumes al día.", en: "Keep your ranch booking separate from any boat booking you add to the day.", zh: "分别保存庄园预约和另行安排的游船预订。", it: "Tieni separata la prenotazione della tenuta da quella di un’eventuale navigazione.", de: "Halte Buchung des Landguts und Buchung einer zusätzlichen Bootsfahrt getrennt bereit." },
  "lago-acigami": { es: "Programá la orilla del lago como una parada distinta de los miradores costeros del Beagle.", en: "Treat the lakeshore as a separate stop from the Beagle Channel viewpoints.", zh: "把湖岸和比格尔海峡的观景点分开安排。", it: "Considera la riva del lago una tappa distinta dai belvedere sul Beagle.", de: "Plane das Seeufer als eigene Station neben den Aussichtspunkten am Beagle-Kanal." },
  "bahia-lapataia": { es: "Dejá tiempo para caminar hasta la pasarela después de la foto en el final de la RN 3.", en: "Leave time for the boardwalk after photographing the RN 3 endpoint.", zh: "拍完 3 号国道终点牌后，留些时间走到木栈道。", it: "Lascia tempo per la passerella dopo la foto al termine della RN 3.", de: "Plane nach dem Foto am Ende der RN 3 Zeit für den Holzsteg ein." },
  "ensenada-zaratiegui": { es: "Elegí entre una visita corta al embarcadero y una salida más larga por la Senda Costera antes de entrar al parque.", en: "Before entering the park, choose a short jetty visit or a longer walk on Senda Costera.", zh: "入园前决定只短暂停留码头，还是加走较长的滨海步道。", it: "Prima di entrare nel parco scegli una breve sosta al pontile o un giro più lungo sulla Senda Costera.", de: "Entscheide vor der Einfahrt zwischen einem kurzen Besuch am Anleger und einer längeren Wanderung auf dem Küstenweg." },
  "isla-martillo": { es: "Preguntá al operador si la observación se hace desde el barco o incluye desembarco antes de elegir la excursión.", en: "Ask whether penguin viewing is from the boat or includes landing before choosing a trip.", zh: "选行程前先问清从船上看企鹅还是包含登岛。", it: "Prima di scegliere chiedi se i pinguini si osservano dalla barca o se è incluso lo sbarco.", de: "Frage vor der Buchung, ob die Pinguine vom Boot aus beobachtet werden oder ein Landgang enthalten ist." },
  "islas-bridges": { es: "Buscá el itinerario que menciona caminata en las islas; cada modalidad tiene un recorrido distinto.", en: "Look for an itinerary that specifically includes an island walk, since the routes differ by option.", zh: "找明确包含岛上步行的行程，不同航线的安排有差别。", it: "Cerca l’itinerario che include una passeggiata sulle isole; le diverse opzioni hanno percorsi diversi.", de: "Wähle ein Programm mit ausdrücklich genannter Inselwanderung, da sich die Routen unterscheiden." },
  "cerro-castor": { es: "Juntá en una sola parada en la base el retiro del pase y del equipo antes de subir a los remontes.", en: "Collect your pass and equipment in one stop at the base before heading to the lifts.", zh: "上缆车前在山脚一次办好取雪票和领取器材。", it: "Ritira pass e attrezzatura in un’unica sosta alla base prima degli impianti.", de: "Hole Pass und Ausrüstung gemeinsam an der Talstation ab, bevor du zu den Liften gehst." },
  "laguna-turquesa": { es: "Guardá el acceso de Laguna Turquesa antes de salir; es una salida distinta de Laguna Esmeralda.", en: "Save the Laguna Turquesa trailhead before leaving. It is a separate outing from Laguna Esmeralda.", zh: "出发前存好绿松石湖步道入口。这和翡翠湖是两条不同的行程。", it: "Salva l’accesso di Laguna Turquesa prima di partire. È un’escursione distinta da Laguna Esmeralda.", de: "Speichere den Einstieg zur Laguna Turquesa vorher. Die Laguna Esmeralda ist ein eigener Ausflug." },
  "playa-larga": { es: "Elegí un tramo de orilla como punto de regreso para ajustar la duración del paseo.", en: "Choose a turnaround point along the shore to control the length of the walk.", zh: "在岸边先定个折返点，方便控制步行时间。", it: "Scegli un punto di ritorno lungo la riva per regolare la durata della passeggiata.", de: "Wähle einen Umkehrpunkt am Ufer, um die Länge des Spaziergangs zu bestimmen." },
  "cerro-alarken": { es: "Empezá por un circuito claro desde el acceso y reservá una parada en el mirador antes de volver al bosque.", en: "Choose a marked loop from the entrance and pause at the viewpoint before returning to the forest.", zh: "从入口选一条标记清楚的环线，到观景台停一会儿再回到林中。", it: "Scegli un anello segnalato dall’accesso e fermati al belvedere prima di tornare nel bosco.", de: "Wähle einen markierten Rundweg und halte vor dem Rückweg in den Wald am Aussichtspunkt an." },
  "paso-garibaldi": { es: "Programá la parada en la plataforma como una visita propia y continuá al lago en otra etapa.", en: "Plan the platform as its own stop and visit the lake on another leg of the drive.", zh: "把观景平台作为单独一站，湖岸安排在另一段车程。", it: "Programma la piattaforma come tappa a sé e continua verso il lago in una seconda tappa.", de: "Plane die Plattform als eigene Station und besuche den See in einer weiteren Etappe." },
  "lago-escondido": { es: "Guardá como destino el acceso público al agua; el mirador de Garibaldi es otra parada.", en: "Save the public shore access as your destination. The Garibaldi lookout is a separate stop.", zh: "把公共岸线入口存作目的地，加里波第观景台另外安排。", it: "Salva come meta l’accesso pubblico all’acqua. Il belvedere Garibaldi è un’altra tappa.", de: "Speichere den öffentlichen Uferzugang als Ziel. Der Garibaldi-Aussichtspunkt ist eine eigene Station." },
  "lago-fagnano": { es: "Usá Tolhuin como referencia de llegada para visitar la cabecera oriental, junto con el nombre del lago.", en: "Use Tolhuin alongside the lake name when navigating to the eastern end.", zh: "要去湖的东端，导航时把托尔温和湖名一起输入。", it: "Usa Tolhuin insieme al nome del lago per raggiungere l’estremità orientale.", de: "Nutze Tolhuin zusammen mit dem Namen des Sees als Ziel für das Ostende." },
  "cabo-san-pablo": { es: "Separá la parada frente al Desdémona de la vista hacia el faro para recorrer el cabo con tiempo.", en: "Allow separate stops for the Desdémona and the lighthouse view so you have time for both.", zh: "把船骸和望灯塔安排成两处停留点，两边都留时间。", it: "Separa la sosta al Desdémona dalla vista del faro per visitare il capo con calma.", de: "Plane für die Desdémona und den Blick zum Leuchtturm getrennte Stopps ein." },
  "plaza-civica": { es: "Antes de volver a Maipú, aprovechá la cercanía del mercado artesanal para continuar el paseo a pie.", en: "Before returning to Maipú, continue on foot to the nearby artisan market.", zh: "回到迈普大道前，可步行接着去紧邻的手工艺市场。", it: "Prima di tornare a Maipú prosegui a piedi fino al vicino mercato artigianale.", de: "Gehe vor der Rückkehr zur Maipú zu Fuß zum benachbarten Kunsthandwerksmarkt." },
  "iglesia-merced": { es: "Si coincidís con una celebración, reservá la visita para el exterior y observá la fachada desde San Martín.", en: "If a service is under way, enjoy the exterior and view the façade from San Martín.", zh: "遇到礼拜时就在室外参观，从圣马丁大道看立面。", it: "Durante una celebrazione resta all’esterno e osserva la facciata da San Martín.", de: "Findet ein Gottesdienst statt, bleib draußen und betrachte die Fassade von der San Martín." },
  "casa-pena": { es: "Hacé la parada desde el paso público y continuá hacia Casa Beban para comparar las dos fachadas.", en: "Make this a stop from the public walkway, then continue to Casa Beban to compare the façades.", zh: "从公共步道看佩纳故居，再去贝班故居对照两座房子的立面。", it: "Fermati dal percorso pubblico e prosegui verso Casa Beban per confrontare le facciate.", de: "Halte am öffentlichen Weg und gehe weiter zum Casa Beban, um die Fassaden zu vergleichen." },
  "parque-yatana": { es: "Desde la costanera, reservá tiempo para subir al cruce de Magallanes y 25 de Mayo.", en: "From the waterfront, allow time to walk uphill to Magallanes and 25 de Mayo.", zh: "从海滨出发，要为走上麦哲伦大道与五月二十五日街路口留时间。", it: "Dal lungomare calcola il tempo per risalire all’incrocio di Magallanes e 25 de Mayo.", de: "Plane vom Ufer Zeit für den Anstieg zur Kreuzung Magallanes und 25 de Mayo ein." },
  "glaciar-vinciguerra": { es: "Usá la Laguna de los Témpanos como destino previsto de la caminata y dejá tiempo para el regreso a Andorra.", en: "Set Laguna de los Témpanos as the hiking destination and allow time to return to Andorra.", zh: "把浮冰湖作为徒步目的地，为回到安道尔入口留足时间。", it: "Scegli Laguna de los Témpanos come meta e lascia tempo per tornare ad Andorra.", de: "Plane die Laguna de los Témpanos als Wanderziel und genug Zeit für die Rückkehr nach Andorra ein." },
  "laguna-del-caminante": { es: "Reservá la jornada para este recorrido y elegí el mismo acceso de ida y vuelta al planificar el traslado.", en: "Set aside the day for this hike and use the same trailhead for drop-off and pick-up when planning transport.", zh: "留一整天走这条线。预订接送时，把往返集合点设在同一个步道入口。", it: "Dedica la giornata a questa escursione e scegli lo stesso accesso per andata e ritorno quando organizzi il trasporto.", de: "Plane den Tag für die Wanderung ein und nutze denselben Einstieg für Hin- und Rückfahrt." },
};
