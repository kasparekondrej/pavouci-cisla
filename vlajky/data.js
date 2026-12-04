// Státy světa: kód ISO (= soubor vlajky), český název, hlavní město, kontinent.
// Kontinenty: EU Evropa, AS Asie, AF Afrika, NA Severní a Střední Amerika, SA Jižní Amerika, OC Austrálie a Oceánie.
// 193 členů OSN + Vatikán, Palestina, Kosovo, Tchaj-wan = 197.
const CONT = [
  ['EU', 'Evropa'], ['AS', 'Asie'], ['AF', 'Afrika'],
  ['NA', 'Severní a Střední Amerika'], ['SA', 'Jižní Amerika'], ['OC', 'Austrálie a Oceánie']
];
const RAW = `
EU|al|Albánie|Tirana
EU|ad|Andorra|Andorra la Vella
EU|by|Bělorusko|Minsk
EU|be|Belgie|Brusel
EU|ba|Bosna a Hercegovina|Sarajevo
EU|bg|Bulharsko|Sofie
EU|me|Černá Hora|Podgorica
EU|cz|Česko|Praha
EU|dk|Dánsko|Kodaň
EU|ee|Estonsko|Tallinn
EU|fi|Finsko|Helsinky
EU|fr|Francie|Paříž
EU|hr|Chorvatsko|Záhřeb
EU|ie|Irsko|Dublin
EU|is|Island|Reykjavík
EU|it|Itálie|Řím
EU|xk|Kosovo|Priština
EU|cy|Kypr|Nikósie
EU|li|Lichtenštejnsko|Vaduz
EU|lt|Litva|Vilnius
EU|lv|Lotyšsko|Riga
EU|lu|Lucembursko|Lucemburk
EU|hu|Maďarsko|Budapešť
EU|mt|Malta|Valletta
EU|md|Moldavsko|Kišiněv
EU|mc|Monako|Monako
EU|de|Německo|Berlín
EU|nl|Nizozemsko|Amsterdam
EU|no|Norsko|Oslo
EU|pl|Polsko|Varšava
EU|pt|Portugalsko|Lisabon
EU|at|Rakousko|Vídeň
EU|ro|Rumunsko|Bukurešť
EU|ru|Rusko|Moskva
EU|gr|Řecko|Atény
EU|sm|San Marino|San Marino
EU|mk|Severní Makedonie|Skopje
EU|sk|Slovensko|Bratislava
EU|si|Slovinsko|Lublaň
EU|gb|Spojené království|Londýn
EU|rs|Srbsko|Bělehrad
EU|es|Španělsko|Madrid
EU|se|Švédsko|Stockholm
EU|ch|Švýcarsko|Bern
EU|tr|Turecko|Ankara
EU|ua|Ukrajina|Kyjev
EU|va|Vatikán|Vatikán
AS|af|Afghánistán|Kábul
AS|am|Arménie|Jerevan
AS|az|Ázerbájdžán|Baku
AS|bh|Bahrajn|Manáma
AS|bd|Bangladéš|Dháka
AS|bt|Bhútán|Thimphu
AS|bn|Brunej|Bandar Seri Begawan
AS|cn|Čína|Peking
AS|ph|Filipíny|Manila
AS|ge|Gruzie|Tbilisi
AS|in|Indie|Nové Dillí
AS|id|Indonésie|Jakarta
AS|iq|Irák|Bagdád
AS|ir|Írán|Teherán
AS|il|Izrael|Jeruzalém
AS|jp|Japonsko|Tokio
AS|ye|Jemen|Saná
AS|jo|Jordánsko|Ammán
AS|kh|Kambodža|Phnompenh
AS|qa|Katar|Dauhá
AS|kz|Kazachstán|Astana
AS|kp|Severní Korea|Pchjongjang
AS|kr|Jižní Korea|Soul
AS|kw|Kuvajt|Kuvajt
AS|kg|Kyrgyzstán|Biškek
AS|la|Laos|Vientiane
AS|lb|Libanon|Bejrút
AS|my|Malajsie|Kuala Lumpur
AS|mv|Maledivy|Male
AS|mn|Mongolsko|Ulánbátar
AS|mm|Myanmar|Neipyijto
AS|np|Nepál|Káthmándú
AS|om|Omán|Maskat
AS|pk|Pákistán|Islámábád
AS|ps|Palestina|Ramalláh
AS|sa|Saúdská Arábie|Rijád
AS|sg|Singapur|Singapur
AS|ae|Spojené arabské emiráty|Abú Zabí
AS|lk|Srí Lanka|Šrí Džajavardanapura Kotte
AS|sy|Sýrie|Damašek
AS|tj|Tádžikistán|Dušanbe
AS|tw|Tchaj-wan|Tchaj-pej
AS|th|Thajsko|Bangkok
AS|tl|Východní Timor|Dili
AS|tm|Turkmenistán|Ašchabad
AS|uz|Uzbekistán|Taškent
AS|vn|Vietnam|Hanoj
AF|dz|Alžírsko|Alžír
AF|ao|Angola|Luanda
AF|bj|Benin|Porto-Novo
AF|bw|Botswana|Gaborone
AF|bf|Burkina Faso|Ouagadougou
AF|bi|Burundi|Gitega
AF|td|Čad|N'Djamena
AF|cd|Demokratická republika Kongo|Kinshasa
AF|dj|Džibutsko|Džibuti
AF|eg|Egypt|Káhira
AF|er|Eritrea|Asmara
AF|et|Etiopie|Addis Abeba
AF|ga|Gabon|Libreville
AF|gm|Gambie|Banjul
AF|gh|Ghana|Akkra
AF|gn|Guinea|Konakry
AF|gw|Guinea-Bissau|Bissau
AF|gq|Rovníková Guinea|Malabo
AF|cm|Kamerun|Yaoundé
AF|cv|Kapverdy|Praia
AF|ke|Keňa|Nairobi
AF|km|Komory|Moroni
AF|cg|Kongo|Brazzaville
AF|ls|Lesotho|Maseru
AF|lr|Libérie|Monrovia
AF|ly|Libye|Tripolis
AF|mg|Madagaskar|Antananarivo
AF|mw|Malawi|Lilongwe
AF|ml|Mali|Bamako
AF|ma|Maroko|Rabat
AF|mr|Mauritánie|Nuakšott
AF|mu|Mauricius|Port Louis
AF|mz|Mosambik|Maputo
AF|na|Namibie|Windhoek
AF|ne|Niger|Niamey
AF|ng|Nigérie|Abuja
AF|ci|Pobřeží slonoviny|Yamoussoukro
AF|za|Jihoafrická republika|Pretorie
AF|ss|Jižní Súdán|Džuba
AF|rw|Rwanda|Kigali
AF|st|Svatý Tomáš a Princův ostrov|São Tomé
AF|sc|Seychely|Victoria
AF|sn|Senegal|Dakar
AF|sl|Sierra Leone|Freetown
AF|so|Somálsko|Mogadišo
AF|cf|Středoafrická republika|Bangui
AF|sd|Súdán|Chartúm
AF|sz|Eswatini|Mbabane
AF|tz|Tanzanie|Dodoma
AF|tg|Togo|Lomé
AF|tn|Tunisko|Tunis
AF|ug|Uganda|Kampala
AF|zm|Zambie|Lusaka
AF|zw|Zimbabwe|Harare
NA|ag|Antigua a Barbuda|Saint John's
NA|bs|Bahamy|Nassau
NA|bb|Barbados|Bridgetown
NA|bz|Belize|Belmopan
NA|dm|Dominika|Roseau
NA|do|Dominikánská republika|Santo Domingo
NA|gd|Grenada|Saint George's
NA|gt|Guatemala|Guatemala
NA|ht|Haiti|Port-au-Prince
NA|hn|Honduras|Tegucigalpa
NA|jm|Jamajka|Kingston
NA|ca|Kanada|Ottawa
NA|cr|Kostarika|San José
NA|cu|Kuba|Havana
NA|mx|Mexiko|Ciudad de México
NA|ni|Nikaragua|Managua
NA|pa|Panama|Panamá
NA|sv|Salvador|San Salvador
NA|us|Spojené státy americké|Washington
NA|lc|Svatá Lucie|Castries
NA|kn|Svatý Kryštof a Nevis|Basseterre
NA|vc|Svatý Vincenc a Grenadiny|Kingstown
NA|tt|Trinidad a Tobago|Port of Spain
SA|ar|Argentina|Buenos Aires
SA|bo|Bolívie|Sucre
SA|br|Brazílie|Brasília
SA|cl|Chile|Santiago de Chile
SA|ec|Ekvádor|Quito
SA|gy|Guyana|Georgetown
SA|co|Kolumbie|Bogotá
SA|py|Paraguay|Asunción
SA|pe|Peru|Lima
SA|sr|Surinam|Paramaribo
SA|uy|Uruguay|Montevideo
SA|ve|Venezuela|Caracas
OC|au|Austrálie|Canberra
OC|fj|Fidži|Suva
OC|ki|Kiribati|Jižní Tarawa
OC|mh|Marshallovy ostrovy|Majuro
OC|fm|Mikronésie|Palikir
OC|nr|Nauru|Yaren
OC|nz|Nový Zéland|Wellington
OC|pw|Palau|Ngerulmud
OC|pg|Papua Nová Guinea|Port Moresby
OC|ws|Samoa|Apia
OC|sb|Šalamounovy ostrovy|Honiara
OC|to|Tonga|Nukuʻalofa
OC|tv|Tuvalu|Funafuti
OC|vu|Vanuatu|Port Vila
`;
const COUNTRIES = RAW.trim().split('\n').map(l => {
  const [c, id, name, cap] = l.split('|');
  return { id, c, name, cap };
});
// Vlajky, které si lidé pletou. Hra je dává vedle sebe od stupně 3.
const SIMILAR = [
  ['td', 'ro', 'ad', 'md'], ['id', 'mc', 'pl', 'sg'], ['ie', 'ci', 'it'], ['au', 'nz'],
  ['si', 'sk', 'ru', 'rs'], ['nl', 'lu', 'hr', 'py'], ['co', 'ec', 've'], ['sn', 'ml', 'gn', 'cm'],
  ['ne', 'in'], ['at', 'lv', 'lb'], ['no', 'is', 'dk', 'fi', 'se'], ['ht', 'li'],
  ['jo', 'ps', 'sd', 'kw', 'ae', 'eg', 'sy', 'iq', 'ye'], ['qa', 'bh'], ['sv', 'ni', 'hn', 'gt', 'ar'],
  ['de', 'be', 'ug'], ['bo', 'gh', 'lt'], ['cu', 'pr', 'cl', 'tx'], ['ee', 'bw'], ['ua', 'se'],
  ['fr', 'nl', 'ru'], ['ma', 'vn', 'cn'], ['mx', 'it', 'ie'], ['jp', 'bd', 'pw'], ['tr', 'tn'],
  ['et', 'gh', 'bo'], ['ke', 'mw', 'ss'], ['ga', 'rw', 'sl'], ['kh', 'th', 'cr'], ['ws', 'tw'],
  ['us', 'lr', 'my'], ['dz', 'pk', 'mr'], ['by', 'bg', 'hu']
].map(g => g.filter(id => COUNTRIES.some(x => x.id === id)));
