// Tout le contenu du site est ici : modifie ce fichier pour changer les étapes, activités ou jours.
// type : "aventure" | "nature" | "detente"   free : true si gratuit   q : recherche Google Maps
window.STOPS = [
  { id:"for", name:"La Fortuna", color:"#0B7A4B", at:[10.4709,-84.6453], zoom:12, days:"Du 25 au 27 janvier",
    intro:"Un volcan, des rivières chaudes et la jungle. L'étape la plus active du voyage." },
  { id:"san", name:"Santa Teresa", color:"#12479B", at:[9.6466,-85.1690], zoom:11, days:"Du 27 au 30 janvier",
    intro:"Surf le matin, hamac l'après-midi, coucher de soleil sur la plage le soir." },
  { id:"man", name:"Manuel Antonio", color:"#A3195B", at:[9.4020,-84.1560], zoom:12, days:"Du 30 janvier au 3 février, à confirmer",
    intro:"Des singes et des paresseux à deux pas de plages superbes." },
  { id:"uvi", name:"Uvita", color:"#6A3FA0", at:[9.1650,-83.7400], zoom:11, days:"Du 3 au 6 février, à confirmer",
    intro:"La côte sauvage du sud : baleines, cascades et longues plages vides." }
];
window.HUB = { name:"Alajuela, première nuit", at:[10.0163,-84.2116] };

window.ACTS = [
  { id:"choyin", s:"for", n:"Sources chaudes d'El Choyin", type:"detente", free:true, price:"Gratuit", time:"2 h", at:[10.4915,-84.7249], q:"El Choyin Hot Springs La Fortuna",
    d:"Une rivière naturellement chaude en pleine forêt.", tip:"Vas-y tôt et évite le week-end. Ne laisse rien de valeur dans la voiture ou sur la berge.",
    say:"Souvent recommandé. Vas-y de jour : des habitants parlent d'une ambiance bizarre la nuit.", src:"https://www.reddit.com/r/Ticos/comments/1xu1ey3/el_choyin_la_fortuna_de_noche/" },
  { id:"salto", s:"for", n:"El Salto", type:"aventure", free:true, price:"Gratuit", time:"1 à 2 h", at:[10.4580,-84.6429], q:"El Salto La Fortuna",
    d:"Une corde pour sauter dans la rivière, à 20-25 min à pied du village.", tip:"Regarde les habitués avant de sauter, et n'y va pas après de fortes pluies.",
    say:"Un bon plan gratuit et détendu, plus animé le week-end.", src:"https://www.reddit.com/r/CostaRicaTravel/comments/1ytfhvy/arriving_in_a_few_days_what_are_the_excursions_in/" },
  { id:"arenal", s:"for", n:"Volcan Arenal", type:"nature", price:"Environ 17 $ US", usd:17, time:"Demi-journée", at:[10.4664,-84.7362], q:"Arenal Volcano National Park",
    d:"Rando sur les anciennes coulées de lave, avec vue sur le volcan et le lac.", tip:"Le ciel est souvent plus dégagé le matin." },
  { id:"cascade", s:"for", n:"Cascade de La Fortuna", type:"nature", price:"18 à 20 $ US", usd:20, time:"2 à 3 h", at:[10.4392,-84.6693], q:"La Fortuna Waterfall",
    d:"Une grande chute d'eau au bout d'un long escalier dans la forêt.", tip:"Garde des forces pour la remontée.",
    say:"Belle, on peut s'y baigner, mais jugée chère par certains. Si vous faites Río Celeste, vous pouvez la sauter.", src:"https://www.reddit.com/r/CostaRicaTravel/comments/1w3y9ca/is_it_worth_doing_both_rio_celeste_waterfall_hike/" },
  { id:"mistico", s:"for", n:"Ponts suspendus Místico", type:"nature", price:"26 à 32 $ US", usd:30, time:"2 à 3 h", at:[10.4880,-84.7538], q:"Mistico Arenal Hanging Bridges Park",
    d:"Une boucle facile à hauteur des arbres.", tip:"Avec un guide, on voit bien plus d'animaux.",
    say:"Très apprécié, surtout avec un guide. Évite les gros groupes : c'est plus calme en fin d'après-midi.", src:"https://www.reddit.com/r/CostaRicaTravel/comments/1iq5k0k/the_good_mid_and_bad_of_la_fortuna_my_take_after/" },
  { id:"celeste", far:true, s:"for", n:"Río Celeste", type:"aventure", price:"Environ 12 $ US l'entrée", usd:12, time:"Journée", at:[10.7036,-84.9908], q:"Rio Celeste Waterfall Tenorio",
    d:"Une rivière et une cascade bleu turquoise dans le parc du volcan Tenorio.", tip:"Entrée à réserver en ligne auprès du SINAC. Le transport n'est pas compris : c'est à 1 h 30 de route. La couleur est moins vive après la pluie.",
    say:"La plupart le préfèrent à la cascade de La Fortuna. Certains l'ont vu bien bleu même après la pluie.", src:"https://www.reddit.com/r/CostaRicaTravel/comments/1xpv25v/rio_celeste_keep_or_cancel/" },

  { id:"surf", s:"san", n:"Cours de surf", type:"aventure", price:"60 à 120 $ US", usd:80, time:"1 h 30", at:[9.6466,-85.1712], q:"Surf lessons Santa Teresa Costa Rica",
    d:"Des vagues toute l'année et des écoles partout le long de la plage.", tip:"Compare les écoles : les prix vont du simple au double.",
    say:"Les avis sur les moniteurs varient beaucoup. Demande un petit groupe et lis les avis récents de l'école.", src:"https://www.reddit.com/r/CostaRicaTravel/comments/1uqdsyz/learning_to_surf_in_santa_teresa/" },
  { id:"hermosa", s:"san", n:"Playa Hermosa", type:"detente", free:true, price:"Gratuit", time:"À volonté", at:[9.6662,-85.1925], q:"Playa Hermosa Santa Teresa Cobano",
    d:"Plus calme que la plage principale, parfaite pour le coucher de soleil.", tip:"Attention aux courants. Garde tes affaires à l'œil." },
  { id:"montezuma", s:"san", n:"Cascades de Montezuma", type:"aventure", free:true, price:"Bus 2,50 $ US l'aller", usd:5, time:"Demi-journée", at:[9.6480,-85.0760], q:"Montezuma Waterfall Costa Rica",
    d:"Trois cascades où se baigner, à 20 min de marche du village.", tip:"Prends des chaussures qui accrochent. Ne saute pas du haut des chutes, il y a eu des accidents graves." },
  { id:"tortuga", far:true, s:"san", n:"Isla Tortuga", type:"detente", price:"107 à 155 $ US", usd:110, time:"Journée", at:[9.7733,-84.8955], q:"Isla Tortuga Costa Rica",
    d:"Snorkeling, sable clair et eau calme.", tip:"Demande si le masque et le repas sont compris.",
    say:"Avis partagés : belle plage et bonne ambiance, mais snorkeling moyen. Choisis un petit bateau, pas un party boat.", src:"https://www.reddit.com/r/CostaRicaTravel/comments/1r71j9l/isla_tortugaworth_it/" },
  { id:"cabo", s:"san", n:"Réserve Cabo Blanco", type:"nature", price:"12 $ US", usd:12, time:"Demi-journée", at:[9.5800,-85.0940], q:"Reserva Natural Absoluta Cabo Blanco",
    d:"Un sentier en forêt jusqu'à une plage isolée, dans la plus ancienne réserve du pays.", tip:"Fermée le lundi et le mardi, et parfois le mercredi selon les sources. Entre 8 h et 16 h, prends beaucoup d'eau." },

  { id:"parc", s:"man", n:"Parc national Manuel Antonio", type:"nature", price:"Environ 18 $ US", usd:18, time:"Demi-journée", at:[9.3880,-84.1420], q:"Manuel Antonio National Park",
    d:"Singes, paresseux, toucans, puis baignade sur les plages du parc.", tip:"Fermé le mardi. Aucun billet sur place : réserve sur le site du SINAC. La nourriture y est interdite.",
    say:"Superbe à l'ouverture, bondé en fin de matinée. Marche au-delà de la première plage. Surveille tes affaires : les singes volent.", src:"https://www.reddit.com/r/CostaRicaTravel/comments/1yeu3fz/manuel_antonio_park_worth_it/" },
  { id:"espadilla", s:"man", n:"Playa Espadilla", type:"detente", free:true, price:"Gratuit", time:"À volonté", at:[9.3926,-84.1520], q:"Playa Espadilla Manuel Antonio",
    d:"La grande plage publique, juste à côté du parc.", tip:"Idéale l'après-midi de l'arrivée." },
  { id:"biesanz", s:"man", n:"Playa Biesanz", type:"detente", free:true, price:"Gratuit", time:"2 à 3 h", at:[9.4009,-84.1684], q:"Playa Biesanz",
    d:"Une petite crique abritée, bonne pour le snorkeling.", tip:"Accès par un court sentier. Arrive tôt." },
  { id:"damas", s:"man", n:"Kayak à Isla Damas", type:"aventure", price:"Dès 50 $ US", usd:50, time:"3 h", at:[9.4508,-84.1937], q:"Isla Damas mangrove kayak Quepos",
    d:"Une balade dans la mangrove pour voir singes et oiseaux.", tip:"La sortie se fait à marée haute, l'heure change donc chaque jour." },

  { id:"queue", s:"uvi", n:"Queue de baleine", type:"nature", price:"6 à 8 $ US", usd:7, time:"2 à 3 h", at:[9.1490,-83.7620], q:"Whale Tail Marino Ballena National Park Uvita",
    d:"Un banc de sable en forme de queue de baleine, à 30 min de marche de l'entrée.", tip:"Visible seulement à marée basse. Le mieux est d'y aller environ 2 h avant et de revenir avant que la mer remonte. Vérifie l'heure d'ouverture : 7 h ou 8 h selon les sources.",
    say:"Y aller 1 à 2 h avant la marée basse pour en profiter.", src:"https://www.reddit.com/r/CostaRicaTravel/comments/1q6x6ap/looking_for_things_to_do_in_ojochaluvita_area_in/" },
  { id:"baleines", s:"uvi", n:"Baleines à bosse en bateau", type:"aventure", price:"75 à 140 $ US", usd:90, time:"Demi-journée", at:[9.1560,-83.7520], q:"Whale watching Uvita Costa Rica",
    d:"Janvier et février sont le pic de cette saison.", tip:"Les bateaux partent souvent vers 8 h 30. L'entrée du parc est souvent comprise dans l'excursion.",
    say:"Plusieurs en ont vu en janvier et février, parfois après une longue attente, mais ce n'est pas garanti. Les compagnies se valent.", src:"https://www.reddit.com/r/CostaRicaTravel/comments/1aiffqk/whales_in_uvita/" },
  { id:"nauyaca", s:"uvi", n:"Cascades Nauyaca", type:"aventure", price:"Dès 10 $ US", usd:10, time:"Demi-journée", at:[9.2727,-83.8165], q:"Nauyaca Waterfalls",
    d:"Deux grandes chutes et un bassin où nager.", tip:"Environ 10 $ US à pied par l'entrée Don Lulo (4 km de marche), 28 à 38 $ US avec transport. Dernières entrées vers 14 h.",
    say:"Très recommandé, et la bonne alternative si tu ne veux pas risquer une sortie sans baleine.", src:"https://www.reddit.com/r/CostaRicaTravel/comments/1u6kfvx/uvita_to_nauyaca_waterfalls/" },
  { id:"dominical", s:"uvi", n:"Dominical", type:"detente", free:true, price:"Gratuit", time:"Demi-journée", at:[9.2513,-83.8613], q:"Playa Dominical",
    d:"Un village de surfeurs, pour flâner ou regarder les vagues.", tip:"Vagues puissantes : pas l'endroit pour débuter ou nager loin." },
  { id:"catuvita", s:"uvi", n:"Cascade d'Uvita", type:"aventure", price:"Environ 4 $ US", usd:4, time:"2 h", at:[9.1770,-83.7303], q:"Catarata Uvita",
    d:"Un bassin frais tout près du village.", tip:"Prévois 2 000 à 3 000 colones en liquide." }
];

window.DAYS = [
  { j:1, w:"dimanche", s:null, t:"Arrivée à Alajuela", p:["Atterrissage un peu avant minuit : la navette de nuit ne roule plus, prévoir un taxi ou un Uber.","Prévenir l'hostel de l'arrivée tardive."] },
  { j:2, w:"lundi", s:"for", t:"Navette vers La Fortuna", go:"Environ 3 h", p:["Navette partagée à 9 h ou 14 h 30 depuis l'aéroport.","Avec celle du matin, El Salto est possible en fin d'après-midi."], a:["salto"] },
  { j:3, w:"mardi", s:"for", t:"Volcan et eaux chaudes", p:["Votre seule journée complète ici : Arenal le matin, El Choyin en fin de journée.","Autre choix : Río Celeste à la journée."], a:["arenal","choyin","celeste"] },
  { j:4, w:"mercredi", s:"san", t:"Navette et ferry vers Santa Teresa", go:"Environ 8 h", p:["Départ à 5 h 30 pour arriver vers 13 h 30, ou à 9 h pour arriver vers 17 h.","Le soir, la grosse soirée de Banana Beach."] },
  { j:5, w:"jeudi", s:"san", t:"Surf et Somos", p:["Cours de surf en fin de matinée ou l'après-midi, coucher de soleil à Playa Hermosa.","Le soir, Somos puis Tikiliano."], a:["surf","hermosa"] },
  { j:6, w:"vendredi", s:"san", t:"Montezuma", p:["Cascades, puis le village.","Autre choix : Isla Tortuga, mais départ tôt après la soirée.","Soirée calme : la navette part à 7 h demain."], a:["montezuma","tortuga"] },
  { j:7, w:"samedi", s:"man", t:"Bateau vers Manuel Antonio", go:"Environ 6 h", p:["Navette à 7 h jusqu'à Montezuma, bateau-taxi, puis route : arrivée vers 13 h.","Plage l'après-midi, et Cuban Republik à Quepos le soir."], a:["espadilla"] },
  { j:8, w:"dimanche", s:"man", t:"Plage et repos", p:["Playa Biesanz le matin, avant le monde.","Reste de la journée libre."], a:["biesanz"] },
  { j:9, w:"lundi", s:"man", t:"Parc national", p:["Entrée dès l'ouverture, avec un guide si possible.","C'est le bon jour : le parc est fermé demain."], a:["parc"] },
  { j:10, w:"mardi", s:"man", t:"Kayak dans la mangrove", p:["Isla Damas, à l'heure de la marée haute.","Le parc est fermé aujourd'hui."], a:["damas"] },
  { j:11, w:"mercredi", s:"uvi", t:"Navette vers Uvita", go:"Environ 1 h 30", p:["Horaire à demander.","Une fois installés, Dominical ou Nauyaca si le temps le permet."], a:["dominical","nauyaca"] },
  { j:12, w:"jeudi", s:"uvi", t:"Baleines", p:["Sortie en bateau le matin, souvent vers 8 h 30.","Cascade d'Uvita l'après-midi."], a:["baleines","catuvita"] },
  { j:13, w:"vendredi", s:"uvi", t:"Queue de baleine", p:["Marée basse à 8 h 00 : y aller dès l'ouverture du parc.","Après-midi libre, puis Fuego Brew à Dominical le soir."], a:["queue","dominical"] },
  { j:14, w:"samedi", s:"uvi", t:"Dernier jour, puis aéroport", go:"4 à 5 h", p:["Matinée libre, ou deuxième chance pour la Queue de baleine (marée basse à 8 h 37).","Douche et sacs, puis navette à 15 h 45. Arrivée à l'aéroport vers 20 h ou 21 h.","Dîner sur place : le vol part dans la nuit."], a:["queue"] },
  { j:15, w:"dimanche", s:null, t:"Retour à Montréal", p:["Décollage vers 2 h du matin, escale de presque 4 h à Bogota.","Arrivée à Montréal en milieu d'après-midi."] }
];

window.INFO = [
  { t:"À réserver avant de partir", l:["Billets du parc Manuel Antonio, aucun n'est vendu à l'entrée.","En haute saison, ces billets peuvent partir 1 à 2 semaines avant : à prendre dès que les dates sont confirmées.","Río Celeste (parc Tenorio), si vous choisissez cette sortie.","Les navettes, dès que les nuits sont confirmées : fin janvier est en haute saison."],
    a:["Ouvrir le site du SINAC","https://serviciosenlinea.sinac.go.cr"] },
  { t:"Navettes partagées", l:["Le 25 janvier, aéroport vers La Fortuna : 9 h ou 14 h 30, 44 à 64 $ US.","Le 27 janvier, La Fortuna vers Santa Teresa : 5 h 30 ou 9 h, 55 à 95 $ US.","Le 30 janvier, Santa Teresa vers Manuel Antonio en bateau : 7 h, 90 à 120 $ US.","Le 3 février (à confirmer), Manuel Antonio vers Uvita : horaire et prix à demander.","Le 6 février, Uvita vers l'aéroport : 15 h 45, 80 à 95 $ US.","Prix par personne relevés fin décembre. Demander si le ferry, le bateau et les taxes sont inclus, et si on vient vous chercher à l'hostel."] },
  { t:"Pièges à éviter", l:["Santa Teresa : chère, avec des frais parfois ajoutés à la fin. Demander le prix total avant de dire oui.","Manuel Antonio : de faux guides et de faux gardiens abordent les touristes avant l'entrée. N'acheter qu'en ligne.","Manuel Antonio : gourde réutilisable obligatoire, les bouteilles jetables sont refusées.","La Fortuna : éviter les visites en gros groupe."] },
  { t:"Sur place", l:["Ne rien laisser dans une voiture ou seul sur la plage.","En cas de courant, nager parallèlement à la plage.","Numéro d'urgence : 911."] },
  { t:"Dans le sac", l:["Crème solaire et anti-moustique","Chaussures qui accrochent dans l'eau","Veste de pluie légère","Sac étanche pour le bateau","Lampe frontale","Capotes 😏🍆","Gourde réutilisable","Carte de la zone téléchargée dans Google Maps"], check:true }
];

// Premier jour du voyage (jour 1), sert à calculer toutes les dates
window.START = "2027-01-24";

// Marées à Bahía Uvita, prédictions NOAA (station TWC0341), heure du Costa Rica
window.TIDES = [
  { j:12, d:"Jeudi 4 février", low:["7 h 20","19 h 33"], high:"13 h 32", note:"Trop proche du départ des bateaux." },
  { j:13, d:"Vendredi 5 février", low:["8 h 00","20 h 15"], high:"14 h 12", best:true, note:"Le créneau prévu : de l'ouverture du parc jusqu'à 10 h environ." },
  { j:14, d:"Samedi 6 février", low:["8 h 37","20 h 53"], high:"14 h 49", note:"Deuxième chance, jusqu'à 10 h 30 environ." }
];

window.EAT = {
  for:[{n:"Soda La Hormiga",d:"La soda la plus recommandée du village, casado autour de 6 $ US."},{n:"Soda Víquez",d:"Près du parc central, portions généreuses et petit budget."}],
  san:[{n:"Soda Tiquicia",d:"Casado de poisson ou de poulet, 8 à 11 $ US, énormes portions."},{n:"Eat Street",d:"Plusieurs cuisines au même endroit, décontracté et pas cher."}],
  man:[{n:"Soda Sánchez, Quepos",d:"Cuisine locale à petit prix, dès le petit-déjeuner."},{n:"Falafel Bar, Manuel Antonio",d:"Bon choix végétarien et bon marché."}],
  uvi:[{n:"Soda Ranchito Doña María",d:"Casados maison dans la verdure. Plutôt le midi, ferme vers 16 h."},{n:"Los Laureles",d:"Soda et bar familial, connu pour son chifrijo."},{n:"Los Almendros, Uvita",d:"Grandes portions à l'entrée du parc Marino Ballena."}]
};

window.RAIN = {
  warn:"S'il pleut fort, évite les baignades en rivière et les cascades : l'eau peut monter très vite, même si la pluie tombe plus haut.",
  for:[{n:"Atelier chocolat",q:"Rainforest Chocolate Tour La Fortuna",d:"1 h 30, de la fève à la dégustation. 23 à 34 $ US."},{n:"Las Termalitas",q:"Termalitas del Arenal La Fortuna",d:"Bains chauds à petit prix, 11 $ US selon un avis récent. Pratique aussi si El Choyin est bondé."},{n:"Sources chaudes aménagées",q:"hot springs resort La Fortuna",d:"Les bassins d'un hôtel, encore plus agréables sous la pluie."}],
  san:[{n:"Cours de yoga",q:"yoga Santa Teresa Costa Rica",d:"Beaucoup de studios couverts, à la séance."},{n:"Surf quand même",q:"Surf lessons Santa Teresa Costa Rica",d:"La pluie ne gêne pas, l'orage oui : demande à l'école."}],
  man:[{n:"Plantation d'épices Villa Vanilla",q:"Villa Vanilla Rainforest Spices Quepos",d:"Vanille, cannelle et dégustation. Environ 65 $ US avec transport."},{n:"Marché de Quepos",q:"Mercado Municipal Quepos",d:"Pour manger local au sec, dans les petites sodas."}],
  uvi:[{n:"Parque Reptilandia",q:"Parque Reptilandia Dominical",d:"Serpents, crocodiles et dragons de Komodo, de 9 h à 16 h 30. À 20 min d'Uvita, repas des animaux le vendredi."},{n:"Un café à Dominical",q:"café Dominical Costa Rica",d:"Pour regarder les vagues à l'abri."}]
};

// Budget par personne, en dollars américains. Les activités viennent du champ usd de chaque activité.
window.BUDGET = {
  rate:1.44, nights:13, night:21, days:13, food:25,
  rides:[["r2","Aéroport vers La Fortuna",54],["r5","La Fortuna vers Santa Teresa",75],["r10","Santa Teresa vers Manuel Antonio, bateau",100],["r12","Manuel Antonio vers Uvita, à confirmer",40],["r14","Uvita vers l'aéroport",90]],
  on:["r2","r5","r10","r12","r14","arenal","surf","montezuma","parc","damas","baleines","catuvita","queue"]
};

window.PARTY = {
  warn:"Les soirées changent souvent : vérifie l'Instagram du lieu le jour même. Prévois le retour en taxi, garde ton verre à l'œil et ne te baigne pas la nuit.",
  for:[{n:"La Fortuna Pub",d:"Bières et concerts, ambiance détendue."},{n:"Lava Lounge",q:"Lava Lounge La Fortuna Costa Rica",d:"Bar-restaurant au centre du village, recommandé par un youtubeur."}],
  san:[{n:"Somos, jeudi 28 janvier",q:"Somos Santa Teresa Costa Rica",d:"Annoncée comme la plus grosse soirée de la semaine à Santa Teresa. Fermerait vers 23 h : commencez ici, puis Tikiliano."},{n:"Tikiliano, jeudi 28 ou vendredi 29 janvier",q:"Tikiliano Santa Teresa Costa Rica",d:"Après Somos le jeudi, ou latino et reggaeton le vendredi. Attention, bateau tôt le samedi."},{n:"Banana Beach, mercredi 27 janvier",q:"Banana Beach Santa Teresa Costa Rica",d:"Sa grosse soirée house, le soir de votre arrivée. Ferme assez tôt."}],
  man:[{n:"Cuban Republik, Quepos, samedi 30 janvier",q:"Cuban Republik Disco Lounge Quepos",d:"La boîte du coin : salsa, reggaeton et bachata."},{n:"El Patio de Café Milagro",q:"Cafe Milagro Manuel Antonio",d:"Cocktails et musique live, plus tranquille."}],
  uvi:[{n:"Fuego Brew Co., vendredi 5 février",q:"Fuego Brew Co Dominical",d:"Bières artisanales à Dominical, concert la plupart des vendredis, jusqu'à minuit."}]
};
