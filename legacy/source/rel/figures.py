# (name, religion, dates, era tag, role, why they matter)
F = []
def f(rel, era, rows):
    for r in rows.strip().split('\n'):
        n, d, role, why = [x.strip() for x in r.split('|')]
        F.append((n, rel, d, era, role, why))

f('Judaism','Biblical','''
Abraham|c. 2000-1700 BCE (tradition)|Patriarch|Called by God to Canaan; covenant ancestor of Jews, Christians and Muslims
Sarah|tradition|Matriarch|Wife of Abraham; mother of Isaac in old age
Isaac|tradition|Patriarch|Son of Abraham; nearly sacrificed (the Akedah)
Jacob (Israel)|tradition|Patriarch|Wrestled with God; his twelve sons became the tribes of Israel
Rachel|tradition|Matriarch|Jacob's beloved wife; mother of Joseph and Benjamin
Joseph|tradition|Patriarch|Sold into Egypt, became vizier; brings Israel to Egypt
Moses|c. 13th century BCE (tradition)|Prophet and lawgiver|Led the Exodus; received the Torah at Sinai
Aaron|tradition|First high priest|Moses' brother; ancestor of the priesthood (kohanim)
Miriam|tradition|Prophet|Moses' sister; led the song at the sea
Joshua|tradition|Leader|Led Israel into Canaan after Moses
Deborah|c. 12th century BCE|Judge and prophet|Led Israel to victory over Sisera
Samson|tradition|Judge|Nazirite strongman betrayed by Delilah
Samuel|c. 11th century BCE|Prophet and last judge|Anointed Saul and David
Saul|c. 1020 BCE|First king of Israel|Rejected by God; died at Mount Gilboa
David|c. 1000 BCE|King|Took Jerusalem; psalmist; ancestor of the Messiah
Solomon|c. 970-931 BCE|King|Built the First Temple; famed for wisdom
Elijah|9th century BCE|Prophet|Challenged the prophets of Baal; taken up in a whirlwind; awaited at Passover
Elisha|9th century BCE|Prophet|Elijah's successor; miracles
Isaiah|8th century BCE|Prophet|Visions of holiness and the coming king
Jeremiah|c. 650-570 BCE|Prophet|Warned of Babylon; promised a new covenant
Ezekiel|6th century BCE|Prophet|Priest in exile; dry bones vision
Daniel|6th century BCE setting|Prophet / sage|Lions' den; apocalyptic visions
Ezra|5th century BCE|Scribe and priest|Restored Torah as the community's law after exile
Nehemiah|5th century BCE|Governor|Rebuilt Jerusalem's walls
Esther|5th century BCE setting|Queen of Persia|Saved the Jews from Haman; Purim
Ruth|tradition|Moabite convert|Loyalty to Naomi; great-grandmother of David
Job|tradition|Righteous sufferer|Central figure of the book of Job
Jonah|8th century BCE|Prophet|Swallowed by a great fish; preached to Nineveh
''')
f('Judaism','Second Temple to modern','''
Judas Maccabeus|d. 160 BCE|Rebel leader|Led the revolt against Antiochus IV; Hanukkah
Hillel the Elder|c. 110 BCE-10 CE|Sage|"What is hateful to you, do not do to your neighbour"; lenient school
Shammai|c. 50 BCE-30 CE|Sage|Hillel's stricter rival
Philo of Alexandria|c. 20 BCE-50 CE|Philosopher|Merged Jewish scripture with Greek philosophy
Josephus|37-c. 100 CE|Historian|Jewish War and Antiquities; key source on 1st-century Judea
Yohanan ben Zakkai|1st century CE|Rabbi|Founded Yavneh after 70 CE; saved rabbinic Judaism
Rabbi Akiva|c. 50-135 CE|Sage|Great legal mind; supported Bar Kokhba; martyred by Rome
Simon bar Kokhba|d. 135 CE|Rebel leader|Led the last great revolt against Rome
Judah ha-Nasi|c. 135-217 CE|Patriarch|Edited the Mishnah
Rashi|1040-1105|Commentator|Standard commentary on the Bible and Talmud
Maimonides (Rambam)|1138-1204|Philosopher and jurist|Mishneh Torah, Guide for the Perplexed, 13 Principles
Judah Halevi|c. 1075-1141|Poet and philosopher|Kuzari; poems of longing for Zion
Nachmanides (Ramban)|1194-1270|Rabbi and kabbalist|Barcelona Disputation (1263)
Moses de Leon|c. 1240-1305|Kabbalist|Wrote or edited the Zohar
Isaac Luria (the Ari)|1534-1572|Kabbalist|Safed; tzimtzum, shattering of vessels, tikkun
Joseph Karo|1488-1575|Jurist|Shulchan Aruch, the standard code of Jewish law
Sabbatai Zevi|1626-1676|Messianic claimant|Mass movement; converted to Islam (1666)
Baruch Spinoza|1632-1677|Philosopher|Excommunicated; God or Nature; biblical criticism
Baal Shem Tov|c. 1698-1760|Founder of Hasidism|Joyful mystical devotion
Vilna Gaon|1720-1797|Talmudist|Leader of the Mitnagdim who opposed Hasidism
Moses Mendelssohn|1729-1786|Philosopher|Father of the Haskalah (Jewish Enlightenment)
Abraham Geiger|1810-1874|Rabbi|Founder of Reform Judaism
Samson Raphael Hirsch|1808-1888|Rabbi|Founder of modern (neo-)Orthodoxy: Torah with secular learning
Solomon Schechter|1847-1915|Scholar|Shaped Conservative Judaism; Cairo Geniza
Theodor Herzl|1860-1904|Journalist|Founder of political Zionism; The Jewish State (1896)
Mordecai Kaplan|1881-1983|Rabbi|Founder of Reconstructionist Judaism
Abraham Isaac Kook|1865-1935|Rabbi|First Ashkenazi chief rabbi of Mandate Palestine; religious Zionism
Martin Buber|1878-1965|Philosopher|I and Thou
Abraham Joshua Heschel|1907-1972|Theologian|The Sabbath; marched with Martin Luther King Jr.
Menachem Mendel Schneerson|1902-1994|The Lubavitcher Rebbe|Built the global Chabad movement
Elie Wiesel|1928-2016|Writer|Holocaust survivor; Night; Nobel Peace Prize
Emmanuel Levinas|1906-1995|Philosopher|Ethics of the face of the other
Jonathan Sacks|1948-2020|Chief Rabbi of the UK|Public moral voice
''')
f('Christianity','New Testament','''
Jesus of Nazareth|c. 4 BCE-c. 30/33 CE|Central figure|Christians believe him to be the Messiah and Son of God
Mary, mother of Jesus|1st century|Theotokos|Venerated as Mother of God; virgin birth
Joseph of Nazareth|1st century|Husband of Mary|Carpenter; patron saint of workers
John the Baptist|d. c. 30 CE|Prophet|Baptised Jesus; beheaded by Herod Antipas
Peter|d. c. 64-68 CE|Apostle|Leader of the Twelve; Catholics see him as the first Pope; martyred in Rome
Andrew|1st century|Apostle|Peter's brother; patron of Scotland and Russia
James son of Zebedee|d. 44 CE|Apostle|First apostle martyred; Santiago de Compostela
John the Apostle|1st century|Apostle|Beloved disciple by tradition
Thomas|1st century|Apostle|"Doubting Thomas"; tradition: mission to India
Matthew|1st century|Apostle|Tax collector; gospel attributed to him
Judas Iscariot|d. c. 30 CE|Apostle|Betrayed Jesus
Mary Magdalene|1st century|Disciple|First witness of the Resurrection; "apostle to the apostles"
Paul of Tarsus|c. 5-c. 64 CE|Apostle to the Gentiles|Missionary; 13 letters attributed to him
James the Just|d. 62 CE|Leader of the Jerusalem church|Brother of Jesus
Stephen|d. c. 34 CE|Deacon|First Christian martyr
Pontius Pilate|prefect 26-36 CE|Roman governor|Ordered the crucifixion
Herod the Great|73-4 BCE|King of Judea|Rebuilt the Temple; Massacre of the Innocents story
Caiaphas|high priest 18-36 CE|High priest|Presided over the hearing against Jesus
Luke|1st century|Evangelist|Physician; Gospel and Acts
Barnabas|1st century|Apostle|Paul's companion
Timothy|1st century|Bishop|Paul's disciple
''')
f('Christianity','Early Church and councils','''
Ignatius of Antioch|d. c. 110|Bishop and martyr|Letters on bishops and the Eucharist; "catholic church"
Polycarp|c. 69-155|Bishop of Smyrna|Martyr; link to the apostles
Justin Martyr|c. 100-165|Apologist|Defended Christianity to the emperor
Irenaeus|c. 130-202|Bishop of Lyon|Against Heresies; against gnostics; four-gospel canon
Tertullian|c. 155-220|Theologian|First to use "Trinity" in Latin
Origen|c. 185-253|Theologian|Allegorical exegesis; Hexapla
Perpetua and Felicity|d. 203|Martyrs|Prison diary of a young mother
Cyprian|d. 258|Bishop of Carthage|"No salvation outside the Church"
Anthony the Great|c. 251-356|Hermit|Father of monasticism
Constantine the Great|c. 272-337|Roman emperor|Edict of Milan (313); called Nicaea (325); founded Constantinople
Helena|c. 248-330|Empress|Constantine's mother; pilgrimage to the Holy Land
Licinius|c. 265-325|Roman emperor|Co-issued the Edict of Milan with Constantine
Diocletian|244-311|Roman emperor|Great Persecution (303-311)
Galerius|c. 258-311|Roman emperor|Edict of toleration (311) before dying
Eusebius of Caesarea|c. 260-339|Historian|Ecclesiastical History; Constantine's biographer
Arius|c. 256-336|Priest|Taught the Son was created; condemned at Nicaea
Athanasius|c. 296-373|Bishop of Alexandria|Defended Nicene faith; listed the 27-book NT (367)
Basil the Great|330-379|Cappadocian Father|Monastic rule; the Trinity
Gregory of Nazianzus|329-390|Cappadocian Father|"The Theologian"
Gregory of Nyssa|c. 335-395|Cappadocian Father|Mystical theology
Pachomius|c. 292-348|Monk|Founded communal monasticism
Ambrose|c. 340-397|Bishop of Milan|Baptised Augustine; faced down Theodosius
Theodosius I|347-395|Roman emperor|Made Nicene Christianity the state religion (380)
Jerome|c. 347-420|Scholar|Translated the Vulgate
John Chrysostom|c. 347-407|Archbishop of Constantinople|"Golden-mouthed" preacher; liturgy
Augustine of Hippo|354-430|Bishop and theologian|Confessions, City of God; grace, original sin; shaped the West
Pelagius|c. 354-418|Monk|Denied original sin; condemned
Nestorius|c. 386-450|Archbishop of Constantinople|Condemned at Ephesus (431); Church of the East associated with him
Cyril of Alexandria|c. 376-444|Patriarch|Opposed Nestorius; Theotokos
Leo the Great|c. 400-461|Pope|Tome of Leo at Chalcedon; met Attila
Patrick|5th century|Missionary|Apostle of Ireland
Benedict of Nursia|c. 480-547|Monk|Rule of St Benedict; Western monasticism
Justinian I|482-565|Byzantine emperor|Hagia Sophia; legal code
Gregory the Great|c. 540-604|Pope|Mission to England; Gregorian chant tradition
Augustine of Canterbury|d. 604|Missionary|First Archbishop of Canterbury (597)
''')
f('Christianity','Medieval','''
Bede|673-735|Monk and historian|Ecclesiastical History of the English People; AD dating
Boniface|c. 675-754|Missionary|Apostle of the Germans
Charlemagne|748-814|Emperor|Crowned by Pope Leo III in 800; Carolingian renewal
Cyril and Methodius|9th century|Missionaries|Apostles to the Slavs; Glagolitic script
Photius|c. 810-893|Patriarch|Opposed the filioque; Photian schism
Vladimir the Great|c. 958-1015|Grand Prince of Kyiv|Baptism of Rus' (988)
Michael Cerularius|c. 1000-1059|Patriarch|Excommunicated in 1054 (Great Schism)
Leo IX|1002-1054|Pope|His legates excommunicated Cerularius (1054)
Gregory VII|c. 1015-1085|Pope|Investiture Controversy; Canossa (1077)
Anselm of Canterbury|1033-1109|Archbishop|Ontological argument; Cur Deus Homo
Urban II|c. 1035-1099|Pope|Called the First Crusade at Clermont (1095)
Bernard of Clairvaux|1090-1153|Cistercian abbot|Preached the Second Crusade
Hildegard of Bingen|1098-1179|Abbess|Visionary, composer, scientist; Doctor of the Church
Peter Abelard|1079-1142|Philosopher|Sic et Non; Heloise
Thomas Becket|1119-1170|Archbishop|Murdered in Canterbury Cathedral
Innocent III|1161-1216|Pope|Height of papal power; Fourth Lateran Council (1215)
Francis of Assisi|1181-1226|Founder of the Franciscans|Poverty, nature, Canticle of the Sun
Clare of Assisi|1194-1253|Founder of the Poor Clares|Francis' follower
Dominic|1170-1221|Founder of the Dominicans|Order of Preachers
Thomas Aquinas|1225-1274|Dominican theologian|Summa Theologica; Five Ways
Bonaventure|1221-1274|Franciscan theologian|Mystical theology
Meister Eckhart|c. 1260-1328|Mystic|German mysticism
Dante Alighieri|1265-1321|Poet|Divine Comedy
William of Ockham|c. 1287-1347|Franciscan philosopher|Ockham's razor
Catherine of Siena|1347-1380|Mystic|Urged the Pope back from Avignon
Julian of Norwich|c. 1343-1416|Anchoress|"All shall be well"; first book in English by a woman
John Wycliffe|c. 1328-1384|Reformer|English Bible translation; "morning star of the Reformation"
Jan Hus|c. 1370-1415|Reformer|Burned at Constance; Hussites
Joan of Arc|c. 1412-1431|Saint|Visionary soldier; burned, later canonised
Thomas a Kempis|c. 1380-1471|Monk|The Imitation of Christ
Girolamo Savonarola|1452-1498|Friar|Bonfire of the vanities in Florence
Gregory Palamas|1296-1359|Orthodox theologian|Hesychasm; uncreated energies of God
Andrei Rublev|c. 1360-1430|Icon painter|The Trinity icon
''')
f('Christianity','Reformation and early modern','''
Erasmus|1466-1536|Humanist|Greek New Testament (1516); critic of Church abuses
Martin Luther|1483-1546|Reformer|95 Theses (1517); faith alone; German Bible
Leo X|1475-1521|Pope|Excommunicated Luther (1521)
Charles V|1500-1558|Holy Roman Emperor|Diet of Worms (1521)
Philip Melanchthon|1497-1560|Reformer|Augsburg Confession (1530)
Huldrych Zwingli|1484-1531|Reformer|Zurich; symbolic Lord's Supper
John Calvin|1509-1564|Reformer|Geneva; Institutes; predestination
John Knox|c. 1514-1572|Reformer|Founded Scottish Presbyterianism
Conrad Grebel|c. 1498-1526|Anabaptist|First adult rebaptism (1525)
Menno Simons|1496-1561|Anabaptist leader|Mennonites
Jakob Ammann|1644-c. 1730|Anabaptist leader|Amish split (1693)
William Tyndale|c. 1494-1536|Translator|English New Testament; executed
Henry VIII|1491-1547|King of England|Act of Supremacy (1534)
Thomas Cranmer|1489-1556|Archbishop of Canterbury|Book of Common Prayer; burned under Mary
Thomas More|1478-1535|Statesman|Executed for refusing the supremacy; Utopia
Elizabeth I|1533-1603|Queen of England|Elizabethan Religious Settlement
Ignatius of Loyola|1491-1556|Founder of the Jesuits|Spiritual Exercises
Francis Xavier|1506-1552|Jesuit missionary|India and Japan
Teresa of Avila|1515-1582|Carmelite reformer|Interior Castle
John of the Cross|1542-1591|Mystic|Dark Night of the Soul
Paul III|1468-1549|Pope|Called the Council of Trent
Matteo Ricci|1552-1610|Jesuit|Mission to Ming China
Blaise Pascal|1623-1662|Philosopher|Pensées; Pascal's wager
George Fox|1624-1691|Founder of the Quakers|Inner light
John Bunyan|1628-1688|Puritan writer|The Pilgrim's Progress
John Milton|1608-1674|Poet|Paradise Lost
John Smyth|c. 1570-1612|Pastor|First Baptist church (1609)
Roger Williams|1603-1683|Founder of Rhode Island|Religious liberty; first Baptist church in America
Jonathan Edwards|1703-1758|Theologian|First Great Awakening
John Wesley|1703-1791|Founder of Methodism|Heart "strangely warmed" (1738)
Charles Wesley|1707-1788|Hymn writer|Methodist hymns
George Whitefield|1714-1770|Evangelist|Great Awakening preacher
Nikolaus von Zinzendorf|1700-1760|Moravian leader|Pietism and missions
''')
f('Christianity','Modern','''
William Wilberforce|1759-1833|Evangelical politician|Abolition of the slave trade
Friedrich Schleiermacher|1768-1834|Theologian|Father of liberal theology
Søren Kierkegaard|1813-1855|Philosopher|Leap of faith; Christian existentialism
Joseph Smith|1805-1844|Founder of the Latter-day Saints|Book of Mormon (1830)
Brigham Young|1801-1877|LDS leader|Led the trek to Utah
Ellen G. White|1827-1915|Co-founder of Seventh-day Adventists|Prophetic writings
Charles Taze Russell|1852-1916|Founder of the Bible Student movement|Origin of Jehovah's Witnesses
John Henry Newman|1801-1890|Cardinal|Oxford Movement; converted to Catholicism
Pius IX|1792-1878|Pope|Papal infallibility (Vatican I, 1870); longest reign
Leo XIII|1810-1903|Pope|Rerum Novarum (1891): Catholic social teaching
Charles Spurgeon|1834-1892|Baptist preacher|"Prince of Preachers"
William J. Seymour|1870-1922|Pentecostal preacher|Azusa Street Revival (1906)
Karl Barth|1886-1968|Theologian|Neo-orthodoxy; Barmen Declaration (1934)
Dietrich Bonhoeffer|1906-1945|Theologian|Confessing Church; executed by the Nazis
Paul Tillich|1886-1965|Theologian|Ultimate concern
Reinhold Niebuhr|1892-1971|Theologian|Christian realism; Serenity Prayer
C. S. Lewis|1898-1963|Writer|Mere Christianity; Narnia
G. K. Chesterton|1874-1936|Writer|Orthodoxy
Thomas Merton|1915-1968|Trappist monk|The Seven Storey Mountain
John XXIII|1881-1963|Pope|Called Vatican II
Paul VI|1897-1978|Pope|Concluded Vatican II; Humanae Vitae
John Paul II|1920-2005|Pope|Polish Pope (1978-2005); role in ending communism
Benedict XVI|1927-2022|Pope|Resigned in 2013
Francis|1936-2025|Pope (2013-2025)|First Latin American and Jesuit Pope
Leo XIV|born 1955|Pope (elected 2025)|Robert Prevost; first Pope from the United States
Martin Luther King Jr.|1929-1968|Baptist minister|Civil rights leader
Desmond Tutu|1931-2021|Anglican archbishop|Anti-apartheid; Truth and Reconciliation
Mother Teresa|1910-1997|Missionary nun|Missionaries of Charity in Kolkata
Billy Graham|1918-2018|Evangelist|Global crusades
Oscar Romero|1917-1980|Archbishop of San Salvador|Murdered at Mass; saint
Gustavo Gutierrez|1928-2024|Theologian|Liberation theology
Athenagoras I|1886-1972|Ecumenical Patriarch|Lifted the 1054 excommunications with Paul VI (1965)
Bartholomew I|born 1940|Ecumenical Patriarch (since 1991)|"Green Patriarch"
Kirill|born 1946|Patriarch of Moscow (since 2009)|Leader of the Russian Orthodox Church
Sarah Mullally|born 1962|Archbishop of Canterbury (installed 2026)|First woman to lead the Church of England
''')
f('Islam','Prophetic era','''
Muhammad|c. 570-632|Prophet|Final prophet in Islam; received the Quran
Khadija|c. 555-619|First wife of Muhammad|First believer; merchant
Abu Bakr|c. 573-634|First caliph|Muhammad's companion and father-in-law
Umar ibn al-Khattab|c. 584-644|Second caliph|Expansion; Islamic calendar
Uthman ibn Affan|c. 576-656|Third caliph|Standardised the Quran
Ali ibn Abi Talib|c. 600-661|Fourth caliph and first Imam|Cousin and son-in-law of Muhammad
Fatima|c. 605-632|Daughter of Muhammad|Wife of Ali; mother of Hasan and Husayn
Aisha|c. 613-678|Wife of Muhammad|Major hadith narrator; Battle of the Camel
Hasan ibn Ali|625-670|Second Imam|Ceded the caliphate to Muawiya
Husayn ibn Ali|626-680|Third Imam|Killed at Karbala; mourned on Ashura
Bilal ibn Rabah|c. 580-640|Companion|Former slave; first muezzin
Abu Talib|d. 619|Uncle of Muhammad|Protected him in Mecca
Abu Sufyan|c. 560-650|Meccan leader|Opposed then joined Muhammad
Hamza|d. 625|Uncle of Muhammad|Killed at Uhud
Salman the Persian|d. 656|Companion|Suggested the trench (627)
Zayd ibn Thabit|d. c. 660|Scribe|Compiled the Quran
Muawiya I|c. 602-680|Founder of the Umayyad caliphate|Rival of Ali
Yazid I|647-683|Umayyad caliph|Reign of Karbala
''')
f('Islam','Classical and later','''
Abu Hanifa|699-767|Jurist|Founder of the Hanafi school
Malik ibn Anas|711-795|Jurist|Maliki school; al-Muwatta
Al-Shafi'i|767-820|Jurist|Shafi'i school; usul al-fiqh
Ahmad ibn Hanbal|780-855|Jurist|Hanbali school; resisted the Mihna
Ja'far al-Sadiq|702-765|Sixth Imam|Ja'fari jurisprudence
Rabia al-Adawiyya|c. 714-801|Sufi mystic|Pure love of God
Harun al-Rashid|c. 763-809|Abbasid caliph|Golden age; Baghdad
Al-Ma'mun|786-833|Abbasid caliph|House of Wisdom; the Mihna
Al-Bukhari|810-870|Hadith scholar|Sahih al-Bukhari
Al-Tabari|839-923|Historian and exegete|Tafsir and History of Prophets and Kings
Al-Kindi|c. 801-873|Philosopher|"Philosopher of the Arabs"
Al-Farabi|c. 870-950|Philosopher|"Second Teacher" after Aristotle
Al-Ash'ari|874-936|Theologian|Ash'ari school of Sunni theology
Al-Hallaj|858-922|Sufi|"I am the Truth"; executed
Avicenna (Ibn Sina)|980-1037|Philosopher and physician|Canon of Medicine
Al-Ghazali|1058-1111|Theologian|Incoherence of the Philosophers; Revival of the Religious Sciences
Averroes (Ibn Rushd)|1126-1198|Philosopher|Commentaries on Aristotle
Saladin|1137-1193|Sultan|Retook Jerusalem (1187)
Ibn Arabi|1165-1240|Sufi philosopher|Unity of being (wahdat al-wujud)
Rumi|1207-1273|Sufi poet|Masnavi; Mevlevi whirling dervishes
Ibn Taymiyya|1263-1328|Hanbali scholar|Influenced later Salafism
Ibn Battuta|1304-c. 1369|Traveller|Travelled the Muslim world
Ibn Khaldun|1332-1406|Historian|Muqaddimah; asabiyya
Mehmed II|1432-1481|Ottoman sultan|Conquered Constantinople (1453)
Suleiman the Magnificent|1494-1566|Ottoman sultan|Height of Ottoman power
Ismail I|1487-1524|Safavid shah|Made Iran Twelver Shia (1501)
Akbar|1542-1605|Mughal emperor|Religious tolerance; Din-i Ilahi
Aurangzeb|1618-1707|Mughal emperor|Strict rule; executed Guru Tegh Bahadur
Ahmad Sirhindi|1564-1624|Sufi reformer|"Renewer of the second millennium"
Muhammad ibn Abd al-Wahhab|1703-1792|Reformer|Wahhabism; alliance with the Saud family (1744)
Shah Waliullah|1703-1762|Scholar|Reform in India
''')
f('Islam','Modern','''
Jamal al-Din al-Afghani|1838-1897|Reformer|Pan-Islamism
Muhammad Abduh|1849-1905|Reformer|Islamic modernism; Grand Mufti of Egypt
Mirza Ghulam Ahmad|1835-1908|Founder of Ahmadiyya|Claimed to be the Promised Messiah
Muhammad Iqbal|1877-1938|Poet-philosopher|Reconstruction of Religious Thought in Islam
Hassan al-Banna|1906-1949|Founder of the Muslim Brotherhood (1928)|Islamist movement
Sayyid Qutb|1906-1966|Ideologue|Milestones; executed in Egypt
Abul A'la Maududi|1903-1979|Founder of Jamaat-e-Islami|Islamic state theory
Ruhollah Khomeini|1902-1989|Leader of the Iranian Revolution|Velayat-e faqih; Supreme Leader 1979-1989
Ali Khamenei|1939-2026|Supreme Leader of Iran (1989-2026)|Killed in US-Israeli strikes, February 2026
Mojtaba Khamenei|born 1969|Supreme Leader of Iran (since March 2026)|Son of Ali Khamenei
Ali al-Sistani|born 1930|Grand Ayatollah|Leading Shia authority in Najaf
Aga Khan IV|1936-2025|Imam of the Nizari Ismailis|Development network; succeeded by Aga Khan V
Malcolm X|1925-1965|Activist|Nation of Islam, then Sunni Islam after Hajj
Elijah Muhammad|1897-1975|Leader of the Nation of Islam|
Muhammad Ali|1942-2016|Boxer|Converted to Islam; conscientious objector
Seyyed Hossein Nasr|born 1933|Philosopher|Islamic tradition and science
Fazlur Rahman|1919-1988|Scholar|Modern Quranic interpretation
Malala Yousafzai|born 1997|Activist|Girls' education; Nobel Peace Prize
''')
f('Hinduism','Mythic and ancient','''
Rama|epic|Avatar of Vishnu|Hero of the Ramayana; ideal king
Sita|epic|Wife of Rama|Model of devotion
Krishna|epic|Avatar of Vishnu|Teacher in the Bhagavad Gita
Arjuna|epic|Pandava warrior|Receives the Gita
Hanuman|epic|Monkey devotee|Devotion and strength
Ravana|epic|Demon king of Lanka|Abducted Sita
Vyasa|tradition|Sage|Compiler of the Vedas; author of the Mahabharata
Valmiki|tradition|Sage-poet|Author of the Ramayana; "first poet"
Yajnavalkya|c. 8th century BCE|Sage|Teacher in the Brihadaranyaka Upanishad
Manu|tradition|Lawgiver|Progenitor of humanity; Manusmriti
Patanjali|c. 2nd century BCE-4th CE|Sage|Yoga Sutras
Panini|c. 4th century BCE|Grammarian|Sanskrit grammar
Kalidasa|c. 5th century CE|Poet|Shakuntala
Vishnu|deity|Preserver|Ten avatars, including Rama and Krishna
Shiva|deity|Destroyer and renewer|Lord of yogis; Nataraja
Brahma|deity|Creator|Member of the Trimurti
Devi / Durga|deity|The Goddess|Slays the buffalo demon
Ganesha|deity|Remover of obstacles|Elephant-headed son of Shiva and Parvati
Lakshmi|deity|Goddess of wealth|Consort of Vishnu
''')
f('Hinduism','Classical to modern','''
Adi Shankara|c. 700-750|Philosopher|Advaita Vedanta; founded four monasteries (mathas)
Ramanuja|c. 1017-1137|Philosopher|Vishishtadvaita; devotion to Vishnu
Madhva|1238-1317|Philosopher|Dvaita (dualism)
Basava|12th century|Reformer|Lingayat movement
Andal|8th century|Alvar poet-saint|Tamil devotion to Vishnu
Jnaneshwar|1275-1296|Poet-saint|Marathi Gita commentary
Kabir|c. 1440-1518|Poet-saint|Beyond Hindu and Muslim labels
Mirabai|c. 1498-1547|Poet-saint|Devotion to Krishna
Tulsidas|1532-1623|Poet|Ramcharitmanas
Chaitanya Mahaprabhu|1486-1534|Saint|Ecstatic Krishna devotion; Gaudiya Vaishnavism
Surdas|c. 1478-1583|Poet|Krishna poems
Ram Mohan Roy|1772-1833|Reformer|Brahmo Samaj (1828); against sati
Dayananda Saraswati|1824-1883|Reformer|Arya Samaj (1875); "back to the Vedas"
Ramakrishna|1836-1886|Mystic|All religions lead to God
Swami Vivekananda|1863-1902|Monk|1893 Parliament of the World's Religions; Ramakrishna Mission
Sri Aurobindo|1872-1950|Philosopher|Integral yoga
Ramana Maharshi|1879-1950|Sage|Self-enquiry ("Who am I?")
Mahatma Gandhi|1869-1948|Leader|Satyagraha; inspired by the Gita
A. C. Bhaktivedanta Swami Prabhupada|1896-1977|Founder of ISKCON (1966)|Hare Krishna movement
Paramahansa Yogananda|1893-1952|Yogi|Autobiography of a Yogi
B. R. Ambedkar|1891-1956|Reformer|Critic of caste; led Dalit conversion to Buddhism
V. D. Savarkar|1883-1966|Ideologue|Coined Hindutva
''')
f('Buddhism','Founding and India','''
Siddhartha Gautama (the Buddha)|c. 563-483 or c. 480-400 BCE|Founder|Awakened at Bodh Gaya
Maya|6th century BCE|Mother of the Buddha|Died soon after his birth
Yasodhara|6th century BCE|Wife of the Buddha|Later became a nun
Rahula|6th century BCE|Son of the Buddha|Became a monk
Ananda|5th century BCE|Disciple|Buddha's attendant; recited the suttas at the First Council
Sariputta|5th century BCE|Disciple|Foremost in wisdom
Moggallana|5th century BCE|Disciple|Foremost in psychic power
Mahakassapa|5th century BCE|Disciple|Led the First Council
Mahapajapati Gotami|5th century BCE|First nun|Founded the order of nuns
Ashoka|c. 304-232 BCE|Mauryan emperor|Converted after Kalinga; spread Buddhism
Mahinda|3rd century BCE|Monk|Ashoka's son; took Buddhism to Sri Lanka
Milinda (Menander I)|2nd century BCE|Indo-Greek king|Questions of King Milinda
Nagarjuna|c. 150-250 CE|Philosopher|Madhyamaka; emptiness
Asanga and Vasubandhu|4th century CE|Philosophers|Yogacara ("mind only")
Buddhaghosa|5th century CE|Commentator|Visuddhimagga (Path of Purification)
Shantideva|8th century|Philosopher|Bodhicharyavatara
Kanishka|2nd century CE|Kushan emperor|Patron of Mahayana; Fourth Council
''')
f('Buddhism','East Asia, Tibet and modern','''
Bodhidharma|5th-6th century|Monk|Brought Chan (Zen) to China
Huineng|638-713|Sixth Patriarch of Chan|Platform Sutra; sudden enlightenment
Xuanzang|602-664|Monk-traveller|Journey to India; inspired Journey to the West
Kumarajiva|344-413|Translator|Translated sutras into Chinese
Zhiyi|538-597|Founder of Tiantai|Lotus Sutra classification
Kukai|774-835|Founder of Shingon|Esoteric Buddhism in Japan
Saicho|767-822|Founder of Tendai|Mount Hiei
Honen|1133-1212|Founder of Jodo-shu|Pure Land: chanting Amida's name
Shinran|1173-1263|Founder of Jodo Shinshu|Faith alone in Amida
Dogen|1200-1253|Founder of Soto Zen|Just sitting (shikantaza)
Eisai|1141-1215|Founder of Rinzai Zen in Japan|Brought tea seeds from China
Nichiren|1222-1282|Founder of Nichiren Buddhism|Chanting the Lotus Sutra
Padmasambhava|8th century|Tantric master|Guru Rinpoche; brought Buddhism to Tibet
Atisha|982-1054|Teacher|Revived Buddhism in Tibet
Milarepa|c. 1052-1135|Yogi-poet|Kagyu school
Tsongkhapa|1357-1419|Founder of the Gelug school|Ganden monastery
Tenzin Gyatso, 14th Dalai Lama|born 1935|Spiritual leader of Tibetan Buddhism|Exile since 1959; Nobel Peace Prize 1989
Thich Nhat Hanh|1926-2022|Zen monk|Engaged Buddhism; mindfulness
D. T. Suzuki|1870-1966|Writer|Brought Zen to the West
Anagarika Dharmapala|1864-1933|Reformer|Buddhist revival in Sri Lanka
Ajahn Chah|1918-1992|Thai forest monk|Theravada forest tradition
Daisaku Ikeda|1928-2023|Leader of Soka Gakkai|Lay Nichiren movement
''')
f('Sikhism','All eras','''
Guru Nanak|1469-1539|First Guru|Founder of Sikhism
Bhai Mardana|1459-1534|Companion|Muslim musician who travelled with Nanak
Guru Angad|1504-1552|Second Guru|Gurmukhi script
Guru Amar Das|1479-1574|Third Guru|Langar for all
Guru Ram Das|1534-1581|Fourth Guru|Founded Amritsar
Guru Arjan|1563-1606|Fifth Guru|Compiled the Adi Granth; first Sikh martyr
Guru Hargobind|1595-1644|Sixth Guru|Miri-piri; Akal Takht
Guru Tegh Bahadur|1621-1675|Ninth Guru|Executed in Delhi
Guru Gobind Singh|1666-1708|Tenth Guru|Founded the Khalsa (1699)
Mata Sahib Kaur|1681-1747|Mother of the Khalsa|Added sugar to the amrit
Banda Singh Bahadur|1670-1716|Commander|Fought the Mughals
Ranjit Singh|1780-1839|Maharaja|Sikh Empire
Bhai Gurdas|1551-1636|Scribe and poet|Wrote the Adi Granth's first copy
''')
f('Jainism','All eras','''
Rishabhanatha|tradition|First Tirthankara|Taught civilisation and the path
Parshvanatha|c. 9th-8th century BCE|23rd Tirthankara|Probably historical
Mahavira|c. 599-527 BCE (trad.)|24th Tirthankara|Reformed and taught Jainism
Gautama Indrabhuti|6th century BCE|Chief disciple|Leader of Mahavira's community
Bhadrabahu|c. 4th century BCE|Monk|Linked to the Digambara tradition; Chandragupta Maurya
Chandragupta Maurya|c. 340-297 BCE|Emperor|Became a Jain monk (tradition)
Umaswati|c. 2nd-5th century CE|Scholar|Tattvartha Sutra
Kundakunda|c. 2nd-3rd century|Digambara philosopher|Samayasara
Hemachandra|1088-1173|Scholar|Advised King Kumarapala
Virchand Gandhi|1864-1901|Scholar|Represented Jainism at the 1893 Parliament
''')
f('Other traditions','All eras','''
Zarathustra|c. 1500-1000 BCE (disputed)|Prophet|Founder of Zoroastrianism; Gathas
Cyrus the Great|c. 600-530 BCE|Persian king|Freed the Jewish exiles (538 BCE)
Darius I|c. 550-486 BCE|Persian king|Behistun inscription names Ahura Mazda
Mani|216-274|Prophet|Founder of Manichaeism
The Báb|1819-1850|Herald|Founder of the Bábí faith; executed in Tabriz
Bahá'u'lláh|1817-1892|Founder of the Bahá'í Faith|Kitab-i-Aqdas
Abdu'l-Bahá|1844-1921|Bahá'í leader|Spread the faith to the West
Confucius|551-479 BCE|Teacher|Founder of Confucianism
Mencius|c. 372-289 BCE|Philosopher|Human nature is good
Xunzi|c. 310-235 BCE|Philosopher|Human nature must be shaped
Zhu Xi|1130-1200|Neo-Confucian|Four Books canon
Wang Yangming|1472-1529|Neo-Confucian|Unity of knowledge and action
Laozi|traditionally 6th century BCE|Sage|Daodejing
Zhuangzi|c. 369-286 BCE|Philosopher|Butterfly dream
Zhang Daoling|34-156 CE|Founder of Celestial Masters Daoism|First Daoist church (142)
Amaterasu|myth|Sun goddess|Ancestor of the Japanese emperors
Izanagi and Izanami|myth|Creator kami|Created the Japanese islands
Motoori Norinaga|1730-1801|Scholar|Revived Shinto studies (Kokugaku)
Emperor Meiji|1852-1912|Emperor of Japan|State Shinto
''')
