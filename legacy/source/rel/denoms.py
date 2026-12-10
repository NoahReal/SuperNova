# Denomination trees: (id, name, parent id, year of split/origin, how and why it split, what makes it distinct, size today)
D = {}
def tree(rel, rows):
    D[rel] = []
    for r in rows.strip().split('\n'):
        p = [x.strip() for x in r.split('|')]
        D[rel].append(dict(id=p[0], name=p[1], parent=p[2] or None, year=p[3], why=p[4], distinct=p[5], size=p[6] if len(p) > 6 else ''))

tree('Christianity', '''
early|Early Church||c. 30|Followers of Jesus in Jerusalem, spread by the apostles|One undivided church in the creeds of the first councils|
east|Church of the East|early|431|Rejected the Council of Ephesus (Mary as Theotokos); based in Persia, outside Roman control|Stresses Christ's two natures distinctly; missions reached China (Xi'an Stele, 781)|About 0.5 million (Assyrian Church of the East)
oriental|Oriental Orthodox|early|451|Rejected the Council of Chalcedon's "two natures" formula; also politics against Constantinople|Miaphysite: one united divine-human nature; Coptic, Ethiopian, Armenian, Syriac, Eritrean, Malankara churches|About 60 million
chalcedon|Chalcedonian Church (Imperial church)|early|451|Accepted Chalcedon|Christ is one person in two natures|
catholic|Roman Catholic Church|chalcedon|1054|Great Schism: papal supremacy, the filioque ("and the Son") added to the Creed, unleavened bread, culture and language|Pope as successor of Peter with universal jurisdiction; seven sacraments; Magisterium; papal infallibility (1870)|About 1.4 billion
orthodox|Eastern Orthodox Church|chalcedon|1054|Great Schism; rejects papal supremacy and the filioque|Communion of self-governing (autocephalous) churches; Ecumenical Patriarch first among equals; icons, Divine Liturgy, theosis|About 220-260 million
easterncath|Eastern Catholic Churches|catholic|1596 onward (Union of Brest)|Eastern groups that entered communion with Rome|Eastern rites and married priests, but accept the Pope|About 18 million
oldcath|Old Catholic Church|catholic|1870s|Rejected papal infallibility (Vatican I)|Catholic worship without papal supremacy; Union of Utrecht|Small
protestant|Protestantism|catholic|1517|Luther's 95 Theses; protest against indulgences and papal authority|Sola scriptura, sola fide, sola gratia, priesthood of all believers|About 900 million (including Pentecostals)
lutheran|Lutheranism|protestant|1517-1530|Followers of Luther; Augsburg Confession (1530)|Justification by faith; real presence of Christ in the Eucharist; keeps much liturgy|About 75 million
reformed|Reformed / Calvinist|protestant|1520s-1540s|Zwingli in Zurich, Calvin in Geneva; split with Lutherans over the Eucharist (Marburg, 1529)|God's sovereignty, predestination (TULIP), simple worship, covenant theology|
presbyterian|Presbyterian|reformed|1560|John Knox in Scotland|Government by elders (presbyters)|About 40-75 million
congregational|Congregationalist|reformed|late 16th century|English Puritans wanting independent congregations|Each congregation self-governing; Pilgrims and New England|
anabaptist|Anabaptists|protestant|1525|Zurich radicals rejected infant baptism and state churches|Believer's baptism, pacifism, separation from the state|
mennonite|Mennonites|anabaptist|1530s|Followers of Menno Simons|Peace church; simple living|About 2 million
amish|Amish|mennonite|1693|Jakob Ammann wanted stricter shunning|Plain dress, limits on technology|About 400,000
hutterite|Hutterites|anabaptist|1528|Community of goods|Live in shared colonies|
anglican|Anglicanism|protestant|1534|Henry VIII's Act of Supremacy, after the Pope refused his annulment|"Via media" between Catholic and Protestant; bishops; Book of Common Prayer|About 85 million
episcopal|Episcopal Church (USA)|anglican|1789|American independence|Anglican church in the US|
methodist|Methodism|anglican|1739-1784|Wesley's revival; American Methodists organised separately in 1784|Holiness, personal conversion, Arminian theology (free will), lay preachers|About 80 million
baptist|Baptists|protestant|1609|John Smyth in Amsterdam, from English Separatists|Believer's baptism by immersion; congregational autonomy; religious liberty|About 100 million
quaker|Quakers (Society of Friends)|protestant|1650s|George Fox; rejected clergy and sacraments|Silent worship, inner light, pacifism, equality|About 400,000
pietism|Moravians and Pietists|lutheran|1720s|Heartfelt faith against dry orthodoxy|Missions; influenced Wesley|
holiness|Holiness movement|methodist|1860s|Methodists seeking "entire sanctification"|Second blessing|
pentecostal|Pentecostalism|holiness|1901-1906|Topeka (1901) and Azusa Street revival, Los Angeles (1906)|Baptism in the Holy Spirit, speaking in tongues, healing|About 280 million (plus charismatics, over 600 million)
adventist|Seventh-day Adventists|baptist|1863|Millerite movement after the "Great Disappointment" (1844)|Saturday Sabbath, imminent Second Coming, health message|About 22 million
restoration|Restorationism|protestant|early 1800s|Second Great Awakening; aim to restore the "primitive" church|Rejects creeds; various groups|
cofc|Churches of Christ / Disciples of Christ|restoration|1830s-1906|Stone-Campbell movement|Bible-only, weekly communion|
lds|Latter-day Saints (Mormons)|restoration|1830|Joseph Smith's revelations and the Book of Mormon|Modern prophets, temples, additional scripture; not Nicene|About 17 million
jw|Jehovah's Witnesses|restoration|1870s (name 1931)|Charles Taze Russell's Bible Students|Non-Trinitarian; God's name Jehovah; no blood transfusions; door-to-door|About 9 million active
evangelical|Evangelicalism (cross-denominational)|protestant|1730s onward|Great Awakenings|Conversion, Bible, cross, activism (Bebbington)|
''')
tree('Islam', '''
ummah|Early Muslim community||622|Muhammad's community in Medina|One community under the Prophet|
sunni|Sunni Islam|ummah|632-661|Accepted the elected caliphs Abu Bakr, Umar, Uthman and Ali|Follow the Sunnah of the Prophet and consensus of the community; no imamate|About 85-90% of Muslims
shia|Shia Islam|ummah|632-680|Believed Ali and his descendants should lead; sealed by Karbala (680)|Imamate; Ali as rightful successor; martyrdom and mourning|About 10-15% of Muslims
khawarij|Kharijites|ummah|658|Left Ali after he accepted arbitration at Siffin (657)|Any pious Muslim may lead; strict on sin|Extinct as such
ibadi|Ibadi Islam|khawarij|late 7th century|Moderate branch of the Kharijites|Majority in Oman|About 3 million
hanafi|Hanafi school|sunni|8th century|Abu Hanifa in Kufa|Most widespread; uses reason and opinion|Turkey, South and Central Asia
maliki|Maliki school|sunni|8th century|Malik ibn Anas in Medina|Practice of Medina|North and West Africa
shafii|Shafi'i school|sunni|9th century|Al-Shafi'i|Systematic legal theory|East Africa, South-East Asia
hanbali|Hanbali school|sunni|9th century|Ahmad ibn Hanbal|Strict reliance on texts|Saudi Arabia
salafi|Salafism / Wahhabism|hanbali|1740s|Muhammad ibn Abd al-Wahhab with the Saud family|Return to the "pious predecessors"; against shrines and saint veneration|
ahmadiyya|Ahmadiyya|sunni|1889|Mirza Ghulam Ahmad claimed to be the Promised Messiah|Considered non-Muslim by many Muslims; persecuted in Pakistan|About 10-20 million
sufi|Sufism (mystical dimension, Sunni and Shia)|ummah|8th century onward|Ascetics and mystics seeking direct experience of God|Orders (tariqas): Qadiriyya, Naqshbandiyya, Chishtiyya, Mevlevi|
twelver|Twelvers (Ithna Ashari)|shia|874|Follow 12 Imams; the 12th went into occultation in 874|Ja'fari law; marja' scholars; majority in Iran, Iraq, Bahrain, Azerbaijan|About 85% of Shia
ismaili|Ismailis|shia|765|Followed Isma'il, son of Ja'far al-Sadiq, instead of Musa al-Kazim|Living imam; esoteric interpretation; built the Fatimid caliphate|
nizari|Nizari Ismailis|ismaili|1094|Succession dispute after the Fatimid caliph al-Mustansir|Led by the Aga Khan|About 15 million
mustali|Musta'li Ismailis (Bohras)|ismaili|1094|Followed al-Musta'li|Dawoodi Bohras of India|
druze|Druze|ismaili|c. 1017|Revered the Fatimid caliph al-Hakim; closed to converts since 1043|Distinct faith with secret teachings; Lebanon, Syria, Israel|About 1 million
zaydi|Zaydis|shia|740|Followed Zayd ibn Ali, grandson of Husayn|Closest to Sunni practice; Houthis of Yemen|
alawite|Alawites|shia|9th century|Followers of Ibn Nusayr|Esoteric; Syria (Assad family)|
''')
tree('Judaism', '''
israelite|Israelite religion||c. 1200 BCE|Worship of YHWH in ancient Israel|Temple sacrifice, prophets, kings|
samaritan|Samaritans|israelite|c. 5th-2nd century BCE|Worship on Mount Gerizim instead of Jerusalem|Only the Torah as scripture|About 900
second|Second Temple Judaism|israelite|516 BCE|Rebuilt Temple after exile|Diverse parties|
sadducee|Sadducees|second|2nd century BCE|Priestly aristocracy|Written Torah only; no resurrection; ended with the Temple (70 CE)|Extinct
essene|Essenes|second|2nd century BCE|Separatist community|Linked to Qumran and the Dead Sea Scrolls|Extinct
pharisee|Pharisees|second|2nd century BCE|Popular teachers of the law|Oral Torah, resurrection; became rabbinic Judaism|
rabbinic|Rabbinic Judaism|pharisee|70 CE onward|Rebuilt Judaism without the Temple|Mishnah, Talmud, synagogue, rabbis|
karaite|Karaites|rabbinic|8th-9th century|Anan ben David; rejected the Oral Torah|Scripture alone|About 30,000-50,000
ashkenazi|Ashkenazi tradition|rabbinic|c. 1000|Jews of Germany and Eastern Europe|Yiddish; distinct customs|
sephardi|Sephardi and Mizrahi traditions|rabbinic|medieval|Jews of Spain and the Islamic world|Ladino, Judeo-Arabic; distinct customs|
hasidic|Hasidism|ashkenazi|1740s|Baal Shem Tov; joyful mysticism; opposed by the Mitnagdim|Dynasties led by rebbes (Chabad, Satmar, Ger)|
orthodox|Orthodox Judaism|ashkenazi|19th century|Response to Reform: Torah law fully binding|Modern Orthodox (Hirsch) and Haredi (ultra-Orthodox)|
reform|Reform Judaism|ashkenazi|1810s|German Enlightenment and emancipation; Geiger|Law as evolving; ethics central; mixed seating; women rabbis|Largest US movement
conservative|Conservative (Masorti) Judaism|reform|1880s|Rejected radical Reform (the "trefa banquet", 1883)|Halakha binding but historically developing; Jewish Theological Seminary|
reconstructionist|Reconstructionist Judaism|conservative|1922|Mordecai Kaplan|Judaism as an evolving civilisation|
humanistic|Humanistic Judaism|reform|1963|Sherwin Wine|Jewish culture without theism|
''')
tree('Buddhism', '''
early|Early Sangha||c. 5th century BCE|The Buddha's community|One Sangha|
sthavira|Sthavira (Elders)|early|c. 4th century BCE|Second Council at Vaishali; dispute over monastic rules|Stricter|
mahasanghika|Mahasanghika (Great Assembly)|early|c. 4th century BCE|The majority at the Second Council|Looser rules; ideas leading to Mahayana|
theravada|Theravada|sthavira|3rd century BCE (Sri Lanka)|Descended from the Vibhajjavada sub-school taken to Sri Lanka by Mahinda|Pali Canon; arhat ideal; monastic focus|About 150 million: Sri Lanka, Thailand, Myanmar, Cambodia, Laos
sarvastivada|Sarvastivada|sthavira|3rd century BCE|"Everything exists" in past, present and future|Abhidharma school; extinct|
mahayana|Mahayana|mahasanghika|c. 1st century BCE|New sutras and the bodhisattva path (also drew on other schools)|Bodhisattvas, emptiness, many Buddhas|About 300 million+: China, Japan, Korea, Vietnam
vajrayana|Vajrayana (Tibetan)|mahayana|7th-8th century|Tantric practices in India, carried to Tibet|Mantras, mandalas, lamas, deity yoga|Tibet, Mongolia, Bhutan
nyingma|Nyingma|vajrayana|8th century|"Old school" of Padmasambhava|Dzogchen|
kagyu|Kagyu|vajrayana|11th century|Marpa and Milarepa|Mahamudra; Karmapa|
sakya|Sakya|vajrayana|1073|Khon family|Lamdre|
gelug|Gelug|vajrayana|1409|Tsongkhapa's reform|Monastic discipline; the Dalai Lama|
chan|Chan / Zen|mahayana|6th century|Bodhidharma; meditation over scripture|Koans, zazen; Rinzai and Soto in Japan|
pureland|Pure Land|mahayana|4th-12th century|Faith in Amitabha Buddha|Chanting Amida's name for rebirth in the Pure Land; largest in Japan|
tiantai|Tiantai / Tendai|mahayana|6th century|Zhiyi|Lotus Sutra as supreme|
nichiren|Nichiren Buddhism|tiantai|1253|Nichiren in Japan|Chanting "Nam-myoho-renge-kyo"; Soka Gakkai|
''')
tree('Hinduism', '''
vedic|Vedic religion||c. 1500 BCE|Rituals of the Vedas|Fire sacrifice|
vaishnava|Vaishnavism|vedic|classical era|Devotion to Vishnu and his avatars|Largest; Ramanuja, Madhva|
shaiva|Shaivism|vedic|classical era|Devotion to Shiva|Shaiva Siddhanta, Kashmir Shaivism, Lingayats|
shakta|Shaktism|vedic|classical era|Devotion to the Goddess (Devi)|Tantra; Durga, Kali|
smarta|Smartism|vedic|classical era|Worship of five deities; Advaita|Shankara|
gaudiya|Gaudiya Vaishnavism|vaishnava|16th century|Chaitanya|Krishna as supreme; ISKCON (1966)|
srivaishnava|Sri Vaishnavism|vaishnava|11th century|Ramanuja|Vishishtadvaita|
lingayat|Lingayatism|shaiva|12th century|Basava; rejected caste|Wear a linga|
brahmo|Brahmo Samaj|vedic|1828|Ram Mohan Roy|Monotheistic reform|
arya|Arya Samaj|vedic|1875|Dayananda Saraswati|Vedas only; against image worship|
''')
tree('Sikhism', '''
nanak|Sikh Panth||1499|Guru Nanak|One community|
khalsa|Khalsa (mainstream)|nanak|1699|Guru Gobind Singh|Five Ks; Guru Granth Sahib as Guru|
udasi|Udasi|nanak|16th century|Sri Chand, son of Nanak|Ascetics|
namdhari|Namdhari|khalsa|1857|Believe in living Gurus after Gobind Singh|White dress|
nirankari|Nirankari|khalsa|1850s|Reform of ritual|Living Gurus|
''')
