// ツール本体の言語別ページ（検索でそれぞれの言語の人に見つけてもらうため）。
// gen-en.mjs（ページを作る）と gen-tasks.mjs（sitemap.xml を作る）の両方がここを読む。
// ja はサイトの一番上（index.html そのもの）。ほかは index.html から自動で作る（直接編集しない）。
// 言語を足したら index.html の <link rel="alternate" hreflang=…> にも同じ行を足す（gen-en.mjs が足りないと止まる）。
export const SITE = "https://tarkovtaskmap.github.io/";

export const PAGE_LANGS = [
  { code: "ja", hreflang: "ja", dir: "",   // ja のページの題・説明文は index.html に直接書いてある（ogTitle はアプリ用の説明にだけ使う）
    ogTitle: "Tarkov Task Map — タスク目標＆脱出地点マップ" },
  { code: "en", hreflang: "en", dir: "en",
    title: "Tarkov Task Map — Escape from Tarkov task (quest) objectives & extracts on the map",
    desc: "Free Escape from Tarkov map tool: pick your tasks (quests) and see objectives, extracts and transits on the map, plus a pre-raid checklist (keys and items to bring), route, key locations and loot spots. PvP / PvE / Seasonal, no install.",
    ogTitle: "Tarkov Task Map — task objectives & extracts map",
    ogDesc: "Pick your tasks before a raid and see objectives and extracts on the map — plus what to bring, a route, keys and loot spots. PvP / PvE / Seasonal, free, no install." },
  { code: "de", hreflang: "de", dir: "de",
    title: "Tarkov Aufgabenkarte – Questziele & Extraktionen auf der Karte | Tarkov Task Map",
    desc: "Kostenloses Karten-Tool für Escape from Tarkov: Wähle deine Aufgaben (Quests) und sieh Ziele, Extraktionen und Transits auf der Karte – dazu Raid-Check (Schlüssel und Gegenstände zum Mitnehmen), Route, Schlüssel-Orte und Beuteplätze. PvP / PvE / Saison, ohne Installation.",
    ogTitle: "Tarkov Task Map – Aufgabenziele & Extraktionen auf der Karte",
    ogDesc: "Wähle vor dem Raid deine Aufgaben und sieh Ziele und Extraktionen auf der Karte – dazu, was du mitnehmen musst, eine Route, Schlüssel-Orte und Beuteplätze. PvP / PvE / Saison, kostenlos, ohne Installation." },
  { code: "es", hreflang: "es", dir: "es",
    title: "Mapa de misiones de Tarkov – objetivos y extracciones en el mapa | Tarkov Task Map",
    desc: "Herramienta de mapas gratuita para Escape from Tarkov: elige tus misiones (quests) y mira objetivos, extracciones y tránsitos en el mapa, además de una revisión previa (llaves y objetos que llevar), ruta, ubicación de llaves y lugares de botín. PvP / PvE / Temporada, sin instalar nada.",
    ogTitle: "Tarkov Task Map – objetivos de misiones y extracciones en el mapa",
    ogDesc: "Elige tus misiones antes de la incursión y mira objetivos y extracciones en el mapa, además de qué llevar, una ruta, llaves y lugares de botín. PvP / PvE / Temporada, gratis, sin instalar nada." },
  { code: "pt", hreflang: "pt", dir: "pt",
    title: "Mapa de tarefas do Tarkov – objetivos e extrações no mapa | Tarkov Task Map",
    desc: "Ferramenta de mapa gratuita para Escape from Tarkov: escolha suas tarefas (quests) e veja objetivos, extrações e trânsitos no mapa, além da checagem pré-raid (chaves e itens para levar), rota, locais das chaves e locais de loot. PvP / PvE / Sazonal, sem instalar nada.",
    ogTitle: "Tarkov Task Map – objetivos das tarefas e extrações no mapa",
    ogDesc: "Escolha suas tarefas antes da raid e veja objetivos e extrações no mapa, além do que levar, uma rota, chaves e locais de loot. PvP / PvE / Sazonal, grátis, sem instalar nada." },
  { code: "pl", hreflang: "pl", dir: "pl",
    title: "Mapa zadań Tarkov – cele questów i wyjścia na mapie | Tarkov Task Map",
    desc: "Darmowe narzędzie z mapą do Escape from Tarkov: wybierz zadania (questy) i zobacz cele, wyjścia i tranzyty na mapie, a do tego listę przed rajdem (klucze i przedmioty do zabrania), trasę, to, gdzie pasują klucze, oraz miejsca z łupem. PvP / PvE / Sezonowy, bez instalacji.",
    ogTitle: "Tarkov Task Map – cele zadań i wyjścia na mapie",
    ogDesc: "Wybierz zadania przed rajdem i zobacz cele oraz wyjścia na mapie, a do tego, co zabrać, trasę, klucze i miejsca z łupem. PvP / PvE / Sezonowy, za darmo, bez instalacji." },
  { code: "ru", hreflang: "ru", dir: "ru",
    title: "Карта заданий Таркова – цели квестов и выходы на карте | Tarkov Task Map",
    desc: "Бесплатная карта для Escape from Tarkov (Побег из Таркова): выберите задания (квесты) и смотрите цели, выходы и переходы на карте, а также список перед рейдом (ключи и предметы, которые нужно взять), маршрут, где применить ключи, и места лута. PvP / PvE / сезонный режим, без установки.",
    ogTitle: "Tarkov Task Map – цели заданий и выходы на карте",
    ogDesc: "Выберите задания перед рейдом и смотрите цели и выходы на карте, а также что взять с собой, маршрут, ключи и места лута. PvP / PvE / сезонный режим, бесплатно, без установки." },
  { code: "tr", hreflang: "tr", dir: "tr",
    title: "Tarkov Görev Haritası – görev hedefleri ve çıkışlar haritada | Tarkov Task Map",
    desc: "Escape from Tarkov için ücretsiz harita aracı: görevlerini seç; hedefleri, çıkışları ve transitleri haritada gör. Ayrıca baskın öncesi kontrol (götürülecek anahtarlar ve eşyalar), rota, anahtar yerleri ve ganimet noktaları. PvP / PvE / Sezon, kurulum gerektirmez.",
    ogTitle: "Tarkov Task Map – görev hedefleri ve çıkışlar haritada",
    ogDesc: "Baskından önce görevlerini seç, hedefleri ve çıkışları haritada gör; ne götüreceğini, rotayı, anahtarları ve ganimet noktalarını da. PvP / PvE / Sezon, ücretsiz, kurulum yok." },
  { code: "ko", hreflang: "ko", dir: "ko",
    title: "타르코프 퀘스트 맵 – 퀘스트 목표와 탈출구를 지도에서 확인 | Tarkov Task Map",
    desc: "Escape from Tarkov(이스케이프 프롬 타르코프)용 무료 지도 도구: 퀘스트를 고르면 목표·탈출구·지역 이동이 지도에 표시됩니다. 레이드 전 확인(가져갈 열쇠와 아이템), 경로, 열쇠 위치, 루팅 위치도 지원합니다. PvP / PvE / 시즌, 설치 불필요.",
    ogTitle: "Tarkov Task Map – 퀘스트 목표와 탈출구 지도",
    ogDesc: "레이드 전에 퀘스트를 고르고 목표와 탈출구를 지도에서 확인하세요. 가져갈 물건, 경로, 열쇠, 루팅 위치까지. PvP / PvE / 시즌, 무료, 설치 불필요." },
  { code: "zh", hreflang: "zh-Hans", dir: "zh",
    title: "塔科夫任务地图 – 任务目标与撤离点地图 | Tarkov Task Map",
    desc: "免费的《逃离塔科夫》地图工具：选择任务，即可在地图上查看任务目标、撤离点和传送点，还有战前清单（要带的钥匙和物品）、路线、钥匙位置和物资点。支持 PvP / PvE / 赛季，无需安装。",
    ogTitle: "Tarkov Task Map – 任务目标与撤离点地图",
    ogDesc: "战局前选择任务，在地图上查看目标和撤离点，还有要带的物品、路线、钥匙和物资点。支持 PvP / PvE / 赛季，免费，无需安装。" },
];

export const pageUrl = L => SITE + (L.dir ? L.dir + "/" : "");
