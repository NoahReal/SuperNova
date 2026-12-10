# Ordered lists to learn by heart. Each list: id, name, rel, intro, items [(name, note)]
from bible import OT, NT, DEUT, TANAKH, OT_SECTIONS, NT_SECTIONS
Q = """1|Al-Fatiha|The Opening|7|M
2|Al-Baqarah|The Cow|286|D
3|Al Imran|The Family of Imran|200|D
4|An-Nisa|The Women|176|D
5|Al-Ma'idah|The Table Spread|120|D
6|Al-An'am|The Cattle|165|M
7|Al-A'raf|The Heights|206|M
8|Al-Anfal|The Spoils of War|75|D
9|At-Tawbah|The Repentance|129|D
10|Yunus|Jonah|109|M
11|Hud|Hud|123|M
12|Yusuf|Joseph|111|M
13|Ar-Ra'd|The Thunder|43|D
14|Ibrahim|Abraham|52|M
15|Al-Hijr|The Rocky Tract|99|M
16|An-Nahl|The Bee|128|M
17|Al-Isra|The Night Journey|111|M
18|Al-Kahf|The Cave|110|M
19|Maryam|Mary|98|M
20|Ta-Ha|Ta-Ha|135|M
21|Al-Anbiya|The Prophets|112|M
22|Al-Hajj|The Pilgrimage|78|D
23|Al-Mu'minun|The Believers|118|M
24|An-Nur|The Light|64|D
25|Al-Furqan|The Criterion|77|M
26|Ash-Shu'ara|The Poets|227|M
27|An-Naml|The Ant|93|M
28|Al-Qasas|The Stories|88|M
29|Al-Ankabut|The Spider|69|M
30|Ar-Rum|The Romans|60|M
31|Luqman|Luqman|34|M
32|As-Sajdah|The Prostration|30|M
33|Al-Ahzab|The Confederates|73|D
34|Saba|Sheba|54|M
35|Fatir|The Originator|45|M
36|Ya-Sin|Ya-Sin|83|M
37|As-Saffat|Those Ranged in Ranks|182|M
38|Sad|Sad|88|M
39|Az-Zumar|The Groups|75|M
40|Ghafir|The Forgiver|85|M
41|Fussilat|Explained in Detail|54|M
42|Ash-Shura|The Consultation|53|M
43|Az-Zukhruf|The Ornaments of Gold|89|M
44|Ad-Dukhan|The Smoke|59|M
45|Al-Jathiyah|The Kneeling|37|M
46|Al-Ahqaf|The Wind-Curved Sandhills|35|M
47|Muhammad|Muhammad|38|D
48|Al-Fath|The Victory|29|D
49|Al-Hujurat|The Rooms|18|D
50|Qaf|Qaf|45|M
51|Adh-Dhariyat|The Winnowing Winds|60|M
52|At-Tur|The Mount|49|M
53|An-Najm|The Star|62|M
54|Al-Qamar|The Moon|55|M
55|Ar-Rahman|The Most Merciful|78|D
56|Al-Waqi'ah|The Inevitable|96|M
57|Al-Hadid|The Iron|29|D
58|Al-Mujadilah|The Pleading Woman|22|D
59|Al-Hashr|The Exile|24|D
60|Al-Mumtahanah|The Woman to be Examined|13|D
61|As-Saff|The Ranks|14|D
62|Al-Jumu'ah|Friday|11|D
63|Al-Munafiqun|The Hypocrites|11|D
64|At-Taghabun|Mutual Loss and Gain|18|D
65|At-Talaq|Divorce|12|D
66|At-Tahrim|The Prohibition|12|D
67|Al-Mulk|The Sovereignty|30|M
68|Al-Qalam|The Pen|52|M
69|Al-Haqqah|The Reality|52|M
70|Al-Ma'arij|The Ascending Stairways|44|M
71|Nuh|Noah|28|M
72|Al-Jinn|The Jinn|28|M
73|Al-Muzzammil|The Enshrouded One|20|M
74|Al-Muddaththir|The Cloaked One|56|M
75|Al-Qiyamah|The Resurrection|40|M
76|Al-Insan|Man|31|D
77|Al-Mursalat|Those Sent Forth|50|M
78|An-Naba|The Tidings|40|M
79|An-Nazi'at|Those Who Drag Forth|46|M
80|Abasa|He Frowned|42|M
81|At-Takwir|The Overthrowing|29|M
82|Al-Infitar|The Cleaving|19|M
83|Al-Mutaffifin|The Defrauders|36|M
84|Al-Inshiqaq|The Splitting Open|25|M
85|Al-Buruj|The Constellations|22|M
86|At-Tariq|The Night-Comer|17|M
87|Al-A'la|The Most High|19|M
88|Al-Ghashiyah|The Overwhelming|26|M
89|Al-Fajr|The Dawn|30|M
90|Al-Balad|The City|20|M
91|Ash-Shams|The Sun|15|M
92|Al-Layl|The Night|21|M
93|Ad-Duha|The Morning Hours|11|M
94|Ash-Sharh|The Relief|8|M
95|At-Tin|The Fig|8|M
96|Al-Alaq|The Clot|19|M
97|Al-Qadr|The Power|5|M
98|Al-Bayyinah|The Clear Proof|8|D
99|Az-Zalzalah|The Earthquake|8|D
100|Al-Adiyat|The Chargers|11|M
101|Al-Qari'ah|The Calamity|11|M
102|At-Takathur|Rivalry in Increase|8|M
103|Al-Asr|Time|3|M
104|Al-Humazah|The Slanderer|9|M
105|Al-Fil|The Elephant|5|M
106|Quraysh|Quraysh|4|M
107|Al-Ma'un|Small Kindnesses|7|M
108|Al-Kawthar|Abundance|3|M
109|Al-Kafirun|The Disbelievers|6|M
110|An-Nasr|The Help|3|D
111|Al-Masad|The Palm Fibre|5|M
112|Al-Ikhlas|Sincerity|4|M
113|Al-Falaq|The Daybreak|5|M
114|An-Nas|Mankind|6|M"""
SURAH_NOTES = {1:'Recited in every unit of prayer; "the Mother of the Book"',2:'Longest surah; contains the Throne Verse (2:255) and laws for the Medina community',3:'Family of Mary\'s father; Battle of Uhud',4:'Law on women, inheritance and orphans',9:'Only surah without the opening Bismillah',12:'The whole story of Joseph told in one surah, "the most beautiful of stories"',17:'The Night Journey from Mecca to Jerusalem',18:'Sleepers of the Cave, Moses and Khidr, Dhul-Qarnayn; often read on Fridays',19:'Story of Mary and the birth of Jesus',36:'Called "the heart of the Quran"',55:'Refrain: "Which of the favours of your Lord will you deny?"',96:'Its first five verses were the first revelation (610, cave of Hira)',112:'Pure oneness of God; said to equal a third of the Quran',113:'With 114, a prayer for protection (the Mu\'awwidhatayn)'}
SURAHS = []
for line in Q.split('\n'):
    n, ar, en, v, p = line.split('|'); n = int(n)
    SURAHS.append((ar, f'Surah {n}: "{en}". {v} verses, {"Meccan" if p=="M" else "Medinan"}.' + (' ' + SURAH_NOTES[n] + '.' if n in SURAH_NOTES else '')))
assert len(SURAHS) == 114 and sum(int(l.split('|')[3]) for l in Q.split('\n')) == 6236, sum(int(l.split('|')[3]) for l in Q.split('\n'))

def bnote(b, sec):
    name, genre, author, date, aud, read, summ = b
    return f'{sec}. {genre}. {summ}'

L = []
def lst(id, name, rel, intro, items): L.append(dict(id=id, name=name, rel=rel, intro=intro, items=items))

lst('torah5','The Torah (Five Books of Moses)','Judaism','The first five books of the Hebrew Bible, the Pentateuch.',[(b[0], bnote(b,'Torah')) for b in OT[:5]])
lst('tanakh','The Tanakh: 24 books in Hebrew order','Judaism','TaNaKh = Torah (Law), Nevi\'im (Prophets), Ketuvim (Writings). The same content as the Protestant Old Testament, counted as 24 books and ordered differently: it ends with Chronicles, not Malachi.',[(n, s) for n, s in TANAKH])
lst('ot39','Old Testament: 39 books (Protestant order)','Christianity','Follows the Greek Septuagint\'s grouping: Law, History, Wisdom, Prophets.',[(b[0], bnote(b, OT_SECTIONS.get(b[0],'Minor prophets (the Twelve)'))) for b in OT])
lst('nt27','New Testament: 27 books','Christianity','Shared by Catholic, Orthodox and Protestant churches. Paul\'s letters are arranged roughly by length, longest first.',[(b[0], bnote(b, NT_SECTIONS[b[0]])) for b in NT])
lst('deut','Deuterocanonical books (Catholic Old Testament)','Christianity','Seven books in the Catholic (and Orthodox) Old Testament from the Greek Septuagint, plus additions to Esther and Daniel. Protestants call them the Apocrypha. The Catholic OT has 46 books; with the NT, 73.',[(b[0], f'{b[1]}. {b[6]}') for b in DEUT])
lst('quran','The Quran: 114 surahs in order','Islam','The order is not chronological: after the opening prayer, surahs run roughly from longest to shortest. "Meccan" surahs (610-622) stress God\'s oneness, judgement and prophets; "Medinan" (622-632) add law and community life. 6,236 verses in the standard (Hafs) count.', SURAHS)
lst('bom','Book of Mormon: 15 books','Latter-day Saints','Published by Joseph Smith in 1830; Latter-day Saints regard it as scripture alongside the Bible.',[(x,'') for x in ['1 Nephi','2 Nephi','Jacob','Enos','Jarom','Omni','Words of Mormon','Mosiah','Alma','Helaman','3 Nephi','4 Nephi','Mormon','Ether','Moroni']])
lst('vedas','The four Vedas','Hinduism','The oldest Hindu scriptures (shruti, "what is heard"). Each Veda has four layers: Samhitas (hymns), Brahmanas (ritual), Aranyakas (forest texts), Upanishads (philosophy).',[('Rigveda','1,028 hymns to the gods; the oldest, c. 1500-1200 BCE.'),('Samaveda','Melodies for singing Rigvedic verses in ritual.'),('Yajurveda','Formulas for sacrifices; Black and White recensions.'),('Atharvaveda','Spells, charms and hymns for daily life; latest of the four.')])
lst('upanishads','The principal Upanishads','Hinduism','The traditional list of major (mukhya) Upanishads commented on by Shankara and others; usually listed in this order.',[('Isha','Short; the world is pervaded by the Lord.'),('Kena','"By whom?": Brahman as the power behind the senses.'),('Katha','Nachiketa and Death (Yama) on the self.'),('Prashna','Six questions to a sage.'),('Mundaka','Higher and lower knowledge; source of "Satyameva jayate".'),('Mandukya','OM and the four states of consciousness; shortest.'),('Taittiriya','Five sheaths of the self.'),('Aitareya','Creation and the self as consciousness.'),('Chandogya','"Tat tvam asi" (You are that).'),('Brihadaranyaka','The largest and among the oldest; "neti neti".'),('Shvetashvatara','Theistic; devotion to Rudra-Shiva.'),('Kaushitaki',''),('Maitri','')])
lst('mahabharata','Mahabharata: the 18 books (parvas)','Hinduism','The great epic of the Bharata war, about 100,000 verses, attributed to Vyasa (composed c. 400 BCE-400 CE). The Bhagavad Gita sits in the Bhishma Parva.',[(x,'') for x in ['Adi Parva (Beginning)','Sabha Parva (Assembly Hall: the dice game)','Vana Parva (Forest exile)','Virata Parva (Year in disguise)','Udyoga Parva (Preparations)','Bhishma Parva (contains the Bhagavad Gita)','Drona Parva','Karna Parva','Shalya Parva','Sauptika Parva (Night massacre)','Stri Parva (Women\'s lament)','Shanti Parva (Peace: teachings)','Anushasana Parva (Instructions)','Ashvamedhika Parva (Horse sacrifice)','Ashramavasika Parva (Hermitage)','Mausala Parva (Clubs: end of the Yadavas)','Mahaprasthanika Parva (Great journey)','Svargarohana Parva (Ascent to heaven)']])
lst('ramayana','Ramayana: the 7 books (kandas)','Hinduism','Valmiki\'s epic of Rama, c. 5th century BCE-3rd century CE.',[('Bala Kanda','Childhood; Rama wins Sita by bending Shiva\'s bow.'),('Ayodhya Kanda','Exile of Rama, Sita and Lakshmana.'),('Aranya Kanda','Forest; Ravana abducts Sita.'),('Kishkindha Kanda','Alliance with Hanuman and the monkeys.'),('Sundara Kanda','Hanuman leaps to Lanka and finds Sita.'),('Yuddha Kanda','War; Ravana killed; return to Ayodhya.'),('Uttara Kanda','Later events; Sita\'s exile; often seen as later addition.')])
lst('puranas','The 18 Mahapuranas','Hinduism','Encyclopaedic texts of myth, cosmology and devotion (c. 300-1500 CE), traditionally grouped by deity.',[(x,'') for x in ['Brahma','Padma','Vishnu','Shiva (or Vayu)','Bhagavata','Narada','Markandeya','Agni','Bhavishya','Brahmavaivarta','Linga','Varaha','Skanda','Vamana','Kurma','Matsya','Garuda','Brahmanda']])
lst('pali','The Pali Canon (Tipitaka): structure','Buddhism','The "Three Baskets" of Theravada Buddhism, written down in Sri Lanka c. 1st century BCE.',[('Vinaya Pitaka','Basket of Discipline: monastic rules.'),('Sutta Pitaka: Digha Nikaya','Long discourses.'),('Sutta Pitaka: Majjhima Nikaya','Middle-length discourses.'),('Sutta Pitaka: Samyutta Nikaya','Connected discourses, by theme.'),('Sutta Pitaka: Anguttara Nikaya','Numerical discourses.'),('Sutta Pitaka: Khuddaka Nikaya','Minor collection: includes the Dhammapada and Jataka tales.'),('Abhidhamma Pitaka','Basket of higher teaching: systematic analysis of mind and matter (7 books).')])
lst('abhidhamma','The 7 books of the Abhidhamma','Buddhism','',[(x,'') for x in ['Dhammasangani','Vibhanga','Dhatukatha','Puggalapannatti','Kathavatthu','Yamaka','Patthana']])
lst('gurus','The ten Sikh Gurus, then the Granth','Sikhism','',[('Guru Nanak (1469-1539)','Founder.'),('Guru Angad (1504-1552)','Gurmukhi script.'),('Guru Amar Das (1479-1574)','Langar, manji system.'),('Guru Ram Das (1534-1581)','Founded Amritsar.'),('Guru Arjan (1563-1606)','Adi Granth, Harmandir Sahib; first martyr.'),('Guru Hargobind (1595-1644)','Miri and piri; Akal Takht.'),('Guru Har Rai (1630-1661)',''),('Guru Har Krishan (1656-1664)','Child Guru.'),('Guru Tegh Bahadur (1621-1675)','Martyred in Delhi.'),('Guru Gobind Singh (1666-1708)','Khalsa, 1699.'),('Guru Granth Sahib','Scripture as the eternal Guru from 1708.')])
lst('imams','The Twelve Imams (Twelver Shia)','Islam','',[('Ali ibn Abi Talib','Cousin and son-in-law of Muhammad; d. 661.'),('Hasan ibn Ali','d. 670.'),('Husayn ibn Ali','Martyred at Karbala, 680.'),('Ali Zayn al-Abidin','Survived Karbala.'),('Muhammad al-Baqir',''),('Ja\'far al-Sadiq','Scholar; Ja\'fari law; dispute over his successor created the Ismailis.'),('Musa al-Kazim',''),('Ali al-Ridha','Buried in Mashhad.'),('Muhammad al-Jawad',''),('Ali al-Hadi',''),('Hasan al-Askari',''),('Muhammad al-Mahdi','Hidden Imam, in occultation since 874; will return.')])
lst('rashidun','The Rashidun caliphs','Islam','The four "rightly guided" caliphs of Sunni Islam (632-661).',[('Abu Bakr (632-634)','Ridda wars; first compilation of the Quran.'),('Umar (634-644)','Conquest of Syria, Egypt, Persia; Hijri calendar.'),('Uthman (644-656)','Standard Quran text; assassinated.'),('Ali (656-661)','First Imam for Shia; civil war.')])
lst('councils','The seven ecumenical councils','Christianity','Accepted by both Catholic and Orthodox churches.',[('Nicaea I (325)','Against Arius; the Son is homoousios with the Father; date of Easter.'),('Constantinople I (381)','Divinity of the Holy Spirit; Nicene Creed completed.'),('Ephesus (431)','Mary is Theotokos; Nestorius condemned.'),('Chalcedon (451)','Christ: one person, two natures; Oriental Orthodox reject it.'),('Constantinople II (553)','Condemned the "Three Chapters".'),('Constantinople III (680-681)','Christ has two wills; against monothelitism.'),('Nicaea II (787)','Restored the veneration of icons.')])
lst('apostles','The Twelve Apostles','Christianity','In the order of Matthew 10.',[(x,'') for x in ['Simon Peter','Andrew','James son of Zebedee','John','Philip','Bartholomew','Thomas','Matthew','James son of Alphaeus','Thaddaeus (Jude)','Simon the Zealot','Judas Iscariot (replaced by Matthias)']])
lst('tirthankaras','The 24 Tirthankaras','Jainism','"Ford-makers" who crossed the river of rebirth and taught the way.',[(x,'') for x in ['Rishabhanatha (Adinatha)','Ajitanatha','Sambhavanatha','Abhinandananatha','Sumatinatha','Padmaprabha','Suparshvanatha','Chandraprabha','Pushpadanta (Suvidhinatha)','Shitalanatha','Shreyamsanatha','Vasupujya','Vimalanatha','Anantanatha','Dharmanatha','Shantinatha','Kunthunatha','Aranatha','Mallinatha','Munisuvrata','Naminatha','Neminatha','Parshvanatha','Mahavira']])
lst('mishnah','The six orders of the Mishnah','Judaism','The Mishnah (c. 200 CE) is arranged in six orders (Shas).',[('Zeraim','Seeds: agriculture and blessings.'),('Moed','Festivals and Sabbath.'),('Nashim','Women: marriage and divorce.'),('Nezikin','Damages: civil and criminal law; includes Pirkei Avot.'),('Kodashim','Holy things: sacrifices.'),('Tohorot','Purity.')])
lst('confucian','The Four Books and Five Classics','Confucianism','The core curriculum of imperial exams.',[('Analects','Sayings of Confucius (Four Books).'),('Mencius','(Four Books)'),('Great Learning','(Four Books)'),('Doctrine of the Mean','(Four Books)'),('Book of Songs (Shijing)','(Five Classics)'),('Book of Documents (Shujing)','(Five Classics)'),('Book of Rites (Liji)','(Five Classics)'),('Book of Changes (I Ching)','(Five Classics)'),('Spring and Autumn Annals','(Five Classics)')])
lst('commandments','The Ten Commandments (Protestant numbering)','Judaism / Christianity','Exodus 20 and Deuteronomy 5. Jewish and Catholic numberings differ slightly.',[(x,'') for x in ['No other gods before me','No graven images','Do not take the Lord\'s name in vain','Remember the Sabbath','Honour your father and mother','Do not murder','Do not commit adultery','Do not steal','Do not bear false witness','Do not covet']])
lst('eightfold','The Noble Eightfold Path','Buddhism','',[(x,'') for x in ['Right view','Right intention','Right speech','Right action','Right livelihood','Right effort','Right mindfulness','Right concentration']])
lst('pillars','The Five Pillars of Islam','Islam','',[('Shahada','Declaration of faith.'),('Salat','Prayer five times a day.'),('Zakat','Alms.'),('Sawm','Fasting in Ramadan.'),('Hajj','Pilgrimage to Mecca.')])
lst('avesta','The Avesta','Zoroastrianism','',[('Yasna','Liturgy; contains the Gathas of Zarathustra.'),('Visperad','Additions to the Yasna.'),('Vendidad','Laws against demons; purity.'),('Yashts','Hymns to divine beings.'),('Khordeh Avesta','Daily prayers.')])
lst('quranprophets','The 25 prophets named in the Quran','Islam','In the traditional order.',[(x,'') for x in ['Adam','Idris (Enoch)','Nuh (Noah)','Hud','Salih','Ibrahim (Abraham)','Lut (Lot)','Isma\'il (Ishmael)','Ishaq (Isaac)','Ya\'qub (Jacob)','Yusuf (Joseph)','Ayyub (Job)','Shu\'ayb','Musa (Moses)','Harun (Aaron)','Dhul-Kifl','Dawud (David)','Sulayman (Solomon)','Ilyas (Elijah)','Al-Yasa (Elisha)','Yunus (Jonah)','Zakariyya (Zechariah)','Yahya (John the Baptist)','Isa (Jesus)','Muhammad']])
