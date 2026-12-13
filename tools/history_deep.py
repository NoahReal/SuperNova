"""World History, Moderate and Advanced levels. Basic is the original survey (01-26)."""
import os, sys, glob
sys.path.insert(0, os.path.dirname(__file__))
from history_lib import H, OUT
for f in glob.glob(os.path.join(OUT, '[34]??-*.md')) + glob.glob(os.path.join(OUT, '*-b.md')): os.remove(f)

# ---------------- Moderate: the ancient and medieval world in depth ----------------
H('greece', 'Athens, Sparta and the Persian Wars', '-490 | 490-404 BC', 'olddepth', 'Parthenon',
  "Democracy, philosophy, theatre and history-writing all took shape in a few Greek cities in a single century. The wars they fought decided whether that culture survived.",
  "Classical Greece was a world of independent city-states. Athens developed the first democracy, in which male citizens voted directly on laws, while Sparta was a militarised society run by a small warrior class. Together they defeated invasions by the Persian Empire at Marathon (490 BC), Salamis (480 BC) and Plataea (479 BC), then fought each other in the Peloponnesian War (431-404 BC), which Sparta won.",
  "Athenian democracy rested on an assembly of citizens, officials chosen by lot and a navy rowed by poorer citizens, which gave them political weight. Women, slaves and foreigners had no vote. Sparta trained boys for war from age seven and depended on a large enslaved population, the helots, to farm its land. After the Persian Wars, Athens led the Delian League, an alliance it gradually turned into an empire, which alarmed Sparta.",
  "The historian Thucydides wrote that the real cause of the Peloponnesian War was 'the growth of Athenian power and the fear this caused in Sparta', an idea still discussed as the 'Thucydides trap' when a rising power meets an established one. The fifth century also gave the world Socrates, Sophocles, Herodotus and the Parthenon.",
  "Greek city-states never united on their own. Philip II of Macedon conquered them in 338 BC, and his son Alexander spread Greek culture across the Persian Empire.",
  [dict(q='Which city-state developed the first democracy?', a='Athens', ch=['Sparta', 'Corinth'], why='Athenian male citizens voted directly on laws in the assembly from the late 500s BC.'),
   dict(q='Which war did Sparta win against Athens in 404 BC?', a='The Peloponnesian War', also=['Peloponnesian War'], ch=['The Persian Wars', 'The Trojan War'], why='The long war between the Athenian and Spartan alliances ended with Athens defeated in 404 BC.'),
   dict(t='order', q='Put these in order.', items=['Battle of Marathon', 'Battle of Salamis', 'Start of the Peloponnesian War', 'Defeat of Athens'], why='490, 480, 431 and 404 BC.')],
  mp=['Greece', 'Turkey (Türkiye)'], pre='classical', read='Thucydides, History of the Peloponnesian War')

H('vikings', 'The Vikings', '793 | 793-1066', 'olddepth', 'Oseberg ship',
  "The Vikings raided, traded and settled from North America to Baghdad. They founded states in Russia, Normandy and Iceland and changed the course of English history.",
  "The Vikings were seafaring Scandinavians from what are now Norway, Sweden and Denmark. Their age is usually dated from the raid on the monastery of Lindisfarne in England in 793 to the Battle of Stamford Bridge in 1066. They were raiders, but also traders, farmers and explorers.",
  "Their longships were light and shallow enough to sail up rivers and land on beaches, which made surprise raids possible. Swedish Vikings, the Rus, travelled down Russian rivers to trade with Constantinople and Baghdad and helped found the state of Kievan Rus. Norse settlers took Iceland around 874 and Greenland around 985, and Leif Erikson reached North America around 1000, at L'Anse aux Meadows in Newfoundland.",
  "Vikings conquered much of England, which was divided by treaty into the Danelaw, and settled in Normandy, whose dukes descended from the Viking leader Rollo. In 1066 a Norwegian invasion of England failed at Stamford Bridge, and weeks later William of Normandy, of Viking descent, conquered England at Hastings.",
  "The Viking Age ended as Scandinavian kings converted to Christianity and built centralised kingdoms. The Icelandic sagas and many English words, such as 'sky', 'egg' and 'window', are part of their legacy.",
  [dict(q='Which raid of 793 is often taken as the start of the Viking Age?', a='Lindisfarne', also=['the raid on Lindisfarne'], ch=['Paris', 'York'], why='The attack on the island monastery of Lindisfarne shocked Christian Europe.'),
   dict(q='Where in Canada did Vikings settle around the year 1000?', a="L'Anse aux Meadows", also=['L Anse aux Meadows', 'Newfoundland'], ch=['Halifax', 'Quebec City'], why="The Norse site at L'Anse aux Meadows in Newfoundland is the only confirmed Viking settlement in the Americas."),
   dict(q='What made Viking raids so effective?', a='Their shallow longships could sail up rivers and land on beaches for surprise attacks', t='recall', also=['longships'], ch=['They had gunpowder', 'They had the largest armies in Europe'], why='Longships gave speed and surprise; most raids hit undefended monasteries and towns.')],
  mp=['Norway', 'Sweden', 'Denmark', 'Iceland', 'United Kingdom'], pre='fall', read='Neil Price, Children of Ash and Elm')

H('feudal', 'Feudalism and medieval Europe', '800 | c. 800-1400', 'olddepth', 'Bodiam Castle',
  "Medieval Europe's social order explains castles, knights, serfs and the long struggle between kings and nobles that later produced parliaments.",
  "Feudalism is a term historians use for the system of medieval Europe in which land was exchanged for loyalty and military service. A king granted land (a fief) to nobles; nobles promised to fight for him and granted land to knights. At the bottom, peasants called serfs worked the land and owed labour to their lord but could not leave.",
  "The manor was the basic economic unit: a lord's estate with fields, a village and a church, largely feeding itself. Bonds were personal: vassals swore oaths of homage and fealty. The Church was the other great power, owning vast land and claiming authority over kings in spiritual matters.",
  "Many historians now argue that 'feudalism' makes medieval society sound more uniform than it was; arrangements differed widely by region and century. The system weakened after the Black Death, when labour shortages let surviving peasants demand wages and freedom, and as kings built paid armies and taxes.",
  "Castles, chivalry, the Crusades and Magna Carta all grew from this world of warrior landholders.",
  [dict(q='What did a vassal receive in exchange for loyalty and military service?', a='Land', also=['a fief', 'fief'], ch=['Money only', 'A seat in parliament'], why='Under the feudal bargain, land (a fief) was granted in return for service.'),
   dict(q='What were peasants bound to their lord\'s land called?', a='Serfs', also=['serf', 'serfs'], ch=['Knights', 'Vassals'], why='Serfs owed labour and could not leave the manor without permission.'),
   dict(q='Which event weakened serfdom by making labour scarce?', a='The Black Death', also=['Black Death', 'the plague'], ch=['The Crusades', 'The Reformation'], why='The plague killed perhaps a third of Europe, so surviving workers could demand better terms.')],
  pre='fall', read='Marc Bloch, Feudal Society')

H('crusades', 'The Crusades', '1095 | 1095-1291', 'olddepth', 'Krak des Chevaliers',
  "The Crusades shaped relations between Christianity and Islam for centuries and are still invoked in politics today.",
  "The Crusades were wars launched by the Latin Church to capture and hold Jerusalem and the Holy Land. Pope Urban II called the First Crusade in 1095, and it captured Jerusalem in 1099 with a massacre of its Muslim and Jewish inhabitants. Crusader states lasted in the Levant until the fall of Acre in 1291.",
  "Crusaders were promised forgiveness of sins, and many also sought land and wealth. Military orders such as the Templars and Hospitallers built great castles. Saladin, sultan of Egypt and Syria, retook Jerusalem in 1187; the Third Crusade under Richard I of England failed to recapture it. The Fourth Crusade sacked Christian Constantinople in 1204.",
  "Crusading ideas were also turned against Muslims in Spain, pagans in the Baltic and heretics in France. Crusaders attacked Jewish communities in the Rhineland in 1096. Historians debate how much the Crusades mattered to the Islamic world at the time, where they were often seen as a sideshow next to the Mongol invasions.",
  "Contact through the Crusades increased trade between Europe and the eastern Mediterranean, enriching Italian cities like Venice and Genoa.",
  [dict(q='Which pope called the First Crusade in 1095?', a='Urban II', also=['Pope Urban II'], ch=['Gregory VII', 'Innocent III'], why='Urban II preached the crusade at the Council of Clermont in 1095.'),
   dict(q='Who retook Jerusalem from the crusaders in 1187?', a='Saladin', ch=['Suleiman', 'Baybars'], why='Saladin defeated the crusader army at Hattin and took Jerusalem in 1187.'),
   dict(t='order', q='Put these in order.', items=['First Crusade takes Jerusalem', 'Saladin retakes Jerusalem', 'Fourth Crusade sacks Constantinople', 'Fall of Acre'], why='1099, 1187, 1204 and 1291.')],
  mp=['Israel', 'Syria', 'Lebanon', 'Turkey (Türkiye)'], pre='islamic', read='Thomas Asbridge, The Crusades')

H('magna', 'Magna Carta and the rise of parliament', '1215 | 1215-1400', 'olddepth', 'Magna Carta',
  "The idea that rulers are bound by law, and that taxes need consent, began in medieval England and spread into constitutions worldwide, including Canada's.",
  "In 1215 English barons forced King John to agree to Magna Carta, the 'Great Charter'. It limited royal power, protected the barons' rights and promised that no free man would be imprisoned except by lawful judgement of his peers or the law of the land. Later in the 1200s, kings began summoning parliaments of nobles, clergy and town representatives to approve taxes.",
  "John had lost his French lands and taxed heavily to win them back, which provoked the revolt. The charter was annulled within weeks and civil war followed, but it was reissued many times. Parliament grew because kings needed money for wars, and representatives used that need to win concessions. By the 1300s it had split into the Lords and the Commons.",
  "Magna Carta mostly protected the wealthy, not ordinary people, but later generations reinterpreted it as a charter of liberty. Its ideas reappear in the English Bill of Rights (1689), the US Constitution and the principle of habeas corpus.",
  "Parliaments existed elsewhere too, such as the Cortes in Spain and the Estates in France, but England's lasted and grew strongest.",
  [dict(q='Which king agreed to Magna Carta in 1215?', a='King John', also=['John'], ch=['Henry II', 'Richard I'], why='Rebel barons forced John to seal the charter at Runnymede in 1215.'),
   dict(q='Why did medieval kings summon parliaments?', a='To get consent for taxes, mostly to pay for wars', t='recall', also=['taxes', 'money for wars'], ch=['To elect the king', 'To write the Bible in English'], why='Representatives approved taxes and used that leverage to gain rights.'),
   dict(q='Into which two houses had the English Parliament divided by the 1300s?', a='The Lords and the Commons', also=['Lords and Commons'], ch=['The Senate and the House', 'The Estates and the Cortes'], why='Nobles and bishops sat in the Lords; knights and townsmen in the Commons.')],
  mp=['United Kingdom'], pre='feudal', read='Dan Jones, Magna Carta')

H('hundred', 'The Hundred Years\' War', '1337 | 1337-1453', 'olddepth', 'Battle of Agincourt',
  "A long war between England and France helped create the national identities of both countries and showed the end of the age of knights.",
  "The Hundred Years' War was a series of conflicts from 1337 to 1453 over English kings' claims to the French throne and lands in France. England won famous battles at Crécy (1346), Poitiers (1356) and Agincourt (1415), but France eventually drove the English out of almost all of France.",
  "English longbowmen shot volleys that devastated mounted French knights, showing the power of disciplined infantry. In 1429 Joan of Arc, a peasant girl who said she heard divine voices, helped lift the siege of Orléans and saw Charles VII crowned at Reims. The English captured her and she was burned as a heretic in 1431. Cannon helped the French take English-held towns and castles in the final years.",
  "The war encouraged both countries to see themselves as nations, with English replacing French at the English court. It strengthened royal taxation and standing armies in France. Defeat helped trigger the Wars of the Roses in England.",
  "By 1453 England held only Calais, lost in 1558. The same year, 1453, the Ottomans took Constantinople, a sign of how gunpowder was changing warfare.",
  [dict(q='Which English weapon won battles like Crécy and Agincourt?', a='The longbow', also=['longbow', 'longbows'], ch=['The cannon', 'The crossbow'], why='Massed longbowmen broke charges of armoured knights.'),
   dict(q='Which siege did Joan of Arc help lift in 1429?', a='Orléans', also=['Orleans'], ch=['Calais', 'Paris'], why='Relieving Orléans turned the war in France\'s favour.'),
   dict(q='Which town was England\'s last possession in France after 1453?', a='Calais', ch=['Bordeaux', 'Rouen'], why='England held Calais until 1558.')],
  mp=['France', 'United Kingdom'], pre='feudal', read='Jonathan Sumption, The Hundred Years War')

# ---------------- Moderate: revolutions and nations ----------------
H('glorious', 'The English Civil War and Glorious Revolution', '1642 | 1642-1689', 'nations', 'Banqueting House, Whitehall',
  "England's seventeenth-century struggles produced the first constitutional monarchy and the Bill of Rights, models for later democracies including Canada.",
  "Conflict between King Charles I and Parliament over taxes, religion and power led to the English Civil War (1642-1651). Parliament won, Charles I was executed in 1649, and Oliver Cromwell ruled a republic. The monarchy returned in 1660, but in the Glorious Revolution of 1688 Parliament replaced the Catholic James II with William III and Mary II.",
  "The Bill of Rights of 1689 established that the monarch could not suspend laws, levy taxes or keep a standing army in peacetime without Parliament's consent, and guaranteed free elections and free speech in Parliament. Power shifted decisively from the Crown to Parliament.",
  "John Locke's Two Treatises of Government (1689) argued that government rests on the consent of the governed and may be resisted if it violates natural rights, ideas that inspired the American and French revolutions. The settlement was not democratic: Catholics were excluded and only a small minority could vote.",
  "Over the next century, prime ministers and cabinets responsible to Parliament emerged, the system Canada inherited.",
  [dict(q='Which king was executed in 1649?', a='Charles I', also=['Charles the First'], ch=['James II', 'Charles II'], why='Parliament tried and executed Charles I after the Civil War.'),
   dict(q='What did the Bill of Rights of 1689 establish?', a='Limits on the monarch: no taxes, laws suspended or peacetime army without Parliament', t='recall', also=['Parliament over the Crown', 'constitutional monarchy'], ch=['Votes for all men', 'The abolition of the monarchy'], why='It made Parliament supreme over the Crown in law and money.'),
   dict(q='Which philosopher argued government rests on the consent of the governed?', a='John Locke', also=['Locke'], ch=['Thomas Hobbes', 'Voltaire'], why='Locke\'s Two Treatises (1689) defended the right to resist unjust rulers.')],
  mp=['United Kingdom'], pre='magna', read='Steve Pincus, 1688: The First Modern Revolution')

H('napoleon', 'Napoleon\'s Europe and the Congress of Vienna', '1799 | 1799-1815', 'nations', 'Arc de Triomphe',
  "Napoleon spread the French Revolution's laws across Europe, and the peace that followed his fall kept Europe free of a general war for a century.",
  "Napoleon Bonaparte seized power in France in 1799 and crowned himself emperor in 1804. His armies conquered most of continental Europe. His invasion of Russia in 1812 was a disaster, and he was finally defeated at Waterloo in 1815. The Congress of Vienna (1814-1815) then redrew Europe's map.",
  "The Napoleonic Code (1804) gave France a single law code with equality before the law, property rights and secular authority, and it spread to much of Europe and Latin America. Napoleon abolished the Holy Roman Empire, reorganised Germany and Italy and ended feudal privileges where he ruled. The Grande Armée of about 600,000 that entered Russia lost most of its men to cold, hunger and battle.",
  "At Vienna, the great powers restored monarchies and created a balance of power so no single state could dominate. The Concert of Europe, regular meetings of the powers, helped prevent a general European war until 1914. But it suppressed nationalism and liberalism, which exploded in 1848.",
  "Napoleon's occupation of Spain triggered the independence wars of Spanish America.",
  [dict(q='In which battle was Napoleon finally defeated in 1815?', a='Waterloo', also=['the Battle of Waterloo'], ch=['Austerlitz', 'Trafalgar'], why='British and Prussian armies defeated him at Waterloo in Belgium.'),
   dict(q='What was the Napoleonic Code?', a='A single French law code with equality before the law and property rights, copied across Europe', t='recall', also=['a law code', 'civil code'], ch=['A military code of honour', 'A secret police'], why='The 1804 Civil Code remains the basis of French and many other legal systems.'),
   dict(q='What did the Congress of Vienna aim to create?', a='A balance of power in Europe', also=['balance of power'], ch=['A European parliament', 'A single European empire'], why='The powers redrew borders so no single state could dominate.')],
  mp=['France', 'Russia', 'Austria', 'Germany', 'Belgium'], pre='frrev', read='Andrew Roberts, Napoleon the Great')

H('unify', '1848 and the unification of Italy and Germany', '1848 | 1848-1871', 'nations', 'Palace of Versailles',
  "Nationalism, the idea that each nation should have its own state, created Italy and Germany and became one of the most powerful forces of the modern world.",
  "In 1848 revolutions broke out across Europe demanding constitutions, liberties and national unity. Most were crushed within a year. Italy was then unified between 1859 and 1870 under Piedmont-Sardinia, and Germany between 1864 and 1871 under Prussia, both through wars led by shrewd statesmen.",
  "In Italy, Piedmont's prime minister Cavour used diplomacy and French help to defeat Austria, while Giuseppe Garibaldi's volunteers conquered the south in 1860. Rome became the capital in 1870. In Germany, Prussia's chancellor Otto von Bismarck pursued unification through 'blood and iron', winning wars against Denmark (1864), Austria (1866) and France (1870-71). The German Empire was proclaimed in the Hall of Mirrors at Versailles in 1871.",
  "Unification came from above, by monarchies and armies, more than by the liberal revolutionaries of 1848. Germany's sudden power upset the European balance, and France's loss of Alsace-Lorraine fed resentment that helped cause the First World War.",
  "Nationalism later broke apart multinational empires like Austria-Hungary and the Ottoman Empire.",
  [dict(q='Which Prussian statesman unified Germany through "blood and iron"?', a='Otto von Bismarck', also=['Bismarck'], ch=['Cavour', 'Metternich'], why='Bismarck engineered three wars that created the German Empire in 1871.'),
   dict(q='Who led the volunteers who conquered southern Italy in 1860?', a='Giuseppe Garibaldi', also=['Garibaldi'], ch=['Cavour', 'Mazzini'], why='Garibaldi\'s "Thousand" took Sicily and Naples, then handed them to the king.'),
   dict(q='Where was the German Empire proclaimed in 1871?', a='The Hall of Mirrors at Versailles', also=['Versailles'], ch=['Berlin', 'Vienna'], why='Proclaiming it in France\'s palace after defeating France was a deliberate humiliation.')],
  mp=['Italy', 'Germany', 'Austria', 'France'], pre='napoleon', read='Christopher Clark, Revolutionary Spring')

H('suffrage', 'Votes for women', '1848 | 1848-1971', 'nations', 'Women\'s Rights National Historical Park',
  "Half the world's adults could not vote until the twentieth century. The suffrage movement is one of history's largest extensions of democracy.",
  "Women's suffrage is the right of women to vote. The movement began in earnest at the Seneca Falls Convention in New York in 1848. New Zealand became the first self-governing country to give women the national vote in 1893. Canada followed for most women federally in 1918, Britain in 1918 and 1928, the United States in 1920 and France in 1944. Switzerland waited until 1971.",
  "Suffragists used petitions, meetings and lobbying. In Britain, the suffragettes of the Women's Social and Political Union used militant tactics, including window-smashing and hunger strikes. Women's work during the First World War strengthened their case in many countries.",
  "Votes were often extended unequally. In Canada, many Asian Canadian and Indigenous women and men were excluded until 1947 to 1960, and in Quebec women could not vote provincially until 1940. In the US, Black women in the South were largely blocked until the Voting Rights Act of 1965.",
  "In 1929 the Persons Case, brought by five Alberta women, established that Canadian women were legally 'persons' who could sit in the Senate.",
  [dict(q='Which country first gave women the national vote, in 1893?', a='New Zealand', ch=['Canada', 'Britain'], why='New Zealand\'s 1893 law made it the first self-governing country to do so.'),
   dict(q='In which year did most Canadian women win the federal vote?', a='1918', ch=['1867', '1940'], why='Most women over 21 got the federal vote in 1918, though many Asian and Indigenous Canadians were excluded until later.'),
   dict(q='What did the 1929 Persons Case establish in Canada?', a='That women were legally persons who could sit in the Senate', t='recall', also=['women are persons'], ch=['That women could vote', 'That women could own property'], why='The Privy Council ruled women were "persons" under the constitution.')],
  mp=['New Zealand', 'Canada', 'United Kingdom', 'United States'], pre='indus', read='Jad Adams, Women and the Vote')

H('mexrev', 'The Mexican Revolution', '1910 | 1910-1920', 'nations', 'Monumento a la Revolución',
  "The first great social revolution of the twentieth century reshaped Mexico, its land and its identity, and inspired movements across Latin America.",
  "Porfirio Díaz ruled Mexico as a dictator from 1876, modernising the economy while concentrating land in a few hands. In 1910 Francisco Madero called for revolt. Díaz fell in 1911, but a decade of civil war followed among rival leaders, including Emiliano Zapata in the south and Pancho Villa in the north. Perhaps one million people died.",
  "Zapata's demand of 'land and liberty' captured peasant grievances: a small elite owned most farmland. The Constitution of 1917 promised land reform, workers' rights, secular education and national ownership of underground resources such as oil.",
  "The revolution's promises were carried out slowly. In the 1930s President Lázaro Cárdenas redistributed millions of hectares and nationalised foreign oil companies in 1938. A single party, later the PRI, governed Mexico until 2000.",
  "The revolution's murals, by Diego Rivera and others, created a national art celebrating Indigenous and mestizo identity.",
  [dict(q='Which dictator did the Mexican Revolution overthrow?', a='Porfirio Díaz', also=['Diaz', 'Porfirio Diaz'], ch=['Benito Juárez', 'Santa Anna'], why='Díaz ruled from 1876 until forced out in 1911.'),
   dict(q='What was Emiliano Zapata\'s slogan?', a='Land and liberty', also=['Tierra y libertad'], ch=['Bread and peace', 'Order and progress'], why='Zapata fought for land redistribution to peasants.'),
   dict(q='Which document of 1917 promised land reform and workers\' rights?', a='The Mexican Constitution of 1917', also=['the Constitution of 1917', 'Constitution of 1917'], ch=['The Plan of Ayala', 'The Treaty of Guadalupe Hidalgo'], why='The 1917 Constitution remains Mexico\'s constitution.')],
  mp=['Mexico'], pre='imper', read='Alan Knight, The Mexican Revolution')

# ---------------- Moderate: the twentieth century in depth ----------------
H('spain', 'The Spanish Civil War', '1936 | 1936-1939', 'century', 'Valley of the Fallen',
  "Spain's civil war was a rehearsal for the Second World War and a clash between democracy, fascism and communism that drew volunteers from around the world.",
  "In 1936 army generals, soon led by Francisco Franco, rebelled against Spain's elected left-wing Republic. The Nationalists, backed by Nazi Germany and Fascist Italy, fought the Republicans, backed by the Soviet Union and International Brigades of volunteers, including about 1,700 Canadians in the Mackenzie-Papineau Battalion. Franco won in 1939 and ruled as dictator until his death in 1975.",
  "Spain was deeply divided between landowners, the Church and the army on one side and workers, peasants and regional nationalists on the other. Britain and France stayed out under a non-intervention policy, while Germany and Italy sent troops, tanks and aircraft. In 1937 German bombers destroyed the Basque town of Guernica, the subject of Picasso's painting.",
  "The Republican side was split between liberals, communists and anarchists, who fought each other as well as Franco, as George Orwell described in Homage to Catalonia. Both sides committed atrocities; Franco's repression continued for years after the war.",
  "Spain returned to democracy after Franco's death, with a constitution in 1978.",
  [dict(q='Who led the Nationalist side and ruled Spain until 1975?', a='Francisco Franco', also=['Franco'], ch=['Miguel Primo de Rivera', 'Manuel Azaña'], why='Franco won the war in 1939 and ruled as dictator until his death.'),
   dict(q='Which two powers backed Franco with troops and aircraft?', a='Nazi Germany and Fascist Italy', also=['Germany and Italy'], ch=['Britain and France', 'The Soviet Union and Mexico'], why='Hitler and Mussolini supported the Nationalists; the Soviet Union backed the Republic.'),
   dict(q='Which Basque town was bombed by German aircraft in 1937?', a='Guernica', also=['Gernika'], ch=['Madrid', 'Barcelona'], why='The bombing of Guernica became a symbol of civilian suffering in modern war.')],
  mp=['Spain'], pre='depr', read='Antony Beevor, The Battle for Spain')

H('holocaust', 'The Holocaust', '1941 | 1933-1945', 'century', 'Memorial to the Murdered Jews of Europe',
  "The Holocaust was the deliberate murder of six million Jews. Understanding how it happened is essential to recognising and preventing genocide.",
  "The Holocaust was the systematic, state-sponsored persecution and murder of six million European Jews by Nazi Germany and its collaborators between 1941 and 1945, after years of escalating persecution from 1933. The Nazis also murdered Roma, disabled people, Soviet prisoners of war, Poles and others.",
  "Persecution came in stages: boycotts and exclusion from jobs after 1933; the Nuremberg Laws of 1935 stripping Jews of citizenship; the Kristallnacht pogrom of 1938; ghettos in occupied Poland; mass shootings by mobile killing units after the invasion of the Soviet Union in 1941; and death camps such as Auschwitz-Birkenau and Treblinka. The Wannsee Conference of January 1942 coordinated the 'Final Solution' across government departments.",
  "The Holocaust depended not only on fanatics but on bureaucrats, railway workers, neighbours and bystanders. Historians debate the balance between Hitler's intentions and the dynamics of a competitive system. Some people resisted and rescued, at great risk, and Jews resisted in ghettos such as Warsaw in 1943.",
  "The Nuremberg trials (1945-46), the Genocide Convention (1948) and the Universal Declaration of Human Rights (1948) grew directly out of the Holocaust.",
  [dict(q='About how many Jews were murdered in the Holocaust?', a='Six million', also=['6 million', 'about six million'], ch=['One million', 'Twelve million'], why='About two thirds of Europe\'s Jews were murdered.'),
   dict(q='What did the Nuremberg Laws of 1935 do?', a='Stripped German Jews of citizenship and banned marriage with non-Jews', t='recall', also=['removed citizenship'], ch=['Created the death camps', 'Ended the war'], why='The laws defined Jews racially and made them non-citizens.'),
   dict(t='order', q='Put these stages in order.', items=['Nuremberg Laws', 'Kristallnacht', 'Mass shootings in the occupied Soviet Union', 'Wannsee Conference'], why='1935, 1938, 1941 and January 1942.')],
  mp=['Germany', 'Poland'], pre='ww2', read='Saul Friedländer, The Years of Extermination')

H('un', 'The United Nations and human rights', '1945 | 1945-1948', 'century', 'United Nations Headquarters',
  "After two world wars, governments built institutions to prevent another and wrote down rights belonging to every person. Both still shape international life.",
  "The United Nations was founded in 1945 by 51 countries to maintain peace and promote cooperation. Its main bodies are the General Assembly, where every member has one vote, and the Security Council, where five permanent members (the US, Russia, China, Britain and France) hold a veto. In 1948 the General Assembly adopted the Universal Declaration of Human Rights.",
  "The Universal Declaration lists rights such as life, liberty, freedom from torture and slavery, equality before the law, freedom of religion and expression, and education. A Canadian law professor, John Humphrey, wrote its first draft; Eleanor Roosevelt chaired the drafting committee. It is not a binding treaty, but later covenants and courts gave it legal force.",
  "The veto often paralysed the Security Council during the Cold War and since. UN peacekeeping, which Canada's Lester Pearson helped create in 1956, has had successes and grave failures, as in Rwanda in 1994 and Srebrenica in 1995.",
  "The UN now has 193 members, and its agencies, such as the World Health Organization and UNICEF, work on health, refugees and development.",
  [dict(q='How many permanent members with a veto does the UN Security Council have?', a='Five', also=['5'], ch=['Three', 'Fifteen'], why='The US, Russia, China, Britain and France each hold a veto.'),
   dict(q='Which Canadian wrote the first draft of the Universal Declaration of Human Rights?', a='John Humphrey', also=['Humphrey'], ch=['Lester Pearson', 'Pierre Trudeau'], why='Humphrey, a McGill law professor, directed the UN human rights division.'),
   dict(q='In which year was the Universal Declaration of Human Rights adopted?', a='1948', ch=['1945', '1919'], why='The General Assembly adopted it on 10 December 1948.')],
  pre='ww2', read='Mary Ann Glendon, A World Made New')

H('korea', 'The Korean War', '1950 | 1950-1953', 'century', 'Korean Demilitarized Zone',
  "The Korean War was the first hot war of the Cold War. It left Korea divided, a division that still shapes Asian security and nuclear politics.",
  "Korea was divided at the 38th parallel in 1945 between Soviet and American occupation zones, which became communist North Korea and anti-communist South Korea. In June 1950 North Korea invaded the South. A United Nations force led by the United States, including about 26,000 Canadians, defended the South. China entered the war on the North's side in late 1950. An armistice in 1953 ended the fighting near the original border.",
  "UN forces were pushed to the far south, then landed at Inchon and drove almost to China's border, which provoked a massive Chinese intervention that pushed them back. Two years of stalemate followed. Perhaps two to three million people died, most of them Korean civilians.",
  "No peace treaty was ever signed, so the war technically continues. The Demilitarized Zone remains one of the most heavily armed borders on earth. South Korea later became a wealthy democracy, while North Korea became a closed dictatorship with nuclear weapons.",
  "The war hardened the Cold War in Asia and led the US to defend Taiwan and rearm.",
  [dict(q='At which line was Korea divided in 1945?', a='The 38th parallel', also=['38th parallel'], ch=['The Yalu River', 'The 17th parallel'], why='The US and Soviet Union split Korea at the 38th parallel.'),
   dict(q='Which country entered the war on North Korea\'s side in late 1950?', a='China', ch=['The Soviet Union', 'Japan'], why='Hundreds of thousands of Chinese troops crossed the Yalu River.'),
   dict(q='Why is the Korean War technically not over?', a='It ended with an armistice in 1953, not a peace treaty', t='recall', also=['no peace treaty', 'armistice'], ch=['Fighting never stopped', 'North Korea won'], why='Only an armistice was signed, so the two Koreas remain formally at war.')],
  mp=['South Korea', 'North Korea', 'China'], pre='cold', read='Bruce Cumings, The Korean War')

H('mao', 'The Chinese Revolution and Mao\'s China', '1949 | 1949-1976', 'century', 'Great Hall of the People',
  "China's communist revolution created the state that governs one in six people today, and its catastrophes and recovery explain modern China.",
  "After a long civil war, Mao Zedong's Communist Party defeated the Nationalists and founded the People's Republic of China in 1949; the Nationalists retreated to Taiwan. Mao's Great Leap Forward (1958-1962) tried to industrialise overnight and caused a famine that killed perhaps 30 million people. His Cultural Revolution (1966-1976) unleashed young Red Guards against 'class enemies', teachers and officials.",
  "The Great Leap forced peasants into giant communes and backyard steel furnaces while officials exaggerated harvests and grain was still taken from the countryside. In the Cultural Revolution, schools closed, millions were persecuted or sent to the countryside, and historic sites were destroyed.",
  "After Mao's death in 1976, Deng Xiaoping launched market reforms from 1978 that made China the world's fastest-growing major economy, while keeping one-party rule, as shown by the crushing of the 1989 Tiananmen Square protests.",
  "The Chinese government still limits open discussion of the famine and the Cultural Revolution.",
  [dict(q='In which year was the People\'s Republic of China founded?', a='1949', ch=['1911', '1966'], why='Mao proclaimed the People\'s Republic on 1 October 1949.'),
   dict(q='Which campaign of 1958-1962 caused a famine that killed tens of millions?', a='The Great Leap Forward', also=['Great Leap Forward'], ch=['The Cultural Revolution', 'The Long March'], why='Unrealistic targets and grain requisitions caused mass starvation.'),
   dict(q='Who launched China\'s market reforms after 1978?', a='Deng Xiaoping', also=['Deng'], ch=['Zhou Enlai', 'Xi Jinping'], why='Deng opened China to markets and foreign investment while keeping party control.')],
  mp=['China', 'Taiwan'], pre='cold', read='Frank Dikötter, Mao\'s Great Famine')

H('cuba', 'The Cuban Revolution and the Missile Crisis', '1959 | 1959-1962', 'century', 'El Capitolio',
  "In October 1962 the world came closer to nuclear war than at any other time. It began with a revolution on an island 150 km from Florida.",
  "In 1959 Fidel Castro's guerrillas overthrew Cuba's US-backed dictator Fulgencio Batista. Castro nationalised American-owned businesses and allied with the Soviet Union. In 1961 a US-backed invasion by Cuban exiles failed at the Bay of Pigs. In October 1962, US spy planes found Soviet nuclear missiles being installed in Cuba, triggering the Cuban Missile Crisis.",
  "President John F. Kennedy ordered a naval 'quarantine' of Cuba rather than an air strike. For thirteen days the superpowers stood on the edge of war. Soviet leader Nikita Khrushchev agreed to remove the missiles in exchange for a US promise not to invade Cuba and a secret agreement to remove American missiles from Turkey.",
  "Both sides learned how close they had come: a direct 'hotline' between Washington and Moscow was installed in 1963, along with a treaty banning nuclear tests in the atmosphere. Castro ruled Cuba until 2008, and the US trade embargo continues.",
  "Canada kept diplomatic and trade relations with Castro's Cuba, unlike the United States.",
  [dict(q='Whom did Fidel Castro overthrow in 1959?', a='Fulgencio Batista', also=['Batista'], ch=['Che Guevara', 'Manuel Noriega'], why='Batista fled Cuba on 1 January 1959.'),
   dict(q='How did the Cuban Missile Crisis end?', a='The Soviets removed the missiles in exchange for a US promise not to invade Cuba and to remove missiles from Turkey', t='recall', also=['missiles removed', 'deal'], ch=['A US air strike destroyed the missiles', 'Cuba became a US territory'], why='Khrushchev and Kennedy reached a public and a secret deal.'),
   dict(q='Which failed 1961 invasion was backed by the US?', a='The Bay of Pigs', also=['Bay of Pigs'], ch=['Operation Mongoose', 'The Tet Offensive'], why='About 1,400 Cuban exiles landed and were defeated within three days.')],
  mp=['Cuba', 'United States'], pre='cold', read='Michael Dobbs, One Minute to Midnight')

H('space', 'The space race and the moon landing', '1957 | 1957-1972', 'century', 'Saturn V',
  "The space race turned Cold War rivalry into a technological contest that put humans on the Moon and gave us satellites, GPS and modern computing.",
  "In 1957 the Soviet Union launched Sputnik, the first artificial satellite, shocking the United States. In 1961 Soviet cosmonaut Yuri Gagarin became the first human in space. The US responded with the Apollo program, and on 20 July 1969 Apollo 11 landed on the Moon. Six Apollo missions landed 12 astronauts between 1969 and 1972.",
  "Rockets developed from ballistic missiles, so space success was also a display of military power. Apollo cost about 25 billion dollars at the time and employed some 400,000 people. Its guidance computer and the demand for small, reliable electronics helped drive the microchip industry.",
  "Rivalry gave way to cooperation: Apollo and Soyuz docked in 1975, and the International Space Station has been crewed continuously since 2000. Satellites now underpin weather forecasting, communications and navigation.",
  "Canada became the third country with a satellite in orbit, Alouette 1, in 1962.",
  [dict(q='What was Sputnik?', a='The first artificial satellite, launched by the Soviet Union in 1957', t='recall', also=['first satellite'], ch=['The first manned spacecraft', 'An American rocket'], why='Sputnik\'s launch in October 1957 started the space race.'),
   dict(q='Who was the first human in space?', a='Yuri Gagarin', also=['Gagarin'], ch=['Neil Armstrong', 'Alan Shepard'], why='Gagarin orbited the Earth on 12 April 1961.'),
   dict(q='In which year did Apollo 11 land on the Moon?', a='1969', ch=['1965', '1972'], why='Apollo 11 landed on 20 July 1969.')],
  mp=['United States', 'Russia'], pre='cold', read='Andrew Chaikin, A Man on the Moon')

H('israel', 'Israel and the Arab-Israeli conflict', '1948 | 1948-today', 'century', 'Old City (Jerusalem)',
  "The conflict over the land between the Jordan River and the Mediterranean is one of the longest-running in the world and affects politics far beyond the region.",
  "The State of Israel was declared in May 1948 as Britain's mandate ended, following a 1947 UN plan to partition Palestine into Jewish and Arab states. Neighbouring Arab states invaded. Israel won, and about 700,000 Palestinian Arabs fled or were expelled, an event Palestinians call the Nakba. Further wars followed in 1956, 1967 and 1973.",
  "In the Six-Day War of 1967 Israel captured the West Bank and East Jerusalem from Jordan, Gaza and Sinai from Egypt and the Golan Heights from Syria. Egypt and Israel made peace in 1979, returning Sinai. The Oslo Accords of 1993 created a Palestinian Authority with limited self-rule but did not settle borders, Jerusalem, Israeli settlements or refugees.",
  "The two sides tell very different histories of 1948 and 1967, and historians on both sides have revised older national accounts. Violence has continued in uprisings, wars and terrorist attacks, including the Hamas-led attack of 7 October 2023 and the war in Gaza that followed.",
  "Questions of security, statehood, settlements and refugees remain unresolved.",
  [dict(q='In which year was the State of Israel declared?', a='1948', ch=['1917', '1967'], why='David Ben-Gurion declared Israel\'s independence on 14 May 1948.'),
   dict(q='Which territories did Israel capture in the Six-Day War of 1967?', a='The West Bank, East Jerusalem, Gaza, Sinai and the Golan Heights', t='recall', also=['West Bank and Gaza'], ch=['Lebanon and Jordan', 'Only Sinai'], why='The 1967 war tripled the territory under Israeli control.'),
   dict(q='Which 1993 agreement created the Palestinian Authority?', a='The Oslo Accords', also=['Oslo Accords', 'Oslo'], ch=['The Camp David Accords', 'The Balfour Declaration'], why='The Oslo Accords gave limited Palestinian self-rule but left key issues open.')],
  mp=['Israel', 'Palestine', 'Egypt', 'Jordan', 'Syria'], pre='cold', read='Benny Morris, Righteous Victims; Rashid Khalidi, The Hundred Years\' War on Palestine')

H('iran', 'The Iranian Revolution', '1979 | 1953-1989', 'century', 'Azadi Tower',
  "The 1979 revolution created the world's first modern Islamic republic and reshaped Middle Eastern politics for decades.",
  "Iran's shah, Mohammad Reza Pahlavi, ruled as an authoritarian modernising monarch, restored to power in 1953 by a coup backed by the US and Britain against the elected prime minister Mohammad Mosaddegh, who had nationalised Iran's oil. Mass protests in 1978 forced the shah into exile in January 1979, and the cleric Ayatollah Ruhollah Khomeini returned to lead an Islamic Republic.",
  "Opposition united groups from liberals and leftists to religious conservatives, angered by repression, inequality, corruption and Western influence. Khomeini's idea of 'guardianship of the jurist' put a senior cleric, the Supreme Leader, above elected institutions. In November 1979 students seized the US embassy and held 52 Americans hostage for 444 days.",
  "Iraq invaded Iran in 1980, starting an eight-year war that killed hundreds of thousands. The revolution energised political Islam across the region and began a long rivalry between Iran and both the US and Saudi Arabia.",
  "Protest movements, such as those in 2009 and 2022, have repeatedly challenged the Islamic Republic.",
  [dict(q='Who became Iran\'s leader after the 1979 revolution?', a='Ayatollah Khomeini', also=['Khomeini', 'Ruhollah Khomeini'], ch=['Mosaddegh', 'The shah'], why='Khomeini returned from exile and founded the Islamic Republic.'),
   dict(q='Why did many Iranians resent the US before 1979?', a='The US and Britain backed the 1953 coup that restored the shah\'s power', t='recall', also=['1953 coup'], ch=['The US had invaded Iran', 'The US banned Iranian oil'], why='The coup overthrew the elected Mosaddegh after he nationalised oil.'),
   dict(q='How long were the American hostages held?', a='444 days', also=['444'], ch=['44 days', '4 years'], why='The embassy hostages were held from November 1979 to January 1981.')],
  mp=['Iran', 'Iraq'], pre='cold', read='Ervand Abrahamian, A History of Modern Iran')

# ---------------- Moderate: genocide and human rights ----------------
H('genocide', 'What genocide is, and how the world responds', '1948 | 1944-today', 'genocide', 'Peace Palace',
  "Genocide is the gravest crime there is. Knowing what the word means, where it came from and how it is prosecuted helps you understand both history and the news.",
  "The word genocide was coined in 1944 by Raphael Lemkin, a Polish Jewish lawyer, to describe the Nazi destruction of peoples. The UN Genocide Convention of 1948 defines it as acts committed with intent to destroy, in whole or in part, a national, ethnic, racial or religious group: killing members, causing serious harm, imposing conditions meant to destroy the group, preventing births, or forcibly transferring children.",
  "The key legal element is intent to destroy a group as such, which is what separates genocide from other mass atrocities, called crimes against humanity or war crimes. Genocides usually follow recognisable stages: classifying people into groups, dehumanising propaganda, organisation, polarisation, preparation, killing and then denial.",
  "International tribunals for the former Yugoslavia and Rwanda in the 1990s convicted individuals of genocide, and the International Criminal Court was set up in 2002. In 2005 the UN adopted the 'Responsibility to Protect', the principle that the world should act when a state fails to protect its people, though it is rarely applied.",
  "Canada's Truth and Reconciliation Commission described the residential school system as cultural genocide in 2015.",
  [dict(q='Who coined the word "genocide" in 1944?', a='Raphael Lemkin', also=['Lemkin'], ch=['Winston Churchill', 'Eleanor Roosevelt'], why='Lemkin campaigned for the Genocide Convention adopted in 1948.'),
   dict(q='What legal element separates genocide from other mass atrocities?', a='Intent to destroy a group, in whole or in part', t='recall', also=['intent', 'intent to destroy'], ch=['The number of victims', 'The use of weapons'], why='The Convention requires intent to destroy a national, ethnic, racial or religious group as such.'),
   dict(q='Which court, created in 2002, can try individuals for genocide?', a='The International Criminal Court', also=['ICC', 'International Criminal Court'], ch=['The International Court of Justice', 'The UN Security Council'], why='The ICC in The Hague tries individuals for genocide, war crimes and crimes against humanity.')],
  pre='un', read='Philippe Sands, East West Street')

H('armenian', 'The Armenian genocide', '1915 | 1915-1923', 'genocide', 'Tsitsernakaberd',
  "The killing of Armenians in the Ottoman Empire was one of the first genocides of the twentieth century, and its denial remains a live political issue.",
  "During the First World War, the Ottoman government, led by the Committee of Union and Progress, ordered the deportation of the empire's Armenian Christian population from 1915. Armenian community leaders in Constantinople were arrested on 24 April 1915, now the day of remembrance. Men were often shot, and women, children and the elderly were marched into the Syrian desert. Estimates of the dead range up to about 1.2 million or more.",
  "The government blamed Armenians for siding with Russia, a pretext for destroying a minority it saw as a threat. Deportations were organised through special units and local officials; many died of starvation, disease and massacre on the marches. Assyrian and Greek Christians were also killed in large numbers.",
  "Turkey acknowledges that many Armenians died but rejects the term genocide, describing the deaths as part of wartime chaos. Most genocide scholars, and the parliaments of many countries including Canada (2004), recognise it as genocide.",
  "Raphael Lemkin later cited the fate of the Armenians as a reason the world needed a law against genocide.",
  [dict(q='In which empire did the Armenian genocide take place?', a='The Ottoman Empire', also=['Ottoman Empire', 'Ottoman'], ch=['The Russian Empire', 'The Persian Empire'], why='The Ottoman government carried out the deportations and killings from 1915.'),
   dict(q='Which date is remembered as the start of the Armenian genocide?', a='24 April 1915', also=['April 24 1915', '24 April'], ch=['11 November 1918', '1 September 1939'], why='Armenian leaders in Constantinople were arrested that day.'),
   dict(q='Where were many deported Armenians marched to?', a='The Syrian desert', also=['Syria', 'Syrian desert'], ch=['Siberia', 'Egypt'], why='Death marches led to the deserts around Deir ez-Zor.')],
  mp=['Turkey (Türkiye)', 'Armenia', 'Syria'], pre='ww1', read='Ronald Grigor Suny, "They Can Live in the Desert but Nowhere Else"')

H('holodomor', 'The Holodomor', '1932 | 1932-1933', 'genocide', 'Holodomor Genocide Memorial',
  "Millions of Ukrainians starved in a famine made by Soviet policy. It shapes Ukrainian identity and its relationship with Russia today.",
  "The Holodomor, meaning 'death by hunger' in Ukrainian, was a man-made famine in Soviet Ukraine in 1932-1933 that killed roughly 3.5 to 5 million people. It followed Stalin's forced collectivisation of agriculture, which seized private farms into collective farms.",
  "Grain quotas were set impossibly high and enforced even as people starved. Brigades searched homes and took food. Villages that failed to meet quotas were blacklisted, and from January 1933 peasants were banned from leaving Ukraine to look for food. At the same time Stalin repressed Ukrainian culture and its political leaders.",
  "Famine also struck Kazakhstan and other Soviet regions, killing over a million Kazakhs. Historians debate whether the Holodomor was genocide aimed at Ukrainians as a nation or a murderous policy aimed at peasants generally; Ukraine, Canada (2008) and many other countries recognise it as genocide.",
  "The Soviet Union denied the famine for decades. Ukraine marks Holodomor Memorial Day each November.",
  [dict(q='What does "Holodomor" mean?', a='Death by hunger', also=['killing by starvation'], ch=['Great terror', 'Black earth'], why='The Ukrainian word combines hunger and extermination.'),
   dict(q='Which Soviet policy caused the famine?', a='Forced collectivisation of agriculture with impossible grain quotas', t='recall', also=['collectivisation', 'grain quotas'], ch=['A drought only', 'A foreign blockade'], why='Stalin seized farms and grain, then blocked starving peasants from leaving.'),
   dict(q='About how many people died in the Holodomor?', a='About 3.5 to 5 million', also=['millions', '4 million', 'about 4 million'], ch=['About 50,000', 'About 20 million'], why='Most estimates fall between 3.5 and 5 million deaths.')],
  mp=['Ukraine', 'Russia', 'Kazakhstan'], pre='russrev', read='Anne Applebaum, Red Famine')

H('cambodia', 'The Cambodian genocide', '1975 | 1975-1979', 'genocide', 'Tuol Sleng Genocide Museum',
  "In under four years the Khmer Rouge killed about a quarter of Cambodia's population in an attempt to build a perfectly equal peasant society.",
  "The Khmer Rouge, a communist movement led by Pol Pot, took Cambodia's capital Phnom Penh in April 1975. It emptied the cities, abolished money, schools and religion, and forced the whole population into rural labour camps. Between 1975 and 1979 about 1.5 to 2 million people died from execution, starvation, overwork and disease.",
  "The regime declared 'Year Zero' and targeted anyone seen as a threat: officials of the old government, educated people, city dwellers, monks, and ethnic Vietnamese and Cham Muslims. At the Tuol Sleng prison, known as S-21, about 15,000 people were tortured and killed. Mass graves across the country became known as the Killing Fields.",
  "Vietnam invaded in late 1978 and drove the Khmer Rouge from power in January 1979. Because of Cold War politics, the Khmer Rouge kept Cambodia's seat at the UN, alone and then in a coalition, until the early 1990s. A UN-backed tribunal convicted surviving leaders of genocide and crimes against humanity in 2018.",
  "Cambodia's genocide grew out of the Vietnam War, which spilled into Cambodia through US bombing and civil war.",
  [dict(q='Who led the Khmer Rouge?', a='Pol Pot', ch=['Ho Chi Minh', 'Norodom Sihanouk'], why='Pol Pot led the regime from 1975 to 1979.'),
   dict(q='What did the Khmer Rouge do to Cambodia\'s cities in 1975?', a='Emptied them and forced everyone into rural labour', t='recall', also=['evacuated them'], ch=['Rebuilt them', 'Handed them to Vietnam'], why='Phnom Penh was emptied within days, and city people were sent to work camps.'),
   dict(q='Which country ended Khmer Rouge rule in 1979?', a='Vietnam', ch=['The United States', 'China'], why='Vietnam invaded and took Phnom Penh in January 1979.')],
  mp=['Cambodia', 'Vietnam'], pre='cold', read='Elizabeth Becker, When the War Was Over')

H('rwanda', 'The Rwandan genocide', '1994 | 1994', 'genocide', 'Kigali Genocide Memorial',
  "In about 100 days in 1994, roughly 800,000 people were murdered in Rwanda while the world watched. A Canadian general's warnings were ignored.",
  "Between April and July 1994, Hutu extremists in Rwanda's government, army and militias murdered about 800,000 Tutsi and moderate Hutu. The trigger was the shooting down of President Juvénal Habyarimana's plane on 6 April 1994. The killing ended when the Rwandan Patriotic Front, a Tutsi-led rebel army, took the country in July.",
  "Belgian colonial rule had hardened the line between Hutu and Tutsi, issuing identity cards stating each person's group. Before 1994, extremists spread propaganda through newspapers and the radio station RTLM, calling Tutsi 'cockroaches'. Militias called the Interahamwe used lists, roadblocks and machetes, and neighbours were forced or urged to kill neighbours.",
  "The UN peacekeeping mission was led by Canadian general Roméo Dallaire, who warned of plans for extermination in January 1994 but was refused permission to act, and the force was cut as the killing began. The UN and the US later acknowledged their failure. An international tribunal convicted organisers, and Rwanda held community courts called gacaca.",
  "Perpetrators fleeing into Congo helped spark the Congo wars, the deadliest conflicts since 1945.",
  [dict(q='About how many people were killed in the Rwandan genocide?', a='About 800,000', also=['800,000', '800000', 'about 800000'], ch=['About 8,000', 'About 8 million'], why='Most estimates put the dead at around 800,000 in roughly 100 days.'),
   dict(q='Which Canadian general led the UN peacekeepers in Rwanda?', a='Roméo Dallaire', also=['Dallaire', 'Romeo Dallaire'], ch=['Lewis MacKenzie', 'Rick Hillier'], why='Dallaire warned of the coming genocide but was refused permission to intervene.'),
   dict(q='How had Belgian colonial rule hardened divisions between Hutu and Tutsi?', a='It issued identity cards stating each person\'s group', t='recall', also=['identity cards', 'ID cards'], ch=['It banned the Tutsi language', 'It drew a border between them'], why='Ethnic ID cards were later used at roadblocks to identify victims.')],
  mp=['Rwanda', 'Democratic Republic of the Congo', 'Uganda'], pre='genocide', read='Roméo Dallaire, Shake Hands with the Devil')

H('srebrenica', 'Srebrenica and the wars in former Yugoslavia', '1991 | 1991-1999', 'genocide', 'Srebrenica Genocide Memorial',
  "The wars that broke up Yugoslavia brought mass killing back to Europe fifty years after the Holocaust and led to the first genocide convictions by an international court.",
  "Yugoslavia, a federation of six republics, broke apart from 1991 as nationalist leaders, especially Serbia's Slobodan Milošević, stirred ethnic fear. Wars followed in Croatia, Bosnia and later Kosovo. In Bosnia (1992-1995), Bosnian Serb forces carried out 'ethnic cleansing', expelling and killing Bosniak (Muslim) and Croat civilians and besieging Sarajevo for nearly four years.",
  "In July 1995 Bosnian Serb forces under General Ratko Mladić took Srebrenica, a town declared a UN 'safe area' and guarded by lightly armed Dutch peacekeepers, and murdered about 8,000 Bosniak men and boys. NATO air strikes and US-led diplomacy then ended the Bosnian war with the Dayton Agreement in November 1995.",
  "The International Criminal Tribunal for the former Yugoslavia ruled that Srebrenica was genocide and convicted Mladić and the Bosnian Serb leader Radovan Karadžić. Milošević died in 2006 before his trial ended. Atrocities were committed by all sides in these wars, though on very different scales.",
  "Bosnia remains divided along ethnic lines under the Dayton constitution.",
  [dict(q='About how many Bosniak men and boys were murdered at Srebrenica in 1995?', a='About 8,000', also=['8,000', '8000'], ch=['About 800', 'About 80,000'], why='The massacre was the worst in Europe since the Second World War.'),
   dict(q='Which 1995 agreement ended the war in Bosnia?', a='The Dayton Agreement', also=['Dayton', 'Dayton Accords'], ch=['The Oslo Accords', 'The Treaty of Rome'], why='Negotiated in Dayton, Ohio, it split Bosnia into two entities within one state.'),
   dict(q='What was "ethnic cleansing"?', a='Expelling or killing a group to make an area ethnically uniform', t='recall', also=['expelling people by ethnicity'], ch=['A public health program', 'A border treaty'], why='The term came into wide use during the Yugoslav wars.')],
  mp=['Bosnia and Herzegovina', 'Serbia', 'Croatia', 'Kosovo'], pre='genocide', read='Samantha Power, "A Problem from Hell"')

# ---------------- Advanced: how historians think ----------------
H('sources', 'Evidence and primary sources', '-1754 | 1754 BC to today', 'historians', 'Code of Hammurabi',
  "Everything we know about the past comes from evidence that someone made or left behind. Learning to question sources is the core skill of history, and of reading the news.",
  "A primary source was created at the time being studied: a letter, law code, diary, photograph, census or object. A secondary source is a later account built from primary sources, such as a history book. Historians ask of every source: who made it, when, for whom, why, and what it leaves out.",
  "Take Hammurabi's law code of about 1754 BC. It tells us Babylonian penalties varied by social class, but as a royal monument it shows the king's ideal of justice, not necessarily how courts worked. Comparing sources (corroboration), checking whether the author was in a position to know, and reading against the grain, looking for what a source reveals unintentionally, are standard methods.",
  "Silences matter: the poor, women, enslaved and colonised people left far fewer records, so historians use archaeology, oral history, court records and statistics to recover their lives. Every source is biased in some way; the question is how that bias shapes it, not whether to throw it out.",
  "The same questions, who made this and why, are the basis of checking claims online.",
  [dict(q='What is a primary source?', a='Evidence created at the time being studied', t='recall', also=['made at the time', 'from the time'], ch=['The most important source', 'A textbook'], why='Letters, laws, photographs and objects from the period are primary sources.'),
   dict(q='What is it called when historians check one source against others?', a='Corroboration', also=['corroborating', 'cross-checking'], ch=['Citation', 'Translation'], why='Agreement between independent sources makes a claim more reliable.'),
   dict(q='Why are ordinary people often missing from the written record?', a='Most could not write, and records were kept by the powerful', t='recall', also=['illiteracy', 'records kept by elites'], ch=['Their records were all destroyed in wars', 'Historians ignore them on purpose'], why='Historians use archaeology, oral history and legal records to recover their lives.')],
  pre='writing', read='E. H. Carr, What Is History?')

H('schools', 'How historians argue', '1929 | 1929, the Annales school', 'historians', 'Bibliothèque nationale de France',
  "The same events can be explained very differently. Knowing the main schools of history helps you see why histories disagree and which questions they ask.",
  "Historiography is the study of how history has been written. Older 'great man' history explained events through kings and generals. Marxist history emphasised economics and class conflict. The French Annales school looked at long-term structures like climate, geography and daily life over centuries. Social history and 'history from below' studied ordinary people. Postcolonial history questioned European-centred narratives, and global history traces connections across the world.",
  "Each school asks different questions of the same event. For the French Revolution, a Marxist historian might stress the rise of the bourgeoisie, a revisionist the political culture and ideas, and a social historian the experience of peasants and women. Historians build arguments from evidence and challenge each other's interpretations in books and journals.",
  "History is always written from a present-day viewpoint, but that does not make it mere opinion: arguments are judged by how well they fit and explain the evidence. Debates move knowledge forward, as when historians of slavery and colonialism transformed how empires are understood.",
  "Fernand Braudel of the Annales school divided time into the long term, social cycles and the quick history of events.",
  [dict(q='What is historiography?', a='The study of how history has been written', t='recall', also=['the history of history writing'], ch=['The study of maps', 'Writing a timeline'], why='It examines how interpretations of the past change over time.'),
   dict(q='Which school of history emphasises economics and class conflict?', a='Marxist history', also=['Marxist', 'Marxism'], ch=['The Annales school', 'Great man history'], why='Marxist historians explain change through economic relations between classes.'),
   dict(q='Which French school studied long-term structures like climate and daily life?', a='The Annales school', also=['Annales'], ch=['The Whig school', 'The Sorbonne school'], why='The Annales historians, like Braudel, studied history over the long term.')],
  pre='sources', read='Ludmilla Jordanova, History in Practice')

H('causes', 'Causes, contingency and counterfactuals', '1914 | 1914, the First World War', 'historians', 'Latin Bridge',
  "Why did it happen? is the central question of history. Thinking clearly about causes helps you avoid both 'it was inevitable' and 'it was pure chance'.",
  "Historians distinguish long-term causes (deep conditions), short-term causes (developments that made an event likely) and triggers (the spark). For the First World War: long-term, the alliance system, imperial rivalry and nationalism; short-term, the arms race and Balkan crises; trigger, the assassination of Archduke Franz Ferdinand in Sarajevo in June 1914, near the Latin Bridge.",
  "Contingency means outcomes depended on choices and chance: the assassin's opportunity came only after the archduke's driver took a wrong turn. Counterfactuals ask 'what if?': what if Germany had not given Austria-Hungary unconditional support? Done carefully, with plausible alternatives close to what really happened, they test which causes mattered most.",
  "Good explanations weigh causes rather than list them, and separate necessary conditions (without which it could not happen) from sufficient ones (which guaranteed it). Hindsight makes outcomes look inevitable; people at the time faced an open future.",
  "The same reasoning is used in law, medicine and policy whenever people ask what caused an outcome.",
  [dict(q='What was the trigger of the First World War?', a='The assassination of Archduke Franz Ferdinand in 1914', also=['assassination of Franz Ferdinand', 'Franz Ferdinand'], ch=['The sinking of the Lusitania', 'The invasion of Poland'], why='The Sarajevo assassination set off the July Crisis.'),
   dict(q='What is a counterfactual?', a='A "what if" question about how events might have gone differently', t='recall', also=['what if'], ch=['A false fact', 'A primary source'], why='Counterfactuals test how much a cause mattered by imagining it absent.'),
   dict(q='What does contingency mean in history?', a='Outcomes depended on choices and chance, not inevitability', t='recall', also=['chance and choice', 'not inevitable'], ch=['History repeats itself', 'Every event has one cause'], why='Historians stress that the future was open to people at the time.')],
  pre='ww1', read='Christopher Clark, The Sleepwalkers')

# ---------------- Advanced: forces that shaped history ----------------
H('disease', 'Disease in history', '541 | 541-today', 'forces', 'Smallpox vaccine',
  "Epidemics have killed more people than wars and repeatedly changed the course of history, from the fall of empires to the conquest of the Americas.",
  "The Plague of Justinian (from 541) weakened the Byzantine Empire. The Black Death (1347-1351) killed perhaps a third of Europe. Smallpox and measles killed most native Americans after 1492. Cholera spread worldwide in the 1800s, the 1918 influenza killed perhaps 50 million people, HIV/AIDS has killed tens of millions since the 1980s, and COVID-19 caused millions of deaths from 2020.",
  "Disease spreads along trade routes, armies and cities. Edward Jenner's smallpox vaccine (1796) was the first vaccine, and in 1854 John Snow traced a London cholera outbreak to a water pump, founding epidemiology. Germ theory, proved by Louis Pasteur and Robert Koch, led to clean water, sewers and antibiotics, which more than doubled life expectancy.",
  "Smallpox was eradicated worldwide in 1980, the only human disease wiped out so far. Historians argue disease often decided outcomes credited to armies or ideas, as in the Americas. Pandemics also changed societies: labour shortages after the Black Death raised wages and weakened serfdom.",
  "Global travel means new diseases can spread worldwide within days, which is why international health cooperation matters.",
  [dict(q='Who developed the first vaccine, against smallpox, in 1796?', a='Edward Jenner', also=['Jenner'], ch=['Louis Pasteur', 'Alexander Fleming'], why='Jenner used cowpox to protect against smallpox.'),
   dict(q='Which disease was eradicated worldwide in 1980?', a='Smallpox', ch=['Polio', 'Measles'], why='A global vaccination campaign eradicated smallpox.'),
   dict(q='How did John Snow found epidemiology in 1854?', a='He traced a London cholera outbreak to a contaminated water pump', t='recall', also=['water pump', 'cholera map'], ch=['He discovered bacteria', 'He invented the microscope'], why='Mapping cases showed cholera spread through water, not bad air.')],
  pre='plague', read='William McNeill, Plagues and Peoples')

H('climate', 'Climate in history', '-1177 | 1177 BC to today', 'forces', 'Frost fair',
  "Changes in climate have toppled civilisations, triggered migrations and famines, and they are shaping the twenty-first century.",
  "Past climate shifts are recorded in tree rings, ice cores and written records. The Late Bronze Age collapse around 1177 BC, when several eastern Mediterranean civilisations fell, coincided with drought. The Medieval Warm Period helped Norse settlement of Greenland, and the Little Ice Age (about 1300-1850) brought colder winters, failed harvests and frozen rivers, such as London's Thames frost fairs.",
  "Climate rarely acts alone: societies with resilient food systems and governments survive shocks that topple weaker ones. Historian Geoffrey Parker linked the Little Ice Age's coldest decades to the 'general crisis' of the 1600s, a wave of wars, revolts and famines. Volcanic eruptions, like Tambora in 1815, caused 'the year without a summer' in 1816.",
  "Historians warn against climate determinism, the idea that climate alone decides history, while recognising it as a powerful force. Today's human-caused warming, driven by burning fossil fuels since the Industrial Revolution, is faster than most past natural changes.",
  "Studying past climate shocks shows how societies adapted or failed, lessons relevant to adapting now.",
  [dict(q='What was the Little Ice Age?', a='A cooler period from about 1300 to 1850', t='recall', also=['a cold period'], ch=['The last glacial period', 'A volcanic winter in 1816'], why='Colder winters brought failed harvests and frozen rivers in Europe.'),
   dict(q='Which 1815 eruption caused "the year without a summer"?', a='Tambora', also=['Mount Tambora'], ch=['Vesuvius', 'Krakatoa'], why='Ash from Tambora cooled the climate in 1816.'),
   dict(q='What is climate determinism?', a='The idea that climate alone decides history', t='recall', also=['climate decides history'], ch=['Measuring climate with ice cores', 'Predicting the weather'], why='Historians see climate as a strong force but not the only one.')],
  pre='plague', read='Geoffrey Parker, Global Crisis')

H('divergence', 'The Great Divergence', '1800 | 1500-1900', 'forces', 'Spinning jenny',
  "Why did western Europe, not China or India, industrialise first and come to dominate the world? It is one of the biggest questions in history.",
  "The Great Divergence is the period, mainly after 1800, when western Europe and its offshoots grew far richer than the rest of the world. Around 1750, living standards in the richest parts of China, such as the Yangtze delta, were comparable to those in England. By 1900 the gap was enormous.",
  "Historian Kenneth Pomeranz argues that Britain's advantages were partly luck and geography: accessible coal near industry and the land and resources of the Americas. Others stress institutions, such as secure property rights, patents and parliaments; culture and science; competition among many European states; or high wages in Britain that made labour-saving machines worth inventing, as Robert Allen argues.",
  "Most explanations now combine several factors and stress global connections: colonies, slavery and trade in cotton and silver tied Europe's rise to other regions. Since 1980 the 'great convergence' of China, India and others has narrowed the gap again.",
  "The debate matters because it shapes how we think about development and inequality between countries today.",
  [dict(q='Which historian argued coal and the Americas explain Europe\'s advantage?', a='Kenneth Pomeranz', also=['Pomeranz'], ch=['Adam Smith', 'Max Weber'], why='Pomeranz\'s book The Great Divergence (2000) named the debate.'),
   dict(q='What is the Great Divergence?', a='The period, mainly after 1800, when western Europe grew far richer than the rest of the world', t='recall', also=['Europe pulling ahead'], ch=['The split between Christianity and Islam', 'The breakup of Pangaea'], why='Before about 1750 the richest regions of Asia and Europe were similar.'),
   dict(q='Why do high wages help explain British invention, according to Robert Allen?', a='Expensive labour and cheap coal made labour-saving machines worth inventing', t='recall', also=['high wages', 'labour-saving machines'], ch=['High wages meant more consumers only', 'Workers invented machines for fun'], why='Machines paid off where labour was costly and energy cheap.')],
  pre='indus', read='Kenneth Pomeranz, The Great Divergence')

H('money', 'Money, the gold standard and Bretton Woods', '1870 | 1870-1971', 'forces', 'Mount Washington Hotel',
  "The rules of the world's money system decide whether crises spread, how countries trade and why inflation happens.",
  "Under the gold standard (roughly 1870-1914, and partly in the 1920s), major currencies were exchangeable for fixed amounts of gold, which kept exchange rates stable but tied countries' hands in a crisis. At Bretton Woods in 1944, the Allies created a new system in which currencies were pegged to the US dollar and the dollar to gold, along with the International Monetary Fund and the World Bank.",
  "Gold limited how much money central banks could create. In the Great Depression, countries that left gold earlier, like Britain in 1931, recovered faster than those that stayed. Under Bretton Woods, governments could manage their economies more freely, and the West enjoyed rapid growth in the 1950s and 1960s.",
  "In 1971 President Nixon ended the dollar's convertibility into gold, and by 1973 the major currencies floated. Today money is 'fiat': backed by trust in governments and central banks rather than gold. Debates continue about inflation, central bank independence and digital currencies.",
  "Canada was an exception even under Bretton Woods, letting its dollar float from 1950 to 1962 and again from 1970.",
  [dict(q='What was the gold standard?', a='A system where currencies could be exchanged for a fixed amount of gold', t='recall', also=['currencies backed by gold'], ch=['A gold medal for economies', 'A tax on gold'], why='Fixed gold values kept exchange rates stable before 1914.'),
   dict(q='Which institutions were created at Bretton Woods in 1944?', a='The International Monetary Fund and the World Bank', also=['IMF and World Bank'], ch=['The UN and NATO', 'The WTO and the EU'], why='They were designed to stabilise currencies and fund reconstruction.'),
   dict(q='Which US president ended the dollar\'s convertibility into gold in 1971?', a='Richard Nixon', also=['Nixon'], ch=['Ronald Reagan', 'John F. Kennedy'], why='The "Nixon shock" ended the Bretton Woods gold link.')],
  pre='depr', read='Barry Eichengreen, Golden Fetters')

H('debates', 'The great debates: Rome, 1914 and the bomb', '476 | 476, 1914 and 1945', 'debates', 'Hiroshima Peace Memorial',
  "Some questions have no settled answer. Working through the big debates teaches you to weigh evidence and arguments like a historian.",
  "Three famous debates: Why did the western Roman Empire fall? Who was responsible for the First World War? Was the United States right to drop atomic bombs on Hiroshima and Nagasaki in August 1945? Each has strong arguments on more than one side, and each has changed as new evidence appeared.",
  "On Rome, explanations range from barbarian invasions and military pressure to political instability, economic strain and plague; some historians now speak of 'transformation' rather than fall, while others insist the collapse was real and devastating. On 1914, Fritz Fischer argued in the 1960s that Germany sought war; others, like Christopher Clark, spread responsibility across all the great powers. On the bomb, defenders argue it ended the war and avoided a costly invasion; critics argue Japan was near surrender, that a demonstration or Soviet entry might have sufficed, and that targeting cities killed over 100,000 civilians.",
  "A good answer to a historical debate states a position, uses evidence, and takes the strongest opposing arguments seriously. Debates also reveal how present concerns, like national guilt or nuclear fear, shape the questions historians ask.",
  "Your own view is part of the final explain question: there is no single right answer, but there are better and worse arguments.",
  [dict(q='Which historian argued in the 1960s that Germany deliberately sought war in 1914?', a='Fritz Fischer', also=['Fischer'], ch=['Christopher Clark', 'A. J. P. Taylor'], why='Fischer\'s Griff nach der Weltmacht sparked a long controversy.'),
   dict(q='What is the main argument for the atomic bombings?', a='They ended the war quickly and avoided a costly invasion', t='recall', also=['ended the war', 'avoided invasion'], ch=['They were a test only', 'Japan had already surrendered'], why='Defenders cite projected invasion casualties on both sides.'),
   dict(q='Name one major explanation historians give for the fall of the western Roman Empire.', a='Barbarian invasions', t='recall', also=['invasions', 'political instability', 'economic decline', 'plague', 'civil wars'], ch=['The invention of gunpowder', 'A single earthquake'], why='Most historians combine external pressure with internal weaknesses.')],
  mp=['Italy', 'Germany', 'Japan'], pre='causes', read='Bryan Ward-Perkins, The Fall of Rome; Christopher Clark, The Sleepwalkers')
for extra in ('history_deep2.py', 'history_deep3.py', 'history_deep4.py', 'history_deep5.py'):
    f = os.path.join(os.path.dirname(__file__), extra)
    if os.path.exists(f): exec(open(f).read())
print('history lessons written')
