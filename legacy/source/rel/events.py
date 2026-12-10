# (year as number for sorting (negative = BCE), date label, religion, event, what happened and why it matters)
E = []
def ev(rows):
    for r in rows.strip().split('\n'):
        y, lab, rel, name, why = [x.strip() for x in r.split('|')]
        E.append((int(y), lab, rel, name, why))
ev('''
-1500|c. 1500-1200 BCE|Hinduism|Rigveda composed|Oldest Hindu scripture
-1250|c. 1250 BCE (trad.)|Judaism|Exodus and Sinai|Foundational story of Israel's liberation and covenant
-1000|c. 1000 BCE|Judaism|David takes Jerusalem|Jerusalem becomes the capital and holy city
-960|c. 960 BCE|Judaism|First Temple built|Solomon's Temple
-922|c. 930 BCE|Judaism|Kingdom divides|Israel (north) and Judah (south)
-722|722 BCE|Judaism|Assyria destroys Israel|The ten northern tribes deported ("lost tribes")
-622|622 BCE|Judaism|Josiah's reform|Book of the law found; worship centralised in Jerusalem
-586|586 BCE|Judaism|Babylon destroys the First Temple|Exile of Judah; scripture shaped in exile
-538|538 BCE|Judaism|Cyrus' decree|Exiles allowed to return
-528|c. 528 BCE|Buddhism|Buddha's enlightenment and first sermon|Bodh Gaya and Sarnath (traditional dating)
-516|516 BCE|Judaism|Second Temple completed|
-500|c. 500 BCE|Jainism|Mahavira teaches|24th Tirthankara
-483|c. 483 BCE (or c. 400)|Buddhism|First Buddhist Council|Teachings recited at Rajagriha
-260|c. 261 BCE|Buddhism|Ashoka converts after Kalinga|Buddhism becomes a world religion
-250|c. 250 BCE|Judaism|Septuagint translation begins|Greek Bible in Alexandria
-167|167-160 BCE|Judaism|Maccabean revolt|Against Antiochus IV; Temple rededicated (Hanukkah)
-136|136 BCE|Confucianism|Confucianism becomes Han state orthodoxy|
-63|63 BCE|Judaism|Pompey takes Jerusalem|Roman rule begins
-4|c. 4 BCE|Christianity|Birth of Jesus|Before Herod's death
30|c. 30-33|Christianity|Crucifixion of Jesus|Under Pontius Pilate; followers proclaim the Resurrection
34|c. 34|Christianity|Conversion of Paul|On the road to Damascus
49|c. 49|Christianity|Council of Jerusalem|Gentiles need not be circumcised
64|64|Christianity|Nero's persecution|After the Great Fire of Rome; Peter and Paul martyred (trad.)
70|70|Judaism|Rome destroys the Second Temple|End of sacrifice; rise of rabbinic Judaism
135|132-135|Judaism|Bar Kokhba revolt crushed|Jews banned from Jerusalem
142|142|Daoism|Zhang Daoling founds the Celestial Masters|Organised religious Daoism
200|c. 200|Judaism|Mishnah completed|Oral law written down
250|250|Christianity|Decian persecution|First empire-wide persecution
303|303-311|Christianity|Great Persecution|Diocletian's attempt to destroy the Church
311|311|Christianity|Edict of Serdica (Galerius)|Toleration granted as Galerius was dying
312|312|Christianity|Battle of the Milvian Bridge|Constantine wins under the Chi-Rho
313|313|Christianity|Edict of Milan|Constantine and Licinius grant freedom of religion to all and return church property; Christianity legal
325|325|Christianity|Council of Nicaea|Against Arianism; Nicene Creed
367|367|Christianity|Athanasius lists the 27 NT books|Festal Letter 39
380|380|Christianity|Edict of Thessalonica|Theodosius makes Nicene Christianity the state religion
381|381|Christianity|Council of Constantinople|Trinity defined; Creed completed
391|391-392|Christianity|Theodosian decrees ban pagan sacrifice|
410|410|Christianity|Visigoths sack Rome|Augustine writes City of God
431|431|Christianity|Council of Ephesus|Theotokos; Church of the East separates
451|451|Christianity|Council of Chalcedon|Two natures; Oriental Orthodox separate
500|c. 500|Judaism|Babylonian Talmud completed|
529|529|Christianity|Benedict founds Monte Cassino|Western monasticism
538|c. 538-552|Buddhism|Buddhism reaches Japan|From Korea (Baekje)
597|597|Christianity|Augustine's mission to England|
610|610|Islam|First revelation to Muhammad|Cave of Hira
622|622|Islam|The Hijra|Migration to Medina; year 1 AH
624|624|Islam|Battle of Badr|First major victory over Mecca
630|630|Islam|Conquest of Mecca|Kaaba cleansed of idols
632|632|Islam|Death of Muhammad; Abu Bakr caliph|Succession dispute begins
637|637-638|Islam|Muslims take Jerusalem|Under Umar
650|c. 650|Islam|Uthman's standard Quran|
656|656-661|Islam|First Fitna (civil war)|Battle of the Camel, Siffin
661|661|Islam|Ali assassinated; Umayyad caliphate|Capital Damascus
680|680|Islam|Battle of Karbala|Husayn killed; Sunni-Shia division deepens
691|691|Islam|Dome of the Rock completed|Jerusalem
711|711|Islam|Conquest of Iberia begins|al-Andalus
732|732|Christianity|Battle of Tours (Poitiers)|Charles Martel halts advance into France
750|750|Islam|Abbasid revolution|Capital moves to Baghdad
787|787|Christianity|Second Council of Nicaea|Icons restored
800|800|Christianity|Charlemagne crowned emperor|By Pope Leo III
874|874|Islam|Occultation of the 12th Imam|Twelver Shia
988|988|Christianity|Baptism of Kyivan Rus'|Vladimir the Great
1054|1054|Christianity|Great Schism|Rome and Constantinople excommunicate each other
1077|1077|Christianity|Walk to Canossa|Henry IV submits to Gregory VII
1095|1095|Christianity|Urban II calls the First Crusade|Council of Clermont
1099|1099|Christianity|Crusaders take Jerusalem|Massacre of Muslims and Jews
1187|1187|Islam|Saladin retakes Jerusalem|Battle of Hattin
1204|1204|Christianity|Fourth Crusade sacks Constantinople|Deepens the East-West schism
1209|1209-1229|Christianity|Albigensian Crusade|Against the Cathars
1215|1215|Christianity|Fourth Lateran Council|Transubstantiation; annual confession
1231|1231|Christianity|Papal Inquisition established|
1258|1258|Islam|Mongols sack Baghdad|End of the Abbasid caliphate
1290|1290|Judaism|Jews expelled from England|
1309|1309-1377|Christianity|Avignon papacy|
1378|1378-1417|Christianity|Western Schism|Rival popes
1415|1415|Christianity|Jan Hus burned at Constance|
1453|1453|Islam|Ottomans take Constantinople|End of Byzantium
1478|1478|Christianity|Spanish Inquisition founded|
1492|1492|Judaism|Expulsion of Jews from Spain|Alhambra Decree; also the fall of Granada ends Muslim rule
1499|c. 1499|Sikhism|Guru Nanak's revelation|
1501|1501|Islam|Safavids make Iran Shia|
1517|1517|Christianity|Luther's 95 Theses|Start of the Reformation
1521|1521|Christianity|Diet of Worms|Luther refuses to recant
1525|1525|Christianity|First Anabaptist baptism; Peasants' War|
1529|1529|Christianity|Marburg Colloquy|Luther and Zwingli split over the Eucharist
1534|1534|Christianity|Act of Supremacy|Church of England breaks with Rome; Jesuits founded the same year
1545|1545-1563|Christianity|Council of Trent|Catholic (Counter-)Reformation
1555|1555|Christianity|Peace of Augsburg|"Whose realm, his religion"
1572|1572|Christianity|St Bartholomew's Day massacre|Huguenots killed in France
1598|1598|Christianity|Edict of Nantes|Toleration of Huguenots (revoked 1685)
1604|1604|Sikhism|Adi Granth compiled|Installed in the Harmandir Sahib
1606|1606|Sikhism|Martyrdom of Guru Arjan|
1611|1611|Christianity|King James Bible|
1618|1618-1648|Christianity|Thirty Years' War|Catholic-Protestant war; about 8 million dead
1648|1648|Christianity|Peace of Westphalia|Ends the wars of religion
1666|1666|Judaism|Sabbatai Zevi converts|
1675|1675|Sikhism|Guru Tegh Bahadur executed|
1699|1699|Sikhism|Khalsa founded|Vaisakhi at Anandpur
1708|1708|Sikhism|Guru Granth Sahib named Guru|
1738|1738|Christianity|Wesley's conversion|Methodism
1740|1740s|Judaism|Hasidism spreads|
1744|1744|Islam|Wahhab-Saud alliance|Roots of Saudi Arabia
1789|1789|Christianity|French Revolution|De-Christianisation
1828|1828|Hinduism|Brahmo Samaj founded|
1830|1830|Christianity|Book of Mormon published|LDS church organised
1844|1844|Bahá'í|Declaration of the Báb|
1870|1870|Christianity|Vatican I: papal infallibility|
1875|1875|Hinduism|Arya Samaj founded|
1893|1893|Interfaith|Parliament of the World's Religions, Chicago|Vivekananda
1897|1897|Judaism|First Zionist Congress|Basel
1906|1906|Christianity|Azusa Street Revival|Pentecostalism
1924|1924|Islam|Ottoman caliphate abolished|
1928|1928|Islam|Muslim Brotherhood founded|
1941|1941-1945|Judaism|The Holocaust|Six million Jews murdered
1947|1947|Interfaith|Partition of India|Hindu, Muslim and Sikh violence
1948|1948|Judaism|State of Israel founded|
1956|1956|Buddhism|Ambedkar's mass conversion|
1959|1959|Buddhism|Dalai Lama flees to India|
1962|1962-1965|Christianity|Second Vatican Council|Vernacular Mass, ecumenism
1965|1965|Christianity|1054 excommunications lifted|Paul VI and Athenagoras
1966|1966|Hinduism|ISKCON founded|
1979|1979|Islam|Iranian Revolution|Islamic Republic
1984|1984|Sikhism|Operation Blue Star|Golden Temple
1989|1989|Christianity|Fall of communism|Religious revival in Eastern Europe
2001|2001|Islam|September 11 attacks|
2013|2013|Christianity|Pope Francis elected|First from the Americas
2018|2018|Christianity|Ukrainian church independence|Moscow-Constantinople break
2025|2025|Christianity|Leo XIV elected Pope|First American Pope
2026|2026|Christianity|First woman Archbishop of Canterbury|Sarah Mullally installed
''')
