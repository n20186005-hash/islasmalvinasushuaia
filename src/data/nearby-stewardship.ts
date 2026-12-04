import type { Locale } from '../i18n/config';

export const stewardship: { slugs: string[]; source: string; copy: Record<Locale, string> }[] = [
  {
    slugs: ["casa-beban","espacio-pensar-malvinas","paseo-de-artesanos","casa-pena"],
    source: "https://www.ushuaia.gob.ar/cultura-educacion",
    copy: {
      es: "La Secretaría de Cultura y Educación de la Municipalidad de Ushuaia incluye este lugar en su red cultural.",
      en: "Ushuaia City Council’s Culture and Education Department lists this site in its cultural network.",
      zh: "乌斯怀亚市政府文化与教育秘书处将这里列入市属文化场所名录。",
      it: "La segreteria comunale per la cultura e l’istruzione di Ushuaia include il luogo nella propria rete culturale.",
      de: "Das Kultur- und Bildungsamt der Stadt Ushuaia führt den Ort in seinem Kulturangebot.",
    },
  },
  {
    slugs: ["bahia-encerrada"],
    source: "https://www.ushuaia.gob.ar/bahia-encerrada",
    copy: {
      es: "La Municipalidad de Ushuaia aplica y controla el plan de manejo de la reserva.",
      en: "The Municipality of Ushuaia implements and oversees the reserve’s management plan.",
      zh: "乌斯怀亚市政府是保护区管理规划的执行和监督机构。",
      it: "Il Comune di Ushuaia attua e supervisiona il piano di gestione della riserva.",
      de: "Die Stadt Ushuaia setzt den Managementplan des Schutzgebiets um und überwacht ihn.",
    },
  },
  {
    slugs: ["bahia-lapataia","ensenada-zaratiegui","lago-acigami"],
    source: "https://www.argentina.gob.ar/parquesnacionales/patagonia-austral/parque-nacional-tierra-del-fuego/actividades",
    copy: {
      es: "La Administración de Parques Nacionales gestiona este sector del Parque Nacional Tierra del Fuego.",
      en: "Argentina’s National Parks Administration manages this sector of Tierra del Fuego National Park.",
      zh: "这里是火地岛国家公园的一部分，由阿根廷国家公园管理局管理。",
      it: "L’amministrazione argentina dei parchi nazionali gestisce questo settore del Parco nazionale della Terra del Fuoco.",
      de: "Die argentinische Nationalparkverwaltung betreut diesen Bereich des Nationalparks Feuerland.",
    },
  },
  {
    slugs: ["playa-larga"],
    source: "https://ampargentina.org/areas/playa-larga/",
    copy: {
      es: "La Secretaría de Ambiente de Tierra del Fuego es la autoridad de aplicación de esta reserva.",
      en: "Tierra del Fuego’s Environment Secretariat is the authority responsible for implementing the reserve’s regulations.",
      zh: "火地岛省环境秘书处是这处保护区的主管机构。",
      it: "La segreteria per l’ambiente della Terra del Fuoco è l’autorità responsabile della normativa della riserva.",
      de: "Das Umweltsekretariat Feuerlands ist die zuständige Behörde für die Vorschriften des Schutzgebiets.",
    },
  },
  {
    slugs: ["parque-yatana"],
    source: "https://www.ushuaia.gob.ar/cultura-educacion",
    copy: {
      es: "La Municipalidad identifica a la Asociación Cultivar como la organización vinculada al Bosque Yatana.",
      en: "Ushuaia City Council identifies Asociación Cultivar as the organisation associated with Yatana Forest.",
      zh: "乌斯怀亚市政府的文化名录将亚塔纳森林列为 Asociación Cultivar 相关场所。",
      it: "Il Comune di Ushuaia indica l’Asociación Cultivar come organizzazione legata al Bosco Yatana.",
      de: "Die Stadt Ushuaia nennt die Asociación Cultivar als Organisation des Yatana-Waldes.",
    },
  },
  {
    slugs: ["cerro-castor"],
    source: "https://www.cerrocastor.com/",
    copy: {
      es: "Cerro Castor opera el centro de esquí y publica la información de sus remontes y pases.",
      en: "Cerro Castor operates the ski resort and publishes information on its lifts and passes.",
      zh: "卡斯托尔山滑雪场由 Cerro Castor 运营，缆车及雪票信息由其发布。",
      it: "Cerro Castor gestisce il centro sciistico e pubblica le informazioni su impianti e pass.",
      de: "Cerro Castor betreibt das Skigebiet und veröffentlicht Informationen über Lifte und Pässe.",
    },
  },
  {
    slugs: ["cerro-alarken"],
    source: "https://www.alarken.ar/",
    copy: {
      es: "Alarkén S.A. creó la reserva natural privada de Cerro Alarkén.",
      en: "Alarkén S.A. established the private Cerro Alarkén Nature Reserve.",
      zh: "阿拉尔肯山私人自然保护区由 Alarkén S.A. 建立。",
      it: "Alarkén S.A. ha istituito la riserva naturale privata Cerro Alarkén.",
      de: "Alarkén S.A. hat das private Naturschutzgebiet Cerro Alarkén eingerichtet.",
    },
  },
  {
    slugs: ["iglesia-merced"],
    source: "https://www.diocesisriogallegos.org/parroquias",
    copy: {
      es: "La parroquia de Nuestra Señora de la Merced pertenece a la diócesis de Río Gallegos.",
      en: "Our Lady of Mercy Parish belongs to the Diocese of Río Gallegos.",
      zh: "仁慈圣母堂区隶属里奥加列戈斯教区。",
      it: "La parrocchia di Nostra Signora della Mercede appartiene alla diocesi di Río Gallegos.",
      de: "Die Pfarrei Unserer Lieben Frau der Barmherzigkeit gehört zum Bistum Río Gallegos.",
    },
  },
  {
    slugs: ['glaciar-martial', 'laguna-esmeralda', 'cascada-velo-de-novia', 'glaciar-vinciguerra'],
    source: 'https://infuetur.gob.ar/noticias/2693',
    copy: {
      es: 'El Instituto Fueguino de Turismo fiscaliza a los operadores turísticos en este sendero durante sus recorridas de control.',
      en: 'The Tierra del Fuego Tourism Institute inspects tour operators on this trail during its patrols.',
      zh: '火地岛旅游局在这条步道巡查，监督旅游运营方的服务。',
      it: 'L’istituto turistico della Terra del Fuoco controlla gli operatori turistici durante le ispezioni sul sentiero.',
      de: 'Das Tourismusinstitut Feuerlands kontrolliert bei Begehungen des Weges die Tourveranstalter.',
    },
  },
];
