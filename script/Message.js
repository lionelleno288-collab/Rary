// Nombre de photos dans la galerie (change ce chiffre : 24, 40, 100...)
const COUNT = 30;

// Les photos sont attendues dans images/photos/ sous les noms 01.jpg, 02.jpg, 03.jpg...
const PHOTOS = Array.from({ length: COUNT }, (_, i) => ({
  src: `images/${String(i + 1).padStart(2, "0")}.jpg`,
  caption: "",   // légende facultative
  date: ""       // date facultative
}));

// Ajoute une légende ou une date à une photo précise (la première = PHOTOS[0]) :
PHOTOS[0].src =`src/IMG-20260620-WA0010.jpg`;
PHOTOS[0].date = "20 juin 2026";
PHOTOS[0].caption = "à cette époque je me souviens avoir eu la première remarque des gens si j'étais amoureux de toi.. mais bon j'étais encore dans le déni";

PHOTOS[1].src =`src/pov.jpg`;
PHOTOS[1].date = "27 mai 2026";
PHOTOS[1].caption = "Quand je pense que j'ai passé une bonne journée ce jour là";

PHOTOS[2].src =`src/postinsta.jpg`;
PHOTOS[2].date = "20 juin 2026";
PHOTOS[2].caption = "J'ai trop envie de voir ce sourire en boucle.. j'ai toujours trouvé que t'avais un joli sourire mais depuis que je t'aime ça a eu plus de valeur à mes yeux.. même si depuis que je me suis rendu compte que je t'aimais, je ne l'ai plus revu";

PHOTOS[3].src =`src/ending.png`;
PHOTOS[3].date = "28 juillet 2026";
PHOTOS[3].caption = "C'est la pochette de me playliste privé sur spotify.. de base ct pour te déclarer mes sentiments et en te donnant le sweat pour que tu captes qu'il s'agit de toi.. mais changement de programme je viens de compliqué les choses avec 2 autres idées mdrr";