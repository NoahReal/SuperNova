# Each book: (name, genre, author (tradition / scholarship), date, original audience & context, how it was meant to be read, summary)
OT = [
# Torah / Pentateuch
('Genesis','Narrative: primeval myth, ancestral sagas, genealogies','Moses by tradition; scholars see several sources (J, E, P) edited c. 6th-5th century BCE','Final form c. 550-400 BCE','Israelites in or after the Babylonian exile asking who they were and whether God\'s promises still held','Foundational story, not modern history or science: creation answers Babylonian myths (Enuma Elish) by presenting one God who orders the world; the ancestors embody the covenant promise','Creation, the Fall, Cain and Abel, the Flood, Babel; Abraham, Isaac, Jacob and Joseph; ends with Israel in Egypt.'),
('Exodus','Narrative and law code','Moses by tradition; composite sources','c. 6th-5th century BCE final form','A people who needed to remember liberation and covenant, especially after exile','National founding epic and covenant charter, retold yearly at Passover','Slavery in Egypt, Moses, the plagues, Passover, crossing the sea, Sinai, Ten Commandments, the golden calf, the tabernacle.'),
('Leviticus','Priestly law and ritual manual','Moses by tradition; the Priestly source (P)','c. 6th-5th century BCE','Priests and people of the Second Temple community','Instruction for holiness: how an impure people can live near a holy God','Sacrifices, priesthood, clean and unclean, Day of Atonement, the Holiness Code ("love your neighbour as yourself", 19:18).'),
('Numbers','Narrative, census lists and law','Moses by tradition; composite','c. 6th-5th century BCE','Israel reflecting on failure and faithfulness','Cautionary wilderness story: rebellion delays the promise','Census, 40 years of wandering, spies, rebellions, Balaam\'s donkey, arrival at the edge of Canaan.'),
('Deuteronomy','Sermons of Moses / covenant treaty','Moses by tradition; core linked to Josiah\'s reform (622 BCE), expanded in exile','c. 7th-6th century BCE','Judah under Josiah, then exiles','A renewed covenant in the shape of ancient Near Eastern vassal treaties: blessings for obedience, curses for disobedience','Moses\' farewell speeches, the Shema, laws restated, Moses\' death on Mount Nebo.'),
# Historical
('Joshua','Conquest narrative','Deuteronomistic historian (tradition: Joshua)','c. 7th-6th century BCE','Judah under threat or in exile','Theological history: the land is a gift that depends on faithfulness; archaeology does not support a single swift conquest','Crossing the Jordan, Jericho, conquest and division of Canaan.'),
('Judges','Cycle of hero stories','Deuteronomistic historian (tradition: Samuel)','c. 7th-6th century BCE','Readers reflecting on why Israel fell apart','A repeating cycle: sin, oppression, cry, deliverer; "everyone did what was right in his own eyes"','Deborah, Gideon, Jephthah, Samson; moral collapse.'),
('Ruth','Short story / novella','Unknown (tradition: Samuel)','c. 6th-4th century BCE (set in the time of the Judges)','Possibly post-exilic Jews debating marriage with foreigners','A gentle story of loyalty (hesed): a Moabite woman becomes ancestor of David','Ruth stays with Naomi and marries Boaz.'),
('1 Samuel','Royal history','Deuteronomistic historian','c. 7th-6th century BCE','Judah, explaining the monarchy','Story of how Israel got kings, and the risks','Samuel, Saul as first king, David and Goliath, Saul\'s fall.'),
('2 Samuel','Royal history / court narrative','Deuteronomistic historian','c. 7th-6th century BCE','Judah','Honest portrait of David, great but flawed','David\'s reign, the covenant with David\'s line, Bathsheba, Absalom\'s revolt.'),
('1 Kings','Royal annals with prophetic stories','Deuteronomistic historian','c. 6th century BCE','Exiles asking why Jerusalem fell','Kings judged by one test: faithfulness to God and one Temple','Solomon and the Temple, the split into Israel and Judah, Elijah.'),
('2 Kings','Royal annals','Deuteronomistic historian','c. 560 BCE','Exiles in Babylon','Explains the fall of both kingdoms as the result of unfaithfulness, with a flicker of hope at the end','Elisha, fall of Israel to Assyria (722), Josiah\'s reform, fall of Jerusalem (586).'),
('1 Chronicles','Retold history with genealogies','The Chronicler (tradition: Ezra)','c. 400-250 BCE','The Persian-period Temple community','A second history centred on David, the Temple and worship, encouraging the restored community','Genealogies from Adam; David\'s reign and Temple plans.'),
('2 Chronicles','Retold history','The Chronicler','c. 400-250 BCE','Temple community','Idealised history; ends with Cyrus\' decree to rebuild','Solomon to the exile; reformer kings; Cyrus.'),
('Ezra','Historical memoir and documents','Ezra / the Chronicler','c. 400-300 BCE','Returned exiles in Persian Yehud','Restoration story: rebuilding Temple and identity under Torah','Return from Babylon, rebuilding the Temple, Ezra\'s reforms.'),
('Nehemiah','First-person memoir','Nehemiah / the Chronicler','c. 400-300 BCE','Returned exiles','Model of faithful leadership under foreign rule','Rebuilding Jerusalem\'s walls, covenant renewal.'),
('Esther','Court tale / novella','Unknown','c. 4th-2nd century BCE','Jews in the diaspora','A story of survival in exile where God is never named but providence is felt; basis of Purim','Esther, a Jewish queen of Persia, defeats Haman\'s plot.'),
# Wisdom & poetry
('Job','Poetic drama framed by prose','Unknown','c. 6th-4th century BCE','Thinkers in crisis after exile','A debate about innocent suffering that rejects easy answers','A righteous man loses everything; friends blame him; God speaks from the whirlwind.'),
('Psalms','Hymns, laments, royal and wisdom poems','David by tradition (73 attributed); many authors over centuries','c. 1000-300 BCE, collected after exile','Temple worship and personal prayer','The prayer book of Israel and the Church, meant to be sung and prayed; five books like the Torah','150 psalms: praise, lament, thanksgiving, trust ("The Lord is my shepherd", Ps 23).'),
('Proverbs','Wisdom sayings','Solomon by tradition; collections from royal schools','c. 10th-4th century BCE','Young men being trained for life and court','Practical instruction: "the fear of the Lord is the beginning of wisdom"','Sayings on work, speech, family; Lady Wisdom; the capable wife.'),
('Ecclesiastes','Philosophical reflection','"Qoheleth" (the Teacher); tradition: Solomon','c. 3rd century BCE','Educated readers, perhaps under Greek influence','Sceptical wisdom: "vanity of vanities", enjoy life as God\'s gift, fear God','Life is fleeting; nothing new under the sun; a time for everything.'),
('Song of Songs','Love poetry','Solomon by tradition; unknown','c. 10th-3rd century BCE','Wedding or courtly setting','Erotic love poems; read allegorically by Jews (God and Israel) and Christians (Christ and the Church)','Dialogue between two lovers.'),
# Major prophets
('Isaiah','Prophetic oracles and poetry','Isaiah of Jerusalem (ch. 1-39); "Second Isaiah" in exile (40-55); "Third Isaiah" after return (56-66)','8th-5th century BCE','Judah under Assyria; exiles in Babylon; returnees','Prophecy as God\'s word to its own time, later read by Christians as foretelling Christ','Judgement on Judah, Immanuel, comfort to exiles, the suffering servant, new heavens and earth.'),
('Jeremiah','Prophetic oracles, biography, laments','Jeremiah, recorded by his scribe Baruch; edited later','c. 627-580 BCE','Judah before and after Babylon\'s conquest','Warning and grief: the "weeping prophet" calls for repentance and promises a new covenant','Temple sermon, broken pots, letter to the exiles, new covenant (31:31).'),
('Lamentations','Poetic laments (acrostics)','Jeremiah by tradition; unknown','c. 586-540 BCE','Survivors of Jerusalem\'s destruction','Communal grief poetry, read on Tisha B\'Av','Five laments over fallen Jerusalem.'),
('Ezekiel','Prophetic visions and symbolic acts','Ezekiel, a priest in exile','c. 593-571 BCE','Exiles in Babylon','Visionary prophecy: God\'s glory leaves the Temple and will return','Throne-chariot vision, valley of dry bones, a new Temple.'),
('Daniel','Court tales (1-6) and apocalyptic visions (7-12)','Daniel by tradition; scholars date the visions to c. 165 BCE','c. 3rd-2nd century BCE','Jews persecuted by Antiochus IV Epiphanes','Apocalyptic encouragement in code: earthly empires will fall and God\'s kingdom endure; the oldest Jewish apocalypse','Lions\' den, fiery furnace, writing on the wall, four beasts, "one like a son of man".'),
# Minor prophets (the Twelve)
('Hosea','Prophetic oracles','Hosea','c. 750-722 BCE','Northern kingdom of Israel','God\'s love shown through a broken marriage','Marries unfaithful Gomer as a picture of Israel\'s idolatry.'),
('Joel','Prophetic poetry','Joel','uncertain, perhaps c. 400 BCE','Judah after a locust plague','Disaster as a call to repent; the Spirit poured out','Locusts, Day of the Lord, Spirit on all people.'),
('Amos','Prophetic oracles','Amos, a shepherd of Tekoa','c. 760-750 BCE','Prosperous northern Israel','Social justice prophecy: "let justice roll down like waters"','Condemns oppression of the poor and empty worship.'),
('Obadiah','Oracle against a nation','Obadiah','after 586 BCE','Judah','Shortest Old Testament book; judgement on Edom for betraying Judah','Edom\'s pride will fall.'),
('Jonah','Prophetic narrative / satire','Unknown','c. 5th-4th century BCE','Post-exilic Jews','A teaching story about God\'s mercy for enemies, read on Yom Kippur','Jonah flees, the great fish, Nineveh repents, Jonah sulks.'),
('Micah','Prophetic oracles','Micah of Moresheth','c. 730-700 BCE','Judah','"Do justice, love mercy, walk humbly"','Judgement and hope; a ruler from Bethlehem.'),
('Nahum','Oracle / victory poem','Nahum','c. 660-612 BCE','Judah under Assyria','Celebration of oppressive Nineveh\'s fall','Fall of Nineveh.'),
('Habakkuk','Dialogue and psalm','Habakkuk','c. 605 BCE','Judah facing Babylon','A prophet questions God about injustice; "the righteous shall live by faith"','Complaints, answers, a prayer of trust.'),
('Zephaniah','Prophetic oracles','Zephaniah','c. 630 BCE','Judah under Josiah','The Day of the Lord as judgement, then joy','Judgement and restoration.'),
('Haggai','Prophetic oracles','Haggai','520 BCE','Returned exiles','Urges finishing the Second Temple','Rebuild the house of God.'),
('Zechariah','Night visions and oracles','Zechariah (1-8); later additions (9-14)','520 BCE onward','Returned exiles','Proto-apocalyptic visions of restoration; the king on a donkey','Eight visions, the humble king, the pierced one.'),
('Malachi','Disputation oracles','"My messenger" (possibly a title)','c. 450 BCE','Temple community','Calls priests and people back to faithfulness; last book of the Christian Old Testament','Elijah will come before the Day of the Lord.'),
]
NT = [
('Matthew','Gospel (ancient biography)','Matthew the apostle by tradition; anonymous Jewish-Christian author','c. 80-90 CE','A Jewish-Christian community, perhaps in Antioch, after the Temple\'s destruction','Jesus as the Messiah who fulfils the Law and the prophets, the new Moses','Genealogy, birth, Sermon on the Mount, parables, Great Commission.'),
('Mark','Gospel (ancient biography)','John Mark, Peter\'s interpreter, by tradition','c. 66-70 CE','Gentile Christians, perhaps in Rome during persecution and the Jewish War','The earliest gospel; urgent and dramatic, centred on the suffering Son of God and the "messianic secret"','Ministry, miracles, Passion; ends with the empty tomb.'),
('Luke','Gospel (Hellenistic history/biography)','Luke the physician, companion of Paul','c. 80-90 CE','Theophilus and Gentile readers','An "orderly account": Jesus as saviour of the poor, outsiders and the whole world','Nativity, Good Samaritan, Prodigal Son, Emmaus.'),
('John','Gospel (theological biography)','The "beloved disciple" by tradition; Johannine community','c. 90-100 CE','A community separated from the synagogue','Reflective, symbolic gospel "that you may believe": Jesus as the eternal Word made flesh','"In the beginning was the Word"; seven signs; "I am" sayings; Lazarus.'),
('Acts','Historical narrative','Luke (same author as the Gospel)','c. 80-90 CE','Theophilus; Gentile Christians','Sequel to Luke: the Spirit carries the gospel from Jerusalem to Rome','Pentecost, Stephen, Paul\'s conversion and journeys, arrival in Rome.'),
('Romans','Letter (epistle)','Paul','c. 57 CE','The church in Rome, Jews and Gentiles he had not yet met','Paul\'s fullest theology: justification by faith, for Jew and Gentile alike','Sin, grace, faith, Israel, Christian living.'),
('1 Corinthians','Letter','Paul','c. 53-55 CE','A divided church in Corinth','Pastoral correction','Divisions, Lord\'s Supper, spiritual gifts, love (ch. 13), resurrection (ch. 15).'),
('2 Corinthians','Letter','Paul','c. 55-56 CE','Corinth after conflict','Defence of his ministry; strength in weakness','Reconciliation, the collection, Paul\'s sufferings.'),
('Galatians','Letter','Paul','c. 49-55 CE','Gentile churches in Galatia pressed to be circumcised','Fiery defence of freedom in Christ','Justified by faith, not works of the Law.'),
('Ephesians','Letter','Paul by tradition; many scholars say a follower','c. 60-90 CE','Churches of Asia Minor','Circular letter on the unity of the Church','One body, armour of God.'),
('Philippians','Letter (letter of friendship)','Paul, from prison','c. 55-62 CE','The church at Philippi','Joy in suffering','Christ hymn (2:6-11): emptied himself.'),
('Colossians','Letter','Paul or a follower','c. 60-80 CE','Church at Colossae','Christ above all powers','Christ supreme; household code.'),
('1 Thessalonians','Letter','Paul','c. 50-51 CE','A young church in Thessalonica','Probably the oldest surviving Christian text; comfort about the dead and the Second Coming','Hope at Christ\'s return.'),
('2 Thessalonians','Letter','Paul or a follower','c. 51 or later','Thessalonica','Corrects belief the Day of the Lord has already come','Keep working; the "man of lawlessness".'),
('1 Timothy','Pastoral letter','Paul by tradition; many scholars say a later follower','c. 60-100 CE','Timothy, leader at Ephesus','Church order manual','Qualifications of bishops and deacons.'),
('2 Timothy','Pastoral letter (farewell)','Paul by tradition','c. 64-100 CE','Timothy','Last testament of Paul','"I have fought the good fight".'),
('Titus','Pastoral letter','Paul by tradition','c. 60-100 CE','Titus in Crete','Church order','Appoint elders; sound teaching.'),
('Philemon','Personal letter','Paul','c. 55-62 CE','Philemon, a slave-owner, about Onesimus','Plea to receive a runaway slave as a brother','Shortest letter of Paul.'),
('Hebrews','Sermon in letter form','Anonymous (once attributed to Paul)','c. 60-90 CE','Jewish Christians tempted to fall back','Christ as the great high priest and final sacrifice, superior to the old covenant','Faith hall of fame (ch. 11).'),
('James','Wisdom letter','James, brother of Jesus, by tradition','c. 50-100 CE','"The twelve tribes in the dispersion": Jewish Christians','Practical wisdom: "faith without works is dead"','Taming the tongue; care for the poor.'),
('1 Peter','Letter','Peter by tradition','c. 64-90 CE','Christians in Asia Minor facing hostility','Encouragement for suffering exiles','Living stones; a royal priesthood.'),
('2 Peter','Letter (testament)','Peter by tradition; widely seen as later','c. 100-150 CE','General','Defends Christ\'s return against scoffers','False teachers; a day is like a thousand years.'),
('1 John','Sermon / treatise','John by tradition; Johannine community','c. 90-110 CE','A community split by false teaching','"God is love"; test the spirits','Love, light, truth.'),
('2 John','Letter','"The elder"','c. 90-110 CE','"The elect lady" (a church)','Short warning','Walk in love; reject deceivers.'),
('3 John','Letter','"The elder"','c. 90-110 CE','Gaius','Personal note about hospitality','Commends Gaius, criticises Diotrephes.'),
('Jude','Letter','Jude, brother of James, by tradition','c. 70-100 CE','General','Urgent warning against false teachers; quotes 1 Enoch','Contend for the faith.'),
('Revelation','Apocalypse (with letter and prophecy forms)','John of Patmos','c. 95 CE, under Domitian','Seven churches in Asia Minor living under Roman power, emperor worship and local persecution','Apocalyptic literature written in symbolic code (beasts, numbers, Babylon = Rome) to give hope that God, not Caesar, rules history; not a literal timetable for its first readers','Letters to seven churches, seals, trumpets, the beast (666), fall of Babylon, new Jerusalem.'),
]
# Deuterocanonical books (Catholic and Orthodox Old Testament; Protestants call them Apocrypha)
DEUT = [
('Tobit','Pious novella','Unknown','c. 225-175 BCE','Diaspora Jews','Edifying tale of faithfulness, almsgiving and providence','Tobit, his son Tobias and the angel Raphael.'),
('Judith','Heroic novella','Unknown','c. 150-100 BCE','Jews in the Maccabean era','Story of courage: God saves through a woman','Judith beheads the general Holofernes.'),
('1 Maccabees','History','Unknown Jewish author','c. 100 BCE','Hasmonean Judea','Sober history of the revolt; basis for Hanukkah','Antiochus IV, Mattathias, Judas Maccabeus.'),
('2 Maccabees','History with theology','Jason of Cyrene, abridged','c. 124 BCE','Diaspora Jews','Martyr stories; resurrection and prayer for the dead','Martyrdom of the seven brothers.'),
('Wisdom of Solomon','Wisdom / philosophical','Unknown, in Greek, Alexandria','c. 50 BCE','Hellenised Jews in Egypt','Wisdom personified; immortality of the righteous','Against idolatry; Wisdom in history.'),
('Sirach (Ecclesiasticus)','Wisdom sayings','Jesus ben Sira, translated by his grandson','c. 180 BCE','Jerusalem students','Wisdom tied to Torah','Praise of famous men.'),
('Baruch','Prophetic and wisdom poetry','Baruch, Jeremiah\'s scribe, by tradition','c. 2nd century BCE','Exiles','Confession and hope; includes the Letter of Jeremiah','Repentance, Wisdom as Torah.'),
]
DEUT_EXTRA = [('Additions to Esther','Greek additions with prayers that name God'),('Additions to Daniel','Prayer of Azariah and Song of the Three, Susanna, Bel and the Dragon')]
ORTH_EXTRA = ['1 Esdras','2 Esdras (some)','Prayer of Manasseh','Psalm 151','3 Maccabees','4 Maccabees (appendix)']
# Tanakh in Hebrew order: Torah, Nevi'im, Ketuvim = 24 books
TANAKH = [('Bereshit (Genesis)','Torah'),('Shemot (Exodus)','Torah'),('Vayikra (Leviticus)','Torah'),('Bamidbar (Numbers)','Torah'),('Devarim (Deuteronomy)','Torah'),
('Joshua','Nevi\'im: Former Prophets'),('Judges','Nevi\'im: Former Prophets'),('Samuel (1 and 2 as one book)','Nevi\'im: Former Prophets'),('Kings (1 and 2 as one book)','Nevi\'im: Former Prophets'),
('Isaiah','Nevi\'im: Latter Prophets'),('Jeremiah','Nevi\'im: Latter Prophets'),('Ezekiel','Nevi\'im: Latter Prophets'),('The Twelve (Hosea to Malachi as one book)','Nevi\'im: Latter Prophets'),
('Psalms (Tehillim)','Ketuvim: Poetic books'),('Proverbs (Mishlei)','Ketuvim: Poetic books'),('Job (Iyov)','Ketuvim: Poetic books'),
('Song of Songs','Ketuvim: Five Scrolls (Megillot)'),('Ruth','Ketuvim: Five Scrolls (Megillot)'),('Lamentations (Eikhah)','Ketuvim: Five Scrolls (Megillot)'),('Ecclesiastes (Kohelet)','Ketuvim: Five Scrolls (Megillot)'),('Esther','Ketuvim: Five Scrolls (Megillot)'),
('Daniel','Ketuvim: Other writings'),('Ezra-Nehemiah (one book)','Ketuvim: Other writings'),('Chronicles (1 and 2 as one book)','Ketuvim: Other writings')]

OT_SECTIONS = {**{b:'Pentateuch (Law)' for b in ['Genesis','Exodus','Leviticus','Numbers','Deuteronomy']},
 **{b:'Historical books' for b in ['Joshua','Judges','Ruth','1 Samuel','2 Samuel','1 Kings','2 Kings','1 Chronicles','2 Chronicles','Ezra','Nehemiah','Esther']},
 **{b:'Wisdom and poetry' for b in ['Job','Psalms','Proverbs','Ecclesiastes','Song of Songs']},
 **{b:'Major prophets' for b in ['Isaiah','Jeremiah','Lamentations','Ezekiel','Daniel']}}
NT_SECTIONS = {**{b:'Gospels' for b in ['Matthew','Mark','Luke','John']},'Acts':'History',
 **{b:'Pauline letters' for b in ['Romans','1 Corinthians','2 Corinthians','Galatians','Ephesians','Philippians','Colossians','1 Thessalonians','2 Thessalonians','1 Timothy','2 Timothy','Titus','Philemon']},
 **{b:'General letters' for b in ['Hebrews','James','1 Peter','2 Peter','1 John','2 John','3 John','Jude']},'Revelation':'Apocalypse'}
