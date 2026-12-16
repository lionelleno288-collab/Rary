// Nombre de photos dans la galerie (change ce chiffre : 24, 40, 100...)
const COUNT = 15;

// Les photos sont attendues dans images/photos/ sous les noms 01.jpg, 02.jpg, 03.jpg...
const PHOTOS = Array.from({ length: COUNT }, (_, i) => ({
  src: `images/${String(i + 1).padStart(2, "0")}.jpg`,
  caption: "",   // légende 
  date: ""       // date 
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
PHOTOS[5].caption = "Tu vas me traiter de fou mais ce filtre m'a fait sourire bêtement ce jour là mdrr, je m'imaginais une scène où c'était réel";

PHOTOS[6].src =`src/cap3.jpg`;
PHOTOS[6].date = "20 juillet 2026";
PHOTOS[6].caption = "Là c'est sûr tu vas me traiter de fou";

PHOTOS[7].src =`src/cap4.jpg`;
PHOTOS[7].date = "19 juillet 2026";
PHOTOS[7].caption = "C'est le filtre dont je t'ai parlé dans les notes spotify, là où y a GOLDEN HOUR de JVKE.. d'ailleurs c'est un peu la raison pourquoi je me suis mis à écouter ses chansons, je t'avoue que JVKE je ne l'ai découvert qu'à ce moment là.";

PHOTOS[8].src =`src/cap9.jpg`;
PHOTOS[8].date = "Y a 10 mois mdrr";
PHOTOS[8].caption = "Notre première flamme hehe";

PHOTOS[9].src =`src/cap7.jpg`;
PHOTOS[9].date = "02/12/2026";
PHOTOS[9].caption = "Tu sais quand j'ai regardé mes wrapped spotify j'étais sûr que ce serait des sons en rapport avec toi qui allaient sortir sur.. It will rain surtout et Always, je pense pour Always on a tous les deux été dans le same vibe mais pas pour les mêmes personnes.. genre réciproquement qw";

PHOTOS[10].src =`src/cap10.jpg`;
PHOTOS[10].date = "02/12/2026";
PHOTOS[10].caption = "J'ai créer la playlist qu'en juillet du coup qui a pulvérisé mes 57 autres playlist cette année mdrr... En septembre là c'était quand t'as commencé à être distante, je pense c'est à ce moment là que j'ai commencé à de plus en plus comprendre que t'étais importante à mes yeux, aussi que j'ai commencé à me dire que ouais je suis vraiment amoureux du coup";

PHOTOS[11].src =`src/cap11.jpg`;
PHOTOS[11].date = "06/12/2026";
PHOTOS[11].caption = "Ce jour là j'ai remplacé la couverture quand j'ai fait ma story.. je pense mes amis privés.. spécialement mes amis très très proche comme Fifa, Megan, Lohan, Tiavina, Loïsza, Valisoa, Fanou, Dilan sont déjà tous au courrant. Mais je l'ai quand même changé pour que ça soit pas gênant pour toi. Mais à la place j'ai mis l'illustration de tes lèvres dessus pardon ! c'est que c'est tellement beau pour en faire sa couverture 😭";