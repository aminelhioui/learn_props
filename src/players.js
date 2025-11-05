// Liste des joueurs (données)
// Chaque joueur a : nom, equipe, nationalite, numero, age, image (url)
// Ce fichier exporte un tableau d'objets pour être utilisé par PlayersList
const players = [
  {
    id: 1,
    nom: "Lionel Messi",
    equipe: "Inter Miami",
    nationalite: "Argentine",
    numero: 10,
    age: 38,
    // Image locale dans public/images (alignée sur vos fichiers)
    image: "/images/messi.jpg"
  },
  {
    id: 2,
    nom: "Cristiano Ronaldo",
    equipe: "Al Nassr",
    nationalite: "Portugais",
    numero: 7,
    age: 40,
    image: "/images/ronaldo.jpg"
  },
  {
    id: 3,
    nom: "Kylian Mbappé",
    equipe: "Real Madrid",
    nationalite: "Français",
    numero: 7,
    age: 26,
    image: "/images/mbappe.jpg"
  },
  {
    id: 4,
    nom: "Neymar Jr",
    equipe: "Santos FC",
    nationalite: "Brésilien",
    numero: 10,
    age: 33,
    image: "/images/neymar.jpg"
  }
];

export default players;
