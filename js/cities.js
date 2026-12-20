// Cities for team, club and host-city lessons: [latitude, longitude, country as in data/world.json].
// KEYS maps the words a lesson uses (a team's place name, a club's name) to a city. Longest key wins.
const C = {
  Toronto: [43.65, -79.38, 'Canada'], Montreal: [45.5, -73.57, 'Canada'], Vancouver: [49.28, -123.12, 'Canada'], Calgary: [51.05, -114.07, 'Canada'],
  Edmonton: [53.55, -113.49, 'Canada'], Winnipeg: [49.9, -97.14, 'Canada'], Ottawa: [45.42, -75.7, 'Canada'], 'Quebec City': [46.81, -71.21, 'Canada'],
  Hamilton: [43.26, -79.87, 'Canada'], Regina: [50.45, -104.61, 'Canada'], Halifax: [44.65, -63.57, 'Canada'],
  Boston: [42.36, -71.06, 'United States'], 'New York': [40.71, -74.0, 'United States'], Newark: [40.73, -74.17, 'United States'], Philadelphia: [39.95, -75.17, 'United States'],
  Pittsburgh: [40.44, -79.99, 'United States'], Washington: [38.9, -77.04, 'United States'], Baltimore: [39.29, -76.61, 'United States'], Buffalo: [42.89, -78.88, 'United States'],
  Cleveland: [41.5, -81.69, 'United States'], Cincinnati: [39.1, -84.51, 'United States'], Columbus: [39.96, -83.0, 'United States'], Detroit: [42.33, -83.05, 'United States'],
  Chicago: [41.88, -87.63, 'United States'], Milwaukee: [43.04, -87.91, 'United States'], 'Green Bay': [44.51, -88.01, 'United States'], Minneapolis: [44.98, -93.27, 'United States'],
  'St. Louis': [38.63, -90.2, 'United States'], 'Kansas City': [39.1, -94.58, 'United States'], Indianapolis: [39.77, -86.16, 'United States'], Nashville: [36.16, -86.78, 'United States'],
  Memphis: [35.15, -90.05, 'United States'], Atlanta: [33.75, -84.39, 'United States'], Charlotte: [35.23, -80.84, 'United States'], Raleigh: [35.78, -78.64, 'United States'],
  Miami: [25.76, -80.19, 'United States'], Tampa: [27.95, -82.46, 'United States'], Orlando: [28.54, -81.38, 'United States'], Jacksonville: [30.33, -81.66, 'United States'],
  'New Orleans': [29.95, -90.07, 'United States'], Dallas: [32.78, -96.8, 'United States'], Houston: [29.76, -95.37, 'United States'], 'San Antonio': [29.42, -98.49, 'United States'],
  'Oklahoma City': [35.47, -97.52, 'United States'], Denver: [39.74, -104.99, 'United States'], 'Salt Lake City': [40.76, -111.89, 'United States'], Phoenix: [33.45, -112.07, 'United States'],
  'Las Vegas': [36.17, -115.14, 'United States'], 'Los Angeles': [34.05, -118.24, 'United States'], Anaheim: [33.84, -117.91, 'United States'], 'San Diego': [32.72, -117.16, 'United States'],
  'San Francisco': [37.77, -122.42, 'United States'], Oakland: [37.8, -122.27, 'United States'], 'San Jose': [37.34, -121.89, 'United States'], Sacramento: [38.58, -121.49, 'United States'],
  Portland: [45.52, -122.68, 'United States'], Seattle: [47.61, -122.33, 'United States'], 'Lake Placid': [44.28, -73.98, 'United States'], 'Squaw Valley': [39.2, -120.24, 'United States'],
  'Mexico City': [19.43, -99.13, 'Mexico'],
  London: [51.51, -0.13, 'United Kingdom'], Manchester: [53.48, -2.24, 'United Kingdom'], Liverpool: [53.41, -2.98, 'United Kingdom'], Birmingham: [52.49, -1.89, 'United Kingdom'],
  Newcastle: [54.98, -1.61, 'United Kingdom'], Glasgow: [55.86, -4.25, 'United Kingdom'], Edinburgh: [55.95, -3.19, 'United Kingdom'], Leeds: [53.8, -1.55, 'United Kingdom'],
  Madrid: [40.42, -3.7, 'Spain'], Barcelona: [41.39, 2.17, 'Spain'], Seville: [37.39, -5.98, 'Spain'], Valencia: [39.47, -0.38, 'Spain'], Bilbao: [43.26, -2.93, 'Spain'],
  Munich: [48.14, 11.58, 'Germany'], Dortmund: [51.51, 7.47, 'Germany'], Berlin: [52.52, 13.4, 'Germany'], Hamburg: [53.55, 9.99, 'Germany'], Leverkusen: [51.03, 6.98, 'Germany'], 'Garmisch-Partenkirchen': [47.49, 11.1, 'Germany'],
  Milan: [45.46, 9.19, 'Italy'], Turin: [45.07, 7.69, 'Italy'], Rome: [41.9, 12.5, 'Italy'], Naples: [40.85, 14.27, 'Italy'], Florence: [43.77, 11.26, 'Italy'], 'Cortina d\'Ampezzo': [46.54, 12.14, 'Italy'],
  Paris: [48.86, 2.35, 'France'], Marseille: [43.3, 5.37, 'France'], Lyon: [45.76, 4.84, 'France'], Grenoble: [45.19, 5.72, 'France'], Albertville: [45.68, 6.39, 'France'], Chamonix: [45.92, 6.87, 'France'],
  Amsterdam: [52.37, 4.9, 'Netherlands'], Rotterdam: [51.92, 4.48, 'Netherlands'], Eindhoven: [51.44, 5.47, 'Netherlands'],
  Lisbon: [38.72, -9.14, 'Portugal'], Porto: [41.15, -8.61, 'Portugal'], Brussels: [50.85, 4.35, 'Belgium'], Antwerp: [51.22, 4.4, 'Belgium'],
  Athens: [37.98, 23.73, 'Greece'], Stockholm: [59.33, 18.07, 'Sweden'], Helsinki: [60.17, 24.94, 'Finland'], Oslo: [59.91, 10.75, 'Norway'], Lillehammer: [61.12, 10.47, 'Norway'],
  Moscow: [55.76, 37.62, 'Russia'], Sochi: [43.6, 39.73, 'Russia'], Sarajevo: [43.86, 18.41, 'Bosnia and Herzegovina'], Innsbruck: [47.27, 11.39, 'Austria'], Vienna: [48.21, 16.37, 'Austria'],
  'St. Moritz': [46.5, 9.84, 'Switzerland'], Istanbul: [41.01, 28.98, 'Turkey'],
  Tokyo: [35.68, 139.69, 'Japan'], Sapporo: [43.06, 141.35, 'Japan'], Nagano: [36.65, 138.18, 'Japan'], Beijing: [39.9, 116.4, 'China'], Seoul: [37.57, 126.98, 'South Korea'], PyeongChang: [37.37, 128.39, 'South Korea'],
  Sydney: [-33.87, 151.21, 'Australia'], Melbourne: [-37.81, 144.96, 'Australia'],
  'Rio de Janeiro': [-22.91, -43.17, 'Brazil'], 'São Paulo': [-23.55, -46.63, 'Brazil'], 'Buenos Aires': [-34.6, -58.38, 'Argentina'], Montevideo: [-34.9, -56.16, 'Uruguay'],
};
const K = {
  'Golden State': 'San Francisco', 'San Francisco': 'San Francisco', Minnesota: 'Minneapolis', Colorado: 'Denver', Vegas: 'Las Vegas', 'Tampa Bay': 'Tampa', Carolina: 'Raleigh',
  'New England': 'Boston', Arizona: 'Phoenix', Florida: 'Miami', Utah: 'Salt Lake City', 'New Jersey': 'Newark', Brooklyn: 'New York', Texas: 'Dallas', Indiana: 'Indianapolis',
  Tennessee: 'Nashville', 'LA ': 'Los Angeles', Saskatchewan: 'Regina', 'BC Lions': 'Vancouver', 'Quebec': 'Quebec City', 'Hamilton Tiger-Cats': 'Hamilton', 'Montréal': 'Montreal',
  'Real Madrid': 'Madrid', 'Atlético Madrid': 'Madrid', 'Atletico Madrid': 'Madrid', 'FC Barcelona': 'Barcelona', 'Manchester United': 'Manchester', 'Manchester City': 'Manchester',
  Arsenal: 'London', Chelsea: 'London', Tottenham: 'London', 'West Ham': 'London', Everton: 'Liverpool', 'Aston Villa': 'Birmingham', 'Newcastle United': 'Newcastle',
  'AC Milan': 'Milan', 'Inter Milan': 'Milan', Juventus: 'Turin', 'AS Roma': 'Rome', Lazio: 'Rome', Napoli: 'Naples', Fiorentina: 'Florence',
  'Bayern Munich': 'Munich', 'Bayern': 'Munich', 'Borussia Dortmund': 'Dortmund', 'Bayer Leverkusen': 'Leverkusen', 'Hamburger SV': 'Hamburg',
  'Paris Saint-Germain': 'Paris', PSG: 'Paris', 'Olympique de Marseille': 'Marseille', 'Olympique Lyonnais': 'Lyon', Ajax: 'Amsterdam', Feyenoord: 'Rotterdam', PSV: 'Eindhoven',
  Benfica: 'Lisbon', 'Sporting CP': 'Lisbon', 'FC Porto': 'Porto', 'Celtic FC': 'Glasgow', 'Rangers FC': 'Glasgow', 'Boca Juniors': 'Buenos Aires', 'River Plate': 'Buenos Aires',
  Flamengo: 'Rio de Janeiro', 'Santos FC': 'São Paulo', Galatasaray: 'Istanbul', Fenerbahçe: 'Istanbul', Sevilla: 'Seville', 'Athletic Bilbao': 'Bilbao', 'Leeds United': 'Leeds',
};
Object.keys(C).forEach(c => { if (!K[c]) K[c] = c; });
const KEYS = Object.keys(K).sort((a, b) => b.length - a.length).map(k => [k, new RegExp('(^|[^A-Za-z])' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![a-z])')]);
export const cityOf = name => C[name];
// the cities a piece of text names, in the order they appear (at most n)
export function citiesIn(text, n = 2) {
  const hits = []; let t = String(text);
  for (const [k, re] of KEYS) { const m = t.match(re); if (m) { hits.push([m.index, K[k]]); t = t.slice(0, m.index) + ' '.repeat(m[0].length) + t.slice(m.index + m[0].length); } }
  return [...new Set(hits.sort((a, b) => a[0] - b[0]).map(h => h[1]))].slice(0, n);
}
