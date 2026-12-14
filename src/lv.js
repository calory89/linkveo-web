
// ===================================================================
// Linkveo Vídeos (v8): graba hoteles, gana comisión por cada reserva.
// App en "/" (src/videos.html). El resumidor de YouTube vive en /youtube.
//   GET  /api/lv/me                 usuario, si es creador (18+) y ubicación aproximada (Cloudflare)
//   GET  /api/lv/hotels?bbox=s,w,n,e hoteles de OpenStreetMap (caché por cuadrícula de 0,1°) + nº de vídeos
//   GET  /api/lv/hotels?withvideo=1 hoteles con vídeo en todo el mundo
//   GET  /api/lv/hotel/:id          ficha + vídeos
//   GET  /api/lv/search?q=          buscar ciudad (Nominatim, con caché)
//   PUT  /api/lv/upload?...         sube el vídeo a R2 (verificado por GPS, < 150 m del hotel)
//   PUT  /api/lv/thumb/:id          miniatura JPEG del vídeo
//   PUT  /api/lv/frames/:id         tira JPEG con 3 fotogramas (20/50/80 %) para las etiquetas automáticas (U63)
//   POST /api/lv/view/:id           vista (1 por dispositivo y día)
//   GET  /api/lv/feed               últimos vídeos
//   GET  /api/lv/top                ranking de creadores
//   GET  /api/lv/panel              panel del creador
//   POST /api/lv/creator            18+, condiciones y datos de cobro
//   GET  /api/lv/c/:handle          vídeos de un creador
//   POST /api/lv/lead               formulario de hoteles
//   GET  /api/lv/stats              cifras reales
//   admin: GET /api/lv/admin/videos, POST /api/lv/admin/video, POST /api/lv/admin/booking
//   GET  /media/<key>               vídeo/miniatura desde R2 (con Range para Safari)
//   GET  /go/:videoId               clic a Booking (CJ) atribuido al vídeo
// ===================================================================

const LV_HTML = __LV_HTML__;
const LV_JS = __LV_JS__;
const LV_CSS = __LV_CSS__;
const LV_PATHS = /^\/(?:$|guardados\/?$|siguiendo\/?$|mapa\/?$|explorar-hoteles\/?$|viajeros\/?$|negocios\/?$|creadores\/?$|panel\/?$|moderar\/?$|condiciones\/?$|comparar\/?$|lista\/?$|cadenas\/?$|ayuda\/?$|gana\/?$|gana\/[a-z0-9-]{2,40}\/?$|embajadores\/?$|widget\/?$|mi-negocio\/[nwr]\d{1,14}\/?$|creadores\/empezar\/?$|universidades\/?$|universidades\/kit\/?$|cadena\/[a-z0-9-]{2,30}\/?$|cerca\/?$|cerca\/[a-z0-9-]{3,50}\/?$|prensa\/?$|numeros\/?$|cuanto-se-gana\/?$|transparencia\/?$|estado\/?$|cambios\/?$|privacidad\/?$|cookies\/?$|como-ganamos\/?$|negocios\/condiciones\/?$|negocios\/(?:hoteles|restaurantes|museos|excursiones)\/?$|hotel\/[nwr]\d{1,14}\/?$|grabar\/[nwr]\d{1,14}\/?$|c\/[A-Za-z0-9_.]{3,20}\/?$|v\/[A-Za-z0-9]{8,14}\/?$|sitios\/?$|pais\/?$|pais\/[a-z-]{2,30}\/?$|sitios\/[a-z0-9-]{2,40}\/?$|sitios\/[a-z0-9-]{2,40}\/barrio\/[a-z0-9-]{2,40}\/?$|sitios\/[a-z0-9-]{2,40}\/[a-z-]{3,20}\/?$)/;
// Páginas SEO por ciudad y tipo: /sitios/malaga/restaurantes
const SEO_CITIES = [["malaga", "Málaga", 36.7213, -4.4214], ["madrid", "Madrid", 40.4168, -3.7038], ["barcelona", "Barcelona", 41.3874, 2.1686], ["sevilla", "Sevilla", 37.3891, -5.9845], ["valencia", "Valencia", 39.4699, -0.3763], ["granada", "Granada", 37.1773, -3.5986], ["marbella", "Marbella", 36.5101, -4.8825], ["cordoba", "Córdoba", 37.8882, -4.7794], ["bilbao", "Bilbao", 43.263, -2.935], ["san-sebastian", "San Sebastián", 43.3183, -1.9812], ["palma", "Palma", 39.5696, 2.6502], ["ibiza", "Ibiza", 38.9067, 1.4206], ["las-palmas", "Las Palmas", 28.1235, -15.4363], ["santa-cruz-de-tenerife", "Santa Cruz de Tenerife", 28.4636, -16.2518], ["alicante", "Alicante", 38.3452, -0.481], ["cadiz", "Cádiz", 36.5271, -6.2886], ["lisboa", "Lisboa", 38.7223, -9.1393], ["oporto", "Oporto", 41.1579, -8.6291], ["paris", "París", 48.8566, 2.3522], ["londres", "Londres", 51.5074, -0.1278], ["roma", "Roma", 41.9028, 12.4964], ["milan", "Milán", 45.4642, 9.19], ["florencia", "Florencia", 43.7696, 11.2558], ["venecia", "Venecia", 45.4408, 12.3155], ["amsterdam", "Ámsterdam", 52.3676, 4.9041], ["berlin", "Berlín", 52.52, 13.405], ["copenhague", "Copenhague", 55.6761, 12.5683], ["praga", "Praga", 50.0755, 14.4378], ["viena", "Viena", 48.2082, 16.3738], ["budapest", "Budapest", 47.4979, 19.0402], ["atenas", "Atenas", 37.9838, 23.7275], ["estambul", "Estambul", 41.0082, 28.9784], ["dubai", "Dubái", 25.2048, 55.2708], ["nueva-york", "Nueva York", 40.7128, -74.006], ["miami", "Miami", 25.7617, -80.1918], ["cancun", "Cancún", 21.1619, -86.8515], ["ciudad-de-mexico", "Ciudad de México", 19.4326, -99.1332], ["buenos-aires", "Buenos Aires", -34.6037, -58.3816], ["bogota", "Bogotá", 4.711, -74.0721], ["lima", "Lima", -12.0464, -77.0428], ["bali", "Bali", -8.65, 115.1385], ["bangkok", "Bangkok", 13.7563, 100.5018], ["tokio", "Tokio", 35.6762, 139.6503], ["marrakech", "Marrakech", 31.6295, -7.9811], ["napoles", "Nápoles", 40.8518, 14.2681], ["niza", "Niza", 43.7102, 7.262], ["marsella", "Marsella", 43.2965, 5.3698], ["lyon", "Lyon", 45.764, 4.8357], ["bruselas", "Bruselas", 50.8503, 4.3517], ["munich", "Múnich", 48.1351, 11.582], ["hamburgo", "Hamburgo", 53.5511, 9.9937], ["zurich", "Zúrich", 47.3769, 8.5417], ["ginebra", "Ginebra", 46.2044, 6.1432], ["edimburgo", "Edimburgo", 55.9533, -3.1883], ["dublin", "Dublín", 53.3498, -6.2603], ["estocolmo", "Estocolmo", 59.3293, 18.0686], ["oslo", "Oslo", 59.9139, 10.7522], ["helsinki", "Helsinki", 60.1699, 24.9384], ["varsovia", "Varsovia", 52.2297, 21.0122], ["cracovia", "Cracovia", 50.0647, 19.945], ["dubrovnik", "Dubrovnik", 42.6507, 18.0944], ["split", "Split", 43.5081, 16.4402], ["santorini", "Santorini", 36.4166, 25.4318], ["mykonos", "Mykonos", 37.4467, 25.3289], ["malta", "La Valeta", 35.8989, 14.5146], ["funchal", "Funchal", 32.6669, -16.9241], ["faro", "Faro", 37.0194, -7.9322], ["tallin", "Tallin", 59.437, 24.7536], ["reikiavik", "Reikiavik", 64.1466, -21.9426], ["el-cairo", "El Cairo", 30.0444, 31.2357], ["ciudad-del-cabo", "Ciudad del Cabo", -33.9249, 18.4241], ["zanzibar", "Zanzíbar", -6.1659, 39.2026], ["tel-aviv", "Tel Aviv", 32.0853, 34.7818], ["doha", "Doha", 25.2854, 51.531], ["abu-dabi", "Abu Dabi", 24.4539, 54.3773], ["maldivas", "Malé", 4.1755, 73.5093], ["phuket", "Phuket", 7.8804, 98.3923], ["chiang-mai", "Chiang Mai", 18.7883, 98.9853], ["singapur", "Singapur", 1.3521, 103.8198], ["kuala-lumpur", "Kuala Lumpur", 3.139, 101.6869], ["hanoi", "Hanói", 21.0278, 105.8342], ["ho-chi-minh", "Ho Chi Minh", 10.8231, 106.6297], ["hong-kong", "Hong Kong", 22.3193, 114.1694], ["kioto", "Kioto", 35.0116, 135.7681], ["osaka", "Osaka", 34.6937, 135.5023], ["seul", "Seúl", 37.5665, 126.978], ["shanghai", "Shanghái", 31.2304, 121.4737], ["pekin", "Pekín", 39.9042, 116.4074], ["sidney", "Sídney", -33.8688, 151.2093], ["melbourne", "Melbourne", -37.8136, 144.9631], ["auckland", "Auckland", -36.8485, 174.7633], ["los-angeles", "Los Ángeles", 34.0522, -118.2437], ["san-francisco", "San Francisco", 37.7749, -122.4194], ["las-vegas", "Las Vegas", 36.1699, -115.1398], ["chicago", "Chicago", 41.8781, -87.6298], ["boston", "Boston", 42.3601, -71.0589], ["washington", "Washington", 38.9072, -77.0369], ["orlando", "Orlando", 28.5383, -81.3792], ["toronto", "Toronto", 43.6532, -79.3832], ["montreal", "Montreal", 45.5017, -73.5673], ["vancouver", "Vancouver", 49.2827, -123.1207], ["playa-del-carmen", "Playa del Carmen", 20.6296, -87.0739], ["tulum", "Tulum", 20.2114, -87.4654], ["punta-cana", "Punta Cana", 18.582, -68.4055], ["la-habana", "La Habana", 23.1136, -82.3666], ["cartagena", "Cartagena de Indias", 10.391, -75.4794], ["medellin", "Medellín", 6.2442, -75.5812], ["rio-de-janeiro", "Río de Janeiro", -22.9068, -43.1729], ["sao-paulo", "São Paulo", -23.5505, -46.6333], ["santiago", "Santiago de Chile", -33.4489, -70.6693], ["montevideo", "Montevideo", -34.9011, -56.1645], ["cusco", "Cusco", -13.532, -71.9675], ["san-jose-costa-rica", "San José", 9.9281, -84.0907], ["panama", "Ciudad de Panamá", 8.9824, -79.5199], ["benidorm", "Benidorm", 38.5411, -0.1225], ["salou", "Salou", 41.0764, 1.1398], ["toledo", "Toledo", 39.8628, -4.0273], ["salamanca", "Salamanca", 40.9701, -5.6635], ["santiago-de-compostela", "Santiago de Compostela", 42.8782, -8.5448], ["zaragoza", "Zaragoza", 41.6488, -0.8891], ["menorca", "Mahón", 39.8885, 4.2658], ["lanzarote", "Arrecife", 28.963, -13.5477], ["fuerteventura", "Corralejo", 28.73, -13.867], ["tarifa", "Tarifa", 36.0143, -5.6044], ["nerja", "Nerja", 36.758, -3.874], ["ronda", "Ronda", 36.7423, -5.1667]];
const SEO_CATS = { hoteles: "hotel", museos: "museum", "que-ver": "sight", restaurantes: "food", noche: "night", "beach-clubs": "beach", spa: "spa", barcos: "boat", coches: "car" };
// Páginas por filtro (v12.1): /sitios/malaga/hoteles-piscina … solo hoteles
const SEO_FILT = {
  "hoteles-piscina": { w: "json_extract(h.ex, '$.sp') = 1", es: ["Hoteles con piscina", "con piscina"], en: ["Hotels with a pool", "with a pool"] },
  "hoteles-mascotas": { w: "json_extract(h.ex, '$.dg') = 1", es: ["Hoteles que admiten mascotas", "que admiten mascotas"], en: ["Pet-friendly hotels", "pet-friendly"] },
  "hoteles-parking": { w: "json_extract(h.ex, '$.pk') = 1", es: ["Hoteles con parking", "con parking"], en: ["Hotels with parking", "with parking"] },
  "hoteles-accesibles": { w: "json_extract(h.ex, '$.wc') IN (1, 2)", es: ["Hoteles accesibles", "accesibles"], en: ["Accessible hotels", "accessible"] },
  "hoteles-lujo": { w: "h.stars >= 5", es: ["Hoteles de 5 estrellas", "de 5 estrellas"], en: ["5-star hotels", "5-star"] },
  "hoteles-baratos": { w: "(h.kind IN ('hostel', 'guest_house', 'camp_site', 'alpine_hut') OR h.stars <= 2)", es: ["Hoteles baratos y hostales", "baratos"], en: ["Cheap hotels and hostels", "cheap"] },
};
// Nombres de ciudad en inglés para las páginas /en/ (v16.27)
const CITY_EN = {"París": "Paris", "Londres": "London", "Nueva York": "New York", "Roma": "Rome", "Lisboa": "Lisbon", "Milán": "Milan", "Florencia": "Florence", "Venecia": "Venice", "Ámsterdam": "Amsterdam", "Berlín": "Berlin", "Copenhague": "Copenhagen", "Praga": "Prague", "Viena": "Vienna", "Atenas": "Athens", "Estambul": "Istanbul", "Dubái": "Dubai", "Ciudad de México": "Mexico City", "Tokio": "Tokyo", "Nápoles": "Naples", "Niza": "Nice", "Marsella": "Marseille", "Bruselas": "Brussels", "Múnich": "Munich", "Hamburgo": "Hamburg", "Zúrich": "Zurich", "Ginebra": "Geneva", "Edimburgo": "Edinburgh", "Dublín": "Dublin", "Estocolmo": "Stockholm", "Varsovia": "Warsaw", "Cracovia": "Krakow", "Oporto": "Porto", "Sevilla": "Seville", "Tallin": "Tallinn", "Reikiavik": "Reykjavik", "El Cairo": "Cairo", "Ciudad del Cabo": "Cape Town", "Zanzíbar": "Zanzibar", "Abu Dabi": "Abu Dhabi", "Singapur": "Singapore", "Hanói": "Hanoi", "Kioto": "Kyoto", "Seúl": "Seoul", "Shanghái": "Shanghai", "Pekín": "Beijing", "Sídney": "Sydney", "Los Ángeles": "Los Angeles", "La Habana": "Havana", "Cartagena de Indias": "Cartagena", "Río de Janeiro": "Rio de Janeiro", "Ciudad de Panamá": "Panama City", "Santiago de Chile": "Santiago", "La Valeta": "Valletta", "San Sebastián": "San Sebastian", "Barrio Gótico": "Gothic Quarter", "Barrio Latino": "Latin Quarter", "Campos Elíseos": "Champs-Élysées", "Torre Eiffel": "Eiffel Tower", "Centro histórico": "Old Town", "Barrio de Salamanca": "Salamanca district"};
const CITY_EN_RE = new RegExp("(^|[^\\p{L}])(" + Object.keys(CITY_EN).sort((a, b) => b.length - a.length).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(?![\\p{L}])", "gu");
const cityEn = (x) => String(x).replace(CITY_EN_RE, (m, a, n) => a + CITY_EN[n]);
// Países (v16.34): /pais/<país> con sus ciudades
const COUNTRIES = {"espana": ["España", "Spain", ["malaga", "madrid", "barcelona", "sevilla", "valencia", "granada", "marbella", "cordoba", "bilbao", "san-sebastian", "palma", "ibiza", "las-palmas", "santa-cruz-de-tenerife", "alicante", "cadiz", "benidorm", "salou", "toledo", "salamanca", "santiago-de-compostela", "zaragoza", "menorca", "lanzarote", "fuerteventura", "tarifa", "nerja", "ronda"]], "portugal": ["Portugal", "Portugal", ["lisboa", "oporto", "funchal", "faro"]], "francia": ["Francia", "France", ["paris", "niza", "marsella", "lyon"]], "reino-unido": ["Reino Unido", "United Kingdom", ["londres", "edimburgo"]], "italia": ["Italia", "Italy", ["roma", "milan", "florencia", "venecia", "napoles"]], "paises-bajos": ["Países Bajos", "Netherlands", ["amsterdam"]], "alemania": ["Alemania", "Germany", ["berlin", "munich", "hamburgo"]], "suiza": ["Suiza", "Switzerland", ["zurich", "ginebra"]], "grecia": ["Grecia", "Greece", ["atenas", "santorini", "mykonos"]], "croacia": ["Croacia", "Croatia", ["dubrovnik", "split"]], "estados-unidos": ["Estados Unidos", "United States", ["nueva-york", "miami", "los-angeles", "san-francisco", "las-vegas", "chicago", "boston", "washington", "orlando"]], "mexico": ["México", "Mexico", ["cancun", "ciudad-de-mexico", "playa-del-carmen", "tulum"]], "canada": ["Canadá", "Canada", ["toronto", "montreal", "vancouver"]], "tailandia": ["Tailandia", "Thailand", ["bangkok", "phuket", "chiang-mai"]], "japon": ["Japón", "Japan", ["tokio", "kioto", "osaka"]], "emiratos": ["Emiratos Árabes Unidos", "United Arab Emirates", ["dubai", "abu-dabi"]], "colombia": ["Colombia", "Colombia", ["bogota", "cartagena", "medellin"]], "brasil": ["Brasil", "Brazil", ["rio-de-janeiro", "sao-paulo"]], "peru": ["Perú", "Peru", ["lima", "cusco"]], "vietnam": ["Vietnam", "Vietnam", ["hanoi", "ho-chi-minh"]], "china": ["China", "China", ["shanghai", "pekin", "hong-kong"]], "australia": ["Australia", "Australia", ["sidney", "melbourne"]], "polonia": ["Polonia", "Poland", ["varsovia", "cracovia"]], "argentina": ["Argentina", "Argentina", ["buenos-aires"]], "marruecos": ["Marruecos", "Morocco", ["marrakech"]], "turquia": ["Turquía", "Turkey", ["estambul"]], "indonesia": ["Indonesia", "Indonesia", ["bali"]]};
// Barrios (v16.26): /sitios/<ciudad>/barrio/<barrio>, hoteles a menos de 900 m del centro del barrio
const BARRIOS = {"madrid": [["sol", "Sol", 40.4169, -3.7035], ["malasana", "Malasaña", 40.426, -3.705], ["chueca", "Chueca", 40.4228, -3.6975], ["la-latina", "La Latina", 40.411, -3.71], ["salamanca", "Barrio de Salamanca", 40.43, -3.68], ["lavapies", "Lavapiés", 40.4085, -3.701], ["retiro", "Retiro", 40.4153, -3.6845], ["gran-via", "Gran Vía", 40.4203, -3.7058]], "barcelona": [["barrio-gotico", "Barrio Gótico", 41.383, 2.177], ["el-born", "El Born", 41.385, 2.182], ["eixample", "Eixample", 41.391, 2.164], ["gracia", "Gràcia", 41.403, 2.156], ["barceloneta", "La Barceloneta", 41.38, 2.189], ["raval", "El Raval", 41.38, 2.169], ["poblenou", "Poblenou", 41.403, 2.2], ["sagrada-familia", "Sagrada Familia", 41.4036, 2.1744]], "sevilla": [["santa-cruz", "Santa Cruz", 37.386, -5.989], ["triana", "Triana", 37.383, -6.003], ["alameda", "Alameda", 37.399, -5.994], ["nervion", "Nervión", 37.383, -5.973]], "malaga": [["centro", "Centro histórico", 36.7215, -4.421], ["soho", "Soho", 36.717, -4.425], ["la-malagueta", "La Malagueta", 36.719, -4.408], ["pedregalejo", "Pedregalejo", 36.721, -4.38]], "valencia": [["ciutat-vella", "Ciutat Vella", 39.475, -0.376], ["ruzafa", "Ruzafa", 39.462, -0.375], ["el-carmen", "El Carmen", 39.478, -0.38], ["cabanyal", "El Cabanyal", 39.468, -0.329]], "granada": [["albaicin", "Albaicín", 37.181, -3.592], ["realejo", "Realejo", 37.172, -3.593], ["centro", "Centro", 37.176, -3.598]], "lisboa": [["baixa", "Baixa", 38.711, -9.137], ["chiado", "Chiado", 38.7105, -9.142], ["alfama", "Alfama", 38.712, -9.13], ["bairro-alto", "Bairro Alto", 38.713, -9.145], ["belem", "Belém", 38.697, -9.206]], "paris": [["le-marais", "Le Marais", 48.859, 2.362], ["montmartre", "Montmartre", 48.8867, 2.3431], ["saint-germain", "Saint-Germain-des-Prés", 48.854, 2.333], ["barrio-latino", "Barrio Latino", 48.849, 2.347], ["campos-eliseos", "Campos Elíseos", 48.8698, 2.3076], ["torre-eiffel", "Torre Eiffel", 48.8584, 2.2945]], "londres": [["covent-garden", "Covent Garden", 51.5117, -0.124], ["soho", "Soho", 51.5136, -0.1365], ["kensington", "Kensington", 51.499, -0.193], ["shoreditch", "Shoreditch", 51.526, -0.078], ["westminster", "Westminster", 51.4995, -0.127]], "roma": [["trastevere", "Trastevere", 41.889, 12.47], ["centro-storico", "Centro Storico", 41.899, 12.473], ["monti", "Monti", 41.895, 12.492], ["vaticano", "Vaticano", 41.903, 12.456], ["termini", "Termini", 41.901, 12.501]], "nueva-york": [["midtown", "Midtown", 40.7549, -73.984], ["times-square", "Times Square", 40.758, -73.9855], ["soho", "SoHo", 40.7233, -74.003], ["lower-manhattan", "Lower Manhattan", 40.7075, -74.0113], ["williamsburg", "Williamsburg", 40.7081, -73.9571]], "amsterdam": [["centrum", "Centrum", 52.373, 4.893], ["jordaan", "Jordaan", 52.374, 4.881], ["de-pijp", "De Pijp", 52.353, 4.893]], "oporto": [["ribeira", "Ribeira", 41.1407, -8.6131], ["baixa", "Baixa", 41.1466, -8.6111], ["cedofeita", "Cedofeita", 41.1545, -8.6195], ["vila-nova-de-gaia", "Vila Nova de Gaia", 41.1376, -8.6115], ["foz-do-douro", "Foz do Douro", 41.1533, -8.6729]], "berlin": [["mitte", "Mitte", 52.5208, 13.4095], ["kreuzberg", "Kreuzberg", 52.4986, 13.4033], ["prenzlauer-berg", "Prenzlauer Berg", 52.5389, 13.4243], ["friedrichshain", "Friedrichshain", 52.5158, 13.4545], ["charlottenburg", "Charlottenburg", 52.5058, 13.3043]], "praga": [["ciudad-vieja", "Ciudad Vieja", 50.0875, 14.4213], ["mala-strana", "Malá Strana", 50.088, 14.4036], ["ciudad-nueva", "Ciudad Nueva", 50.08, 14.425], ["vinohrady", "Vinohrady", 50.0755, 14.443], ["zizkov", "Žižkov", 50.0846, 14.4508]], "viena": [["innere-stadt", "Innere Stadt", 48.2085, 16.3721], ["leopoldstadt", "Leopoldstadt", 48.2167, 16.3922], ["neubau", "Neubau", 48.201, 16.3497], ["mariahilf", "Mariahilf", 48.1957, 16.3497], ["wieden", "Wieden", 48.192, 16.37]], "budapest": [["distrito-v", "Belváros-Lipótváros", 47.4979, 19.051], ["barrio-judio", "Barrio Judío", 47.497, 19.063], ["castillo-de-buda", "Castillo de Buda", 47.4962, 19.0393], ["terezvaros", "Terézváros", 47.507, 19.063]], "florencia": [["duomo", "Duomo", 43.7731, 11.256], ["santa-croce", "Santa Croce", 43.7686, 11.2622], ["oltrarno", "Oltrarno", 43.765, 11.249], ["santa-maria-novella", "Santa Maria Novella", 43.7743, 11.2491], ["san-lorenzo", "San Lorenzo", 43.7751, 11.2537]], "venecia": [["san-marco", "San Marco", 45.4342, 12.3388], ["cannaregio", "Cannaregio", 45.444, 12.33], ["dorsoduro", "Dorsoduro", 45.4306, 12.327], ["castello", "Castello", 45.4347, 12.35], ["san-polo", "San Polo", 45.438, 12.33]], "milan": [["duomo", "Duomo", 45.4642, 9.19], ["brera", "Brera", 45.472, 9.188], ["navigli", "Navigli", 45.452, 9.176], ["porta-nuova", "Porta Nuova", 45.484, 9.19], ["stazione-centrale", "Stazione Centrale", 45.486, 9.204]], "bilbao": [["casco-viejo", "Casco Viejo", 43.2569, -2.9235], ["abando", "Abando", 43.2622, -2.9335], ["indautxu", "Indautxu", 43.2595, -2.9425], ["guggenheim", "Guggenheim", 43.2687, -2.934]], "san-sebastian": [["parte-vieja", "Parte Vieja", 43.324, -1.985], ["centro", "Centro", 43.319, -1.981], ["gros", "Gros", 43.322, -1.974], ["ondarreta", "Ondarreta", 43.313, -2.006]], "palma": [["casco-antiguo", "Casco antiguo", 39.5696, 2.6502], ["santa-catalina", "Santa Catalina", 39.572, 2.637], ["el-molinar", "El Molinar", 39.556, 2.68], ["portixol", "Portixol", 39.56, 2.672]], "cadiz": [["casco-antiguo", "Casco antiguo", 36.531, -6.295], ["la-vina", "La Viña", 36.53, -6.302], ["santa-maria", "Santa María", 36.527, -6.288], ["playa-victoria", "Playa Victoria", 36.51, -6.277]], "cordoba": [["juderia", "Judería", 37.879, -4.781], ["centro", "Centro", 37.885, -4.779], ["san-basilio", "San Basilio", 37.877, -4.786], ["santa-marina", "Santa Marina", 37.89, -4.774]], "estambul": [["sultanahmet", "Sultanahmet", 41.0058, 28.9768], ["beyoglu", "Beyoğlu", 41.037, 28.977], ["karakoy", "Karaköy", 41.024, 28.977], ["besiktas", "Beşiktaş", 41.043, 29.007], ["kadikoy", "Kadıköy", 40.99, 29.029]], "copenhague": [["indre-by", "Indre By", 55.679, 12.578], ["nyhavn", "Nyhavn", 55.6798, 12.5907], ["vesterbro", "Vesterbro", 55.668, 12.548], ["norrebro", "Nørrebro", 55.695, 12.55], ["christianshavn", "Christianshavn", 55.672, 12.593]], "atenas": [["plaka", "Plaka", 37.9725, 23.73], ["monastiraki", "Monastiraki", 37.976, 23.7255], ["syntagma", "Syntagma", 37.9755, 23.7348], ["koukaki", "Koukaki", 37.965, 23.724], ["psiri", "Psiri", 37.9785, 23.723]], "ciudad-de-mexico": [["centro-historico", "Centro Histórico", 19.4326, -99.1332], ["roma-norte", "Roma Norte", 19.419, -99.162], ["condesa", "Condesa", 19.412, -99.173], ["polanco", "Polanco", 19.433, -99.195], ["coyoacan", "Coyoacán", 19.35, -99.162]], "buenos-aires": [["palermo", "Palermo", -34.588, -58.43], ["recoleta", "Recoleta", -34.588, -58.393], ["san-telmo", "San Telmo", -34.621, -58.373], ["puerto-madero", "Puerto Madero", -34.611, -58.363], ["microcentro", "Microcentro", -34.6037, -58.378]], "tokio": [["shinjuku", "Shinjuku", 35.69, 139.7], ["shibuya", "Shibuya", 35.658, 139.7016], ["ginza", "Ginza", 35.6717, 139.765], ["asakusa", "Asakusa", 35.7148, 139.7967], ["roppongi", "Roppongi", 35.6628, 139.731]], "bangkok": [["sukhumvit", "Sukhumvit", 13.737, 100.56], ["silom", "Silom", 13.729, 100.534], ["siam", "Siam", 13.746, 100.534], ["riverside", "Riverside", 13.723, 100.513], ["khao-san", "Khao San", 13.759, 100.497]]};
// Cadenas hoteleras (v13.0): /cadena/nh … todos sus hoteles del mundo en Linkveo
const CHAINS = { nh: ["NH", "nh %"], melia: ["Meliá", "%meli_ %"], barcelo: ["Barceló", "%barcel_%"], iberostar: ["Iberostar", "%iberostar%"], riu: ["RIU", "riu %"], h10: ["H10", "h10 %"], catalonia: ["Catalonia", "catalonia %"], "room-mate": ["Room Mate", "room mate %"], ibis: ["ibis", "%ibis%"], novotel: ["Novotel", "%novotel%"], mercure: ["Mercure", "%mercure%"], "holiday-inn": ["Holiday Inn", "%holiday inn%"], marriott: ["Marriott", "%marriott%"], hilton: ["Hilton", "%hilton%"], "ac-hotels": ["AC", "ac hotel%"], eurostars: ["Eurostars", "eurostars %"], "b-and-b": ["B&B", "b&b hotel%"], paradores: ["Paradores", "parador %"], sercotel: ["Sercotel", "sercotel %"], vincci: ["Vincci", "vincci %"], hotusa: ["Hotusa", "%hotusa%"], silken: ["Silken", "silken %"], "hard-rock": ["Hard Rock", "hard rock hotel%"], radisson: ["Radisson", "%radisson%"], sheraton: ["Sheraton", "%sheraton%"], "four-seasons": ["Four Seasons", "four seasons%"], "mandarin-oriental": ["Mandarin Oriental", "mandarin oriental%"], sofitel: ["Sofitel", "sofitel %"] };
async function chainRows(env, k) { const c = CHAINS[k]; if (!c) return null;
  return (await env.DB.prepare(`SELECT h.id, h.name, h.city, h.stars, h.lat, h.lng, h.kind, h.cat, (SELECT COUNT(*) FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live') nv, (SELECT thumb_key FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live' AND thumb_key IS NOT NULL ORDER BY views DESC LIMIT 1) t FROM lv_hotels h WHERE h.cat = 'hotel' AND lower(h.name) LIKE ? ORDER BY nv DESC, h.views DESC, h.city LIMIT 200`).bind(c[1]).all()).results || []; }
// Hoteles cerca de aeropuertos y estaciones (v13.1): /cerca/aeropuerto-malaga
const NEAR_POI = {"aeropuerto-malaga": ["Aeropuerto de Málaga", "Málaga Airport", 36.6749, -4.4991], "aeropuerto-madrid": ["Aeropuerto de Madrid-Barajas", "Madrid-Barajas Airport", 40.4983, -3.5676], "aeropuerto-barcelona": ["Aeropuerto de Barcelona-El Prat", "Barcelona-El Prat Airport", 41.2974, 2.0833], "aeropuerto-palma": ["Aeropuerto de Palma", "Palma Airport", 39.5517, 2.7388], "aeropuerto-alicante": ["Aeropuerto de Alicante", "Alicante Airport", 38.2822, -0.5582], "aeropuerto-valencia": ["Aeropuerto de Valencia", "Valencia Airport", 39.4893, -0.4816], "aeropuerto-sevilla": ["Aeropuerto de Sevilla", "Seville Airport", 37.418, -5.8931], "aeropuerto-bilbao": ["Aeropuerto de Bilbao", "Bilbao Airport", 43.3011, -2.9106], "aeropuerto-tenerife-sur": ["Aeropuerto de Tenerife Sur", "Tenerife South Airport", 28.0445, -16.5725], "aeropuerto-gran-canaria": ["Aeropuerto de Gran Canaria", "Gran Canaria Airport", 27.9319, -15.3866], "aeropuerto-ibiza": ["Aeropuerto de Ibiza", "Ibiza Airport", 38.8729, 1.3731], "aeropuerto-lisboa": ["Aeropuerto de Lisboa", "Lisbon Airport", 38.7742, -9.1342], "aeropuerto-oporto": ["Aeropuerto de Oporto", "Porto Airport", 41.2481, -8.6814], "aeropuerto-paris-cdg": ["Aeropuerto de París-Charles de Gaulle", "Paris-Charles de Gaulle Airport", 49.0097, 2.5479], "aeropuerto-londres-heathrow": ["Aeropuerto de Londres-Heathrow", "London Heathrow Airport", 51.47, -0.4543], "aeropuerto-roma-fiumicino": ["Aeropuerto de Roma-Fiumicino", "Rome Fiumicino Airport", 41.8003, 12.2389], "aeropuerto-amsterdam": ["Aeropuerto de Ámsterdam-Schiphol", "Amsterdam Schiphol Airport", 52.3105, 4.7683], "aeropuerto-frankfurt": ["Aeropuerto de Fráncfort", "Frankfurt Airport", 50.0379, 8.5622], "aeropuerto-munich": ["Aeropuerto de Múnich", "Munich Airport", 48.3537, 11.775], "aeropuerto-copenhague": ["Aeropuerto de Copenhague", "Copenhagen Airport", 55.618, 12.6508], "aeropuerto-estambul": ["Aeropuerto de Estambul", "Istanbul Airport", 41.2753, 28.7519], "aeropuerto-dubai": ["Aeropuerto de Dubái", "Dubai Airport", 25.2532, 55.3657], "aeropuerto-nueva-york-jfk": ["Aeropuerto JFK de Nueva York", "New York JFK Airport", 40.6413, -73.7781], "aeropuerto-miami": ["Aeropuerto de Miami", "Miami Airport", 25.7959, -80.287], "aeropuerto-cancun": ["Aeropuerto de Cancún", "Cancún Airport", 21.0365, -86.8771], "aeropuerto-ciudad-de-mexico": ["Aeropuerto de Ciudad de México", "Mexico City Airport", 19.4361, -99.0719], "aeropuerto-bogota": ["Aeropuerto El Dorado de Bogotá", "Bogotá El Dorado Airport", 4.7016, -74.1469], "aeropuerto-buenos-aires-ezeiza": ["Aeropuerto de Ezeiza", "Buenos Aires Ezeiza Airport", -34.8222, -58.5358], "aeropuerto-bangkok": ["Aeropuerto de Bangkok-Suvarnabhumi", "Bangkok Suvarnabhumi Airport", 13.69, 100.7501], "aeropuerto-bali": ["Aeropuerto de Bali", "Bali Airport", -8.7482, 115.167], "estacion-atocha": ["Estación de Madrid-Atocha", "Madrid Atocha Station", 40.4065, -3.6895], "estacion-chamartin": ["Estación de Madrid-Chamartín", "Madrid Chamartín Station", 40.4722, -3.6826], "estacion-sants": ["Estación de Barcelona-Sants", "Barcelona Sants Station", 41.3793, 2.1404], "estacion-malaga-maria-zambrano": ["Estación de Málaga-María Zambrano", "Málaga María Zambrano Station", 36.7115, -4.4325], "estacion-sevilla-santa-justa": ["Estación de Sevilla-Santa Justa", "Seville Santa Justa Station", 37.392, -5.9752], "estacion-valencia-joaquin-sorolla": ["Estación de Valencia-Joaquín Sorolla", "Valencia Joaquín Sorolla Station", 39.459, -0.3843], "estacion-paris-gare-de-lyon": ["Estación de París-Gare de Lyon", "Paris Gare de Lyon", 48.8443, 2.3744], "estacion-londres-kings-cross": ["Estación de King's Cross", "London King's Cross", 51.5308, -0.1238], "estacion-roma-termini": ["Estación de Roma Termini", "Rome Termini Station", 41.9009, 12.5016], "estacion-milan-centrale": ["Estación de Milán Central", "Milan Central Station", 45.4859, 9.2041]};
async function nearPoiRows(env, k) { const c = NEAR_POI[k]; if (!c) return null; const d = 0.045;
  return ((await env.DB.prepare(`SELECT h.id, h.name, h.city, h.stars, h.lat, h.lng, h.kind, h.cat, (SELECT COUNT(*) FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live') nv, (SELECT thumb_key FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live' AND thumb_key IS NOT NULL ORDER BY views DESC LIMIT 1) t FROM lv_hotels h WHERE h.cat = 'hotel' AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ? ORDER BY (h.lat - ?) * (h.lat - ?) + (h.lng - ?) * (h.lng - ?) * ? LIMIT 200`).bind(c[2] - d, c[2] + d, c[3] - d * 1.4, c[3] + d * 1.4, c[2], c[2], c[3], c[3], Math.cos(c[2] * Math.PI / 180) ** 2).all()).results || [])
    .map((r) => ({ ...r, d: Math.round(haversine(c[2], c[3], r.lat, r.lng)) })).filter((r) => r.d <= 5000).sort((a, b) => a.d - b.d).slice(0, 60); }
async function ownerOf(env, hid) { const r = await env.DB.prepare("SELECT json FROM extras WHERE k = ?").bind("own:" + hid).first(); try { return r ? JSON.parse(r.json).email : null; } catch { return null; } }
// IndexNow (Bing, Yandex, Seznam…): avisar al publicar. Clave pública, servida en /<clave>.txt
const INDEXNOW_KEY = "lv6e6e24db0644eb6e8d98207b71bfb0";
async function indexNow(urls) {
  try { await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ host: "linkveo.com", key: INDEXNOW_KEY, keyLocation: `https://linkveo.com/${INDEXNOW_KEY}.txt`, urlList: urls }) }); } catch {}
}
const LV_CJ = { pid: "101900924", aid: "17288959" }; // CJ · Booking.com hoteles
// Categorías de sitios (OpenStreetMap) y con quién se monetiza cada una. Cambiar aquí al aprobar nuevos afiliados.
const CATS = {
  hotel: { q: [["tourism", "hotel|hostel|guest_house|motel|apartment|chalet|camp_site|alpine_hut"]] },
  museum: { q: [["tourism", "museum|gallery"]] },
  sight: { q: [["tourism", "attraction|zoo|aquarium|theme_park|viewpoint"], ["leisure", "water_park"]] },
  food: { q: [["amenity", "restaurant"]] },
  night: { q: [["amenity", "bar|pub|nightclub"]] },
  beach: { q: [["leisure", "beach_resort"]] },
  spa: { q: [["leisure", "sauna"], ["shop", "massage"], ["amenity", "public_bath"]] },
  boat: { q: [["amenity", "boat_rental"], ["leisure", "marina"]] },
  car: { q: [["amenity", "car_rental"]] },
};
// Programas de afiliado activos (CJ, PID de Happy Low Cost). null = aún sin afiliado: botón "Cómo llegar"/"Web" en su lugar
const gyg = (q) => "https://www.getyourguide.com/s/?q=" + encodeURIComponent(q) + "&locale=es-es";
const AFF = {
  hotel: { name: "Booking.com", aid: "17288959", url: (n, c) => "https://www.booking.com/searchresults.html?ss=" + encodeURIComponent([n, c].filter(Boolean).join(", ")) },
  // GetYourGuide INT (CJ 5566445, activo, 18 %): enlace profundo a la búsqueda del sitio exacto
  museum: { name: "GetYourGuide", aid: "15002975", url: (n, c) => gyg([n, c].filter(Boolean).join(" ")) },
  sight: { name: "GetYourGuide", aid: "15002975", url: (n, c) => gyg([n, c].filter(Boolean).join(" ")) },
  food: { name: "GetYourGuide", aid: "15002975", url: (n, c) => gyg("food tour " + (c || n)) },
  night: { name: "GetYourGuide", aid: "15002975", url: (n, c) => gyg("nightlife " + (c || n)) },
  beach: { name: "GetYourGuide", aid: "15002975", url: (n, c) => gyg("beach " + (c || n)) },
  spa: { name: "GetYourGuide", aid: "15002975", url: (n, c) => gyg("spa " + (c || n)) },
  boat: { name: "GetYourGuide", aid: "15002975", url: (n, c) => gyg("boat tour " + (c || n)) },
  car: { name: "Holiday Autos", aid: "12506471", url: () => "https://www.holidayautos.com/es/" },
};
// Extras de Booking ya aprobados en CJ: traslado (taxi) y vuelos
const EXTRA = { taxi: { aid: "17322565", url: "https://www.booking.com/taxi/index.html" }, flights: { aid: "17288982", url: "https://www.booking.com/flights/index.html" } };
// Más programas de CJ unidos (v16.18), con el enlace (AID) que CJ da para cada uno: el clic va al destino propio del enlace
// where: slugs de ciudad (la ciudad SEO más cercana a menos de 50 km) o "es" (España y Portugal) o "*" (todas)
const PARTNERS = {
  transfer_es: { name: "Suntransfers", aid: "17009732", where: ["es"] },
  transfer: { name: "Welcome Pickups", aid: "17268760", where: ["*"], not: ["es"] },
  insurance: { name: "World Nomads", aid: "17100505", where: ["*"] },
  citypass_ny: { name: "CityPASS", aid: "12148425", where: ["nueva-york"] },
  citypass_bos: { name: "CityPASS", aid: "11502735", where: ["boston"] },
  nypass: { name: "Undercover Tourist", aid: "13167993", where: ["nueva-york"] },
  parks_orl: { name: "Undercover Tourist", aid: "12983229", where: ["orlando"] },
  parks_la: { name: "Undercover Tourist", aid: "13012465", where: ["los-angeles"] },
  paris: { name: "PARISCityVISION", aid: "11669325", url: "https://www.pariscityvision.com/es/", urlEn: "https://www.pariscityvision.com/en/", where: ["paris"] },
  italy: { name: "Weekend in Italy", aid: "17310733", where: ["roma", "florencia", "venecia", "milan", "napoles"] },
  laliga: { name: "Sports Events 365", aid: "17211516", where: ["madrid", "barcelona", "sevilla", "valencia", "bilbao", "san-sebastian", "malaga", "granada", "palma", "las-palmas", "cadiz", "zaragoza"] },
  premier: { name: "Sports Events 365", aid: "17211515", where: ["londres", "manchester", "liverpool"] },
  seriea: { name: "Sports Events 365", aid: "17211517", where: ["roma", "milan", "napoles", "turin", "florencia"] },
  car2: { name: "VIP Cars", aid: "17236316", where: ["*"] },
};
function nearCity(lat, lng) { let best = null, bd = 50000; for (const c of SEO_CITIES) { const d = haversine(lat, lng, c[2], c[3]); if (d < bd) { bd = d; best = c[0]; } } return best; }
const inIberia = (lat, lng) => (lat > 35.9 && lat < 43.9 && lng > -9.6 && lng < 4.4) || (lat > 27.5 && lat < 29.5 && lng > -18.3 && lng < -13.3) || (lat > 38.6 && lat < 40.1 && lng > 1.1 && lng < 4.4) || (lat > 32.5 && lat < 33.2 && lng > -17.3 && lng < -16.2);
function partnersFor(h) {
  if (!h || !isFinite(h.lat)) return [];
  const city = nearCity(h.lat, h.lng), es = inIberia(h.lat, h.lng);
  return Object.entries(PARTNERS).filter(([, p]) => (p.not || []).every((w) => !(w === "es" && es)) && p.where.some((w) => w === "*" || (w === "es" && es) || w === city)).map(([k]) => k);
}
const catOf = (t) => { for (const [k, c] of Object.entries(CATS)) for (const [key, re] of c.q) if (t[key] && new RegExp("^(" + re + ")$").test(t[key])) return k; return null; };
function lvAff(cat, name, city, sid) {
  const a = AFF[cat || "hotel"];
  if (!a) return null;
  return `https://www.kqzyfj.com/click-${LV_CJ.pid}-${a.aid}?sid=${encodeURIComponent(sid)}&url=${encodeURIComponent(a.url(name, city))}`;
}
const LV_MAX_DIST = 150;      // metros al hotel para que cuente
const LV_MAX_BYTES = 95e6;    // ~60 s a 2,5 Mbps cabe de sobra
const LV_SHARE = 0.02;        // comisión del creador: 2 % del importe de la reserva
const OVERPASS = ["https://overpass.openstreetmap.fr/api/interpreter", "https://overpass.kumi.systems/api/interpreter", "https://overpass-api.de/api/interpreter", "https://overpass.private.coffee/api/interpreter", "https://maps.mail.ru/osm/tools/overpass/api/interpreter"];
const UA = "linkveo.com (hola@linkveo.com)";

function lvIsPath(p) { return LV_PATHS.test(p); }

function lvBooking(name, city, sid) {
  const q = [name, city].filter(Boolean).join(", ");
  const u = "https://www.booking.com/searchresults.html?ss=" + encodeURIComponent(q);
  return `https://www.kqzyfj.com/click-${LV_CJ.pid}-${LV_CJ.aid}?sid=${encodeURIComponent(sid)}&url=${encodeURIComponent(u)}`;
}

function haversine(a, b, c, d) {
  const R = 6371e3, r = Math.PI / 180;
  const x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

const tileOf = (lat, lng) => Math.floor(lat * 10) + "_" + Math.floor(lng * 10);

// Pregunta a todos los espejos de Overpass a la vez y se queda con la primera respuesta buena
async function overpass(q, diag, ms = 28000) {
  const one = async (u) => {
    const t0 = Date.now();
    const r = await fetch(u, { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded", "user-agent": UA, accept: "application/json" }, body: "data=" + encodeURIComponent(q), signal: AbortSignal.timeout(ms) });
    if (!r.ok) throw new Error(u.split("/")[2] + " " + r.status + " " + (Date.now() - t0) + "ms");
    const j = await r.json();
    if (!j || !j.elements) throw new Error(u.split("/")[2] + " badjson");
    if (diag) diag.push(u.split("/")[2] + " ok " + (Date.now() - t0) + "ms");
    return j;
  };
  const ps = OVERPASS.map((u) => one(u).catch((e) => { if (diag) diag.push(String(e.message || e)); throw e; }));
  try { return await Promise.any(ps); }
  catch (e) { throw new Error("overpass " + (e.errors || [e]).map((x) => String(x.message || x)).join(" | ")); }
}

const KINDS = "hotel|hostel|guest_house|motel|apartment";
const ALLQ = Object.values(CATS).flatMap((c) => c.q);
function hotelRow(e) {
  const t = e.tags || {};
  if (!t.name) return null;
  // cerrados o abandonados fuera (v10.4)
  if (/^(yes|closed)$/.test(t.disused || t.abandoned || "") || /^closed$/i.test(t.opening_hours || "") || t["end_date"]) return null;
  const cat = catOf(t); if (!cat) return null;
  if (lvSensitive(t)) return null; // U62: hospitales, colegios, guarderías y centros religiosos no entran como misión
  const lat = e.lat != null ? e.lat : e.center && e.center.lat, lng = e.lon != null ? e.lon : e.center && e.center.lon;
  if (lat == null || lng == null) return null;
  return { id: e.type[0] + e.id, cat, name: niceName(t.name).slice(0, 120), lat, lng, kind: t.tourism || t.amenity || t.leisure || t.shop || "hotel", stars: parseFloat(t.stars) || null,
    city: (t["addr:city"] || t["addr:town"] || t["addr:village"] || "").slice(0, 80), country: (t["addr:country"] || "").slice(0, 3), web: osmWeb(t).slice(0, 200), ex: osmEx(t) };
}
// U62: sitios sensibles por sus etiquetas de OSM. Los museos (tourism=museum|gallery) siguen entrando aunque el edificio sea
// una iglesia o un antiguo hospital: el sitio de hoy es un museo. Las saunas/masajes (cat spa) no cuentan como sanidad.
const LV_SENS_AM = /^(hospital|clinic|doctors|dentist|school|kindergarten|childcare|college|place_of_worship|monastery|nursing_home|social_facility|prison)$/;
const LV_SENS_HC = /^(hospital|clinic|doctor|dentist|centre|rehabilitation|hospice|birthing_centre|psychotherapist|counselling|nurse)$/;
const LV_SENS_BL = /^(hospital|school|kindergarten|church|chapel|cathedral|mosque|synagogue|temple|shrine|monastery|religious|presbytery)$/;
function lvSensitive(t) {
  if (/^(museum|gallery)$/.test(t.tourism || "")) return false;
  return LV_SENS_AM.test(t.amenity || "") || LV_SENS_HC.test(t.healthcare || "") || LV_SENS_BL.test(t.building || "") || !!t.religion || !!t.denomination || /^(school|hospital|religious)$/.test(t.landuse || "");
}
// Nombres en MAYÚSCULAS de OSM -> "Hotel Sol Y Mar" (respeta siglas cortas como NH, AC)
function niceName(n) {
  n = String(n).replace(/\s+/g, " ").trim();
  const letters = n.replace(/[^A-Za-zÀ-ÿ]/g, "");
  if (letters.length > 5 && letters === letters.toUpperCase()) n = n.toLowerCase().replace(/(^|[\s\-'(\/])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()).replace(/\b(Nh|Ac|Me|B&b)\b/g, (x) => x.toUpperCase());
  return n;
}
// Web oficial del sitio: website > url > redes; si no, su página de Wikipedia
function osmWeb(t) {
  let w = t.website || t["contact:website"] || t.url || t["contact:instagram"] || t["contact:facebook"] || "";
  if (w && !/^https?:\/\//i.test(w)) w = /^[\w.-]+\.[a-z]{2,}/i.test(w) ? "https://" + w : "";
  if (!w && t.wikipedia && /^[a-z]{2,3}:.+/.test(t.wikipedia)) { const [l, ...r] = t.wikipedia.split(":"); w = `https://${l}.wikipedia.org/wiki/${encodeURIComponent(r.join(":").replace(/ /g, "_"))}`; }
  return w;
}
// Datos útiles para la ficha (horario, teléfono, Wikipedia, cocina, dirección). JSON corto o null
function osmEx(t) {
  const e = {};
  if (t.opening_hours) e.h = String(t.opening_hours).slice(0, 120);
  const ph = t.phone || t["contact:phone"]; if (ph) e.p = String(ph).split(";")[0].slice(0, 30);
  if (t.wikipedia && /^[a-z]{2,3}:.+/.test(t.wikipedia)) e.w = String(t.wikipedia).slice(0, 120);
  if (t.cuisine) e.c = String(t.cuisine).split(";").slice(0, 3).join(", ").replace(/_/g, " ").slice(0, 60);
  const st = [t["addr:street"], t["addr:housenumber"]].filter(Boolean).join(" "); if (st) e.a = st.slice(0, 90);
  if (t.image && /^https:\/\//.test(t.image)) e.i = String(t.image).slice(0, 220);
  if (t.fee === "no") e.f = 1;
  // Servicios (v10): wifi, parking, mascotas, accesibilidad, habitaciones, WhatsApp, carta, email
  const yes = (v) => v && !/^(no|none)$/i.test(v);
  if (yes(t.internet_access) && /wlan|wifi|yes|terminal/i.test(t.internet_access)) e.wf = t["internet_access:fee"] === "yes" ? 2 : 1;
  if (yes(t.parking) || /yes|customers/.test(t["parking:fee"] || "") || t.amenity === "parking") e.pk = 1;
  if (t.dog || t.pets) e.dg = /^(yes|leashed|outside)$/.test(t.dog || t.pets) ? 1 : /^no$/.test(t.dog || t.pets) ? 0 : undefined;
  if (t.wheelchair) e.wc = t.wheelchair === "yes" ? 1 : t.wheelchair === "limited" ? 2 : t.wheelchair === "no" ? 0 : undefined;
  if (+t.rooms > 0) e.rm = Math.min(5000, +t.rooms);
  if (+t.beds > 0) e.bd = Math.min(20000, +t.beds);
  if (t.swimming_pool === "yes" || t["leisure:swimming_pool"] === "yes") e.sp = 1;
  if (t.air_conditioning === "yes") e.ac = 1;
  if (t.breakfast === "yes" || /breakfast/.test(t["diet:breakfast"] || "")) e.bf = 1;
  const wa = t["contact:whatsapp"] || t.whatsapp; if (wa) e.wa = String(wa).replace(/[^+\d]/g, "").slice(0, 20);
  const em = t.email || t["contact:email"]; if (em && /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(em)) e.em = String(em).slice(0, 80);
  const mn = t["website:menu"] || t.menu || t["contact:menu"]; if (mn && /^https:\/\//.test(mn)) e.mn = String(mn).slice(0, 200);
  if (t.check_in) e.ci = String(t.check_in).slice(0, 20);
  if (t.check_out) e.co = String(t.check_out).slice(0, 20);
  for (const k of Object.keys(e)) if (e[k] === undefined) delete e[k];
  return Object.keys(e).length ? JSON.stringify(e) : null;
}
function insHotel(env, h, tile, now) {
  return env.DB.prepare("INSERT INTO lv_hotels (id, name, lat, lng, kind, stars, city, country, web, tile, updated_at, src, cat, ex) VALUES (?,?,?,?,?,?,?,?,?,?,?,'s',?,?) ON CONFLICT(id) DO UPDATE SET src='s', cat=CASE WHEN lv_hotels.cat = 'closed' THEN 'closed' ELSE excluded.cat END, name=excluded.name, lat=excluded.lat, lng=excluded.lng, kind=excluded.kind, stars=excluded.stars, city=CASE WHEN excluded.city != '' THEN excluded.city ELSE lv_hotels.city END, web=CASE WHEN excluded.web != '' THEN excluded.web ELSE lv_hotels.web END, ex=CASE WHEN excluded.ex IS NULL THEN lv_hotels.ex WHEN lv_hotels.ex IS NULL OR NOT json_valid(lv_hotels.ex) THEN excluded.ex ELSE json_patch(lv_hotels.ex, excluded.ex) END, tile=excluded.tile, updated_at=excluded.updated_at")
    .bind(h.id, h.name, h.lat, h.lng, h.kind, h.stars, h.city, h.country, h.web, tile, now, h.cat || "hotel", h.ex || null);
}

// Cuadrículas de 0,1° que faltan en la caché para esta zona
async function missingTiles(env, s, w, n, e, table = "lv_tiles2") {
  const tiles = [];
  for (let la = Math.floor(s * 10); la <= Math.floor(n * 10); la++) for (let lo = Math.floor(w * 10); lo <= Math.floor(e * 10); lo++) tiles.push([la, lo]);
  if (tiles.length > 16) return { tooBig: true };
  const keys = tiles.map(([a, b]) => a + "_" + b);
  const have = new Set(((await env.DB.prepare(`SELECT tile FROM ${table} WHERE tile IN (${keys.map(() => "?").join(",")}) AND fetched_at > ?`).bind(...keys, new Date(Date.now() - 30 * 86400e3).toISOString()).all()).results || []).map((r) => r.tile));
  const miss = tiles.filter(([a, b]) => !have.has(a + "_" + b));
  if (!miss.length) return { miss: [] };
  const ms = Math.min(...miss.map((t) => t[0])) / 10, mn = (Math.max(...miss.map((t) => t[0])) + 1) / 10;
  const mw = Math.min(...miss.map((t) => t[1])) / 10, me = (Math.max(...miss.map((t) => t[1])) + 1) / 10;
  return { miss, bb: [ms, mw, mn, me].map((x) => +x.toFixed(1)) };
}
// Photon (komoot): búsqueda OSM muy rápida, hasta 50 por tipo. Sirve para enseñar hoteles al instante mientras llega Overpass
async function photon(bb) {
  const tags = [["hotel", "tourism:hotel"], ["hostel", "tourism:hostel"], ["apartment", "tourism:apartment"], ["museum", "tourism:museum"], ["attraction", "tourism:attraction"], ["restaurant", "amenity:restaurant"], ["bar", "amenity:bar"], ["marina", "leisure:marina"], ["car rental", "amenity:car_rental"]];
  const box = [bb[1], bb[0], bb[3], bb[2]].join(",");
  const res = await Promise.all(tags.map(([q, tag]) => fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&osm_tag=${tag}&bbox=${box}&limit=50`, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(6000) })
    .then((r) => r.ok ? r.json() : null).catch(() => null)));
  const els = [];
  res.forEach((j) => (j && j.features || []).forEach((f) => {
    const pr = f.properties || {}, c = f.geometry && f.geometry.coordinates;
    if (!c || !pr.osm_id || !pr.name) return;
    const type = { N: "node", W: "way", R: "relation" }[pr.osm_type]; if (!type || type === "relation") return;
    els.push({ type, id: pr.osm_id, lat: c[1], lon: c[0], tags: { name: pr.name, [pr.osm_key]: pr.osm_value, "addr:city": pr.city || "", "addr:country": pr.countrycode || "" } });
  }));
  return els;
}
// Consulta ligera (hoteles, museos, qué ver, playa, spa, barcos, coches): rápida. La completa añade restaurantes y bares (miles)
const LIGHTQ = ["hotel", "museum", "sight", "beach", "spa", "boat", "car"].flatMap((k) => CATS[k].q);
const osmQueryQ = (Q, bb, t = 25) => `[out:json][timeout:${t}];(${Q.map(([k, re]) => `node["${k}"~"^(${re})$"](${bb.join(",")});way["${k}"~"^(${re})$"](${bb.join(",")});`).join("")});out center tags 6000;`;
const osmQuery = (bb) => `[out:json][timeout:40];(${ALLQ.map(([k, re]) => `node["${k}"~"^(${re})$"](${bb.join(",")});way["${k}"~"^(${re})$"](${bb.join(",")});`).join("")});out center tags 9000;`;

// Guarda hoteles y marca las cuadrículas de bb como hechas. src: "s" (servidor) o "c" (traído por el navegador, se confirma al subir un vídeo)
async function storeHotels(env, elements, bb, src, table = "lv_tiles2") {
  const now = new Date().toISOString();
  const rows = (elements || []).map(hotelRow).filter((h) => h && h.lat >= bb[0] - 0.01 && h.lat <= bb[2] + 0.01 && h.lng >= bb[1] - 0.01 && h.lng <= bb[3] + 0.01);
  const stm = rows.map((h) => src === "s" ? insHotel(env, h, tileOf(h.lat, h.lng), now)
    : env.DB.prepare("INSERT OR IGNORE INTO lv_hotels (id, name, lat, lng, kind, stars, city, country, web, tile, updated_at, src, cat) VALUES (?,?,?,?,?,?,?,?,?,?,?,'c',?)").bind(h.id, h.name, h.lat, h.lng, h.kind, h.stars, h.city, h.country, h.web, tileOf(h.lat, h.lng), now, h.cat || "hotel"));
  for (let i = 0; i < stm.length; i += 80) await env.DB.batch(stm.slice(i, i + 80));
  const keys = [];
  for (let la = Math.round(bb[0] * 10); la < Math.round(bb[2] * 10); la++) for (let lo = Math.round(bb[1] * 10); lo < Math.round(bb[3] * 10); lo++) keys.push(la + "_" + lo);
  if (keys.length && keys.length <= 16) await env.DB.batch(keys.map((k) => env.DB.prepare(`INSERT OR REPLACE INTO ${table} (tile, fetched_at, n) VALUES (?, ?, ?)`).bind(k, now, rows.filter((h) => tileOf(h.lat, h.lng) === k).length)));
  return rows.length;
}

// Guarda hoteles sin marcar la cuadrícula como completa (Photon trae solo una parte)
async function storeHotelsOnly(env, elements) {
  const now = new Date().toISOString();
  const rows = (elements || []).map(hotelRow).filter(Boolean);
  const stm = rows.map((h) => insHotel(env, h, tileOf(h.lat, h.lng), now));
  for (let i = 0; i < stm.length; i += 80) await env.DB.batch(stm.slice(i, i + 80));
  return rows.length;
}

async function hotelById(env, hid, hint, ctx) {
  let h = await env.DB.prepare("SELECT * FROM lv_hotels WHERE id = ?").bind(hid).first();
  if (h) return h;
  const type = { n: "node", w: "way", r: "relation" }[hid[0]];
  const q = overpass(`[out:json][timeout:20];${type}(${hid.slice(1)});out center tags;`).catch(() => null);
  // Si el sitio viene del mapa (capa POI) y Overpass tarda, se crea ya con lo que sabemos y se completa luego
  const j = hint ? await Promise.race([q, new Promise((r) => setTimeout(() => r("slow"), 4000))]) : await q;
  if (j === "slow") {
    const row = { id: hid, name: hint.name, lat: hint.lat, lng: hint.lng, kind: hint.cat, stars: null, city: "", country: "", web: "", cat: hint.cat, ex: null };
    await insHotel(env, row, tileOf(row.lat, row.lng), new Date().toISOString()).run();
    if (ctx) ctx.waitUntil(q.then((jj) => { const r2 = jj && jj.elements && jj.elements[0] && hotelRow(jj.elements[0]); return r2 ? insHotel(env, r2, tileOf(r2.lat, r2.lng), new Date().toISOString()).run() : null; }).catch(() => {}));
    return env.DB.prepare("SELECT * FROM lv_hotels WHERE id = ?").bind(hid).first();
  }
  const row = j && j.elements && j.elements[0] && hotelRow(j.elements[0]);
  if (!row) return null;
  await insHotel(env, row, tileOf(row.lat, row.lng), new Date().toISOString()).run();
  return env.DB.prepare("SELECT * FROM lv_hotels WHERE id = ?").bind(hid).first();
}

// ---------- enriquecer la ficha (ciudad, Wikipedia, enlace exacto de Booking) ----------
const exOf = (h) => { try { return h && h.ex ? JSON.parse(h.ex) : {}; } catch { return {}; } };
const BUA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1";
// Ciudad por coordenadas (Photon reverse) cuando OpenStreetMap no la trae
async function ensureCity(env, h) {
  if (h.city && (h.country || (h.cat || "hotel") === "hotel")) return h.city;
  try {
    const r = await fetch(`https://photon.komoot.io/reverse?lat=${h.lat}&lon=${h.lng}&limit=1`, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(3500) });
    const pr = ((await r.json()).features || [])[0];
    const c = pr && (pr.properties.city || pr.properties.town || pr.properties.village || pr.properties.county || "");
    const cc = pr && pr.properties.countrycode ? String(pr.properties.countrycode).slice(0, 3).toLowerCase() : "";
    if (c) { h.city = String(c).slice(0, 80); if (cc && !h.country) h.country = cc; await env.DB.prepare("UPDATE lv_hotels SET city = ?, country = CASE WHEN COALESCE(country, '') = '' THEN ? ELSE country END WHERE id = ?").bind(h.city, cc, h.id).run(); }
  } catch {}
  return h.city || "";
}
// miniatura de Wikimedia a un ancho estándar (sus tamaños permitidos); si la URL no es de miniatura, se deja igual
const wthumb = (u, w) => /\/\d+px-[^/]+$/.test(String(u || "")) ? String(u).replace(/\/\d+px-([^/]+)$/, `/${w}px-$1`) : u;
// Resumen y foto de Wikipedia (museos, monumentos, hoteles históricos)
async function ensureWiki(env, h) {
  const ex = exOf(h);
  // sin enlace de Wikipedia en OpenStreetMap: se busca un artículo a menos de 250 m con el mismo nombre (v16.2), una sola vez por sitio
  if (!ex.w && ex.pt === undefined && h.name && isFinite(h.lat)) {
    ex.pt = 0;
    const norm = (x) => String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\b(the|el|la|los|las|le|les|il|hotel|hostal|hostel|museo|museum|musee|restaurante|restaurant|de|del|of|y|and)\b/g, " ").replace(/\s+/g, " ").trim();
    const nn = norm(h.name), nt = nn.split(" ").filter((w) => w.length >= 2);
    const BAD = /\b(calle|street|st|avenue|avenida|av|road|carrer|rua|rue|via|plaza|square|station|estacion|railway|metro|subway|airport|aeropuerto|district|barrio|neighbourhood|neighborhood|line|linea|bridge|puente|park|parque|river|rio|church|iglesia|list|lista)\b/;
    const ok = (title) => { const tt = norm(title); if (!nn || !tt) return false; const bm = tt.match(BAD); if (bm && !nn.split(" ").includes(bm[1])) return false; if (nn.length >= 5 && (tt.includes(nn) || (nn.includes(tt) && tt.length >= nn.length * 0.5))) return true; const ts = new Set(tt.split(" ")); const hit = nt.filter((w) => ts.has(w)).length; return nt.length > 0 && hit === nt.length && nt.some((w) => w.length >= 4); };
    for (const l of (/^(es|mx|ar|co|cl|pe|uy|ec|ve|bo|py|cr|pa|do|gt|hn|sv|ni|cu|pr)$/.test(h.country || "") || /[áéíóúñ]/i.test(h.city || "") || (h.lat > 35.9 && h.lat < 43.9 && h.lng > -9.6 && h.lng < 4.4) || (h.lat > 27.5 && h.lat < 29.5 && h.lng > -18.3 && h.lng < -13.3) || (h.lat < 32.7 && h.lng < -34 && h.lng > -118 && !(h.lat > 10 && h.lng > -90 && h.lng < -59 && h.lat < 27) ) ? ["es", "en"] : ["en", "es"])) {
      try {
        const r = await fetch(`https://${l}.wikipedia.org/w/api.php?action=query&list=geosearch&gscoord=${h.lat}%7C${h.lng}&gsradius=250&gslimit=25&format=json`, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(3000) });
        const g = r.ok ? ((await r.json()).query || {}).geosearch || [] : [];
        const m = g.find((x) => ok(x.title));
        if (m) { ex.w = l + ":" + m.title; ex.pt = 1; delete ex.d; break; }
      } catch {}
    }
    // sin artículo: foto libre de Wikimedia Commons hecha a menos de 120 m cuyo nombre de archivo lleve el nombre del sitio (v16.20)
    if (!ex.w) {
      try {
        const r = await fetch(`https://commons.wikimedia.org/w/api.php?action=query&generator=geosearch&ggscoord=${h.lat}%7C${h.lng}&ggsradius=120&ggslimit=30&ggsnamespace=6&prop=imageinfo&iiprop=url%7Csize&iiurlwidth=960&format=json`, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(3500) });
        const pages = r.ok ? Object.values(((await r.json()).query || {}).pages || {}) : [];
        const m = pages.find((pg) => { const ii = (pg.imageinfo || [])[0]; return ii && (ii.width || 0) >= 500 && /\.(jpe?g|png|webp)$/i.test(pg.title) && !/view from|vista desde|vue depuis|blick vom|panorama/i.test(pg.title) && ((h.cat || "hotel") !== "hotel" || /hotel|hostal|hostel|inn|resort|suites|parador/i.test(pg.title)) && ok(pg.title.replace(/^File:/, "").replace(/\.[a-z]+$/i, "").replace(/[_-]+/g, " ").replace(/\(?\d{4}\)?|\d+$/g, " ")); });
        if (m) { const ii = m.imageinfo[0]; ex.img = ii.thumburl || ii.url; ex.ws = ii.descriptionurl || ""; ex.pt = 2; }
      } catch {}
      h.ex = JSON.stringify(ex); await env.DB.prepare("UPDATE lv_hotels SET ex = ? WHERE id = ?").bind(h.ex, h.id).run().catch(() => {}); return ex;
    }
  }
  if (!ex.w || ex.d !== undefined) return ex;
  try {
    const [l, ...r] = ex.w.split(":");
    const res = await fetch(`https://${l}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(r.join(":").replace(/ /g, "_"))}`, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(3500) });
    const j = res.ok ? await res.json() : {};
    ex.d = String(j.extract || "").slice(0, 420);
    let im = (j.thumbnail && j.thumbnail.source) || (j.originalimage && j.originalimage.source) || "";
    // Wikimedia solo sirve anchos estándar (120, 250, 330, 500, 960, 1280…); otros dan error 400
    if (j.thumbnail && j.originalimage) { const ow = j.originalimage.width || 0; if (ow >= 960) im = wthumb(im, 960); else if (ow >= 500) im = wthumb(im, 500); }
    im = im.replace(/\?utm_[^#]*$/, "");
    if (im && !/logo|\.svg|coat_of_arms|escudo|flag|map[_.]|location/i.test(im)) ex.img = im;
  } catch { ex.d = ""; }
  h.ex = JSON.stringify(ex);
  await env.DB.prepare("UPDATE lv_hotels SET ex = ? WHERE id = ?").bind(h.ex, h.id).run().catch(() => {});
  return ex;
}
// Booking: el hotel exacto sale el primero buscando por sus coordenadas y ordenando por distancia
// (el autocompletado de Booking bloquea a Cloudflare, así que no se usa)
// Fechas y huéspedes que el viajero eligió en la ficha (v10): ?ci=2026-11-02&co=2026-11-04&ad=2&ch=0&ro=1
function tripOf(sp) {
  if (!sp) return {};
  const d = (x) => /^\d{4}-\d{2}-\d{2}$/.test(x || "") ? x : null, n = (x, a, b, def) => { const v = parseInt(x, 10); return v >= a && v <= b ? v : def; };
  const ci = d(sp.get("ci")), co = d(sp.get("co"));
  return { l: sp.get("l") === "en" ? "en" : "es", ci: ci && co && co > ci ? ci : null, co: ci && co && co > ci ? co : null, ad: n(sp.get("ad"), 1, 30, 2), ch: n(sp.get("ch"), 0, 10, 0), ro: n(sp.get("ro"), 1, 30, 1) };
}
const bookingHotel = (h, tr = {}) => `https://www.booking.com/searchresults.html?latitude=${(+h.lat).toFixed(6)}&longitude=${(+h.lng).toFixed(6)}&dest_type=latlong&order=distance_from_search&group_adults=${tr.ad || 2}&no_rooms=${tr.ro || 1}&group_children=${tr.ch || 0}&lang=${tr.l === "en" ? "en-gb" : "es"}${tr.ci ? `&checkin=${tr.ci}&checkout=${tr.co}` : ""}`;
const slug = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// Booking Atracciones: página de la ciudad (su buscador no filtra por nombre por URL)
const bookingAttr = (h) => h.country && h.city ? `https://www.booking.com/attractions/searchresults/${h.country.toLowerCase()}/${slug(h.city)}.html` : "https://www.booking.com/attractions/index.html";
// Enlace al sitio de verdad: web oficial > Google Maps del sitio exacto
const mapsUrl = (h) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.name + (h.city ? ", " + h.city : " " + (+h.lat).toFixed(5) + "," + (+h.lng).toFixed(5)))}`;
// Destino final del botón de reservar/entradas de un sitio (con afiliado si lo hay)
async function placeOut(env, h, sid, tr) {
  const cat = h.cat || "hotel", a = AFF[cat];
  if (!a) return h.web || mapsUrl(h);
  const city = await ensureCity(env, h);
  let dest = cat === "hotel" ? bookingHotel(h, tr) : a.url(h.name, city);
  if (tr && tr.l === "en") dest = dest.replace("locale=es-es", "locale=en-us").replace("holidayautos.com/es/", "holidayautos.com/");
  return `https://www.kqzyfj.com/click-${LV_CJ.pid}-${a.aid}?sid=${encodeURIComponent(sid)}&url=${encodeURIComponent(dest)}`;
}

const VCOLS = "v.id, v.hotel_id, v.r2_key, v.thumb_key, v.dur, v.zones, v.created_at, v.views, v.clicks, v.bookings, v.verified, v.first, v.dist, v.likes, u.handle, u.name, (SELECT r.handle FROM users r WHERE r.id = u.ref_by) refh";
// U56: semanas seguidas (lunes a domingo, UTC) con al menos un vídeo publicado. Si esta semana aún no hay, se cuenta
// desde la anterior (la racha no se rompe hasta que acaba la semana). Solo visibilidad: no da dinero.
function lvWeekStreak(dates) {
  const wk = (ms) => Math.floor((Math.floor(ms / 86400e3) + 3) / 7);
  const ws = new Set(dates.map((d) => Date.parse(d)).filter((x) => !isNaN(x)).map(wk));
  let cur = wk(Date.now()), n = 0;
  if (!ws.has(cur)) cur--;
  while (ws.has(cur - n)) n++;
  return n;
}
function pubVideo(v) {
  return { id: v.id, hotel: v.hotel_id, src: "/media/" + v.r2_key, thumb: v.thumb_key ? "/media/" + v.thumb_key : null, dur: v.dur, zones: (v.zones || "").split(",").filter(Boolean),
    at: v.created_at, views: v.views || 0, clicks: v.clicks || 0, books: v.bookings || 0, verified: !!v.verified, gps: v.verified && v.dist != null ? Math.max(1, Math.round(v.dist)) : null, first: !!v.first, likes: v.likes || 0, by: { handle: v.handle, name: v.name || v.handle, ...(v.refh ? { ref: v.refh } : {}) },
    hotel_name: v.hname, city: v.hcity, lat: v.hlat, lng: v.hlng, cat: v.hcat || "hotel" };
}
const POINTS = "(10 + 10 * v.first + 10 * COALESCE(v.hot, 0) + v.views / 20 + 3 * v.clicks + 50 * v.bookings + 2 * COALESCE(v.likes, 0))";
const REF_PTS = "25 * (SELECT COUNT(*) FROM users r WHERE r.ref_by = u.id AND EXISTS (SELECT 1 FROM lv_videos x WHERE x.user_id = r.id AND x.status = 'live'))";
const HOT = 3; // vistas de ficha para que un hotel sin vídeo sea "muy buscado"
// Misión del día (v13.8): ~1 de cada 15 sitios sin vídeo, distinto cada día (UTC), igual en servidor y navegador (FNV-1a)
const dayMission = (id, day = new Date().toISOString().slice(0, 10)) => { let x = 0x811c9dc5; const s = day + id; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 0x01000193) >>> 0; } return x % 15 === 0; };

async function lvApi(req, env, url, ctx) {
  const p = url.pathname;
  const id = await identity(req, env);
  const me = id.user;
  const admin = isAdmin(req, env) || !!(me && me.is_admin);
  const out = (o, s = 200, h = {}) => withDevice(req, json(o, s, h), id);

  // Propietario verificado (v13.6): destacar un vídeo y responder a vídeos de su ficha
  const owm = p.match(/^\/api\/lv\/owner\/([nwr]\d{1,14})$/);
  if (owm && req.method === "POST") {
    if (!me && !admin) return out({ error: "auth" }, 401);
    const em = await ownerOf(env, owm[1]);
    if (!admin && (!em || !me || em !== String(me.email || "").toLowerCase() || !me.email_verified)) return out({ error: "forbidden" }, 403);
    const b = await req.json().catch(() => ({}));
    const v = b.video ? await env.DB.prepare("SELECT id FROM lv_videos WHERE id = ? AND hotel_id = ?").bind(String(b.video), owm[1]).first() : null;
    if (b.action === "feature") { await env.DB.prepare("UPDATE lv_hotels SET ex = json_set(COALESCE(ex, '{}'), '$.fv', ?) WHERE id = ?").bind(v ? v.id : null, owm[1]).run(); return out({ ok: true }); }
    if (b.action === "reply" && v) { const txt = String(b.text || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 300);
      if (txt) await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("or:" + v.id, new Date().toISOString(), JSON.stringify({ t: txt })).run(); else await env.DB.prepare("DELETE FROM extras WHERE k = ?").bind("or:" + v.id).run();
      return out({ ok: true }); }
    return out({ error: "action" }, 400);
  }
  // Itinerario con IA a partir de sitios guardados (v13.5): POST {ids, days, lang}
  if (p === "/api/lv/itinerary" && req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    const ids = [...new Set((b.ids || []).filter((x) => /^[nwr]\d{1,14}$/.test(x)))].slice(0, 20), days = Math.max(1, Math.min(4, +b.days || 2)), en = b.lang === "en";
    if (ids.length < 2) return out({ error: "few" }, 400);
    if (!admin && (await usedKey(env, today(), "it:" + id.device)) >= 5) return out({ error: "limit" }, 429);
    await bumpKey(env, today(), "it:" + id.device, 1);
    const rows = (await env.DB.prepare(`SELECT id, name, cat, kind, city, lat, lng, ex FROM lv_hotels WHERE id IN (${ids.map(() => "?").join(",")})`).bind(...ids).all()).results || [];
    if (rows.length < 2) return out({ error: "few" }, 400);
    const list = rows.map((r) => { const x = exOf(r); return { id: r.id, name: r.name, type: r.cat || "hotel", city: r.city || "", lat: +(+r.lat).toFixed(4), lng: +(+r.lng).toFixed(4), hours: x.h || "" }; });
    const SCH = { type: "object", additionalProperties: false, required: ["title", "days"], properties: { title: { type: "string" }, days: { type: "array", items: { type: "object", additionalProperties: false, required: ["label", "stops"], properties: { label: { type: "string" }, stops: { type: "array", items: { type: "object", additionalProperties: false, required: ["id", "time", "tip"], properties: { id: { type: "string" }, time: { type: "string" }, tip: { type: "string" } } } } } } } } };
    const payload = { model: "claude-haiku-5-5", max_tokens: 1800, thinking: { type: "disabled" },
      system: (en ? "Plan a realistic trip itinerary in English." : "Planifica un itinerario de viaje realista en español de España.") + ` Use ONLY the given places (by id), ${days} day(s). Group nearby places on the same day using lat/lng, respect opening hours if given, put hotels as start/end of day (check-in/out), meals around 14:00 and 21:00 in Spain-style timing. Each tip max 18 words, concrete, no invented facts or prices, no em dashes. Short catchy title.`,
      messages: [{ role: "user", content: JSON.stringify(list) }], output_config: { format: { type: "json_schema", schema: SCH } } };
    try { const j = await claudeJSON(env, payload); const o = JSON.parse((j.content || []).filter((c) => c.type === "text").map((c) => c.text).join(""));
      const okIds = new Set(list.map((x) => x.id)); o.days = (o.days || []).slice(0, days).map((d) => ({ label: String(d.label).slice(0, 40), stops: (d.stops || []).filter((x) => okIds.has(x.id)).slice(0, 10).map((x) => ({ id: x.id, time: String(x.time).slice(0, 12), tip: String(x.tip).slice(0, 160) })) }));
      return out({ ok: true, plan: o, places: list }); }
    catch (e) { return out({ error: "ai", detail: String(e.message || e).slice(0, 100) }, 502); }
  }
  // Perfil público estilo link-in-bio (v13.2): bio y redes en extras so:<usuario>
  if (p === "/api/lv/social" && req.method === "POST") {
    if (!me) return out({ error: "auth" }, 401);
    const b = await req.json().catch(() => ({}));
    const h = (x) => String(x || "").trim().replace(/^@/, "").replace(/^https?:\/\/(www\.)?(instagram|tiktok|youtube)\.com\/@?/i, "").replace(/[^A-Za-z0-9_.-]/g, "").slice(0, 40);
    const web = String(b.web || "").trim().slice(0, 120);
    const soc = { bio: String(b.bio || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 160), ig: h(b.ig), tt: h(b.tt), yt: h(b.yt), web: /^https:\/\/[\w.-]+\.[a-z]{2,}(\/\S*)?$/i.test(web) ? web : "" };
    await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("so:" + me.id, new Date().toISOString(), JSON.stringify(soc)).run();
    return out({ ok: true, social: soc });
  }
  // RGPD (v12.5): descargar mis datos y pedir el borrado de la cuenta
  if (p === "/api/lv/me/export") {
    if (!me) return out({ error: "auth" }, 401);
    const vids = (await env.DB.prepare("SELECT id, hotel_id, created_at, dur, lat, lng, acc, dist, zones, status, views, clicks, bookings, likes FROM lv_videos WHERE user_id = ?").bind(me.id).all()).results || [];
    const cr = await env.DB.prepare("SELECT adult, payout, agreed_at, created_at FROM lv_creators WHERE user_id = ?").bind(me.id).first();
    const bk = (await env.DB.prepare("SELECT b.* FROM lv_bookings b JOIN lv_videos v ON v.id = b.video_id WHERE v.user_id = ?").bind(me.id).all().catch(() => ({ results: [] }))).results || [];
    return new Response(JSON.stringify({ exported_at: new Date().toISOString(), user: { id: me.id, handle: me.handle, name: me.name, email: me.email, created_at: me.created_at, lang: me.lang }, creator: cr || null, videos: vids, bookings: bk }, null, 2),
      { headers: { "content-type": "application/json", "content-disposition": `attachment; filename="linkveo-${me.handle}.json"`, "cache-control": "no-store" } });
  }
  if (p === "/api/lv/me/delete" && req.method === "POST") {
    if (!me) return out({ error: "auth" }, 401);
    await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("del:" + me.id, new Date().toISOString(), JSON.stringify({ handle: me.handle, email: me.email })).run();
    if (ctx) ctx.waitUntil(lvMail(env, ADMIN_MAIL, `Linkveo · petición de borrado @${me.handle}`, `<p>@${me.handle} (${String(me.email || "").replace(/[<>]/g, "")}) pide borrar su cuenta. Plazo legal: 30 días.</p>`));
    return out({ ok: true });
  }
  if (p === "/api/lv/me") {
    const cr = me ? await env.DB.prepare("SELECT adult, payout, agreed_at FROM lv_creators WHERE user_id = ?").bind(me.id).first() : null;
    const cf = req.cf || {};
    return out({ user: me ? { ...pubUser(me), email: me.email || "", verified: !!me.email_verified } : null, admin, creator: cr ? { adult: !!cr.adult, payout: cr.payout || "", agreed: !!cr.agreed_at } : null,
      geo: cf.latitude ? { lat: Number(cf.latitude), lng: Number(cf.longitude), city: cf.city || "", country: cf.country || "" } : null, r2: !!env.VIDEOS,
      rulesOk: me ? !!(await env.DB.prepare("SELECT 1 FROM extras WHERE k = ?").bind("rok:" + me.id).first().catch(() => null)) : false,
      terms: { cur: LV_TERMS.v, date: LV_TERMS.date, acc: cr ? await lvTermsAcc(env, me.id, cr.agreed_at) : 0 } });
  }

  if (p === "/api/lv/transparency") return out(await lvTransp(env, url.searchParams.get("lang") !== "en"), 200, { "cache-control": "public, max-age=300" });
  if (p === "/api/lv/earnings") return out(await lvEarnings(env), 200, { "cache-control": "public, max-age=300" });
  if (p === "/api/lv/numbers") return out(await lvNumbers(env, url.searchParams.get("lang") !== "en"), 200, { "cache-control": "public, max-age=300" });
  if (p === "/api/lv/press") return out(await lvPress(env, url.searchParams.get("lang") !== "en"), 200, { "cache-control": "public, max-age=300" });
  if (p === "/api/lv/stats") {
    const r = await env.DB.prepare("SELECT COUNT(*) videos, COUNT(DISTINCT user_id) creators, COUNT(DISTINCT hotel_id) hotels FROM lv_videos WHERE status = 'live'").first();
    const c = await env.DB.prepare("SELECT COUNT(DISTINCT h.city) n FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.status = 'live' AND h.city != ''").first();
    // M2: los dos recuentos que recorren toda la tabla de sitios (fichas reclamadas y total de sitios en el mapa) se guardan 6 h
    const sk = new Request("https://linkveo.com/__stats_slow_v1"); let slow = null;
    try { const hit = await caches.default.match(sk); if (hit) slow = await hit.json(); } catch {}
    if (!slow) {
      const [vb, pl] = await Promise.all([env.DB.prepare("SELECT COUNT(*) n FROM lv_hotels WHERE json_extract(ex, '$.cl') = 1").first().catch(() => ({ n: 0 })), env.DB.prepare("SELECT COUNT(*) n FROM lv_hotels").first().catch(() => ({ n: 0 }))]);
      slow = { verified: (vb && vb.n) || 0, places: (pl && pl.n) || 0 };
      if (slow.places) { try { await caches.default.put(sk, new Response(JSON.stringify(slow), { headers: { "content-type": "application/json", "cache-control": "public, max-age=21600" } })); } catch {} }
    }
    const sv = await env.DB.prepare("SELECT COUNT(DISTINCT hotel_id) n FROM lv_videos WHERE status = 'live' AND verified = 1").first().catch(() => ({ n: 0 })); // U86: métrica estrella
    return out({ ...r, cities: c.n, verified: slow.verified, places: slow.places, sitesV: (sv && sv.n) || 0 }, 200, { "cache-control": "public, max-age=60" });
  }

  if (p === "/api/lv/hotels") {
    if (url.searchParams.get("withvideo")) {
      const rows = (await env.DB.prepare("SELECT h.id, h.name, h.lat, h.lng, h.kind, h.cat, h.stars, h.city, COUNT(v.id) nv FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.status = 'live' GROUP BY h.id LIMIT 5000").all()).results || [];
      return out({ hotels: rows }, 200, { "cache-control": "public, max-age=60" });
    }
    const b = (url.searchParams.get("bbox") || "").split(",").map(Number);
    if (b.length !== 4 || b.some((x) => !isFinite(x))) return out({ error: "bbox" }, 400);
    let [s, w, n, e] = b;
    s = Math.max(-85, s); n = Math.min(85, n); w = Math.max(-180, w); e = Math.min(180, e);
    const info = await missingTiles(env, s, w, n, e);
    if (info.tooBig) return out({ hotels: [], zoom: true });
    let partial = false;
    if (info.bb) {
      // La consulta completa (con restaurantes y bares) sigue en segundo plano y marca la zona como hecha.
      // El navegador vuelve a pedir y va apareciendo todo.
      const full = overpass(osmQuery(info.bb), null, 45000).then((j) => storeHotels(env, j.elements, info.bb, "s").then(() => true));
      if (ctx) ctx.waitUntil(full.catch((err) => logFail(env, "osm", info.bb.join(","), String(err.message || err).slice(0, 300), null)));
      // A la vez: la zona visible con la consulta ligera (rápida) y Photon. Se responde con lo primero que llegue (máx. 6,5 s)
      const vis = [s, w, n, e].map((x) => +x.toFixed(4));
      const light = overpass(osmQueryQ(LIGHTQ, vis, 10), null, 9000).then((j) => storeHotelsOnly(env, j.elements)).catch(() => 0);
      const ph = photon(vis).then((els) => els.length ? storeHotelsOnly(env, els) : 0).catch(() => 0);
      const okFull = await Promise.race([full.catch(() => false), new Promise((r) => setTimeout(() => r(false), 1500))]);
      if (!okFull) {
        partial = true;
        const first = await Promise.race([light.then((x) => x > 0 ? x : ph), new Promise((r) => setTimeout(() => r(0), 6500))]);
        if (!first) await Promise.race([Promise.all([light, ph]), new Promise((r) => setTimeout(r, 1500))]);
        if (ctx) ctx.waitUntil(Promise.all([light, ph]));
      }
    }
    const rows = (await env.DB.prepare(`SELECT h.id, h.name, h.lat, h.lng, h.kind, h.cat, h.stars, h.city, COALESCE(h.views, 0) hv, (COALESCE(h.web, '') != '') w, json_extract(h.ex, '$.h') oh, json_extract(h.ex, '$.nr') nr, json_extract(h.ex, '$.f') fr, json_extract(h.ex, '$.img') im, (SELECT COUNT(*) FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live') nv,
      (SELECT GROUP_CONCAT(v.zones) FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live' AND COALESCE(v.zones, '') != '') vt
      FROM lv_hotels h WHERE h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ? LIMIT 4000`).bind(s, n, w, e).all()).results || [];
    // respuesta compacta (v16.23): sin campos vacíos ni ceros y coordenadas a 5 decimales (≈1 m); el mapa trata lo que falta como 0
    for (const r of rows) { if (r.im != null) r.im = wthumb(r.im, 120); r.lat = Math.round(r.lat * 1e5) / 1e5; r.lng = Math.round(r.lng * 1e5) / 1e5; if (r.vt) r.vt = [...new Set(String(r.vt).split(","))].filter(Boolean).join(","); for (const k in r) if (k !== "id" && k !== "name" && (r[k] == null || r[k] === 0 || r[k] === "")) delete r[k]; }
    return out({ hotels: rows, ...(partial ? { partial: true } : {}) });
  }

  if (p === "/api/lv/barrio") {
    const c = SEO_CITIES.find((x) => x[0] === url.searchParams.get("city")), b = c && (BARRIOS[c[0]] || []).find((x) => x[0] === url.searchParams.get("b"));
    if (!b) return out({ error: "not_found" }, 404);
    return out({ city: { slug: c[0], name: c[1] }, barrio: { slug: b[0], name: b[1], lat: b[2], lng: b[3] }, others: BARRIOS[c[0]].filter((x) => x[0] !== b[0]).map((x) => ({ slug: x[0], name: x[1] })), places: await barrioRows(env, b) }, 200, { "cache-control": "public, max-age=900" });
  }
  // Misiones abiertas de una ciudad para captar creadores (v16.21): /gana/<ciudad>
  if (p === "/api/lv/earn") {
    const c = SEO_CITIES.find((x) => x[0] === url.searchParams.get("city"));
    if (!c) return out({ error: "not_found" }, 404);
    const [r, ch] = await Promise.all([lvEarnRows(env, c), lvChallenge(env, c).catch(() => null)]);
    return out({ city: { slug: c[0], name: c[1], lat: c[2], lng: c[3] }, ...r, challenge: ch }, 200, { "cache-control": "public, max-age=300" });
  }
  // U12: reto de lanzamiento por ciudad, dato real (vídeos publicados en la ciudad). Público, sin datos personales: solo handle y nº de vídeos.
  if (p === "/api/lv/challenge") {
    const c = SEO_CITIES.find((x) => x[0] === url.searchParams.get("city"));
    if (!c) return out({ error: "not_found" }, 404);
    return out({ city: { slug: c[0], name: c[1] }, challenge: await lvChallenge(env, c) }, 200, { "cache-control": "public, max-age=120" });
  }
  if (p === "/api/lv/sector") {
    const sc = await lvSector(env, url.searchParams.get("k"), url.searchParams.get("lang") !== "en");
    if (!sc) return out({ error: "not_found" }, 404);
    return out({ title: sc.title, html: sc.html }, 200, { "cache-control": "public, max-age=600" });
  }
  if (p === "/api/lv/guide") {
    const c = SEO_CITIES.find((x) => x[0] === url.searchParams.get("city"));
    if (!c) return out({ error: "not_found" }, 404);
    return out(await lvGuide(env, c), 200, { "cache-control": "public, max-age=1800" });
  }
  // U13: embajadores. Ranking real: invitados (users.ref_by) que han publicado vídeo; con ?city= solo cuentan vídeos de esa ciudad. Público: solo handle y números.
  if (p === "/api/lv/ambassadors") {
    const cs = url.searchParams.get("city"), c = cs ? SEO_CITIES.find((x) => x[0] === cs) : null;
    if (cs && !c) return out({ error: "not_found" }, 404);
    return out({ city: c ? { slug: c[0], name: c[1] } : null, ambassadors: await lvAmbassadors(env, c, 30) }, 200, { "cache-control": "public, max-age=300" });
  }
  if (p === "/api/lv/explore") {
    const fk = url.searchParams.get("cat") || "", flt = SEO_FILT[fk];
    const c = SEO_CITIES.find((x) => x[0] === url.searchParams.get("city")), cat = flt ? "hotel" : SEO_CATS[fk];
    if (!c || !cat) return out({ error: "not_found" }, 404);
    if (flt) { const d = 0.08, es = url.searchParams.get("lang") !== "en";
      const rows = (await env.DB.prepare(`SELECT h.id, h.name, h.lat, h.lng, h.kind, h.cat, h.stars, h.city, COALESCE(h.views, 0) hv, json_extract(h.ex, '$.img') img, (SELECT COUNT(*) FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live') nv,
        (SELECT thumb_key FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live' AND thumb_key IS NOT NULL ORDER BY views DESC LIMIT 1) t
        FROM lv_hotels h WHERE h.cat = 'hotel' AND ${flt.w} AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ? ORDER BY nv DESC, hv DESC, (h.stars IS NULL), h.stars DESC LIMIT 60`).bind(c[2] - d, c[2] + d, c[3] - d, c[3] + d).all()).results || [];
      const it = await env.DB.prepare("SELECT json FROM extras WHERE k = ?").bind(`ct:${c[0]}:${fk}:${es ? "es" : "en"}`).first();
      const [fcn, fco] = await Promise.all([env.DB.prepare(`SELECT COUNT(*) n FROM lv_hotels h WHERE h.cat = 'hotel' AND ${flt.w} AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ?`).bind(c[2] - d, c[2] + d, c[3] - d, c[3] + d).first().catch(() => ({ n: 0 })), lvFiltCity(env, c[0]).catch(() => ({}))]);
      return out({ count: (fcn && fcn.n) || 0, fcounts: fco, intro: it ? JSON.parse(it.json).t : null, city: { slug: c[0], name: c[1], lat: c[2], lng: c[3] }, cat: "hotel", filter: fk, title: es ? `${flt.es[0]} en ${c[1]} (${new Date().getFullYear()}): míralos por dentro en vídeo` : `${flt.en[0]} in ${c[1]} (${new Date().getFullYear()}): see them inside on video`, places: rows.map((r) => ({ ...r, thumb: r.t ? "/media/" + r.t : null, t: undefined })) }, 200, { "cache-control": "public, max-age=600" }); }
    const d = 0.06;
    // U64: filtro por lo que se ve en los vídeos (zonas que marca el creador y etiquetas de la IA). Solo vídeos publicados.
    const vt = LV_VT.includes(url.searchParams.get("vt") || "") ? url.searchParams.get("vt") : "";
    const rows = (await env.DB.prepare(`SELECT h.id, h.name, h.lat, h.lng, h.kind, h.cat, h.stars, h.city, COALESCE(h.views, 0) hv, json_extract(h.ex, '$.img') img, (SELECT COUNT(*) FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live') nv,
      (SELECT thumb_key FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live' AND thumb_key IS NOT NULL ORDER BY views DESC LIMIT 1) t
      FROM lv_hotels h WHERE h.cat = ? AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ?${vt ? " AND EXISTS (SELECT 1 FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live' AND (',' || COALESCE(v.zones, '') || ',') LIKE ?)" : ""} ORDER BY nv DESC, hv DESC, (h.stars IS NULL), h.stars DESC LIMIT 60`).bind(cat, c[2] - d, c[2] + d, c[3] - d, c[3] + d, ...(vt ? ["%," + vt + ",%"] : [])).all()).results || [];
    const vtc = {};
    for (const r of ((await env.DB.prepare("SELECT v.hotel_id, v.zones FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.status = 'live' AND COALESCE(v.zones, '') != '' AND h.cat = ? AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ?").bind(cat, c[2] - d, c[2] + d, c[3] - d, c[3] + d).all().catch(() => ({ results: [] }))).results || []))
      for (const z of new Set(String(r.zones).split(","))) if (LV_VT.includes(z)) (vtc[z] = vtc[z] || new Set()).add(r.hotel_id);
    for (const k in vtc) vtc[k] = vtc[k].size;
    if (!rows.length && ctx) ctx.waitUntil(lvAutoSeed(env, c[0]).catch(() => {}));
    // fotos al vuelo (v16.28): los 4 primeros sitios sin foto ni búsqueda previa se enriquecen en segundo plano para la próxima visita
    if (ctx && ["museum", "sight", "hotel"].includes(cat)) { const ids = rows.filter((r) => !r.img).slice(0, 24).map((r) => r.id);
      if (ids.length) ctx.waitUntil((async () => { const hs = (await env.DB.prepare(`SELECT * FROM lv_hotels WHERE id IN (${ids.map(() => "?").join(",")}) AND (ex IS NULL OR json_extract(ex, '$.pt') IS NULL) LIMIT 4`).bind(...ids).all()).results || []; for (const h of hs) await ensureWiki(env, h).catch(() => {}); })().catch(() => {})); }
    const it = await env.DB.prepare("SELECT json FROM extras WHERE k = ?").bind(`ct:${c[0]}:${fk}:${url.searchParams.get("lang") === "en" ? "en" : "es"}`).first();
    const fco = cat === "hotel" ? await lvFiltCity(env, c[0]).catch(() => ({})) : null;
    return out({ ...(fco ? { fcounts: fco } : {}), ...(Object.keys(vtc).length ? { vtc } : {}), ...(vt ? { vt } : {}), intro: it ? JSON.parse(it.json).t : null, city: { slug: c[0], name: c[1], lat: c[2], lng: c[3] }, cat, places: rows.map((r) => ({ ...r, thumb: r.t ? "/media/" + r.t : null, t: undefined })) }, 200, { "cache-control": "public, max-age=600" });
  }

  // Varios sitios a la vez (comparar hoteles, listas compartidas): /api/lv/places?ids=n1,w2,n3 (máx. 12)
  if (p === "/api/lv/places") {
    const ids = [...new Set(String(url.searchParams.get("ids") || "").split(",").filter((x) => /^[nwr]\d{1,14}$/.test(x)))].slice(0, 12);
    if (!ids.length) return out({ places: [] });
    const rows = (await env.DB.prepare(`SELECT h.id, h.name, h.lat, h.lng, h.kind, h.cat, h.stars, h.city, h.country, h.ex, COALESCE(h.views, 0) hv, json_extract(h.ex, '$.img') img, (SELECT COUNT(*) FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live') nv,
      (SELECT v.id || '|' || v.r2_key || '|' || COALESCE(v.thumb_key, '') FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live' ORDER BY (v.bookings * 50 + v.clicks * 3 + v.views / 20) DESC LIMIT 1) bv,
      (SELECT COALESCE(SUM(v.bookings), 0) FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live') bk
      FROM lv_hotels h WHERE h.id IN (${ids.map(() => "?").join(",")})`).bind(...ids).all()).results || [];
    const by = new Map(rows.map((r) => [r.id, r]));
    return out({ places: ids.map((i) => by.get(i)).filter(Boolean).map((r) => { const ex = exOf(r), [vid, key, th] = (r.bv || "").split("|");
      return { id: r.id, name: r.name, lat: r.lat, lng: r.lng, kind: r.kind, cat: r.cat || "hotel", stars: r.stars, city: r.city, hv: r.hv, nv: r.nv, bookings: r.bk,
        img: ex.img || ex.i || null, desc: ex.d || null, hours: ex.h || null, addr: ex.a || null, book: AFF[r.cat || "hotel"] ? "/goh/" + r.id : null,
        svc: { wifi: ex.wf, parking: ex.pk, pets: ex.dg, wheel: ex.wc, rooms: ex.rm, pool: ex.sp, ac: ex.ac, breakfast: ex.bf },
        video: vid ? { id: vid, src: "/media/" + key, thumb: th ? "/media/" + th : null } : null }; }) }, 200, { "cache-control": "public, max-age=120" });
  }

  const npm = p.match(/^\/api\/lv\/near\/([a-z0-9-]{3,50})$/);
  if (npm) { const c = NEAR_POI[npm[1]]; if (!c) return out({ error: "not_found" }, 404);
    let rows = await nearPoiRows(env, npm[1]);
    if (rows.length < 3 && ctx) ctx.waitUntil((async () => { const info = await missingTiles(env, c[2] - 0.045, c[3] - 0.06, c[2] + 0.045, c[3] + 0.06); if (info.bb) { try { const j = await overpass(osmQuery(info.bb), null, 55000); await storeHotels(env, j.elements || [], info.bb, "s"); } catch {} } })().catch(() => {}));
    return out({ poi: { slug: npm[1], es: c[0], en: c[1], lat: c[2], lng: c[3], kind: npm[1].startsWith("aeropuerto") ? "air" : "rail" }, places: rows.map((r) => ({ ...r, thumb: r.t ? "/media/" + r.t : null, t: undefined })), all: Object.entries(NEAR_POI).map(([k, v]) => ({ slug: k, es: v[0], en: v[1] })) }, 200, { "cache-control": "public, max-age=600" }); }
  const chm = p.match(/^\/api\/lv\/chain\/([a-z0-9-]{2,30})$/);
  if (chm) { const rows = await chainRows(env, chm[1]); if (!rows) return out({ error: "not_found" }, 404);
    return out({ chain: { slug: chm[1], name: CHAINS[chm[1]][0] }, places: rows.map((r) => ({ ...r, thumb: r.t ? "/media/" + r.t : null, t: undefined })), chains: Object.entries(CHAINS).map(([k, v]) => ({ slug: k, name: v[0] })) }, 200, { "cache-control": "public, max-age=600" }); }
  // Corregir datos de una ficha (v14.2): cerrado, ubicación, nombre, horario, web, otro
  const fxm = p.match(/^\/api\/lv\/fix\/([nwr]\d{1,14})$/);
  if (fxm && req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    const kind = ["closed", "location", "name", "hours", "web", "norec", "other"].includes(b.kind) ? b.kind : "other";
    // U59: "No me graben": el negocio deja nombre y email; se aplica en /moderar o solo a las 24 h (lvNoRecApply)
    const nr = kind === "norec" ? { name: String(b.name || "").replace(/[<>]/g, "").trim().slice(0, 80), email: String(b.email || "").trim().toLowerCase().slice(0, 120) } : null;
    if (nr && (nr.name.length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(nr.email))) return out({ error: "contact" }, 400);
    if ((await usedKey(env, today(), "fx:" + id.ip)) >= 20) return out({ error: "too_many" }, 429);
    await bumpKey(env, today(), "fx:" + id.ip, 1);
    await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("fx:" + fxm[1] + ":" + id.device, new Date().toISOString(), JSON.stringify({ kind, note: String(b.note || "").replace(/[<>]/g, "").slice(0, 300), ...(nr || {}) })).run();
    return out({ ok: true, ...(nr ? { norec: true } : {}) });
  }
  // Estado del servicio (v14.8): base de datos, vídeos y último cron
  if (p === "/api/lv/changes") return out({ changes: LV_CHANGES }, 200, { "cache-control": "public, max-age=3600" });
  if (p === "/api/lv/uptime") return out(await lvUptime(env), 200, { "cache-control": "public, max-age=120" }); // U94
  if (p === "/api/lv/push") { // U96: suscripción a avisos push (apagado sin claves VAPID)
    if (req.method !== "POST") return out({ on: lvPushOn(env), key: lvPushOn(env) ? env.VAPID_PUBLIC : null }, 200, { "cache-control": "no-store" });
    if (!lvPushOn(env)) return out({ ok: true, off: true });
    if (!me) return out({ error: "login" }, 401);
    const b = await req.json().catch(() => ({})); const ep = String(b.endpoint || "");
    if (!LV_PUSH_RE.test(ep)) return out({ error: "endpoint" }, 400);
    await env.DB.prepare(LV_PUSH_SQL).run().catch(() => {});
    if (b.off) await env.DB.prepare("DELETE FROM lv_push WHERE endpoint = ? AND user_id = ?").bind(ep, me.id).run();
    else await env.DB.prepare("INSERT OR REPLACE INTO lv_push (endpoint, user_id, created_at, fails) VALUES (?, ?, ?, 0)").bind(ep, me.id, new Date().toISOString()).run();
    return out({ ok: true });
  }
  if (p === "/api/lv/push/last") { const r = me ? await env.DB.prepare("SELECT json FROM extras WHERE k = ?").bind("pl:" + me.id).first().catch(() => null) : null; let m = {}; try { m = JSON.parse(r ? r.json : "{}"); } catch {} return out(m, 200, { "cache-control": "no-store" }); }
  if (p === "/api/lv/status") {
    const t0 = Date.now(); let db = false, r2 = false;
    try { await env.DB.prepare("SELECT 1").first(); db = true; } catch {}
    const dbMs = Date.now() - t0;
    try { r2 = !!env.VIDEOS && (await env.VIDEOS.list({ limit: 1 })) != null; } catch {}
    const last = await env.DB.prepare("SELECT MAX(fetched_at) t FROM lv_tiles2").first().catch(() => ({}));
    const bk = await env.DB.prepare("SELECT json FROM extras WHERE k = 'bk:last'").first().catch(() => null); let backup = null; try { const b = bk ? JSON.parse(bk.json) : null; backup = b ? { at: b.at, ok: !!b.ok } : null; } catch {}
    return out({ ok: db && r2, db, dbMs, r2, lastSeed: last && last.t, backup, at: new Date().toISOString() }, 200, { "cache-control": "no-store" });
  }
  // Buscar sitios por nombre en toda la base (v14.1): /api/lv/find?q=molina
  // U32: búsqueda global (ciudades, barrios y sitios) para la paleta de búsqueda de todas las páginas
  if (p === "/api/lv/qs") {
    const q = String(url.searchParams.get("q") || "").trim().slice(0, 60), nz = (x) => String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (q.length < 2) return out({ cities: [], barrios: [], places: [] });
    const nq = nz(q), sc = (n) => { const x = nz(n); return x === nq ? 0 : x.startsWith(nq) ? 1 : (" " + x).includes(" " + nq) ? 2 : x.includes(nq) ? 3 : 9; };
    const cities = SEO_CITIES.map((c) => ({ slug: c[0], name: c[1], r: sc(c[1]) })).filter((c) => c.r < 9).sort((a, b) => a.r - b.r).slice(0, 5).map(({ slug, name }) => ({ slug, name }));
    const barrios = [];
    for (const [ck, list] of Object.entries(BARRIOS)) { const cn = (SEO_CITIES.find((c) => c[0] === ck) || [ck, ck])[1]; for (const b of list) { const r = sc(b[1]); if (r < 9) barrios.push({ city: ck, cityName: cn, slug: b[0], name: b[1], r }); } }
    barrios.sort((a, b) => a.r - b.r);
    let places = [];
    if (q.length >= 3) {
      const like = "%" + q.toLowerCase().replace(/[%_]/g, " ") + "%";
      places = ((await env.DB.prepare("SELECT h.id, h.name, h.cat, h.kind, h.stars, h.city, (SELECT COUNT(*) FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live') nv FROM lv_hotels h WHERE lower(h.name) LIKE ? AND h.cat != 'closed' LIMIT 40").bind(like).all().catch(() => ({ results: [] }))).results || [])
        .map((h) => ({ ...h, r: sc(h.name) * 10 - Math.min(9, h.nv || 0) })).sort((a, b) => a.r - b.r).slice(0, 7).map(({ r, ...h }) => h);
    }
    return out({ cities, barrios: barrios.slice(0, 5).map(({ r, ...b }) => b), places }, 200, { "cache-control": "public, max-age=300" });
  }
  if (p === "/api/lv/find") {
    const q = String(url.searchParams.get("q") || "").trim().slice(0, 60);
    if (q.length < 3) return out({ places: [] });
    // M10: sin importar tildes ni eñes ("malaga" encuentra "Málaga", "pena" encuentra "Peña"): cada vocal o n es un comodín de un carácter
    const like = "%" + q.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[%_]/g, " ").replace(/[aeioun]/g, "_") + "%";
    let rows = (await env.DB.prepare(`SELECT h.id, h.name, h.lat, h.lng, h.cat, h.kind, h.stars, h.city, (SELECT COUNT(*) FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live') nv FROM lv_hotels h WHERE lower(h.name) LIKE ? AND h.cat != 'closed' ORDER BY nv DESC, COALESCE(h.views, 0) DESC LIMIT 40`).bind(like).all()).results || [];
    const nq = (x) => String(x || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""), qn = nq(q);
    rows = rows.filter((r) => nq(r.name).includes(qn)).slice(0, 8);
    return out({ places: rows }, 200, { "cache-control": "public, max-age=300" });
  }
  // Índice de ciudades con número de sitios y vídeos (v12.1)
  if (p === "/api/lv/cities") {
    const rows = (await env.DB.prepare("SELECT substr(tile, 1, instr(tile, '_') - 1) la, substr(tile, instr(tile, '_') + 1) lo, COUNT(*) n FROM lv_hotels GROUP BY tile").all()).results || [];
    const vids = (await env.DB.prepare("SELECT h.lat, h.lng FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.status = 'live'").all()).results || [];
    const cnt = (c, list, f) => list.reduce((a, r) => a + (Math.abs(f(r)[0] - c[2]) < 0.07 && Math.abs(f(r)[1] - c[3]) < 0.07 ? (r.n || 1) : 0), 0);
    return out({ cities: SEO_CITIES.map((c) => ({ slug: c[0], name: c[1], lat: c[2], lng: c[3], places: cnt(c, rows, (r) => [(+r.la + 0.5) / 10, (+r.lo + 0.5) / 10]), videos: cnt(c, vids, (r) => [r.lat, r.lng]), ...(BARRIOS[c[0]] ? { barrios: BARRIOS[c[0]].map((b) => [b[0], b[1]]) } : {}), country: Object.keys(COUNTRIES).find((k) => COUNTRIES[k][2].includes(c[0])) || null })), countries: COUNTRIES }, 200, { "cache-control": "public, max-age=3600" });
  }

  if (p === "/api/lv/ingest" && req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    const bb = Array.isArray(b.bb) ? b.bb.map(Number) : [];
    if (bb.length !== 4 || bb.some((x) => !isFinite(x)) || bb[2] - bb[0] > 0.41 || bb[3] - bb[1] > 0.41 || bb[2] <= bb[0] || bb[3] <= bb[1]) return out({ error: "bb" }, 400);
    if (!Array.isArray(b.elements) || b.elements.length > 4000) return out({ error: "elements" }, 400);
    if ((await usedKey(env, today(), "ing:" + id.ip)) >= 60) return out({ error: "too_many" }, 429);
    await bumpKey(env, today(), "ing:" + id.ip, 1);
    const els = b.elements.filter((x) => x && (x.type === "node" || x.type === "way") && Number.isFinite(+x.id) && x.tags && catOf(x.tags));
    const n2 = await storeHotels(env, els, bb, "c");
    return out({ ok: true, n: n2 });
  }

  const hm = p.match(/^\/api\/lv\/hotel\/([nwr]\d{1,14})$/);
  if (hm) {
    const sp = url.searchParams, hint = sp.get("n") && CATS[sp.get("c")] && isFinite(+sp.get("lat")) && isFinite(+sp.get("lng")) ? { name: sp.get("n").slice(0, 120), lat: +sp.get("lat"), lng: +sp.get("lng"), cat: sp.get("c") } : null;
    const h = await hotelById(env, hm[1], hint, ctx);
    if (!h) return out({ error: "not_found" }, 404);
    // M10: las visitas de robots no suben el contador de vistas (decide "Muy buscado" y los rankings de más buscados)
    if (ctx && !LV_BOT.test(req.headers.get("user-agent") || "")) ctx.waitUntil((async () => { const k = "lvh:" + h.id + ":" + id.device; if (await usedKey(env, today(), k)) return; await bumpKey(env, today(), k, 1); await env.DB.prepare("UPDATE lv_hotels SET views = COALESCE(views, 0) + 1 WHERE id = ?").bind(h.id).run(); })().catch(() => {}));
    const vids = (await env.DB.prepare(`SELECT ${VCOLS} FROM lv_videos v JOIN users u ON u.id = v.user_id WHERE v.hotel_id = ? AND v.status = 'live' ORDER BY (v.bookings * 50 + v.clicks * 3 + v.views / 20) DESC, v.created_at DESC LIMIT 60`).bind(h.id).all()).results || [];
    // ciudad y Wikipedia: como mucho 1,5 s; si tardan, siguen en segundo plano para la próxima visita
    const enrich = Promise.all([ensureCity(env, h), ensureWiki(env, h)]).catch(() => {});
    await Promise.race([enrich, new Promise((r) => setTimeout(r, 1500))]);
    if (ctx) ctx.waitUntil(enrich);
    const ex = exOf(h);
    // valoraciones y notas de los creadores (extras vm:<vídeo>)
    const meta = vids.length ? new Map(((await env.DB.prepare(`SELECT k, json FROM extras WHERE k IN (${vids.map(() => "?").join(",")})`).bind(...vids.map((v) => "vm:" + v.id)).all()).results || []).map((r) => { try { return [r.k.slice(3), JSON.parse(r.json)]; } catch { return [r.k.slice(3), {}]; } })) : new Map();
    const rates = [...meta.values()].map((m) => m.rate).filter(Boolean);
    const reps = vids.length ? new Map(((await env.DB.prepare(`SELECT k, json FROM extras WHERE k IN (${vids.map(() => "?").join(",")})`).bind(...vids.map((v) => "or:" + v.id)).all()).results || []).map((r) => { try { return [r.k.slice(3), JSON.parse(r.json).t]; } catch { return [r.k.slice(3), ""]; } })) : new Map();
    const ownEm = await ownerOf(env, h.id), isOwner = admin || !!(me && ownEm && me.email_verified && ownEm === String(me.email || "").toLowerCase());
    const fvId = exOf(h).fv; if (fvId) vids.sort((a, b) => (b.id === fvId) - (a.id === fvId));
    // Cerca de aquí: los 8 sitios más próximos (cualquier tipo), con nº de vídeos
    const dd = 0.012;
    const near = ((await env.DB.prepare(`SELECT h.id, h.name, h.cat, h.lat, h.lng, (SELECT COUNT(*) FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live') nv FROM lv_hotels h WHERE h.id != ? AND h.cat != 'closed' AND COALESCE(json_extract(h.ex, '$.nr'), 0) != 1 AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ? ORDER BY (h.lat - ?) * (h.lat - ?) + (h.lng - ?) * (h.lng - ?) * ? LIMIT 40`).bind(h.id, h.lat - dd, h.lat + dd, h.lng - dd, h.lng + dd, h.lat, h.lat, h.lng, h.lng, Math.cos(h.lat * Math.PI / 180) ** 2).all()).results || [])
      .map((r) => ({ ...r, d: Math.round(haversine(h.lat, h.lng, r.lat, r.lng)) })).sort((a, b) => a.d - b.d).filter((r, i, arr) => arr.findIndex((x) => x.name.toLowerCase() === r.name.toLowerCase()) === i).slice(0, 8);
    // Qué hacer cerca (v16.10): museos y monumentos más próximos a menos de 2 km, con su enlace de entradas
    const td = 0.02, todo = (h.cat || "hotel") === "hotel" ? ((await env.DB.prepare(`SELECT h.id, h.name, h.cat, h.lat, h.lng, json_extract(h.ex, '$.img') img FROM lv_hotels h WHERE h.cat IN ('museum', 'sight') AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ? ORDER BY (json_extract(h.ex, '$.w') IS NULL), (h.lat - ?) * (h.lat - ?) + (h.lng - ?) * (h.lng - ?) LIMIT 30`).bind(h.lat - td, h.lat + td, h.lng - td * 1.3, h.lng + td * 1.3, h.lat, h.lat, h.lng, h.lng).all().catch(() => ({ results: [] }))).results || [])
      .map((r) => ({ ...r, d: Math.round(haversine(h.lat, h.lng, r.lat, r.lng)) })).filter((r) => r.d <= 2000).sort((a, b) => (!!b.img - !!a.img) || a.d - b.d).slice(0, 4).map((r) => (r.img ? { ...r, img: wthumb(r.img, 330) } : r)) : [];
    return out({ hotel: { id: h.id, name: h.name, lat: h.lat, lng: h.lng, kind: h.kind, stars: h.stars, city: h.city, country: h.country, web: h.web, maps: mapsUrl(h), cat: h.cat || "hotel", hot: (h.views || 0) >= HOT, book: AFF[h.cat || "hotel"] ? "/goh/" + h.id : null, aff: AFF[h.cat || "hotel"] ? AFF[h.cat || "hotel"].name : null, exact: (h.cat || "hotel") === "hotel",
      hours: ex.h || null, phone: ex.p || null, cuisine: ex.c || null, addr: ex.a || null, desc: ex.d || null, img: ex.img || ex.i || null, imgSrc: ex.ws && ex.img ? ex.ws : ex.img && ex.w ? "https://" + ex.w.split(":")[0] + ".wikipedia.org/wiki/" + encodeURIComponent(ex.w.split(":").slice(1).join(":").replace(/ /g, "_")) : null, free: !!ex.f, norec: !!ex.nr,
      svc: { wifi: ex.wf, parking: ex.pk, pets: ex.dg, wheel: ex.wc, rooms: ex.rm, beds: ex.bd, pool: ex.sp, ac: ex.ac, breakfast: ex.bf, ci: ex.ci, co: ex.co },
      wa: ex.wa || null, email: ex.em || null, menu: ex.mn || null, views: (h.views || 0) + 1, claimed: !!ex.cl, seen: lvSeen(vids.map((v) => v.zones)), look: vids.length >= 2 ? await lvLook(env, h.id) : null,
      firstBy: vids.length ? (() => { const f = vids.reduce((a, b) => (a.created_at < b.created_at ? a : b)); return { handle: f.handle, at: f.created_at }; })() : null,
      bookings: vids.reduce((a, v) => a + (v.bookings || 0), 0), rating: rates.length ? { avg: Math.round(rates.reduce((a, b) => a + b, 0) / rates.length * 10) / 10, n: rates.length } : null }, partners: partnersFor(h), center: (() => { const k = nearCity(h.lat, h.lng), c = k && SEO_CITIES.find((x) => x[0] === k); return c ? { slug: c[0], name: c[1], d: Math.round(haversine(h.lat, h.lng, c[2], c[3])) } : null; })(), todo, videos: vids.map((v) => ({ ...pubVideo(v), ...(meta.get(v.id) || {}), ...(reps.get(v.id) ? { reply: reps.get(v.id) } : {}), ...(v.id === fvId ? { featured: true } : {}) })), owner: isOwner, near });
  }

  const sv = p.match(/^\/api\/lv\/video\/([A-Za-z0-9]{8,14})$/);
  if (sv) {
    const r = await env.DB.prepare(`SELECT ${VCOLS}, h.name hname, h.city hcity, h.lat hlat, h.lng hlng, h.cat hcat FROM lv_videos v JOIN users u ON u.id = v.user_id JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.id = ? AND v.status = 'live'`).bind(sv[1]).first();
    if (!r) return out({ error: "not_found" }, 404);
    return out({ video: pubVideo(r) });
  }

  if (p === "/api/lv/search") {
    const q = String(url.searchParams.get("q") || "").trim().slice(0, 80);
    if (q.length < 2) return out({ results: [] });
    const k = "geo:" + q.toLowerCase();
    const c = await env.DB.prepare("SELECT json FROM extras WHERE k = ?").bind(k).first();
    if (c) return out({ results: JSON.parse(c.json) });
    const r = await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&accept-language=" + (url.searchParams.get("lang") === "en" ? "en" : "es") + "&q=" + encodeURIComponent(q), { headers: { "user-agent": UA } }).catch(() => null);
    const j = r && r.ok ? await r.json().catch(() => []) : [];
    const res = (j || []).map((x) => ({ name: x.display_name, lat: Number(x.lat), lng: Number(x.lon), bbox: x.boundingbox && x.boundingbox.map(Number), type: x.type }));
    if (res.length) await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind(k, new Date().toISOString(), JSON.stringify(res)).run();
    return out({ results: res });
  }

  if (p === "/api/lv/feed" && url.searchParams.get("following")) {
    if (!me) return out({ videos: [] });
    const rows = (await env.DB.prepare(`SELECT ${VCOLS}, h.name hname, h.city hcity, h.lat hlat, h.lng hlng, h.cat hcat FROM lv_videos v JOIN users u ON u.id = v.user_id JOIN lv_hotels h ON h.id = v.hotel_id
      WHERE v.status = 'live' AND v.user_id IN (SELECT followee FROM follows WHERE follower = ?) ORDER BY v.created_at DESC LIMIT 40`).bind(me.id).all()).results || [];
    return out({ videos: rows.map(pubVideo) });
  }

  if (p === "/api/lv/aff") return out({ aff: Object.fromEntries(Object.keys(CATS).map((k) => [k, AFF[k] ? AFF[k].name : null])) }, 200, { "cache-control": "public, max-age=600" });


  if (p === "/api/lv/feed") {
    const city = url.searchParams.get("city"), before = url.searchParams.get("before") || "";
    const okB = /^\d{4}-\d{2}-\d{2}T[\d:.]+Z$/.test(before);
    const rows = (await env.DB.prepare(`SELECT ${VCOLS}, h.name hname, h.city hcity, h.lat hlat, h.lng hlng, h.cat hcat FROM lv_videos v JOIN users u ON u.id = v.user_id JOIN lv_hotels h ON h.id = v.hotel_id
      WHERE v.status = 'live' ${city ? "AND h.city = ?" : ""} ${okB ? "AND v.created_at < ?" : ""} ORDER BY v.created_at DESC LIMIT 40`).bind(...(city ? [city] : []), ...(okB ? [before] : [])).all()).results || [];
    return out({ videos: rows.map(pubVideo), next: rows.length === 40 ? rows[rows.length - 1].created_at : null }, 200, { "cache-control": "public, max-age=30" });
  }

  if (p === "/api/lv/top") {
    const since = url.searchParams.get("scope") === "week" ? new Date(Date.now() - 7 * 86400e3).toISOString() : "0";
    const city = url.searchParams.get("city");
    const rows = (await env.DB.prepare(`SELECT u.handle, u.name, COUNT(v.id) videos, SUM(v.views) views, SUM(v.bookings) bookings, CAST(SUM(${POINTS}) AS INTEGER) + ${city ? "0" : REF_PTS} points
      FROM lv_videos v JOIN users u ON u.id = v.user_id ${city ? "JOIN lv_hotels h ON h.id = v.hotel_id" : ""} WHERE v.status = 'live' AND v.created_at > ? ${city ? "AND h.city = ?" : ""} GROUP BY u.id ORDER BY points DESC LIMIT 100`).bind(since, ...(city ? [city] : [])).all()).results || [];
    return out({ creators: rows }, 200, { "cache-control": "public, max-age=60" });
  }
  if (p === "/api/lv/weekend") return out(await lvWeekendApi(env, (url.searchParams.get("city") || "").slice(0, 80)), 200, { "cache-control": "public, max-age=60" }); // U98

  const cm = p.match(/^\/api\/lv\/c\/([a-z0-9_.]{3,20})$/);
  if (cm) {
    const u = await env.DB.prepare("SELECT id, handle, name, created_at FROM users WHERE handle = ?").bind(cm[1]).first();
    if (!u) return out({ error: "not_found" }, 404);
    const rows = (await env.DB.prepare(`SELECT ${VCOLS}, h.name hname, h.city hcity, h.lat hlat, h.lng hlng, h.cat hcat FROM lv_videos v JOIN users u ON u.id = v.user_id JOIN lv_hotels h ON h.id = v.hotel_id
      WHERE v.user_id = ? AND v.status = 'live' ORDER BY v.created_at DESC LIMIT 100`).bind(u.id).all()).results || [];
    const pts = await env.DB.prepare(`SELECT CAST(COALESCE(SUM(${POINTS}),0) AS INTEGER) points, COALESCE(SUM(v.views),0) views, COALESCE(SUM(v.first),0) firsts FROM lv_videos v WHERE v.user_id = ? AND v.status = 'live'`).bind(u.id).first();
    const fol = await env.DB.prepare("SELECT (SELECT COUNT(*) FROM follows WHERE followee = ?) followers, (SELECT COUNT(*) FROM follows WHERE followee = ? AND follower = ?) me").bind(u.id, u.id, me ? me.id : "").first();
    const cities = new Set(rows.map((r) => r.hcity).filter(Boolean)).size;
    const so = await env.DB.prepare("SELECT json FROM extras WHERE k = ?").bind("so:" + u.id).first(); let soc = {}; try { soc = so ? JSON.parse(so.json) : {}; } catch {}
    // U18: a quién trajo (solo invitados que ya publican; solo handle y nº de vídeos) y quién le trajo a él
    const brought = ((await env.DB.prepare("SELECT r.handle, COUNT(v.id) n FROM users r JOIN lv_videos v ON v.user_id = r.id AND v.status = 'live' WHERE r.ref_by = ? GROUP BY r.id ORDER BY MIN(v.created_at) LIMIT 30").bind(u.id).all().catch(() => ({ results: [] }))).results || []).map((r) => ({ handle: r.handle, videos: r.n }));
    const by = await env.DB.prepare("SELECT r.handle FROM users r JOIN users x ON x.ref_by = r.id WHERE x.id = ?").bind(u.id).first().catch(() => null);
    return out({ brought, ...(by && rows.length ? { refBy: by.handle } : {}), user: { handle: u.handle, name: u.name || u.handle, since: u.created_at, points: pts.points, wks: lvWeekStreak(rows.map((r) => r.created_at)), views: pts.views, firsts: pts.firsts, cities, followers: fol.followers, following: !!fol.me, own: !!(me && me.id === u.id), bio: soc.bio || "", ig: soc.ig || "", tt: soc.tt || "", yt: soc.yt || "", web: soc.web || "" }, videos: rows.map(pubVideo) });
  }

  // U66: "¿Se parece a las fotos oficiales?". Un voto por IP y sitio (se guarda solo un hash corto de la IP, nunca la IP),
  // solo en sitios con 2+ vídeos publicados. Los porcentajes se enseñan a partir de 5 votos (lvLook).
  // U70: bot de WhatsApp, APAGADO. Solo existe si hay WA_WEBHOOK_SECRET y solo contesta si un admin lo enciende (extras cfg:wa).
  // No envía nada: devuelve {reply} y el proveedor (o un adaptador) es quien manda el mensaje. Formato en docs/whatsapp-bot.md.
  if (p === "/api/lv/wa/webhook" && req.method === "POST") {
    if (!env.WA_WEBHOOK_SECRET) return out({ error: "not_found" }, 404);
    const sec = req.headers.get("x-webhook-secret") || url.searchParams.get("s") || "";
    if (sec.length !== env.WA_WEBHOOK_SECRET.length || (await sha(sec)) !== (await sha(env.WA_WEBHOOK_SECRET))) return out({ error: "auth" }, 401);
    const on = await env.DB.prepare("SELECT json FROM extras WHERE k = 'cfg:wa'").first().catch(() => null);
    let isOn = false; try { isOn = !!(on && JSON.parse(on.json).on); } catch {}
    if (!isOn) return out({ off: true }, 503);
    const b = await req.json().catch(() => ({}));
    const text = String(b.text || b.message || b.body || "").slice(0, 300);
    return out({ to: String(b.from || "").slice(0, 40), reply: await lvWaReply(env, text, b.lang === "en") });
  }
  const lkm = p.match(/^\/api\/lv\/look\/([nwr]\d{1,14})$/);
  if (lkm && req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    if (b.v !== 0 && b.v !== 1) return out({ error: "v" }, 400);
    const nv = await env.DB.prepare("SELECT COUNT(*) n FROM lv_videos WHERE hotel_id = ? AND status = 'live'").bind(lkm[1]).first();
    if (!nv || nv.n < 2) return out({ error: "few" }, 409);
    const ih = (await sha("look:" + (req.headers.get("cf-connecting-ip") || "-"))).slice(0, 16);
    await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind(`look:${lkm[1]}:${ih}`, new Date().toISOString(), JSON.stringify({ v: b.v })).run();
    return out({ ok: true, look: await lvLook(env, lkm[1]) });
  }
  const vm = p.match(/^\/api\/lv\/view\/([A-Za-z0-9]{8,14})$/);
  if (vm && req.method === "POST") {
    const k = "lvv:" + vm[1] + ":" + id.device;
    if (!(await usedKey(env, today(), k))) {
      await bumpKey(env, today(), k, 1);
      const ow = await env.DB.prepare("UPDATE lv_videos SET views = views + 1 WHERE id = ? RETURNING user_id").bind(vm[1]).first();
      if (ow && ow.user_id) await bumpKey(env, today(), "cv:" + ow.user_id, 1); // vistas por día del creador (panel)
    }
    return out({ ok: true });
  }

  const lk = p.match(/^\/api\/lv\/like\/([A-Za-z0-9]{8,14})$/);
  if (lk && req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    if (b.on === false) { const r = await env.DB.prepare("DELETE FROM lv_likes WHERE video_id = ? AND device = ?").bind(lk[1], id.device).run(); if (r.meta.changes) await env.DB.prepare("UPDATE lv_videos SET likes = MAX(0, COALESCE(likes, 0) - 1) WHERE id = ?").bind(lk[1]).run(); }
    else { const r = await env.DB.prepare("INSERT OR IGNORE INTO lv_likes (video_id, device, created_at) VALUES (?, ?, ?)").bind(lk[1], id.device, new Date().toISOString()).run(); if (r.meta.changes) await env.DB.prepare("UPDATE lv_videos SET likes = COALESCE(likes, 0) + 1 WHERE id = ?").bind(lk[1]).run(); }
    const v = await env.DB.prepare("SELECT likes FROM lv_videos WHERE id = ?").bind(lk[1]).first();
    return out({ ok: true, likes: v ? v.likes || 0 : 0 });
  }

  // Reportar un vídeo (v10.3): 1 por dispositivo; con 3 reportes distintos pasa a revisión automática
  const rpm = p.match(/^\/api\/lv\/report\/([A-Za-z0-9]{8,14})$/);
  if (rpm && req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    const reason = ["inappropriate", "fake", "privacy", "wrong_place", "takedown", "other"].includes(b.reason) ? b.reason : "other";
    // U60: "Salgo yo o mi negocio: pido que se retire". Con nombre y email; un admin decide en /moderar (nada automático)
    const td = reason === "takedown" ? { name: String(b.name || "").replace(/[<>]/g, "").trim().slice(0, 80), email: String(b.email || "").trim().toLowerCase().slice(0, 120) } : null;
    if (td && (td.name.length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(td.email))) return out({ error: "contact" }, 400);
    if ((await usedKey(env, today(), "rep:" + id.ip)) >= 20) return out({ error: "too_many" }, 429);
    await bumpKey(env, today(), "rep:" + id.ip, 1);
    await env.DB.prepare("INSERT OR IGNORE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("rp:" + rpm[1] + ":" + id.device, new Date().toISOString(), JSON.stringify({ reason, note: String(b.note || "").replace(/[<>]/g, "").slice(0, 300), ip: id.ip, ...(td || {}) })).run();
    const n = (await env.DB.prepare("SELECT COUNT(*) n FROM extras WHERE k LIKE ?").bind("rp:" + rpm[1] + ":%").first()).n;
    if (n >= 3) await env.DB.prepare("UPDATE lv_videos SET status = 'review' WHERE id = ? AND status = 'live'").bind(rpm[1]).run();
    return out({ ok: true });
  }
  // Valoración, nota y precio del creador para su vídeo (v10.3)
  const vmm = p.match(/^\/api\/lv\/vmeta\/([A-Za-z0-9]{8,14})$/);
  if (vmm && req.method === "POST") {
    if (!me) return out({ error: "auth" }, 401);
    const v = await env.DB.prepare("SELECT user_id FROM lv_videos WHERE id = ?").bind(vmm[1]).first();
    if (!v || (v.user_id !== me.id && !admin)) return out({ error: "forbidden" }, 403);
    const b = await req.json().catch(() => ({}));
    const m = { rate: Math.max(0, Math.min(5, parseInt(b.rate, 10) || 0)) || null, note: String(b.note || "").replace(/\s+/g, " ").trim().slice(0, 140) || null, price: String(b.price || "").replace(/[^\d.,€$£ ]/g, "").slice(0, 12) || null };
    await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("vm:" + vmm[1], new Date().toISOString(), JSON.stringify(m)).run();
    return out({ ok: true });
  }

  // errores JS de los navegadores (v12.6): tabla fails, kind = 'js'
  if (p === "/api/lv/err" && req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    if ((await usedKey(env, today(), "err:" + id.ip)) >= 30) return out({ ok: true });
    await bumpKey(env, today(), "err:" + id.ip, 1);
    await env.DB.prepare("INSERT INTO fails (created_at, kind, source, detail) VALUES (?, 'js', ?, ?)").bind(new Date().toISOString(), String(b.path || "").slice(0, 200), [b.m, b.src && b.src + ":" + (b.line || 0), String(b.ua || "").slice(0, 120)].filter(Boolean).join(" | ").slice(0, 600)).run().catch(() => {});
    return out({ ok: true });
  }
  if (p === "/api/lv/ev" && req.method === "POST") {
    // M10: los robots que ejecutan JavaScript (Googlebot, Bing, herramientas de pruebas…) no cuentan en las métricas; inflaban "visitas" y "abrir grabar" (8.481 de 8.483 en 14 días)
    if (LV_BOT.test(req.headers.get("user-agent") || "")) return new Response(null, { status: 204 });
    const b = await req.json().catch(() => ({}));
    const ev = String(b.ev || "").replace(/[^a-z_]/g, "").slice(0, 24);
    if (ev) await env.DB.prepare("INSERT OR IGNORE INTO events (day, device, ev) VALUES (?, ?, ?)").bind(today(), id.device, "lv_" + ev).run().catch(() => {});
    // U2 (v19.4): origen de la primera visita de cada dispositivo (utm, buscador, red social o directo)
    if (ev === "visit" && b.s) {
      const cl = (x, n) => String(x || "").toLowerCase().replace(/[^a-z0-9._-]/g, "").slice(0, n);
      const ins = () => env.DB.prepare("INSERT OR IGNORE INTO lv_src (device, day, src, medium, campaign, landing) VALUES (?, ?, ?, ?, ?, ?)").bind(id.device, today(), cl(b.s.src, 40) || "direct", cl(b.s.med, 30), cl(b.s.cmp, 60), String(b.s.land || "").slice(0, 120)).run();
      await ins().catch(async () => { await env.DB.prepare("CREATE TABLE IF NOT EXISTS lv_src (device TEXT PRIMARY KEY, day TEXT, src TEXT, medium TEXT, campaign TEXT, landing TEXT)").run().catch(() => {}); await ins().catch(() => {}); });
    }
    return out({ ok: true });
  }

  // "Quiero verlo por dentro": un viajero pide vídeo de un sitio -> sube a muy buscado (puntos x3 para quien lo grabe)
  const wm = p.match(/^\/api\/lv\/want\/([nwr]\d{1,14})$/);
  if (wm && req.method === "POST") {
    const k = "lvw:" + wm[1] + ":" + id.device;
    if (!(await usedKey(env, today(), k))) { await bumpKey(env, today(), k, 1); await env.DB.prepare("UPDATE lv_hotels SET views = COALESCE(views, 0) + ? WHERE id = ?").bind(HOT, wm[1]).run(); }
    return out({ ok: true });
  }
  if ((p === "/api/lv/dmo" || p === "/api/lv/data") && req.method === "POST") { // U77 oficinas de turismo / U78 OTAs y empresas de IA. Solo guarda (lv_leads); no manda nada a nadie.
    const dt = p === "/api/lv/data";
    const b = await req.json().catch(() => ({}));
    const email = okEmail(b.email), cl = (x, n) => String(x || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n);
    if (!email) return out({ error: "email" }, 400);
    const org = cl(b.org, 120), city = cl(b.city, 80); if (org.length < 2 || (!dt && city.length < 2)) return out({ error: "bad" }, 400);
    if ((await usedKey(env, today(), "lead:" + id.ip)) >= 5) return out({ error: "too_many" }, 429);
    await bumpKey(env, today(), "lead:" + id.ip, 1);
    await env.DB.prepare("INSERT INTO lv_leads (created_at, name, email, hotel, city, msg) VALUES (?,?,?,?,?,?)").bind(new Date().toISOString(), cl(b.name, 80), email, (dt ? "[DATOS] " : "[DESTINO] ") + org, city, (dt ? `[datos:${["ota", "ai", "research", "other"].includes(b.use) ? b.use : "other"}] ` : "[destinos] ") + cl(b.msg, 800)).run();
    return out({ ok: true });
  }
  if (p === "/api/lv/lead" && req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    const email = okEmail(b.email);
    if (!email) return out({ error: "email" }, 400);
    if ((await usedKey(env, today(), "lead:" + id.ip)) >= 5) return out({ error: "too_many" }, 429);
    await bumpKey(env, today(), "lead:" + id.ip, 1);
    await env.DB.prepare("INSERT INTO lv_leads (created_at, name, email, hotel, city, msg) VALUES (?,?,?,?,?,?)")
      .bind(new Date().toISOString(), String(b.name || "").slice(0, 80), email, String(b.hotel || "").slice(0, 120), String(b.city || "").slice(0, 80), ((/^[nwr]\d{1,14}$/.test(b.hid || "") ? `[reclama ficha https://linkveo.com/hotel/${b.hid}] ` : "") + String(b.msg || "")).slice(0, 1100)).run();
    // respuesta automática al negocio y aviso al equipo
    if (ctx && env.PROXY_SECRET) {
      const en = b.lang === "en", hotel = String(b.hotel || "").slice(0, 120), E2 = (x) => String(x).replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c]));
      const send = (to, subject, html) => fetch(EMAIL_URL, { method: "POST", headers: { "content-type": "application/json", "x-lv-secret": env.PROXY_SECRET }, body: JSON.stringify({ to, subject, html }) }).catch(() => {});
      ctx.waitUntil(Promise.all([
        send(email, en ? `We got your request · ${hotel}` : `Hemos recibido tu solicitud · ${hotel}`, `<div style="font-family:Arial,sans-serif;font-size:15px;color:#222;max-width:520px"><p>${en ? "Hi" : "Hola"}${b.name ? " " + E2(b.name) : ""},</p><p>${en ? `Thanks for writing about <b>${E2(hotel)}</b>. We reply within 24 hours to verify you manage it and activate your page.` : `Gracias por escribirnos sobre <b>${E2(hotel)}</b>. Te respondemos en menos de 24 horas para verificar que lo gestionas y activar tu ficha.`}</p>${/^[nwr]\d{1,14}$/.test(b.hid || "") ? `<p>${en ? "Meanwhile, print your poster for reception:" : "Mientras tanto, imprime tu cartel para recepción:"} <a href="https://linkveo.com/cartel/${b.hid}">linkveo.com/cartel/${b.hid}</a></p><p>${en ? "And add the video widget to your website:" : "Y pon el widget de vídeos en tu web:"}<br><code>&lt;iframe src="https://linkveo.com/w/${b.hid}" width="100%" height="420" style="border:0"&gt;&lt;/iframe&gt;</code></p>` : ""}<p>Linkveo · hola@linkveo.com</p></div>`),
        send("carlos@equinoxinvestmentgroup.com", `Linkveo · nuevo negocio: ${hotel}`, `<p><b>${E2(hotel)}</b> · ${E2(b.city || "")}<br>${E2(b.name || "")} · ${E2(email)}<br>${/^[nwr]\d{1,14}$/.test(b.hid || "") ? `https://linkveo.com/hotel/${b.hid}<br>` : ""}${E2(String(b.msg || "").slice(0, 600))}</p><p><a href="https://linkveo.com/moderar">Abrir moderación</a></p>`),
      ]));
    }
    return out({ ok: true });
  }

  // ---- admin ----
  if (p.startsWith("/api/lv/admin/")) {
  if (!admin) return out({ error: "forbidden" }, 403);
  if (p === "/api/lv/admin/videos") {
    const rows = (await env.DB.prepare(`SELECT ${VCOLS}, v.user_id, v.status, v.acc, v.bytes, v.lat vlat, v.lng vlng, h.name hname, h.city hcity, h.lat hlat, h.lng hlng, h.cat hcat FROM lv_videos v JOIN users u ON u.id = v.user_id JOIN lv_hotels h ON h.id = v.hotel_id
      WHERE v.status IN ('live', 'review', 'hidden') ORDER BY (v.status = 'review') DESC, v.created_at DESC LIMIT 300`).all()).results || [];
    const leads0 = (await env.DB.prepare("SELECT * FROM lv_leads ORDER BY id DESC LIMIT 100").all()).results || [];
    const lst = new Map(((await env.DB.prepare("SELECT k, json FROM extras WHERE k LIKE 'ls:%'").all()).results || []).map((r) => { try { return [+r.k.slice(3), JSON.parse(r.json).status]; } catch { return [0, "new"]; } }));
    const leads = leads0.map((l) => ({ ...l, status: lst.get(l.id) || "new", hid: ((l.msg || "").match(/hotel\/([nwr]\d{1,14})/) || [])[1] || null }));
    const bk = (await env.DB.prepare("SELECT * FROM lv_bookings ORDER BY id DESC LIMIT 50").all()).results || [];
    const funnel = (await env.DB.prepare("SELECT ev, COUNT(*) n FROM events WHERE ev LIKE 'lv_%' AND day >= ? GROUP BY ev ORDER BY n DESC").bind(new Date(Date.now() - 7 * 86400e3).toISOString().slice(0, 10)).all()).results || [];
    const cj = (await env.DB.prepare("SELECT advertiser, COUNT(*) n, ROUND(SUM(sale_usd), 2) sale, ROUND(SUM(comm_usd), 2) comm, SUM(video_id IS NOT NULL) vids FROM lv_cj GROUP BY advertiser ORDER BY comm DESC").all().catch(() => ({ results: [] }))).results || [];
    const cjLast = (await env.DB.prepare("SELECT * FROM lv_cj ORDER BY posted_at DESC LIMIT 30").all().catch(() => ({ results: [] }))).results || [];
    // reportes por vídeo (extras rp:<vídeo>:<dispositivo>)
    const reps = new Map(); for (const r of ((await env.DB.prepare("SELECT k, created_at, json FROM extras WHERE k LIKE 'rp:%' ORDER BY created_at DESC LIMIT 2000").all()).results || [])) { const vid = r.k.split(":")[1]; let j = {}; try { j = JSON.parse(r.json); } catch {} const reason = j.reason || "other"; const x = reps.get(vid) || { n: 0, reasons: {} }; x.n++; x.reasons[reason] = (x.reasons[reason] || 0) + 1; if (reason === "takedown") (x.td = x.td || []).push({ name: j.name || "", email: j.email || "", note: j.note || "", at: r.created_at }); reps.set(vid, x); } // U60: td = peticiones de retirada con contacto
    const fixes = ((await env.DB.prepare("SELECT x.k, x.created_at, x.json, h.name FROM extras x LEFT JOIN lv_hotels h ON h.id = substr(x.k, 4, instr(substr(x.k, 4), ':') - 1) WHERE x.k LIKE 'fx:%' ORDER BY x.created_at DESC LIMIT 60").all().catch(() => ({ results: [] }))).results || []).map((r) => { let j = {}; try { j = JSON.parse(r.json); } catch {} return { hid: r.k.split(":")[1], name: r.name, at: r.created_at, ...j }; });
    const rjm = await lvRjMap(env), frm = await lvFraudMap(env);
    const gpm = new Map(((await env.DB.prepare("SELECT k, json FROM extras WHERE k LIKE 'gps:%'").all().catch(() => ({ results: [] }))).results || []).map((r) => { try { return [r.k.slice(4), JSON.parse(r.json).s]; } catch { return [r.k.slice(4), []]; } })); // U93
    const flu = new Map(((await env.DB.prepare("SELECT k, json FROM extras WHERE k LIKE 'flu:%'").all().catch(() => ({ results: [] }))).results || []).map((r) => { try { return [r.k.slice(4), JSON.parse(r.json).r]; } catch { return [r.k.slice(4), []]; } }));
    return out({ fixes, videos: rows.map((r) => ({ ...pubVideo(r), status: r.status, acc: r.acc, bytes: r.bytes, vlat: r.vlat, vlng: r.vlng, dist: r.dist, reports: reps.get(r.id) || null, rj: rjm.get(r.id) || null, fraud: frm.get(r.id) || null, uflags: flu.get(r.user_id) || null, gps: gpm.get(r.id) || null })), leads, bookings: bk, funnel, cj, cjLast, cities: SEO_CITIES.map((c) => ({ slug: c[0], name: c[1], lat: c[2], lng: c[3] })) });
  }
  if (p === "/api/lv/admin/seed") { // precarga una zona completa: ?bbox=s,w,n,e (máx. 0,4° x 0,4°)
    const b = (url.searchParams.get("bbox") || "").split(",").map(Number);
    if (b.length !== 4 || b.some((x) => !isFinite(x))) return out({ error: "bbox" }, 400);
    const info = url.searchParams.get("force") ? { bb: b } : await missingTiles(env, ...b);
    if (info.tooBig) return out({ error: "too_big" }, 400);
    if (!info.bb) return out({ ok: true, cached: true });
    try { const j = await overpass(osmQuery(info.bb), null, 60000); return out({ ok: true, n: await storeHotels(env, j.elements, info.bb, "s") }); }
    catch (e) { const ph = await photon(info.bb).catch(() => []); const n = ph.length ? await storeHotelsOnly(env, ph) : 0; return out({ ok: false, photon: n, err: String(e.message || e).slice(0, 120) }); }
  }
  if (p === "/api/lv/admin/osm") {
    const t0 = Date.now();
    const diag = [];
    try { const j = await overpass(`[out:json][timeout:20];node["tourism"="hotel"](36.715,-4.43,36.73,-4.41);out tags 5;`, diag); await new Promise((r) => setTimeout(r, 6000)); return out({ ok: true, n: (j.elements || []).length, ms: Date.now() - t0, diag }); }
    catch (e) { return out({ ok: false, err: String(e.message || e), ms: Date.now() - t0, diag }); }
  }
  if (p === "/api/lv/admin/place" && req.method === "POST") { // editar una ficha a mano
    const b = await req.json().catch(() => ({}));
    if (!/^[nwr]\d{1,14}$/.test(b.id || "")) return out({ error: "id" }, 400);
    const cl = (x, n) => String(x == null ? "" : x).replace(/[<>]/g, "").trim().slice(0, n);
    if (b.name) await env.DB.prepare("UPDATE lv_hotels SET name = ? WHERE id = ?").bind(cl(b.name, 120), b.id).run();
    if (b.web != null) await env.DB.prepare("UPDATE lv_hotels SET web = ? WHERE id = ?").bind(/^https:\/\//.test(b.web) ? cl(b.web, 200) : "", b.id).run();
    for (const [k, f] of [["h", "hours"], ["p", "phone"], ["a", "addr"]]) if (b[f] != null) await env.DB.prepare(`UPDATE lv_hotels SET ex = ${b[f] ? `json_set(COALESCE(ex, '{}'), '$.${k}', ?)` : `json_remove(COALESCE(ex, '{}'), '$.${k}')`} WHERE id = ?`).bind(...(b[f] ? [cl(b[f], 120), b.id] : [b.id])).run();
    if (b.closed) await env.DB.prepare("UPDATE lv_hotels SET cat = 'closed' WHERE id = ?").bind(b.id).run();
    if (b.norec != null) await env.DB.prepare(`UPDATE lv_hotels SET ex = ${b.norec ? "json_set(COALESCE(ex, '{}'), '$.nr', 1)" : "json_remove(COALESCE(ex, '{}'), '$.nr')"} WHERE id = ?`).bind(b.id).run();
    // U59: antes de cerrar las correcciones, las peticiones de "no me graben" pasan al registro (nrlog) con lo que decidió el admin
    await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) SELECT 'nrlog:' || ? || ':' || created_at, ?, json_set(json, '$.by', 'admin', '$.applied', ?) FROM extras WHERE k LIKE ? AND json LIKE '%\"kind\":\"norec\"%'").bind(b.id, new Date().toISOString(), b.norec ? 1 : 0, "fx:" + b.id + ":%").run().catch(() => {});
    await env.DB.prepare("DELETE FROM extras WHERE k LIKE ?").bind("fx:" + b.id + ":%").run();
    return out({ ok: true });
  }
  if (p === "/api/lv/admin/revenue") { // ingresos de 30 días: por día, socio, ciudad y tipo de clic
    const since = new Date(Date.now() - 29 * 86400e3).toISOString().slice(0, 10);
    const q = async (sql, ...a) => (await env.DB.prepare(sql).bind(...a).all().catch(() => ({ results: [] }))).results || [];
    const daily = await q("SELECT substr(posted_at, 1, 10) d, COUNT(*) n, ROUND(SUM(comm_usd), 2) c, ROUND(SUM(sale_usd), 2) s FROM lv_cj WHERE posted_at >= ? GROUP BY d ORDER BY d", since);
    const byAdv = await q("SELECT advertiser a, COUNT(*) n, ROUND(SUM(comm_usd), 2) c FROM lv_cj WHERE posted_at >= ? GROUP BY a ORDER BY c DESC", since);
    const byCity = await q("SELECT COALESCE(h.city, '?') city, COUNT(*) n, ROUND(SUM(j.comm_usd), 2) c FROM lv_cj j LEFT JOIN lv_hotels h ON h.id = COALESCE(j.hotel_id, (SELECT hotel_id FROM lv_videos v WHERE v.id = j.video_id)) WHERE j.posted_at >= ? GROUP BY city ORDER BY c DESC LIMIT 15", since);
    const byCat = await q("SELECT COALESCE(h.cat, '?') cat, COUNT(*) n, ROUND(SUM(j.comm_usd), 2) c FROM lv_cj j LEFT JOIN lv_hotels h ON h.id = COALESCE(j.hotel_id, (SELECT hotel_id FROM lv_videos v WHERE v.id = j.video_id)) WHERE j.posted_at >= ? GROUP BY cat ORDER BY c DESC", since);
    const clicks = await q("SELECT ev, COUNT(*) n FROM events WHERE day >= ? AND (ev LIKE 'lv_book%' OR ev LIKE 'lv_extra%' OR ev = 'lv_trip_dates' OR ev = 'lv_trip_quick') GROUP BY ev ORDER BY n DESC", since);
    const tot = daily.reduce((a, r) => ({ n: a.n + r.n, c: a.c + (r.c || 0), s: a.s + (r.s || 0) }), { n: 0, c: 0, s: 0 });
    return out({ since, daily, byAdv, byCity, byCat, clicks, total: { n: tot.n, c: Math.round(tot.c * 100) / 100, s: Math.round(tot.s * 100) / 100 } });
  }
  if (p === "/api/lv/admin/payout" && req.method === "POST") { // U54: REGISTRA un pago ya hecho a mano (no mueve dinero)
    const b = await req.json().catch(() => ({}));
    const who = String(b.user || "").trim().replace(/^@/, "");
    const u = who ? await env.DB.prepare("SELECT id, handle FROM users WHERE id = ? OR lower(handle) = lower(?)").bind(who, who).first() : null;
    const amount = Math.round(Number(b.amount) * 100) / 100;
    if (!u) return out({ error: "No existe ese creador" }, 400);
    if (!(amount > 0 && amount <= 10000)) return out({ error: "Importe entre 0,01 y 10.000" }, 400);
    const now = new Date().toISOString();
    await env.DB.prepare("INSERT INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("pay:" + u.id + ":" + now, now, JSON.stringify({ amount, cur: String(b.cur || "EUR").slice(0, 3).toUpperCase(), method: String(b.method || "").slice(0, 40), note: String(b.note || "").slice(0, 200), at: now })).run();
    return out({ ok: true, handle: u.handle, amount });
  }
  // U70: probar el bot sin mandar nada (?q=texto) y ver/cambiar si está encendido (POST {on, confirm: "ACTIVAR"})
  if (p === "/api/lv/admin/wa") {
    const row = await env.DB.prepare("SELECT json FROM extras WHERE k = 'cfg:wa'").first().catch(() => null);
    let cfg = { on: false }; try { cfg = row ? JSON.parse(row.json) : cfg; } catch {}
    if (req.method === "POST") {
      const b = await req.json().catch(() => ({}));
      if (b.on && b.confirm !== "ACTIVAR") return out({ error: "confirm" }, 400);
      cfg = { on: !!b.on, at: new Date().toISOString() };
      await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES ('cfg:wa', ?, ?)").bind(cfg.at, JSON.stringify(cfg)).run();
    }
    const q = url.searchParams.get("q");
    return out({ secret: !!env.WA_WEBHOOK_SECRET, on: !!cfg.on, ...(q != null ? { q, reply: await lvWaReply(env, q, url.searchParams.get("lang") === "en") } : {}) });
  }
  if (p === "/api/lv/admin/shorts") { // U74: lista de shorts preparados; POST ?run=1 los arma ya. No publica nada.
    if (req.method === "POST" && url.searchParams.get("run")) return out(await lvShortsBuild(env));
    return out({ shorts: await lvShortsList(env, (url.searchParams.get("city") || "").replace(/[^a-z-]/g, "")) });
  }
  if (p === "/api/lv/admin/rqmail") { // U75: aviso por email de peticiones "48 h" a creadores cercanos (apagado). GET: estado y últimos recuentos
    const row = await env.DB.prepare("SELECT json FROM extras WHERE k = 'cfg:rqmail'").first().catch(() => null);
    let cfg = { on: false }; try { cfg = row ? JSON.parse(row.json) : cfg; } catch {}
    if (req.method === "POST") {
      const b = await req.json().catch(() => ({}));
      if (b.on && b.confirm !== "ACTIVAR") return out({ error: "confirm" }, 400);
      cfg = { on: !!b.on, at: new Date().toISOString() };
      await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES ('cfg:rqmail', ?, ?)").bind(cfg.at, JSON.stringify(cfg)).run();
    }
    const last = ((await env.DB.prepare("SELECT k, json FROM extras WHERE k LIKE 'rqn:%' ORDER BY created_at DESC LIMIT 30").all().catch(() => ({ results: [] }))).results || []).map((r) => { try { return { id: r.k.slice(4), ...JSON.parse(r.json) }; } catch { return null; } }).filter(Boolean);
    return out({ on: !!cfg.on, last });
  }
  if (p === "/api/lv/admin/sponsor") { // U76: encender/apagar misiones prioritarias (POST {on, confirm: "ACTIVAR"}) y ver quién las ha marcado
    if (req.method === "POST") {
      const b = await req.json().catch(() => ({}));
      if (b.on && b.confirm !== "ACTIVAR") return out({ error: "confirm" }, 400);
      const at = new Date().toISOString();
      await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES ('cfg:sponsor', ?, ?)").bind(at, JSON.stringify({ on: !!b.on, at })).run();
    }
    const log = ((await env.DB.prepare("SELECT k, created_at, json FROM extras WHERE k LIKE 'spl:%' ORDER BY created_at DESC LIMIT 50").all().catch(() => ({ results: [] }))).results || []).map((r) => { try { return { req: r.k.split(":")[1], at: r.created_at, ...JSON.parse(r.json) }; } catch { return null; } }).filter(Boolean);
    return out({ on: await lvSponsorOn(env), log });
  }
  if (p === "/api/lv/admin/hybrid") { // U52: ver y cambiar el modelo híbrido (apagado por defecto)
    const cfg = await lvHybrid(env);
    if (req.method === "POST") {
      const b = await req.json().catch(() => ({}));
      const fixed = Math.round(Math.min(20, Math.max(0, +b.fixed || 0)) * 100) / 100, cap = Math.min(100, Math.max(1, Math.round(+b.cap || cfg.cap)));
      let nx;
      if (b.on) {
        if (!(fixed > 0)) return out({ error: "Pon un importe mayor que 0" }, 400);
        if (!cfg.on && b.confirm !== "ACTIVAR") return out({ error: "Escribe ACTIVAR para confirmar" }, 400);
        nx = { on: true, fixed, cap, since: cfg.on && cfg.since ? cfg.since : new Date().toISOString() };
      } else nx = cfg.on ? { ...cfg, on: false, until: new Date().toISOString() } : cfg;
      const now = new Date().toISOString();
      await env.DB.batch([
        env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES ('cfg:hybrid', ?, ?)").bind(now, JSON.stringify(nx)),
        env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("hyblog:" + now, now, JSON.stringify(nx))
      ]);
      return out({ ok: true, ...nx });
    }
    let count = 0;
    if (cfg.since && (cfg.on || cfg.until)) {
      const rs = (await env.DB.prepare("SELECT id, user_id, created_at at, status FROM lv_videos WHERE status = 'live' AND created_at >= ?").bind(cfg.since).all()).results || [];
      const by = {};
      for (const r of rs) (by[r.user_id] = by[r.user_id] || []).push(r);
      for (const vs of Object.values(by)) count += lvHybFixed(cfg, vs).size;
    }
    return out({ ...cfg, count, owed: Math.round(count * (cfg.fixed || 0) * 100) / 100 });
  }
  if (p === "/api/lv/admin/backups") return out(await lvBackupList(env));
  if (p === "/api/lv/admin/run") { // lanzar una tarea de la máquina a mano: ?task=daily|mails|backup|cleanup|seed
    const tk = url.searchParams.get("task");
    const r = tk === "monthly" ? await lvMonthlyRun(env, url.searchParams.get("m")) : tk === "near" ? await lvNearRun(env) : tk === "uptime" ? await lvUptimeSample(env) : tk === "cjavail" ? await lvCjAvailable(env, true) : tk === "weekly" ? await lvAdminWeekly(env) : tk === "watch" ? await lvWatchdog(env) : tk === "watch" ? await lvWatchdog(env) : tk === "photos" ? await lvPhotoSeed(env) : tk === "cjprog" ? await lvCjPrograms(env, true) : tk === "owners" ? await lvOwnerReport(env) : tk === "daily" ? await lvDaily(env) : tk === "mails" ? await lvCreatorMails(env) : tk === "backup" ? await lvBackup(env) : tk === "cleanup" ? await lvCleanup(env) : tk === "seed" ? await lvAutoSeed(env, url.searchParams.get("city") || undefined) : "unknown";
    return out({ ok: true, task: tk, r: r ?? null });
  }
  if (p === "/api/lv/admin/lead" && req.method === "POST") { // estado del lead y verificar la ficha
    const b = await req.json().catch(() => ({}));
    const st = ["new", "contacted", "verified", "lost"].includes(b.status) ? b.status : "new";
    await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("ls:" + (+b.id || 0), new Date().toISOString(), JSON.stringify({ status: st })).run();
    if (st === "verified" && /^[nwr]\d{1,14}$/.test(b.hid || "")) {
      await env.DB.prepare("UPDATE lv_hotels SET ex = json_set(COALESCE(ex, '{}'), '$.cl', 1) WHERE id = ?").bind(b.hid).run();
      // el email del lead pasa a ser propietario de la ficha (si tiene cuenta o cuando la cree con ese email)
      const ld = await env.DB.prepare("SELECT email FROM lv_leads WHERE id = ?").bind(+b.id || 0).first();
      if (ld && ld.email) await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("own:" + b.hid, new Date().toISOString(), JSON.stringify({ email: String(ld.email).toLowerCase() })).run();
    }
    return out({ ok: true });
  }
  if (p === "/api/lv/admin/video" && req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    if (!["live", "hidden"].includes(b.status)) return out({ error: "status" }, 400);
    await env.DB.prepare("UPDATE lv_videos SET status = ? WHERE id = ?").bind(b.status, String(b.id || "")).run();
    // U44: motivo de rechazo (lo ve el creador en su panel); al volver a publicar se borra
    if (b.status === "hidden" && LV_RJ.includes(b.reason)) await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("rj:" + String(b.id || ""), new Date().toISOString(), JSON.stringify({ r: b.reason })).run();
    if (b.status === "live") await env.DB.prepare("DELETE FROM extras WHERE k = ?").bind("rj:" + String(b.id || "")).run();
    if (b.status === "live" && ctx && lvPushOn(env)) ctx.waitUntil(lvPushVideo(env, String(b.id || "")).catch(() => {})); // U96
    // U63: al aprobar, etiquetas con la tira de 3 fotogramas si existe y aún no se ha etiquetado con ella (sin volver a mandarlo a revisión)
    if (b.status === "live" && ctx && env.VIDEOS) ctx.waitUntil((async () => {
      const v = await env.DB.prepare("SELECT id, hotel_id FROM lv_videos WHERE id = ?").bind(String(b.id || "")).first(); if (!v) return;
      const prev = await env.DB.prepare("SELECT json FROM extras WHERE k = ?").bind("ai:" + v.id).first().catch(() => null);
      let pn = 0; try { pn = JSON.parse(prev ? prev.json : "{}").n || 0; } catch {}
      const fk = `f/${v.hotel_id}/${v.id}.jpg`;
      if (pn < 3 && await env.VIDEOS.head(fk)) await lvAutoTag(env, v.id, fk, 3, true);
    })().catch(() => {}));
    return out({ ok: true });
  }
  if (p === "/api/lv/admin/cj") { // sincroniza comisiones de CJ ahora: ?days=30
    try { return out(await lvCjSync(env, Math.min(31, Math.max(1, +url.searchParams.get("days") || 3)))); }
    catch (e) { return out({ ok: false, err: String(e.message || e).slice(0, 300) }); }
  }
  if (p === "/api/lv/admin/booking" && req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    const v = await env.DB.prepare("SELECT id FROM lv_videos WHERE id = ?").bind(String(b.video_id || "")).first();
    const amount = Number(b.amount);
    if (!v || !(amount > 0)) return out({ error: "bad" }, 400);
    await env.DB.batch([
      env.DB.prepare("INSERT INTO lv_bookings (video_id, amount, currency, created_at, note) VALUES (?,?,?,?,?)").bind(v.id, amount, String(b.currency || "EUR").slice(0, 3), new Date().toISOString(), String(b.note || "").slice(0, 200)),
      env.DB.prepare("UPDATE lv_videos SET bookings = bookings + 1 WHERE id = ?").bind(v.id),
    ]);
    if (ctx) ctx.waitUntil(lvEarnMail(env, v.id, amount, String(b.currency || "EUR").slice(0, 3)).catch(() => {}));
    return out({ ok: true });
  }
  }

  // U53: aviso de Didit con el resultado de una verificación (sin cuenta; firmado)
  if (p === "/api/lv/kyc/webhook" && req.method === "POST") {
    if (!lvKycOn(env) || !env.DIDIT_WEBHOOK_SECRET) return out({ error: "off" }, 404);
    const raw = await req.text(), ts = +req.headers.get("x-timestamp") || 0, sig = String(req.headers.get("x-signature") || "").toLowerCase();
    if (Math.abs(Date.now() / 1000 - ts) > 300) return out({ error: "stale" }, 401);
    const exp = await lvHmacHex(env.DIDIT_WEBHOOK_SECRET, raw);
    let diff = exp.length ^ sig.length;
    for (let i = 0; i < exp.length; i++) diff |= exp.charCodeAt(i) ^ (sig.charCodeAt(i) || 0);
    if (diff) return out({ error: "sig" }, 401);
    let ev = {};
    try { ev = JSON.parse(raw); } catch {}
    const um = String(ev.vendor_data || "").match(/^lv_([A-Za-z0-9_-]{1,64})$/), sid = String(ev.session_id || "");
    if (!um || !/^[0-9a-f-]{36}$/i.test(sid)) return out({ ok: true, ignored: true });
    const dr = await fetch(DIDIT + sid + "/decision/", { headers: { "x-api-key": env.DIDIT_API_KEY }, signal: AbortSignal.timeout(15000) }).then((r) => r.ok ? r.json() : null).catch(() => null);
    const st = String((dr && dr.status) || "").slice(0, 30);
    if (st) await lvKycSet(env, um[1], sid, st);
    return out({ ok: true });
  }

  // ---- a partir de aquí, con cuenta ----
  if (!me) return out({ error: "login" }, 401);

  // U58: el creador ha aceptado las normas de grabación (fecha y versión; así no se le repiten en otro móvil)
  if (p === "/api/lv/rules-ok" && req.method === "POST") {
    const now = new Date().toISOString();
    await env.DB.prepare("INSERT OR IGNORE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("rok:" + me.id, now, JSON.stringify({ v: 1, at: now })).run();
    return out({ ok: true });
  }
  // U53: empezar la verificación de identidad (solo si Linkveo la ha activado con las claves de Didit)
  if (p === "/api/lv/kyc/start" && req.method === "POST") {
    if (!lvKycOn(env)) return out({ error: "off" }, 404);
    const cur = await lvKycGet(env, me.id);
    if (cur.status === "Approved") return out({ ok: true, status: cur.status });
    const r = await fetch(DIDIT, { method: "POST", headers: { "x-api-key": env.DIDIT_API_KEY, "content-type": "application/json" }, body: JSON.stringify({ workflow_id: env.DIDIT_WORKFLOW_ID, vendor_data: "lv_" + me.id, callback: "https://linkveo.com/panel", language: url.searchParams.get("lang") === "en" ? "en" : "es" }), signal: AbortSignal.timeout(15000) }).catch(() => null);
    const j = r && r.ok ? await r.json().catch(() => null) : null;
    if (!j || !j.url) return out({ error: "didit" }, 502);
    await lvKycSet(env, me.id, j.session_id || "", j.status || "Not Started");
    return out({ ok: true, url: j.url });
  }

  if (p === "/api/lv/creator" && req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    const now = new Date().toISOString();
    const cur = await env.DB.prepare("SELECT * FROM lv_creators WHERE user_id = ?").bind(me.id).first();
    const adult = b.adult != null ? (b.adult ? 1 : 0) : (cur ? cur.adult : 0);
    const payout = b.payout != null ? String(b.payout).replace(/[<>]/g, "").trim().slice(0, 120) : (cur ? cur.payout : "");
    const agreed = b.agree ? now : (cur ? cur.agreed_at : null);
    await env.DB.prepare("INSERT INTO lv_creators (user_id, adult, payout, agreed_at, created_at) VALUES (?,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET adult=excluded.adult, payout=excluded.payout, agreed_at=excluded.agreed_at")
      .bind(me.id, adult, payout, agreed, now).run();
    if (b.agree) await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("tv:" + me.id, now, JSON.stringify({ v: LV_TERMS.v, at: now })).run(); // U61
    return out({ ok: true, creator: { adult: !!adult, payout, agreed: !!agreed }, terms: { cur: LV_TERMS.v, acc: b.agree ? LV_TERMS.v : await lvTermsAcc(env, me.id, agreed) } });
  }

  if (p === "/api/lv/upload" && req.method === "PUT") {
    if (!env.VIDEOS) return out({ error: "storage" }, 503);
    const cr = await env.DB.prepare("SELECT adult, agreed_at FROM lv_creators WHERE user_id = ?").bind(me.id).first();
    if (!cr || !cr.adult || !cr.agreed_at) return out({ error: "creator" }, 403);
    const q = url.searchParams;
    const hid = q.get("hotel") || "";
    if (!/^[nwr]\d{1,14}$/.test(hid)) return out({ error: "hotel" }, 400);
    { const nr = await env.DB.prepare("SELECT json_extract(ex, '$.nr') nr FROM lv_hotels WHERE id = ?").bind(hid).first(); if (nr && nr.nr) return out({ error: "no_filming" }, 403); }
    const h = await hotelById(env, hid);
    if (!h) return out({ error: "hotel" }, 404);
    const lat = Number(q.get("lat")), lng = Number(q.get("lng")), acc = Math.max(0, Number(q.get("acc")) || 0);
    const dist = isFinite(lat) && isFinite(lng) ? haversine(lat, lng, h.lat, h.lng) : 1e9;
    const verified = dist - Math.min(acc, 75) <= LV_MAX_DIST;
    if (!verified && !admin) return out({ error: "far", dist: Math.round(dist) }, 403);
    const rec = Number(q.get("rec")) || 0;
    if (!admin && Math.abs(Date.now() - rec) > 3 * 3600e3) return out({ error: "old" }, 400); // 3 h: da tiempo a crear la cuenta o entrar por email
    const len = Number(req.headers.get("content-length") || 0);
    if (!len || len > LV_MAX_BYTES) return out({ error: "size" }, 413);
    if ((await usedKey(env, today(), "up:" + me.id)) >= 25 && !admin) return out({ error: "too_many" }, 429);
    const ct = (req.headers.get("content-type") || "").split(";")[0];
    if (!/^video\/(mp4|webm|quicktime)$/.test(ct)) return out({ error: "type" }, 415);
    const sha = String(q.get("sha") || "").replace(/[^a-f0-9]/g, "").slice(0, 64);
    if (sha && await env.DB.prepare("SELECT 1 FROM lv_videos WHERE sha = ? AND status != 'deleted'").bind(sha).first()) return out({ error: "dup" }, 409);
    if (!admin && (await env.DB.prepare("SELECT COUNT(*) n FROM lv_videos WHERE user_id = ? AND hotel_id = ? AND status = 'live'").bind(me.id, hid).first()).n >= 3) return out({ error: "hotel_limit" }, 429);
    const vid = randomId(10), ext = ct === "video/webm" ? "webm" : ct === "video/quicktime" ? "mov" : "mp4";
    const key = `v/${hid}/${vid}.${ext}`;
    await env.VIDEOS.put(key, req.body, { httpMetadata: { contentType: ct, cacheControl: "public, max-age=31536000, immutable" } });
    const first = (await env.DB.prepare("SELECT 1 FROM lv_videos WHERE hotel_id = ? AND status = 'live' LIMIT 1").bind(hid).first()) ? 0 : 1;
    const zones = String(q.get("zones") || "").split(",").filter((z) => /^[a-z]{2,12}$/.test(z)).slice(0, 8).join(",");
    const hot = first && ((h.views || 0) >= HOT || dayMission(hid)) ? 1 : 0;
    await env.DB.prepare("INSERT INTO lv_videos (id, user_id, hotel_id, r2_key, mime, bytes, dur, lat, lng, acc, dist, rec_at, created_at, zones, status, verified, first, views, clicks, bookings, sha, hot, likes) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,0,0,0,?,?,0)")
      .bind(vid, me.id, hid, key, ct, len, Number(q.get("dur")) || null, lat || null, lng || null, acc, Math.round(dist), rec ? new Date(rec).toISOString() : null, new Date().toISOString(), zones, "live", verified ? 1 : 0, first, sha || null, hot).run();
    await bumpKey(env, today(), "up:" + me.id, 1);
    // U93: antifraude de GPS. Salto imposible respecto a la subida anterior del mismo creador (> 300 km/h y > 50 km), precisión 0 exacta
    // o las mismas coordenadas exactas que otra subida suya en otro sitio (típico de emulador). No se borra ni se bloquea: pasa a revisión con la señal.
    try {
      const sig = [], la = lat || null, ln = lng || null;
      const pv = await env.DB.prepare("SELECT id, hotel_id, lat, lng, rec_at, created_at FROM lv_videos WHERE user_id = ? AND id != ? AND lat IS NOT NULL AND status IN ('live', 'review', 'hidden') ORDER BY COALESCE(rec_at, created_at) DESC LIMIT 1").bind(me.id, vid).first();
      if (pv && la != null && ln != null) {
        const km = haversine(pv.lat, pv.lng, la, ln) / 1000, hrs = Math.max(1 / 60, Math.abs((rec || Date.now()) - Date.parse(pv.rec_at || pv.created_at)) / 3600e3);
        if (km > 50 && km / hrs > 300) sig.push({ t: "jump", km: Math.round(km), kmh: Math.round(km / hrs), prev: pv.id });
      }
      if (q.get("acc") !== null && Number(q.get("acc")) === 0) sig.push({ t: "acc0" });
      if (la != null && ln != null) { const same = await env.DB.prepare("SELECT id FROM lv_videos WHERE user_id = ? AND id != ? AND hotel_id != ? AND lat = ? AND lng = ? LIMIT 1").bind(me.id, vid, hid, la, ln).first(); if (same) sig.push({ t: "samexy", other: same.id }); }
      if (sig.length && !admin) {
        await env.DB.prepare("UPDATE lv_videos SET status = 'review' WHERE id = ? AND status = 'live'").bind(vid).run();
        await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("gps:" + vid, new Date().toISOString(), JSON.stringify({ s: sig })).run();
      }
    } catch {}
    if (h.src === "c") ctx.waitUntil((async () => { // hotel traído por el navegador: se confirma con OpenStreetMap
      const type = { n: "node", w: "way", r: "relation" }[hid[0]];
      const j = await overpass(`[out:json][timeout:20];${type}(${hid.slice(1)});out center tags;`).catch(() => null);
      if (!j) return;
      const row = j.elements && j.elements[0] && hotelRow(j.elements[0]);
      if (row && haversine(row.lat, row.lng, h.lat, h.lng) < 100) await insHotel(env, row, tileOf(row.lat, row.lng), new Date().toISOString()).run();
      else await env.DB.prepare("UPDATE lv_videos SET status = 'review' WHERE id = ?").bind(vid).run();
    })().catch(() => {}));
    if (ctx) ctx.waitUntil(indexNow(["https://linkveo.com/v/" + vid, "https://linkveo.com/hotel/" + hid]));
    // corona de la ciudad: si cambia el rey, avisar al destronado (y guardar el nuevo)
    if (ctx) ctx.waitUntil((async () => {
      const hc = await env.DB.prepare("SELECT city FROM lv_hotels WHERE id = ?").bind(hid).first(); if (!hc || !hc.city) return;
      const top = await env.DB.prepare(`SELECT v.user_id uid, CAST(SUM(${POINTS}) AS INTEGER) pts FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.status = 'live' AND h.city = ? GROUP BY v.user_id ORDER BY pts DESC LIMIT 1`).bind(hc.city).first(); if (!top) return;
      const k = "king:" + hc.city.toLowerCase().slice(0, 60), prev = await env.DB.prepare("SELECT json FROM extras WHERE k = ?").bind(k).first(); let pu = null; try { pu = prev ? JSON.parse(prev.json).uid : null; } catch {}
      if (pu === top.uid) return;
      await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind(k, new Date().toISOString(), JSON.stringify({ uid: top.uid })).run();
      if (!pu) return;
      const old = await env.DB.prepare("SELECT email, email_verified, lang FROM users WHERE id = ?").bind(pu).first(), nw = await env.DB.prepare("SELECT handle FROM users WHERE id = ?").bind(top.uid).first();
      if (!old || !old.email || !old.email_verified) return;
      const en = old.lang === "en", city = String(hc.city).replace(/[<>&]/g, "");
      await lvMail(env, old.email, en ? `👑 @${nw.handle} took your crown in ${city}` : `👑 @${nw.handle} te ha quitado la corona de ${city}`, `<div style="font-family:Arial,sans-serif;font-size:15px;color:#222;max-width:520px"><p>${en ? `You are no longer the top creator in <b>${city}</b>. Film a couple of missions to win it back.` : `Ya no eres el creador nº 1 de <b>${city}</b>. Graba un par de misiones para recuperarla.`}</p><p><a href="https://linkveo.com/creadores" style="display:inline-block;background:#ff385c;color:#fff;padding:12px 18px;border-radius:12px;text-decoration:none;font-weight:bold">${en ? "See the ranking" : "Ver el ranking"}</a></p></div>`);
    })().catch(() => {}));
    // aviso al propietario verificado: vídeo nuevo de su negocio
    if (ctx) ctx.waitUntil((async () => { const em = await ownerOf(env, hid); if (!em) return; const hh = await env.DB.prepare("SELECT name FROM lv_hotels WHERE id = ?").bind(hid).first();
      await lvMail(env, em, `Nuevo vídeo de ${hh ? hh.name : "tu negocio"} en Linkveo`, `<div style="font-family:Arial,sans-serif;font-size:15px;color:#222;max-width:520px"><p>Un viajero acaba de grabar <b>${String(hh ? hh.name : "").replace(/[<>&]/g, "")}</b>.</p><p><a href="https://linkveo.com/v/${vid}">Ver el vídeo</a> · desde tu ficha puedes destacarlo o responder: <a href="https://linkveo.com/hotel/${hid}">linkveo.com/hotel/${hid}</a></p><p style="color:#888;font-size:12px">Linkveo · hola@linkveo.com</p></div>`); })().catch(() => {}));
    return out({ ok: true, id: vid, first: !!first, hot: !!hot, verified, dist: Math.round(dist), url: "https://linkveo.com/v/" + vid });
  }

  const tm2 = p.match(/^\/api\/lv\/thumb\/([A-Za-z0-9]{8,14})$/);
  if (tm2 && req.method === "PUT") {
    if (!env.VIDEOS) return out({ error: "storage" }, 503);
    const v = await env.DB.prepare("SELECT id, user_id, hotel_id FROM lv_videos WHERE id = ?").bind(tm2[1]).first();
    if (!v || (v.user_id !== me.id && !admin)) return out({ error: "not_found" }, 404);
    const len = Number(req.headers.get("content-length") || 0);
    if (!len || len > 800e3) return out({ error: "size" }, 413);
    const key = `t/${v.hotel_id}/${v.id}.jpg`;
    await env.VIDEOS.put(key, req.body, { httpMetadata: { contentType: "image/jpeg", cacheControl: "public, max-age=31536000, immutable" } });
    await env.DB.prepare("UPDATE lv_videos SET thumb_key = ? WHERE id = ?").bind(key, v.id).run();
    // U63: si la app manda también la tira de 3 fotogramas (?nt=1), las etiquetas salen de la tira y no de la portada
    if (ctx && !url.searchParams.get("nt")) ctx.waitUntil(lvAutoTag(env, v.id, key).catch(() => {}));
    return out({ ok: true });
  }
  // U63: tira de 3 fotogramas del vídeo. Se guarda en R2 (f/<sitio>/<vídeo>.jpg) y, si el vídeo ya está publicado (aprobado),
  // Claude Haiku la etiqueta en una sola llamada. Si está en revisión, se etiqueta cuando un admin lo publica. Sin clave de IA
  // (ni PROXY_URL ni ANTHROPIC_API_KEY) solo se guarda la tira y no se llama a nada.
  const fm2 = p.match(/^\/api\/lv\/frames\/([A-Za-z0-9]{8,14})$/);
  if (fm2 && req.method === "PUT") {
    if (!env.VIDEOS) return out({ error: "storage" }, 503);
    const v = await env.DB.prepare("SELECT id, user_id, hotel_id, status FROM lv_videos WHERE id = ?").bind(fm2[1]).first();
    if (!v || (v.user_id !== me.id && !admin)) return out({ error: "not_found" }, 404);
    const len = Number(req.headers.get("content-length") || 0);
    if (!len || len > 900e3) return out({ error: "size" }, 413);
    if (!/^image\/jpeg/.test(req.headers.get("content-type") || "")) return out({ error: "type" }, 415);
    const key = `f/${v.hotel_id}/${v.id}.jpg`;
    await env.VIDEOS.put(key, req.body, { httpMetadata: { contentType: "image/jpeg" } });
    if (ctx && v.status === "live") ctx.waitUntil(lvAutoTag(env, v.id, key, 3).catch(() => {}));
    return out({ ok: true, tag: !!(env.PROXY_URL || env.ANTHROPIC_API_KEY) && v.status === "live" });
  }

  if (p === "/api/lv/panel") {
    const rows = (await env.DB.prepare(`SELECT ${VCOLS}, v.status, h.name hname, h.city hcity, h.lat hlat, h.lng hlng, h.cat hcat, CAST(${POINTS} AS INTEGER) pts,
      (SELECT COALESCE(SUM(b.amount),0) FROM lv_bookings b WHERE b.video_id = v.id) amount
      FROM lv_videos v JOIN users u ON u.id = v.user_id JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.user_id = ? ORDER BY v.created_at DESC LIMIT 200`).bind(me.id).all()).results || [];
    const rjm = rows.some((r) => r.status === "hidden") ? await lvRjMap(env) : new Map();
    const vids = rows.map((r) => ({ ...pubVideo(r), status: r.status, points: r.pts, bookings: r.bookings, earned: Math.round(r.amount * LV_SHARE * 100) / 100, ...(r.status === "hidden" && rjm.get(r.id) ? { rj: rjm.get(r.id) } : {}) }));
    const hyb = await lvHybrid(env), hybOk = lvHybFixed(hyb, vids); // U52: fijo por vídeo, solo si está encendido
    if (hybOk.size) vids.forEach((v) => { if (hybOk.has(v.id)) v.fixed = hyb.fixed; });
    const tot = vids.reduce((a, v) => ({ videos: a.videos + 1, views: a.views + v.views, clicks: a.clicks + v.clicks, bookings: a.bookings + v.bookings, earned: a.earned + v.earned, points: a.points + v.points }), { videos: 0, views: 0, clicks: 0, bookings: 0, earned: 0, points: 0 });
    tot.earned = Math.round(tot.earned * 100) / 100;
    tot.fixed = Math.round(hybOk.size * (hyb.fixed || 0) * 100) / 100;
    const rank = await env.DB.prepare(`SELECT COUNT(*) + 1 n FROM (SELECT v.user_id, SUM(${POINTS}) pts FROM lv_videos v WHERE v.status = 'live' GROUP BY v.user_id) t WHERE t.pts > ?`).bind(tot.points).first();
    const cr = await env.DB.prepare("SELECT adult, payout, agreed_at FROM lv_creators WHERE user_id = ?").bind(me.id).first();
    const refs = await env.DB.prepare("SELECT COUNT(*) n, SUM(CASE WHEN EXISTS (SELECT 1 FROM lv_videos x WHERE x.user_id = r.id AND x.status = 'live') THEN 1 ELSE 0 END) active, SUM((SELECT COUNT(*) FROM lv_videos x WHERE x.user_id = r.id AND x.status = 'live')) vids FROM users r WHERE r.ref_by = ?").bind(me.id).first();
    tot.refVideos = refs.vids || 0;
    tot.points += 25 * (refs.active || 0);
    const days = [...new Set(vids.map((v) => String(v.at).slice(0, 10)))].sort().reverse();
    const daySet = new Set(days), dayStr = (n) => new Date(Date.now() - n * 86400e3).toISOString().slice(0, 10);
    let streak = 0, off = daySet.has(dayStr(0)) ? 0 : 1;
    while (daySet.has(dayStr(off + streak))) streak++;
    tot.streak = streak; tot.wks = lvWeekStreak(vids.filter((v) => v.status === "live").map((v) => v.at)); tot.cities = new Set(vids.map((v) => v.city).filter(Boolean)).size; tot.firsts = vids.filter((v) => v.first).length; tot.refs = refs.n || 0; tot.refsActive = refs.active || 0;
    // últimos 30 días (vistas y clics) y media de la plataforma por vídeo
    const since = new Date(Date.now() - 29 * 86400e3).toISOString().slice(0, 10);
    const dRows = (await env.DB.prepare("SELECT day, k, n FROM usage WHERE day >= ? AND k IN (?, ?)").bind(since, "cv:" + me.id, "cc:" + me.id).all()).results || [];
    const daily = Array.from({ length: 30 }, (_, i) => { const d = new Date(Date.now() - (29 - i) * 86400e3).toISOString().slice(0, 10); return { d, v: 0, c: 0 }; });
    for (const r of dRows) { const x = daily.find((z) => z.d === r.day); if (x) x[r.k[1] === "v" ? "v" : "c"] = r.n; }
    const avg = await env.DB.prepare("SELECT AVG(views) v, AVG(clicks) c FROM lv_videos WHERE status = 'live'").first();
    const so = await env.DB.prepare("SELECT json FROM extras WHERE k = ?").bind("so:" + me.id).first(); let social = {}; try { social = so ? JSON.parse(so.json) : {}; } catch {}
    const pio = await env.DB.prepare("SELECT COUNT(*) n FROM users WHERE created_at < ?").bind(me.created_at || "9999").first().catch(() => ({ n: 99999 }));
    return out({ pioneer: !!(pio && pio.n < 1000), social, daily, avg: { views: Math.round(avg && avg.v || 0), clicks: Math.round((avg && avg.c || 0) * 10) / 10 }, payMin: 20, user: { ...pubUser(me), email: me.email || "", verified: !!me.email_verified }, creator: cr ? { adult: !!cr.adult, payout: cr.payout || "", agreed: !!cr.agreed_at } : null, totals: tot, rank: tot.videos ? rank.n : null, videos: vids, share: LV_SHARE, hybrid: hybOk.size || (hyb.on && hyb.fixed > 0) ? { fixed: hyb.fixed, cap: hyb.cap } : null, kyc: lvKycOn(env) ? await lvKycGet(env, me.id) : null, pay: await lvPayHist(env, me.id, vids.filter((v) => v.fixed).map((v) => ({ d: v.at, place: v.hotel_name, earn: v.fixed }))) });
  }

  if (p === "/api/lv/delete" && req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    const v = await env.DB.prepare("SELECT * FROM lv_videos WHERE id = ?").bind(String(b.id || "")).first();
    if (!v || (v.user_id !== me.id && !admin)) return out({ error: "not_found" }, 404);
    await env.DB.prepare("UPDATE lv_videos SET status = 'deleted' WHERE id = ?").bind(v.id).run();
    if (env.VIDEOS) ctx.waitUntil(Promise.all([env.VIDEOS.delete(v.r2_key), v.thumb_key ? env.VIDEOS.delete(v.thumb_key) : null]).catch(() => {}));
    return out({ ok: true });
  }

  return out({ error: "not_found" }, 404);
}

// Vídeo o miniatura desde R2, con Range (Safari lo exige para reproducir)
async function lvMedia(req, env, key) {
  if (!env.VIDEOS || !/^[vt]\/[nwr]\d{1,14}\/[A-Za-z0-9]{8,14}\.(mp4|webm|mov|jpg)$/.test(key)) return new Response("Not found", { status: 404 });
  const obj = await env.VIDEOS.get(key, { range: req.headers, onlyIf: req.headers });
  if (!obj) return new Response("Not found", { status: 404 });
  const h = new Headers();
  obj.writeHttpMetadata(h);
  h.set("etag", obj.httpEtag);
  h.set("accept-ranges", "bytes");
  if (!("body" in obj)) return new Response(null, { status: 304, headers: h });
  let status = 200;
  if (obj.range && req.headers.get("range")) {
    const size = obj.size;
    let start = obj.range.offset != null ? obj.range.offset : size - obj.range.suffix;
    let len = obj.range.length != null ? obj.range.length : size - start;
    h.set("content-range", `bytes ${start}-${start + len - 1}/${size}`);
    h.set("content-length", String(len));
    status = 206;
  } else h.set("content-length", String(obj.size));
  return new Response(obj.body, { status, headers: h });
}

async function lvGoHotel(req, env, hid) {
  const u = new URL(req.url), sp = u.searchParams;
  const hint = sp.get("n") && CATS[sp.get("c")] && isFinite(+sp.get("lat")) && isFinite(+sp.get("lng")) ? { name: sp.get("n").slice(0, 120), lat: +sp.get("lat"), lng: +sp.get("lng"), cat: sp.get("c") } : null;
  const h = await hotelById(env, hid, hint, null).catch(() => null);
  if (!h) return Response.redirect("https://linkveo.com/mapa", 302);
  { const pk = /^p_([a-z0-9_]+)$/.exec(sp.get("to") || ""), pp = pk && PARTNERS[pk[1]];
    if (pp && partnersFor(h).includes(pk[1])) { const en2 = sp.get("l") === "en", aid = en2 && pp.aidEn ? pp.aidEn : pp.aid, du = en2 && pp.urlEn ? pp.urlEn : pp.url;
      return new Response(null, { status: 302, headers: { location: `https://www.kqzyfj.com/click-${LV_CJ.pid}-${aid}?sid=${encodeURIComponent("lv_" + pk[1] + "_" + hid)}${du ? "&url=" + encodeURIComponent(du) : ""}`, "cache-control": "no-store", "referrer-policy": "no-referrer-when-downgrade" } }); } }
  const x0 = EXTRA[u.searchParams.get("to") || ""], en = sp.get("l") === "en";
  const x = x0 ? { ...x0, url: x0.url + (x0.url.includes("?") ? "&" : "?") + "lang=" + (en ? "en-gb" : "es") } : null;
  const to = x ? `https://www.kqzyfj.com/click-${LV_CJ.pid}-${x.aid}?sid=${encodeURIComponent("lv_" + u.searchParams.get("to") + "_" + hid)}&url=${encodeURIComponent(x.url)}`
    : u.searchParams.get("to") === "tours" ? `https://www.kqzyfj.com/click-${LV_CJ.pid}-${AFF.museum.aid}?sid=${encodeURIComponent("lv_tours_" + hid)}&url=${encodeURIComponent(gyg("things to do " + (await ensureCity(env, h) || h.name)).replace("locale=es-es", en ? "locale=en-us" : "locale=es-es"))}`
    : u.searchParams.get("to") === "car" ? `https://www.kqzyfj.com/click-${LV_CJ.pid}-${AFF.car.aid}?sid=${encodeURIComponent("lv_car_" + hid)}&url=${encodeURIComponent(AFF.car.url())}`
    : await placeOut(env, h, "lv_h_" + hid, tripOf(sp));
  return new Response(null, { status: 302, headers: { location: to, "cache-control": "no-store", "referrer-policy": "no-referrer-when-downgrade" } });
}

async function lvGo(req, env, vid, ctx) {
  const v = await env.DB.prepare("SELECT v.id AS vid, v.user_id AS vuid, h.* FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.id = ?").bind(vid).first();
  if (!v) return Response.redirect("https://linkveo.com/", 302);
  const id = await identity(req, env);
  ctx.waitUntil((async () => {
    const k = "lvc:" + vid + ":" + id.ip, d0 = today();
    if (await usedKey(env, d0, k)) return;
    // U48: anti-fraude. La reserva siempre funciona; lo que cambia es si el clic suma (puntos y estadísticas del creador)
    if (LV_BOT_RE.test(req.headers.get("user-agent") || "")) { await bumpKey(env, d0, "frb:" + vid, 1); return; }
    if (id.user && id.user.id === v.vuid) { await bumpKey(env, d0, "frs:" + vid, 1); return; }
    if ((await usedKey(env, d0, "lvci:" + id.ip)) >= LV_CLICK_IP_DAY) { await bumpKey(env, d0, "frc:" + vid, 1); await bumpKey(env, d0, "frip:" + id.ip, 1); return; }
    await bumpKey(env, d0, "lvci:" + id.ip, 1);
    await bumpKey(env, d0, k, 1);
    await env.DB.prepare("UPDATE lv_videos SET clicks = clicks + 1 WHERE id = ?").bind(vid).run();
    if (v.vuid) await bumpKey(env, today(), "cc:" + v.vuid, 1); // clics por día del creador (panel)
  })().catch(() => {}));
  return new Response(null, { status: 302, headers: { location: await placeOut(env, v, "lv_" + vid, tripOf(new URL(req.url).searchParams)), "cache-control": "no-store", "referrer-policy": "no-referrer-when-downgrade" } });
}

// U19: variantes del titular de la portada (la app tiene las mismas en LV_HERO_C de videos.html). Sin promesas de dinero ni urgencias.
const LV_HERO = {
  a: { es: ["Gratis · sin seguidores", 'Graba <span class="rw">hoteles</span>.<br>Gana con cada reserva.', "Hoteles, museos, excursiones, barcos, restaurantes… Elige un sitio en el mapa, grábalo con tu móvil y cobra comisión cada vez que alguien reserve gracias a tu vídeo."],
       en: ["Free · no followers needed", 'Film <span class="rw">hotels</span>.<br>Earn on every booking.', "Hotels, museums, tours, boats, restaurants… Pick a place on the map, film it with your phone and earn commission every time someone books thanks to your video."] },
  b: { es: ["Vídeos reales · verificados por GPS", "Míralo por dentro<br>antes de ir.", "Hoteles, restaurantes y museos grabados allí mismo por viajeros, sin fotos retocadas. ¿Estás en uno que nadie ha grabado? Grábalo tú y llévate comisión si alguien reserva."],
       en: ["Real videos · GPS-verified", "See it inside<br>before you go.", "Hotels, restaurants and museums filmed right there by travellers, no retouched photos. At one nobody has filmed? Film it and earn a commission if someone books."] },
  c: { es: ["Gratis · solo tu móvil", "60 segundos.<br>Un sitio más en el mapa.", "Elige un hotel, museo o restaurante sin vídeo, grábalo allí y ayuda a quien lo está buscando. Si alguien reserva desde tu vídeo, te llevas una comisión."],
       en: ["Free · just your phone", "60 seconds.<br>One more place on the map.", "Pick a hotel, museum or restaurant with no video, film it there and help whoever is looking for it. If someone books from your video, you get a commission."] },
};
// U99: título y descripción de páginas fijas de la app [es, en]
const LV_STATIC_META = {
  "/": [["Linkveo · Graba sitios y gana con cada reserva", "Hoteles, museos, excursiones, barcos, restaurantes… Elige un sitio en el mapa, grábalo con tu móvil y cobra comisión cada vez que alguien reserve gracias a tu vídeo."], ["Linkveo · Film places and earn on every booking", "Hotels, museums, tours, boats, restaurants… Pick a place on the map, film it with your phone and earn commission every time someone books thanks to your video."]],
  "/mapa": [["Mapa de misiones: sitios sin vídeo cerca de ti · Linkveo", "Hoteles, museos, restaurantes y excursiones en el mapa. Elige uno sin vídeo, grábalo con tu móvil y llévate comisión si alguien reserva."], ["Mission map: places with no video near you · Linkveo", "Hotels, museums, restaurants and tours on the map. Pick one with no video, film it with your phone and earn commission if someone books."]],
  "/creadores": [["Ranking de creadores de Linkveo · Linkveo", "Quién graba más sitios en vídeo verificado por GPS: ranking de la semana, total y reto del fin de semana por ciudad."], ["Linkveo creator ranking · Linkveo", "Who films the most places on GPS-verified video: weekly and all-time ranking, plus the weekend challenge by city."]],
  "/estado": [["Estado del servicio · Linkveo", "Web, base de datos, vídeos y disponibilidad de los últimos días, medidos cada hora."], ["Service status · Linkveo", "Website, database, videos and uptime over the last days, measured every hour."]],
  "/viajeros": [["Mira cualquier sitio por dentro antes de ir · Linkveo", "Hoteles, restaurantes y museos grabados allí mismo por viajeros y verificados por GPS. Busca el sitio y mira el vídeo antes de reservar."], ["See any place inside before you go · Linkveo", "Hotels, restaurants and museums filmed on site by travellers and GPS-verified. Search the place and watch the video before you book."]],
  "/como-ganamos": [["Cómo ganamos dinero · Linkveo", "Linkveo es gratis para viajeros y creadores. Ganamos cuando alguien reserva después de ver un sitio por dentro."], ["How we make money · Linkveo", "Linkveo is free for travellers and creators. We earn when someone books after seeing a place inside."]],
  "/privacidad": [["Privacidad · Linkveo", "Qué datos guarda Linkveo, para qué y cómo pedir que los borremos."], ["Privacy · Linkveo", "What data Linkveo keeps, why, and how to ask us to delete it."]],
};
// Páginas de la app con título y vista previa reales (WhatsApp, Google)
async function lvPage(req, env, url, enPx = false, ctx = null) {
  // HTML público en caché del borde 10 min (sin cookies; la cookie de dispositivo se pone después)
  const cacheable = /^\/(en\/)?(sitios|cadena|cerca|gana|hotel\/|v\/|c\/)/.test(url.pathname) && !url.search && typeof caches !== "undefined";
  const ckey = cacheable ? new Request("https://linkveo.com/__html" + url.pathname + "?l=" + (enPx || /^en/i.test(req.headers.get("accept-language") || "") ? "en" : "es") + "&v=__VER__") : null;
  if (ckey) { try { const hit = await caches.default.match(ckey); if (hit) { const st = +(hit.headers.get("x-st") || 200); const r = page(req, await hit.text()); return st === 200 ? r : new Response(r.body, { status: st, headers: r.headers }); } } catch {} }
  const out0 = await lvPageBuild(req, env, url, enPx, ctx);
  if (ckey && (out0.status === 200 || out0.status === 404)) { try { const body = await out0.clone().text(); ctx && ctx.waitUntil(caches.default.put(ckey, new Response(body, { headers: { "cache-control": "public, max-age=600", "x-st": String(out0.status) } }))); } catch {} }
  return out0;
}
async function lvPageBuild(req, env, url, enPx, ctx) {
  const P = enPx ? (url.pathname.slice(3) || "/") : url.pathname;
  let html = LV_HTML;
  const set = (t, d, img, canon) => {
    if (!es) { t = cityEn(t); d = cityEn(d); }
    // M1: títulos de 70 caracteres como mucho (Google corta los largos): primero fuera el "(año)", luego la marca final
    if (t.length > 70) t = t.replace(/ \(20\d\d\)/, "");
    if (t.length > 70) t = t.replace(/ · Linkveo$/, "");
    t = escAttr(t); d = escAttr(d);
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
      .replace(/(<meta name="description" content=")[^"]*"/, `$1${d}"`)
      .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${t}"`)
      .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${d}"`)
      .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${canon}"`)
      .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${canon}"`);
    if (img) html = html.replace(/(<meta property="og:image" content=")[^"]*"/, `$1${img}"`).replace(/(<meta name="twitter:image" content=")[^"]*"/, `$1${img}"`);
    // M9: en la ficha, la foto de cabecera (la misma URL /wm/ a 500 px que pide la app) se precarga para adelantar el LCP
    if (img && /^\/hotel\//.test(P)) { const wm = String(img).replace(/\/\d+px-([^/]+)$/, "/500px-$1").match(/^https:\/\/(upload|thumb)\.wikimedia\.org(\/wikipedia\/.+)$/); if (wm) html = html.replace("</head>", `<link rel="preload" as="image" href="/wm/${wm[1][0]}${wm[2].replace(/"/g, "%22")}" fetchpriority="high"></head>`); }
  };
  const es = !enPx && !/^en/i.test(req.headers.get("accept-language") || "es");
  let ld = null, ssr = "", notFound = false, failed = false;
  const E = (x) => String(x == null ? "" : x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  try {
    const vm = P.match(/^\/v\/([A-Za-z0-9]{8,14})/);
    const hm = P.match(/^\/hotel\/([nwr]\d{1,14})/);
    const cm = P.match(/^\/c\/([A-Za-z0-9_.]{3,20})/);
    const sm = P.match(/^\/sitios\/([a-z0-9-]{2,40})\/([a-z-]{3,20})/);
    if (sm) {
      const c = SEO_CITIES.find((x) => x[0] === sm[1]), k = SEO_CATS[sm[2]];
      const NAMES = { hotel: ["Hoteles", "hotels"], museum: ["Museos", "museums"], sight: ["Qué ver", "sights"], food: ["Restaurantes", "restaurants"], night: ["Bares y noche", "nightlife"], beach: ["Beach clubs", "beach clubs"], spa: ["Spas", "spas"], boat: ["Barcos", "boats"], car: ["Alquiler de coches", "car rentals"] };
      if (!c || (!k && sm[2] !== "barrio" && !SEO_FILT[sm[2]])) notFound = true; // M10: tipo o ciudad inexistente = 404 (antes 200 con la portada)
      if (c && k) set(es ? `${NAMES[k][0]} en ${c[1]} en vídeo (${new Date().getFullYear()}): míralos por dentro · Linkveo` : `${c[1]} ${NAMES[k][1]} on video (${new Date().getFullYear()}): see them inside · Linkveo`,
        es ? `${NAMES[k][0]} de ${c[1]} grabados por viajeros, por dentro y sin filtros. Mira el vídeo antes de ir o reservar.` : `${c[1]} ${NAMES[k][1]} filmed by travelers, inside and unfiltered. Watch before you go or book.`, null, `https://linkveo.com/sitios/${sm[1]}/${sm[2]}`);
      // Top 10 de la página como ItemList (resultados enriquecidos en Google)
      if (c && k) { const d = 0.06, top = (await env.DB.prepare(`SELECT h.id, h.name FROM lv_hotels h WHERE h.cat = ? AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ? AND EXISTS (SELECT 1 FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live') ORDER BY (SELECT COUNT(*) FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live') DESC, h.views DESC LIMIT 10`).bind(k, c[2] - d, c[2] + d, c[3] - d, c[3] + d).all()).results || [];
        // HTML que Google lee sin JavaScript: lista de sitios con enlaces y textos
        const all = (await env.DB.prepare(`SELECT h.id, h.name, h.stars, h.kind, (SELECT COUNT(*) FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live') nv FROM lv_hotels h WHERE h.cat = ? AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ? ORDER BY nv DESC, h.views DESC, (h.stars IS NULL), h.stars DESC LIMIT 60`).bind(k, c[2] - d, c[2] + d, c[3] - d, c[3] + d).all()).results || [];
        const other = Object.keys(SEO_CATS).filter((x) => x !== sm[2]);
        const intro = await cityText(env, ctx, c, sm[2], es, all.length).catch(() => "");
        ssr = `<div class="wrap page"><nav class="bc"><a href="${es ? "/" : "/en/"}">Linkveo</a> › <a href="${es ? "" : "/en"}/sitios/${c[0]}">${E(c[1])}</a> › <span>${E(NAMES[k][es ? 0 : 1])}</span></nav><h1>${E(es ? `${NAMES[k][0]} en ${c[1]} en vídeo` : `${c[1]} ${NAMES[k][1]} on video`)}</h1>${intro ? intro.split(/\n+/).map((x) => `<p>${E(x)}</p>`).join("") : ""}
          <p class="lead">${E(es ? `${all.length} ${NAMES[k][0].toLowerCase()} de ${c[1]} grabados o por grabar por viajeros: mira cada sitio por dentro antes de reservar, sin fotos retocadas.` : `${all.length} ${c[1]} ${NAMES[k][1]} filmed by travelers: see every place inside before you book, no retouched photos.`)}</p>
          <ol>${all.map((r) => `<li><a href="/hotel/${r.id}">${E(r.name)}</a>${r.stars ? " " + "★".repeat(Math.min(5, Math.round(r.stars))) : ""}${r.nv ? ` · ${r.nv} ${es ? "vídeos" : "videos"}` : ""}</li>`).join("")}</ol>
          <p>${other.map((x) => `<a href="/sitios/${c[0]}/${x}">${E(NAMES[SEO_CATS[x]][es ? 0 : 1])} ${E(c[1])}</a>`).join(" · ")}</p>
          <p>${SEO_CITIES.filter((x) => x[0] !== c[0]).slice(0, 40).map((x) => `<a href="/sitios/${x[0]}/${sm[2]}">${E(x[1])}</a>`).join(" · ")}</p></div>`;
        const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: (es ? [[`¿Cómo ver ${NAMES[k][0].toLowerCase()} de ${c[1]} por dentro antes de ir?`, `En Linkveo cada sitio tiene vídeos grabados allí mismo por viajeros, verificados por GPS a menos de 150 m. Elige uno de los ${all.length} sitios de esta página y mira sus vídeos.`], [`¿Cuesta algo reservar desde Linkveo?`, `No. Pagas lo mismo que en Booking o GetYourGuide; Linkveo cobra una comisión de afiliado al socio.`], [`¿Puedo grabar un sitio de ${c[1]} y ganar dinero?`, `Sí. Si no tiene vídeo es una misión: ve, grábalo con el móvil y cobras el 2 % de cada reserva hecha desde tu vídeo.`]] : [[`How can I see ${c[1]} ${NAMES[k][1]} inside before going?`, `On Linkveo every place has videos filmed on site by travelers, GPS-verified within 150 m. Pick one of the ${all.length} places on this page.`], [`Does booking through Linkveo cost more?`, `No. You pay the same as on Booking or GetYourGuide; Linkveo earns an affiliate commission from the partner.`], [`Can I film a place in ${c[1]} and earn money?`, `Yes. If it has no video it is a mission: film it with your phone and earn 2% of every booking made from your video.`]]).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
        ssr = ssr.replace("</div>", "") + `<h2>${es ? "Preguntas frecuentes" : "FAQ"}</h2>${faq.mainEntity.map((q) => `<h3>${E(q.name)}</h3><p>${E(q.acceptedAnswer.text)}</p>`).join("")}</div>`;
        // M10: migas para Google (Linkveo › Ciudad › Categoría); la ciudad lleva a su guía (antes a /hoteles)
        const px2 = es ? "" : "/en", bcl = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Linkveo", `https://linkveo.com${px2}/`], [c[1], `https://linkveo.com${px2}/sitios/${c[0]}`], [NAMES[k][es ? 0 : 1], `https://linkveo.com${px2}/sitios/${c[0]}/${sm[2]}`]].map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: u })) };
        // M10: la lista también sale cuando aún no hay vídeos (los 10 primeros de la página); antes solo con vídeos, así que no salía nunca
        const lst = top.length ? top : all.slice(0, 10);
        ld = [faq, bcl];
        if (lst.length) ld.push({ "@context": "https://schema.org", "@type": "ItemList", name: es ? `${top.length ? "Top " + top.length + " · " : ""}${NAMES[k][0]} de ${c[1]} en vídeo` : `${top.length ? "Top " + top.length + " · " : ""}${c[1]} ${NAMES[k][1]} on video`, itemListElement: lst.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.name, url: "https://linkveo.com/hotel/" + r.id })) }); }
    }
    const Y = new Date().getFullYear();
    // /sitios/<ciudad>/hoteles-piscina … (filtros de hotel)
    const fl = sm && SEO_FILT[sm[2]], fc = sm && SEO_CITIES.find((x) => x[0] === sm[1]);
    if (fl && fc) {
      // U25: cifras reales, criterio explicado, top 10, FAQ y noindex si hay menos de 3 hoteles con ese dato
      const d = 0.08, bb = [fc[2] - d, fc[2] + d, fc[3] - d, fc[3] + d];
      const [cnt, rows, fcs] = await Promise.all([
        env.DB.prepare(`SELECT COUNT(*) n FROM lv_hotels h WHERE h.cat = 'hotel' AND ${fl.w} AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ?`).bind(...bb).first().catch(() => ({ n: 0 })),
        env.DB.prepare(`SELECT h.id, h.name, h.stars, COALESCE(h.views, 0) hv, (SELECT COUNT(*) FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live') nv FROM lv_hotels h WHERE h.cat = 'hotel' AND ${fl.w} AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ? ORDER BY nv DESC, hv DESC, (h.stars IS NULL), h.stars DESC LIMIT 60`).bind(...bb).all().then((r) => r.results || []).catch(() => []),
        lvFiltCity(env, fc[0]).catch(() => ({})),
      ]);
      const n = (cnt && cnt.n) || 0, N = (x) => Number(x || 0).toLocaleString(es ? "es-ES" : "en-GB"), few = n < 3;
      const CRIT = { "hoteles-piscina": ["tienen piscina", "have a pool"], "hoteles-mascotas": ["admiten mascotas", "allow pets"], "hoteles-parking": ["tienen parking", "have parking"], "hoteles-accesibles": ["son accesibles en silla de ruedas (total o parcialmente)", "are wheelchair accessible (fully or partly)"], "hoteles-lujo": ["tienen 5 estrellas", "have 5 stars"], "hoteles-baratos": ["son hostales, pensiones o de 1 a 2 estrellas", "are hostels, guest houses or 1 to 2 stars"] }[sm[2]] || ["", ""];
      const T = es ? `${fl.es[0]} en ${fc[1]} (${Y}): míralos por dentro en vídeo` : `${fl.en[0]} in ${fc[1]} (${Y}): see them inside on video`;
      const L = few ? (es ? `Aún no tenemos datos fiables de hoteles que ${CRIT[0]} en ${fc[1]}: en OpenStreetMap casi ningún hotel de la ciudad lo indica. Mira todos los hoteles de ${fc[1]} por dentro antes de reservar.` : `We do not have reliable data yet on hotels in ${fc[1]} that ${CRIT[1]}: almost no hotel in the city lists it on OpenStreetMap. See all ${fc[1]} hotels inside before you book.`)
        : (es ? `${N(n)} hoteles de ${fc[1]} ${CRIT[0]} según los datos de OpenStreetMap (puede faltar alguno). Los ordenamos por vídeos reales grabados allí, búsquedas en Linkveo y estrellas.` : `${N(n)} hotels in ${fc[1]} ${CRIT[1]} according to OpenStreetMap data (some may be missing). Ranked by real videos filmed there, searches on Linkveo and stars.`);
      set(T + " · Linkveo", L.slice(0, 158), null, `https://linkveo.com/sitios/${fc[0]}/${sm[2]}`);
      if (few) html = html.replace("</head>", '<meta name="robots" content="noindex,follow"></head>');
      const other = Object.keys(SEO_FILT).filter((x) => x !== sm[2] && (fcs[x] || 0) >= 3);
      const faq = few ? [] : (es ? [[`¿Cuántos ${fl.es[0].toLowerCase()} hay en ${fc[1]}?`, `${N(n)} según OpenStreetMap, dentro de unos 9 km del centro. Puede faltar alguno que no lo tenga indicado.`], rows[0] ? [`¿Cuál es el más buscado?`, `${rows[0].name}${rows[0].nv ? `, con ${rows[0].nv} vídeos reales` : ""}. La lista se ordena por vídeos, búsquedas en Linkveo y estrellas.`] : null, [`¿Cómo sé que es verdad?`, `El dato sale de OpenStreetMap y lo indica cada hotel o sus visitantes. Antes de reservar, confírmalo en la web del hotel o del socio de reservas.`]] : [[`How many ${fl.en[0].toLowerCase()} are there in ${fc[1]}?`, `${N(n)} according to OpenStreetMap, within about 9 km of the centre. Some may be missing if they do not list it.`], rows[0] ? [`Which is the most searched?`, `${rows[0].name}${rows[0].nv ? `, with ${rows[0].nv} real videos` : ""}. The list is ranked by videos, searches on Linkveo and stars.`] : null, [`How do I know it is true?`, `The data comes from OpenStreetMap, added by each hotel or its visitors. Before booking, confirm it on the hotel's or the booking partner's site.`]]).filter(Boolean);
      const intro = few ? "" : await cityText(env, ctx, fc, sm[2], es, n).catch(() => "");
      const ip = intro ? intro.split(/\n+/).filter(Boolean) : [];
      ssr = `<div class="wrap page" data-ssr="filt:${fc[0]}:${sm[2]}"><nav class="bc"><a href="/">Linkveo</a> › <a href="/sitios/${fc[0]}">${E(fc[1])}</a> › <a href="/sitios/${fc[0]}/hoteles">${es ? "Hoteles" : "Hotels"}</a> › <span>${E(es ? fl.es[1] : fl.en[1])}</span></nav><div class="phead"><div><h1>${E(T)}</h1><p class="lead" style="margin-top:8px">${E(L)}</p>${ip.length ? `<div class="intro"><p>${E(ip[0])}</p>${ip.length > 1 ? `<details class="imore"><summary>${es ? "Leer más" : "Read more"}</summary>${ip.slice(1).map((x) => `<p>${E(x)}</p>`).join("")}</details>` : ""}</div>` : ""}</div></div>
        ${few ? `<p><a href="/sitios/${fc[0]}/hoteles">${es ? `Todos los hoteles de ${E(fc[1])}` : `All ${E(fc[1])} hotels`}</a> · <a href="/sitios/${fc[0]}">${es ? `Guía de ${E(fc[1])}` : `${E(fc[1])} guide`}</a></p>` : `<h2>${es ? `Los 10 más buscados` : `The 10 most searched`}</h2><ol>${rows.slice(0, 10).map((r) => `<li><a href="/hotel/${r.id}">${E(r.name)}</a>${r.stars ? " " + "★".repeat(Math.min(5, Math.round(r.stars))) : ""}${r.nv ? ` · ${r.nv} ${es ? "vídeos" : "videos"}` : ""}</li>`).join("")}</ol>
        <h2>${es ? "Preguntas frecuentes" : "FAQ"}</h2>${faq.map(([q, a]) => `<h3>${E(q)}</h3><p>${E(a)}</p>`).join("")}`}
        <p>${other.map((x) => `<a href="/sitios/${fc[0]}/${x}">${E(es ? SEO_FILT[x].es[0] : SEO_FILT[x].en[0])}</a>`).join(" · ")}${other.length ? " · " : ""}<a href="/sitios/${fc[0]}">${es ? `Guía de ${E(fc[1])}` : `${E(fc[1])} guide`}</a>${(BARRIOS[fc[0]] || []).map((b) => ` · <a href="/sitios/${fc[0]}/barrio/${b[0]}">${E(b[1])}</a>`).join("")}</p></div>`;
      const bcl = (items) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([nm2, u], i) => ({ "@type": "ListItem", position: i + 1, name: nm2, item: u })) });
      ld = [bcl([["Linkveo", "https://linkveo.com/"], [fc[1], "https://linkveo.com/sitios/" + fc[0]], [es ? "Hoteles" : "Hotels", `https://linkveo.com/sitios/${fc[0]}/hoteles`], [es ? fl.es[0] : fl.en[0], `https://linkveo.com/sitios/${fc[0]}/${sm[2]}`]])];
      if (!few && rows.length) ld.push({ "@context": "https://schema.org", "@type": "ItemList", name: T, itemListElement: rows.slice(0, 10).map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.name, url: "https://linkveo.com/hotel/" + r.id })) });
      if (faq.length) ld.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
    }
    // /sitios/<ciudad>/barrio/<barrio>
    const bm = P.match(/^\/sitios\/([a-z0-9-]{2,40})\/barrio\/([a-z0-9-]{2,40})\/?$/), bc = bm && SEO_CITIES.find((x) => x[0] === bm[1]), bb = bc && (BARRIOS[bc[0]] || []).find((x) => x[0] === bm[2]);
    if (bm && !bb) notFound = true;
    if (bb) {
      const rows = await barrioRows(env, bb);
      const T = es ? `Hoteles en ${bb[1]}, ${bc[1]} (${Y})${rows.length ? `: ${rows.length} hoteles por dentro` : ""}` : `Hotels in ${bb[1]}, ${bc[1]} (${Y})${rows.length ? `: ${rows.length} hotels inside` : ""}`;
      set(T + " · Linkveo", es ? `Dónde dormir en ${bb[1]} (${bc[1]}): ${rows.length} hoteles a menos de 900 m, con fotos, vídeos reales y distancia andando.` : `Where to stay in ${bb[1]} (${bc[1]}): ${rows.length} hotels within 900 m, with photos, real videos and walking distance.`, rows.find((r) => r.img) ? rows.find((r) => r.img).img : null, "https://linkveo.com/sitios/" + bc[0] + "/barrio/" + bb[0]);
      ssr = `<div class="wrap page"><nav class="bc"><a href="/">Linkveo</a> › <a href="/sitios/${bc[0]}">${E(bc[1])}</a> › <span>${E(bb[1])}</span></nav><h1>${E(T)}</h1><ol>${rows.map((r) => `<li><a href="/hotel/${r.id}">${E(r.name)}</a> · ${r.d} m</li>`).join("")}</ol><p>${BARRIOS[bc[0]].filter((x) => x[0] !== bb[0]).map((x) => `<a href="/sitios/${bc[0]}/barrio/${x[0]}">${E(x[1])}</a>`).join(" · ")}</p></div>`;
      ld = [{ "@context": "https://schema.org", "@type": "ItemList", name: T, itemListElement: rows.slice(0, 30).map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.name, url: "https://linkveo.com/hotel/" + r.id })) }, { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Linkveo", "https://linkveo.com/"], [bc[1], "https://linkveo.com/sitios/" + bc[0]], [bb[1], "https://linkveo.com/sitios/" + bc[0] + "/barrio/" + bb[0]]].map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: u })) }];
    }
    if (/^\/ayuda\/?$/.test(P)) { const T = es ? "Ayuda de Linkveo: preguntas frecuentes" : "Linkveo help: frequently asked questions";
      set(T + " · Linkveo", es ? "Cómo grabar, cobrar, reservar y gestionar tu negocio en Linkveo. Respuestas rápidas." : "How to film, get paid, book and manage your business on Linkveo. Quick answers.", null, "https://linkveo.com/ayuda");
      ssr = `<div class="wrap page"><h1>${E(T)}</h1><p>${es ? "Escríbenos a hola@linkveo.com si no encuentras tu respuesta." : "Email hola@linkveo.com if you cannot find your answer."}</p></div>`; }
    // /pais/<país> y /pais
    const pm = P.match(/^\/pais\/([a-z-]{2,30})\/?$/), pc = pm && COUNTRIES[pm[1]];
    if (pm && !pc) notFound = true;
    if (pc) {
      const nm = es ? pc[0] : pc[1], cs = pc[2].map((k) => SEO_CITIES.find((x) => x[0] === k)).filter(Boolean);
      const T = es ? `${nm} en vídeo (${Y}): hoteles y sitios por dentro en ${cs.length} ${cs.length === 1 ? "ciudad" : "ciudades"}` : `${nm} on video (${Y}): hotels and places inside in ${cs.length} ${cs.length === 1 ? "city" : "cities"}`;
      set(T + " · Linkveo", es ? `Elige ciudad en ${nm}: ${cs.map((c) => c[1]).slice(0, 8).join(", ")}… Hoteles, restaurantes y planes grabados por viajeros.` : `Pick a city in ${nm}: ${cs.map((c) => c[1]).slice(0, 8).join(", ")}… Hotels, restaurants and things to do filmed by travelers.`, null, "https://linkveo.com/pais/" + pm[1]);
      const pp = es ? "" : "/en"; // M10: en inglés, enlaces a las páginas en inglés
      ssr = `<div class="wrap page"><nav class="bc"><a href="${pp}/">Linkveo</a> › <a href="${pp}/pais">${es ? "Países" : "Countries"}</a> › <span>${E(nm)}</span></nav><h1>${E(T)}</h1><ul>${cs.map((c) => `<li><a href="${pp}/sitios/${c[0]}">${E(c[1])}</a> · <a href="${pp}/sitios/${c[0]}/hoteles">${es ? "hoteles" : "hotels"}</a></li>`).join("")}</ul></div>`;
      ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Linkveo", "https://linkveo.com/"], [es ? "Países" : "Countries", "https://linkveo.com/pais"], [nm, "https://linkveo.com/pais/" + pm[1]]].map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: u })) };
      // M10: las ciudades del país como lista estructurada (las mismas que se ven en la página)
      if (cs.length) ld = [ld, { "@context": "https://schema.org", "@type": "ItemList", name: es ? `Ciudades de ${nm} en vídeo` : `${nm} cities on video`, itemListElement: cs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c[1], url: "https://linkveo.com/sitios/" + c[0] })) }];
    } else if (/^\/pais\/?$/.test(P)) {
      const T = es ? "Países en vídeo" : "Countries on video";
      set(T + " · Linkveo", es ? "Hoteles, restaurantes y planes grabados por viajeros, país por país." : "Hotels, restaurants and things to do filmed by travelers, country by country.", null, "https://linkveo.com/pais");
      ssr = `<div class="wrap page"><h1>${E(T)}</h1><ul>${Object.entries(COUNTRIES).map(([k, v]) => `<li><a href="/pais/${k}">${E(es ? v[0] : v[1])}</a></li>`).join("")}</ul></div>`;
      // M10: lista estructurada de países
      ld = { "@context": "https://schema.org", "@type": "ItemList", name: T, itemListElement: Object.entries(COUNTRIES).map(([k, v], i) => ({ "@type": "ListItem", position: i + 1, name: es ? v[0] : v[1], url: "https://linkveo.com/pais/" + k })) };
    }
    // /gana/<ciudad>: página para captar creadores en cada ciudad
    const gm = P.match(/^\/gana\/([a-z0-9-]{2,40})\/?$/), gc = gm && SEO_CITIES.find((x) => x[0] === gm[1]);
    if (gm && !gc) notFound = true; // M10: ciudad inexistente = 404 (antes 200 con la portada)
    if (gc) {
      const r = await lvEarnRows(env, gc), open = Math.max(0, r.places - r.filmed);
      const T = es ? `Gana dinero grabando vídeos en ${gc[1]} (${Y})${open ? `: ${open.toLocaleString("es-ES")} misiones abiertas` : ""}` : `Earn money filming videos in ${gc[1]} (${Y})${open ? `: ${open.toLocaleString("en-GB")} open missions` : ""}`;
      set(T + " · Linkveo", es ? `Graba hoteles, restaurantes y museos de ${gc[1]} con tu móvil y cobra el 2 % de cada reserva que salga de tu vídeo. Gratis y sin seguidores.` : `Film hotels, restaurants and museums in ${gc[1]} with your phone and earn 2% of every booking from your video. Free, no followers needed.`, null, "https://linkveo.com/gana/" + gc[0]);
      // U29: misma cabecera que pinta la app (eyebrow, H1 y entradilla), para que la app no la repinte (LCP)
      const nO = open.toLocaleString(es ? "es-ES" : "en-GB");
      ssr = `<div class="wrap page" data-ssr="earn:${gc[0]}"><nav class="bc" aria-label="breadcrumb"><a href="/">${es ? "Inicio" : "Home"}</a><span aria-hidden="true">›</span><a href="/gana">${es ? "Gana dinero con tu móvil" : "Earn money with your phone"}</a><span aria-hidden="true">›</span><span aria-current="page">${E(gc[1])}</span></nav><div class="phead"><div><div class="eyebrow">💸 ${es ? "Gana dinero con tu móvil" : "Earn money with your phone"}</div><h1>${E(es ? `Graba ${gc[1]} por dentro y cobra por cada reserva` : `Film ${gc[1]} inside and earn on every booking`)}</h1><p class="lead" style="margin-top:8px">${E(es ? `${nO} sitios de ${gc[1]} aún no tienen vídeo. Elige uno, grábalo allí en menos de un minuto y llévate el 2 % de cada reserva que salga de tu vídeo. Gratis, sin seguidores y desde tu móvil.` : `${nO} places in ${gc[1]} have no video yet. Pick one, film it there in under a minute and earn 2% of every booking your video brings. Free, no followers, just your phone.`)}</p></div></div><ol>${r.missions.map((m) => `<li><a href="/hotel/${m.id}">${E(m.name)}</a></li>`).join("")}</ol><p><a href="/mapa?lat=${gc[2]}&lng=${gc[3]}&z=14">${es ? "Ver todas las misiones en el mapa" : "See every mission on the map"}</a></p></div>`;
      ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Linkveo", "https://linkveo.com/"], [es ? "Creadores" : "Creators", "https://linkveo.com/creadores"], [gc[1], "https://linkveo.com/gana/" + gc[0]]].map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: u })) };
    }
    // /sitios/<ciudad>: todos los tipos de la ciudad
    const cim = P.match(/^\/sitios\/([a-z0-9-]{2,40})\/?$/), cc = cim && SEO_CITIES.find((x) => x[0] === cim[1]);
    if (cc) {
      const T = es ? `${cc[1]} en vídeo (${Y}): hoteles, restaurantes y qué ver por dentro` : `${cc[1]} on video (${Y}): hotels, restaurants and sights inside`;
      set(T + " · Linkveo", es ? `Mira ${cc[1]} por dentro antes de ir: hoteles, restaurantes, museos y planes grabados por viajeros.` : `See ${cc[1]} inside before you go: hotels, restaurants, museums and things to do filmed by travelers.`, null, "https://linkveo.com/sitios/" + cc[0]);
      const NM = { hotel: ["Hoteles", "Hotels"], museum: ["Museos", "Museums"], sight: ["Qué ver", "Sights"], food: ["Restaurantes", "Restaurants"], night: ["Bares y noche", "Nightlife"], beach: ["Beach clubs", "Beach clubs"], spa: ["Spas", "Spas"], boat: ["Barcos", "Boats"], car: ["Alquiler de coches", "Car rental"] };
      ssr = `<div class="wrap page"><nav class="bc"><a href="/">Linkveo</a> › <a href="/sitios">${es ? "Ciudades" : "Cities"}</a> › <span>${E(cc[1])}</span></nav><h1>${E(T)}</h1><ul>${Object.keys(SEO_CATS).map((k) => `<li><a href="/sitios/${cc[0]}/${k}">${E(NM[SEO_CATS[k]][es ? 0 : 1])} ${es ? "en" : "in"} ${E(cc[1])}</a></li>`).join("")}${Object.keys(SEO_FILT).map((k) => `<li><a href="/sitios/${cc[0]}/${k}">${E(es ? SEO_FILT[k].es[0] : SEO_FILT[k].en[0])} ${es ? "en" : "in"} ${E(cc[1])}</a></li>`).join("")}</ul></div>`;
      ld = { "@context": "https://schema.org", "@type": "City", name: cc[1], geo: { "@type": "GeoCoordinates", latitude: cc[2], longitude: cc[3] }, url: "https://linkveo.com/sitios/" + cc[0] };
    }
    // /cerca/<aeropuerto o estación> y /cerca
    const npp = P.match(/^\/cerca\/([a-z0-9-]{3,50})\/?$/);
    if (npp && NEAR_POI[npp[1]]) {
      const c = NEAR_POI[npp[1]], rows = await nearPoiRows(env, npp[1]), nm = es ? c[0] : c[1];
      const T = es ? `Hoteles cerca ${/^Estación/.test(nm) ? "de la" : "del"} ${nm.replace(/^(Aeropuerto|Estación)/, (m) => m.toLowerCase())} (${Y}) en vídeo` : `Hotels near ${nm} (${Y}) on video`;
      set(T + " · Linkveo", es ? `${rows.length} hoteles a menos de 5 km de ${nm}, ordenados por distancia. Mira la habitación por dentro antes de reservar.` : `${rows.length} hotels within 5 km of ${nm}, sorted by distance. See the room inside before booking.`, null, "https://linkveo.com/cerca/" + npp[1]);
      ssr = `<div class="wrap page"><nav class="bc"><a href="/">Linkveo</a> › <a href="/cerca">${es ? "Aeropuertos y estaciones" : "Airports and stations"}</a> › <span>${E(nm)}</span></nav><h1>${E(T)}</h1><ol>${rows.map((r) => `<li><a href="/hotel/${r.id}">${E(r.name)}</a> · ${r.d < 1000 ? r.d + " m" : (r.d / 1000).toFixed(1) + " km"}${r.nv ? ` · ${r.nv} ${es ? "vídeos" : "videos"}` : ""}</li>`).join("")}</ol></div>`;
      if (rows.length) ld = { "@context": "https://schema.org", "@type": "ItemList", name: T, itemListElement: rows.slice(0, 20).map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.name, url: "https://linkveo.com/hotel/" + r.id })) };
    } else if (/^\/cerca\/?$/.test(P)) {
      const T = es ? "Hoteles cerca de aeropuertos y estaciones" : "Hotels near airports and stations";
      set(T + " · Linkveo", es ? "Para vuelos de madrugada o trenes temprano: hoteles junto a aeropuertos y estaciones, en vídeo." : "For early flights or trains: hotels next to airports and stations, on video.", null, "https://linkveo.com/cerca");
      ssr = `<div class="wrap page"><h1>${E(T)}</h1><ul>${Object.entries(NEAR_POI).map(([k, v]) => `<li><a href="/cerca/${k}">${E(es ? v[0] : v[1])}</a></li>`).join("")}</ul></div>`;
    }
    // /cadena/<slug> y /cadenas
    const chn = P.match(/^\/cadena\/([a-z0-9-]{2,30})\/?$/);
    if (chn && CHAINS[chn[1]]) {
      const rows = await chainRows(env, chn[1]), nm = CHAINS[chn[1]][0];
      const T = es ? `Hoteles ${nm} en vídeo (${Y}): ${rows.length} hoteles por dentro` : `${nm} hotels on video (${Y}): ${rows.length} hotels inside`;
      set(T + " · Linkveo", es ? `Mira por dentro los hoteles ${nm}: vídeos reales grabados por huéspedes, ciudad por ciudad.` : `See ${nm} hotels inside: real videos filmed by guests, city by city.`, null, "https://linkveo.com/cadena/" + chn[1]);
      ssr = `<div class="wrap page"><nav class="bc"><a href="/">Linkveo</a> › <a href="/cadenas">${es ? "Cadenas" : "Chains"}</a> › <span>${E(nm)}</span></nav><h1>${E(T)}</h1><ul>${rows.map((r) => `<li><a href="/hotel/${r.id}">${E(r.name)}</a>${r.city ? " · " + E(r.city) : ""}${r.nv ? ` · ${r.nv} ${es ? "vídeos" : "videos"}` : ""}</li>`).join("")}</ul><p>${Object.entries(CHAINS).filter(([k]) => k !== chn[1]).map(([k, v]) => `<a href="/cadena/${k}">${E(v[0])}</a>`).join(" · ")}</p></div>`;
      if (rows.length) ld = { "@context": "https://schema.org", "@type": "ItemList", name: T, itemListElement: rows.slice(0, 30).map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.name, url: "https://linkveo.com/hotel/" + r.id })) };
      ld = [...(ld ? [ld] : []), { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Linkveo", "https://linkveo.com/"], [es ? "Cadenas" : "Chains", "https://linkveo.com/cadenas"], [nm, "https://linkveo.com/cadena/" + chn[1]]].map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: u })) }];
    } else if (/^\/cadenas\/?$/.test(P)) {
      const T = es ? "Cadenas hoteleras en vídeo" : "Hotel chains on video";
      set(T + " · Linkveo", es ? "NH, Meliá, Barceló, Iberostar, RIU y más: mira sus hoteles por dentro antes de reservar." : "NH, Meliá, Barceló, Iberostar, RIU and more: see their hotels inside before you book.", null, "https://linkveo.com/cadenas");
      ssr = `<div class="wrap page"><h1>${E(T)}</h1><ul>${Object.entries(CHAINS).map(([k, v]) => `<li><a href="/cadena/${k}">${E(v[0])}</a></li>`).join("")}</ul></div>`;
    }
    // U42: /prensa con cifras reales y notas de prensa listas (se rehacen solas con los datos del momento)
    if (/^\/prensa\/?$/.test(P)) {
      const pr = await lvPress(env, es).catch(() => null);
      const T = es ? "Prensa · Linkveo: cifras en vivo y notas de prensa" : "Press · Linkveo: live figures and press releases";
      set(T, es ? "Cifras reales de Linkveo actualizadas solas, notas de prensa listas para usar, logo e imágenes." : "Real Linkveo figures updated automatically, ready-to-use press releases, logo and images.", null, "https://linkveo.com/prensa");
      if (pr) ssr = `<div class="wrap page"><h1>${es ? "Prensa" : "Press"}</h1><ul>${pr.facts.map((f) => `<li>${E(f)}</li>`).join("")}</ul>${pr.notes.map((n) => `<article><h2>${E(n.t)}</h2><p><b>${E(n.d)}</b></p>${n.body.map((x) => `<p>${E(x)}</p>`).join("")}</article>`).join("")}<p>hola@linkveo.com</p></div>`;
    }
    // U43: /numeros, Linkveo en números (solo cifras reales; lo que es 0 se dice tal cual, sin presumir)
    if (/^\/numeros\/?$/.test(P)) {
      const nb = await lvNumbers(env, es).catch(() => null);
      const T = es ? "Linkveo en números: cifras reales, actualizadas solas" : "Linkveo in numbers: real figures, updated automatically";
      set(T, es ? "Cuántos sitios, ciudades, vídeos y creadores tiene Linkveo hoy. Datos sacados de la base de datos en directo." : "How many places, cities, videos and creators Linkveo has today. Figures taken live from the database.", null, "https://linkveo.com/numeros");
      if (nb) ssr = `<div class="wrap page"><h1>${E(T)}</h1><ul>${nb.rows.map((r) => `<li><b>${E(r.v)}</b> ${E(r.l)}</li>`).join("")}</ul><p>${E(nb.note)}</p></div>`;
    }
    // U51: /cuanto-se-gana, el cálculo honesto (sin prometer ingresos)
    if (/^\/cuanto-se-gana\/?$/.test(P)) {
      const g = await lvEarnings(env).catch(() => null);
      const T = es ? "Cuánto se gana con Linkveo, sin humo" : "How much you earn with Linkveo, no hype";
      set(T, es ? "El creador se lleva el 2 % de cada reserva hecha desde su vídeo. De dónde sale el dinero, ejemplos con números y lo que no prometemos." : "Creators get 2% of every booking made from their video. Where the money comes from, worked examples and what we do not promise.", null, "https://linkveo.com/cuanto-se-gana");
      const f = (x) => x.toLocaleString(es ? "es-ES" : "en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + (es ? " €" : "");
      const fe = (x) => es ? f(x) : "€" + f(x);
      const how = es ? ["Un viajero ve tu vídeo en la ficha del sitio.", "Pulsa Reservar y reserva en Booking.com, GetYourGuide u otro socio. Paga lo mismo que si entrara directamente.", "El socio paga a Linkveo una comisión de afiliado a través de su red de afiliación (CJ, en el caso de Booking.com). Esa comisión la fija el socio y cambia según el socio y el país.", "Tú te llevas una cantidad igual al 2 % del importe de la reserva. El resto mantiene Linkveo en marcha."] : ["A traveller watches your video on the place page.", "They tap Book and book on Booking.com, GetYourGuide or another partner, paying the same as if they went direct.", "The partner pays Linkveo an affiliate commission through its affiliate network (CJ, for Booking.com). The partner sets that commission and it varies by partner and country.", "You get an amount equal to 2% of the booking. The rest keeps Linkveo running."];
      const no = es ? ["No hay sueldo ni mínimo garantizado. Muchos vídeos no traen ninguna reserva.", "Una reserva cancelada no deja comisión, así que tampoco cuenta para ti.", "La comisión se confirma después de la estancia o la actividad y se paga una vez al mes a tu PayPal o IBAN.", "Cuenta el importe de la reserva, no las visitas ni los me gusta."] : ["There is no salary and no guaranteed minimum. Many videos bring no bookings at all.", "A cancelled booking earns no commission, so it does not count for you either.", "Commission is confirmed after the stay or activity and paid once a month to your PayPal or IBAN.", "What counts is the booking amount, not views or likes."];
      const data = !g ? "" : !g.bookings ? (es ? "Todavía no hay reservas confirmadas que vengan de vídeos. Cuando las haya, aquí saldrá la reserva media real y lo que deja de media en cada ciudad (solo con 5 reservas o más)." : "There are no confirmed bookings from videos yet. When there are, this page will show the real average booking and what it leaves per city (only with 5 bookings or more).") : g.avg == null ? (es ? `Hay ${g.bookings} ${g.bookings === 1 ? "reserva confirmada" : "reservas confirmadas"} desde vídeos. Con menos de 5 no enseñamos medias.` : `There ${g.bookings === 1 ? "is 1 confirmed booking" : `are ${g.bookings} confirmed bookings`} from videos. With fewer than 5 we do not show averages.`) : (es ? `${g.bookings} reservas confirmadas desde vídeos. Reserva media: ${g.avg} ${g.cur}. Deja de media al creador: ${g.avgEarn} ${g.cur}.` : `${g.bookings} confirmed bookings from videos. Average booking: ${g.avg} ${g.cur}. Average left to the creator: ${g.avgEarn} ${g.cur}.`);
      const hy = g && g.hybrid ? `<p><b>${E(es ? `Además, ahora mismo cada vídeo aprobado suma ${f(g.hybrid.fixed)} fijos, hasta ${g.hybrid.cap} vídeos al mes por creador.` : `On top of that, right now every approved video adds a fixed ${fe(g.hybrid.fixed)}, up to ${g.hybrid.cap} videos a month per creator.`)}</b></p>` : "";
      ssr = `<div class="wrap page"><h1>${E(T)}</h1><p>${E(es ? "Te llevas el 2 % de cada reserva que alguien hace desde tu vídeo. Aquí tienes de dónde sale ese dinero, ejemplos con números y lo que no te vamos a prometer." : "You get 2% of every booking someone makes from your video. Here is where that money comes from, worked examples and what we will not promise.")}</p>${hy}<h2>${E(es ? "De dónde sale el dinero" : "Where the money comes from")}</h2><ol>${how.map((x) => `<li>${E(x)}</li>`).join("")}</ol><h2>${E(es ? "Ejemplos con números" : "Worked examples")}</h2><table><tr><th>${E(es ? "Reserva" : "Booking")}</th><th>${E(es ? "Te llevas" : "You get")}</th></tr>${LV_GAIN_EX.map((e) => `<tr><td>${E(es ? e[0] : e[1])} (${fe(e[2])})</td><td>${fe(e[2] * LV_SHARE)}</td></tr>`).join("")}</table><p>${E(es ? "Son ejemplos para hacer cuentas, no previsiones." : "These are examples to do the maths, not forecasts.")}</p>${data ? `<h2>${E(es ? "Lo que dicen los datos reales" : "What the real data says")}</h2><p>${E(data)}</p>` : ""}<h2>${E(es ? "Lo que no te vamos a prometer" : "What we will not promise")}</h2><ul>${no.map((x) => `<li>${E(x)}</li>`).join("")}</ul></div>`;
    }
    // U55: /transparencia, las cuentas de cada mes
    if (/^\/transparencia\/?$/.test(P)) {
      const tr = await lvTransp(env, es).catch(() => null);
      const T = es ? "Transparencia: las cuentas de Linkveo, mes a mes" : "Transparency: Linkveo's numbers, month by month";
      set(T, es ? "Vídeos publicados, clics a socios, comisiones confirmadas y lo que va a los creadores, cada mes. Datos en directo." : "Videos published, clicks to partners, confirmed commissions and what goes to creators, every month. Live data.", null, "https://linkveo.com/transparencia");
      if (tr) ssr = `<div class="wrap page"><h1>${E(T)}</h1>${tr.months.map((m) => `<h2>${E(m.label)}</h2><table>${m.rows.map((r) => `<tr><td>${E(r.l)}</td><td>${E(r.v)}</td></tr>`).join("")}</table>`).join("")}<p>${E(tr.note)}</p></div>`;
    }
    // U46: /cambios, novedades públicas en lenguaje de usuario
    if (/^\/cambios\/?$/.test(P)) {
      const T = es ? "Novedades de Linkveo" : "What's new in Linkveo";
      set(T, es ? "Las últimas mejoras de Linkveo, explicadas en dos líneas." : "The latest Linkveo improvements, explained in two lines.", null, "https://linkveo.com/cambios");
      ssr = `<div class="wrap page"><h1>${E(T)}</h1>${LV_CHANGES.map((c) => `<h2>${E(c.d)}</h2><ul>${c.items.map((x) => `<li>${E(es ? x[0] : x[1])}</li>`).join("")}</ul>`).join("")}</div>`;
    }
    // /sitios: todas las ciudades
    if (/^\/sitios\/?$/.test(P)) {
      const T = es ? `Ciudades en vídeo: ${SEO_CITIES.length} destinos por dentro` : `Cities on video: ${SEO_CITIES.length} destinations inside`;
      set(T + " · Linkveo", es ? "Elige una ciudad y mira sus hoteles, restaurantes y planes grabados por viajeros." : "Pick a city and watch its hotels, restaurants and things to do filmed by travelers.", null, "https://linkveo.com/sitios");
      ssr = `<div class="wrap page"><h1>${E(T)}</h1><ul>${SEO_CITIES.map((c) => `<li><a href="/sitios/${c[0]}">${E(c[1])}</a></li>`).join("")}</ul></div>`;
    }
    if (vm) {
      const v = await env.DB.prepare("SELECT v.thumb_key, v.r2_key, v.created_at, v.dur, v.views, v.zones, v.verified, v.dist, v.hotel_id, h.name, h.city, u.handle FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id JOIN users u ON u.id = v.user_id WHERE v.id = ? AND v.status = 'live'").bind(vm[1]).first();
      if (!v) notFound = true;
      if (v) {
        const vmeta = await env.DB.prepare("SELECT json FROM extras WHERE k = ?").bind("vm:" + vm[1]).first(); let mt = {}; try { mt = vmeta ? JSON.parse(vmeta.json) : {}; } catch {}
        ssr = `<div class="wrap page"><nav class="bc"><a href="/">Linkveo</a> › <a href="/hotel/${v.hotel_id}">${E(v.name)}</a> › <span>${es ? "Vídeo" : "Video"}</span></nav><h1>${E(es ? `${v.name} por dentro` : `${v.name} inside`)}</h1>
          <p>${E(es ? `Vídeo real de ${Math.round(v.dur || 0)} s grabado en ${v.name}${v.city ? " (" + v.city + ")" : ""} por @${v.handle} el ${String(v.created_at).slice(0, 10)}${v.verified ? `, verificado por GPS${v.dist != null ? ` a ${Math.max(1, Math.round(v.dist))} m del sitio` : " en el sitio"}` : ""}.` : `Real ${Math.round(v.dur || 0)} s video filmed at ${v.name}${v.city ? " (" + v.city + ")" : ""} by @${v.handle} on ${String(v.created_at).slice(0, 10)}${v.verified ? `, GPS-verified${v.dist != null ? ` ${Math.max(1, Math.round(v.dist))} m from the place` : " on site"}` : ""}.`)}</p>
          <p>${E(es ? "Cómo verifica Linkveo: al grabar, el móvil envía su posición GPS y la comparamos con la del sitio. Solo marcamos como verificados los vídeos grabados a menos de 150 m. No guardamos ni enseñamos tu ubicación exacta, solo la distancia." : "How Linkveo verifies: when filming, the phone sends its GPS position and we compare it with the place. Only videos filmed within 150 m are marked as verified. We do not store or show your exact location, only the distance.")}</p>
          ${mt.note ? `<blockquote>${mt.rate ? "★".repeat(mt.rate) + " " : ""}${E(mt.note)}</blockquote>` : ""}${v.zones ? `<p>${es ? "Se ve" : "Shows"}: ${E(v.zones.split(",").join(", "))}</p>` : ""}
          <p><a href="/hotel/${v.hotel_id}">${es ? "Ver todos los vídeos y reservar" : "See all videos and book"}: ${E(v.name)}</a> · <a href="/c/${E(v.handle)}">@${E(v.handle)}</a></p></div>`;
      }
      if (v) ld = { "@context": "https://schema.org", "@type": "VideoObject", ...(v.dur ? { duration: "PT" + Math.max(1, Math.round(v.dur)) + "S" } : {}), interactionStatistic: { "@type": "InteractionCounter", interactionType: { "@type": "WatchAction" }, userInteractionCount: v.views || 0 }, name: `${v.name} por dentro`, description: `Vídeo real grabado en ${v.name}${v.city ? ", " + v.city : ""} por @${v.handle}.`, thumbnailUrl: v.thumb_key ? "https://linkveo.com/media/" + v.thumb_key : "https://linkveo.com/og-videos.png", uploadDate: v.created_at, contentUrl: "https://linkveo.com/media/" + v.r2_key, embedUrl: "https://linkveo.com/e/" + vm[1], ...(v.dur ? { duration: "PT" + Math.round(v.dur) + "S" } : {}) };
      if (v) set(es ? `${v.name} por dentro · vídeo real · Linkveo` : `${v.name} inside · real video · Linkveo`,
        es ? `Mira ${v.name}${v.city ? " (" + v.city + ")" : ""} por dentro, grabado por @${v.handle} en el sitio. Sin fotos retocadas.` : `See ${v.name}${v.city ? " (" + v.city + ")" : ""} inside, filmed on site by @${v.handle}. No retouched photos.`,
        v.thumb_key ? "https://linkveo.com/media/" + v.thumb_key : null, "https://linkveo.com/v/" + vm[1]);
    } else if (hm) {
      const h = await env.DB.prepare("SELECT name, city, lat, lng, cat, ex, stars, web, (SELECT thumb_key FROM lv_videos v WHERE v.hotel_id = lv_hotels.id AND v.status = 'live' AND thumb_key IS NOT NULL ORDER BY views DESC LIMIT 1) t FROM lv_hotels WHERE id = ?").bind(hm[1]).first();
      const SCH = { hotel: "Hotel", museum: "Museum", sight: "TouristAttraction", food: "Restaurant", night: "BarOrPub", beach: "LocalBusiness", spa: "DaySpa", boat: "LocalBusiness", car: "AutoRental" };
      const hx = h ? exOf(h) : {};
      if (h) ld = { "@context": "https://schema.org", "@type": SCH[h.cat || "hotel"] || "Place", ...(h.cat === "hotel" && h.stars ? { starRating: { "@type": "Rating", ratingValue: Math.min(5, Math.round(h.stars)) } } : {}), name: h.name, ...(hx.img ? { image: hx.img } : {}), ...(h.city || hx.a ? { address: { "@type": "PostalAddress", ...(hx.a ? { streetAddress: hx.a } : {}), ...(h.city ? { addressLocality: h.city } : {}) } } : {}), ...(hx.h && h.cat !== "hotel" ? { openingHours: String(hx.h).split(";").map((x) => x.trim()).filter((x) => /^(Mo|Tu|We|Th|Fr|Sa|Su)[-,A-Za-z]*\s+\d{1,2}:\d{2}-\d{1,2}:\d{2}$/.test(x)).slice(0, 7) } : {}), geo: { "@type": "GeoCoordinates", latitude: h.lat, longitude: h.lng }, url: "https://linkveo.com/hotel/" + hm[1], ...(hx.p ? { telephone: hx.p } : {}), ...(h.cat === "hotel" && hx.rm ? { numberOfRooms: hx.rm } : {}),
        // M10: web oficial del sitio (sameAs) y su enlace de mapa (hasMap), solo con datos reales
        ...(h.web && /^https?:\/\/[^\s"<>]+$/.test(h.web) ? { sameAs: h.web } : {}), hasMap: mapsUrl(h),
        ...(h.cat === "hotel" ? { amenityFeature: [["wf", "Free WiFi"], ["pk", "Parking"], ["sp", "Swimming pool"], ["ac", "Air conditioning"], ["bf", "Breakfast"]].filter(([k]) => hx[k] === 1).map(([, n]) => ({ "@type": "LocationFeatureSpecification", name: n, value: true })) } : {}) };
      // Migas para Google: Linkveo > Ciudad > Categoría > Sitio
      if (h) { const cs = slug(h.city), sc = SEO_CITIES.find((x) => x[0] === cs), ck = Object.keys(SEO_CATS).find((k) => SEO_CATS[k] === (h.cat || "hotel"));
        const items = [["Linkveo", "https://linkveo.com/"], ...(sc ? [[sc[1], `https://linkveo.com/sitios/${cs}`], [ck, `https://linkveo.com/sitios/${cs}/${ck}`]] : []), [h.name, "https://linkveo.com/hotel/" + hm[1]]];
        ld = [ld, { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: u })) }]; }
      if (!h && !url.searchParams.get("n")) notFound = true;
      if (h && ld) { const rr = (await env.DB.prepare("SELECT x.json FROM extras x JOIN lv_videos v ON x.k = 'vm:' || v.id WHERE v.hotel_id = ? AND v.status = 'live'").bind(hm[1]).all().catch(() => ({ results: [] }))).results || []; const rs = rr.map((r) => { try { return JSON.parse(r.json).rate; } catch { return 0; } }).filter((x) => x >= 1 && x <= 5);
        if (rs.length >= 3) (Array.isArray(ld) ? ld[0] : ld).aggregateRating = { "@type": "AggregateRating", ratingValue: Math.round(rs.reduce((a, b) => a + b, 0) / rs.length * 10) / 10, ratingCount: rs.length, bestRating: 5, worstRating: 1 }; }
      if (h) {
        const nv = (await env.DB.prepare("SELECT COUNT(*) n FROM lv_videos WHERE hotel_id = ? AND status = 'live'").bind(hm[1]).first()).n;
        // U41: VideoObject de cada vídeo (hasta 5) y FAQPage con preguntas que también salen en el HTML
        const hv = nv ? ((await env.DB.prepare("SELECT v.id, v.thumb_key, v.r2_key, v.created_at, v.dur, v.views, v.verified, u.handle FROM lv_videos v JOIN users u ON u.id = v.user_id WHERE v.hotel_id = ? AND v.status = 'live' ORDER BY v.views DESC LIMIT 5").bind(hm[1]).all().catch(() => ({ results: [] }))).results || []) : [];
        const where = [hx.a, h.city].filter(Boolean).join(", ");
        const hfaq = (es ? [
          [`¿Hay vídeos de ${h.name} por dentro?`, nv ? `Sí. En Linkveo hay ${nv} ${nv === 1 ? "vídeo real grabado" : "vídeos reales grabados"} en ${h.name} por viajeros, verificados por GPS en el sitio y sin retocar.` : `Todavía no. Es una misión abierta: si estás allí, puedes grabarlo con tu móvil y ganar una comisión si alguien reserva desde tu vídeo.`],
          where ? [`¿Dónde está ${h.name}?`, `${h.name} está en ${where}. En la ficha tienes el mapa y la ruta andando con Google Maps, Apple Maps o Waze.`] : null,
          hx.h && h.cat !== "hotel" ? [`¿Qué horario tiene ${h.name}?`, `Horario publicado: ${lvHours(hx.h, true)}. Puede cambiar en festivos; confírmalo antes de ir.`] : null,
          h.cat === "hotel" ? [`¿Cuesta más reservar ${h.name} desde Linkveo?`, `No. Pagas el mismo precio que en Booking.com o el socio de reserva. Linkveo cobra una comisión al socio, no a ti.`] : null
        ] : [
          [`Are there videos of ${h.name} inside?`, nv ? `Yes. Linkveo has ${nv} real ${nv === 1 ? "video" : "videos"} filmed at ${h.name} by travelers, GPS-verified on site and unretouched.` : `Not yet. It is an open mission: if you are there, you can film it on your phone and earn a commission if someone books from your video.`],
          where ? [`Where is ${h.name}?`, `${h.name} is in ${where}. The page has the map and walking directions with Google Maps, Apple Maps or Waze.`] : null,
          hx.h && h.cat !== "hotel" ? [`What are the opening hours of ${h.name}?`, `Published hours: ${lvHours(hx.h, false)}. They may change on holidays; check before you go.`] : null,
          h.cat === "hotel" ? [`Does it cost more to book ${h.name} through Linkveo?`, `No. You pay the same price as on Booking.com or the booking partner. Linkveo earns a commission from the partner, not from you.`] : null
        ]).filter(Boolean);
        if (Array.isArray(ld)) {
          ld.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: hfaq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
          for (const v of hv) ld.push({ "@context": "https://schema.org", "@type": "VideoObject", name: es ? `${h.name} por dentro (@${v.handle})` : `${h.name} inside (@${v.handle})`, description: es ? `Vídeo real grabado en ${h.name}${h.city ? ", " + h.city : ""} por @${v.handle}${v.verified ? ", verificado por GPS" : ""}.` : `Real video filmed at ${h.name}${h.city ? ", " + h.city : ""} by @${v.handle}${v.verified ? ", GPS-verified" : ""}.`, thumbnailUrl: v.thumb_key ? "https://linkveo.com/media/" + v.thumb_key : "https://linkveo.com/og-videos.png", uploadDate: v.created_at, contentUrl: "https://linkveo.com/media/" + v.r2_key, embedUrl: "https://linkveo.com/e/" + v.id, url: "https://linkveo.com/v/" + v.id, ...(v.dur ? { duration: "PT" + Math.max(1, Math.round(v.dur)) + "S" } : {}), interactionStatistic: { "@type": "InteractionCounter", interactionType: { "@type": "WatchAction" }, userInteractionCount: v.views || 0 } });
        }
        const near = [...new Map(((await env.DB.prepare("SELECT id, name, cat FROM lv_hotels WHERE id != ? AND cat != 'closed' AND lat BETWEEN ? AND ? AND lng BETWEEN ? AND ? ORDER BY (lat - ?) * (lat - ?) + (lng - ?) * (lng - ?) LIMIT 20").bind(hm[1], h.lat - 0.01, h.lat + 0.01, h.lng - 0.01, h.lng + 0.01, h.lat, h.lat, h.lng, h.lng).all()).results || []).map((r) => [r.name.toLowerCase(), r])).values()].slice(0, 12);
        const cs = slug(h.city), sc = SEO_CITIES.find((x) => x[0] === cs), ck = Object.keys(SEO_CATS).find((x) => SEO_CATS[x] === (h.cat || "hotel"));
        const seenL = nv ? lvSeenLine(lvSeen(((await env.DB.prepare("SELECT zones FROM lv_videos WHERE hotel_id = ? AND status = 'live'").bind(hm[1]).all().catch(() => ({ results: [] }))).results || []).map((r) => r.zones)), es) : "";
        const facts = [hx.a ? (es ? "Dirección: " : "Address: ") + hx.a : "", hx.h ? (es ? "Horario: " : "Hours: ") + lvHours(hx.h, es) : "", hx.rm ? (es ? `${hx.rm} habitaciones` : `${hx.rm} rooms`) : "", hx.wf ? "Wifi" : "", hx.pk ? "Parking" : "", hx.sp ? (es ? "Piscina" : "Pool") : ""].filter(Boolean);
        ssr = `<div class="wrap page"><nav class="bc"><a href="/">Linkveo</a>${sc ? ` › <a href="/sitios/${cs}">${E(sc[1])}</a> › <a href="/sitios/${cs}/${ck}">${E(ck.charAt(0).toUpperCase() + ck.slice(1).replace(/-/g, " "))}</a>` : ""} › <span>${E(h.name)}</span></nav>
          <h1>${E(h.name)}</h1><p class="lead">${E(es ? `${h.name}${h.city ? " (" + h.city + ")" : ""} por dentro: ${nv ? nv + " vídeos reales grabados en el sitio por viajeros verificados por GPS" : "aún sin vídeo. Grábalo tú y gana comisión con cada reserva"}.` : `${h.name}${h.city ? " (" + h.city + ")" : ""} inside: ${nv ? nv + " real videos filmed on site by GPS-verified travelers" : "no video yet. Film it and earn on every booking"}.`)}</p>
          ${seenL ? `<p>🎥 ${E(seenL)}</p>` : ""}${hx.d ? `<p>${E(hx.d)}</p>` : ""}${facts.length ? `<ul>${facts.map((f) => `<li>${E(f)}</li>`).join("")}</ul>` : ""}
          ${hfaq.length ? `<h2>${es ? "Preguntas frecuentes" : "FAQ"}</h2>${hfaq.map(([q, a]) => `<h3>${E(q)}</h3><p>${E(a)}</p>`).join("")}` : ""}
          ${near.length ? `<h2>${es ? "Cerca de aquí" : "Nearby"}</h2><ul>${near.map((n) => `<li><a href="/hotel/${n.id}">${E(n.name)}</a></li>`).join("")}</ul>` : ""}</div>`;
      }
      // M10: la ciudad no se repite si ya está en el nombre, y sin vídeo publicado no se prometen vídeos (antes "Vídeos de X grabados allí…" en sitios sin ninguno)
      const nrm = (x) => String(x || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""), cty = h && h.city && !nrm(h.name).includes(nrm(h.city)) ? ", " + h.city : "", hasV = !!(h && h.t);
      if (h) set(hasV ? (es ? `${h.name}${cty}: vídeos reales por dentro · Linkveo` : `${h.name}${cty}: real videos inside · Linkveo`) : (es ? `${h.name}${cty}: fotos, mapa y cómo llegar · Linkveo` : `${h.name}${cty}: photos, map and directions · Linkveo`),
        hasV ? (es ? `Vídeos de ${h.name} grabados allí mismo por viajeros. Míralo por dentro antes de ir o reservar.` : `Videos of ${h.name} filmed right there by travelers. See it inside before you go or book.`)
          : (es ? `${h.name}${h.city ? " en " + h.city : ""}: dirección, mapa, fotos de la zona y qué hay cerca. Aún sin vídeo: si estás allí, grábalo con el móvil y cobra por cada reserva.` : `${h.name}${h.city ? " in " + h.city : ""}: address, map, photos of the area and what is nearby. No video yet: if you are there, film it with your phone and earn on every booking.`),
        h.t ? "https://linkveo.com/media/" + h.t : (hx.img || null), "https://linkveo.com/hotel/" + hm[1]);
    } else if (cm) {
      const u = await env.DB.prepare("SELECT id, handle, name FROM users WHERE handle = ?").bind(cm[1].toLowerCase()).first();
      if (!u) notFound = true;
      if (u) {
        const uv = (await env.DB.prepare("SELECT v.id, h.name, h.city FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.user_id = ? AND v.status = 'live' ORDER BY v.created_at DESC LIMIT 60").bind(u.id).all()).results || [];
        ssr = `<div class="wrap page"><h1>${E(u.name || u.handle)} (@${E(u.handle)})</h1><p>${E(es ? `${uv.length} vídeos reales grabados en el sitio y verificados por GPS.` : `${uv.length} real videos filmed on site and GPS-verified.`)}</p><ul>${uv.map((x) => `<li><a href="/v/${x.id}">${E(x.name)}${x.city ? " · " + E(x.city) : ""}</a></li>`).join("")}</ul></div>`;
        const so = await env.DB.prepare("SELECT json FROM extras WHERE k = ?").bind("so:" + u.id).first(); let sc = {}; try { sc = so ? JSON.parse(so.json) : {}; } catch {}
        const same = [sc.ig && "https://instagram.com/" + sc.ig, sc.tt && "https://www.tiktok.com/@" + sc.tt, sc.yt && "https://www.youtube.com/@" + sc.yt, sc.web].filter(Boolean);
        ld = { "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: { "@type": "Person", name: u.name || u.handle, alternateName: "@" + u.handle, url: "https://linkveo.com/c/" + u.handle, ...(sc.bio ? { description: sc.bio } : {}), ...(same.length ? { sameAs: same } : {}) } };
      }
      if (u) set(es ? `${u.name || u.handle} (@${u.handle}) · creador en Linkveo` : `${u.name || u.handle} (@${u.handle}) · Linkveo creator`,
        es ? `Hoteles grabados por @${u.handle}: vídeos reales y verificados en el sitio.` : `Hotels filmed by @${u.handle}: real videos verified on site.`, null, "https://linkveo.com/c/" + u.handle);
    } else if (/^\/embajadores\/?$/.test(P)) {
      set(es ? "Embajadores de Linkveo: lleva tu ciudad al mapa en vídeo" : "Linkveo ambassadors: put your city on the map on video",
        es ? "Invita a creadores y sitios de tu ciudad con tu enlace. Ranking real por ciudad de los embajadores cuyos invitados ya graban. Gratis." : "Invite creators and places in your city with your link. Real city ranking of ambassadors whose invites are already filming. Free.", null, (enPx ? "https://linkveo.com/en" : "https://linkveo.com") + "/embajadores");
    } else if (/^\/sitios\/[a-z0-9-]{2,40}\/?$/.test(P) && SEO_CITIES.some((x) => x[0] === P.split("/")[2])) {
      // U21: guía de ciudad pintada en el servidor (titular, cifras, barrios, top 10, qué ver y preguntas con datos reales)
      const c = SEO_CITIES.find((x) => x[0] === P.split("/")[2]), g = await lvGuide(env, c), Y = new Date().getFullYear(), N = (n) => Number(n || 0).toLocaleString(es ? "es-ES" : "en-GB");
      const H = es ? `Guía de ${c[1]}: dónde dormir, qué ver y hoteles por dentro` : `${c[1]} guide: where to stay, what to see and hotels inside`;
      const L = es ? `${N(g.stats.places)} sitios de ${c[1]} en el mapa: ${N(g.stats.hotels)} hoteles, ${N(g.stats.culture)} museos y monumentos y ${N(g.stats.food)} restaurantes. Los barrios con más hoteles, los 10 hoteles más buscados y qué ver. Donde ya hay vídeo, lo ves por dentro; donde no, puedes grabarlo tú.` : `${N(g.stats.places)} places in ${c[1]} on the map: ${N(g.stats.hotels)} hotels, ${N(g.stats.culture)} museums and sights and ${N(g.stats.food)} restaurants. The neighbourhoods with the most hotels, the 10 most searched hotels and what to see. Where there is a video you see it inside; where there is not, you can film it.`;
      set(es ? `Guía de ${c[1]} (${Y}): dónde dormir, qué ver y hoteles en vídeo · Linkveo` : `${c[1]} guide (${Y}): where to stay, what to see and hotels on video · Linkveo`, L.slice(0, 158), g.top.find((h) => h.img) ? g.top.find((h) => h.img).img : null, (enPx ? "https://linkveo.com/en" : "https://linkveo.com") + "/sitios/" + c[0]);
      const bTop = g.barrios.filter((b) => b.n > 0), hTop = g.top[0];
      const faq = (es ? [
        bTop.length ? [`¿Dónde dormir en ${c[1]}?`, `Por número de hoteles, los barrios con más oferta son ${bTop.slice(0, 3).map((b) => `${b.name} (${N(b.n)})`).join(", ")}. Cada barrio tiene su página con los hoteles a menos de 900 m de su centro.`] : null,
        hTop ? [`¿Cuál es el hotel más buscado de ${c[1]} en Linkveo?`, `${hTop.name}${hTop.nv ? `, con ${hTop.nv} ${hTop.nv === 1 ? "vídeo" : "vídeos"} grabados allí` : ""}. La lista de los 10 más buscados se ordena por vídeos publicados, búsquedas y estrellas.`] : null,
        [`¿Cuántos sitios de ${c[1]} hay en Linkveo?`, `${N(g.stats.places)}: ${N(g.stats.hotels)} hoteles, ${N(g.stats.culture)} museos y monumentos y ${N(g.stats.food)} restaurantes, con datos de OpenStreetMap y vídeos grabados por viajeros.`],
        [`¿Puedo grabar sitios de ${c[1]} y ganar dinero?`, `Sí. Los sitios sin vídeo son misiones: lo grabas allí con el móvil (el GPS lo confirma) y te llevas el 2 % de cada reserva hecha desde tu vídeo. Muchos vídeos no generan ninguna reserva.`],
      ] : [
        bTop.length ? [`Where to stay in ${c[1]}?`, `By number of hotels, the neighbourhoods with the most choice are ${bTop.slice(0, 3).map((b) => `${b.name} (${N(b.n)})`).join(", ")}. Each one has its own page with the hotels within 900 m of its centre.`] : null,
        hTop ? [`What is the most searched hotel in ${c[1]} on Linkveo?`, `${hTop.name}${hTop.nv ? `, with ${hTop.nv} ${hTop.nv === 1 ? "video" : "videos"} filmed there` : ""}. The top 10 is ranked by published videos, searches and stars.`] : null,
        [`How many places in ${c[1]} are on Linkveo?`, `${N(g.stats.places)}: ${N(g.stats.hotels)} hotels, ${N(g.stats.culture)} museums and sights and ${N(g.stats.food)} restaurants, from OpenStreetMap data and videos filmed by travellers.`],
        [`Can I film places in ${c[1]} and earn money?`, `Yes. Places with no video are missions: film it there on your phone (GPS confirms it) and earn 2% of every booking made from your video. Many videos bring no bookings at all.`],
      ]).filter(Boolean);
      ssr = `<div class="wrap page" data-ssr="city:${c[0]}"><nav class="bc"><a href="/">Linkveo</a> › <a href="/sitios">${es ? "Ciudades" : "Cities"}</a> › <span>${E(c[1])}</span></nav><div class="phead"><div><h1>${E(H)}</h1><p class="lead" style="margin-top:8px">${E(L)}</p></div></div>
        ${bTop.length ? `<h2>${es ? `Dónde dormir en ${E(c[1])}` : `Where to stay in ${E(c[1])}`}</h2><ul>${bTop.map((b) => `<li><a href="/sitios/${c[0]}/barrio/${b.slug}">${E(b.name)}</a>: ${N(b.n)} ${es ? "hoteles" : "hotels"}</li>`).join("")}</ul>` : ""}
        ${g.top.length ? `<h2>${es ? `Los 10 hoteles más buscados de ${E(c[1])}` : `The 10 most searched hotels in ${E(c[1])}`}</h2><ol>${g.top.map((h) => `<li><a href="/hotel/${h.id}">${E(h.name)}</a>${h.stars ? " " + "★".repeat(Math.min(5, Math.round(h.stars))) : ""}${h.nv ? ` · ${h.nv} ${es ? "vídeos" : "videos"}` : ""}</li>`).join("")}</ol>` : ""}
        ${g.sights.length ? `<h2>${es ? `Qué ver en ${E(c[1])}` : `What to see in ${E(c[1])}`}</h2><ul>${g.sights.map((h) => `<li><a href="/hotel/${h.id}">${E(h.name)}</a></li>`).join("")}</ul>` : ""}
        <h2>${es ? "Preguntas frecuentes" : "FAQ"}</h2>${faq.map(([q, a]) => `<h3>${E(q)}</h3><p>${E(a)}</p>`).join("")}</div>`;
      ld = [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Linkveo", "https://linkveo.com/"], [es ? "Ciudades" : "Cities", "https://linkveo.com/sitios"], [c[1], "https://linkveo.com/sitios/" + c[0]]].map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: u })) },
        ...(g.top.length ? [{ "@context": "https://schema.org", "@type": "ItemList", name: es ? `Hoteles más buscados de ${c[1]}` : `Most searched hotels in ${c[1]}`, itemListElement: g.top.map((h, i) => ({ "@type": "ListItem", position: i + 1, name: h.name, url: "https://linkveo.com/hotel/" + h.id })) }] : [])];
    } else if (/^\/negocios\/?$/.test(P)) {
      // U26: /negocios con titular y entradilla en el servidor (la app no los repinta) y cifra real de sitios en el mapa
      const nP = await env.DB.prepare("SELECT COUNT(*) n FROM lv_hotels WHERE cat != 'closed'").first().catch(() => ({ n: 0 }));
      const BH = es ? "Que te vean por dentro antes de elegirte." : "Let them see you inside before they choose you.";
      const BP = es ? "Tu hotel, restaurante o museo ya está en el mapa de Linkveo. Los viajeros graban vídeos reales de sitios como el tuyo y otros los ven antes de reservar. Reclama tu ficha gratis: corrige tus datos, responde a cada vídeo y llévate el widget y el cartel QR." : "Your hotel, restaurant or museum is already on the Linkveo map. Travellers film real videos of places like yours and others watch them before booking. Claim your page for free: fix your details, reply to every video and get the widget and the QR poster.";
      set(es ? "Linkveo para negocios: vídeos reales de tu hotel o restaurante, ficha gratis" : "Linkveo for businesses: real videos of your hotel or restaurant, free page", BP.slice(0, 158), null, (enPx ? "https://linkveo.com/en" : "https://linkveo.com") + "/negocios");
      ssr = `<section class="hero" data-ssr="biz" data-np="${(nP && nP.n) || 0}"><div class="wrap hgrid" style="align-items:start"><div class="hl"><div class="eyebrow">${es ? "Para negocios" : "For businesses"}</div><h1>${E(BH)}</h1><p class="lead">${E(BP)}</p></div></div></section>`;
    } else if (/^\/negocios\/(hoteles|restaurantes|museos|excursiones)\/?$/.test(P)) {
      const k = P.split("/")[2], sc = await lvSector(env, k, es), base = (enPx ? "https://linkveo.com/en" : "https://linkveo.com");
      set(sc.title, sc.desc, null, base + "/negocios/" + k);
      ssr = sc.html;
      ld = [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: sc.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Linkveo", base + "/"], [es ? "Negocios" : "Businesses", base + "/negocios"], [sc.name, base + "/negocios/" + k]].map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: u })) }];
    } else if (/^\/widget\/?$/.test(P)) {
      set(es ? "Widget gratis para blogs de viajes: vídeos reales de hoteles y sitios · Linkveo" : "Free widget for travel blogs: real videos of hotels and places · Linkveo",
        es ? "Pega en tu artículo una tarjeta con el vídeo real de un hotel, museo o restaurante, un botón o la lista de una ciudad. Gratis, ligero y sin cookies de terceros." : "Add to your post a card with the real video of a hotel, museum or restaurant, a button or a city list. Free, light and with no third-party cookies.", null, (enPx ? "https://linkveo.com/en" : "https://linkveo.com") + "/widget");
    } else if (/^\/lista\/?$/.test(P)) {
      // U23: lista compartida: título y descripción reales para WhatsApp y foto del primer sitio que la tenga
      const ids = (url.searchParams.get("ids") || "").split(",").filter((x) => /^[nwr]\d{1,14}$/.test(x)).slice(0, 12), T = (url.searchParams.get("t") || "").slice(0, 60) || (es ? "Mi lista de sitios" : "My list of places");
      const rows = ids.length ? ((await env.DB.prepare(`SELECT id, name, city, json_extract(ex, '$.img') img FROM lv_hotels WHERE id IN (${ids.map(() => "?").join(",")})`).bind(...ids).all()).results || []) : [];
      const by = new Map(rows.map((r) => [r.id, r])), ord = ids.map((i) => by.get(i)).filter(Boolean), cs = [...new Set(ord.map((r) => r.city).filter(Boolean))];
      const im = ord.find((r) => r.img);
      set(`${T} · Linkveo`, (es ? `${ord.length} sitios${cs.length ? " en " + cs.slice(0, 2).join(" y ") : ""}: ` : `${ord.length} places${cs.length ? " in " + cs.slice(0, 2).join(" and ") : ""}: `) + ord.slice(0, 4).map((r) => r.name).join(", ") + (ord.length > 4 ? "…" : "") + (es ? ". Míralos por dentro en vídeo." : ". See them inside on video."), im ? wthumb(im.img, 500) : null, "https://linkveo.com" + P + url.search);
      const cov = im ? String(wthumb(im.img, 500)).replace(/^https:\/\/(upload|thumb)\.wikimedia\.org(\/wikipedia\/.+)$/, (m, h, p2) => "/wm/" + h[0] + p2) : "";
      ssr = `<div class="wrap page" data-ssr="list">${cov.startsWith("/wm/") ? `<div style="position:relative;border-radius:22px;overflow:hidden;aspect-ratio:21/9;max-height:300px;background:#111;margin:0 0 18px"><img src="${E(cov)}" alt="" fetchpriority="high" style="width:100%;height:100%;object-fit:cover;opacity:.85"><div style="position:absolute;inset:auto 0 0 0;padding:18px 20px;background:linear-gradient(transparent,rgba(0,0,0,.75));color:#fff"><div style="font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;opacity:.9">📋 ${es ? "Lista compartida" : "Shared list"}</div><h1 style="color:#fff;margin:4px 0 0">${E(T)}</h1></div></div>` : `<div class="eyebrow">📋 ${es ? "Lista compartida" : "Shared list"}</div><h1>${E(T)}</h1>`}<ol>${ord.map((r) => `<li><a href="/hotel/${r.id}">${E(r.name)}</a>${r.city ? " · " + E(r.city) : ""}</li>`).join("")}</ol></div>`;
    } else if (/^\/creadores\/empezar\/?$/.test(P)) {
      set(es ? "Cómo grabar tu primer vídeo en Linkveo: guía en 5 pasos" : "How to film your first Linkveo video: a 5-step guide",
        es ? "Elige una misión, llega y activa el GPS, graba 4 planos en 60 segundos, evita los errores típicos y comparte tu vídeo. Guía gratis con lista para imprimir." : "Pick a mission, arrive and turn on GPS, film 4 shots in 60 seconds, avoid the usual mistakes and share your video. Free guide with a printable checklist.", null, (enPx ? "https://linkveo.com/en" : "https://linkveo.com") + "/creadores/empezar");
    } else if (/^\/universidades(\/kit)?\/?$/.test(P)) {
      const kit = /kit/.test(P);
      set(kit ? (es ? "Kit de práctica Linkveo para universidades y escuelas de turismo (PDF)" : "Linkveo class project kit for universities and tourism schools (PDF)") : (es ? "Linkveo para universidades y escuelas de turismo: una práctica real en tu ciudad" : "Linkveo for universities and tourism schools: a real project in your city"),
        es ? "Práctica de clase gratis para turismo, hostelería, audiovisual y marketing: los alumnos graban con el móvil los sitios de su ciudad, verificados por GPS, con ranking del grupo. Guía del profesor y kit imprimible." : "Free class project for tourism, hospitality, film and marketing: students film the places of their city on their phone, GPS-verified, with a group ranking. Teacher guide and printable kit.", null, (enPx ? "https://linkveo.com/en" : "https://linkveo.com") + (kit ? "/universidades/kit" : "/universidades"));
    } else if (LV_STATIC_META[P.replace(/\/$/, "") || "/"] && (P !== "/" || !es)) {
      // U99: título y descripción propios (antes salía el genérico de la portada, y en /en/ en español)
      const m = LV_STATIC_META[P.replace(/\/$/, "") || "/"][es ? 0 : 1];
      set(m[0], m[1], null, "https://linkveo.com" + (P === "/" ? "/" : P.replace(/\/$/, "")));
    } else if (P !== "/") {
      html = html.replace(/(<link rel="canonical" href=")[^"]*"/, `$1https://linkveo.com${P.replace(/\/$/, "")}"`);
    }
  } catch (e) { failed = true; } // U99: antes se servía la portada genérica (canonical a /) con 200 y se guardaba 10 min en caché
  // U90: titular (h1) y entradilla pintados en el servidor en las páginas de la app que aún salían solo con JS; la app los sustituye al pintar
  if (!ssr && /^\/(mapa|embajadores|creadores\/empezar|widget|universidades(\/kit)?|creadores|estado|viajeros|como-ganamos|privacidad)\/?$/.test(P)) {
    const tm = html.match(/<title>([^<]*)<\/title>/), dm = html.match(/<meta name="description" content="([^"]*)"/);
    const h1 = /^\/mapa/.test(P) ? (es ? "Mapa de misiones de Linkveo" : "Linkveo mission map") : tm ? tm[1].replace(/\s*·\s*Linkveo\s*$/, "") : "";
    // M1: /mapa sin parámetros sale ya con la sección del mapa visible y la fachada (titular, entradilla y botón) pintada en el servidor;
    // la app la reutiliza en vez de pintar otra (antes el botón era el LCP a los 4 s en móvil)
    if (/^\/mapa\/?$/.test(P) && !url.search) {
      html = html.replace('<section id="mapView" class="hidden"', '<section id="mapView"').replace('<main id="view"></main>', '<main id="view" class="hidden"></main>')
        .replace('<div id="map"></div>', `<div id="map"><div id="mapFacade" data-ssr="map"><div style="text-align:center;padding:0 22px;max-width:520px"><h1 style="font-size:24px;line-height:1.2;margin:0 0 8px">${h1}</h1>${dm && dm[1] ? `<p class="lead" style="font-size:15px;margin:0 0 16px">${dm[1]}</p>` : ""}<button type="button" class="btn acc">🗺️ ${es ? "Toca para abrir el mapa" : "Tap to open the map"}</button></div></div></div>`);
    } else if (h1) ssr = `<div class="wrap page" data-ssr="h1"><h1>${h1}</h1>${dm && dm[1] ? `<p class="lead">${dm[1]}</p>` : ""}</div>`;
  }
  // portada pintada ya en el HTML (v16.33): el titular sale sin esperar a la app, mejor LCP en móviles lentos
  // U19: test A/B del titular. Variante estable por navegador (cookie lv_ab, legible por la app para que pinte lo mismo y lo mida)
  let abSet = null;
  if (P === "/" && !ssr) {
    const ck = (req.headers.get("cookie") || "").match(/(?:^|;\s*)lv_ab=([abc])/), bot = /bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(req.headers.get("user-agent") || "");
    const v = ck ? ck[1] : bot ? "a" : (abSet =["a", "b", "c"][crypto.getRandomValues(new Uint8Array(1))[0] % 3]);
    const H = LV_HERO[v][es ? "es" : "en"];
    ssr = `<section class="hero"><div class="wrap hgrid"><div><div class="eyebrow">${H[0]}</div><h1>${H[1]}</h1><p class="lead">${H[2]}</p><div class="hcta"><a class="btn" href="/mapa?near=1">📍 ${es ? "Ver misiones cerca de mí" : "See missions near me"}</a><a class="btn ghost" href="/gana">${es ? "Cómo funciona" : "How it works"}</a></div></div></div></section>`;
  }
  if (ssr && !es) ssr = cityEn(ssr);
  if (!es) html = html.replace('href="/manifest.webmanifest"', 'href="/manifest.webmanifest?lang=en"');
  if (ssr) html = html.replace('<main id="view"></main>', `<main id="view">${ssr}</main>`);
  if (ld) html = html.replace("</head>", `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script></head>`);
  // en el mapa y al grabar, la librería del mapa empieza a bajar desde el primer byte
  if (/^\/(mapa|grabar\/)/.test(P)) html = html.replace("</head>", '<link rel="preconnect" href="https://tiles.openfreemap.org" crossorigin>' + (/^\/mapa\/?$/.test(P) && !url.search ? "" : '<link rel="preload" href="/lib/maplibre-gl-4.7.1.js" as="script">') + '<link rel="preload" href="/lib/maplibre-gl-4.7.1.css" as="style"></head>');
  // versiones de idioma: /x (español) y /en/x (inglés) enlazadas con hreflang en las páginas públicas
  if (/^\/($|sitios|cadena|cerca|hotel\/|v\/|c\/|viajeros|negocios|como-ganamos|creadores|embajadores|universidades|widget|prensa|numeros|cambios|estado|cuanto-se-gana|transparencia|gana\/[a-z0-9-]+|pais(\/|$)|ayuda|mapa\/?$)/.test(P)) {
    const base = "https://linkveo.com" + (P === "/" ? "/" : P.replace(/\/$/, "")); // M10: en la portada, con barra final igual que el canonical
    const enU = "https://linkveo.com/en" + (P === "/" ? "/" : P.replace(/\/$/, ""));
    html = html.replace("</head>", `<link rel="alternate" hreflang="es" href="${base || "https://linkveo.com/"}"><link rel="alternate" hreflang="en" href="${enU}"><link rel="alternate" hreflang="x-default" href="${base || "https://linkveo.com/"}"></head>`);
    const ik = P === "/" ? "home" : (/^\/sitios\/[a-z0-9-]{2,40}\/?$/.test(P) && SEO_CITIES.some((c) => c[0] === P.split("/")[2]) ? "city" : null);
    if (ik) { const iu = intlUrls(ik, P.split("/")[2]); html = html.replace("</head>", `<link rel="alternate" hreflang="de" href="https://linkveo.com${iu[2]}"><link rel="alternate" hreflang="fr" href="https://linkveo.com${iu[3]}"><link rel="alternate" hreflang="pt" href="https://linkveo.com${iu[4]}"><link rel="alternate" hreflang="it" href="https://linkveo.com${iu[5]}"></head>`); }
    if (enPx) html = html.replace(/(<link rel="canonical" href=")[^"]*"/, `$1${enU}"`).replace(/(<meta property="og:url" content=")[^"]*"/, `$1${enU}"`).replace(/<html lang="[a-z]+"/, '<html lang="en"');
  }
  if (/^\/gana\/?$/.test(P)) html = html.replace("</head>", intlAltTags("earn") + "</head>");
  // páginas personales o de parámetros: no indexar
  if (/^\/(lista|comparar|panel|moderar|guardados|siguiendo|grabar\/|mi-negocio\/)/.test(P)) html = html.replace("</head>", '<meta name="robots" content="noindex,follow"></head>');
  // M9: ciudad que no existe en /sitios/<ciudad>: 404 de verdad y sin canonical (antes 200 con el título de la portada, un "soft 404")
  { const scx = P.match(/^\/sitios\/([a-z0-9-]+)/); if (scx && !failed && !SEO_CITIES.some((x) => x[0] === scx[1])) { notFound = true; html = html.replace(/<link rel="canonical"[^>]*>/, "").replace("</head>", '<meta name="robots" content="noindex"></head>'); } }
  // home: WebSite con buscador + Organization
  if (P === "/") html = html.replace("</head>", `<script type="application/ld+json">${JSON.stringify([{ "@context": "https://schema.org", "@type": "WebSite", name: "Linkveo", url: "https://linkveo.com/", potentialAction: { "@type": "SearchAction", target: "https://linkveo.com/mapa?q={search_term_string}", "query-input": "required name=search_term_string" } }, { "@context": "https://schema.org", "@type": "Organization", name: "Linkveo", legalName: "Equinox Investment Group LLC", url: "https://linkveo.com/", logo: "https://linkveo.com/icon-512.png", email: "hola@linkveo.com", address: { "@type": "PostalAddress", addressRegion: "WY", addressCountry: "US" } }])}</script></head>`);
  // M10: en las URLs /en/, los enlaces internos del contenido del servidor apuntan a su versión en inglés (antes mezclaban las dos versiones para Google)
  if (enPx) html = html.replace(/(<main id="view"[^>]*>)([\s\S]*?)(<\/main>)/, (m, a, b, c) => a + b.replace(/href="\/(?!en\/|en"|api\/|goh?\/|wm\/|media\/|lib\/|lz\/|w\/|privacidad|cookies|condiciones|terms)([^"]*)"/g, 'href="/en/$1"') + c);
  // M8: red de seguridad para todas las páginas (también las fijas): título de 70 caracteres como mucho y descripción de 160, cortados por palabra
  html = lvMeta(html);
  const res = page(req, html);
  if (abSet) { try { res.headers.append("set-cookie", `lv_ab=${abSet}; Path=/; Max-Age=7776000; Secure; SameSite=Lax`); } catch {} }
  // ficha o vídeo que no existe: 404 de verdad para Google (la app enseña su propia página)
  if (notFound) return new Response(res.body, { status: 404, headers: res.headers });
  // U99: si la ficha no se pudo construir (base de datos ocupada), 503 para que Google vuelva a pasar en vez de indexar la portada genérica
  if (failed && /^\/(hotel\/|v\/|c\/|sitios\/|cadena|cerca|gana)/.test(P)) { const h = new Headers(res.headers); h.set("retry-after", "120"); h.set("cache-control", "no-store"); return new Response(res.body, { status: 503, headers: h }); }
  return res;
}

// Sitemap de vídeos (Google Vídeos)
// U30: casos de uso por sector para negocios (/negocios/hoteles, restaurantes, museos, excursiones). Textos honestos: sin prometer reservas ni ingresos.
const LV_SECTORS = {
  hoteles: { cats: ["hotel"], e: "🏨", es: ["Hoteles", "Linkveo para hoteles: que vean la habitación real antes de reservar", "La duda que frena una reserva suele ser la misma: ¿la habitación es como en las fotos? En Linkveo los viajeros graban tu hotel por dentro, en el sitio y verificados por GPS, y quien está decidiendo lo ve antes de pulsar Reservar.", [["Habitación y baño de verdad", "Vídeos verticales de hasta 60 s grabados allí mismo: puerta, habitación, baño y vistas. Sin retoques de estudio."], ["Respondes a cada vídeo", "Con la ficha reclamada contestas a cada vídeo y corriges tus datos (dirección, horario, servicios)."], ["Tu vídeo en tu web", "El widget pone el vídeo real en tu web o en tu ficha de Google. Gratis."], ["Pide el vídeo que te falta", "Publicas una petición desde tu panel y los creadores de tu ciudad la ven en sus misiones."]], [["¿Me quita reservas directas?", "El botón de reservar lleva a Booking.com. Si lo prefieres, añadimos tu web oficial en la ficha."], ["¿Quién graba?", "Viajeros con la app de Linkveo, a menos de 150 m de tu hotel según el GPS. No se pueden subir vídeos de la galería."], ["¿Y si un vídeo enseña huéspedes o zonas privadas?", "Pide su retirada desde la ficha reclamada: lo revisamos en 24 horas."]]],
    en: ["Hotels", "Linkveo for hotels: let guests see the real room before booking", "The doubt that stops a booking is usually the same: is the room like the photos? On Linkveo travellers film your hotel inside, on site and GPS-verified, and whoever is deciding watches it before pressing Book.", [["The real room and bathroom", "Vertical videos of up to 60 s filmed right there: door, room, bathroom and views. No studio retouching."], ["Reply to every video", "With your page claimed you reply to each video and fix your details (address, hours, amenities)."], ["Your video on your website", "The widget puts the real video on your website or your Google listing. Free."], ["Ask for the video you are missing", "Post a request from your dashboard and creators in your city see it in their missions."]], [["Does it take direct bookings away?", "The book button goes to Booking.com. If you prefer, we add your official website to the page."], ["Who films?", "Travellers using the Linkveo app, within 150 m of your hotel according to GPS. Gallery videos cannot be uploaded."], ["What if a video shows guests or private areas?", "Ask for it to be removed from your claimed page: we review it within 24 hours."]]] },
  restaurantes: { cats: ["food"], e: "🍽️", es: ["Restaurantes", "Linkveo para restaurantes: el ambiente y los platos, en vídeo real", "Antes de elegir dónde cenar, la gente quiere ver el local: la sala, la terraza, cómo llegan los platos. Linkveo enseña vídeos reales grabados en tu restaurante por viajeros verificados por GPS.", [["La sala y la terraza como son", "Vídeos de hasta 60 s grabados allí: entrada, sala, terraza y algún plato."], ["Horario y datos siempre bien", "Reclama tu ficha gratis y corrige horario, teléfono y dirección."], ["Cartel QR en la mesa", "Imprime el cartel A4 con QR: tus clientes graban y otros te descubren."], ["Respondes a cada vídeo", "Agradece, aclara o invita a volver desde tu ficha reclamada."]], [["¿Hay reservas de mesa?", "Todavía no tenemos socio de reservas de mesa: la ficha enseña tu web, tu teléfono y cómo llegar."], ["¿Pueden grabar a mis clientes?", "No. Las normas prohíben grabar personas reconocibles sin permiso. Si pasa, retiramos el vídeo en 24 horas."], ["¿Cuánto cuesta?", "Nada. Reclamar la ficha, el cartel y el widget son gratis."]]],
    en: ["Restaurants", "Linkveo for restaurants: the atmosphere and the dishes, on real video", "Before choosing where to eat, people want to see the place: the dining room, the terrace, how the dishes arrive. Linkveo shows real videos filmed in your restaurant by GPS-verified travellers.", [["The dining room and terrace as they are", "Videos of up to 60 s filmed there: entrance, dining room, terrace and a dish or two."], ["Hours and details always right", "Claim your page for free and fix your hours, phone and address."], ["QR poster on the table", "Print the A4 poster with QR: your guests film and others discover you."], ["Reply to every video", "Thank, clarify or invite people back from your claimed page."]], [["Can people book a table?", "We do not have a table-booking partner yet: the page shows your website, phone and directions."], ["Can they film my customers?", "No. The rules forbid filming recognisable people without permission. If it happens, we remove the video within 24 hours."], ["How much does it cost?", "Nothing. Claiming your page, the poster and the widget are free."]]] },
  museos: { cats: ["museum"], e: "🏛️", es: ["Museos", "Linkveo para museos y monumentos: que vean por qué merece la visita", "Un vídeo corto de las salas o del edificio convence más que una foto. En Linkveo los visitantes graban tu museo o monumento en el sitio, verificados por GPS, y quien planea su viaje lo ve antes de comprar la entrada.", [["Las salas en 60 segundos", "Vídeos verticales grabados allí: entrada, salas principales y detalles."], ["Entradas desde tu ficha", "El botón lleva a socios de entradas y visitas guiadas (Booking Attractions y similares)."], ["Normas de grabación claras", "Si en alguna sala no se puede grabar, márcalo y lo avisamos en la misión."], ["Datos correctos", "Reclama la ficha y corrige horario, precios orientativos y accesibilidad."]], [["¿Respeta las normas del museo?", "Sí. Los creadores deben respetar las normas del sitio; si nos indicas zonas prohibidas, las mostramos en la misión."], ["¿Puedo pedir que no se grabe?", "Sí. Desde la ficha reclamada puedes desactivar las grabaciones."], ["¿Cuánto cuesta?", "Nada para el museo."]]],
    en: ["Museums", "Linkveo for museums and sights: show why the visit is worth it", "A short video of the rooms or the building convinces more than a photo. On Linkveo visitors film your museum or sight on site, GPS-verified, and whoever is planning their trip watches it before buying a ticket.", [["The rooms in 60 seconds", "Vertical videos filmed there: entrance, main rooms and details."], ["Tickets from your page", "The button goes to ticket and guided-tour partners (Booking Attractions and similar)."], ["Clear filming rules", "If filming is not allowed in some rooms, mark it and we show it in the mission."], ["Correct details", "Claim the page and fix hours, indicative prices and accessibility."]], [["Does it respect the museum's rules?", "Yes. Creators must follow the site's rules; if you tell us about restricted areas, we show them in the mission."], ["Can I ask for no filming?", "Yes. From your claimed page you can switch filming off."], ["How much does it cost?", "Nothing for the museum."]]] },
  excursiones: { cats: ["sight", "boat"], e: "⛵", es: ["Excursiones", "Linkveo para excursiones y actividades: el plan, visto por quien ya fue", "En una excursión o un barco la gente reserva lo que imagina. Con Linkveo ve vídeos reales grabados en el sitio por viajeros verificados por GPS: el barco, el punto de salida, las vistas.", [["El punto de salida y la experiencia", "Vídeos de hasta 60 s del barco, el mirador o el inicio del recorrido."], ["Reserva con socios", "El botón lleva a socios de actividades como GetYourGuide."], ["Pide el vídeo que te falta", "Publica una petición y los creadores de tu zona la verán."], ["Widget para tu web", "Pon el vídeo real en tu web o en tus redes. Gratis."]], [["¿Sale mi actividad en el mapa?", "Si está en OpenStreetMap ya tiene ficha; si no, escríbenos y la añadimos."], ["¿Quién graba?", "Viajeros con la app, en el sitio y verificados por GPS."], ["¿Cuánto cuesta?", "Nada. Los planes de pago aún no existen."]]],
    en: ["Tours", "Linkveo for tours and activities: the experience, seen by people who went", "On a tour or a boat people book what they imagine. With Linkveo they watch real videos filmed on site by GPS-verified travellers: the boat, the meeting point, the views.", [["The meeting point and the experience", "Videos of up to 60 s of the boat, the viewpoint or the start of the route."], ["Book with partners", "The button goes to activity partners such as GetYourGuide."], ["Ask for the video you are missing", "Post a request and creators in your area will see it."], ["Widget for your website", "Put the real video on your website or social media. Free."]], [["Is my activity on the map?", "If it is on OpenStreetMap it already has a page; if not, write to us and we add it."], ["Who films?", "Travellers with the app, on site and GPS-verified."], ["How much does it cost?", "Nothing. Paid plans do not exist yet."]]] },
};
async function lvSector(env, k, es) {
  const S = LV_SECTORS[k]; if (!S) return null;
  const X = es ? S.es : S.en, H = (x) => String(x == null ? "" : x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const r = await env.DB.prepare(`SELECT COUNT(*) n, (SELECT COUNT(*) FROM lv_videos v JOIN lv_hotels h2 ON h2.id = v.hotel_id WHERE v.status = 'live' AND h2.cat IN (${S.cats.map(() => "?").join(",")})) nv FROM lv_hotels WHERE cat IN (${S.cats.map(() => "?").join(",")})`).bind(...S.cats, ...S.cats).first().catch(() => ({ n: 0, nv: 0 }));
  const N = (n) => Number(n || 0).toLocaleString(es ? "es-ES" : "en-GB"), px = es ? "" : "/en";
  const others = Object.keys(LV_SECTORS).filter((x) => x !== k);
  const fig = es ? `${N(r.n)} ${X[0].toLowerCase()} ya tienen ficha en el mapa${r.nv ? ` y ${N(r.nv)} vídeos publicados` : ""}.` : `${N(r.n)} ${X[0].toLowerCase()} already have a page on the map${r.nv ? ` and ${N(r.nv)} published videos` : ""}.`;
  const html = `<div class="wrap page" data-ssr="sector:${k}"><nav class="bc"><a href="${px || "/"}">Linkveo</a> › <a href="${px}/negocios" data-nav>${es ? "Negocios" : "Businesses"}</a> › <span>${H(X[0])}</span></nav>
  <div class="eyebrow">${S.e} ${es ? "Para" : "For"} ${H(X[0].toLowerCase())}</div><h1>${H(X[1])}</h1><p class="lead">${H(X[2])}</p>
  <div class="card" style="padding:12px 16px;margin:14px 0"><b>${H(fig)}</b> <span class="muted">${es ? "Cifras reales del mapa." : "Real figures from the map."}</span></div>
  <div class="hcta" style="display:flex;gap:10px;flex-wrap:wrap;margin:6px 0 22px"><a class="btn acc" href="${px}/mapa" data-nav>🔎 ${es ? "Buscar mi ficha" : "Find my page"}</a><a class="btn ghost" href="${px}/negocios#planes" data-nav>${es ? "Ver planes" : "See plans"}</a><a class="btn ghost" href="${px}/widget" data-nav>&lt;/&gt; Widget</a></div>
  <h2>${es ? "Qué te da Linkveo" : "What Linkveo gives you"}</h2><div class="steps" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:12px 0 22px">${X[3].map(([h, p]) => `<div class="card ben" style="padding:16px"><h3 style="margin:0 0 6px">${H(h)}</h3><p style="margin:0">${H(p)}</p></div>`).join("")}</div>
  <h2>${es ? "Cómo empezar" : "How to start"}</h2><ol><li>${es ? "Busca tu negocio en el mapa: casi todos ya tienen ficha." : "Find your business on the map: almost all already have a page."}</li><li>${es ? "Pulsa Reclamar ficha y confirma con un email de tu dominio." : "Press Claim page and confirm with an email on your domain."}</li><li>${es ? "Corrige tus datos, responde a los vídeos y pon el widget en tu web." : "Fix your details, reply to the videos and add the widget to your website."}</li></ol>
  <h2>${es ? "Preguntas frecuentes" : "FAQ"}</h2>${X[4].map(([q, a]) => `<details open><summary>${H(q)}</summary><p>${H(a)}</p></details>`).join("")}
  <p class="muted" style="margin-top:20px">${es ? "Otros sectores:" : "Other sectors:"} ${others.map((o) => `<a href="${px}/negocios/${o}" data-nav>${LV_SECTORS[o].e} ${H((es ? LV_SECTORS[o].es : LV_SECTORS[o].en)[0])}</a>`).join(" · ")}</p></div>`;
  return { title: X[1] + " · Linkveo", desc: X[2].slice(0, 158), h1: X[1], html, faq: X[4], name: X[0] };
}
const lvSeoUrls = () => lvSeoEs().concat(lvSeoEs().filter((u) => !/\/(graba-y-gana|en)\//.test(u)).map((u) => u.replace("https://linkveo.com/", "https://linkveo.com/en/")), lvIntlSeo());
const lvSeoEs = () => ["<url><loc>https://linkveo.com/destinos</loc><changefreq>monthly</changefreq></url>", ...["mexico", "argentina", "colombia"].map((k) => `<url><loc>https://linkveo.com/graba-y-gana/${k}</loc><changefreq>weekly</changefreq></url>`), "<url><loc>https://linkveo.com/en/film-and-earn/usa</loc><changefreq>weekly</changefreq></url>", "<url><loc>https://linkveo.com/datos</loc><changefreq>monthly</changefreq></url>", "<url><loc>https://linkveo.com/sitios</loc><changefreq>weekly</changefreq></url>", "<url><loc>https://linkveo.com/cadenas</loc><changefreq>weekly</changefreq></url>"].concat(Object.keys(CHAINS).map((k) => `<url><loc>https://linkveo.com/cadena/${k}</loc><changefreq>weekly</changefreq></url>`), ["<url><loc>https://linkveo.com/cerca</loc></url>", "<url><loc>https://linkveo.com/prensa</loc></url>", "<url><loc>https://linkveo.com/cambios</loc><changefreq>weekly</changefreq></url>", "<url><loc>https://linkveo.com/numeros</loc><changefreq>daily</changefreq></url>", "<url><loc>https://linkveo.com/cuanto-se-gana</loc><changefreq>weekly</changefreq></url>", "<url><loc>https://linkveo.com/transparencia</loc><changefreq>daily</changefreq></url>", "<url><loc>https://linkveo.com/ayuda</loc></url>", "<url><loc>https://linkveo.com/embajadores</loc><changefreq>weekly</changefreq></url>", "<url><loc>https://linkveo.com/creadores/empezar</loc></url>", "<url><loc>https://linkveo.com/widget</loc></url>", "<url><loc>https://linkveo.com/universidades</loc></url>", "<url><loc>https://linkveo.com/universidades/kit</loc></url>"], Object.keys(NEAR_POI).map((k) => `<url><loc>https://linkveo.com/cerca/${k}</loc><changefreq>weekly</changefreq></url>`)).concat(["<url><loc>https://linkveo.com/pais</loc></url>"], Object.keys(COUNTRIES).map((k) => `<url><loc>https://linkveo.com/pais/${k}</loc><changefreq>weekly</changefreq></url>`), Object.entries(BARRIOS).flatMap(([c, bs]) => bs.map((b) => `<url><loc>https://linkveo.com/sitios/${c}/barrio/${b[0]}</loc><changefreq>weekly</changefreq></url>`)), SEO_CITIES.map((c) => `<url><loc>https://linkveo.com/gana/${c[0]}</loc><changefreq>weekly</changefreq></url>`), SEO_CITIES.map((c) => `<url><loc>https://linkveo.com/sitios/${c[0]}</loc><changefreq>weekly</changefreq></url>`), SEO_CITIES.flatMap((c) => Object.keys(SEO_FILT).map((k) => `<url><loc>https://linkveo.com/sitios/${c[0]}/${k}</loc><changefreq>weekly</changefreq></url>`))).concat(SEO_CITIES.flatMap((c) => Object.keys(SEO_CATS).map((k) => `<url><loc>https://linkveo.com/sitios/${c[0]}/${k}</loc><changefreq>weekly</changefreq></url>`)));
// Fotos y resumen de Wikipedia para fichas sin vídeo (v16.2): cada hora recorre 500 sitios más (cursor en extras) y enriquece hasta 12 hoteles 4★+, museos y monumentos
async function lvPhotoSeed(env) {
  // la hora en que se refrescan los programas de CJ (unas 33 peticiones) no se buscan fotos: así no se pasa del límite de subpeticiones por ejecución
  { const cp = await env.DB.prepare("SELECT created_at, instr(json, '\"v\":2') v2 FROM extras WHERE k = 'cj:programs'").first().catch(() => null);
    if (env.CJ_TOKEN && (!cp || !cp.v2 || Date.now() - Date.parse(cp.created_at) > 19.5 * 3600e3)) return { skipped: "cj" }; }
  if (env.CJ_TOKEN) { const ca = await env.DB.prepare("SELECT created_at FROM extras WHERE k = 'cj:available'").first().catch(() => null); if (!ca || Date.now() - Date.parse(ca.created_at) > 7 * 24 * 3600e3 - 3600e3) return { skipped: "cjavail" }; }
  // ciudad a ciudad (las de las páginas SEO primero): hoteles 4★+, museos y monumentos sin foto, 12 por hora
  const cur = await env.DB.prepare("SELECT json FROM extras WHERE k = 'photo:cursor'").first().catch(() => null);
  let ci = 0; try { ci = cur ? JSON.parse(cur.json).c || 0 : 0; } catch {}
  ci = ci % SEO_CITIES.length;
  const c = SEO_CITIES[ci], d = 0.06;
  const pick = (await env.DB.prepare("SELECT * FROM lv_hotels WHERE lat BETWEEN ? AND ? AND lng BETWEEN ? AND ? AND ((cat = 'hotel' AND stars >= 4) OR cat IN ('museum', 'sight')) AND (ex IS NULL OR (json_extract(ex, '$.pt') IS NULL AND json_extract(ex, '$.img') IS NULL AND json_extract(ex, '$.i') IS NULL AND json_extract(ex, '$.d') IS NULL)) ORDER BY COALESCE(views, 0) DESC, (cat = 'hotel'), stars DESC LIMIT 12").bind(c[2] - d, c[2] + d, c[3] - d, c[3] + d).all()).results || [];
  for (const h of pick) await ensureWiki(env, h).catch(() => {});
  const nx = pick.length < 12 ? ci + 1 : ci;
  await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES ('photo:cursor', ?, ?)").bind(new Date().toISOString(), JSON.stringify({ c: nx, city: c[0], n: pick.length })).run();
  return { city: c[0], done: pick.length, next: nx };
}
// Resumen semanal para Carlos (v16.36): lunes 8 UTC, visitas, altas, vídeos, clics de reserva, comisiones de CJ y contenido nuevo
async function lvAdminWeekly(env) {
  const q = (sql, ...b) => env.DB.prepare(sql).bind(...b).first().catch(() => ({}));
  const ev = (await env.DB.prepare("SELECT ev, COUNT(DISTINCT device) d FROM events WHERE day >= date('now', '-7 day') GROUP BY ev").all().catch(() => ({ results: [] }))).results || [];
  const E2 = (k) => (ev.find((x) => x.ev === k) || {}).d || 0, sumP = (re) => ev.filter((x) => re.test(x.ev)).reduce((a, x) => a + x.d, 0);
  const vis = await q("SELECT COUNT(DISTINCT device) n FROM events WHERE day >= date('now', '-7 day')");
  const users = await q("SELECT COUNT(*) n, SUM(created_at >= datetime('now', '-7 day')) w FROM users");
  const vids = await q("SELECT COUNT(*) n, SUM(created_at >= strftime('%Y-%m-%dT%H:%M:%S', 'now', '-7 day')) w FROM lv_videos WHERE status = 'live'");
  const cj = await q("SELECT COUNT(*) n, ROUND(COALESCE(SUM(comm_usd), 0), 2) c FROM lv_cj WHERE posted_at >= date('now', '-7 day')");
  const pics = await q("SELECT COUNT(*) n FROM lv_hotels WHERE json_extract(ex, '$.img') IS NOT NULL AND id IN (SELECT id FROM lv_hotels WHERE ex LIKE '%img%')");
  // U4 (v19.6): semana contra semana, North Star, clics a socios (lv_clicks), orígenes (lv_src) y alertas de caídas de más del 30 %
  const visP = await q("SELECT COUNT(DISTINCT device) n FROM events WHERE day >= date('now', '-14 day') AND day < date('now', '-7 day')");
  const usersP = await q("SELECT COUNT(*) n FROM users WHERE created_at >= datetime('now', '-14 day') AND created_at < datetime('now', '-7 day')");
  const clk = await q("SELECT COUNT(*) n, COUNT(DISTINCT device) d, COUNT(DISTINCT CASE WHEN kind = 'go' THEN video_id END) ns FROM lv_clicks WHERE day >= date('now', '-7 day')");
  const clkP = await q("SELECT COUNT(*) n, COUNT(DISTINCT CASE WHEN kind = 'go' THEN video_id END) ns FROM lv_clicks WHERE day >= date('now', '-14 day') AND day < date('now', '-7 day')");
  const errs = await q("SELECT COUNT(*) n FROM fails WHERE kind = 'js' AND created_at >= datetime('now', '-7 day') AND detail NOT LIKE '%Headless%' AND detail NOT LIKE 'Script error%'");
  const errsP = await q("SELECT COUNT(*) n FROM fails WHERE kind = 'js' AND created_at >= datetime('now', '-14 day') AND created_at < datetime('now', '-7 day') AND detail NOT LIKE '%Headless%' AND detail NOT LIKE 'Script error%'");
  const srcs = (await env.DB.prepare("SELECT src, COUNT(*) n FROM lv_src WHERE day >= date('now', '-7 day') GROUP BY src ORDER BY n DESC LIMIT 5").all().catch(() => ({ results: [] }))).results || [];
  const vs = (a, b) => { a = a || 0; b = b || 0; if (!b) return a ? " (nuevo)" : ""; const d = Math.round((a - b) * 100 / b); return ` (${d >= 0 ? "+" : ""}${d} %)`; };
  const alerts = [];
  const drop = (lbl, a, b) => { if ((b || 0) >= 10 && (a || 0) < b * 0.7) alerts.push(`${lbl} cae un ${Math.round(100 - (a || 0) * 100 / b)} % (${a || 0} frente a ${b})`); };
  drop("Visitantes", vis.n, visP.n); drop("Clics a socios", clk.n, clkP.n); drop("Altas", users.w, usersP.n);
  if ((errs.n || 0) >= 20 && (errs.n || 0) > (errsP.n || 0) * 2) alerts.push(`Errores de JavaScript: ${errs.n} esta semana frente a ${errsP.n || 0} la anterior`);
  const sv = await q("SELECT COUNT(DISTINCT hotel_id) n, COUNT(DISTINCT CASE WHEN created_at >= strftime('%Y-%m-%dT%H:%M:%S', 'now', '-7 day') THEN hotel_id END) w FROM lv_videos WHERE status = 'live' AND verified = 1"); // U86
  const fc = await lvForecast(env).catch(() => null); // U88
  const rows = [["⭐ Sitios con vídeo verificado", (sv.n || 0) + ((sv.w || 0) ? ` (${sv.w} con vídeo nuevo esta semana)` : "")], ...(fc ? [["📈 Previsión 1.000 vídeos", lvForecastTxt(fc.videos, "Vídeos")], ["📈 Previsión 100 creadores", lvForecastTxt(fc.creators, "Creadores")]] : []), ["⭐ North Star: vídeos con al menos 1 clic de reserva", (clk.ns || 0) + vs(clk.ns, clkP.ns)], ["Visitantes únicos", (vis.n || 0) + vs(vis.n, visP.n)], ["Abren el mapa", E2("lv_map_open")], ["Abren una ficha", E2("lv_place_open") + E2("lv_place_card")], ["Abren grabar", E2("lv_rec_open") + E2("lv_rec_picker")], ["Altas nuevas", (users.w || 0) + vs(users.w, usersP.n)], ["Usuarios en total", users.n || 0], ["Vídeos nuevos publicados", vids.w || 0], ["Vídeos publicados en total", vids.n || 0], ["Clics a socios", `${clk.n || 0} de ${clk.d || 0} personas${vs(clk.n, clkP.n)}`], ["Comisiones CJ (7 días)", `${cj.n || 0} · ${cj.c || 0} USD`], ["Fichas con foto", pics.n || 0], ["De dónde vienen", srcs.map((x) => `${x.src} ${x.n}`).join(" · ") || "-"], ["Errores de JavaScript", (errs.n || 0) + vs(errs.n, errsP.n)]];
  if (!env.PROXY_SECRET) return { rows, alerts };
  await lvMail(env, ADMIN_MAIL, `Linkveo · tu semana (${vis.n || 0} visitantes${vs(vis.n, visP.n)}, ${clk.ns || 0} vídeos con reservas${alerts.length ? ", ⚠️ " + alerts.length + " alertas" : ""})`, `<div style="font-family:Arial,sans-serif;font-size:15px;color:#222;max-width:520px"><h2 style="margin:0 0 12px">Tu semana en Linkveo</h2>${alerts.length ? `<div style="background:#fff3f3;border:1px solid #f3c2c2;border-radius:8px;padding:10px 12px;margin:0 0 12px"><b>⚠️ Alertas</b><ul style="margin:6px 0 0;padding-left:18px">${alerts.map((a) => `<li>${a}</li>`).join("")}</ul></div>` : ""}<table style="border-collapse:collapse;width:100%">${rows.map(([k, v]) => `<tr><td style="padding:6px 0;border-bottom:1px solid #eee">${k}</td><td style="padding:6px 0;border-bottom:1px solid #eee;text-align:right"><b>${v}</b></td></tr>`).join("")}</table><p style="margin-top:14px"><a href="https://linkveo.com/moderar">Abrir el panel de administración</a> · <a href="https://linkveo.com/estado">Estado</a></p></div>`, true).catch(() => {});
  return { rows, mailed: true };
}
// Vigilante (v16.7): cada hora mira que CJ responde, que las fotos avanzan y que no falta ningún secreto; avisa por email como mucho una vez al día por problema
async function lvWatchdog(env) {
  // aviso único a IndexNow de las páginas nuevas (v16.22): se guarda una marca por lote para no repetir
  for (const [k, urls] of [["idx:gana", ["https://linkveo.com/gana", ...SEO_CITIES.flatMap((c) => ["https://linkveo.com/gana/" + c[0], "https://linkveo.com/en/gana/" + c[0]])]], ["idx:paises", ["https://linkveo.com/pais", ...Object.keys(COUNTRIES).flatMap((k) => ["https://linkveo.com/pais/" + k, "https://linkveo.com/en/pais/" + k])]], ["idx:barrios", Object.entries(BARRIOS).flatMap(([c, bs]) => bs.flatMap((b) => ["https://linkveo.com/sitios/" + c + "/barrio/" + b[0], "https://linkveo.com/en/sitios/" + c + "/barrio/" + b[0]]))]]) {
    const done = await env.DB.prepare("SELECT 1 FROM extras WHERE k = ?").bind(k).first().catch(() => null);
    if (!done) { await indexNow(urls); await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind(k, new Date().toISOString(), JSON.stringify({ n: urls.length })).run().catch(() => {}); }
  }
  const issues = [];
  const cj = await env.DB.prepare("SELECT created_at, json_extract(json, '$.status') st FROM extras WHERE k = 'cj:programs'").first().catch(() => null);
  if (!env.CJ_TOKEN) issues.push(["cj", "Falta el secreto CJ_TOKEN: no se leen comisiones ni programas de CJ."]);
  else if (!cj || cj.st != 200 || Date.now() - Date.parse(cj.created_at) > 3 * 3600e3) issues.push(["cj", `CJ no responde bien (estado ${cj ? cj.st : "sin datos"}, última lectura ${cj ? cj.created_at : "nunca"}).`]);
  if (!env.PROXY_SECRET || !env.PROXY_URL) issues.push(["proxy", "Falta PROXY_SECRET o PROXY_URL: no salen emails ni textos de IA."]);
  const ph = await env.DB.prepare("SELECT created_at FROM extras WHERE k = 'photo:cursor'").first().catch(() => null);
  if (ph && Date.now() - Date.parse(ph.created_at) > 6 * 3600e3) issues.push(["photos", `Las fotos de Wikipedia llevan paradas desde ${ph.created_at}.`]);
  // U4 (v19.6): pico de errores JS en la última hora y caída fuerte de visitantes de ayer frente a la media de la semana
  const eh = await env.DB.prepare("SELECT COUNT(*) n FROM fails WHERE kind = 'js' AND created_at >= datetime('now', '-1 hour') AND detail NOT LIKE '%Headless%' AND detail NOT LIKE 'Script error%'").first().catch(() => null);
  if (eh && eh.n >= 25) issues.push(["jserr", `Pico de errores de JavaScript: ${eh.n} en la última hora. Mira /moderar o la tabla fails.`]);
  const vy = await env.DB.prepare("SELECT (SELECT COUNT(DISTINCT device) FROM events WHERE day = date('now', '-1 day')) y, (SELECT COUNT(DISTINCT device || day) / 7.0 FROM events WHERE day >= date('now', '-8 day') AND day < date('now', '-1 day')) a").first().catch(() => null);
  if (vy && vy.a >= 30 && vy.y < vy.a * 0.5) issues.push(["traffic", `Visitantes de ayer: ${vy.y}, la mitad o menos que la media diaria de la semana (${Math.round(vy.a)}).`]);
  // primer vídeo publicado en una ciudad: aviso una sola vez por ciudad (marca en extras first:<ciudad>)
  const fc = (await env.DB.prepare("SELECT h.city, MIN(v.created_at) t, COUNT(*) n FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.status = 'live' AND h.city IS NOT NULL AND h.city != '' GROUP BY h.city HAVING MIN(v.created_at) >= strftime('%Y-%m-%dT%H:%M:%S', 'now', '-1 day')").all().catch(() => ({ results: [] }))).results || [];
  for (const c of fc) {
    const mk = "first:" + String(c.city).toLowerCase().slice(0, 60);
    if (await env.DB.prepare("SELECT 1 FROM extras WHERE k = ?").bind(mk).first().catch(() => 1)) continue;
    if (env.PROXY_SECRET) await lvMail(env, ADMIN_MAIL, `Linkveo · primer vídeo en ${c.city} 🎉`, `<p>Ya hay vídeo publicado en <b>${c.city}</b> (${c.n} en total). Buen momento para avisar a los negocios de la zona y moverlo en redes.</p><p><a href="https://linkveo.com/moderar">Abrir el panel</a></p>`, true).catch(() => {});
    await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, '{}')").bind(mk, new Date().toISOString()).run().catch(() => {});
  }
  const prev = await env.DB.prepare("SELECT json FROM extras WHERE k = 'watch:sent'").first().catch(() => null);
  let sent = {}; try { sent = prev ? JSON.parse(prev.json) : {}; } catch {}
  const now = Date.now(), fresh = issues.filter(([k]) => !sent[k] || now - sent[k] > 24 * 3600e3);
  if (fresh.length && env.PROXY_SECRET) {
    await lvMail(env, ADMIN_MAIL, "Linkveo · algo necesita atención", `<p>El vigilante de Linkveo ha visto esto:</p><ul>${fresh.map(([, m]) => `<li>${m}</li>`).join("")}</ul><p>Estado en vivo: <a href="https://linkveo.com/estado">linkveo.com/estado</a></p>`, true).catch(() => {});
    for (const [k] of fresh) sent[k] = now;
  }
  for (const k of Object.keys(sent)) if (!issues.some(([x]) => x === k)) delete sent[k];
  await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES ('watch:sent', ?, ?)").bind(new Date().toISOString(), JSON.stringify({ ...sent, issues: issues.map(([k]) => k) })).run().catch(() => {});
  return { issues: issues.map(([k, m]) => k + ": " + m), mailed: fresh.length };
}
async function barrioRows(env, b) {
  const d = 0.009;
  return ((await env.DB.prepare(`SELECT h.id, h.name, h.lat, h.lng, h.kind, h.cat, h.stars, h.city, COALESCE(h.views, 0) hv, json_extract(h.ex, '$.img') img, (SELECT COUNT(*) FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live') nv, (SELECT thumb_key FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live' AND thumb_key IS NOT NULL ORDER BY views DESC LIMIT 1) t FROM lv_hotels h WHERE h.cat = 'hotel' AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ? ORDER BY (h.lat - ?) * (h.lat - ?) + (h.lng - ?) * (h.lng - ?) * ? LIMIT 120`).bind(b[2] - d, b[2] + d, b[3] - d * 1.4, b[3] + d * 1.4, b[2], b[2], b[3], b[3], Math.cos(b[2] * Math.PI / 180) ** 2).all().catch(() => ({ results: [] }))).results || [])
    .map((r) => ({ ...r, d: Math.round(haversine(b[2], b[3], r.lat, r.lng)), thumb: r.t ? "/media/" + r.t : null, t: undefined })).filter((r) => r.d <= 900)
    .sort((x, y) => (y.nv || 0) - (x.nv || 0) || (!!y.img - !!x.img) || (y.stars || 0) - (x.stars || 0) || x.d - y.d).slice(0, 48);
}
async function lvEarnRows(env, c) {
  const d = 0.05;
  const st = await env.DB.prepare("SELECT COUNT(*) n, SUM(EXISTS (SELECT 1 FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live')) wv FROM lv_hotels h WHERE h.cat != 'closed' AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ?").bind(c[2] - d, c[2] + d, c[3] - d, c[3] + d).first().catch(() => ({ n: 0, wv: 0 }));
  const top = (await env.DB.prepare(`SELECT h.id, h.name, h.cat, h.stars, h.lat, h.lng, COALESCE(h.views, 0) hv, json_extract(h.ex, '$.img') img FROM lv_hotels h WHERE h.cat IN ('hotel', 'museum', 'sight', 'food') AND COALESCE(json_extract(h.ex, '$.nr'), 0) != 1 AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ? AND NOT EXISTS (SELECT 1 FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live') ORDER BY (json_extract(h.ex, '$.img') IS NULL), hv DESC, (h.cat = 'hotel') DESC, COALESCE(h.stars, 0) DESC LIMIT 12`).bind(c[2] - d, c[2] + d, c[3] - d, c[3] + d).all().catch(() => ({ results: [] }))).results || [];
  return { places: st ? st.n || 0 : 0, filmed: st ? st.wv || 0 : 0, missions: top.map((r) => ({ ...r, img: r.img ? wthumb(r.img, 330) : null })) };
}
// U12: reto de la ciudad. Cuenta solo vídeos publicados (status live) dentro de la zona de la ciudad; meta = siguiente escalón.
const LV_GOALS = [10, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000];
async function lvChallenge(env, c) {
  const d = 0.05;
  const rows = (await env.DB.prepare("SELECT u.handle, COUNT(v.id) n, MIN(v.created_at) f FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id JOIN users u ON u.id = v.user_id WHERE v.status = 'live' AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ? GROUP BY u.id ORDER BY f LIMIT 50").bind(c[2] - d, c[2] + d, c[3] - d, c[3] + d).all()).results || [];
  const videos = rows.reduce((a, r) => a + (r.n || 0), 0);
  const goal = LV_GOALS.find((g) => g > videos) || (Math.floor(videos / 10000) + 1) * 10000;
  const reached = LV_GOALS.filter((g) => g <= videos).pop() || 0;
  const ambassadors = await lvAmbassadors(env, c, 6).catch(() => []);
  return { videos, goal, reached, pioneers: rows.slice(0, 24).map((r) => ({ handle: r.handle, videos: r.n || 0 })), ambassadors };
}
// U21: guía de ciudad con datos reales de D1: cifras, barrios para dormir (hoteles a menos de ~900 m de su centro), top 10 hoteles y qué ver con foto
async function lvGuide(env, c) {
  const d = 0.06, bb = [c[2] - d, c[2] + d, c[3] - d, c[3] + d];
  const NV = "(SELECT COUNT(*) FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live')";
  const [st, top, sights, ...bs] = await Promise.all([
    env.DB.prepare("SELECT COUNT(*) n, SUM(cat = 'hotel') hotels, SUM(cat IN ('museum', 'sight')) culture, SUM(cat = 'food') food FROM lv_hotels WHERE cat != 'closed' AND lat BETWEEN ? AND ? AND lng BETWEEN ? AND ?").bind(...bb).first().catch(() => ({})),
    env.DB.prepare(`SELECT h.id, h.name, h.stars, h.lat, h.lng, h.cat, h.kind, h.city, COALESCE(h.views, 0) hv, json_extract(h.ex, '$.img') img, ${NV} nv FROM lv_hotels h WHERE h.cat = 'hotel' AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ? ORDER BY nv DESC, hv DESC, (h.stars IS NULL), h.stars DESC LIMIT 10`).bind(...bb).all().then((r) => r.results || []).catch(() => []),
    env.DB.prepare(`SELECT h.id, h.name, h.cat, h.kind, h.city, COALESCE(h.views, 0) hv, json_extract(h.ex, '$.img') img, ${NV} nv FROM lv_hotels h WHERE h.cat IN ('museum', 'sight') AND json_extract(h.ex, '$.img') IS NOT NULL AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ? ORDER BY nv DESC, hv DESC LIMIT 8`).bind(...bb).all().then((r) => r.results || []).catch(() => []),
    ...(BARRIOS[c[0]] || []).map((b) => { const dl = 0.0081, dg = 0.0081 / Math.cos(b[2] * Math.PI / 180); return env.DB.prepare("SELECT COUNT(*) n FROM lv_hotels WHERE cat = 'hotel' AND lat BETWEEN ? AND ? AND lng BETWEEN ? AND ?").bind(b[2] - dl, b[2] + dl, b[3] - dg, b[3] + dg).first().then((r) => (r && r.n) || 0).catch(() => 0); }),
  ]);
  const barrios = (BARRIOS[c[0]] || []).map((b, i) => ({ slug: b[0], name: b[1], n: bs[i] || 0 })).sort((a, b) => b.n - a.n);
  const fcounts = await lvFiltCity(env, c[0]).catch(() => ({}));
  return { fcounts, city: { slug: c[0], name: c[1], lat: c[2], lng: c[3] }, stats: { places: (st && st.n) || 0, hotels: (st && st.hotels) || 0, culture: (st && st.culture) || 0, food: (st && st.food) || 0 }, barrios,
    top: top.map((r) => ({ ...r, img: r.img ? wthumb(r.img, 330) : null })), sights: sights.map((r) => ({ ...r, img: r.img ? wthumb(r.img, 330) : null })) };
}
// U25: hoteles que cumplen cada filtro en cada ciudad (misma caja que la página: ±0,08°), en caché 24 h en extras.
// Sirve para no indexar ni enlazar filtros sin datos (menos de 3 hoteles) y para dar cifras reales.
// Recuento de hoteles por filtro (piscina, mascotas...) en una ciudad, para los chips de /sitios/<ciudad>.
// U73: antes se calculaba para todas las ciudades leyendo todos los hoteles de la base de una vez; esa consulta fallaba en
// silencio (catch -> 0) y se guardaban ceros 24 h, así que los chips de filtros no salían en ninguna ciudad. Ahora: 6 COUNT con
// la misma zona que la página del filtro (±0,08°), por ciudad y bajo demanda, en extras filt:c:<ciudad>; si falla algo no se guarda.
async function lvFiltCity(env, slug) {
  const c = SEO_CITIES.find((x) => x[0] === slug); if (!c) return {};
  const key = "filt:c:" + slug;
  const row = await env.DB.prepare("SELECT created_at, json FROM extras WHERE k = ?").bind(key).first().catch(() => null);
  if (row && Date.now() - Date.parse(row.created_at) < 86400e3) { try { return JSON.parse(row.json); } catch {} }
  const d = 0.08, ks = Object.keys(SEO_FILT);
  const rs = await env.DB.batch(ks.map((k) => env.DB.prepare(`SELECT COUNT(*) n FROM lv_hotels h WHERE h.cat = 'hotel' AND ${SEO_FILT[k].w} AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ?`).bind(c[2] - d, c[2] + d, c[3] - d, c[3] + d))).catch(() => null);
  if (!rs) return {};
  const out = {}; ks.forEach((k, i) => { out[k] = (rs[i] && rs[i].results && rs[i].results[0] && rs[i].results[0].n) || 0; });
  await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind(key, new Date().toISOString(), JSON.stringify(out)).run().catch(() => {});
  return out;
}
// Para el sitemap: solo lee lo ya calculado (filt:c:<ciudad>); una ciudad sin calcular no se filtra (se deja todo).
async function lvFiltCounts(env) {
  const rs = (await env.DB.prepare("SELECT k, json FROM extras WHERE k LIKE 'filt:c:%'").all().catch(() => ({ results: [] }))).results || [];
  const o = {}; for (const r of rs) { try { o[r.k.slice(7)] = JSON.parse(r.json); } catch {} }
  return o;
}
// Cron horario: calcula (o refresca si tiene más de 24 h) los recuentos de hasta 6 ciudades por pasada.
async function lvFiltWarm(env) {
  const rs = (await env.DB.prepare("SELECT k, created_at FROM extras WHERE k LIKE 'filt:c:%'").all().catch(() => ({ results: [] }))).results || [];
  const age = new Map(rs.map((r) => [r.k.slice(7), Date.parse(r.created_at) || 0]));
  const todo = SEO_CITIES.map((c) => c[0]).filter((s) => !age.has(s) || Date.now() - age.get(s) > 86400e3).slice(0, 6);
  for (const s of todo) await lvFiltCity(env, s).catch(() => {});
  return todo.length;
}
// U74: Shorts semanales "Hoteles de <ciudad> por dentro". Solo arma la lista de clips (vídeos aprobados, verificados, sin denuncias, sin hoteles "no me graben").
// No publica nada: el vídeo se monta en /lv-shorts (solo admin) y se sube a mano. Con menos de 3 hoteles con vídeo en la ciudad no se genera nada.
async function lvShortsCity(env, c, wk) {
  const [slug, name, lat, lng] = c, d = 0.08;
  const rs = (await env.DB.prepare(`SELECT v.id, v.hotel_id, v.r2_key, v.thumb_key, v.dur, h.name, h.stars FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id
    WHERE v.status = 'live' AND v.verified = 1 AND h.cat = 'hotel' AND COALESCE(json_extract(h.ex, '$.nr'), 0) = 0 AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ?
    AND NOT EXISTS (SELECT 1 FROM extras x WHERE x.k >= 'rp:' || v.id || ':' AND x.k < 'rp:' || v.id || ';')
    ORDER BY v.likes DESC, v.views DESC, v.created_at DESC LIMIT 60`).bind(lat - d, lat + d, lng - d * 1.4, lng + d * 1.4).all().catch(() => ({ results: [] }))).results || [];
  const seen = new Set(), clips = [];
  for (const r of rs) { if (seen.has(r.hotel_id)) continue; seen.add(r.hotel_id); clips.push({ vid: r.id, hid: r.hotel_id, hotel: r.name, stars: r.stars || null, key: r.r2_key, thumb: r.thumb_key || null, dur: r.dur || null }); if (clips.length >= 6) break; }
  if (clips.length < 3) return null;
  const j = { slug, city: name, week: wk, clips, title: `Hoteles de ${name} por dentro`, caption: `Hoteles de ${name} por dentro: ${clips.length} hoteles grabados por viajeros, sin fotos de catálogo. Míralos en linkveo.com/${slug} #${slug.replace(/-/g, "")} #hoteles #viajes`, made_at: new Date().toISOString() };
  await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind(`shorts:${slug}:${wk}`, j.made_at, JSON.stringify(j)).run();
  return j;
}
async function lvShortsBuild(env) {
  const n = await env.DB.prepare("SELECT COUNT(DISTINCT hotel_id) n FROM lv_videos WHERE status = 'live' AND verified = 1").first().catch(() => null);
  if (!n || n.n < 3) return { made: 0, reason: "menos de 3 hoteles con vídeo aprobado" };
  const wk = new Date().toISOString().slice(0, 10); let made = 0;
  for (const c of SEO_CITIES) { if (await lvShortsCity(env, c, wk).catch(() => null)) made++; }
  return { made, week: wk };
}
async function lvShortsList(env, slug) {
  const rs = (await env.DB.prepare("SELECT k, json FROM extras WHERE k LIKE ? ORDER BY created_at DESC LIMIT 60").bind(slug ? `shorts:${slug}:%` : "shorts:%").all().catch(() => ({ results: [] }))).results || [];
  const o = []; for (const r of rs) { try { o.push(JSON.parse(r.json)); } catch {} } return o;
}
function lvShortsPage() {
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Shorts semanales · Linkveo admin</title>
<style>body{margin:0;font:15px/1.5 system-ui,sans-serif;background:#111;color:#eee}main{max-width:980px;margin:0 auto;padding:20px}input,button,select{font:inherit;padding:8px 10px;border-radius:8px;border:1px solid #444;background:#222;color:#eee}button{cursor:pointer;background:#c8ff3d;color:#111;border:0;font-weight:700}.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}canvas{width:270px;height:480px;background:#000;border-radius:12px}.w{display:flex;gap:20px;flex-wrap:wrap}.m{color:#aaa;font-size:13px}pre{white-space:pre-wrap;background:#1b1b1b;padding:10px;border-radius:8px}</style></head>
<body><main><h1>Shorts "Hoteles de &lt;ciudad&gt; por dentro"</h1>
<p class="m">Se arman solos cada lunes con vídeos aprobados (mínimo 3 hoteles por ciudad). Aquí se montan en vertical 1080×1920 y se descargan. No se publica nada solo: subirlos a TikTok/YouTube/Instagram lo hace Carlos a mano, revisando antes la licencia de los creadores.</p>
<div class="row"><input id="key" type="password" placeholder="Clave admin (si no has entrado como admin)" size="34"><button id="load">Cargar</button><button id="run" style="background:#444;color:#eee">Generar ahora</button></div>
<div id="msg" class="m"></div><div class="row"><select id="sel"></select></div>
<div class="w"><canvas id="cv" width="1080" height="1920"></canvas><div style="flex:1;min-width:260px"><div class="row"><button id="prev" style="background:#444;color:#eee">Vista previa</button><button id="rec">Grabar y descargar (.webm)</button></div><pre id="cap"></pre><div id="clips" class="m"></div></div></div>
<video id="v" muted playsinline crossorigin="anonymous" style="display:none"></video>
<script>
var L=[],cur=null,cv=document.getElementById("cv"),g=cv.getContext("2d"),V=document.getElementById("v");
function hd(){var k=document.getElementById("key").value;return k?{"x-admin-key":k}:{}}
function msg(t){document.getElementById("msg").textContent=t}
function api(q,m){return fetch("/api/lv/admin/shorts"+q,{method:m||"GET",headers:hd(),credentials:"same-origin"}).then(function(r){return r.json()})}
function show(){var s=document.getElementById("sel");s.innerHTML=L.map(function(x,i){return '<option value="'+i+'">'+x.city+" · "+x.week+" · "+x.clips.length+" hoteles</option>"}).join("");pick()}
function pick(){cur=L[+document.getElementById("sel").value]||null;document.getElementById("cap").textContent=cur?cur.title+"\\n\\n"+cur.caption:"";document.getElementById("clips").innerHTML=cur?cur.clips.map(function(c){return c.hotel}).join(" · "):"";card(cur?cur.title:"Sin shorts todavía",cur?"Vídeos reales de viajeros":"")}
document.getElementById("sel").onchange=pick;
function load(){api("").then(function(j){if(j.error){msg("Sin permiso: entra como admin o pon la clave");return}L=j.shorts||[];msg(L.length?L.length+" shorts preparados":"Aún no hay ninguno: hacen falta vídeos aprobados de al menos 3 hoteles en una ciudad.");show()})}
document.getElementById("load").onclick=load;
document.getElementById("run").onclick=function(){api("?run=1","POST").then(function(j){msg(j.error?"Error: "+j.error:"Generados: "+(j.made||0)+(j.reason?" ("+j.reason+")":""));load()})};
function wrap(t,x,y,w,lh){var ws=t.split(" "),l="",o=[];ws.forEach(function(p){var z=l?l+" "+p:p;if(g.measureText(z).width>w&&l){o.push(l);l=p}else l=z});o.push(l);o.forEach(function(s,i){g.fillText(s,x,y+i*lh)})}
function card(t,s){g.fillStyle="#0b0b0c";g.fillRect(0,0,1080,1920);g.fillStyle="#c8ff3d";g.font="800 52px system-ui";g.textAlign="center";g.fillText("● linkveo",540,300);g.fillStyle="#fff";g.font="800 96px system-ui";wrap(t,540,820,900,110);g.fillStyle="#bbb";g.font="500 48px system-ui";g.fillText(s,540,1240)}
function frame(c,i,n){var vw=V.videoWidth||9,vh=V.videoHeight||16,sc=Math.max(1080/vw,1920/vh);g.fillStyle="#000";g.fillRect(0,0,1080,1920);g.drawImage(V,(1080-vw*sc)/2,(1920-vh*sc)/2,vw*sc,vh*sc);
g.fillStyle="rgba(0,0,0,.55)";g.fillRect(0,0,1080,210);g.fillRect(0,1560,1080,360);g.textAlign="left";g.fillStyle="#c8ff3d";g.font="800 54px system-ui";g.fillText(cur.title,60,130);
g.fillStyle="#fff";g.font="800 70px system-ui";wrap(c.hotel,60,1680,960,80);g.fillStyle="#ddd";g.font="500 42px system-ui";g.fillText((c.stars?"★".repeat(Math.round(c.stars))+"  ":"")+"Vídeo real de un viajero · "+(i+1)+"/"+n,60,1860)}
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
function clip(c,i,n){return new Promise(function(res){var done=false;V.src="/media/"+c.key;V.onloadedmetadata=function(){V.currentTime=Math.min(Math.max(0,(V.duration||4)*0.2),Math.max(0,(V.duration||4)-3.5))};V.onseeked=function(){V.onseeked=null;V.play().catch(function(){});var t0=performance.now(),len=Math.min(3500,((V.duration||4)-V.currentTime)*1000);(function lp(){frame(c,i,n);if(performance.now()-t0<len&&!V.ended)requestAnimationFrame(lp);else if(!done){done=true;V.pause();res()}})()};V.onerror=function(){if(!done){done=true;res()}}})}
async function play(){if(!cur)return;card(cur.title,"Vídeos reales de viajeros");await wait(1500);for(var i=0;i<cur.clips.length;i++)await clip(cur.clips[i],i,cur.clips.length);card("Míralos todos en linkveo.com/"+cur.slug,"Graba tu hotel y gana con cada reserva");await wait(2200)}
document.getElementById("prev").onclick=function(){play()};
document.getElementById("rec").onclick=async function(){if(!cur)return;var st=cv.captureStream(30),mt=MediaRecorder.isTypeSupported("video/webm;codecs=vp9")?"video/webm;codecs=vp9":"video/webm",mr=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:6e6}),ch=[];mr.ondataavailable=function(e){if(e.data.size)ch.push(e.data)};mr.start();await play();mr.stop();await new Promise(function(r){mr.onstop=r});var a=document.createElement("a");a.href=URL.createObjectURL(new Blob(ch,{type:"video/webm"}));a.download="linkveo-"+cur.slug+"-"+cur.week+".webm";a.click()};
load();
</script></main></body></html>`;
}
// U75: aviso a creadores cercanos de una petición "Vídeo en 48 h". APAGADO: solo cuenta a quién se avisaría (extras rqn:<id>).
// Solo manda emails si Carlos lo enciende en /api/lv/admin/rqmail (confirm "ACTIVAR"); máximo uno por creador y día, respetando bajas.
async function lvReqNotify(env, rid, hid, h, text) {
  const row = await env.DB.prepare("SELECT json FROM extras WHERE k = 'cfg:rqmail'").first().catch(() => null);
  let on = false; try { on = !!(row && JSON.parse(row.json).on); } catch {}
  const d = 0.05, dg = d / Math.max(0.2, Math.cos(h.lat * Math.PI / 180));
  const us = (await env.DB.prepare(`SELECT DISTINCT u.id, u.email, u.lang FROM lv_videos v JOIN users u ON u.id = v.user_id JOIN lv_hotels x ON x.id = v.hotel_id
    WHERE v.status = 'live' AND u.email IS NOT NULL AND u.email_verified = 1 AND x.lat BETWEEN ? AND ? AND x.lng BETWEEN ? AND ? AND NOT EXISTS (SELECT 1 FROM extras z WHERE z.k = 'unsub:' || lower(u.email)) LIMIT 200`)
    .bind(h.lat - d, h.lat + d, h.lng - dg, h.lng + dg).all().catch(() => ({ results: [] }))).results || [];
  let sent = 0;
  if (on && us.length) {
    const nm = String((await env.DB.prepare("SELECT name FROM lv_hotels WHERE id = ?").bind(hid).first().catch(() => null) || {}).name || "").replace(/[<>&]/g, ""), tx = String(text).replace(/[<>&]/g, "");
    for (const u of us) {
      const k = "rqm:" + u.id; if (await usedKey(env, today(), k)) continue; await bumpKey(env, today(), k, 1);
      const en = u.lang === "en";
      if (await lvMail(env, u.email, en ? `⚡ ${nm} wants a video within 48 h` : `⚡ ${nm} quiere un vídeo en 48 h`, `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#222;max-width:520px"><p>${en ? `<b>${nm}</b>, near places you have filmed, asked for a video within 48 hours:` : `<b>${nm}</b>, cerca de sitios que ya has grabado, pide un vídeo en las próximas 48 horas:`}</p><p style="border-left:3px solid #c8ff3d;padding-left:10px">“${tx}”</p><p><a href="https://linkveo.com/grabar/${hid}" style="display:inline-block;background:#ff385c;color:#fff;padding:12px 18px;border-radius:12px;text-decoration:none;font-weight:bold">${en ? "Film it" : "Grabarlo"}</a></p><p style="color:#777;font-size:13px">${en ? "Linkveo does not handle payments between businesses and creators." : "Linkveo no gestiona pagos entre negocios y creadores."}</p></div>`).catch(() => false)) sent++;
    }
  }
  const at = new Date().toISOString();
  await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("rqn:" + rid, at, JSON.stringify({ hid, would: us.length, on, sent, at })).run().catch(() => {});
  return { would: us.length, sent };
}
// U76: misiones patrocinadas (prioritarias). APAGADO por defecto: sin cfg:sponsor.on no se ve ni se puede marcar nada. No hay cobro.
async function lvSponsorOn(env) { const r = await env.DB.prepare("SELECT json FROM extras WHERE k = 'cfg:sponsor'").first().catch(() => null); try { return !!(r && JSON.parse(r.json).on); } catch { return false; } }
// U77: /destinos, para oficinas de turismo. Cifras reales del mapa (cacheadas 24 h en extras dmo:stats, con su fecha). Sin precios ni casos inventados.
async function lvDmoStats(env) {
  const row = await env.DB.prepare("SELECT created_at, json FROM extras WHERE k = 'dmo:stats'").first().catch(() => null);
  if (row && Date.now() - Date.parse(row.created_at) < 864e5) { try { return JSON.parse(row.json); } catch {} }
  const r = await env.DB.prepare("SELECT COUNT(*) n, SUM(cat = 'hotel') h FROM lv_hotels").first().catch(() => null);
  if (!r) return null;
  const at = new Date().toISOString(), j = { places: r.n || 0, hotels: r.h || 0, cities: SEO_CITIES.length, at };
  await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES ('dmo:stats', ?, ?)").bind(at, JSON.stringify(j)).run().catch(() => {});
  return j;
}
// M10: navegadores de robots y herramientas (no cuentan en eventos ni en vistas)
const LV_BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|embedly|quora|pingdom|uptime|python|curl|wget/i;
// M10: horario de OpenStreetMap legible en la ficha ("Mo,Tu 13:00-16:30; Sa,Su ..." -> "lun, mar 13:00-16:30 · sáb, dom ...")
function lvHours(s, es) {
  const D = es ? { Mo: "lun", Tu: "mar", We: "mié", Th: "jue", Fr: "vie", Sa: "sáb", Su: "dom", PH: "festivos", off: "cerrado", closed: "cerrado" } : { Mo: "Mon", Tu: "Tue", We: "Wed", Th: "Thu", Fr: "Fri", Sa: "Sat", Su: "Sun", PH: "holidays", off: "closed", closed: "closed" };
  return String(s || "").replace(/24\/7/g, es ? "abierto 24 h" : "open 24 h").replace(/\b(Mo|Tu|We|Th|Fr|Sa|Su|PH|off|closed)\b/g, (d) => D[d]).replace(/,(?=\S)/g, ", ").replace(/\s*;\s*/g, " · ");
}
// M8: título de 70 caracteres como mucho y descripción de 160, cortados por palabra (red de seguridad para todas las páginas de Linkveo)
function lvMeta(html) {
  return String(html).replace(/<title>([^<]*)<\/title>/, (m, tt) => { if (tt.length > 70) tt = tt.replace(/ · Linkveo$/, ""); if (tt.length > 70) tt = tt.slice(0, 69).replace(/\s+\S*$/, "") + "…"; return `<title>${tt}</title>`; })
    .replace(/<meta name="description" content="([^"]*)"/, (m, d) => d.length > 160 ? `<meta name="description" content="${d.slice(0, 159).replace(/\s+\S*$/, "").replace(/[,;:·]$/, "")}…"` : m);
}
async function lvDestinosPage(env) {
  const s = await lvDmoStats(env), N = (x) => Number(x || 0).toLocaleString("es-ES");
  const fecha = s ? new Date(s.at).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "";
  const opts = SEO_CITIES.map((c) => `<option value="${c[0]}">${c[1]}</option>`).join("");
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Linkveo para destinos y oficinas de turismo: toda tu ciudad grabada por dentro</title>
<meta name="description" content="Para oficinas de turismo y destinos: hoteles, museos y restaurantes de tu ciudad en vídeos reales verificados por GPS, mapa y widget gratis para vuestra web. Pide información."><link rel="canonical" href="https://linkveo.com/destinos">
<style>*{box-sizing:border-box}body{margin:0;font:16px/1.55 Inter,system-ui,sans-serif;color:#1d1d1f;background:#fff}main{max-width:720px;margin:0 auto;padding:28px 20px 56px}h1{font-size:32px;line-height:1.15;margin:8px 0 12px}h2{font-size:21px;margin:30px 0 8px}.e{font-weight:800;color:#c8104b;font-size:14px;letter-spacing:.02em}.lead{font-size:18px;color:#444}.st{display:flex;gap:10px;flex-wrap:wrap;margin:18px 0 6px}.st div{flex:1 1 150px;background:#f5f5f2;border-radius:14px;padding:14px}.st b{display:block;font-size:26px}.fine{font-size:13px;color:#777}ol li,ul li{margin:6px 0}form{display:grid;gap:10px;background:#f7f7f4;border-radius:16px;padding:18px;margin-top:10px}label{display:grid;gap:4px;font-size:14px;font-weight:600}input,select,textarea{font:inherit;padding:10px 12px;border:1px solid #ccc;border-radius:10px;width:100%}button{font:inherit;font-weight:800;padding:12px 18px;border:0;border-radius:12px;background:#ff385c;color:#fff;cursor:pointer}.ok{background:#eaffc2;border-radius:12px;padding:14px;font-weight:600}.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}a{color:#c8104b}</style></head>
<body><main><a href="/" style="text-decoration:none;font-weight:800;color:#1d1d1f">● linkveo</a><div class="e" style="margin-top:18px">Para destinos y oficinas de turismo</div>
<h1>Toda tu ciudad, grabada por dentro</h1>
<p class="lead">Linkveo es un mapa de hoteles, museos, restaurantes y lugares donde cada sitio se ve en vídeos cortos grabados allí mismo por viajeros y vecinos, verificados por GPS. Os ayudamos a que vuestra ciudad sea de las primeras completas.</p>
${s ? `<div class="st"><div><b>${N(s.places)}</b>sitios ya en el mapa</div><div><b>${N(s.hotels)}</b>alojamientos</div><div><b>${N(s.cities)}</b>ciudades con página propia</div></div><p class="fine">Datos del mapa de Linkveo a ${fecha}, sacados de OpenStreetMap. Estamos empezando: los vídeos llegan ciudad a ciudad.</p>` : ""}
<h2>Qué os damos</h2>
<ol><li><b>Vuestra ciudad en un mapa con vídeo real.</b> Cada hotel, museo o restaurante tiene su ficha; los que aún no tienen vídeo salen como misión para que los grabe alguien que está allí.</li>
<li><b>Un reto de ciudad para creadores locales.</b> Los primeros vídeos de la ciudad, con su contador público en la página de la ciudad. Podéis moverlo en vuestras redes y con escuelas o asociaciones.</li>
<li><b>Widget gratis para vuestra web.</b> Los sitios más buscados de la ciudad, con sus vídeos cuando los haya, en un iframe que se pega en un minuto.</li>
<li><b>Reglas claras.</b> No se puede subir de la galería ni grabar a personas reconocibles; los sitios sensibles (hospitales, colegios, centros religiosos) no son misión, y cualquier negocio puede pedir que no se grabe.</li></ol>
<h2>Mira cómo va tu ciudad</h2>
<div class="row"><select id="cs" aria-label="Ciudad">${opts}</select><a id="cg" href="/gana/${SEO_CITIES[0][0]}">Ver misiones abiertas</a><a id="cw" href="/w/c/${SEO_CITIES[0][0]}" target="_blank" rel="noopener">Ver el widget</a></div>
<h2>Hablemos</h2>
<p>Cuéntanos qué ciudad o comarca lleváis y qué os interesa. Os contestamos por email con una propuesta; no os apuntamos a ninguna lista.</p>
<form id="f" novalidate><label>Organismo o empresa<input name="org" maxlength="120" required></label><label>Tu nombre<input name="name" maxlength="80"></label><label>Email de trabajo<input name="email" type="email" maxlength="190" required></label>
<label>Ciudad o zona<input name="city" maxlength="80" required></label><label>Qué os interesa (opcional)<textarea name="msg" rows="3" maxlength="800"></textarea></label>
<label style="display:flex;gap:8px;align-items:flex-start;font-weight:400"><input type="checkbox" name="ok" style="width:auto;margin-top:4px"><span>Acepto que Linkveo guarde estos datos para responderme. <a href="/privacidad">Privacidad</a></span></label>
<p id="er" role="alert" style="color:#c13515;margin:0;min-height:1em;font-size:14px"></p><button type="submit" id="go">Pedir información</button></form>
</main><script>
var cs=document.getElementById("cs");cs.onchange=function(){document.getElementById("cg").href="/gana/"+cs.value;document.getElementById("cw").href="/w/c/"+cs.value};
document.getElementById("f").onsubmit=function(e){e.preventDefault();var f=e.target,er=document.getElementById("er"),d={org:f.org.value.trim(),name:f.name.value.trim(),email:f.email.value.trim(),city:f.city.value.trim(),msg:f.msg.value.trim()};er.textContent="";
if(d.org.length<2||d.city.length<2){er.textContent="Pon el organismo y la ciudad.";return}if(!/^[^\\s@]+@[^\\s@]+\\.[a-z]{2,}$/i.test(d.email)){er.textContent="Revisa el email.";return}if(!f.ok.checked){er.textContent="Marca la casilla de privacidad.";return}
var b=document.getElementById("go");b.disabled=true;fetch("/api/lv/dmo",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(d)}).then(function(r){return r.json()}).then(function(j){b.disabled=false;if(j&&j.ok){f.outerHTML='<p class="ok">Recibido. Te escribimos a '+d.email.replace(/[<>&]/g,"")+' en unos días.</p>'}else er.textContent=j&&j.error==="too_many"?"Demasiados envíos hoy desde esta conexión.":"No se ha podido enviar. Prueba otra vez."}).catch(function(){b.disabled=false;er.textContent="No se ha podido enviar. Prueba otra vez."})};
</script></body></html>`;
}
// U78: /datos para OTAs y empresas de IA. Explica qué se está construyendo; NO promete datos licenciados ni volúmenes (licencia en borrador).
async function lvDatosPage(env) {
  const s = await lvDmoStats(env), N = (x) => Number(x || 0).toLocaleString("en-GB");
  const fecha = s ? new Date(s.at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Linkveo data: GPS-verified, dated hotel and place videos for OTAs and AI teams</title>
<meta name="description" content="For OTAs, travel platforms and AI teams: what Linkveo is building, short videos filmed on site, GPS-verified and dated, tied to an OpenStreetMap place. Get in touch."><link rel="canonical" href="https://linkveo.com/datos">
<style>*{box-sizing:border-box}body{margin:0;font:16px/1.55 Inter,system-ui,sans-serif;color:#1d1d1f;background:#fff}main{max-width:720px;margin:0 auto;padding:28px 20px 56px}h1{font-size:32px;line-height:1.15;margin:8px 0 12px}h2{font-size:21px;margin:30px 0 8px}.e{font-weight:800;color:#c8104b;font-size:14px}.lead{font-size:18px;color:#444}.st{display:flex;gap:10px;flex-wrap:wrap;margin:18px 0 6px}.st div{flex:1 1 150px;background:#f5f5f2;border-radius:14px;padding:14px}.st b{display:block;font-size:26px}.fine{font-size:13px;color:#777}.warn{background:#fff6dc;border-radius:12px;padding:12px 14px}table{border-collapse:collapse;width:100%;font-size:14px}td{border-top:1px solid #eee;padding:7px 6px;vertical-align:top}td:first-child{font-weight:700;white-space:nowrap}form{display:grid;gap:10px;background:#f7f7f4;border-radius:16px;padding:18px;margin-top:10px}label{display:grid;gap:4px;font-size:14px;font-weight:600}input,select,textarea{font:inherit;padding:10px 12px;border:1px solid #ccc;border-radius:10px;width:100%}button{font:inherit;font-weight:800;padding:12px 18px;border:0;border-radius:12px;background:#ff385c;color:#fff;cursor:pointer}.ok{background:#eaffc2;border-radius:12px;padding:14px;font-weight:600}a{color:#c8104b}</style></head>
<body><main><a href="/" style="text-decoration:none;font-weight:800;color:#1d1d1f">● linkveo</a><div class="e" style="margin-top:18px">For OTAs, travel platforms and AI teams</div>
<h1>Real, on-site video of hotels and places, verified and dated</h1>
<p class="lead">Linkveo is building a library of short vertical videos filmed inside hotels, museums and restaurants by travellers who are physically there. Every video is tied to a mapped place and carries where and when it was recorded.</p>
<p class="warn"><b>Where we are:</b> early stage. The video library is just starting and is not available for licensing yet: licensing to third parties depends on the agreement with our creators, which we are still finalising. Live video counts are public on our <a href="/transparencia">transparency page</a>.</p>
${s ? `<div class="st"><div><b>${N(s.places)}</b>places mapped</div><div><b>${N(s.hotels)}</b>places to stay</div><div><b>${N(s.cities)}</b>cities with their own page</div></div><p class="fine">Linkveo map as of ${fecha}, built from OpenStreetMap. These are mapped places, not videos.</p>` : ""}
<h2>What each video record carries</h2>
<table><tr><td>Place</td><td>OpenStreetMap ID, name, category, coordinates</td></tr><tr><td>Location proof</td><td>GPS position at recording, its accuracy and distance to the place (recording is only allowed within 150 m)</td></tr><tr><td>Time</td><td>Recording timestamp; filmed in the app, gallery uploads are not accepted</td></tr><tr><td>Content tags</td><td>What is visible (room, bathroom, pool, view...), from automatic tagging of sample frames</td></tr><tr><td>Review</td><td>Each video is reviewed before going live; sensitive places are excluded and takedown requests are honoured</td></tr></table>
<h2>Possible uses we want to explore with partners</h2>
<ul><li>OTAs and travel sites: an "inside, filmed by a guest" video on property pages.</li><li>AI and search teams: grounded, dated, location-verified visual data about real places, once licensing is in place.</li><li>Research: how places look over time.</li></ul>
<h2>Talk to us</h2>
<form id="f" novalidate><label>Company<input name="org" maxlength="120" required></label><label>Your name<input name="name" maxlength="80"></label><label>Work email<input name="email" type="email" maxlength="190" required></label>
<label>Interest<select name="use"><option value="ota">OTA / travel platform</option><option value="ai">AI / search</option><option value="research">Research</option><option value="other">Other</option></select></label>
<label>Markets or cities (optional)<input name="city" maxlength="80"></label><label>What you need (optional)<textarea name="msg" rows="3" maxlength="800"></textarea></label>
<label style="display:flex;gap:8px;align-items:flex-start;font-weight:400"><input type="checkbox" name="ok" style="width:auto;margin-top:4px"><span>I agree that Linkveo stores these details to reply to me. <a href="/privacidad">Privacy</a></span></label>
<p id="er" role="alert" style="color:#c13515;margin:0;min-height:1em;font-size:14px"></p><button type="submit" id="go">Get in touch</button></form>
<p class="fine" style="margin-top:14px">En español: escríbenos con este mismo formulario.</p>
</main><script>
document.getElementById("f").onsubmit=function(e){e.preventDefault();var f=e.target,er=document.getElementById("er"),d={org:f.org.value.trim(),name:f.name.value.trim(),email:f.email.value.trim(),use:f.use.value,city:f.city.value.trim(),msg:f.msg.value.trim()};er.textContent="";
if(d.org.length<2){er.textContent="Please add your company.";return}if(!/^[^\\s@]+@[^\\s@]+\\.[a-z]{2,}$/i.test(d.email)){er.textContent="Please check the email.";return}if(!f.ok.checked){er.textContent="Please tick the privacy box.";return}
var b=document.getElementById("go");b.disabled=true;fetch("/api/lv/data",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(d)}).then(function(r){return r.json()}).then(function(j){b.disabled=false;if(j&&j.ok){f.outerHTML='<p class="ok">Thanks. We will reply to '+d.email.replace(/[<>&]/g,"")+' within a few days.</p>'}else er.textContent=j&&j.error==="too_many"?"Too many submissions today from this connection.":"Could not send. Please try again."}).catch(function(){b.disabled=false;er.textContent="Could not send. Please try again."})};
</script></body></html>`;
}
// U79: informe por ciudad para hoteles (/informe/<ciudad>), imprimible / guardar como PDF desde el navegador. Solo datos propios y reales:
// alojamientos del mapa, cuántos tienen vídeo, personas distintas que abrieron cada ficha en 30 días (tabla usage, sin datos personales) y
// la oferta por filtro. Las búsquedas por ciudad no se miden: se dice. No se envía a nadie (C: enviar).
async function lvCityReport(env, slug) {
  const c = SEO_CITIES.find((x) => x[0] === slug); if (!c) return null;
  const d = 0.08, B = [c[2] - d, c[2] + d, c[3] - d, c[3] + d], W = "h.cat = 'hotel' AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ?";
  const NV = "(SELECT COUNT(*) FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live')";
  const [tot, top, vid] = await env.DB.batch([
    env.DB.prepare(`SELECT COUNT(*) n, SUM(${NV} > 0) nv FROM lv_hotels h WHERE ${W}`).bind(...B),
    env.DB.prepare(`SELECT h.id, h.name, h.stars, ${NV} nv FROM lv_hotels h WHERE ${W} ORDER BY COALESCE(h.views, 0) DESC, h.name LIMIT 15`).bind(...B),
    env.DB.prepare(`SELECT h.id, h.name, h.stars, ${NV} nv FROM lv_hotels h WHERE ${W} AND ${NV} > 0 ORDER BY nv DESC, h.name LIMIT 15`).bind(...B)
  ]).catch(() => [null, null, null]);
  const T = (tot && tot.results && tot.results[0]) || { n: 0, nv: 0 }, tops = (top && top.results) || [], vids = (vid && vid.results) || [];
  const d0 = new Date(Date.now() - 29 * 864e5).toISOString().slice(0, 10);
  const vw = tops.length ? await env.DB.batch(tops.map((h) => env.DB.prepare("SELECT COUNT(*) n FROM usage WHERE day >= ? AND k >= ? AND k < ?").bind(d0, "lvh:" + h.id + ":", "lvh:" + h.id + ";"))).catch(() => []) : [];
  tops.forEach((h, i) => { h.v30 = (vw[i] && vw[i].results && vw[i].results[0] && vw[i].results[0].n) || 0; });
  return { slug, city: c[1], at: new Date().toISOString(), from: d0, total: T.n || 0, withVideo: T.nv || 0, top: tops, vids, filt: await lvFiltCity(env, slug).catch(() => ({})) };
}
async function lvInformePage(env, slug) {
  const r = await lvCityReport(env, slug); if (!r) return null;
  const E = (x) => String(x == null ? "" : x).replace(/[<>&"]/g, (ch) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[ch])), N = (x) => Number(x || 0).toLocaleString("es-ES");
  const f = (iso) => new Date(iso).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const st = (s) => s ? "★".repeat(Math.max(1, Math.min(5, Math.round(s)))) : "";
  const pct = r.total ? Math.round(r.withVideo * 1000 / r.total) / 10 : 0, anyV = r.top.some((h) => h.v30 > 0);
  const opts = SEO_CITIES.map((c) => `<option value="${c[0]}"${c[0] === slug ? " selected" : ""}>${E(c[1])}</option>`).join("");
  const fl = Object.keys(SEO_FILT).map((k) => `<tr><td>${E(SEO_FILT[k].es[0])}</td><td class="n">${N(r.filt[k])}</td></tr>`).join("");
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Informe Linkveo: hoteles de ${E(r.city)} (${f(r.at)})</title>
<style>*{box-sizing:border-box}body{margin:0;font:15px/1.5 Inter,system-ui,sans-serif;color:#1d1d1f;background:#fff}main{max-width:820px;margin:0 auto;padding:24px 20px 48px}h1{font-size:28px;margin:6px 0 4px}h2{font-size:19px;margin:26px 0 8px;break-after:avoid}.m{color:#666;font-size:13px}.kp{display:flex;gap:10px;flex-wrap:wrap;margin:16px 0}.kp div{flex:1 1 160px;border:1px solid #e5e5e0;border-radius:12px;padding:12px}.kp b{display:block;font-size:24px}table{border-collapse:collapse;width:100%;font-size:14px}th,td{text-align:left;border-bottom:1px solid #eee;padding:6px 6px}th{font-size:12px;color:#666;font-weight:600}td.n,th.n{text-align:right;font-variant-numeric:tabular-nums}.note{background:#fff6dc;border-radius:10px;padding:10px 12px;font-size:14px}.bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:8px 0 0}select,button{font:inherit;padding:8px 10px;border-radius:10px;border:1px solid #ccc;background:#fff}button{background:#1d1d1f;color:#fff;border:0;font-weight:700;cursor:pointer}@media print{.bar{display:none}main{padding:0}body{font-size:12px}a{color:inherit;text-decoration:none}}@page{margin:14mm}</style></head>
<body><main><div class="bar"><select id="c" aria-label="Ciudad">${opts}</select><button id="p" type="button">Imprimir / guardar PDF</button></div>
<div class="m" style="margin-top:14px">● linkveo · informe para hoteles</div><h1>Hoteles de ${E(r.city)} en Linkveo</h1>
<p class="m">Datos propios de linkveo.com a ${f(r.at)}. Zona: unos 9 km alrededor del centro de ${E(r.city)}. Alojamientos sacados de OpenStreetMap.</p>
<div class="kp"><div><b>${N(r.total)}</b>alojamientos en el mapa</div><div><b>${N(r.withVideo)}</b>con vídeo real publicado</div><div><b>${String(pct).replace(".", ",")} %</b>de alojamientos con vídeo</div></div>
${r.withVideo ? "" : `<p class="note">Ningún alojamiento de esta zona tiene todavía vídeo publicado en Linkveo. El primero que lo tenga sale destacado en su ficha y en la página de la ciudad.</p>`}
<h2>Fichas más vistas en Linkveo</h2>
<p class="m">Personas distintas que abrieron la ficha cada día, sumadas del ${f(r.from + "T00:00:00Z")} a hoy (sin robots ni datos personales).${anyV ? "" : " En este periodo todavía no hay visitas registradas en estas fichas."}</p>
${r.top.length ? `<table><tr><th>Alojamiento</th><th></th><th class="n">Vistas 30 días</th><th class="n">Vídeos</th></tr>${r.top.map((h) => `<tr><td>${E(h.name)}</td><td>${st(h.stars)}</td><td class="n">${N(h.v30)}</td><td class="n">${N(h.nv)}</td></tr>`).join("")}</table>` : `<p>No hay alojamientos en el mapa para esta zona.</p>`}
<h2>Competidores con vídeo</h2>
${r.vids.length ? `<table><tr><th>Alojamiento</th><th></th><th class="n">Vídeos publicados</th></tr>${r.vids.map((h) => `<tr><td>${E(h.name)}</td><td>${st(h.stars)}</td><td class="n">${N(h.nv)}</td></tr>`).join("")}</table>` : `<p>Ninguno todavía en esta zona.</p>`}
<h2>Oferta por tipo</h2>
<p class="m">Alojamientos de la zona con ese dato marcado en OpenStreetMap (si un hotel no lo tiene marcado, no cuenta).</p><table>${fl}</table>
<h2>Búsquedas</h2><p>Linkveo aún no mide búsquedas por ciudad, así que este informe no da esa cifra.</p>
<h2>Qué puede hacer tu hotel</h2><ul><li>Reclamar la ficha gratis en linkveo.com/negocios y corregir sus datos.</li><li>Pedir el vídeo que le falta desde el panel: los creadores de la ciudad lo ven en sus misiones.</li><li>Poner el widget gratis en su web.</li></ul>
<p class="m">linkveo.com/informe/${E(r.slug)} · Fuente: base de datos de Linkveo (lv_hotels, lv_videos, usage), ${f(r.at)}.</p>
</main><script>document.getElementById("p").onclick=function(){window.print()};document.getElementById("c").onchange=function(e){location.href="/informe/"+e.target.value};</script></body></html>`;
}
// U83: landings por país para creadores: /graba-y-gana/mexico|argentina|colombia (ES) y /en/film-and-earn/usa (EN).
// Cifras reales del mapa por ciudad (lvEarnRows: sitios en la zona, cuántos con vídeo), con fecha. Ejemplos del 2 % en la moneda de la reserva, sin conversión.
// No se promete que el cobro funcione en el país: se dice cómo se paga (a mano, PayPal o IBAN) y que pregunten antes.
const LV_CC = {
  mexico: { c: "mexico", es: true, loc: "es-MX", name: "México", ex: ["una noche de hotel de 1.500 MXN", "30 MXN"] },
  argentina: { c: "argentina", es: true, loc: "es-AR", name: "Argentina", ex: ["una reserva de 100 USD", "2 USD"] },
  colombia: { c: "colombia", es: true, loc: "es-CO", name: "Colombia", ex: ["una noche de hotel de 400.000 COP", "8.000 COP"] },
  usa: { c: "estados-unidos", es: false, loc: "en-US", name: "the United States", ex: ["a $150 hotel night", "$3"] } };
async function lvCreatorCountryPage(env, key) {
  const K = LV_CC[key]; if (!K || !COUNTRIES[K.c]) return null;
  const es = K.es, cs = COUNTRIES[K.c][2].map((s) => SEO_CITIES.find((c) => c[0] === s)).filter(Boolean);
  // cache 24 h en extras cc:<país> y consultas de una en una (el primer intento en paralelo cargó D1 y el smoke del deploy falló)
  const ck = "cc:" + key, row = await env.DB.prepare("SELECT created_at, json FROM extras WHERE k = ?").bind(ck).first().catch(() => null);
  let cached = null; if (row && Date.now() - Date.parse(row.created_at) < 864e5) { try { cached = JSON.parse(row.json); } catch {} }
  let rows;
  if (cached && cached.rows) rows = cached.rows.map((x) => ({ c: SEO_CITIES.find((c) => c[0] === x.s), r: x.r })).filter((x) => x.c);
  else {
    rows = [];
    for (const c of cs) { const r = await lvEarnRows(env, c).catch(() => null); rows.push({ c, r: r ? { places: r.places, filmed: r.filmed, missions: (r.missions || []).slice(0, 5).map((m) => ({ id: m.id, name: m.name })) } : null }); }
    if (rows.every((x) => x.r)) await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind(ck, new Date().toISOString(), JSON.stringify({ rows: rows.map((x) => ({ s: x.c[0], r: x.r })) })).run().catch(() => {});
  }
  const E = (x) => String(x == null ? "" : x).replace(/[<>&"]/g, (ch) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[ch]));
  const N = (x) => Number(x || 0).toLocaleString(K.loc), at = cached && row ? new Date(row.created_at) : new Date();
  const fecha = at.toLocaleDateString(es ? "es-ES" : "en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const tot = rows.reduce((a, x) => a + (x.r ? x.r.places : 0), 0), vids = rows.reduce((a, x) => a + (x.r ? x.r.filmed : 0), 0);
  const url = es ? `https://linkveo.com/graba-y-gana/${key}` : `https://linkveo.com/en/film-and-earn/${key}`;
  const city = ({ c, r }) => `<div class="cc"><h3><a href="${es ? "" : "/en"}/gana/${c[0]}">${E(es ? c[1] : cityEn(c[1]))}</a></h3>${r ? `<p>${es ? `${N(r.places)} sitios en el mapa, ${N(r.filmed)} con vídeo. ${N(Math.max(0, r.places - r.filmed))} misiones abiertas.` : `${N(r.places)} places on the map, ${N(r.filmed)} with video. ${N(Math.max(0, r.places - r.filmed))} open missions.`}</p>${r.missions && r.missions.length ? `<p class="m">${es ? "Por ejemplo" : "For example"}: ${r.missions.filter((m, i, a) => a.findIndex((o) => o.name === m.name) === i).slice(0, 5).map((m) => `<a href="${es ? "" : "/en"}/hotel/${E(m.id)}">${E(m.name)}</a>`).join(" · ")}</p>` : ""}` : `<p class="m">${es ? "Datos no disponibles ahora." : "Data not available right now."}</p>`}</div>`;
  const T = es ? `Gana dinero grabando hoteles y sitios en ${K.name} · Linkveo` : `Earn money filming hotels and places in the United States · Linkveo`;
  const D = es ? `Graba con tu móvil hoteles, restaurantes y museos sin vídeo en ${K.name} y llévate el 2 % de cada reserva hecha desde tu vídeo. Gratis, sin seguidores.` : `Film hotels, restaurants and museums with no video in the US on your phone and get 2% of every booking made from your video. Free, no followers needed.`;
  const body = es ? `<div class="e">Para creadores en ${E(K.name)}</div><h1>Graba sitios de ${E(K.name)} y gana con cada reserva</h1>
<p class="lead">Elige en el mapa un hotel, restaurante o museo que aún no tenga vídeo, grábalo allí (el GPS lo confirma, a menos de 150 m) y llévate el 2 % de cada reserva que alguien haga desde tu vídeo.</p>
<div class="kp"><div><b>${N(tot)}</b>sitios en el mapa de estas ciudades</div><div><b>${N(vids)}</b>ya tienen vídeo</div></div>
<p class="m">Datos del mapa de Linkveo a ${fecha} (zona de unos 5 km alrededor del centro de cada ciudad, a partir de OpenStreetMap).</p>
<h2>Ciudades</h2>${rows.map(city).join("")}
<h2>Cuánto se gana</h2><p>Un ejemplo para hacer cuentas: si alguien reserva ${E(K.ex[0])} desde tu vídeo, tú te llevas ${E(K.ex[1])} (el 2 %). Es la comisión sobre lo que se reserva, en la moneda de la reserva. No hay sueldo ni mínimo garantizado y muchos vídeos no traen ninguna reserva. <a href="/cuanto-se-gana">Más detalle</a>.</p>
<h2>Cómo se cobra</h2><p>Las comisiones se confirman después de la estancia y se pagan a mano una vez al mes por PayPal o a una cuenta IBAN. Antes de grabar mucho, comprueba que puedes recibir PayPal desde ${E(K.name)}; si no puedes, escríbenos a hola@linkveo.com y lo vemos.</p>
<p><a class="btn" href="/mapa?near=1">📍 Ver misiones cerca de mí</a> <a class="btn g" href="/creadores/empezar">Guía para empezar</a></p>`
    : `<div class="e">For creators in the US</div><h1>Film places in the US and earn on every booking</h1>
<p class="lead">Pick a hotel, restaurant or museum with no video yet on the map, film it there (GPS confirms you are within 150 m) and get 2% of every booking someone makes from your video.</p>
<div class="kp"><div><b>${N(tot)}</b>places on the map in these cities</div><div><b>${N(vids)}</b>already have video</div></div>
<p class="m">Linkveo map data as of ${fecha} (about 5 km around each city centre, from OpenStreetMap).</p>
<h2>Cities</h2>${rows.map(city).join("")}
<h2>How much you earn</h2><p>An example to do the maths: if someone books ${E(K.ex[0])} from your video, you get ${E(K.ex[1])} (2%). It is a commission on what is booked, in the booking's currency. There is no salary or guaranteed minimum, and many videos bring no bookings at all. <a href="/en/cuanto-se-gana">More detail</a>.</p>
<h2>How you get paid</h2><p>Commissions are confirmed after the stay and paid manually once a month by PayPal or to an IBAN account. Before filming a lot, check that you can receive PayPal payments in the US; if not, email hola@linkveo.com first.</p>
<p><a class="btn" href="/en/mapa?near=1">📍 Missions near me</a> <a class="btn g" href="/en/creadores/empezar">Getting started guide</a></p>`;
  return `<!doctype html><html lang="${es ? "es" : "en"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${E(T)}</title><meta name="description" content="${E(D)}"><link rel="canonical" href="${url}"><meta property="og:title" content="${E(T)}"><meta property="og:description" content="${E(D)}"><meta property="og:url" content="${url}"><meta property="og:image" content="https://linkveo.com/og-videos.png">
<style>*{box-sizing:border-box}body{margin:0;font:16px/1.55 Inter,system-ui,sans-serif;color:#1d1d1f;background:#fff}main{max-width:760px;margin:0 auto;padding:24px 20px 56px}h1{font-size:32px;line-height:1.15;margin:8px 0 12px}h2{font-size:21px;margin:30px 0 8px}h3{margin:0 0 4px;font-size:18px}.e{font-weight:800;color:#c8104b;font-size:14px}.lead{font-size:18px;color:#444}.kp{display:flex;gap:10px;flex-wrap:wrap;margin:16px 0 4px}.kp div{flex:1 1 180px;background:#f5f5f2;border-radius:14px;padding:14px}.kp b{display:block;font-size:26px}.m{color:#777;font-size:13px}.cc{border:1px solid #eee;border-radius:14px;padding:12px 14px;margin:10px 0}.cc p{margin:4px 0}.btn{display:inline-block;background:#ff385c;color:#fff;padding:12px 18px;border-radius:12px;text-decoration:none;font-weight:700;margin:6px 6px 0 0}.btn.g{background:#f2f2f2;color:#222}a{color:#c8104b}</style></head>
<body><main><a href="${es ? "/" : "/en/"}" style="text-decoration:none;font-weight:800;color:#1d1d1f">● linkveo</a>${body}</main></body></html>`;
}
// U84: /inversores (noindex). Cifras en directo de D1, consultas de una en una y cache 6 h en extras inv:stats.
async function lvInvStats(env) {
  const row = await env.DB.prepare("SELECT created_at, json FROM extras WHERE k = 'inv:stats'").first().catch(() => null);
  if (row && Date.now() - Date.parse(row.created_at) < 216e5) { try { const j = JSON.parse(row.json); if ("sitesV" in j) return j; } catch {} }
  const q = async (sql) => { const r = await env.DB.prepare(sql).first().catch(() => null); return r || {}; };
  const pl = await q("SELECT COUNT(*) n FROM lv_hotels WHERE cat != 'closed'");
  const v = await q("SELECT COUNT(*) videos, COUNT(DISTINCT user_id) creators, COUNT(DISTINCT hotel_id) filmed FROM lv_videos WHERE status = 'live'");
  const sv = await q("SELECT COUNT(DISTINCT hotel_id) n FROM lv_videos WHERE status = 'live' AND verified = 1");
  const v30 = await q("SELECT COUNT(*) n FROM lv_videos WHERE status = 'live' AND created_at >= datetime('now', '-30 days')");
  const cl = await q("SELECT COUNT(*) n FROM lv_hotels WHERE json_extract(ex, '$.cl') = 1");
  const rq = await q("SELECT COUNT(*) n FROM lv_requests");
  const ld = await q("SELECT COUNT(*) n FROM lv_leads");
  const at = new Date().toISOString();
  const j = { places: pl.n || 0, cities: SEO_CITIES.length, videos: v.videos || 0, creators: v.creators || 0, filmed: v.filmed || 0, sitesV: sv.n || 0, v30: v30.n || 0, claimed: cl.n || 0, requests: rq.n || 0, leads: ld.n || 0, at };
  await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES ('inv:stats', ?, ?)").bind(at, JSON.stringify(j)).run().catch(() => {});
  return j;
}
async function lvInvestorPage(env) {
  const s = await lvInvStats(env), N = (x) => Number(x || 0).toLocaleString("es-ES");
  const fecha = new Date(s.at).toLocaleString("es-ES", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC" }) + " UTC";
  const M = [["sitesV", "⭐ sitios con vídeo verificado (GPS y fecha)"], ["places", "sitios en el mapa"], ["cities", "ciudades con guía propia"], ["videos", "vídeos publicados"], ["filmed", "sitios grabados por dentro"], ["creators", "creadores con al menos un vídeo"], ["v30", "vídeos en los últimos 30 días"], ["claimed", "negocios que han verificado su ficha"], ["requests", "solicitudes de vídeo de usuarios"], ["leads", "contactos de negocio (hoteles, destinos, datos)"]];
  const cards = M.map(([k, l]) => `<div><b>${N(s[k])}</b>${l}</div>`).join("");
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Linkveo · inversores</title>
<style>*{box-sizing:border-box}body{margin:0;font:16px/1.55 Inter,system-ui,sans-serif;color:#1d1d1f;background:#fff}main{max-width:760px;margin:0 auto;padding:28px 20px 56px}h1{font-size:32px;line-height:1.15;margin:8px 0 12px}h2{font-size:21px;margin:30px 0 8px}.e{font-weight:800;color:#c8104b;font-size:14px}.lead{font-size:18px;color:#444}.st{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px;margin:18px 0 6px}.st div{background:#f5f5f2;border-radius:14px;padding:14px}.st b{display:block;font-size:26px}.fine{font-size:13px;color:#777}.warn{background:#fff6dc;border-radius:12px;padding:12px 14px}li{margin:6px 0}a{color:#c8104b}</style></head>
<body><main><a href="/" style="text-decoration:none;font-weight:800;color:#1d1d1f">● linkveo</a><div class="e" style="margin-top:18px">Para inversores</div>
<h1>Vídeo real, grabado in situ, de cada hotel y sitio del mundo</h1>
<p class="lead">Linkveo paga a viajeros por grabar vídeos cortos verificados por GPS dentro de hoteles, museos y restaurantes. El viajero cobra una parte de las reservas que genera su vídeo; el que reserva ve el sitio de verdad antes de pagar.</p>
<h2>Métricas en directo</h2>
<div class="st">${cards}</div>
<p class="fine">Datos de la base de datos de Linkveo a ${fecha}, sin redondear ni proyectar. Se recalculan cada 6 horas. Lo que está a 0 está a 0.</p>
${s.videos ? "" : `<p class="warn"><b>Dónde estamos:</b> el producto está construido y en producción, el mapa está cargado, pero todavía no hay vídeos publicados. La siguiente fase es captar los primeros creadores y medir conversión a reserva.</p>`}
<h2>Tesis</h2>
<ul>
<li><b>Las fotos de los hoteles no son de fiar.</b> Están retocadas o son de hace años. Un vídeo grabado hoy, con GPS y fecha, responde a la pregunta que de verdad se hace quien reserva.</li>
<li><b>La oferta se crea sola.</b> Cada viajero ya está en el sitio con un móvil. Linkveo le da una misión y una comisión por reserva, sin coste fijo por vídeo.</li>
<li><b>Ingresos por afiliación desde el primer vídeo.</b> Las reservas pasan por partners de reserva con comisión; Linkveo reparte una parte con el creador.</li>
<li><b>El archivo crece en valor.</b> Vídeos verificados, fechados y atados a un sitio del mapa sirven a agencias online, destinos y equipos de IA, si los creadores lo aceptan.</li>
<li><b>Producto ya funcionando.</b> App web, mapa, misiones, solicitudes de vídeo, páginas por ciudad y por país, en seis idiomas.</li>
</ul>
<h2>Riesgos que vemos</h2>
<ul><li>Arranque de creadores: sin vídeos no hay reservas que medir.</li><li>Dependencia de los programas de afiliación de los partners de reserva.</li><li>Calidad y moderación del contenido grabado por usuarios.</li></ul>
<h2>Contacto</h2>
<p>Escribe a <a href="mailto:hola@linkveo.com?subject=Inversores">hola@linkveo.com</a>. Cifras públicas también en <a href="/transparencia">transparencia</a>.</p>
</main></body></html>`;
}
// U88: previsión simple. Ritmo = vídeos live y creadores nuevos (primer vídeo live) de los últimos 28 días / 4 por semana. Sin ritmo no hay fecha.
async function lvForecast(env) {
  const r = await env.DB.prepare("SELECT (SELECT COUNT(*) FROM lv_videos WHERE status = 'live') vt, (SELECT COUNT(DISTINCT user_id) FROM lv_videos WHERE status = 'live') ct, (SELECT COUNT(*) FROM lv_videos WHERE status = 'live' AND julianday(created_at) >= julianday('now', '-28 days')) v28, (SELECT COUNT(*) FROM (SELECT MIN(created_at) f FROM lv_videos WHERE status = 'live' GROUP BY user_id) WHERE julianday(f) >= julianday('now', '-28 days')) c28").first().catch(() => null) || {};
  const one = (total, last28, goal, minN) => {
    total = total || 0; last28 = last28 || 0;
    const rate = Math.round(last28 / 4 * 10) / 10;
    if (total >= goal) return { goal, total, rate, done: true };
    if (!last28) return { goal, total, rate: 0, weeks: null, date: null, low: true };
    const weeks = Math.ceil((goal - total) / (last28 / 4));
    return { goal, total, rate, weeks, date: new Date(Date.now() + weeks * 7 * 864e5).toISOString().slice(0, 10), low: last28 < minN };
  };
  return { at: new Date().toISOString(), videos: one(r.vt, r.v28, 1000, 5), creators: one(r.ct, r.c28, 100, 3) };
}
const lvForecastTxt = (x, what) => x.done ? `${what}: objetivo de ${x.goal} ya alcanzado (${x.total})` : !x.weeks ? `${what}: ${x.total} de ${x.goal}, sin ritmo todavía: no se puede estimar` : `${what}: ${x.total} de ${x.goal}, a ${x.rate} por semana, unas ${x.weeks} semanas (hacia el ${x.date})${x.low ? ", estimación poco fiable (pocos datos)" : ""}`;
// U94: historial de disponibilidad. Una muestra por hora (cron) en lv_uptime; se guardan 90 días (solo se borran muestras de esta tabla).
const LV_UP_SQL = "CREATE TABLE IF NOT EXISTS lv_uptime (at TEXT PRIMARY KEY, ok INTEGER, db INTEGER, r2 INTEGER, db_ms INTEGER)";
async function lvUptimeSample(env) {
  await env.DB.prepare(LV_UP_SQL).run().catch(() => {});
  const t0 = Date.now(); let db = 0, r2 = 0;
  try { await env.DB.prepare("SELECT 1").first(); db = 1; } catch {}
  const ms = Date.now() - t0;
  try { r2 = env.VIDEOS && (await env.VIDEOS.list({ limit: 1 })) != null ? 1 : 0; } catch {}
  const at = new Date().toISOString().slice(0, 16);
  await env.DB.prepare("INSERT OR REPLACE INTO lv_uptime (at, ok, db, r2, db_ms) VALUES (?, ?, ?, ?, ?)").bind(at, db && r2 ? 1 : 0, db, r2, ms).run().catch(() => {});
  await env.DB.prepare("DELETE FROM lv_uptime WHERE at < ?").bind(new Date(Date.now() - 90 * 864e5).toISOString().slice(0, 16)).run().catch(() => {});
  return { at, ok: !!(db && r2), db: !!db, r2: !!r2, ms };
}
async function lvUptime(env) {
  await env.DB.prepare(LV_UP_SQL).run().catch(() => {});
  const win = async (days) => { const r = await env.DB.prepare("SELECT COUNT(*) n, SUM(ok) ok, ROUND(AVG(db_ms)) ms FROM lv_uptime WHERE at >= ?").bind(new Date(Date.now() - days * 864e5).toISOString().slice(0, 16)).first().catch(() => null) || {}; const n = r.n || 0; return { n, ok: r.ok || 0, pct: n ? Math.round((r.ok || 0) * 10000 / n) / 100 : null, ms: r.ms == null ? null : r.ms }; };
  const d1 = await win(1), d7 = await win(7), d30 = await win(30);
  const first = await env.DB.prepare("SELECT MIN(at) t FROM lv_uptime").first().catch(() => null);
  const inc = ((await env.DB.prepare("SELECT at, db, r2, db_ms FROM lv_uptime WHERE ok = 0 ORDER BY at DESC LIMIT 20").all().catch(() => ({ results: [] }))).results || []);
  return { since: first && first.t ? first.t : null, d1, d7, d30, incidents: inc, at: new Date().toISOString() };
}
// U95: email "un sitio cerca de ti no tiene vídeo" a creadores inactivos (con al menos un vídeo publicado y el último hace más de 21 días).
// APAGADO: solo envía si existe extras k = 'near:on' (se enciende desde /api/lv/admin/near confirmando el número de candidatos).
// Tope 50 al día, una vez cada 14 días por persona, respeta las bajas (lvMail). La vista previa no envía nada.
async function lvNearCandidates(env, lim = 200) {
  const rs = (await env.DB.prepare(`SELECT u.id, u.email, u.name, u.handle, u.lang, MAX(v.created_at) last,
      (SELECT h.lat FROM lv_videos v2 JOIN lv_hotels h ON h.id = v2.hotel_id WHERE v2.user_id = u.id AND v2.status = 'live' ORDER BY v2.created_at DESC LIMIT 1) lat,
      (SELECT h.lng FROM lv_videos v2 JOIN lv_hotels h ON h.id = v2.hotel_id WHERE v2.user_id = u.id AND v2.status = 'live' ORDER BY v2.created_at DESC LIMIT 1) lng
    FROM users u JOIN lv_videos v ON v.user_id = u.id AND v.status = 'live'
    WHERE u.email IS NOT NULL AND u.email_verified = 1
      AND NOT EXISTS (SELECT 1 FROM extras x WHERE x.k = 'near:' || u.id AND x.created_at >= ?)
    GROUP BY u.id HAVING MAX(v.created_at) < ? ORDER BY last DESC LIMIT ?`).bind(new Date(Date.now() - 14 * 864e5).toISOString(), new Date(Date.now() - 21 * 864e5).toISOString(), lim).all().catch(() => ({ results: [] }))).results || [];
  const out = [];
  for (const r of rs) {
    if (r.lat == null || r.lng == null || await isUnsub(env, r.email)) continue;
    const d = 0.03, h = await env.DB.prepare(`SELECT id, name, city, lat, lng, cat FROM lv_hotels WHERE lat BETWEEN ? AND ? AND lng BETWEEN ? AND ? AND COALESCE(cat, 'hotel') != 'closed'
        AND COALESCE(json_extract(ex, '$.nr'), 0) = 0 AND NOT EXISTS (SELECT 1 FROM lv_videos v WHERE v.hotel_id = lv_hotels.id AND v.status = 'live')
        ORDER BY (lat - ?) * (lat - ?) + (lng - ?) * (lng - ?) LIMIT 1`).bind(r.lat - d, r.lat + d, r.lng - d, r.lng + d, r.lat, r.lat, r.lng, r.lng).first().catch(() => null);
    if (h) out.push({ ...r, place: { ...h, m: Math.round(haversine(r.lat, r.lng, h.lat, h.lng)) } });
  }
  return out;
}
function lvNearMail(en, name, p) {
  const n = escAttr(name || ""), pn = escAttr(p.name), city = p.city ? escAttr(p.city) : "", dist = p.m < 1000 ? `${p.m} m` : `${(p.m / 1000).toFixed(1).replace(".", en ? "." : ",")} km`;
  const url = `https://linkveo.com/hotel/${p.id}`;
  const subj = en ? `${p.name} is ${dist} from your last video and has no video yet` : `${p.name} está a ${dist} de tu último vídeo y aún no tiene vídeo`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#222;max-width:520px"><p>${en ? "Hi" : "Hola"} ${n},</p>
<p>${en ? `<b>${pn}</b>${city ? " (" + city + ")" : ""} is ${dist} from the last place you filmed and nobody has filmed it yet.` : `<b>${pn}</b>${city ? " (" + city + ")" : ""} está a ${dist} del último sitio que grabaste y todavía nadie lo ha grabado.`}</p>
<p>${en ? "The first video of a place gets double points, and you earn 2 % of every booking made from your video." : "El primer vídeo de un sitio da el doble de puntos, y te llevas el 2 % de cada reserva que se haga desde tu vídeo."}</p>
<p style="margin:18px 0"><a href="${url}" style="display:inline-block;background:#0b0b0c;color:#fff;text-decoration:none;font-weight:700;padding:14px 20px;border-radius:12px">${en ? "See the place" : "Ver el sitio"}</a></p>
<p style="font-size:13px;color:#666">${en ? "You get this at most once every two weeks." : "Este aviso te llega como mucho una vez cada dos semanas."}</p></div>`;
  const text = (en ? `Hi ${name || ""},\n${p.name} is ${dist} from your last video and has no video yet.\n` : `Hola ${name || ""},\n${p.name} está a ${dist} de tu último vídeo y aún no tiene vídeo.\n`) + url;
  return { subj, html, text };
}
async function lvNearRun(env) {
  const on = await env.DB.prepare("SELECT 1 FROM extras WHERE k = 'near:on'").first().catch(() => null);
  if (!on) return { off: true };
  let sent = 0;
  for (const r of await lvNearCandidates(env, 80)) {
    if (sent >= 50) break;
    const m = lvNearMail(r.lang === "en", r.name || r.handle, r.place);
    if (await lvMail(env, r.email, m.subj, m.html)) { await lvPushSend(env, r.id, { t: m.subj, b: r.place.name || "", u: "/hotel/" + r.place.id }).catch(() => 0); await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("near:" + r.id, new Date().toISOString(), JSON.stringify({ h: r.place.id })).run(); sent++; }
  }
  return { sent };
}
async function lvNearAdmin(req, env) {
  if (!isAdmin(req, env)) return new Response(JSON.stringify({ error: "forbidden" }), { status: 403, headers: { "content-type": "application/json" } });
  const st = await env.DB.prepare("SELECT created_at FROM extras WHERE k = 'near:on'").first().catch(() => null);
  const c = await lvNearCandidates(env); let on = !!st;
  if (req.method === "POST") {
    const b = await req.json().catch(() => ({})); on = !!b.on;
    if (b.on) { if (Number(b.confirm) !== c.length) return new Response(JSON.stringify({ error: "confirm", total: c.length }), { status: 409, headers: { "content-type": "application/json" } });
      await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES ('near:on', ?, ?)").bind(new Date().toISOString(), JSON.stringify({ confirmed: c.length })).run(); }
    else await env.DB.prepare("DELETE FROM extras WHERE k = 'near:on'").run();
  }
  const sentN = await env.DB.prepare("SELECT COUNT(*) n FROM extras WHERE k LIKE 'near:%' AND k != 'near:on'").first().catch(() => ({ n: 0 }));
  const preview = c.slice(0, 5).map((r) => ({ to: r.email, user: r.handle, last: r.last, place: r.place, ...lvNearMail(r.lang === "en", r.name || r.handle, r.place) }));
  return new Response(JSON.stringify({ on, since: st ? st.created_at : null, total: c.length, sent: sentN ? sentN.n : 0, preview }), { status: 200, headers: { "content-type": "application/json", "cache-control": "no-store" } });
}
// U96 (C, apagado): avisos push del navegador (vídeo aprobado, sitio cerca). Sin VAPID_PUBLIC y VAPID_PRIVATE no se guarda ni se envía nada.
// El aviso va vacío (sin cifrar contenido): el service worker pide el texto a /api/lv/push/last con la sesión del usuario.
const LV_PUSH_SQL = "CREATE TABLE IF NOT EXISTS lv_push (endpoint TEXT PRIMARY KEY, user_id TEXT, created_at TEXT, fails INTEGER DEFAULT 0)";
const LV_PUSH_RE = /^https:\/\/(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|web\.push\.apple\.com|[a-z0-9-]+\.notify\.windows\.com)\/[^\s]{8,600}$/;
const lvPushOn = (env) => !!(env.VAPID_PUBLIC && env.VAPID_PRIVATE);
const lvB64u = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const lvUb64 = (s) => { s = String(s).replace(/-/g, "+").replace(/_/g, "/"); return Uint8Array.from(atob(s + "===".slice((s.length + 3) % 4)), (c) => c.charCodeAt(0)); };
async function lvVapidJwt(env, aud) {
  const pub = lvUb64(env.VAPID_PUBLIC);
  const k = await crypto.subtle.importKey("jwk", { kty: "EC", crv: "P-256", x: lvB64u(pub.slice(1, 33)), y: lvB64u(pub.slice(33, 65)), d: env.VAPID_PRIVATE, ext: true }, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const enc = (o) => lvB64u(new TextEncoder().encode(JSON.stringify(o)));
  const un = enc({ typ: "JWT", alg: "ES256" }) + "." + enc({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: "mailto:hello@linkveo.com" });
  return un + "." + lvB64u(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, k, new TextEncoder().encode(un)));
}
async function lvPushSend(env, uid, msg) {
  if (!lvPushOn(env) || !uid) return 0;
  await env.DB.prepare(LV_PUSH_SQL).run().catch(() => {});
  const subs = (await env.DB.prepare("SELECT endpoint FROM lv_push WHERE user_id = ? AND fails < 3 LIMIT 5").bind(uid).all().catch(() => ({ results: [] }))).results || [];
  if (!subs.length) return 0;
  await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("pl:" + uid, new Date().toISOString(), JSON.stringify(msg)).run();
  let n = 0;
  for (const s of subs) {
    try {
      const jwt = await lvVapidJwt(env, new URL(s.endpoint).origin);
      const r = await fetch(s.endpoint, { method: "POST", headers: { TTL: "86400", Urgency: "normal", Authorization: `vapid t=${jwt}, k=${env.VAPID_PUBLIC}`, "content-length": "0" } });
      if (r.ok) n++; else if (r.status === 404 || r.status === 410) await env.DB.prepare("UPDATE lv_push SET fails = 3 WHERE endpoint = ?").bind(s.endpoint).run();
    } catch {}
  }
  return n;
}
async function lvPushVideo(env, vid) {
  if (!lvPushOn(env)) return 0;
  const v = await env.DB.prepare("SELECT v.id, v.user_id, h.name, u.lang FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id JOIN users u ON u.id = v.user_id WHERE v.id = ?").bind(vid).first().catch(() => null);
  if (!v) return 0;
  const en = v.lang === "en";
  return lvPushSend(env, v.user_id, { t: en ? "Your video is live" : "Tu vídeo ya está publicado", b: v.name || "", u: "/v/" + v.id });
}
// U97 (C, apagado): resumen mensual del creador (día 1) con sus cifras reales del mes anterior y enlace a su mapa de conquistas (/c/<handle>#conq).
// Solo se cuentan cosas medibles por mes (vídeos, sitios, ciudades nuevas, clics, reservas); las vistas solo como total. Lo que es 0 no sale; si el mes entero es 0, no se envía.
function lvMonthRange(ym) { const [y, mo] = String(ym).split("-").map(Number); const a = new Date(Date.UTC(y, mo - 1, 1)), b = new Date(Date.UTC(y, mo, 1)); return { ym: a.toISOString().slice(0, 7), from: a.toISOString(), to: b.toISOString() }; }
function lvPrevMonth(ym) { if (/^\d{4}-\d{2}$/.test(String(ym || ""))) return lvMonthRange(ym); const d = new Date(); return lvMonthRange(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - 1, 1)).toISOString().slice(0, 7)); }
async function lvMonthStats(env, uid, m) {
  const one = (sql, ...b) => env.DB.prepare(sql).bind(...b).first().catch(() => null);
  const [v, nc, ck, bk, tot] = await Promise.all([
    one("SELECT COUNT(*) n, COUNT(DISTINCT hotel_id) s FROM lv_videos WHERE user_id = ? AND status = 'live' AND created_at >= ? AND created_at < ?", uid, m.from, m.to),
    one("SELECT COUNT(DISTINCT h.city) n FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.user_id = ? AND v.status = 'live' AND v.created_at >= ? AND v.created_at < ? AND COALESCE(h.city, '') != '' AND NOT EXISTS (SELECT 1 FROM lv_videos w JOIN lv_hotels g ON g.id = w.hotel_id WHERE w.user_id = v.user_id AND w.status = 'live' AND w.created_at < ? AND g.city = h.city)", uid, m.from, m.to, m.from),
    one("SELECT COUNT(*) n FROM lv_clicks c JOIN lv_videos v ON v.id = c.video_id WHERE v.user_id = ? AND c.day >= ? AND c.day < ?", uid, m.from.slice(0, 10), m.to.slice(0, 10)),
    one("SELECT COUNT(*) n FROM lv_bookings b JOIN lv_videos v ON v.id = b.video_id WHERE v.user_id = ? AND b.created_at >= ? AND b.created_at < ?", uid, m.from, m.to),
    one("SELECT COALESCE(SUM(views), 0) views, COUNT(DISTINCT hotel_id) sites FROM lv_videos WHERE user_id = ? AND status = 'live'", uid),
  ]);
  const n = (r, k = "n") => (r && r[k]) || 0;
  return { vids: n(v), sites: n(v, "s"), newCities: n(nc), clicks: n(ck), books: n(bk), views: n(tot, "views"), totalSites: n(tot, "sites") };
}
async function lvMonthlyCandidates(env, m, lim = 300) {
  const rs = (await env.DB.prepare(`SELECT u.id, u.email, u.name, u.handle, u.lang FROM users u WHERE u.email IS NOT NULL AND u.email_verified = 1 AND u.handle IS NOT NULL
    AND EXISTS (SELECT 1 FROM lv_videos v WHERE v.user_id = u.id AND v.status = 'live') AND NOT EXISTS (SELECT 1 FROM extras x WHERE x.k = 'monthly:' || u.id || ':' || ?) LIMIT ?`).bind(m.ym, lim).all().catch(() => ({ results: [] }))).results || [];
  const out = [];
  for (const r of rs) {
    if (await isUnsub(env, r.email)) continue;
    const st = await lvMonthStats(env, r.id, m);
    if (st.vids + st.clicks + st.books > 0) out.push({ ...r, st });
  }
  return out;
}
function lvMonthlyMail(en, name, handle, ym, s) {
  const MES = en ? ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] : ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const mon = MES[Number(ym.slice(5, 7)) - 1] + " " + ym.slice(0, 4);
  const nf = (x) => Number(x).toLocaleString(en ? "en-GB" : "es-ES");
  const L = [[s.vids, en ? "videos published" : "vídeos publicados"], [s.sites, en ? "places filmed" : "sitios grabados"], [s.newCities, en ? "new cities" : "ciudades nuevas"], [s.clicks, en ? "clicks to book from your videos" : "clics para reservar desde tus vídeos"], [s.books, en ? "bookings" : "reservas"]].filter(([v]) => v > 0);
  const url = `https://linkveo.com/c/${handle}#conq`;
  const subj = en ? `Your ${mon} on Linkveo` : `Tu ${mon} en Linkveo`;
  const tot = en ? `In total you have conquered ${nf(s.totalSites)} ${s.totalSites === 1 ? "place" : "places"}${s.views > 0 ? ` and your videos have ${nf(s.views)} views` : ""}.` : `En total llevas ${nf(s.totalSites)} ${s.totalSites === 1 ? "sitio conquistado" : "sitios conquistados"}${s.views > 0 ? ` y tus vídeos suman ${nf(s.views)} vistas` : ""}.`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#222;max-width:520px"><p>${en ? "Hi" : "Hola"} ${escAttr(name || handle)},</p>
<p>${en ? `This is your ${mon} on Linkveo:` : `Esto es tu ${mon} en Linkveo:`}</p><ul>${L.map(([v, l]) => `<li><b>${nf(v)}</b> ${l}</li>`).join("")}</ul><p>${tot}</p>
<p style="margin:18px 0"><a href="${url}" style="display:inline-block;background:#0b0b0c;color:#fff;text-decoration:none;font-weight:700;padding:14px 20px;border-radius:12px">${en ? "See my conquest map" : "Ver mi mapa de conquistas"}</a></p>
<p style="font-size:13px;color:#666">${en ? "You get this once a month, only if you had activity." : "Te llega una vez al mes y solo si has tenido actividad."}</p></div>`;
  const text = `${subj}\n` + L.map(([v, l]) => `${nf(v)} ${l}`).join("\n") + `\n${tot}\n${url}`;
  return { subj, html, text };
}
async function lvMonthlyRun(env, ym) {
  const on = await env.DB.prepare("SELECT 1 FROM extras WHERE k = 'monthly:on'").first().catch(() => null);
  if (!on) return { off: true };
  const m = lvPrevMonth(ym); let sent = 0;
  for (const r of await lvMonthlyCandidates(env, m, 150)) {
    if (sent >= 100) break;
    const ml = lvMonthlyMail(r.lang === "en", r.name, r.handle, m.ym, r.st);
    if (await lvMail(env, r.email, ml.subj, ml.html)) { await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("monthly:" + r.id + ":" + m.ym, new Date().toISOString(), JSON.stringify(r.st)).run(); sent++; }
  }
  return { sent, month: m.ym };
}
async function lvMonthlyAdmin(req, env) {
  if (!isAdmin(req, env)) return new Response(JSON.stringify({ error: "forbidden" }), { status: 403, headers: { "content-type": "application/json" } });
  const m = lvPrevMonth(new URL(req.url).searchParams.get("m"));
  const st = await env.DB.prepare("SELECT created_at FROM extras WHERE k = 'monthly:on'").first().catch(() => null);
  const c = await lvMonthlyCandidates(env, m); let on = !!st;
  if (req.method === "POST") {
    const b = await req.json().catch(() => ({})); on = !!b.on;
    if (b.on) { if (Number(b.confirm) !== c.length) return new Response(JSON.stringify({ error: "confirm", total: c.length }), { status: 409, headers: { "content-type": "application/json" } });
      await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES ('monthly:on', ?, ?)").bind(new Date().toISOString(), JSON.stringify({ confirmed: c.length })).run(); }
    else await env.DB.prepare("DELETE FROM extras WHERE k = 'monthly:on'").run();
  }
  const preview = c.slice(0, 5).map((r) => ({ to: r.email, user: r.handle, stats: r.st, ...lvMonthlyMail(r.lang === "en", r.name, r.handle, m.ym, r.st) }));
  return new Response(JSON.stringify({ on, since: st ? st.created_at : null, month: m.ym, total: c.length, preview }), { status: 200, headers: { "content-type": "application/json", "cache-control": "no-store" } });
}
// U98: reto del fin de semana por ciudad (sábado 00:00 a lunes 00:00 UTC): grabar 3 sitios sin vídeo. Solo cuentan vídeos publicados,
// verificados por GPS y primeros de su sitio, grabados dentro del finde. Sin premios en dinero: el reto es el ranking.
const LV_WK_GOAL = 3;
function lvWeekend(now = new Date()) {
  const d = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()), dow = now.getUTCDay();
  const sat = d - (dow === 6 ? 0 : dow === 0 ? 1 : dow - 6) * 864e5;
  return { from: new Date(sat).toISOString(), to: new Date(sat + 2 * 864e5).toISOString(), live: dow === 6 || dow === 0 };
}
async function lvWeekendRank(env, w, city, lim = 20) {
  const rs = (await env.DB.prepare(`SELECT u.handle, u.name, COUNT(DISTINCT CASE WHEN v.first = 1 THEN v.hotel_id END) firsts, COUNT(DISTINCT v.hotel_id) sites, MIN(v.created_at) t0
    FROM lv_videos v JOIN users u ON u.id = v.user_id JOIN lv_hotels h ON h.id = v.hotel_id
    WHERE v.status = 'live' AND v.verified = 1 AND v.created_at >= ? AND v.created_at < ?${city ? " AND h.city = ?" : ""} AND u.handle IS NOT NULL
    GROUP BY u.id HAVING firsts > 0 ORDER BY firsts DESC, sites DESC, t0 ASC LIMIT ?`).bind(w.from, w.to, ...(city ? [city] : []), lim).all().catch(() => ({ results: [] }))).results || [];
  return rs.map((r) => ({ handle: r.handle, name: r.name || r.handle, firsts: r.firsts, sites: r.sites, done: r.firsts >= LV_WK_GOAL }));
}
async function lvWeekendApi(env, city) {
  const w = lvWeekend(), prev = { from: new Date(Date.parse(w.from) - 7 * 864e5).toISOString(), to: w.from };
  const cities = (await env.DB.prepare(`SELECT h.city, COUNT(DISTINCT v.user_id) n FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.status = 'live' AND v.verified = 1 AND v.first = 1 AND v.created_at >= ? AND v.created_at < ? AND COALESCE(h.city, '') != '' GROUP BY h.city ORDER BY n DESC LIMIT 12`).bind(w.from, w.to).all().catch(() => ({ results: [] }))).results || [];
  return { goal: LV_WK_GOAL, from: w.from, to: w.to, live: w.live, city: city || null, rank: await lvWeekendRank(env, w, city), cities, last: (await lvWeekendRank(env, prev, city, 3)) };
}
// U13: embajadores = usuarios cuyos invitados publican vídeos. Orden: invitados activos, luego vídeos traídos.
async function lvAmbassadors(env, c, lim) {
  const d = 0.05, geo = c ? " AND h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ?" : "";
  const st = env.DB.prepare(`SELECT a.handle, COUNT(DISTINCT r.id) active, COUNT(v.id) videos, (SELECT COUNT(*) FROM users z WHERE z.ref_by = a.id) invited
    FROM users a JOIN users r ON r.ref_by = a.id JOIN lv_videos v ON v.user_id = r.id AND v.status = 'live' JOIN lv_hotels h ON h.id = v.hotel_id
    WHERE a.handle IS NOT NULL${geo} GROUP BY a.id ORDER BY active DESC, videos DESC LIMIT ?`);
  const rows = (await (c ? st.bind(c[2] - d, c[2] + d, c[3] - d, c[3] + d, lim) : st.bind(lim)).all()).results || [];
  return rows.map((r) => ({ handle: r.handle, invited: r.invited || 0, active: r.active || 0, videos: r.videos || 0 }));
}
// Feed RSS de vídeos nuevos (v16.1): /feed.xml (es) y /en/feed.xml
async function lvFeed(env, en) {
  const rows = (await env.DB.prepare("SELECT v.id, v.thumb_key, v.created_at, h.name, h.city, h.id hid, u.handle FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id JOIN users u ON u.id = v.user_id WHERE v.status = 'live' ORDER BY v.created_at DESC LIMIT 40").all().catch(() => ({ results: [] }))).results || [];
  const x = (t) => String(t == null ? "" : t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const base = en ? "https://linkveo.com/en" : "https://linkveo.com";
  const items = rows.map((r) => `<item><title>${x(r.name)}${r.city ? ", " + x(r.city) : ""}${en ? " inside" : " por dentro"}</title><link>${base}/v/${x(r.id)}</link><guid isPermaLink="true">https://linkveo.com/v/${x(r.id)}</guid><pubDate>${new Date(r.created_at || Date.now()).toUTCString()}</pubDate><description>${x((en ? "Real video of " : "Vídeo real de ") + r.name + (r.city ? ", " + r.city : "") + (en ? " filmed on site by @" : " grabado en el sitio por @") + r.handle)}</description>${r.thumb_key ? `<enclosure url="https://linkveo.com/media/${x(r.thumb_key)}" type="image/jpeg" length="0"/>` : ""}</item>`).join("");
  const last = rows[0] ? new Date(rows[0].created_at).toUTCString() : new Date().toUTCString();
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Linkveo${en ? ": new videos" : ": vídeos nuevos"}</title><link>${base}/</link><atom:link href="${base}/feed.xml" rel="self" type="application/rss+xml"/><description>${en ? "Hotels, restaurants and places filmed inside by real travelers" : "Hoteles, restaurantes y planes grabados por dentro por viajeros reales"}</description><language>${en ? "en" : "es"}</language><lastBuildDate>${last}</lastBuildDate>${items}</channel></rss>`, { headers: { "content-type": "application/rss+xml; charset=utf-8", "cache-control": "public, max-age=1800" } });
}
async function lvVideoSitemap(env) {
  const rows = (await env.DB.prepare("SELECT v.id, v.r2_key, v.thumb_key, v.created_at, v.dur, h.name, h.city, u.handle FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id JOIN users u ON u.id = v.user_id WHERE v.status = 'live' AND v.thumb_key IS NOT NULL ORDER BY v.created_at DESC LIMIT 20000").all()).results || [];
  const x = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const body = rows.map((r) => `<url><loc>https://linkveo.com/v/${r.id}</loc><video:video><video:thumbnail_loc>https://linkveo.com/media/${x(r.thumb_key)}</video:thumbnail_loc><video:title>${x(r.name)} por dentro</video:title><video:description>${x(`Vídeo real de ${r.name}${r.city ? ", " + r.city : ""} grabado por @${r.handle}`)}</video:description><video:content_loc>https://linkveo.com/media/${x(r.r2_key)}</video:content_loc>${r.dur ? `<video:duration>${Math.round(r.dur)}</video:duration>` : ""}<video:publication_date>${r.created_at}</video:publication_date></video:video></url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">${body}</urlset>`, { headers: { "content-type": "application/xml", "cache-control": "public, max-age=3600" } });
}

// Vídeo para insertar en otras webs (/e/:id)
async function lvEmbed(env, vid) {
  const v = await env.DB.prepare("SELECT v.id, v.r2_key, v.thumb_key, h.name, h.city, u.handle FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id JOIN users u ON u.id = v.user_id WHERE v.id = ? AND v.status = 'live'").bind(vid).first();
  if (!v) return new Response("Not found", { status: 404 });
  const e = escAttr;
  return new Response(`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(v.name)} · Linkveo</title>
<style>html,body{margin:0;height:100%;background:#000;font:600 14px Inter,system-ui,sans-serif;color:#fff}video{width:100%;height:100%;object-fit:cover}.b{position:absolute;left:0;right:0;bottom:0;padding:14px;background:linear-gradient(transparent,rgba(0,0,0,.8));display:flex;gap:8px;align-items:center}.b span{flex:1;min-width:0}.b small{display:block;opacity:.75;font-weight:500}a{background:#d4ff3a;color:#0b0b0c;text-decoration:none;font-weight:800;border-radius:10px;padding:10px 12px;white-space:nowrap}</style></head>
<body><video src="/media/${e(v.r2_key)}" ${v.thumb_key ? `poster="/media/${e(v.thumb_key)}"` : ""} playsinline muted autoplay loop controls></video><div class="b"><span>${e(v.name)}<small>${e(v.city || "")} · @${e(v.handle)} · linkveo</small></span><a href="https://linkveo.com/go/${v.id}" target="_blank" rel="sponsored noopener">Reservar</a></div></body></html>`,
    { headers: { "content-security-policy": "frame-ancestors *", "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=600" } });
}

// Widget para la web del negocio (v12.2): <iframe src="https://linkveo.com/w/n123"> con sus vídeos y botón a la ficha
// U24: widget para blogs. f=card (tarjeta con vídeo o foto), f=button (botón compacto) o, por defecto, la rejilla de vídeos para negocios.
// ref=<usuario> atribuye los clics al blogger (/goh/<id>?w=<usuario>). Sin cookies de terceros: solo recursos de linkveo.com.
const WID_CSS = (dark) => `*{box-sizing:border-box}body{margin:0;font:500 14px Inter,system-ui,sans-serif;background:${dark ? "#121212" : "#fff"};color:${dark ? "#f5f5f5" : "#222"}}a{color:inherit}.k{display:flex;gap:12px;padding:10px;border:1px solid ${dark ? "#333" : "#e6e6e6"};border-radius:16px;align-items:center;text-decoration:none}.k .m{flex:none;width:96px;height:120px;border-radius:12px;overflow:hidden;background:#111;position:relative;display:grid;place-items:center;font-size:30px}.k img,.k video{width:100%;height:100%;object-fit:cover;display:block}.k .p{position:absolute;inset:0;display:grid;place-items:center;font-size:26px;color:#fff;text-shadow:0 1px 6px #000}.k b{display:block;font-size:15px;line-height:1.25}.k small{display:block;opacity:.7;margin:3px 0 8px}.c{display:inline-block;background:linear-gradient(135deg,#d11650,#b30d45);color:#fff;text-decoration:none;border-radius:10px;padding:8px 12px;font-weight:700;font-size:13px}.c2{display:inline-block;margin-left:6px;font-size:12px;font-weight:700;color:${dark ? "#ff7a93" : "#c8104b"};text-decoration:none}.f{font-size:10.5px;opacity:.6;margin:6px 2px 0}.bt{display:inline-flex;gap:8px;align-items:center;text-decoration:none;background:${dark ? "#1e1e1e" : "#fff"};border:1px solid ${dark ? "#333" : "#e6e6e6"};border-radius:999px;padding:6px 14px 6px 6px;font-weight:700}.bt i{width:28px;height:28px;border-radius:50%;background:#d11650;color:#fff;display:grid;place-items:center;font-style:normal;font-size:12px}.l{list-style:none;padding:0;margin:0}.l li{display:flex;gap:10px;align-items:center;padding:7px 0;border-top:1px solid ${dark ? "#2a2a2a" : "#eee"}}.l img{width:56px;height:56px;border-radius:10px;object-fit:cover;background:#111;flex:none}.l .n{flex:1;min-width:0}.l .n a{text-decoration:none;font-weight:700}h2{font-size:15px;margin:0 0 6px}`;
const wmRel = (u) => String(u || "").replace(/^https:\/\/(upload|thumb)\.wikimedia\.org(\/wikipedia\/.+)$/, (m, h, p) => "/wm/" + h[0] + p);
const widHead = (t, lang) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${t} · Linkveo</title>`;
const widBeacon = `<script>try{navigator.sendBeacon("/api/lv/ev",new Blob([JSON.stringify({ev:"widget_view"})],{type:"application/json"}))}catch(e){}</script>`;
async function lvWidget(env, hid, url) {
  const h = await env.DB.prepare("SELECT id, name, city, cat, stars, json_extract(ex, '$.img') img FROM lv_hotels WHERE id = ?").bind(hid).first();
  if (!h) return new Response("Not found", { status: 404 });
  const vs = (await env.DB.prepare("SELECT v.id, v.r2_key, v.thumb_key, u.handle FROM lv_videos v JOIN users u ON u.id = v.user_id WHERE v.hotel_id = ? AND v.status = 'live' ORDER BY v.views DESC LIMIT 6").bind(hid).all()).results || [];
  const e = escAttr, en = url.searchParams.get("lang") === "en", dark = url.searchParams.get("theme") === "dark";
  const f = url.searchParams.get("f"), ref = String(url.searchParams.get("ref") || "").toLowerCase().replace(/[^a-z0-9_.]/g, "").slice(0, 20);
  if (f === "card" || f === "button") {
    const srcU = String(url.searchParams.get("src") || "widget").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 30) || "widget";
    const isH = (h.cat || "hotel") === "hotel", q = `utm_source=${srcU}&utm_medium=${f}${ref ? "&ref=" + ref : ""}`;
    const page = `https://linkveo.com${en ? "/en" : ""}/hotel/${h.id}?${q}`, book = isH ? `https://linkveo.com/goh/${h.id}?${ref ? "w=" + ref + "&" : ""}utm_source=${srcU}` : null;
    const v = vs[0], img = v && v.thumb_key ? "/media/" + v.thumb_key : h.img ? wmRel(wthumb(h.img, 330)) : "";
    const aff = en ? "Affiliate link: if you book, Linkveo may earn a commission at no extra cost to you." : "Enlace de afiliado: si reservas, Linkveo puede recibir una comisión sin coste extra para ti.";
    const body = f === "button"
      ? (vs.length ? `<a class="bt" href="${e(page)}" target="_blank" rel="noopener"><i>▶</i>${en ? "See it inside" : "Míralo por dentro"} · ${e(h.name)}</a>` : `<a class="bt" href="${e(`https://linkveo.com${en ? "/en" : ""}/grabar/${h.id}?${q}`)}" target="_blank" rel="noopener"><i>🎥</i>${en ? "No video yet: film it" : "Aún sin vídeo: grábalo tú"} · ${e(h.name)}</a>`)
      : `<div class="k"><a class="m" href="${e(page)}" target="_blank" rel="noopener" aria-label="${e(h.name)}">${img ? `<img loading="lazy" src="${e(img)}" alt="">` : "🏨"}${v ? '<span class="p">▶</span>' : ""}</a><div><b>${e(h.name)}</b><small>${h.stars ? "★".repeat(Math.min(5, Math.round(h.stars))) + " · " : ""}${e(h.city || "")}${vs.length ? ` · ${vs.length} ${en ? (vs.length === 1 ? "real video" : "real videos") : (vs.length === 1 ? "vídeo real" : "vídeos reales")}` : ""}</small>${vs.length ? `<a class="c" href="${e(page)}" target="_blank" rel="noopener">▶ ${en ? "See it inside" : "Míralo por dentro"}</a>` : `<a class="c" href="${e(`https://linkveo.com${en ? "/en" : ""}/grabar/${h.id}?${q}`)}" target="_blank" rel="noopener">🎥 ${en ? "No video yet: be the first to film it" : "Aún sin vídeo: sé el primero en grabarlo"}</a>`}${book ? `<a class="c2" href="${e(book)}" target="_blank" rel="sponsored noopener">${en ? "Check price" : "Ver precio"} ›</a>` : ""}</div></div>${book ? `<p class="f">${aff}</p>` : ""}`;
    return new Response(`${widHead(e(h.name), en ? "en" : "es")}<style>${WID_CSS(dark)}body{padding:${f === "button" ? "2px" : "4px"}}</style></head><body>${body}${widBeacon}</body></html>`, { headers: { "content-security-policy": "frame-ancestors *", "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=600" } });
  }
  const link = `https://linkveo.com/hotel/${h.id}?utm_source=widget&utm_medium=iframe`;
  return new Response(`<!doctype html><html lang="${en ? "en" : "es"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="description" content="${en ? "Real videos of" : "Vídeos reales de"} ${e(h.name)}"><title>${e(h.name)} · Linkveo</title>
<style>*{box-sizing:border-box}body{margin:0;font:500 14px Inter,system-ui,sans-serif;background:${dark ? "#121212" : "#fff"};color:${dark ? "#f5f5f5" : "#222"};padding:12px}h2{font-size:16px;margin:0 0 10px;display:flex;justify-content:space-between;align-items:center;gap:8px}h2 a{font-size:12px;color:${dark ? "#ff7a93" : "#c8104b"};text-decoration:none;font-weight:700}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px}.g a{position:relative;display:block;aspect-ratio:9/16;border-radius:12px;overflow:hidden;background:#111}.g img,.g video{width:100%;height:100%;object-fit:cover;display:block}.g span{position:absolute;left:6px;bottom:6px;font-size:11px;color:#fff;text-shadow:0 1px 4px #000}.e{padding:18px;border:1px dashed #ccc;border-radius:12px;text-align:center}.b{display:block;margin-top:10px;text-align:center;background:linear-gradient(135deg,#d11650,#b30d45);color:#fff;text-decoration:none;border-radius:12px;padding:11px;font-weight:700}</style></head>
<body><h2><span>🎥 ${en ? "See us inside" : "Míranos por dentro"}</span><a href="${link}" target="_blank" rel="noopener">linkveo</a></h2>${vs.length ? `<div class="g">${vs.map((v) => `<a href="https://linkveo.com/v/${v.id}?utm_source=widget" target="_blank" rel="noopener">${v.thumb_key ? `<img loading="lazy" src="/media/${e(v.thumb_key)}" alt="${e(h.name)}">` : `<video src="/media/${e(v.r2_key)}#t=0.5" muted playsinline preload="metadata"></video>`}<span>@${e(v.handle)}</span></a>`).join("")}</div>` : `<div class="e">${en ? "No videos yet. Guests can film us and earn on Linkveo." : "Aún no hay vídeos. Tus clientes pueden grabarnos y ganar en Linkveo."}</div>`}
<a class="b" href="${link}" target="_blank" rel="noopener">${en ? "See all videos" : "Ver todos los vídeos"} · ${e(h.name)}</a></body></html>`,
    { headers: { "content-security-policy": "frame-ancestors *", "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=600" } });
}
// U68: tarjeta por NOMBRE para webs que no saben el id de Linkveo (p. ej. los chollos de Happy Low Cost):
// /w/find?name=<hotel>&city=<ciudad>[&lat=&lng=][&lang=en][&f=card|button][&src=happylowcost]. Busca entre los hoteles de la base;
// si no hay uno claro, una tarjeta honesta "aún no lo tenemos" con enlace a buscarlo (nunca se inventa un vídeo ni un sitio).
// /w/embed.js convierte <div data-linkveo-name="..." data-linkveo-city="..."></div> en ese iframe.
const LV_FIND_STOP = /\b(hotel|hoteles|hostal|hostel|hotels|apartamentos?|apartments?|aparthotel|resort|suites?|spa|boutique|the|el|la|los|las|de|del|y|and|by|&)\b/g;
const lvFold = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
async function lvFindHotel(env, name, city, lat, lng) {
  const fn = lvFold(name), core = fn.replace(LV_FIND_STOP, " ").replace(/\s+/g, " ").trim(), words = core.split(" ").filter((w) => w.length >= 3);
  if (!words.length) return null;
  const longest = words.slice().sort((a, b) => b.length - a.length)[0];
  let sql = "SELECT id, name, city, lat, lng FROM lv_hotels WHERE cat = 'hotel' AND lower(name) LIKE ?", args = ["%" + longest + "%"];
  if (isFinite(lat) && isFinite(lng) && lat && lng) { sql += " AND lat BETWEEN ? AND ? AND lng BETWEEN ? AND ?"; args.push(lat - 0.05, lat + 0.05, lng - 0.07, lng + 0.07); }
  else if (city) {
    // muchas fichas de OSM no traen addr:city: si la ciudad es una de las de Linkveo se busca por zona (≈ 12 km), si no por el campo city
    const sc = SEO_CITIES.find((x) => x[0] === slug(city) || lvFold(x[1]) === lvFold(city));
    if (sc) { sql += " AND lat BETWEEN ? AND ? AND lng BETWEEN ? AND ?"; args.push(sc[2] - 0.11, sc[2] + 0.11, sc[3] - 0.15, sc[3] + 0.15); }
    else { sql += " AND lower(city) LIKE ?"; args.push("%" + lvFold(city).split(" ")[0] + "%"); }
  }
  else return null;
  const rows = (await env.DB.prepare(sql + " LIMIT 40").bind(...args).all().catch(() => ({ results: [] }))).results || [];
  let best = null, bs = 0;
  for (const r of rows) {
    const rn = lvFold(r.name), rc = rn.replace(LV_FIND_STOP, " ").replace(/\s+/g, " ").trim();
    const hit = words.filter((w) => rc.split(" ").includes(w)).length, sc = (rn === fn ? 10 : 0) + (rc === core ? 5 : 0) + hit / Math.max(words.length, rc.split(" ").length);
    if (sc > bs) { bs = sc; best = r; }
  }
  return bs >= 0.6 ? best : null;
}
async function lvWidgetFind(env, url) {
  const name = String(url.searchParams.get("name") || "").slice(0, 120), city = String(url.searchParams.get("city") || "").slice(0, 60);
  const h = name ? await lvFindHotel(env, name, city, Number(url.searchParams.get("lat")), Number(url.searchParams.get("lng"))) : null;
  if (h) { if (!url.searchParams.get("f")) url.searchParams.set("f", "card"); return lvWidget(env, h.id, url); }
  const e = escAttr, en = url.searchParams.get("lang") === "en", dark = url.searchParams.get("theme") === "dark";
  const srcU = String(url.searchParams.get("src") || "widget").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 30) || "widget";
  const look = `https://linkveo.com${en ? "/en" : ""}/mapa?q=${encodeURIComponent([name, city].filter(Boolean).join(", "))}&utm_source=${srcU}&utm_medium=card`;
  return new Response(`${widHead("Linkveo", en ? "en" : "es")}<style>${WID_CSS(dark)}body{padding:4px}</style></head><body><div class="k"><span class="m" aria-hidden="true">🎥</span><div><b>${e(name || "Linkveo")}</b><small>${e(city)}${city ? " · " : ""}${en ? "No real video of this place on Linkveo yet." : "Aún no hay vídeo real de este sitio en Linkveo."}</small><a class="c" href="${e(look)}" target="_blank" rel="noopener">${en ? "Find it on the map" : "Buscarlo en el mapa"} ›</a></div></div>${widBeacon}</body></html>`,
    { headers: { "content-security-policy": "frame-ancestors *", "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=600" } });
}
const LV_EMBED_JS = `(function(){var d=document,s=d.currentScript,b="https://linkveo.com/w/find";function run(){var n=d.querySelectorAll("[data-linkveo-name]:not([data-lv-done])");for(var i=0;i<n.length;i++){var el=n[i];el.setAttribute("data-lv-done","1");var p=new URLSearchParams();p.set("name",el.getAttribute("data-linkveo-name")||"");["city","lat","lng","lang","theme","f","src","ref"].forEach(function(k){var v=el.getAttribute("data-linkveo-"+k)||(s&&s.getAttribute("data-"+k));if(v)p.set(k,v)});var f=document.createElement("iframe");f.src=b+"?"+p.toString();f.loading="lazy";f.title="Linkveo";f.style.cssText="border:0;width:100%;max-width:520px;height:"+(p.get("f")==="button"?52:170)+"px";el.appendChild(f)}}if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",run);else run();})();`;
// U24: widget de ciudad para blogs: /w/c/<ciudad>?ref=&lang=&theme= (los 5 hoteles más buscados, con datos reales de lvGuide)
async function lvWidgetCity(env, slug, url) {
  const c = SEO_CITIES.find((x) => x[0] === slug); if (!c) return new Response("Not found", { status: 404 });
  const e = escAttr, en = url.searchParams.get("lang") === "en", dark = url.searchParams.get("theme") === "dark", ref = String(url.searchParams.get("ref") || "").toLowerCase().replace(/[^a-z0-9_.]/g, "").slice(0, 20);
  const g = await lvGuide(env, c), top = g.top.slice(0, 5), q = `utm_source=widget&utm_medium=city${ref ? "&ref=" + ref : ""}`;
  const body = `<h2>🎥 ${en ? `${e(c[1])} hotels, seen inside` : `Hoteles de ${e(c[1])}, por dentro`}</h2><ol class="l">${top.map((h) => `<li>${h.img ? `<img loading="lazy" src="${e(wmRel(h.img))}" alt="">` : ""}<div class="n"><a href="https://linkveo.com${en ? "/en" : ""}/hotel/${h.id}?${q}" target="_blank" rel="noopener">${e(h.name)}</a><div style="font-size:12px;opacity:.7">${h.stars ? "★".repeat(Math.min(5, Math.round(h.stars))) : ""}${h.nv ? ` · ${h.nv} ${en ? "videos" : "vídeos"}` : ""}</div></div><a class="c2" href="https://linkveo.com/goh/${h.id}?${ref ? "w=" + ref + "&" : ""}utm_source=widget" target="_blank" rel="sponsored noopener">${en ? "Price" : "Precio"} ›</a></li>`).join("")}</ol><p style="margin:8px 0 0"><a class="c" href="https://linkveo.com${en ? "/en" : ""}/sitios/${c[0]}?${q}" target="_blank" rel="noopener">${en ? `${e(c[1])} guide` : `Guía de ${e(c[1])}`} ›</a></p><p class="f">${en ? "Affiliate links: if you book, Linkveo may earn a commission at no extra cost to you." : "Enlaces de afiliado: si reservas, Linkveo puede recibir una comisión sin coste extra para ti."}</p>`;
  return new Response(`${widHead(e(c[1]), en ? "en" : "es")}<style>${WID_CSS(dark)}body{padding:8px}</style></head><body>${body}${widBeacon}</body></html>`, { headers: { "content-security-policy": "frame-ancestors *", "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=1800" } });
}
// Cartel A4 imprimible para el local (v12.2): /cartel/n123
async function lvPoster(env, hid, url) {
  const h = await env.DB.prepare("SELECT id, name, city FROM lv_hotels WHERE id = ?").bind(hid).first();
  if (!h) return new Response("Not found", { status: 404 });
  const e = escAttr, en = url.searchParams.get("lang") === "en";
  const u = `https://linkveo.com/hotel/${h.id}?utm_source=cartel`, qr = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(qrSvg(u, { margin: 2 }));
  return new Response(`<!doctype html><html lang="${en ? "en" : "es"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="description" content="${en ? "Printable poster to film" : "Cartel imprimible para grabar"} ${e(h.name)}"><title>${en ? "Poster" : "Cartel"} · ${e(h.name)}</title>
<style>@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;color:#222;background:#eee}.a4{width:210mm;min-height:297mm;margin:0 auto;background:#fff;padding:22mm 18mm;display:flex;flex-direction:column;align-items:center;text-align:center}.lg{font-weight:800;font-size:30px;color:#ff385c;letter-spacing:-.02em}h1{font-size:46px;line-height:1.05;margin:16mm 0 6mm;letter-spacing:-.03em}h1 em{font-style:normal;color:#ff385c}p{font-size:20px;color:#555;margin:0 0 10mm;max-width:150mm}img{width:95mm;height:95mm}.n{font-size:24px;font-weight:800;margin-top:8mm}.s{display:flex;gap:8mm;margin-top:12mm;font-size:16px;font-weight:600}.s div{flex:1}.s b{display:block;font-size:30px;color:#ff385c}.f{margin-top:auto;font-size:13px;color:#595959}.pr{position:fixed;top:12px;right:12px;padding:10px 16px;border:0;border-radius:10px;background:#222;color:#fff;font:700 14px Inter,sans-serif;cursor:pointer}@media print{.pr{display:none}body{background:#fff}}</style></head>
<body><button class="pr" onclick="print()">${en ? "Print" : "Imprimir"}</button><div class="a4"><div class="lg">● linkveo</div><h1>${en ? "Film us.<br><em>Earn on every booking.</em>" : "Grábanos.<br><em>Gana con cada reserva.</em>"}</h1>
<p>${en ? "Scan, film this place with your phone (up to 60 s) and get paid when someone books thanks to your video." : "Escanea, graba este sitio con tu móvil (hasta 60 s) y cobra cuando alguien reserve gracias a tu vídeo."}</p><img src="${qr}" alt="QR"><div class="n">${e(h.name)}${h.city ? " · " + e(h.city) : ""}</div>
<div class="s"><div><b>1</b>${en ? "Scan" : "Escanea"}</div><div><b>2</b>${en ? "Film" : "Graba"}</div><div><b>3</b>${en ? "Earn" : "Gana"}</div></div><div class="f">linkveo.com · ${en ? "Free, no followers needed. 18+." : "Gratis, sin seguidores. Mayores de 18."}</div></div></body></html>`,
    { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600" } });
}

// Texto único por ciudad y tipo escrito por IA (Haiku, ~0,001 $), guardado en extras ct:<ciudad>:<tipo>:<idioma>
async function cityText(env, ctx, city, catSlug, es, n) {
  const k = `ct:${city[0]}:${catSlug}:${es ? "es" : "en"}`;
  const r = await env.DB.prepare("SELECT json FROM extras WHERE k = ?").bind(k).first();
  if (r) { try { return JSON.parse(r.json).t || ""; } catch { return ""; } }
  if (!ctx || (!env.PROXY_URL && !env.ANTHROPIC_API_KEY)) return "";
  // una generación por página y día como mucho (si falla no se reintenta en bucle)
  if (await usedKey(env, today(), k)) return ""; await bumpKey(env, today(), k, 1);
  ctx.waitUntil((async () => {
    const what = SEO_FILT[catSlug] ? (es ? SEO_FILT[catSlug].es[0] : SEO_FILT[catSlug].en[0]) : catSlug;
    const payload = { model: "claude-haiku-5-5", max_tokens: 500, thinking: { type: "disabled" },
      system: es ? "Eres editor de una guía de viajes. Escribe en español de España, natural y concreto, sin frases hechas de IA, sin rayas largas, sin inventar datos (nada de precios, nombres de sitios ni cifras que no te den). 2 párrafos cortos, 90-130 palabras en total. Texto plano, sin títulos ni listas."
        : "You are a travel guide editor. Write in natural, concrete English, no AI clichés, no em dashes, no invented facts (no prices, place names or figures you are not given). 2 short paragraphs, 90-130 words total. Plain text, no headings or lists.",
      messages: [{ role: "user", content: es ? `Introducción para la página "${what} en ${city[1]}" de Linkveo, donde viajeros graban vídeos reales de cada sitio y se ven por dentro antes de reservar. Hay ${n} sitios en la página. Explica qué buscar en ${what} de ${city[1]} (zonas, ambiente, cuándo ir) en general, y por qué ver un vídeo real ayuda.` : `Intro for the Linkveo page "${what} in ${city[1]}", where travelers film real videos of each place so you can see inside before booking. The page lists ${n} places. Explain in general what to look for in ${city[1]} ${what} (areas, vibe, when to go) and why a real video helps.` }] };
    try { const j = await claudeJSON(env, payload); const t = (j.content || []).filter((c) => c.type === "text").map((c) => c.text).join("").replace(/\u2014/g, ",").trim().slice(0, 1400);
      if (t.length > 200) await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind(k, new Date().toISOString(), JSON.stringify({ t })).run(); } catch {}
  })());
  return "";
}

// ---------- la máquina (v12.3): tareas automáticas del cron ----------
// Baja de emails (v15.6): enlace firmado por email; los avisos y resúmenes no se envían a quien se dio de baja
async function unsubToken(env, email) { const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.IP_SALT || "lv"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]); const s = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode("unsub:" + String(email).toLowerCase())); return [...new Uint8Array(s)].slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join(""); }
async function isUnsub(env, email) { return !!(await env.DB.prepare("SELECT 1 FROM extras WHERE k = ?").bind("unsub:" + String(email).toLowerCase()).first().catch(() => null)); }
async function unsubFooter(env, email) { const t = await unsubToken(env, email); return `<p style="font-family:Arial,sans-serif;font-size:11.5px;color:#999;margin-top:24px">Linkveo · Equinox Investment Group LLC · <a href="https://linkveo.com/baja?e=${encodeURIComponent(email)}&t=${t}" style="color:#999">Darme de baja de estos emails / Unsubscribe</a></p>`; }
const lvMail = async (env, to, subject, html, transactional = false) => {
  if (!env.PROXY_SECRET || !to) return false;
  if (!transactional && to !== ADMIN_MAIL && await isUnsub(env, to)) return false;
  const body = to === ADMIN_MAIL ? html : html + await unsubFooter(env, to);
  return fetch(EMAIL_URL, { method: "POST", headers: { "content-type": "application/json", "x-lv-secret": env.PROXY_SECRET }, body: JSON.stringify({ to, subject, html: body }) }).then((r) => r.ok).catch(() => false);
};
const ADMIN_MAIL = "carlos@equinoxinvestmentgroup.com";
// Informe diario al admin (7:07 UTC): lo de ayer + posibles fraudes
async function lvDaily(env) {
  const y = new Date(Date.now() - 86400e3).toISOString().slice(0, 10);
  const one = async (q, ...a) => { try { return (await env.DB.prepare(q).bind(...a).first()) || {}; } catch { return {}; } };
  const vids = await one("SELECT COUNT(*) n, SUM(verified = 0) nv FROM lv_videos WHERE substr(created_at, 1, 10) = ?", y);
  const leads = await one("SELECT COUNT(*) n FROM lv_leads WHERE substr(created_at, 1, 10) = ?", y);
  const users = await one("SELECT COUNT(*) n FROM users WHERE substr(created_at, 1, 10) = ?", y);
  const cj = await one("SELECT COUNT(*) n, ROUND(SUM(comm_usd), 2) c FROM lv_cj WHERE substr(posted_at, 1, 10) = ?", y);
  const evs = (await env.DB.prepare("SELECT ev, COUNT(*) n FROM events WHERE day = ? AND ev LIKE 'lv_%' GROUP BY ev ORDER BY n DESC LIMIT 60").bind(y).all().catch(() => ({ results: [] }))).results || [];
  const reps = await one("SELECT COUNT(*) n FROM extras WHERE k LIKE 'rp:%' AND substr(created_at, 1, 10) = ?", y);
  const review = await one("SELECT COUNT(*) n FROM lv_videos WHERE status = 'review'");
  const jserr = (await env.DB.prepare("SELECT detail, COUNT(*) n FROM fails WHERE kind = 'js' AND substr(created_at, 1, 10) = ? GROUP BY detail ORDER BY n DESC LIMIT 5").bind(y).all().catch(() => ({ results: [] }))).results || [];
  // fraude: IPs con clics a reservar en muchos vídeos el mismo día
  const clicks = (await env.DB.prepare("SELECT k FROM usage WHERE day = ? AND k LIKE 'lvc:%'").bind(y).all().catch(() => ({ results: [] }))).results || [];
  const byIp = {}; clicks.forEach((r) => { const ip = r.k.split(":").slice(2).join(":"); byIp[ip] = (byIp[ip] || 0) + 1; });
  const sus = Object.entries(byIp).filter(([, n]) => n >= 15).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const row = (k, v) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td style="padding:4px 0"><b>${v}</b></td></tr>`;
  // A/B del botón y alerta si caen los clics a reservar frente a la media de 7 días
  const evN = (k) => (evs.find((e) => e.ev === "lv_" + k) || {}).n || 0;
  const ab = ["a", "b"].map((v) => { const vw = evN("book_view_" + v), cl = evN("book_click_" + v); return `${v.toUpperCase()}: ${cl}/${vw} (${vw ? Math.round(cl * 1000 / vw) / 10 : 0} %)`; }).join(" · ");
  const wk = await one("SELECT COUNT(*) / 7.0 n FROM events WHERE ev = 'lv_book_click' AND day >= ? AND day < ?", new Date(Date.now() - 8 * 86400e3).toISOString().slice(0, 10), y);
  const drop = (wk.n || 0) >= 5 && evN("book_click") < (wk.n || 0) * 0.5;
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#222"><h2 style="margin:0 0 10px">Linkveo · ${y}</h2>${drop ? `<p style="color:#c13515;font-weight:bold">⚠ Clics a reservar: ${evN("book_click")} ayer frente a ${Math.round(wk.n)} de media. Revisa la web y los enlaces de afiliado.</p>` : ""}<p style="color:#666">Test A/B botón reservar (clics/vistas): ${ab}</p><table>${row("Vídeos nuevos", (vids.n || 0) + (vids.nv ? ` (${vids.nv} sin verificar)` : ""))}${row("Usuarios nuevos", users.n || 0)}${row("Negocios que escriben", leads.n || 0)}${row("Comisiones CJ", `${cj.n || 0} · $${cj.c || 0}`)}${row("Reportes", reps.n || 0)}${row("En revisión", review.n || 0)}</table>
    ${jserr.length ? `<h3>Errores JS</h3><p style="font-size:12px">${jserr.map((e) => `${e.n}× ${String(e.detail).replace(/[<>]/g, "").slice(0, 160)}`).join("<br>")}</p>` : ""}<h3>Embudo</h3><p>${evs.map((e) => `${e.ev.replace("lv_", "")}: <b>${e.n}</b>`).join(" · ") || "-"}</p>${sus.length ? `<h3 style="color:#c13515">⚠ Posible fraude de clics</h3><p>${sus.map(([ip, n]) => `${ip.slice(0, 10)}…: ${n} vídeos`).join("<br>")}</p>` : ""}<p><a href="https://linkveo.com/moderar">Abrir moderación</a></p></div>`;
  await lvMail(env, ADMIN_MAIL, `Linkveo · informe ${y}: ${vids.n || 0} vídeos, ${leads.n || 0} negocios`, html);
}
// Emails a creadores: bienvenida con la primera misión y recordatorio a los 3 días sin grabar (una vez cada uno)
async function lvCreatorMails(env) {
  if (await env.DB.prepare("SELECT 1 FROM extras WHERE k = 'act:on'").first().catch(() => null)) return 0; // U16: si la serie de activación está encendida, esta se calla para no duplicar
  const rows = (await env.DB.prepare(`SELECT u.id, u.email, u.name, u.lang, c.agreed_at, (SELECT COUNT(*) FROM lv_videos v WHERE v.user_id = u.id) nv,
    (SELECT 1 FROM extras x WHERE x.k = 'cm1:' || u.id) w1, (SELECT 1 FROM extras x WHERE x.k = 'cm3:' || u.id) w3
    FROM lv_creators c JOIN users u ON u.id = c.user_id WHERE c.agreed_at IS NOT NULL AND u.email IS NOT NULL AND u.email_verified = 1 AND c.agreed_at > ? LIMIT 300`).bind(new Date(Date.now() - 20 * 86400e3).toISOString()).all().catch(() => ({ results: [] }))).results || [];
  let sent = 0;
  for (const r of rows) {
    const en = r.lang === "en", age = Date.now() - new Date(r.agreed_at).getTime(), hi = (en ? "Hi" : "Hola") + (r.name ? " " + String(r.name).replace(/[<>&]/g, "") : "");
    const wrap = (b) => `<div style="font-family:Arial,sans-serif;font-size:15px;color:#222;max-width:520px"><p>${hi},</p>${b}<p><a href="https://linkveo.com/mapa?near=1" style="display:inline-block;background:#ff385c;color:#fff;padding:12px 18px;border-radius:12px;text-decoration:none;font-weight:bold">${en ? "See missions near me" : "Ver misiones cerca"}</a></p><p style="color:#888;font-size:12px">Linkveo · hola@linkveo.com</p></div>`;
    let k = null, subj = "", body = "";
    if (!r.w1) { k = "cm1:"; subj = en ? "Your first Linkveo mission" : "Tu primera misión en Linkveo"; body = en ? "<p>Welcome! Pink pins on the map have no video yet: go to one, film it vertically for 30-60 s (entrance, room, bathroom, view) and earn 2% of every booking from your video.</p>" : "<p>¡Bienvenido! Los pines rosas del mapa aún no tienen vídeo: ve a uno, grábalo en vertical 30-60 s (entrada, habitación, baño, vistas) y gana el 2 % de cada reserva hecha desde tu vídeo.</p>"; }
    else if (!r.w3 && !r.nv && age > 3 * 86400e3) { k = "cm3:"; subj = en ? "Your first mission is still waiting" : "Tu primera misión sigue esperando"; body = en ? "<p>You haven't filmed yet. Tip: hotels near you that are marked 🔥 earn triple points. One video is enough to start appearing in the ranking.</p>" : "<p>Aún no has grabado. Truco: los hoteles cerca de ti marcados con 🔥 dan triple de puntos. Con un vídeo ya sales en el ranking.</p>"; }
    if (!k) continue;
    if (await lvMail(env, r.email, subj, wrap(body))) { await env.DB.prepare("INSERT OR IGNORE INTO extras (k, created_at, json) VALUES (?, ?, '{}')").bind(k + r.id, new Date().toISOString()).run(); sent++; }
    if (sent >= 50) break;
  }
  return sent;
}
// U16: emails de activación a 1 h, 1 día y 3 días del alta sin vídeo. APAGADOS: solo se envían si existe extras k = 'act:on',
// que enciende Carlos desde el panel interno. Una sola acción por email, sin promesas de dinero ni urgencias falsas, con baja (lvMail).
const ACT_STEPS = [{ k: "act1:", min: 3600e3, max: 86400e3 }, { k: "act2:", min: 86400e3, max: 3 * 86400e3 }, { k: "act3:", min: 3 * 86400e3, max: 7 * 86400e3 }];
function lvActMail(i, en, name, uid) {
  const E2 = (x) => String(x || "").replace(/[<>&"]/g, "");
  const hi = (en ? "Hi" : "Hola") + (name ? " " + E2(name) : "");
  const url = `https://linkveo.com${en ? "/en" : ""}/mapa?near=1&utm_source=email&utm_medium=lifecycle&utm_campaign=act${i + 1}`;
  const C = [
    en ? ["Your first video fits in one minute", [`You have an account. The only thing missing is your first video.`, `Open the map and pick a pink pin near you: those are places nobody has filmed yet. Go there and film it vertically, 30 to 60 seconds. GPS confirms you are on site and that is it.`], "See the closest mission"]
       : ["Tu primer vídeo cabe en un minuto", [`Ya tienes cuenta. Lo único que falta es tu primer vídeo.`, `Abre el mapa y elige un pin rosa cerca de ti: son sitios que nadie ha grabado aún. Ve allí y grábalo en vertical, de 30 a 60 segundos. El GPS confirma que estás y listo.`], "Ver la misión más cercana"],
    en ? ["What to film in your 60 seconds", [`A script that works almost everywhere, in four shots:`, `<b>1.</b> The entrance, to set the scene.<br><b>2.</b> The main space: room, dining room or hall.<br><b>3.</b> One detail that makes it different.<br><b>4.</b> Views, terrace or the way out.`, `With that, a traveller already knows if they want to go. No faces, no voice-over needed. Full guide with examples: <a href="https://linkveo.com/en/creadores/empezar">linkveo.com/en/creadores/empezar</a>`], "Find a place to film"]
       : ["Qué grabar en tus 60 segundos", [`Un guion que funciona casi en cualquier sitio, en cuatro planos:`, `<b>1.</b> La entrada, para situar.<br><b>2.</b> El espacio principal: habitación, comedor o sala.<br><b>3.</b> Un detalle que lo haga distinto.<br><b>4.</b> Vistas, terraza o la salida.`, `Con eso un viajero ya sabe si quiere ir. Sin caras y sin hablar a cámara. Guía completa con ejemplos: <a href="https://linkveo.com/creadores/empezar">linkveo.com/creadores/empezar</a>`], "Buscar un sitio para grabar"],
    en ? ["Can we help with the first one?", [`If something stopped you (GPS, not knowing which place to pick, the camera), write to hola@linkveo.com with one line and we will help.`, `Or keep this link for the next time you walk past a hotel, a museum or a restaurant: your first mission will be there.`, `This is the last email in this series.`], "Open the map"]
       : ["¿Te ayudamos con el primero?", [`Si algo te frenó (el GPS, no saber qué sitio elegir, la cámara), escríbenos a hola@linkveo.com con una línea y te ayudamos.`, `O guarda este enlace para la próxima vez que pases por un hotel, un museo o un restaurante: tu primera misión estará ahí.`, `Es el último email de esta serie.`], "Abrir el mapa"],
  ][i];
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#222;max-width:520px"><p>${hi},</p>${C[1].map((p) => `<p>${p}</p>`).join("")}<p style="margin:22px 0"><a href="${url}" style="display:inline-block;background:#ff385c;color:#fff;padding:13px 20px;border-radius:12px;text-decoration:none;font-weight:bold">${C[2]}</a></p><p style="color:#666">${en ? "Carlos, from Linkveo" : "Carlos, de Linkveo"}</p></div>`;
  return { subj: C[0], html };
}
async function lvActCandidates(env, lim = 400) {
  const since = new Date(Date.now() - 7 * 86400e3).toISOString().replace("T", " ").slice(0, 19), since2 = new Date(Date.now() - 7 * 86400e3).toISOString();
  const rows = (await env.DB.prepare(`SELECT u.id, u.email, u.name, u.lang, u.created_at,
    (SELECT 1 FROM extras x WHERE x.k = 'act1:' || u.id) s1, (SELECT 1 FROM extras x WHERE x.k = 'act2:' || u.id) s2, (SELECT 1 FROM extras x WHERE x.k = 'act3:' || u.id) s3,
    (SELECT 1 FROM extras x WHERE x.k = 'unsub:' || lower(u.email)) un
    FROM users u WHERE u.email IS NOT NULL AND u.email_verified = 1 AND (u.created_at >= ? OR u.created_at >= ?) AND NOT EXISTS (SELECT 1 FROM lv_videos v WHERE v.user_id = u.id) LIMIT ?`).bind(since, since2, lim).all().catch(() => ({ results: [] }))).results || [];
  const out = [[], [], []];
  for (const r of rows) {
    if (r.un) continue;
    const t = Date.parse(String(r.created_at).replace(" ", "T") + (/Z|[+-]\d\d:?\d\d$/.test(r.created_at) ? "" : "Z")), age = Date.now() - t;
    if (!isFinite(age)) continue;
    const i = ACT_STEPS.findIndex((s) => age >= s.min && age < s.max);
    if (i >= 0 && !r["s" + (i + 1)]) out[i].push(r);
  }
  return out;
}
async function lvActivation(env) {
  const on = await env.DB.prepare("SELECT 1 FROM extras WHERE k = 'act:on'").first().catch(() => null);
  if (!on) return { off: true };
  const c = await lvActCandidates(env); let sent = 0;
  for (let i = 0; i < 3; i++) for (const r of c[i]) {
    if (sent >= 50) break;
    const m = lvActMail(i, r.lang === "en", r.name, r.id);
    if (await lvMail(env, r.email, m.subj, m.html)) { await env.DB.prepare("INSERT OR IGNORE INTO extras (k, created_at, json) VALUES (?, ?, '{}')").bind(ACT_STEPS[i].k + r.id, new Date().toISOString()).run(); sent++; }
  }
  return { sent };
}
// Etiquetas automáticas con IA (v15.2): Claude mira la portada y añade zonas (piscina, vistas…) y servicios detectados a la ficha
const AUTO_TAGS = ["room", "bath", "view", "pool", "lobby", "food", "terrace", "gym", "inside", "vibe", "menu", "entry"];
const LV_VT = [...AUTO_TAGS, "exp"];
// U65: resumen en una línea de lo que se ve en los vídeos publicados de un sitio, sin IA: etiquetas ordenadas por cuántos vídeos
// las tienen (máx. 5). Con 0 vídeos o sin etiquetas no hay frase.
const LV_VT_L = {
  es: { room: "la habitación", bath: "el baño", view: "las vistas", pool: "la piscina", lobby: "la entrada", food: "el desayuno", terrace: "la terraza", gym: "el gimnasio", inside: "el interior", vibe: "el ambiente", menu: "la carta y los precios", entry: "la entrada", exp: "la experiencia" },
  en: { room: "the room", bath: "the bathroom", view: "the views", pool: "the pool", lobby: "the entrance", food: "breakfast", terrace: "the terrace", gym: "the gym", inside: "the inside", vibe: "the vibe", menu: "the menu and prices", entry: "the entrance", exp: "the experience" }
};
function lvSeen(zonesList) {
  const c = {};
  for (const zs of zonesList) for (const z of new Set(String(zs || "").split(","))) if (LV_VT.includes(z)) c[z] = (c[z] || 0) + 1;
  return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 5);
}
// U66: votos "¿se parece?" de un sitio. null con menos de 5 votos (no se enseña nada)
async function lvLook(env, hid) {
  const rs = (await env.DB.prepare("SELECT json FROM extras WHERE k LIKE ?").bind("look:" + hid + ":%").all().catch(() => ({ results: [] }))).results || [];
  let y = 0, n = 0; for (const r of rs) { try { JSON.parse(r.json).v ? y++ : n++; } catch {} }
  return y + n >= 5 ? { y, n } : null;
}
function lvSeenLine(seen, es) {
  const L = es ? LV_VT_L.es : LV_VT_L.en, w = [...new Set(seen.map(([k]) => L[k]).filter(Boolean))];
  if (!w.length) return "";
  const list = w.length === 1 ? w[0] : w.slice(0, -1).join(", ") + (es ? " y " : " and ") + w[w.length - 1];
  return (es ? "Qué se ve en los vídeos: " : "What the videos show: ") + list + ".";
} // U64: etiquetas por las que se puede filtrar (las de la IA y las zonas que marca el creador)
// U63: n = fotogramas en la imagen (1 = portada; 3 = tira 20/50/80 %). keep = no mandar a revisión (lo acaba de aprobar un admin).
async function lvAutoTag(env, vid, key, n = 1, keep = false) {
  if (!env.PROXY_URL && !env.ANTHROPIC_API_KEY) return;
  const obj = await env.VIDEOS.get(key); if (!obj) return;
  const buf = new Uint8Array(await obj.arrayBuffer()); let bin = ""; for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  const SCH = { type: "object", additionalProperties: false, required: ["tags", "people", "ok"], properties: { tags: { type: "array", items: { type: "string", enum: AUTO_TAGS } }, people: { type: "boolean" }, ok: { type: "boolean" } } };
  const payload = { model: "claude-haiku-5-5", max_tokens: 200, thinking: { type: "disabled" },
    system: "You tag frames from travel videos of hotels, restaurants and attractions. Return only tags clearly visible. people = a recognizable human face is visible. ok = false if the frame is black, blurry beyond recognition, or clearly not a place (e.g. a screenshot or a document).",
    messages: [{ role: "user", content: [{ type: "image", source: { type: "base64", media_type: "image/jpeg", data: btoa(bin) } }, { type: "text", text: n > 1 ? `This image is a strip of ${n} frames from the same video, side by side. Tag what is clearly visible in any frame. ok = false only if every frame is black, unrecognizable or not a place.` : "Tag this frame." }] }],
    output_config: { format: { type: "json_schema", schema: SCH } } };
  const j = await claudeJSON(env, payload); const o = JSON.parse((j.content || []).filter((c) => c.type === "text").map((c) => c.text).join(""));
  const v = await env.DB.prepare("SELECT zones, hotel_id FROM lv_videos WHERE id = ?").bind(vid).first(); if (!v) return;
  const z = [...new Set([...(v.zones || "").split(",").filter(Boolean), ...(o.tags || []).filter((x) => AUTO_TAGS.includes(x))])].slice(0, 8).join(",");
  await env.DB.prepare("UPDATE lv_videos SET zones = ? WHERE id = ?").bind(z, vid).run();
  await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("ai:" + vid, new Date().toISOString(), JSON.stringify({ ...o, n })).run();
  if ((o.tags || []).includes("pool")) await env.DB.prepare("UPDATE lv_hotels SET ex = json_set(COALESCE(ex, '{}'), '$.sp', 1) WHERE id = ? AND cat = 'hotel'").bind(v.hotel_id).run();
  if (o.ok === false && !keep) await env.DB.prepare("UPDATE lv_videos SET status = 'review' WHERE id = ? AND status = 'live'").bind(vid).run();
}
// "Has ganado X € con tu vídeo de Y" (v15.1): al apuntar una reserva (a mano o por CJ)
async function lvEarnMail(env, vid, amount, cur) {
  const r = await env.DB.prepare("SELECT u.email, u.email_verified, u.lang, h.name FROM lv_videos v JOIN users u ON u.id = v.user_id JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.id = ?").bind(vid).first();
  if (!r || !r.email || !r.email_verified || !(amount > 0)) return;
  const en = r.lang === "en", earn = (amount * LV_SHARE).toFixed(2), sym = cur === "USD" ? "$" : "€", nm = String(r.name).replace(/[<>&]/g, "");
  await lvMail(env, r.email, en ? `💸 You earned ${sym}${earn} with your video of ${nm}` : `💸 Has ganado ${earn.replace(".", ",")} ${sym} con tu vídeo de ${nm}`, `<div style="font-family:Arial,sans-serif;font-size:15px;color:#222;max-width:520px"><p>${en ? `Someone booked after watching your video of <b>${nm}</b>. Your 2% (${sym}${earn}) is added once the stay is confirmed.` : `Alguien ha reservado después de ver tu vídeo de <b>${nm}</b>. Tu 2 % (${earn.replace(".", ",")} ${sym}) se suma cuando se confirme la estancia.`}</p><p><a href="https://linkveo.com/panel" style="display:inline-block;background:#ff385c;color:#fff;padding:12px 18px;border-radius:12px;text-decoration:none;font-weight:bold">${en ? "See my dashboard" : "Ver mi panel"}</a></p></div>`);
}
// Informe mensual a cada propietario verificado (día 1, 9:07 UTC)
// U29: contenido del informe mensual con los datos del panel (visitas únicas 30 días frente a los 30 anteriores, clics, vídeos nuevos,
// zona agregada y peticiones). Lo usan el envío de siempre (lvOwnerReport, mismo día, misma hora, mismos destinatarios) y la vista previa del panel interno.
async function lvOwnerReportMail(env, hid, en) {
  const h = await env.DB.prepare("SELECT id, name, city, cat, lat, lng, COALESCE(views, 0) views FROM lv_hotels WHERE id = ?").bind(hid).first(); if (!h) return null;
  const D = (n) => new Date(Date.now() - n * 86400e3).toISOString().slice(0, 10), lo = "lvh:" + hid + ":", hi = "lvh:" + hid + ";";
  const one = (q, ...b) => env.DB.prepare(q).bind(...b).first().catch(() => null);
  const dl = 0.009, dg = 0.009 / Math.cos(h.lat * Math.PI / 180);
  const [a, b, cl, nv, all, zn, rq] = await Promise.all([
    one("SELECT COUNT(*) n FROM usage WHERE day >= ? AND k >= ? AND k < ?", D(29), lo, hi), one("SELECT COUNT(*) n FROM usage WHERE day >= ? AND day < ? AND k >= ? AND k < ?", D(59), D(29), lo, hi),
    one("SELECT COUNT(*) n FROM lv_clicks c WHERE c.day >= ? AND (c.hotel_id = ? OR c.video_id IN (SELECT id FROM lv_videos WHERE hotel_id = ?))", D(29), hid, hid),
    one("SELECT COUNT(*) n FROM lv_videos WHERE hotel_id = ? AND status = 'live' AND created_at >= ?", hid, D(29)), one("SELECT COUNT(*) n, COALESCE(SUM(views), 0) vw FROM lv_videos WHERE hotel_id = ? AND status = 'live'", hid),
    one("SELECT COUNT(*) n, SUM(COALESCE(views, 0) < ?) below FROM lv_hotels WHERE cat = ? AND id != ? AND lat BETWEEN ? AND ? AND lng BETWEEN ? AND ?", h.views, h.cat, hid, h.lat - dl, h.lat + dl, h.lng - dg, h.lng + dg),
    one("SELECT COUNT(*) n, (SELECT COUNT(*) FROM lv_req_offers o JOIN lv_requests r2 ON r2.id = o.req_id WHERE r2.hotel_id = ? AND r2.status = 'open') o FROM lv_requests WHERE hotel_id = ? AND status = 'open'", hid, hid),
  ]);
  const v30 = (a && a.n) || 0, vp = (b && b.n) || 0, N = (x) => Number(x || 0).toLocaleString(en ? "en-GB" : "es-ES"), nm = String(h.name).replace(/[<>&]/g, "");
  const delta = vp ? Math.round((v30 - vp) * 100 / vp) : null;
  const row = (k, x, s2) => `<tr><td style="padding:6px 14px 6px 0;color:#555">${k}</td><td style="padding:6px 0"><b style="font-size:17px">${x}</b>${s2 ? ` <span style="color:#777;font-size:13px">${s2}</span>` : ""}</td></tr>`;
  const zone = zn && zn.n >= 3 ? Math.round((zn.below || 0) * 100 / zn.n) : null;
  const L = en ? { s: `${nm}: ${N(v30)} views this month on Linkveo`, h: "Your month on Linkveo", v: "People who viewed your page", c: "Clicks to book", nv: "New videos", tv: "Videos in total", z: (p, n) => `More views than ${p}% of the ${n} similar places within 1 km.`, rq: (n, o) => `You have ${n} open video ${n === 1 ? "request" : "requests"} and ${o} ${o === 1 ? "creator has" : "creators have"} signed up.`, prev: (d) => d == null ? "" : `${d >= 0 ? "+" : ""}${d}% vs previous 30 days`, btn: "Open your dashboard", tips: "To get more videos: put the QR poster at reception or on the tables, or post a video request from your dashboard.", foot: "This report is about your claimed page." }
    : { s: `${nm}: ${N(v30)} visitas este mes en Linkveo`, h: "Tu mes en Linkveo", v: "Personas que vieron tu ficha", c: "Clics a reservar", nv: "Vídeos nuevos", tv: "Vídeos en total", z: (p, n) => `Más visitas que el ${p} % de los ${n} sitios parecidos a menos de 1 km.`, rq: (n, o) => `Tienes ${n} ${n === 1 ? "petición" : "peticiones"} de vídeo abierta${n === 1 ? "" : "s"} y ${o} ${o === 1 ? "creador apuntado" : "creadores apuntados"}.`, prev: (d) => d == null ? "" : `${d >= 0 ? "+" : ""}${d} % frente a los 30 días anteriores`, btn: "Abrir tu panel", tips: "Para conseguir más vídeos: pon el cartel con QR en recepción o en las mesas, o publica una petición de vídeo desde tu panel.", foot: "Este informe es sobre tu ficha reclamada." };
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#222;max-width:520px"><p style="color:#777;margin:0">${L.h}</p><h2 style="margin:2px 0 12px">${nm}</h2><table>${row(L.v, N(v30), L.prev(delta))}${row(L.c, N((cl && cl.n) || 0))}${row(L.nv, N((nv && nv.n) || 0))}${row(L.tv, N((all && all.n) || 0))}</table>${zone != null ? `<p>📍 ${L.z(zone, N(zn.n))}</p>` : ""}${rq && rq.n ? `<p>📣 ${L.rq(rq.n, rq.o || 0)}</p>` : ""}<p style="margin:20px 0"><a href="https://linkveo.com${en ? "/en" : ""}/mi-negocio/${hid}?utm_source=email&utm_medium=report" style="display:inline-block;background:#ff385c;color:#fff;padding:13px 20px;border-radius:12px;text-decoration:none;font-weight:bold">${L.btn}</a></p><p style="color:#555">${L.tips}</p><p style="color:#888;font-size:12px">${L.foot} Linkveo · hola@linkveo.com</p></div>`;
  return { subject: L.s, html };
}
async function lvOwnerReport(env) {
  const rows = (await env.DB.prepare("SELECT k, json FROM extras WHERE k LIKE 'own:%' LIMIT 1000").all().catch(() => ({ results: [] }))).results || [];
  let sent = 0;
  for (const r of rows) {
    const hid = r.k.slice(4); let em = null; try { em = JSON.parse(r.json).email; } catch {} if (!em) continue;
    const u = await env.DB.prepare("SELECT lang FROM users WHERE lower(email) = ?").bind(String(em).toLowerCase()).first().catch(() => null);
    const m = await lvOwnerReportMail(env, hid, !!(u && u.lang === "en")).catch(() => null); if (!m) continue;
    if (await lvMail(env, em, m.subject, m.html)) sent++;
  }
  return sent;
}
// U47: copia de seguridad DIARIA de las tablas que no se pueden regenerar, a R2 (backup/AAAA-MM-DD/<tabla>.json, privado:
// /media solo sirve v/ y t/). Después de escribir, cada fichero se vuelve a leer de R2 y se cuentan sus filas (prueba de lectura).
// Resultado en backup/AAAA-MM-DD/manifest.json y en extras 'bk:last'. lv_hotels (sitios de OSM) se puede volver a sembrar y además
// lo cubre D1 Time Travel; ver docs/copias-de-seguridad.md. Nunca borra copias antiguas.
const LV_BK_TABLES = ["users", "lv_videos", "lv_creators", "lv_bookings", "lv_leads", "lv_cj", "lv_likes", "extras", "follows", "lv_crm", "lv_crm_log", "lv_requests", "lv_req_offers", "lv_alerts"];
async function lvBackup(env) {
  if (!env.VIDEOS) return { ok: false, err: "no_r2" };
  const t0 = Date.now(), d = new Date().toISOString().slice(0, 10), tables = {};
  for (const t of LV_BK_TABLES) {
    try {
      const rows = (await env.DB.prepare(`SELECT * FROM ${t} LIMIT 200000`).all()).results || [];
      const body = JSON.stringify(rows), key = `backup/${d}/${t}.json`;
      await env.VIDEOS.put(key, body, { httpMetadata: { contentType: "application/json" } });
      const back = await env.VIDEOS.get(key); const n = back ? (JSON.parse(await back.text()) || []).length : -1;
      tables[t] = { rows: rows.length, bytes: body.length, verified: n === rows.length, capped: rows.length >= 200000 };
    } catch (e) { const m = String(e && e.message || e); tables[t] = /no such table/i.test(m) ? { missing: true } : { error: m.slice(0, 200) }; }
  }
  const bad = Object.entries(tables).filter(([, v]) => v.error || v.verified === false || v.capped).map(([k]) => k);
  const man = { date: d, at: new Date().toISOString(), ms: Date.now() - t0, ok: bad.length === 0, bad, tables };
  await env.VIDEOS.put(`backup/${d}/manifest.json`, JSON.stringify(man, null, 1), { httpMetadata: { contentType: "application/json" } }).catch(() => {});
  await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("bk:last", man.at, JSON.stringify({ date: d, at: man.at, ok: man.ok, bad })).run().catch(() => {});
  return man;
}
async function lvBackupList(env) {
  if (!env.VIDEOS) return { backups: [] };
  const l = await env.VIDEOS.list({ prefix: "backup/", delimiter: "/", limit: 1000 });
  const days = (l.delimitedPrefixes || []).map((p) => p.slice(7, 17)).sort().reverse();
  const last = days[0] ? await env.VIDEOS.get(`backup/${days[0]}/manifest.json`).then((o) => o ? o.json() : null).catch(() => null) : null;
  return { backups: days, last };
}
// Limpieza: contadores diarios de más de 60 días (los del panel de creadores, 400 días)
async function lvCleanup(env) {
  const d60 = new Date(Date.now() - 60 * 86400e3).toISOString().slice(0, 10), d400 = new Date(Date.now() - 400 * 86400e3).toISOString().slice(0, 10);
  await env.DB.prepare("DELETE FROM usage WHERE day < ? AND k NOT LIKE 'cv:%' AND k NOT LIKE 'cc:%'").bind(d60).run().catch(() => {});
  await env.DB.prepare("DELETE FROM usage WHERE day < ?").bind(d400).run().catch(() => {});
}

// Email semanal a los creadores (lunes por la mañana, cron del Worker)
async function lvWeekly(env) {
  const rows = (await env.DB.prepare(`SELECT u.id, u.email, u.name, u.handle, u.lang, COUNT(v.id) videos, SUM(v.views) views, SUM(v.clicks) clicks, SUM(v.bookings) bookings, CAST(SUM(${POINTS}) AS INTEGER) points
    FROM lv_videos v JOIN users u ON u.id = v.user_id WHERE v.status = 'live' AND u.email IS NOT NULL AND u.email_verified = 1 GROUP BY u.id ORDER BY points DESC LIMIT 2000`).all()).results || [];
  let sent = 0;
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i], es = (r.lang || "es") !== "en", n = escAttr(r.name || r.handle);
    const k = "lvweek:" + r.id;
    if (await usedKey(env, today(), k)) continue;
    const subject = es ? `Tu semana en Linkveo: ${r.views || 0} vistas · puesto #${i + 1}` : `Your Linkveo week: ${r.views || 0} views · rank #${i + 1}`;
    const cell = (v, l) => `<td style="padding:12px;border-radius:12px;background:#f3ffd0;text-align:center"><b style="font-size:22px;display:block">${v}</b><span style="font-size:12px;color:#55554f">${l}</span></td>`;
    const html = `<!doctype html><html><body style="margin:0;background:#f7f7f4;font-family:Inter,Arial,sans-serif;color:#0b0b0c"><div style="max-width:520px;margin:0 auto;padding:28px 18px">
<div style="font:800 22px Arial;margin-bottom:18px">● linkveo</div><div style="background:#fff;border:1px solid #e8e8e2;border-radius:18px;padding:24px">
<h1 style="font:800 24px/1.2 Arial;margin:0 0 10px">${es ? "Hola" : "Hi"} ${n} 👋</h1><p style="color:#55554f;margin:0 0 18px">${es ? `Así van tus ${r.videos} vídeos. Estás en el puesto <b>#${i + 1}</b> del ranking.` : `Here is how your ${r.videos} videos are doing. You are <b>#${i + 1}</b> on the ranking.`}</p>
<table style="width:100%;border-spacing:8px"><tr>${cell(r.views || 0, es ? "vistas" : "views")}${cell(r.clicks || 0, es ? "clics a reservar" : "booking clicks")}${cell(r.points || 0, es ? "puntos" : "points")}</tr></table>
<p style="margin:18px 0"><a href="https://linkveo.com/mapa?near=1" style="display:inline-block;background:#0b0b0c;color:#fff;text-decoration:none;font-weight:700;padding:14px 20px;border-radius:12px">${es ? "Grabar otra misión →" : "Film another mission →"}</a></p>
<p style="font-size:13px;color:#6b6b66;margin:0">${es ? "Consejo: el primer vídeo de un hotel da el doble de puntos, y los hoteles 🔥 muy buscados, el triple." : "Tip: the first video of a hotel gets double points, and 🔥 hot hotels triple."}</p></div>
<p style="font-size:12px;color:#8a8a84;margin:16px 4px">Linkveo · <a href="https://linkveo.com/panel" style="color:#8a8a84">${es ? "Tu panel" : "Your dashboard"}</a></p></div></body></html>`;
    if (await isUnsub(env, r.email)) continue;
    const r2 = await fetch(EMAIL_URL, { method: "POST", headers: { "content-type": "application/json", "x-lv-secret": env.PROXY_SECRET || "" }, body: JSON.stringify({ to: r.email, name: r.name, subject, html: html.replace("</body>", (await unsubFooter(env, r.email)) + "</body>"), text: subject + "\nhttps://linkveo.com/panel", tag: "lv_weekly" }) }).catch(() => null);
    if (r2 && r2.ok) { sent++; await bumpKey(env, today(), k, 1); }
  }
  await logFail(env, "lv_weekly", "cron", `sent ${sent} of ${rows.length}`, null).catch(() => {});
  return sent;
}


// ---------- CJ: comisiones reales (Commission Detail API) ----------
// Cada clic sale con sid = lv_<vídeo> (reserva atribuida al creador), lv_h_<sitio>, lv_taxi_<sitio>…
// Cron cada hora: trae las comisiones de los últimos días y apunta las reservas de cada vídeo.
// Programas de CJ (v15.4): anunciantes unidos y sus enlaces, guardados en extras cj:programs (lo lee el equipo por D1)
async function lvCjPrograms(env, force = false) {
  if (!env.CJ_TOKEN) return { error: "no CJ_TOKEN" };
  const prev = await env.DB.prepare("SELECT created_at, json FROM extras WHERE k = 'cj:programs'").first().catch(() => null);
  if (prev && !/"v":2/.test(prev.json || "")) force = true; // formato nuevo: rehacer
  if (!force && prev && Date.now() - new Date(prev.created_at).getTime() < 20 * 3600e3) return { cached: true };
  const H = { authorization: "Bearer " + env.CJ_TOKEN }, tag = (x, t) => ((x.match(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`)) || [])[1] || "").replace(/<!\[CDATA\[|\]\]>/g, "").trim();
  const adv = async (rel, page) => { const r = await fetch(`https://advertiser-lookup.api.cj.com/v2/advertiser-lookup?requestor-cid=8094558&advertiser-ids=${rel}&records-per-page=100&page-number=${page}`, { headers: H, signal: AbortSignal.timeout(25000) }); const x = await r.text();
    return { status: r.status, total: +((x.match(/total-matched="(\d+)"/) || [])[1] || 0), list: [...x.matchAll(/<advertiser>([\s\S]*?)<\/advertiser>/g)].map((m) => ({ id: tag(m[1], "advertiser-id"), name: tag(m[1], "advertiser-name"), rel: tag(m[1], "relationship-status"), cat: tag(m[1], "primary-category").replace(/\s+/g, " ").slice(0, 80), url: tag(m[1], "program-url").slice(0, 120), epc: tag(m[1], "seven-day-epc") })), err: r.ok ? undefined : x.slice(0, 300) }; };
  const j1 = await adv("joined", 1); let joined = j1.list;
  for (let p = 2; p <= Math.min(5, Math.ceil(j1.total / 100)); p++) joined = joined.concat((await adv("joined", p)).list);
  // enlaces de cada anunciante unido (uno a uno para que Booking no se coma el cupo): texto y evergreen primero
  const links = [];
  for (const a of joined.slice(0, 60)) {
    try { const r = await fetch(`https://link-search.api.cj.com/v2/link-search?website-id=${LV_CJ.pid}&advertiser-ids=${a.id}&records-per-page=12`, { headers: H, signal: AbortSignal.timeout(20000) }); const x = await r.text();
      for (const m of x.matchAll(/<link>([\s\S]*?)<\/link>/g)) links.push({ adv: tag(m[1], "advertiser-id"), id: tag(m[1], "link-id"), type: tag(m[1], "link-type"), name: tag(m[1], "link-name").slice(0, 70), dest: tag(m[1], "destination").slice(0, 140), lang: tag(m[1], "language") }); } catch {}
  }
  const outj = { v: 2, at: new Date().toISOString(), status: j1.status, err: j1.err, total: j1.total, joined, links: links.slice(0, 700) };
  await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES ('cj:programs', ?, ?)").bind(outj.at, JSON.stringify(outj)).run();
  return { ok: true, joined: joined.length, links: links.length };
}
// Programas de viajes de CJ a los que aún no estamos unidos (v16.38), ordenados por EPC: lista para que Carlos solicite los buenos
async function lvCjAvailable(env, force = false) {
  if (!env.CJ_TOKEN) return { error: "no CJ_TOKEN" };
  const prev = await env.DB.prepare("SELECT created_at FROM extras WHERE k = 'cj:available'").first().catch(() => null);
  if (!force && prev && Date.now() - Date.parse(prev.created_at) < 7 * 24 * 3600e3) return { cached: true };
  const H = { authorization: "Bearer " + env.CJ_TOKEN }, tag = (x, t) => ((x.match(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`)) || [])[1] || "").replace(/<!\[CDATA\[|\]\]>/g, "").trim();
  const seen = new Map();
  for (const kw of ["travel", "hotel", "tours", "tickets", "restaurant", "car rental", "transfer", "vacation rental"]) {
    try { const r = await fetch(`https://advertiser-lookup.api.cj.com/v2/advertiser-lookup?requestor-cid=8094558&advertiser-ids=notjoined&keywords=${encodeURIComponent(kw)}&records-per-page=50`, { headers: H, signal: AbortSignal.timeout(20000) }); const x = await r.text();
      for (const m of x.matchAll(/<advertiser>([\s\S]*?)<\/advertiser>/g)) { const id = tag(m[1], "advertiser-id"); if (!id || seen.has(id)) continue; const epc = parseFloat(tag(m[1], "seven-day-epc")) || parseFloat(tag(m[1], "three-month-epc")) || 0;
        seen.set(id, { id, name: tag(m[1], "advertiser-name"), status: tag(m[1], "account-status"), cat: tag(m[1], "primary-category").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(), epc, url: tag(m[1], "program-url") }); } } catch {}
  }
  const list = [...seen.values()].filter((a) => /active/i.test(a.status || "active")).sort((a, b) => b.epc - a.epc).slice(0, 80);
  await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES ('cj:available', ?, ?)").bind(new Date().toISOString(), JSON.stringify({ list })).run();
  return { ok: true, n: list.length };
}
// Siembra automática (cron cada hora): la ciudad SEO con menos datos recientes se carga de OSM (centro ±0,05°)
async function lvAutoSeed(env, slug) {
  const list = slug ? SEO_CITIES.filter((c) => c[0] === slug) : SEO_CITIES;
  for (const c of list) {
    const info = await missingTiles(env, c[2] - 0.05, c[3] - 0.05, c[2] + 0.05, c[3] + 0.05);
    if (!info.bb) continue;
    try { const j = await overpass(osmQuery(info.bb), null, 55000); const n = await storeHotels(env, j.elements || [], info.bb, "s"); return { city: c[0], n }; }
    catch (e) { const ph = await photon(info.bb).catch(() => []); const n = ph.length ? await storeHotelsOnly(env, ph) : 0; return { city: c[0], photon: n, err: String(e.message || e).slice(0, 80) }; }
  }
  return { done: true };
}
async function lvCjSync(env, days = 3) {
  if (!env.CJ_TOKEN) return { ok: false, err: "no CJ_TOKEN" };
  const now = new Date(), since = new Date(now.getTime() - days * 86400e3);
  const q = `{ publisherCommissions(forPublishers: ["8094558"], sincePostingDate: "${since.toISOString().slice(0, 19)}Z", beforePostingDate: "${now.toISOString().slice(0, 19)}Z") { count payloadComplete records { commissionId actionStatus postingDate advertiserName shopperId saleAmountUsd pubCommissionAmountUsd } } }`;
  const r = await fetch("https://commissions.api.cj.com/query", { method: "POST", headers: { authorization: "Bearer " + env.CJ_TOKEN, "content-type": "application/json" }, body: JSON.stringify({ query: q }), signal: AbortSignal.timeout(25000) });
  const j = await r.json();
  if (!j.data) return { ok: false, err: JSON.stringify(j.errors || j).slice(0, 300) };
  const recs = (j.data.publisherCommissions.records || []).filter((x) => /^lv_/.test(x.shopperId || ""));
  let added = 0, bookings = 0;
  for (const x of recs) {
    const sid = x.shopperId, vm = sid.match(/^lv_([A-Za-z0-9]{8,14})$/), hm = sid.match(/_([nwr]\d{1,14})$/);
    let vid = vm ? vm[1] : null;
    if (vid && !(await env.DB.prepare("SELECT 1 FROM lv_videos WHERE id = ?").bind(vid).first())) vid = null;
    const res = await env.DB.prepare("INSERT OR IGNORE INTO lv_cj (commission_id, sid, video_id, hotel_id, advertiser, sale_usd, comm_usd, status, posted_at, synced_at) VALUES (?,?,?,?,?,?,?,?,?,?)")
      .bind(String(x.commissionId), sid, vid, hm ? hm[1] : null, String(x.advertiserName || "").trim().slice(0, 80), +x.saleAmountUsd || 0, +x.pubCommissionAmountUsd || 0, x.actionStatus || "", x.postingDate, now.toISOString()).run();
    if (!res.meta || !res.meta.changes) { await env.DB.prepare("UPDATE lv_cj SET status = ? WHERE commission_id = ?").bind(x.actionStatus || "", String(x.commissionId)).run(); continue; }
    added++;
    if (vid) {
      const amt = +x.saleAmountUsd || 0;
      await env.DB.batch([
        env.DB.prepare("INSERT INTO lv_bookings (video_id, amount, currency, created_at, note) VALUES (?,?,?,?,?)").bind(vid, amt, "USD", x.postingDate, "CJ " + x.commissionId + " · " + String(x.advertiserName || "").trim()),
        env.DB.prepare("UPDATE lv_videos SET bookings = MAX(0, bookings + ?) WHERE id = ?").bind(amt > 0 ? 1 : amt < 0 ? -1 : 0, vid),
      ]);
      bookings++;
      await lvEarnMail(env, vid, amt, "USD").catch(() => {});
    }
  }
  return { ok: true, total: j.data.publisherCommissions.count, linkveo: recs.length, added, bookings };
}
// Códigos QR propios (v16.5): modo byte, corrección M, versiones 1 a 10, máscara con menor penalización. Devuelve SVG.
const QR_M = [null, [10, 1, 16, 0, 0], [16, 1, 28, 0, 0], [26, 1, 44, 0, 0], [18, 2, 32, 0, 0], [24, 2, 43, 0, 0], [16, 4, 27, 0, 0], [18, 4, 31, 0, 0], [22, 2, 38, 2, 39], [22, 3, 36, 2, 37], [26, 4, 43, 1, 44]];
const QR_AL = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
function qrRs(data, n) {
  // Reed-Solomon sobre GF(256) con polinomio 0x11D
  const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; } return z & 0xff; };
  const gen = new Array(n).fill(0); gen[n - 1] = 1; let root = 1;
  for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) { gen[j] = mul(gen[j], root); if (j + 1 < n) gen[j] ^= gen[j + 1]; } root = mul(root, 2); }
  const res = new Array(n).fill(0);
  for (const b of data) { const f = b ^ res.shift(); res.push(0); for (let i = 0; i < n; i++) res[i] ^= mul(gen[i], f); }
  return res;
}
function qrMatrix(text) {
  const bytes = [...new TextEncoder().encode(String(text))];
  let ver = 0;
  for (let v = 1; v <= 10; v++) { const t = QR_M[v], cap = t[1] * t[2] + t[3] * t[4]; if (4 + (v < 10 ? 8 : 16) + bytes.length * 8 <= cap * 8) { ver = v; break; } }
  if (!ver) throw new Error("qr: texto demasiado largo");
  const [ecn, b1, d1, b2, d2] = QR_M[ver], cap = b1 * d1 + b2 * d2;
  const bits = []; const put = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push((v >>> i) & 1); };
  put(4, 4); put(bytes.length, ver < 10 ? 8 : 16); for (const b of bytes) put(b, 8);
  put(0, Math.min(4, cap * 8 - bits.length)); while (bits.length % 8) bits.push(0);
  const cw = []; for (let i = 0; i < bits.length; i += 8) cw.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));
  for (let p = 0xec; cw.length < cap; p ^= 0xec ^ 0x11) cw.push(p);
  // bloques, corrección y entrelazado
  const blocks = []; let k = 0;
  for (let i = 0; i < b1 + b2; i++) { const len = i < b1 ? d1 : d2; const d = cw.slice(k, k + len); k += len; blocks.push({ d, e: qrRs(d, ecn) }); }
  const out = [];
  for (let i = 0; i < Math.max(d1, d2); i++) for (const b of blocks) if (i < b.d.length) out.push(b.d[i]);
  for (let i = 0; i < ecn; i++) for (const b of blocks) out.push(b.e[i]);
  const size = ver * 4 + 17;
  const M = Array.from({ length: size }, () => new Array(size).fill(false)), F = Array.from({ length: size }, () => new Array(size).fill(false));
  const set = (x, y, v) => { M[y][x] = !!v; F[y][x] = true; };
  // patrones de búsqueda, separadores, sincronización, alineación
  for (const [cx, cy] of [[3, 3], [size - 4, 3], [3, size - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const x = cx + dx, y = cy + dy; if (x < 0 || y < 0 || x >= size || y >= size) continue; const d = Math.max(Math.abs(dx), Math.abs(dy)); set(x, y, d !== 2 && d !== 4); }
  for (let i = 0; i < size; i++) { if (!F[6][i]) set(i, 6, i % 2 === 0); if (!F[i][6]) set(6, i, i % 2 === 0); }
  const al = QR_AL[ver];
  for (const ay of al) for (const ax of al) { if ((ax === 6 && ay === 6) || (ax === 6 && ay === al[al.length - 1]) || (ay === 6 && ax === al[al.length - 1])) continue; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }
  // reservar zonas de formato y versión
  const fmt = (mask) => {
    const d = (0 << 3) | mask; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
    const b = ((d << 10) | r) ^ 0x5412;
    for (let i = 0; i <= 5; i++) set(8, i, (b >>> i) & 1);
    set(8, 7, (b >>> 6) & 1); set(8, 8, (b >>> 7) & 1); set(7, 8, (b >>> 8) & 1);
    for (let i = 9; i < 15; i++) set(14 - i, 8, (b >>> i) & 1);
    for (let i = 0; i < 8; i++) set(size - 1 - i, 8, (b >>> i) & 1);
    for (let i = 8; i < 15; i++) set(8, size - 15 + i, (b >>> i) & 1);
    set(8, size - 8, 1);
  };
  fmt(0);
  if (ver >= 7) { let r = ver; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25); const b = (ver << 12) | r; for (let i = 0; i < 18; i++) { const v = (b >>> i) & 1, a = size - 11 + (i % 3), c = Math.floor(i / 3); set(a, c, v); set(c, a, v); } }
  // datos en zigzag
  const allBits = []; for (const b of out) for (let i = 7; i >= 0; i--) allBits.push((b >>> i) & 1);
  let bi = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) {
      const x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert;
      if (!F[y][x] && bi < allBits.length) { M[y][x] = allBits[bi] === 1; bi++; } else if (!F[y][x]) { M[y][x] = false; }
    }
  }
  const MASKS = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x) => x % 3 === 0, (x, y) => (x + y) % 3 === 0, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => x * y % 2 + x * y % 3 === 0, (x, y) => (x * y % 2 + x * y % 3) % 2 === 0, (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0];
  const apply = (m) => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!F[y][x] && MASKS[m](x, y)) M[y][x] = !M[y][x]; };
  const penalty = () => {
    let p = 0;
    for (let pass = 0; pass < 2; pass++) for (let a = 0; a < size; a++) { let run = 1; for (let b = 1; b < size; b++) { const c = pass ? M[b][a] : M[a][b], pr = pass ? M[b - 1][a] : M[a][b - 1]; if (c === pr) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1; } }
    for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) { const c = M[y][x]; if (c === M[y][x + 1] && c === M[y + 1][x] && c === M[y + 1][x + 1]) p += 3; }
    const pat = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0], pat2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
    for (let a = 0; a < size; a++) for (let b = 0; b <= size - 11; b++) for (const pt of [pat, pat2]) { let h = true, v = true; for (let i = 0; i < 11; i++) { if (M[a][b + i] !== !!pt[i]) h = false; if (M[b + i][a] !== !!pt[i]) v = false; } if (h) p += 40; if (v) p += 40; }
    let dark = 0; for (const row of M) for (const c of row) if (c) dark++;
    p += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
    return p;
  };
  let best = 0, bestP = Infinity;
  for (let m = 0; m < 8; m++) { apply(m); fmt(m); const p = penalty(); if (p < bestP) { bestP = p; best = m; } apply(m); }
  apply(best); fmt(best);
  return M;
}
function qrSvg(text, opt = {}) {
  const M = qrMatrix(text), n = M.length, q = opt.margin == null ? 4 : opt.margin, s = n + q * 2;
  let d = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (M[y][x]) d += `M${x + q} ${y + q}h1v1h-1z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}" shape-rendering="crispEdges"${opt.size ? ` width="${opt.size}" height="${opt.size}"` : ""}><rect width="${s}" height="${s}" fill="${opt.bg || "#fff"}"/><path d="${d}" fill="${opt.fg || "#000"}"/></svg>`;
}

// U40: versiones en alemán (/de/) y francés (/fr/) de portada, "gana" y guías de ciudad.
// Páginas SSR propias (sin la app), enlazadas con hreflang a las versiones ES/EN; los botones llevan a la app en inglés.
const INTL_CITY = { de: {"Lisbon": "Lissabon", "Rome": "Rom", "Milan": "Mailand", "Florence": "Florenz", "Venice": "Venedig", "Naples": "Neapel", "Prague": "Prag", "Vienna": "Wien", "Copenhagen": "Kopenhagen", "Athens": "Athen", "Brussels": "Brüssel", "Munich": "München", "Seville": "Sevilla", "Cordoba": "Córdoba", "Mexico City": "Mexiko-Stadt", "Warsaw": "Warschau", "Krakow": "Krakau", "Zurich": "Zürich", "Geneva": "Genf", "Cairo": "Kairo", "Cape Town": "Kapstadt", "Moscow": "Moskau", "Tokyo": "Tokio", "Rio de Janeiro": "Rio de Janeiro", "Havana": "Havanna", "Nice": "Nizza", "Marseille": "Marseille", "Hamburg": "Hamburg"},
  fr: {"London": "Londres", "Lisbon": "Lisbonne", "Rome": "Rome", "Milan": "Milan", "Florence": "Florence", "Venice": "Venise", "Naples": "Naples", "Prague": "Prague", "Vienna": "Vienne", "Copenhagen": "Copenhague", "Athens": "Athènes", "Brussels": "Bruxelles", "Munich": "Munich", "Seville": "Séville", "Mexico City": "Mexico", "Warsaw": "Varsovie", "Krakow": "Cracovie", "Geneva": "Genève", "Cairo": "Le Caire", "Cape Town": "Le Cap", "Tokyo": "Tokyo", "Havana": "La Havane", "Hamburg": "Hambourg", "Edinburgh": "Édimbourg", "Dublin": "Dublin", "Porto": "Porto", "Barcelona": "Barcelone", "Valencia": "Valence", "Cadiz": "Cadix", "Berlin": "Berlin", "Amsterdam": "Amsterdam", "Istanbul": "Istanbul", "Beijing": "Pékin", "Singapore": "Singapour", "New York": "New York"},
  // U80: portugués (europeo). Traducción automática PENDIENTE DE REVISIÓN NATIVA, como DE/FR.
  pt: {"London": "Londres", "Lisbon": "Lisboa", "Rome": "Roma", "Milan": "Milão", "Florence": "Florença", "Venice": "Veneza", "Naples": "Nápoles", "Prague": "Praga", "Vienna": "Viena", "Copenhagen": "Copenhaga", "Athens": "Atenas", "Brussels": "Bruxelas", "Munich": "Munique", "Seville": "Sevilha", "Cordoba": "Córdova", "Mexico City": "Cidade do México", "Warsaw": "Varsóvia", "Krakow": "Cracóvia", "Zurich": "Zurique", "Geneva": "Genebra", "Cairo": "Cairo", "Cape Town": "Cidade do Cabo", "Tokyo": "Tóquio", "Havana": "Havana", "Nice": "Nice", "Marseille": "Marselha", "Hamburg": "Hamburgo", "Edinburgh": "Edimburgo", "Dublin": "Dublin", "Porto": "Porto", "Barcelona": "Barcelona", "Valencia": "Valência", "Cadiz": "Cádis", "Berlin": "Berlim", "Amsterdam": "Amesterdão", "Istanbul": "Istambul", "Beijing": "Pequim", "Singapore": "Singapura", "New York": "Nova Iorque", "Stockholm": "Estocolmo", "Bangkok": "Banguecoque"},
  // U81: italiano. Traducción automática PENDIENTE DE REVISIÓN NATIVA, como DE/FR/PT.
  it: {"London": "Londra", "Lisbon": "Lisbona", "Rome": "Roma", "Milan": "Milano", "Florence": "Firenze", "Venice": "Venezia", "Naples": "Napoli", "Prague": "Praga", "Vienna": "Vienna", "Copenhagen": "Copenaghen", "Athens": "Atene", "Brussels": "Bruxelles", "Munich": "Monaco di Baviera", "Seville": "Siviglia", "Cordoba": "Cordova", "Mexico City": "Città del Messico", "Warsaw": "Varsavia", "Krakow": "Cracovia", "Zurich": "Zurigo", "Geneva": "Ginevra", "Cairo": "Il Cairo", "Cape Town": "Città del Capo", "Tokyo": "Tokyo", "Havana": "L'Avana", "Nice": "Nizza", "Marseille": "Marsiglia", "Hamburg": "Amburgo", "Edinburgh": "Edimburgo", "Dublin": "Dublino", "Porto": "Porto", "Barcelona": "Barcellona", "Valencia": "Valencia", "Cadiz": "Cadice", "Berlin": "Berlino", "Amsterdam": "Amsterdam", "Istanbul": "Istanbul", "Beijing": "Pechino", "Singapore": "Singapore", "New York": "New York", "Stockholm": "Stoccolma", "Bangkok": "Bangkok", "Malaga": "Malaga", "Granada": "Granada"} };
const INTL_T = {
  de: { lang: "de", earn: "verdienen", city: "staedte",
    homeT: "Linkveo · Hotels, Restaurants und Museen von innen sehen", homeD: "Echte 60-Sekunden-Videos von Hotels, Restaurants und Museen, vor Ort gedreht und unbearbeitet. Kostenlos, ohne Anmeldung.",
    homeH: "Sieh es dir von innen an, bevor du hingehst", homeP: "Echte Videos von bis zu 60 Sekunden, vor Ort gedreht und unbearbeitet. Kein Werbefoto, kein Filter. Kostenlos und ohne Anmeldung.",
    steps: [["🗺️", "Ort auf der Karte wählen", "Hotels, Restaurants, Museen und Ausflüge in über 120 Städten."], ["🎬", "Video ansehen", "Kurze Hochformat-Videos von Leuten, die wirklich dort waren. Per GPS bestätigt."], ["🛏️", "Zum gleichen Preis buchen", "Die Buchung läuft über Booking.com und Partner. Du zahlst nicht mehr."]],
    openMap: "Karte öffnen", citiesH: "Städte", earnL: "Mit Videos verdienen", appNote: "Die App ist derzeit auf Englisch und Spanisch verfügbar.",
    earnT: "Mit deinem Handy Orte filmen und pro Buchung verdienen · Linkveo", earnD: "Filme Hotels, Restaurants und Museen ohne Video. Wenn jemand über dein Video bucht, bekommst du 2 % des Betrags.",
    earnH: "Filme Orte ohne Video und verdiene an jeder Buchung", earnP: "Rosa Pins auf der Karte haben noch kein Video: das sind Missionen. Geh hin, filme bis zu 60 Sekunden im Hochformat, und wenn jemand über dein Video bucht, bekommst du 2 % des Buchungsbetrags.",
    earnFaq: [["Brauche ich Follower?", "Nein. Dein Video erscheint auf der Seite des Ortes. Entscheidend ist der Ort, nicht dein Konto."], ["Wie viel verdiene ich?", "2 % jeder Buchung, die über dein Video kommt. Viele Videos bringen keine Buchung; es gibt kein Gehalt und kein garantiertes Minimum."], ["Wie wird bestätigt, dass ich dort war?", "Per GPS: Du musst weniger als 150 m vom Ort entfernt sein."]],
    earnCta: "Missionen in meiner Nähe", cityT: (c) => `Hotels und Orte in ${c} von innen · Linkveo`, cityD: (c, n) => `${n} Hotels, Restaurants und Museen in ${c} mit echten Videos, Fotos und Fußweg. Sieh es dir an, bevor du buchst.`,
    cityH: (c) => `${c} von innen`, cityP: (c, n, v) => `${n} Orte in ${c} auf der Karte, ${v} schon mit echtem Video. Die übrigen sind Missionen.`, hotelsH: (c) => `Hotels im Zentrum von ${c}`, more: "Weitere Städte", home: "Startseite" },
  fr: { lang: "fr", earn: "gagner", city: "villes",
    homeT: "Linkveo · Voir les hôtels, restaurants et musées de l'intérieur", homeD: "De vraies vidéos de 60 secondes d'hôtels, restaurants et musées, filmées sur place et sans retouche. Gratuit, sans inscription.",
    homeH: "Regardez l'intérieur avant d'y aller", homeP: "De vraies vidéos de 60 secondes maximum, filmées sur place et sans retouche. Pas de photo publicitaire, pas de filtre. Gratuit et sans inscription.",
    steps: [["🗺️", "Choisissez un lieu sur la carte", "Hôtels, restaurants, musées et activités dans plus de 120 villes."], ["🎬", "Regardez la vidéo", "Des vidéos verticales courtes, tournées par des gens qui y sont allés. Vérifiées par GPS."], ["🛏️", "Réservez au même prix", "La réservation passe par Booking.com et des partenaires. Vous ne payez pas plus."]],
    openMap: "Ouvrir la carte", citiesH: "Villes", earnL: "Gagner avec vos vidéos", appNote: "L'application est pour l'instant disponible en anglais et en espagnol.",
    earnT: "Filmez des lieux avec votre téléphone et gagnez sur chaque réservation · Linkveo", earnD: "Filmez des hôtels, restaurants et musées sans vidéo. Si quelqu'un réserve depuis votre vidéo, vous touchez 2 % du montant.",
    earnH: "Filmez des lieux sans vidéo et gagnez sur chaque réservation", earnP: "Les repères roses sur la carte n'ont pas encore de vidéo : ce sont des missions. Allez-y, filmez jusqu'à 60 secondes à la verticale, et si quelqu'un réserve depuis votre vidéo, vous touchez 2 % du montant de la réservation.",
    earnFaq: [["Faut-il des abonnés ?", "Non. Votre vidéo apparaît sur la page du lieu. Ce qui compte, c'est le lieu, pas votre compte."], ["Combien vais-je gagner ?", "2 % de chaque réservation qui vient de votre vidéo. Beaucoup de vidéos n'apportent aucune réservation ; il n'y a ni salaire ni minimum garanti."], ["Comment vérifie-t-on que j'y étais ?", "Par GPS : vous devez être à moins de 150 m du lieu."]],
    earnCta: "Missions près de moi", cityT: (c) => `Hôtels et lieux à ${c} de l'intérieur · Linkveo`, cityD: (c, n) => `${n} hôtels, restaurants et musées à ${c} avec de vraies vidéos, des photos et la distance à pied. Regardez avant de réserver.`,
    cityH: (c) => `${c} de l'intérieur`, cityP: (c, n, v) => `${n} lieux à ${c} sur la carte, dont ${v} déjà avec une vraie vidéo. Les autres sont des missions.`, hotelsH: (c) => `Hôtels dans le centre de ${c}`, more: "Autres villes", home: "Accueil" },
  pt: { lang: "pt", earn: "ganhar", city: "cidades",
    homeT: "Linkveo · Veja hotéis, restaurantes e museus por dentro", homeD: "Vídeos reais de 60 segundos de hotéis, restaurantes e museus, gravados no local e sem edição. Grátis, sem registo.",
    homeH: "Veja por dentro antes de ir", homeP: "Vídeos reais de até 60 segundos, gravados no local e sem edição. Sem fotos publicitárias, sem filtros. Grátis e sem registo.",
    steps: [["🗺️", "Escolha um sítio no mapa", "Hotéis, restaurantes, museus e passeios em mais de 120 cidades."], ["🎬", "Veja o vídeo", "Vídeos verticais curtos, de pessoas que estiveram lá. Verificados por GPS."], ["🛏️", "Reserve pelo mesmo preço", "A reserva é feita na Booking.com e em parceiros. Não paga mais."]],
    openMap: "Abrir o mapa", citiesH: "Cidades", earnL: "Ganhar com vídeos", appNote: "A aplicação está, por agora, disponível em inglês e espanhol.",
    earnT: "Grave sítios com o telemóvel e ganhe com cada reserva · Linkveo", earnD: "Grave hotéis, restaurantes e museus sem vídeo. Se alguém reservar a partir do seu vídeo, recebe 2 % do valor.",
    earnH: "Grave sítios sem vídeo e ganhe com cada reserva", earnP: "Os marcadores cor-de-rosa no mapa ainda não têm vídeo: são missões. Vá lá, grave até 60 segundos na vertical e, se alguém reservar a partir do seu vídeo, recebe 2 % do valor da reserva.",
    earnFaq: [["Preciso de seguidores?", "Não. O seu vídeo aparece na página do sítio. O que conta é o sítio, não a sua conta."], ["Quanto vou ganhar?", "2 % de cada reserva que venha do seu vídeo. Muitos vídeos não trazem nenhuma reserva; não há salário nem mínimo garantido."], ["Como se confirma que estive lá?", "Por GPS: tem de estar a menos de 150 m do sítio."]],
    earnCta: "Missões perto de mim", cityT: (c) => `Hotéis e sítios de ${c} por dentro · Linkveo`, cityD: (c, n) => `${n} hotéis, restaurantes e museus em ${c} com vídeos reais, fotos e distância a pé. Veja antes de reservar.`,
    cityH: (c) => `${c} por dentro`, cityP: (c, n, v) => `${n} sítios em ${c} no mapa, ${v} já com vídeo real. Os restantes são missões.`, hotelsH: (c) => `Hotéis no centro de ${c}`, more: "Outras cidades", home: "Início" },
  it: { lang: "it", earn: "guadagnare", city: "citta",
    homeT: "Linkveo · Guarda hotel, ristoranti e musei dall'interno", homeD: "Video veri di 60 secondi di hotel, ristoranti e musei, girati sul posto e senza ritocchi. Gratis, senza registrazione.",
    homeH: "Guarda dentro prima di andarci", homeP: "Video veri fino a 60 secondi, girati sul posto e senza ritocchi. Niente foto pubblicitarie, niente filtri. Gratis e senza registrazione.",
    steps: [["🗺️", "Scegli un posto sulla mappa", "Hotel, ristoranti, musei ed escursioni in oltre 120 città."], ["🎬", "Guarda il video", "Brevi video verticali di persone che ci sono state davvero. Verificati con il GPS."], ["🛏️", "Prenota allo stesso prezzo", "La prenotazione passa da Booking.com e partner. Non paghi di più."]],
    openMap: "Apri la mappa", citiesH: "Città", earnL: "Guadagna con i video", appNote: "Per ora l'app è disponibile in inglese e spagnolo.",
    earnT: "Riprendi posti con il telefono e guadagna su ogni prenotazione · Linkveo", earnD: "Riprendi hotel, ristoranti e musei senza video. Se qualcuno prenota dal tuo video, ricevi il 2 % dell'importo.",
    earnH: "Riprendi posti senza video e guadagna su ogni prenotazione", earnP: "I segnaposto rosa sulla mappa non hanno ancora un video: sono missioni. Vai sul posto, gira fino a 60 secondi in verticale e, se qualcuno prenota dal tuo video, ricevi il 2 % dell'importo della prenotazione.",
    earnFaq: [["Servono follower?", "No. Il tuo video appare nella pagina del posto. Conta il posto, non il tuo profilo."], ["Quanto guadagno?", "Il 2 % di ogni prenotazione che arriva dal tuo video. Molti video non portano nessuna prenotazione; non c'è stipendio né minimo garantito."], ["Come si verifica che ero lì?", "Con il GPS: devi essere a meno di 150 m dal posto."]],
    earnCta: "Missioni vicino a me", cityT: (c) => `Hotel e posti di ${c} dall'interno · Linkveo`, cityD: (c, n) => `${n} hotel, ristoranti e musei a ${c} con video veri, foto e distanza a piedi. Guarda prima di prenotare.`,
    cityH: (c) => `${c} dall'interno`, cityP: (c, n, v) => `${n} posti a ${c} sulla mappa, ${v} già con un video vero. Gli altri sono missioni.`, hotelsH: (c) => `Hotel nel centro di ${c}`, more: "Altre città", home: "Home" } };
const intlCity = (l, c) => { const en = cityEn(c[1]); return (INTL_CITY[l] && INTL_CITY[l][en]) || en; };
const INTL_TOP = () => SEO_CITIES.slice(0, 48);
// equivalencias: clave -> [es, en, de, fr]
const INTL_L = ["es", "en", "de", "fr", "pt", "it"];
const intlUrls = (k, slug) => k === "home" ? ["/", "/en/", "/de/", "/fr/", "/pt/", "/it/"] : k === "earn" ? ["/gana", "/en/gana", "/de/verdienen", "/fr/gagner", "/pt/ganhar", "/it/guadagnare"] : [`/sitios/${slug}`, `/en/sitios/${slug}`, `/de/staedte/${slug}`, `/fr/villes/${slug}`, `/pt/cidades/${slug}`, `/it/citta/${slug}`];
const intlAltTags = (k, slug) => { const u = intlUrls(k, slug); return INTL_L.map((l, i) => `<link rel="alternate" hreflang="${l}" href="https://linkveo.com${u[i]}">`).join("") + `<link rel="alternate" hreflang="x-default" href="https://linkveo.com${u[0]}">`; };
const intlIsPath = (p) => /^\/(de|fr|pt|it)\/?$/.test(p) || p === "/de/verdienen" || p === "/fr/gagner" || p === "/pt/ganhar" || p === "/it/guadagnare" || /^\/it\/citta\/[a-z0-9-]{2,40}$/.test(p) || /^\/de\/staedte\/[a-z0-9-]{2,40}$/.test(p) || /^\/fr\/villes\/[a-z0-9-]{2,40}$/.test(p) || /^\/pt\/cidades\/[a-z0-9-]{2,40}$/.test(p);
async function lvIntl(req, env, url) {
  const p = url.pathname.replace(/\/$/, "") || "/", l = p.slice(1, 3), T = INTL_T[l];
  if (!T) return null;
  const E = (x) => String(x == null ? "" : x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let k = "home", slug = null, title = T.homeT, desc = T.homeD, body = "", ld = null;
  const cityLinks = (skip) => `<p class="cl">${INTL_TOP().filter((c) => c[0] !== skip).map((c) => `<a href="/${l}/${T.city}/${c[0]}">${E(intlCity(l, c))}</a>`).join("")}</p>`;
  if (p === `/${l}`) {
    body = `<h1>${E(T.homeH)}</h1><p class="lead">${E(T.homeP)}</p><div class="st">${T.steps.map(([e, h, d]) => `<div><b>${e} ${E(h)}</b><p>${E(d)}</p></div>`).join("")}</div><p><a class="btn" href="/en/mapa?src=${l}">${E(T.openMap)}</a> <a class="btn g" href="/${l}/${T.earn}">${E(T.earnL)}</a></p><h2>${E(T.citiesH)}</h2>${cityLinks()}`;
  } else if (p === `/${l}/${T.earn}`) {
    k = "earn"; title = T.earnT; desc = T.earnD;
    body = `<h1>${E(T.earnH)}</h1><p class="lead">${E(T.earnP)}</p>${T.earnFaq.map(([q, a]) => `<h2 style="font-size:19px;margin-top:26px">${E(q)}</h2><p>${E(a)}</p>`).join("")}<p><a class="btn" href="/en/mapa?near=1&src=${l}">${E(T.earnCta)}</a></p>`;
    ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: T.earnFaq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  } else {
    slug = p.split("/")[3]; const c = SEO_CITIES.find((x) => x[0] === slug);
    if (!c) return null;
    k = "city"; const cn = intlCity(l, c);
    const [r, rows] = await Promise.all([lvEarnRows(env, c).catch(() => ({ places: 0, filmed: 0 })), barrioRows(env, c).catch(() => [])]);
    title = T.cityT(cn); desc = T.cityD(cn, r.places);
    body = `<nav class="bc"><a href="/${l}/">${E(T.home)}</a> › <span>${E(cn)}</span></nav><h1>${E(T.cityH(cn))}</h1><p class="lead">${E(T.cityP(cn, r.places, r.filmed))}</p><p><a class="btn" href="/en/mapa?lat=${c[2]}&lng=${c[3]}&z=14&src=${l}">${E(T.openMap)}</a></p>${rows.length ? `<h2>${E(T.hotelsH(cn))}</h2><ol>${rows.slice(0, 30).map((h) => `<li><a href="/en/hotel/${h.id}">${E(h.name)}</a> · ${h.d} m</li>`).join("")}</ol>` : ""}<h2>${E(T.more)}</h2>${cityLinks(slug)}`;
    ld = { "@context": "https://schema.org", "@type": "ItemList", name: T.hotelsH(cn), itemListElement: rows.slice(0, 30).map((h, i) => ({ "@type": "ListItem", position: i + 1, name: h.name, url: "https://linkveo.com/en/hotel/" + h.id })) };
  }
  const canon = "https://linkveo.com" + intlUrls(k, slug)[INTL_L.indexOf(l)];
  const html = `<!DOCTYPE html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${E(title)}</title><meta name="description" content="${E(desc)}"><link rel="canonical" href="${canon}">${intlAltTags(k, slug)}<meta property="og:title" content="${E(title)}"><meta property="og:description" content="${E(desc)}"><meta property="og:url" content="${canon}"><meta property="og:image" content="https://linkveo.com/og-videos.png"><link rel="icon" href="/favicon.ico">${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>` : ""}<style>body{margin:0;font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#222;background:#fff}header,main,footer{max-width:880px;margin:0 auto;padding:16px 20px}header{display:flex;justify-content:space-between;align-items:center;gap:12px}header a{color:#222;text-decoration:none}.logo{font-weight:800;font-size:20px;color:#ff385c}.lg a{margin-left:10px;font-size:14px;color:#717171}h1{font-size:clamp(28px,5vw,42px);line-height:1.15;margin:18px 0 10px}h2{margin-top:34px}.lead{font-size:18px;color:#444}.btn{display:inline-block;background:#d70466;color:#fff;padding:12px 20px;border-radius:12px;text-decoration:none;font-weight:700;margin:6px 6px 6px 0}.btn.g{background:#f2f2f2;color:#222}.st{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));margin:22px 0}.st div{border:1px solid #eee;border-radius:16px;padding:14px 16px}.st p{margin:6px 0 0;color:#555;font-size:15px}.cl a{display:inline-block;margin:0 8px 8px 0;padding:6px 12px;border:1px solid #e5e5e5;border-radius:999px;color:#222;text-decoration:none;font-size:14px}ol{padding-left:22px}ol a{color:#222}.bc{font-size:14px;color:#717171}.bc a{color:#717171}footer{color:#666;font-size:13px;border-top:1px solid #eee;margin-top:40px}footer a{color:#444}</style></head><body><header><a class="logo" href="/${l}/">linkveo</a><span class="lg">${INTL_L.map((x, i) => `<a href="${intlUrls(k, slug)[i]}" hreflang="${x}">${x.toUpperCase()}</a>`).join("")}</span></header><main>${body}</main><footer><p>${E(T.appNote)} · <a href="/privacidad">Privacy</a> · © ${new Date().getFullYear()} Equinox Investment Group LLC</p></footer></body></html>`;
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=600", "x-content-type-options": "nosniff", "content-language": l } });
}
const lvIntlSeo = () => ["de", "fr", "pt", "it"].flatMap((l) => { const T = INTL_T[l]; return [`/${l}/`, `/${l}/${T.earn}`].concat(SEO_CITIES.map((c) => `/${l}/${T.city}/${c[0]}`)); }).map((u) => `<url><loc>https://linkveo.com${u}</loc><changefreq>weekly</changefreq></url>`);

// U42: cifras reales y notas de prensa generadas con los datos del momento (sin inventar: lo que es 0 no se menciona)
async function lvPress(env, es) {
  const v = await env.DB.prepare("SELECT COUNT(*) videos, COUNT(DISTINCT user_id) creators, COUNT(DISTINCT hotel_id) filmed FROM lv_videos WHERE status = 'live'").first().catch(() => ({ videos: 0, creators: 0, filmed: 0 }));
  const pl = await env.DB.prepare("SELECT COUNT(*) n FROM lv_hotels WHERE cat != 'closed'").first().catch(() => ({ n: 0 }));
  const places = pl ? pl.n || 0 : 0, cities = SEO_CITIES.length, videos = v.videos || 0, creators = v.creators || 0, filmed = v.filmed || 0;
  const nf = (n) => Number(n).toLocaleString(es ? "es-ES" : "en-GB");
  const d = new Date().toISOString().slice(0, 10), dd = new Date().toLocaleDateString(es ? "es-ES" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const facts = (es ? [
    `${nf(places)} sitios en el mapa (hoteles, restaurantes, museos y planes)`, `${cities} ciudades con guía propia`,
    videos ? `${nf(videos)} vídeos publicados de ${nf(filmed)} sitios, grabados por ${nf(creators)} creadores` : "", "Vídeos de hasta 60 s, verificados por GPS a menos de 150 m del sitio", "El creador recibe el 2 % de cada reserva que sale de su vídeo"
  ] : [
    `${nf(places)} places on the map (hotels, restaurants, museums and things to do)`, `${cities} cities with their own guide`,
    videos ? `${nf(videos)} videos published of ${nf(filmed)} places, filmed by ${nf(creators)} creators` : "", "Videos up to 60 s, GPS-verified within 150 m of the place", "Creators get 2% of every booking that comes from their video"
  ]).filter(Boolean);
  const notes = es ? [
    { t: "Linkveo lanza un mapa para ver hoteles, restaurantes y museos por dentro antes de ir", d: dd, body: [
      `Linkveo (linkveo.com) es un mapa de vídeos reales y sin retocar de hoteles, restaurantes, museos y planes, grabados en el propio sitio por viajeros. Cada vídeo dura hasta 60 segundos y se verifica por GPS: quien graba tiene que estar a menos de 150 metros.`,
      `El mapa reúne ${nf(places)} sitios y ${cities} ciudades con guía propia${videos ? `, con ${nf(videos)} vídeos ya publicados por ${nf(creators)} creadores` : ""}. Los sitios que aún no tienen vídeo aparecen como misiones abiertas.`,
      "Linkveo es gratis para viajeros y creadores. Gana una comisión de afiliado de los socios de reserva, sin coste extra para quien reserva, y comparte el 2 % de cada reserva con quien grabó el vídeo.",
      "Linkveo es un producto de Equinox Investment Group LLC. Contacto de prensa: hola@linkveo.com." ] },
    { t: "Linkveo abre misiones para que cualquiera grabe su ciudad con el móvil", d: dd, body: [
      `${nf(Math.max(0, places - filmed))} sitios del mapa de Linkveo todavía no tienen vídeo. Cualquiera puede elegir uno, ir allí y grabarlo con el móvil en menos de un minuto, sin necesidad de seguidores.`,
      "Si alguien reserva desde ese vídeo, quien lo grabó recibe el 2 % del importe. No hay sueldo ni mínimo garantizado: muchos vídeos no generan ninguna reserva. El GPS confirma que el vídeo se grabó en el sitio.",
      "Linkveo es un producto de Equinox Investment Group LLC. Contacto de prensa: hola@linkveo.com." ] }
  ] : [
    { t: "Linkveo launches a map to see hotels, restaurants and museums inside before you go", d: dd, body: [
      "Linkveo (linkveo.com) is a map of real, unretouched videos of hotels, restaurants, museums and things to do, filmed on site by travelers. Each video is up to 60 seconds long and GPS-verified: the person filming must be within 150 metres.",
      `The map covers ${nf(places)} places and ${cities} cities with their own guide${videos ? `, with ${nf(videos)} videos already published by ${nf(creators)} creators` : ""}. Places without a video show up as open missions.`,
      "Linkveo is free for travelers and creators. It earns an affiliate commission from booking partners, at no extra cost to whoever books, and shares 2% of each booking with the person who filmed the video.",
      "Linkveo is a product of Equinox Investment Group LLC. Press contact: hola@linkveo.com." ] },
    { t: "Linkveo opens missions so anyone can film their city on their phone", d: dd, body: [
      `${nf(Math.max(0, places - filmed))} places on the Linkveo map still have no video. Anyone can pick one, go there and film it on their phone in under a minute, no followers needed.`,
      "If someone books from that video, the person who filmed it gets 2% of the amount. There is no salary or guaranteed minimum: many videos bring no bookings at all. GPS confirms the video was filmed on site.",
      "Linkveo is a product of Equinox Investment Group LLC. Press contact: hola@linkveo.com." ] }
  ];
  return { date: d, stats: { places, cities, videos, creators, filmed }, facts, notes };
}

// U43: Linkveo en números. Todo sale de la base de datos en el momento; nada se redondea hacia arriba.
// U55: /transparencia. Lo que pasa cada mes (este y el anterior), en directo de D1 y sin redondear: vídeos publicados,
// creadores que publicaron, clics a socios, reservas desde vídeos, comisiones que los socios confirman (CJ locked/closed),
// lo que generaron los creadores (2 %) y lo que se les ha pagado (pagos registrados). Solo agregados: nada que identifique a nadie.
// Los ceros se enseñan tal cual: es una página de cuentas, no de presumir.
async function lvTransp(env, es) {
  const now = new Date(), ym = (d) => d.toISOString().slice(0, 7);
  const m0 = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)), m1 = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1)), m2 = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));
  const one = (sql, ...a) => env.DB.prepare(sql).bind(...a).first().catch(() => null);
  const all = (sql, ...a) => env.DB.prepare(sql).bind(...a).all().then((r) => r.results || []).catch(() => []);
  const nf = (n) => Number(n || 0).toLocaleString(es ? "es-ES" : "en-GB");
  const money = (by) => { const e = Object.entries(by).filter(([, x]) => x > 0); return e.length ? e.map(([c, x]) => x.toLocaleString(es ? "es-ES" : "en-GB", { style: "currency", currency: c })).join(" + ") : (0).toLocaleString(es ? "es-ES" : "en-GB", { style: "currency", currency: "USD" }); };
  const sumBy = (rows, f) => rows.reduce((a, r) => { const c = String(r.c || "USD").toUpperCase().slice(0, 3); a[c] = Math.round(((a[c] || 0) + f(r)) * 100) / 100; return a; }, {});
  const month = async (a, b) => {
    const A = a.toISOString(), B = b.toISOString(), dA = A.slice(0, 10), dB = B.slice(0, 10);
    const [v, cl, bk, cj, pays] = await Promise.all([
      one("SELECT COUNT(*) n, COUNT(DISTINCT user_id) u FROM lv_videos WHERE status = 'live' AND created_at >= ? AND created_at < ?", A, B),
      one("SELECT COUNT(*) n FROM lv_clicks WHERE day >= ? AND day < ?", dA, dB),
      all("SELECT amount a, currency c FROM lv_bookings WHERE created_at >= ? AND created_at < ? AND amount > 0", A, B),
      one("SELECT COUNT(*) n, COALESCE(SUM(comm_usd), 0) s FROM lv_cj WHERE lower(status) IN ('locked', 'closed') AND posted_at >= ? AND posted_at < ?", A, B),
      all("SELECT json FROM extras WHERE k LIKE 'pay:%' AND created_at >= ? AND created_at < ?", A, B)
    ]);
    const pj = pays.map((p) => { try { const j = JSON.parse(p.json); return { a: +j.amount || 0, c: j.cur || "EUR" }; } catch { return { a: 0, c: "EUR" }; } });
    const share = sumBy(bk, (r) => (+r.a || 0) * LV_SHARE), paid = sumBy(pj, (r) => r.a);
    return {
      m: ym(a), label: a.toLocaleString(es ? "es-ES" : "en-GB", { month: "long", year: "numeric", timeZone: "UTC" }),
      rows: [
        { k: "videos", n: v ? v.n : 0, v: nf(v ? v.n : 0), l: es ? "vídeos publicados" : "videos published" },
        { k: "creators", n: v ? v.u : 0, v: nf(v ? v.u : 0), l: es ? "creadores que publicaron" : "creators who published" },
        { k: "clicks", n: cl ? cl.n : 0, v: nf(cl ? cl.n : 0), l: es ? "clics a socios para reservar" : "clicks to partners to book" },
        { k: "bookings", n: bk.length, v: nf(bk.length), l: es ? "reservas desde vídeos" : "bookings from videos" },
        { k: "comm", n: cj ? cj.s : 0, v: money(cj && cj.s ? { USD: Math.round(cj.s * 100) / 100 } : {}), l: es ? "comisiones confirmadas por los socios" : "commissions confirmed by partners" },
        { k: "share", n: Object.values(share).reduce((x, y) => x + y, 0), v: money(share), l: es ? "generado para creadores (2 % de sus reservas)" : "earned by creators (2% of their bookings)" },
        { k: "paid", n: Object.values(paid).reduce((x, y) => x + y, 0), v: money(paid), l: es ? "pagado a creadores" : "paid to creators" }
      ]
    };
  };
  const months = await Promise.all([month(m0, m2), month(m1, m0)]);
  return { at: now.toISOString(), months, note: es ? "Datos en directo de la base de datos de Linkveo, sin redondear. Las comisiones van en dólares porque así las paga la red de afiliación (CJ). Si una cifra es 0, es 0." : "Live data from the Linkveo database, not rounded. Commissions are in US dollars because that is how the affiliate network (CJ) pays them. If a figure is 0, it is 0." };
}
// U59: "No me graben". Las peticiones de un negocio (corrección kind norec, con nombre y email) se ven en /moderar >
// Correcciones de fichas y el admin las aplica al momento marcando "No se puede grabar". Si nadie las ha resuelto en 24 h,
// se aplican solas (cron horario): el sitio deja de salir como misión y /api/lv/upload rechaza vídeos suyos (ya existía ex.nr).
// Queda registro en extras nrlog:<sitio>:<fecha>. Un admin lo deshace desmarcando la casilla en la ficha.
async function lvNoRecApply(env) {
  const lim = new Date(Date.now() - 24 * 3600e3).toISOString();
  const rs = (await env.DB.prepare("SELECT k, created_at, json FROM extras WHERE k LIKE 'fx:%' AND created_at <= ? AND json LIKE '%\"kind\":\"norec\"%' LIMIT 50").bind(lim).all()).results || [];
  for (const r of rs) {
    const hid = r.k.split(":")[1];
    if (!/^[nwr]\d{1,14}$/.test(hid)) continue;
    let req = {};
    try { req = JSON.parse(r.json); } catch {}
    const now = new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare("UPDATE lv_hotels SET ex = json_set(COALESCE(ex, '{}'), '$.nr', 1) WHERE id = ?").bind(hid),
      env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("nrlog:" + hid + ":" + now, now, JSON.stringify({ ...req, by: "auto24h", applied: 1, asked: r.created_at })),
      env.DB.prepare("DELETE FROM extras WHERE k = ?").bind(r.k)
    ]);
  }
  return rs.length;
}
// U62: las filas que ya estaban en D1 no guardan las etiquetas de OSM, así que se marcan una sola vez por nombre, solo en la
// categoría "Qué ver" (cat sight, donde caen iglesias y hospitales con tourism=attraction). No se borra nada: ex.nr = 1 (no
// sale como misión y /api/lv/upload rechaza vídeos, igual que "No me graben") y ex.sv = 1 (marca del motivo). Si un admin
// lo desbloquea en /moderar (quita nr), sv se queda y esta pasada no lo vuelve a marcar. Corre una vez (extras u62:bf).
const LV_SENS_NAMES = ["iglesia", "catedral", "cathedral", "church", "chapel", "capilla", "ermita", "parroquia", "basilica", "basílica", "mezquita", "mosque", "moschee", "synagog", "sinagoga", "kirche", "église", "eglise", "chapelle", "cattedrale", "chiesa", "duomo", "monasterio", "monastery", "convento", "kloster", "abbey", "abadía", "santuario", "shrine", "hospital", "clínica", "clinica", "colegio", "escuela", "school", "guardería", "kindergarten"];
async function lvSensBackfill(env) {
  if (await env.DB.prepare("SELECT 1 FROM extras WHERE k = 'u62:bf'").first()) return 0;
  const like = LV_SENS_NAMES.map(() => "LOWER(name) LIKE ?").join(" OR ");
  const r = await env.DB.prepare(`UPDATE lv_hotels SET ex = json_set(CASE WHEN ex IS NULL OR NOT json_valid(ex) THEN '{}' ELSE ex END, '$.nr', 1, '$.sv', 1) WHERE cat = 'sight' AND json_extract(CASE WHEN json_valid(ex) THEN ex END, '$.sv') IS NULL AND LOWER(name) NOT LIKE '%muse%' AND (${like})`).bind(...LV_SENS_NAMES.map((n) => "%" + n + "%")).run();
  const n = (r.meta && r.meta.changes) || 0, now = new Date().toISOString();
  await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES ('u62:bf', ?, ?)").bind(now, JSON.stringify({ marked: n })).run();
  return n;
}
// U54: historial de cobros del creador. Cada reserva desde sus vídeos (y cada fijo de la U52, si está encendido) sale como
// pendiente (CJ aún no la ha cerrado: estados distintos de locked/closed), confirmada (CJ locked/closed o apuntada a mano por
// un admin) o pagada. "Pagada" sale de los pagos que un admin REGISTRA en /moderar (extras pay:<id>:<fecha>): registrar no mueve
// dinero, los pagos se hacen a mano. Los pagos registrados se reparten por orden de fecha sobre lo confirmado.
async function lvPayHist(env, uid, fixedItems = []) {
  const [bk, cj, pays] = await Promise.all([
    env.DB.prepare("SELECT b.amount, b.currency, b.created_at, b.note, h.name hname FROM lv_bookings b JOIN lv_videos v ON v.id = b.video_id JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.user_id = ? ORDER BY b.created_at").bind(uid).all().then((r) => r.results || []).catch(() => []),
    env.DB.prepare("SELECT c.commission_id, c.status FROM lv_cj c JOIN lv_videos v ON v.id = c.video_id WHERE v.user_id = ?").bind(uid).all().then((r) => r.results || []).catch(() => []),
    env.DB.prepare("SELECT created_at, json FROM extras WHERE k LIKE ? ORDER BY created_at").bind("pay:" + uid + ":%").all().then((r) => r.results || []).catch(() => [])
  ]);
  const cjs = new Map(cj.map((c) => [String(c.commission_id), String(c.status || "").toLowerCase()]));
  const r2 = (x) => Math.round(x * 100) / 100;
  const items = bk.filter((b) => b.amount > 0).map((b) => {
    const m = String(b.note || "").match(/^CJ (\S+)/);
    const st = m ? (/^(locked|closed)$/.test(cjs.get(m[1]) || "") ? "confirmed" : "pending") : "confirmed";
    return { d: b.created_at, place: b.hname || "", amount: r2(b.amount), cur: b.currency || "EUR", earn: r2(b.amount * LV_SHARE), st, kind: "booking" };
  }).concat(fixedItems.map((f) => ({ d: f.d, place: f.place || "", amount: null, cur: "EUR", earn: r2(f.earn), st: "confirmed", kind: "fixed" })));
  items.sort((a, b) => String(a.d).localeCompare(String(b.d)));
  const payouts = pays.map((p) => { try { const j = JSON.parse(p.json); return { d: j.at || p.created_at, amount: r2(+j.amount || 0), cur: j.cur || "EUR", method: String(j.method || "").slice(0, 40) }; } catch { return null; } }).filter((p) => p && p.amount > 0);
  let left = payouts.reduce((a, p) => a + p.amount, 0) + 0.005;
  for (const it of items) if (it.st === "confirmed" && left >= it.earn) { it.st = "paid"; left -= it.earn; }
  const tot = { pending: 0, confirmed: 0, paid: 0 };
  for (const it of items) tot[it.st] = r2(tot[it.st] + it.earn);
  return { items: items.reverse().slice(0, 100), payouts: payouts.reverse(), tot, sent: r2(payouts.reduce((a, p) => a + p.amount, 0)) };
}
// U61: versión de las condiciones (/condiciones). Al cambiar el texto, se sube v y la fecha: a los creadores que aceptaron una
// versión anterior se les pide volver a aceptar en su panel. Aceptación por usuario en extras tv:<id> ({v, at}).
// Quien aceptó antes de existir el versionado (solo agreed_at) aceptó la versión 1, que es el texto del 24-oct-2026.
const LV_TERMS = { v: 1, date: "2026-10-24" };
async function lvTermsAcc(env, uid, agreedAt) {
  const r = await env.DB.prepare("SELECT json FROM extras WHERE k = ?").bind("tv:" + uid).first().catch(() => null);
  if (r) { try { return +JSON.parse(r.json).v || 0; } catch {} }
  return agreedAt ? 1 : 0;
}
// U53 (C): verificación de identidad con Didit antes del primer cobro. INERTE sin DIDIT_API_KEY y DIDIT_WORKFLOW_ID
// (secretos del Worker): no se llama a Didit, no se enseña nada y no se bloquea a nadie. El webhook necesita además
// DIDIT_WEBHOOK_SECRET. API: POST https://verification.didit.me/v3/session/ (x-api-key; workflow_id, vendor_data, callback,
// language) y GET /v3/session/{id}/decision/. Webhook: X-Signature = HMAC-SHA256 hex del cuerpo tal cual, X-Timestamp ±300 s;
// aun con la firma bien, el estado que se guarda es el que devuelve Didit al pedir la decisión. Estado por usuario en extras kyc:<id>.
const DIDIT = "https://verification.didit.me/v3/session/";
const lvKycOn = (env) => !!(env.DIDIT_API_KEY && env.DIDIT_WORKFLOW_ID);
async function lvKycGet(env, uid) {
  const r = await env.DB.prepare("SELECT json FROM extras WHERE k = ?").bind("kyc:" + uid).first().catch(() => null);
  try { const j = r ? JSON.parse(r.json) : {}; return { status: j.s || "none", at: j.at || null }; } catch { return { status: "none", at: null }; }
}
async function lvKycSet(env, uid, sid, st) {
  const now = new Date().toISOString();
  await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind("kyc:" + uid, now, JSON.stringify({ sid, s: st, at: now })).run();
}
async function lvHmacHex(secret, text) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return [...new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(text)))].map((b) => b.toString(16).padStart(2, "0")).join("");
}
// U52: modelo híbrido (C). APAGADO por defecto: solo un admin lo enciende en /moderar y tiene que escribir ACTIVAR.
// Apagado no se enseña en ningún sitio ni se acumula nada. Encendido: cada vídeo publicado desde "since" suma "fixed" €
// (máx. 20 €), hasta "cap" vídeos por creador y mes natural. No paga nada por sí solo: sale en el panel como un saldo más.
const LV_HYB_DEF = { on: false, fixed: 0, cap: 20, since: null };
async function lvHybrid(env) {
  const r = await env.DB.prepare("SELECT json FROM extras WHERE k = 'cfg:hybrid'").first().catch(() => null);
  try { return { ...LV_HYB_DEF, ...(r ? JSON.parse(r.json) : {}) }; } catch { return { ...LV_HYB_DEF }; }
}
function lvHybFixed(cfg, vids) { // vídeos de UN creador ({id, at, status}); devuelve los ids que cobran el fijo
  const ok = new Set();
  if (!(cfg.fixed > 0) || !cfg.since || (!cfg.on && !cfg.until)) return ok; // apagado después de encendido: lo acumulado hasta "until" se conserva
  const per = {};
  for (const v of vids.filter((x) => x.status === "live" && String(x.at) >= cfg.since && (cfg.on || String(x.at) < cfg.until)).sort((a, b) => String(a.at).localeCompare(String(b.at)))) {
    const m = String(v.at).slice(0, 7); per[m] = (per[m] || 0) + 1; if (per[m] <= cfg.cap) ok.add(v.id);
  }
  return ok;
}
// U51: /cuanto-se-gana. Ejemplos fijos (solo aritmética con LV_SHARE) y datos reales de reservas de D1.
// Las medias solo salen con 5 reservas o más (en total o por ciudad); con menos no dicen nada fiable.
// U71: búsqueda por nombre en JSON para la extensión de Chrome (y quien la quiera): GET /api/lv/find?name=&city=[&lat=&lng=]
// Sin cookies ni datos personales; CORS abierto solo para GET. Solo devuelve lo que hay de verdad.
async function lvFindJson(env, url) {
  const name = String(url.searchParams.get("name") || "").slice(0, 120), city = String(url.searchParams.get("city") || "").slice(0, 60);
  const src = String(url.searchParams.get("src") || "api").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 30) || "api";
  const h = name ? await lvFindHotel(env, name, city, Number(url.searchParams.get("lat")), Number(url.searchParams.get("lng"))).catch(() => null) : null;
  let body = { found: false };
  if (h) {
    const nv = ((await env.DB.prepare("SELECT COUNT(*) n FROM lv_videos WHERE hotel_id = ? AND status = 'live'").bind(h.id).first().catch(() => null)) || {}).n || 0;
    const q = `utm_source=${src}&utm_medium=find`;
    body = { found: true, id: h.id, name: h.name, city: h.city || null, videos: nv, url: `https://linkveo.com/hotel/${h.id}?${q}`, record: `https://linkveo.com/grabar/${h.id}?${q}` };
  }
  return new Response(JSON.stringify(body), { headers: { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "*", "access-control-allow-methods": "GET", "cache-control": "public, max-age=600" } });
}
// U70: respuesta del bot. Entrada libre tipo "Hotel Molina Lario en Málaga" (o "..., Málaga" / "... in Malaga"). Solo datos reales.
async function lvWaReply(env, text, en) {
  const t = String(text || "").replace(/\s+/g, " ").trim(), U = "utm_source=whatsapp&utm_medium=bot";
  const help = en ? "Send me a hotel and its city, e.g. \"Hotel Molina Lario in Malaga\", and I will send you its real videos (or the mission to film it)." : "Mándame un hotel y su ciudad, por ejemplo \"Hotel Molina Lario en Málaga\", y te paso sus vídeos reales (o la misión para grabarlo).";
  if (t.length < 3 || /^(hola|hi|hello|help|ayuda|info|\?)$/i.test(t)) return help;
  const m = t.match(/^(.+)\s+(?:en|in)\s+([^,]+)$/i) || t.match(/^(.+?),\s*([^,]+)$/);
  const name = m ? m[1] : t, city = m ? m[2] : "";
  const h = city ? await lvFindHotel(env, name, city, NaN, NaN) : null;
  if (!h) return (en ? `I could not find "${name}"${city ? " in " + city : ""} for sure. ` : `No encuentro seguro "${name}"${city ? " en " + city : ""}. `) + (city ? "" : help + " ") + `https://linkveo.com${en ? "/en" : ""}/mapa?q=${encodeURIComponent(t)}&${U}`;
  const nv = ((await env.DB.prepare("SELECT COUNT(*) n FROM lv_videos WHERE hotel_id = ? AND status = 'live'").bind(h.id).first().catch(() => null)) || {}).n || 0;
  const head = `🏨 ${h.name}${h.city ? " (" + h.city + ")" : ""}`;
  if (nv) return `${head}\n🎥 ${nv} ${en ? (nv === 1 ? "real video" : "real videos") : (nv === 1 ? "vídeo real" : "vídeos reales")}: https://linkveo.com${en ? "/en" : ""}/hotel/${h.id}?${U}`;
  return `${head}\n${en ? "No video yet. If you are going to be there, film it and get 2% of every booking made from your video:" : "Aún no tiene vídeo. Si vas a estar allí, grábalo y llévate el 2 % de cada reserva desde tu vídeo:"} https://linkveo.com${en ? "/en" : ""}/grabar/${h.id}?${U}`;
}
// U69: landing /hlc para seguidores de Happy Low Cost (campaña de captación de creadores). Página propia y ligera; los enlaces
// llevan utm_source=happylowcost&utm_campaign=creadores. Ejemplos de ganancia = cuenta del 2 % (LV_GAIN_EX), sin promesas.
function lvHlcPage() {
  const U = "utm_source=happylowcost&utm_medium=landing&utm_campaign=creadores";
  const ex = LV_GAIN_EX.slice(0, 3).map(([t, , a]) => `<li>${t}: te llevarías <b>${(a * LV_SHARE).toFixed(2).replace(".", ",")} €</b> si alguien reserva eso desde tu vídeo</li>`).join("");
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Graba el hotel donde duermes y gana con cada reserva · Linkveo</title>
<meta name="description" content="Para viajeros de Happy Low Cost: graba un vídeo real del hotel donde te alojas y llévate el 2 % de cada reserva que alguien haga desde tu vídeo.">
<style>*{box-sizing:border-box}body{margin:0;font:16px/1.55 Inter,system-ui,sans-serif;color:#1d1d1f;background:#fff}main{max-width:640px;margin:0 auto;padding:28px 20px 48px}h1{font-size:30px;line-height:1.15;margin:8px 0 12px}h2{font-size:20px;margin:28px 0 8px}.e{font-weight:800;color:#c8104b;font-size:13px;letter-spacing:.04em;text-transform:uppercase}.b{display:block;text-align:center;background:#c8104b;color:#fff;text-decoration:none;font-weight:800;padding:15px 18px;border-radius:14px;margin:18px 0 8px}.g{display:block;text-align:center;border:2px solid #c8104b;color:#c8104b;text-decoration:none;font-weight:800;padding:12px 18px;border-radius:14px}ol,ul{padding-left:20px}li{margin:6px 0}.n{background:#f6f6f8;border-radius:14px;padding:14px 16px;font-size:14px;color:#555}a{color:#c8104b}</style></head>
<body><main><div class="e">Happy Low Cost × Linkveo</div><h1>¿Vas a dormir en un hotel? Grábalo y gana con cada reserva</h1>
<p>En Happy Low Cost buscamos viajes baratos. Linkveo es la app para enseñar cómo son los hoteles por dentro con vídeos reales: tú grabas el sitio donde te alojas y, si alguien reserva desde tu vídeo, te llevas el <b>2 %</b> de esa reserva.</p>
<a class="b" href="/mapa?${U}">🎯 Ver misiones cerca de mí</a><a class="g" href="/creadores/empezar?${U}">Cómo grabar (guía de 2 minutos)</a>
<h2>Cómo funciona</h2><ol><li>Abre el mapa y busca tu hotel (o el museo, restaurante o playa que vas a visitar).</li><li>Cuando estés allí, graba con el móvil un vídeo corto: entrada, habitación, baño y vistas. El GPS confirma que estás en el sitio.</li><li>Lo revisamos y se publica en la ficha del hotel.</li><li>Si alguien reserva desde tu vídeo, te llevas el 2 % de la reserva.</li></ol>
<h2>¿Cuánto se gana?</h2><p>Depende de lo que reserve la gente desde tu vídeo. Ejemplos con la cuenta hecha:</p><ul>${ex}</ul><p class="n">No te prometemos ingresos: puede que nadie reserve desde un vídeo concreto. Todos los detalles, en <a href="/cuanto-se-gana?${U}">cuánto se gana</a> y en las <a href="/condiciones?${U}">condiciones</a>.</p>
<h2>Normas rápidas</h2><ul><li>Solo vídeos tuyos, grabados en el sitio.</li><li>Nada de caras de desconocidos ni de habitaciones de otros huéspedes.</li><li>No se graban hospitales, colegios ni lugares de culto.</li><li>Tienes que ser mayor de 18 años.</li></ul>
<a class="b" href="/mapa?${U}">Empezar ahora</a><p class="n">Linkveo es gratis. Los pagos de comisiones se hacen a mano cuando una reserva se confirma.</p></main>
<script>try{navigator.sendBeacon("/api/lv/ev",new Blob([JSON.stringify({ev:"hlc_landing"})],{type:"application/json"}))}catch(e){}</script></body></html>`;
}
const LV_GAIN_EX = [["Una noche de hotel a 80 €", "One hotel night at €80", 80], ["Tres noches a 120 € la noche", "Three nights at €120 a night", 360], ["Una semana a 150 € la noche", "A week at €150 a night", 1050], ["Una excursión de 45 €", "A €45 tour", 45]];
async function lvEarnings(env) {
  const all = await env.DB.prepare("SELECT b.amount a, b.currency c, h.city city FROM lv_bookings b JOIN lv_videos v ON v.id = b.video_id LEFT JOIN lv_hotels h ON h.id = v.hotel_id WHERE b.amount > 0").all().then((r) => r.results || []).catch(() => []);
  const hyb = await lvHybrid(env);
  const MIN = 5, r2 = (x) => Math.round(x * 100) / 100, n = all.length, sum = all.reduce((a, r) => a + (+r.a || 0), 0);
  const cur = n && all.filter((r) => r.c === "EUR").length > n / 2 ? "EUR" : "USD";
  const by = {};
  for (const r of all) if (r.city) (by[r.city] = by[r.city] || []).push(+r.a || 0);
  const cities = Object.entries(by).filter(([, a]) => a.length >= MIN).map(([c, a]) => { const avg = a.reduce((x, y) => x + y, 0) / a.length; return { city: c, n: a.length, avg: Math.round(avg), earn: r2(avg * LV_SHARE) }; }).sort((x, y) => y.n - x.n).slice(0, 12);
  return { share: LV_SHARE, hybrid: hyb.on && hyb.fixed > 0 ? { fixed: hyb.fixed, cap: hyb.cap } : null, min: MIN, bookings: n, cur: n ? cur : null, avg: n >= MIN ? Math.round(sum / n) : null, avgEarn: n >= MIN ? r2(sum / n * LV_SHARE) : null, earned: n ? r2(sum * LV_SHARE) : null, cities, examples: LV_GAIN_EX.map((e) => ({ es: e[0], en: e[1], amount: e[2], earn: r2(e[2] * LV_SHARE) })), at: new Date().toISOString() };
}
async function lvNumbers(env, es) {
  const q = (sql) => env.DB.prepare(sql).first().catch(() => null);
  const [pl, v, v30, cl, cats] = await Promise.all([
    q("SELECT COUNT(*) n FROM lv_hotels WHERE cat != 'closed'"),
    q("SELECT COUNT(*) videos, COUNT(DISTINCT user_id) creators, COUNT(DISTINCT hotel_id) filmed FROM lv_videos WHERE status = 'live'"),
    q("SELECT COUNT(*) n FROM lv_videos WHERE status = 'live' AND created_at >= datetime('now', '-30 days')"),
    q("SELECT COUNT(*) n FROM lv_hotels WHERE json_extract(ex, '$.cl') = 1"),
    env.DB.prepare("SELECT cat, COUNT(*) n FROM lv_hotels WHERE cat != 'closed' GROUP BY cat ORDER BY n DESC").all().then((r) => r.results || []).catch(() => [])
  ]);
  const nf = (n) => Number(n || 0).toLocaleString(es ? "es-ES" : "en-GB");
  const CN = es ? { hotel: "hoteles", food: "restaurantes y cafés", museum: "museos", sight: "sitios que ver", night: "bares y noche", beach: "playas y beach clubs", spa: "spas", boat: "paseos en barco", car: "alquiler de coches" } : { hotel: "hotels", food: "restaurants and cafés", museum: "museums", sight: "sights", night: "bars and nightlife", beach: "beaches and beach clubs", spa: "spas", boat: "boat trips", car: "car rental" };
  const places = pl ? pl.n : 0, videos = v ? v.videos : 0;
  const rows = [
    { k: "places", n: places, v: nf(places), l: es ? "sitios en el mapa" : "places on the map" },
    { k: "cities", n: SEO_CITIES.length, v: nf(SEO_CITIES.length), l: es ? "ciudades con guía propia" : "cities with their own guide" },
    { k: "videos", n: videos, v: nf(videos), l: es ? "vídeos publicados" : "videos published" },
    { k: "filmed", n: v ? v.filmed : 0, v: nf(v ? v.filmed : 0), l: es ? "sitios ya grabados por dentro" : "places already filmed inside" },
    { k: "creators", n: v ? v.creators : 0, v: nf(v ? v.creators : 0), l: es ? "creadores con al menos un vídeo" : "creators with at least one video" },
    { k: "v30", n: v30 ? v30.n : 0, v: nf(v30 ? v30.n : 0), l: es ? "vídeos en los últimos 30 días" : "videos in the last 30 days" },
    { k: "claimed", n: cl ? cl.n : 0, v: nf(cl ? cl.n : 0), l: es ? "negocios que han verificado su ficha" : "businesses that verified their page" }
  ];
  const byCat = cats.filter((c) => CN[c.cat]).map((c) => ({ k: c.cat, n: c.n, v: nf(c.n), l: CN[c.cat] }));
  const note = videos ? (es ? "Cifras en directo de la base de datos de Linkveo, sin redondear." : "Live figures from the Linkveo database, not rounded.") : (es ? "Cifras en directo de la base de datos de Linkveo, sin redondear. Linkveo acaba de abrir: el mapa ya está completo y los primeros vídeos todavía no se han publicado." : "Live figures from the Linkveo database, not rounded. Linkveo has just opened: the map is complete and the first videos have not been published yet.");
  // lo que está a 0 no se enseña (la nota ya explica que los vídeos aún no han empezado)
  return { at: new Date().toISOString(), rows: rows.filter((r) => r.n > 0), byCat, note };
}

// U44: motivos de rechazo de vídeos (extras rj:<vídeo>)
const LV_RJ = ["far", "faces", "quality", "wrong", "content", "dup"];
async function lvRjMap(env) {
  const rs = (await env.DB.prepare("SELECT k, json FROM extras WHERE k LIKE 'rj:%'").all().catch(() => ({ results: [] }))).results || [];
  return new Map(rs.map((r) => { try { return [r.k.slice(3), JSON.parse(r.json).r]; } catch { return [r.k.slice(3), null]; } }));
}

// U46: registro público de cambios (solo lo que nota quien usa Linkveo; nada interno ni de negocio)
const LV_CHANGES = [
  { d: "2026-12-14", items: [
    ["Compartir abre un menú con WhatsApp, Telegram, X, Facebook, email y copiar enlace; si cancelas, ya no copia nada sin avisar.", "Share opens a menu with WhatsApp, Telegram, X, Facebook, email and copy link; cancelling no longer copies anything silently."],
    ["Borrar un vídeo o tu cuenta pide confirmación en una ventana propia, más clara en el móvil.", "Deleting a video or your account asks for confirmation in its own window, clearer on mobile."],
    ["La página Gana dinero tiene buscador de ciudades y un acceso directo a las misiones cerca de ti.", "The Earn money page has a city search and a shortcut to missions near you."],
    ["En inglés, toda la navegación mantiene /en en la dirección: al recargar o compartir sigue en inglés.", "In English, every page keeps /en in the address: reloading or sharing stays in English."],
    ["La app carga menos código al abrir: grabar y el panel se descargan solo cuando los usas.", "The app loads less code on open: recording and the dashboard download only when you use them."],
    ["Modo oscuro más legible en selectores, avisos y cifras.", "Dark mode is easier to read in menus, notices and figures."],
  ] },
  { d: "2026-11-28", items: [
    ["Nueva página Cuánto se gana: de dónde sale el dinero, ejemplos con números, una calculadora y lo que no prometemos.", "New How much you earn page: where the money comes from, worked examples, a calculator and what we do not promise."],
    ["Nueva página Transparencia: cada mes, vídeos publicados, clics a socios, comisiones confirmadas y lo que va a los creadores, con datos en directo.", "New Transparency page: every month, videos published, clicks to partners, confirmed commissions and what goes to creators, with live data."],
    ["Los creadores tienen en su panel el historial de cobros: pendiente, confirmado y pagado, con fechas.", "Creators now have a payout history in their dashboard: pending, confirmed and paid, with dates."],
    ["Los perfiles de creador enseñan su nivel y su racha de semanas seguidas publicando.", "Creator profiles now show their level and their streak of weeks in a row publishing."],
    ["Al grabar, toca la pantalla para difuminar una cara o una matrícula: sale ya difuminada en el vídeo. En los móviles que lo permiten, las caras se difuminan solas.", "While filming, tap the screen to blur a face or a number plate: it comes out blurred in the video. On phones that support it, faces are blurred automatically."],
    ["La primera vez que grabas salen 4 normas claras (sin huéspedes, sin niños, sin zonas privadas, y parar si te lo piden) y siempre las tienes a mano en la cámara.", "The first time you film you see 4 clear rules (no guests, no children, no private areas, and stop if asked) and they are always one tap away in the camera."],
    ["Si tienes un negocio y no quieres que se grabe, pídelo desde su ficha: en 24 horas como mucho deja de salir como misión.", "If you run a business and do not want it filmed, ask from its page: within 24 hours at most it stops showing as a mission."],
    ["Si sales tú o tu negocio en un vídeo, puedes pedir que se retire desde la ficha o desde el propio vídeo. Lo revisamos a mano.", "If you or your business appear in a video, you can ask for it to be removed from the place page or from the video itself. We review it by hand."]
  ] },
  { d: "2026-11-27", items: [
    ["Cada vídeo dice si está verificado por GPS y a cuántos metros del sitio se grabó. Toca la insignia para ver qué significa.", "Each video shows whether it is GPS-verified and how many metres from the place it was filmed. Tap the badge to see what it means."],
    ["Si un vídeo tuyo se oculta, en tu panel ves el motivo.", "If one of your videos is hidden, your dashboard shows the reason."],
    ["Nueva página Linkveo en números, con cifras reales sacadas en directo.", "New Linkveo in numbers page, with real figures taken live."],
    ["La página de prensa trae cifras al día y notas listas para copiar.", "The press page has up-to-date figures and ready-to-copy releases."],
    ["Cada ficha responde las preguntas típicas: si hay vídeos, dónde está, horario y si cuesta más reservar.", "Every place page answers the usual questions: are there videos, where is it, opening hours and whether booking costs more."],
    ["Primeras páginas en alemán y francés: portada, guía para creadores y guías de ciudad.", "First pages in German and French: home, creator guide and city guides."],
    ["Guías por barrio en 20 ciudades más, de Oporto a Tokio.", "Neighbourhood guides in 20 more cities, from Porto to Tokyo."],
    ["Fichas con foto más grande, datos clave arriba y botones más claros.", "Place pages with a bigger photo, key facts on top and clearer buttons."],
    ["Bienvenida más corta: tres pantallas y empieza por lo que puedes ver.", "Shorter welcome: three screens, starting with what you can watch."],
    ["Textos revisados en toda la app, sin promesas de dinero.", "Copy reviewed across the app, with no money promises."],
    ["Tus guardados se abren sin conexión.", "Your saved places open offline."]
  ] },
  { d: "2026-11-26", items: [
    ["Linkveo se instala como app, con accesos directos para grabar cerca, buscar y ver tus guardados.", "Linkveo installs as an app, with shortcuts to film nearby, search and see your saved places."],
    ["Las páginas se abren más rápido: se preparan al pasar el dedo o el ratón por encima.", "Pages open faster: they get ready when you hover or touch a link."],
    ["Buscador global: escribe una ciudad, barrio o sitio desde cualquier página.", "Global search: type a city, neighbourhood or place from any page."],
    ["En el mapa, la lista de sitios se puede dejar abierta al lado.", "On the map, the list of places can stay open alongside."],
    ["Páginas para negocios por sector: hoteles, restaurantes, museos y excursiones.", "Business pages by sector: hotels, restaurants, museums and tours."]
  ] }
];

// U48: anti-fraude de clics y altas. Solo marca y limita; no bloquea cuentas ni reservas.
const LV_BOT_RE = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|python-requests|curl\/|wget|httpclient|okhttp|go-http|axios|node-fetch|phantom|selenium|puppeteer|playwright/i;
const LV_CLICK_IP_DAY = 15; // vídeos distintos por IP y día que cuentan como clic
const LV_TEMP_MAIL = /@(mailinator|guerrillamail|10minutemail|tempmail|temp-mail|yopmail|trashmail|sharklasers|getnada|dispostable|maildrop|throwawaymail|fakeinbox|mohmal|emailondeck|moakt|tmail|minuteinbox)\./i;
// señales de un vídeo en los últimos 30 días: clics de bots, del propio creador y por encima del límite por IP
async function lvFraudMap(env) {
  const d30 = new Date(Date.now() - 30 * 86400e3).toISOString().slice(0, 10);
  const rs = (await env.DB.prepare("SELECT k, SUM(n) n FROM usage WHERE day >= ? AND (k LIKE 'frb:%' OR k LIKE 'frs:%' OR k LIKE 'frc:%') GROUP BY k").bind(d30).all().catch(() => ({ results: [] }))).results || [];
  const m = new Map(); for (const r of rs) { const [t, vid] = [r.k.slice(0, 3), r.k.slice(4)]; const o = m.get(vid) || { bot: 0, self: 0, cap: 0 }; o[t === "frb" ? "bot" : t === "frs" ? "self" : "cap"] += r.n || 0; m.set(vid, o); }
  return m;
}
