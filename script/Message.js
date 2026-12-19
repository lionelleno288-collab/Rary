// Nombre de photos dans la galerie (change ce chiffre : 24, 40, 100...)
const COUNT = 25;

// Les photos sont attendues dans images/photos/ sous les noms 01.jpg, 02.jpg, 03.jpg...
const PHOTOS = Array.from({ length: COUNT }, (_, i) => ({
  src: `images/${String(i + 1).padStart(2, "0")}.jpg`,
  caption: "",   
  date: ""       
}));


PHOTOS[0].src =`src/IMG-20260620-WA0010.jpg`;
PHOTOS[0].date = "20 juin 2026";
PHOTOS[0].caption = "à cette époque je me souviens avoir eu la première remarque des gens si j'étais amoureux de toi.. mais bon j'étais encore dans le déni";

PHOTOS[1].src =`src/pov.jpg`;
PHOTOS[1].date = "27 mai 2026";
PHOTOS[1].caption = "Quand je pense que j'ai passé un bon moment ce jour là, j'ai envie d'y revenir";

PHOTOS[2].src =`src/postinsta.jpg`;
PHOTOS[2].date = "20 juin 2026";
PHOTOS[2].caption = "J'ai trop envie de voir ce sourire en boucle.. j'ai toujours trouvé que t'avais un joli sourire mais depuis que je t'aime ça a eu plus de valeur à mes yeux.. même si bon depuis que je me suis rendu compte que je t'aimais, je ne l'ai plus revu";

PHOTOS[3].src =`src/ending.png`;
PHOTOS[3].date = "28 juillet 2026";
PHOTOS[3].caption = "C'était la couverture de la playlist privé sur spotify.. de base ct pour te déclarer mes sentiments et en te donnant la veste pour qu'après tu captes qu'il s'agit de toi.. mais changement de programme je viens de compliquer les choses avec 2 autres idées mdrr";

PHOTOS[4].src =`src/cap1.jpg`;
PHOTOS[4].date = "1 Aout 2026";
PHOTOS[4].caption = "Ce jour là je ne pouvais vraiment pas m'ennuyer, bon on était en plein examen je pense mais tout roule... je suis content en tout cas d'avoir passé du temps dessus, et je suis fier de ce que ça a donné.. je ne l'ai terminé qu'en novembre je pense Lol";

PHOTOS[5].src =`src/cap2.jpg`;
PHOTOS[5].date = "26 juillet 2026";
PHOTOS[5].caption = "Tu vas me traiter de fou mais ce filtre m'a fait sourire bêtement ce jour là mdrr, je m'imaginais une scène où c'était réel.. [link is here](https://share.snapchat.com/m/EP-rSSJDSuif7xoAHjrIRwGiiyB6bHSUurS3MQNJBWQ?src=memories&share_id=UPwUW5T3RDU&locale=fr-FR)";

PHOTOS[6].src =`src/cap3.jpg`;
PHOTOS[6].date = "20 juillet 2026";
PHOTOS[6].caption = "Là c'est sûr tu vas me traiter de fou";

PHOTOS[7].src =`src/cap7.jpg`;
PHOTOS[7].date = "19 juillet 2026";
PHOTOS[7].caption = "C'est le filtre dont je t'ai parlé dans les notes spotify, là où y a GOLDEN HOUR de JVKE.. d'ailleurs c'est un peu la raison pourquoi je me suis mis à écouter ses chansons, je t'avoue que JVKE je ne l'ai découvert qu'à ce moment là. [link is here](https://share.snapchat.com/m/EP-rSSJDSuif7xoAHjrIRwGiipPLWHnmhHiWEPqvk7c?src=memories&share_id=fZ2Luqgd4yY&locale=fr-FR)";

PHOTOS[8].src =`src/cap9.jpg`;
PHOTOS[8].date = "02 Mars 2026";
PHOTOS[8].caption = "Notre première flamme 🔥heheee";

PHOTOS[9].src =`src/capY.jpg`;
PHOTOS[9].date = "02/12/2026";
PHOTOS[9].caption = "Tu sais quand j'ai regardé mes wrapped spotify j'étais sûr que ce serait des sons en rapport avec toi qui allaient sortir sur.. It will rain surtout et Always, je pense pour Always on a tous les deux été dans le same vibe mais pas pour les mêmes personnes.. genre réciproquement qw";

PHOTOS[10].src =`src/cap10.jpg`;
PHOTOS[10].date = "02/12/2026";
PHOTOS[10].caption = "J'ai créer la playlist qu'en juillet du coup qui a pulvérisé mes 57 autres playlist cette année mdrr... En septembre là c'était quand t'as commencé à être distante, je pense c'est à ce moment là que j'ai commencé à de plus en plus comprendre que t'étais importante à mes yeux, aussi que j'ai commencé à me dire que ouais je suis vraiment amoureux du coup";

PHOTOS[11].src =`src/cap11.jpg`;
PHOTOS[11].date = "06/12/2026";
PHOTOS[11].caption = "Ce jour là j'ai remplacé la couverture quand j'ai fait ma story.. je pense mes amis privés.. spécialement mes amis très très proche comme Fifa, Megan, Lohan, Tiavina, Loïsza, Valisoa, Fanou, Dilan sont déjà tous au courrant. Mais je l'ai quand même changé pour que ça soit pas gênant pour toi. Mais à la place j'ai mis l'illustration de tes lèvres dessus pardon ! c'est que c'est tellement beau pour en faire sa couverture 😭";

PHOTOS[12].src =`src/Cap12.jpg`;
PHOTOS[12].date = "25 Septembre 2026";
PHOTOS[12].caption = "Pour prendre l'air des fois pendant mes jogging je passe souvent ici, et ça me rapelle tout le temps le jour où on y est allé ensemble mdrr, dès fois j'avais envie que toi sois là pour qu'on parle de tout et n'importe quoi comme l'autre jour... à croire que si je me suis attaché à cet endroit c'est dû à ce souvenir";

PHOTOS[13].src =`src/cap16.jpg`;
PHOTOS[13].date = "07 septembre";
PHOTOS[13].caption = "Tu sais ma meilleure pote t'adore déjà.. j'aimerai bien que vous vous fassiez connaissance un jour, vous allez bien vous entendre";

PHOTOS[14].src =`src/cap13.jpg`;
PHOTOS[14].date = "18 Novembre 2026";
PHOTOS[14].caption = "Je n'ai jamais su les admirer à leurs juste valeur.. tes yeux et ton sourire.. j'ai fini par les dessiné mdrr, comme on le dit on se rend compte de l'importance des choses que bien plus tard, mais au moins tu vois je suis content que ça se passe comme ça. Au moins j'ai pu t'apprécier d'une manière progressive avec le temps";

PHOTOS[15].src =`src/cap14.png`;
PHOTOS[15].date = "septembre";
PHOTOS[15].caption = "J'ai fait saignier les oreilles de tout le monde avec ce son je me souviens... même moi j'écoute pas trop du James Artur mais voilà j'ai trop été dans le vibe, après tout le monde s'est mis à l'écouter en boucle aussi à cause de moi mdrrrr";

PHOTOS[16].src =`src/CapXX.png`;
PHOTOS[16].date = "16 octobre 2026";
PHOTOS[16].caption = "Du coup le 16 octobre.. au début l'idée c'était comme ça(Je sais mikorotana be), avec Fanou qui m'a aidée pour la direction artistique du site franchement.. en tout cas ça lui a bien plu l'idée de m'aider pour réaliser ça, elle était très contente même...après c'était pour me remonter le morale en faisant des trucs créatifs aussi.. en tout cas à chaque progrès on hurlait de joie.. ";

PHOTOS[17].src =`src/cap18.jpg`;
PHOTOS[17].date = "11 fevrier 2026";
PHOTOS[17].caption = "Ce jour là quand je t'ai rencontré, je me souviens c'était le jour où j'ai pris cette photo. Ce couché de soleil... c'était un mercredi, après les cours d'algèbre";

PHOTOS[18].src =`src/cap19.jpg`;
PHOTOS[18].date = "14 novembre 2026";
PHOTOS[18].caption = "ce jour là je me souviens j'ai commencé le prototype de la page smile là regarde ces liens mdrrr... [link is here](https://share.snapchat.com/m/EP-rSSJDSuif7xoAHjrIRwGiiylxLXMdtN5Fxnf4tW4?src=memories&share_id=tYGFwa0xxqM&locale=fr-FR) [link 2 is here ](https://share.snapchat.com/m/EP-rSSJDSuif7xoAHjrIRwGiiyv9XnN3ndVZWSmDxIg?src=memories&share_id=ZAxXhoUhE9Q&locale=fr-FR)  [link 3 is here ](https://share.snapchat.com/m/EP-rSSJDSuif7xoAHjrIRwGiiyx9Qn3YuBmF--Y2rJ4?src=memories&share_id=kHL4XCB8-BA&locale=fr-FR)";
