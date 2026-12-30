// Tout le contenu du site est ici : modifie ce fichier pour changer les étapes, activités ou jours.
// type : "aventure" | "nature" | "detente"   free : true si gratuit   q : recherche Google Maps
window.STOPS = [
  { id:"for", name:"La Fortuna", color:"#0B7A4B", at:[10.4709,-84.6453], zoom:12, days:"Jours 2 à 5",
    intro:"Un volcan, des rivières chaudes et la jungle. L'étape la plus active du voyage." },
  { id:"san", name:"Santa Teresa", color:"#12479B", at:[9.6466,-85.1690], zoom:11, days:"Jours 5 à 10",
    intro:"Surf le matin, hamac l'après-midi, coucher de soleil sur la plage le soir." },
  { id:"man", name:"Manuel Antonio", color:"#A3195B", at:[9.4020,-84.1560], zoom:12, days:"Jours 10 à 12",
    intro:"Des singes et des paresseux à deux pas de plages superbes." },
  { id:"uvi", name:"Uvita", color:"#6A3FA0", at:[9.1650,-83.7400], zoom:11, days:"Jours 12 à 14",
    intro:"La côte sauvage du sud : baleines, cascades et longues plages vides." }
];
window.HUB = { name:"Alajuela, première nuit", at:[10.0163,-84.2116] };

window.ACTS = [
  { id:"choyin", s:"for", n:"Sources chaudes d'El Choyin", type:"detente", free:true, price:"Gratuit", time:"2 h", at:[10.4915,-84.7249], q:"El Choyin Hot Springs La Fortuna",
    d:"Une rivière naturellement chaude en pleine forêt.", tip:"Vas-y tôt et évite le week-end. Ne laisse rien de valeur dans la voiture ou sur la berge." },
  { id:"salto", s:"for", n:"El Salto", type:"aventure", free:true, price:"Gratuit", time:"1 à 2 h", at:[10.4580,-84.6429], q:"El Salto La Fortuna",
    d:"Une corde pour sauter dans la rivière, à 20-25 min à pied du village.", tip:"Regarde les habitués avant de sauter, et n'y va pas après de fortes pluies." },
  { id:"arenal", s:"for", n:"Volcan Arenal", type:"nature", price:"Environ 17 $ US", time:"Demi-journée", at:[10.4664,-84.7362], q:"Arenal Volcano National Park",
    d:"Rando sur les anciennes coulées de lave, avec vue sur le volcan et le lac.", tip:"Le ciel est souvent plus dégagé le matin." },
  { id:"cascade", s:"for", n:"Cascade de La Fortuna", type:"nature", price:"Payant", time:"2 à 3 h", at:[10.4392,-84.6693], q:"La Fortuna Waterfall",
    d:"Une grande chute d'eau au bout d'un long escalier dans la forêt.", tip:"Garde des forces pour la remontée." },
  { id:"mistico", s:"for", n:"Ponts suspendus Místico", type:"nature", price:"Payant", time:"2 à 3 h", at:[10.4880,-84.7538], q:"Mistico Arenal Hanging Bridges Park",
    d:"Une boucle facile à hauteur des arbres.", tip:"Avec un guide, on voit bien plus d'animaux." },
  { id:"celeste", far:true, s:"for", n:"Río Celeste", type:"aventure", price:"Payant", time:"Journée", at:[10.7036,-84.9908], q:"Rio Celeste Waterfall Tenorio",
    d:"Une rivière et une cascade bleu turquoise dans le parc du volcan Tenorio.", tip:"Entrée à réserver en ligne auprès du SINAC. La couleur est moins vive après la pluie." },

  { id:"surf", s:"san", n:"Cours de surf", type:"aventure", price:"60 à 120 $ US", time:"1 h 30", at:[9.6466,-85.1712], q:"Surf lessons Santa Teresa Costa Rica",
    d:"Des vagues toute l'année et des écoles partout le long de la plage.", tip:"Compare les écoles : les prix vont du simple au double." },
  { id:"hermosa", s:"san", n:"Playa Hermosa", type:"detente", free:true, price:"Gratuit", time:"À volonté", at:[9.6662,-85.1925], q:"Playa Hermosa Santa Teresa Cobano",
    d:"Plus calme que la plage principale, parfaite pour le coucher de soleil.", tip:"Attention aux courants. Garde tes affaires à l'œil." },
  { id:"montezuma", s:"san", n:"Cascades de Montezuma", type:"aventure", free:true, price:"Bus 2,50 $ US l'aller", time:"Demi-journée", at:[9.6480,-85.0760], q:"Montezuma Waterfall Costa Rica",
    d:"Trois cascades où se baigner, à 20 min de marche du village.", tip:"Prends des chaussures qui accrochent. Ne saute pas du haut des chutes, il y a eu des accidents graves." },
  { id:"tortuga", far:true, s:"san", n:"Isla Tortuga", type:"detente", price:"Excursion en bateau", time:"Journée", at:[9.7733,-84.8955], q:"Isla Tortuga Costa Rica",
    d:"Snorkeling, sable clair et eau calme.", tip:"Demande si le masque et le repas sont compris." },
  { id:"cabo", s:"san", n:"Réserve Cabo Blanco", type:"nature", price:"Payant", time:"Demi-journée", at:[9.5800,-85.0940], q:"Reserva Natural Absoluta Cabo Blanco",
    d:"Un sentier en forêt jusqu'à une plage isolée, dans la plus ancienne réserve du pays.", tip:"Vérifie les jours d'ouverture avant de partir et prends beaucoup d'eau." },

  { id:"parc", s:"man", n:"Parc national Manuel Antonio", type:"nature", price:"Billet en ligne", time:"Demi-journée", at:[9.3880,-84.1420], q:"Manuel Antonio National Park",
    d:"Singes, paresseux, toucans, puis baignade sur les plages du parc.", tip:"Fermé le mardi. Aucun billet sur place : réserve sur le site du SINAC. La nourriture y est interdite." },
  { id:"espadilla", s:"man", n:"Playa Espadilla", type:"detente", free:true, price:"Gratuit", time:"À volonté", at:[9.3926,-84.1520], q:"Playa Espadilla Manuel Antonio",
    d:"La grande plage publique, juste à côté du parc.", tip:"Idéale le jour de l'arrivée, quand le parc est fermé." },
  { id:"biesanz", s:"man", n:"Playa Biesanz", type:"detente", free:true, price:"Gratuit", time:"2 à 3 h", at:[9.4009,-84.1684], q:"Playa Biesanz",
    d:"Une petite crique abritée, bonne pour le snorkeling.", tip:"Accès par un court sentier. Arrive tôt." },
  { id:"damas", s:"man", n:"Kayak à Isla Damas", type:"aventure", price:"Excursion", time:"3 h", at:[9.4508,-84.1937], q:"Isla Damas mangrove kayak Quepos",
    d:"Une balade dans la mangrove pour voir singes et oiseaux.", tip:"L'horaire dépend de la marée." },

  { id:"queue", s:"uvi", n:"Queue de baleine", type:"nature", price:"Environ 7 $ US", time:"2 à 3 h", at:[9.1490,-83.7620], q:"Whale Tail Marino Ballena National Park Uvita",
    d:"Un banc de sable en forme de queue de baleine, à 30 min de marche de l'entrée.", tip:"Visible seulement à marée basse. Pars quand la mer descend, pas quand elle remonte." },
  { id:"baleines", s:"uvi", n:"Baleines à bosse en bateau", type:"aventure", price:"Excursion", time:"Demi-journée", at:[9.1560,-83.7520], q:"Whale watching Uvita Costa Rica",
    d:"Janvier et février sont le pic de cette saison.", tip:"L'entrée du parc est souvent comprise dans l'excursion." },
  { id:"nauyaca", s:"uvi", n:"Cascades Nauyaca", type:"aventure", price:"Payant", time:"Demi-journée", at:[9.2727,-83.8165], q:"Nauyaca Waterfalls",
    d:"Deux grandes chutes et un bassin où nager.", tip:"L'accès à pied est long : renseigne-toi sur le transport en 4x4." },
  { id:"dominical", s:"uvi", n:"Dominical", type:"detente", free:true, price:"Gratuit", time:"Demi-journée", at:[9.2513,-83.8613], q:"Playa Dominical",
    d:"Un village de surfeurs, pour flâner ou regarder les vagues.", tip:"Vagues puissantes : pas l'endroit pour débuter ou nager loin." },
  { id:"catuvita", s:"uvi", n:"Cascade d'Uvita", type:"aventure", price:"Petite entrée", time:"2 h", at:[9.1770,-83.7303], q:"Catarata Uvita",
    d:"Un bassin frais tout près du village.", tip:"Prévois du liquide pour l'entrée." }
];

window.DAYS = [
  { j:1, w:"dimanche", s:null, t:"Arrivée à Alajuela", p:["Atterrissage un peu avant minuit : la navette de nuit ne roule plus, prévoir un taxi ou un Uber.","Prévenir l'hostel de l'arrivée tardive."] },
  { j:2, w:"lundi", s:"for", t:"Navette vers La Fortuna", go:"Environ 3 h", p:["Navette partagée à 9 h ou 14 h 30 depuis l'aéroport.","Avec celle du matin, El Salto est possible en fin d'après-midi."], a:["salto"] },
  { j:3, w:"mardi", s:"for", t:"Volcan et eaux chaudes", p:["Rando à l'Arenal le matin.","El Choyin en fin de journée."], a:["arenal","choyin"] },
  { j:4, w:"mercredi", s:"for", t:"Grosse sortie", p:["Río Celeste à la journée,","ou la cascade et les ponts suspendus."], a:["celeste","cascade","mistico"] },
  { j:5, w:"jeudi", s:"san", t:"Navette et ferry vers Santa Teresa", go:"Environ 8 h", p:["Départ à 5 h 30 pour arriver vers 13 h 30, ou à 9 h pour arriver vers 17 h.","Le ferry va de Puntarenas à Paquera."] },
  { j:6, w:"vendredi", s:"san", t:"Premier surf", p:["Cours de surf le matin.","Plage et repos."], a:["surf"] },
  { j:7, w:"samedi", s:"san", t:"Montezuma", p:["Cascades, puis le village."], a:["montezuma"] },
  { j:8, w:"dimanche", s:"san", t:"Isla Tortuga", p:["Snorkeling et plage en bateau."], a:["tortuga"] },
  { j:9, w:"lundi", s:"san", t:"Journée libre", p:["Surf, yoga ou rien du tout.","Coucher de soleil à Playa Hermosa."], a:["hermosa"] },
  { j:10, w:"mardi", s:"man", t:"Bateau vers Manuel Antonio", go:"Environ 6 h", p:["Navette à 7 h jusqu'à Montezuma, bateau-taxi, puis route : arrivée vers 13 h.","Le parc est fermé aujourd'hui : après-midi à la plage."], a:["espadilla"] },
  { j:11, w:"mercredi", s:"man", t:"Parc national", p:["Entrée dès l'ouverture.","Playa Biesanz l'après-midi."], a:["parc","biesanz"] },
  { j:12, w:"jeudi", s:"uvi", t:"Navette vers Uvita", go:"Environ 1 h 30", p:["Horaire à demander.","Une fois installés, Dominical ou Nauyaca si le temps le permet."], a:["dominical","nauyaca"] },
  { j:13, w:"vendredi", s:"uvi", t:"Baleines", p:["Sortie en bateau le matin.","Queue de baleine à marée basse."], a:["baleines","queue"] },
  { j:14, w:"samedi", s:"uvi", t:"Dernier jour, puis aéroport", go:"4 à 5 h", p:["Cascade d'Uvita ou plage le matin, puis douche et sacs.","Navette à 15 h 45, arrivée à l'aéroport vers 20 h ou 21 h.","Dîner sur place : le vol part dans la nuit."], a:["catuvita"] },
  { j:15, w:"dimanche", s:null, t:"Retour à Montréal", p:["Décollage vers 2 h du matin, escale de presque 4 h à Bogota.","Arrivée à Montréal en milieu d'après-midi."] }
];

window.INFO = [
  { t:"À réserver avant de partir", l:["Billets du parc Manuel Antonio, aucun n'est vendu à l'entrée.","Río Celeste (parc Tenorio), si vous choisissez cette sortie.","Les navettes, dès que les nuits sont confirmées : fin janvier est en haute saison."],
    a:["Ouvrir le site du SINAC","https://serviciosenlinea.sinac.go.cr"] },
  { t:"Navettes partagées", l:["Jour 2, aéroport vers La Fortuna : 9 h ou 14 h 30, 44 à 64 $ US.","Jour 5, La Fortuna vers Santa Teresa : 5 h 30 ou 9 h, 55 à 95 $ US.","Jour 10, Santa Teresa vers Manuel Antonio en bateau : 7 h, 90 à 120 $ US.","Jour 12, Manuel Antonio vers Uvita : horaire et prix à demander.","Jour 14, Uvita vers l'aéroport : 15 h 45, 80 à 95 $ US.","Prix par personne relevés fin décembre. Demander si le ferry, le bateau et les taxes sont inclus, et si on vient vous chercher à l'hostel."] },
  { t:"Sur place", l:["Vérifier les marées à Uvita la veille.","Ne rien laisser dans une voiture ou seul sur la plage.","En cas de courant, nager parallèlement à la plage.","Numéro d'urgence : 911."] },
  { t:"Dans le sac", l:["Crème solaire et anti-moustique","Chaussures qui accrochent dans l'eau","Veste de pluie légère","Sac étanche pour le bateau","Lampe frontale","Gourde"], check:true }
];
