export interface Article {
  id: number;
  title: string;
  author: string;
  category: string;
  content: string;
  excerpt: string;
  image: string;
  date: string;
  comments: Comment[];
}

export interface Comment {
  id: number;
  author: string;
  text: string;
  date: string;
  avatar?: string;
  likes?: number;
}

export const categories = [
  'Confection',
  'Luxe',
  'Accessoires',
  'Streetwear',
  'Ecologique',
  'Tendances'
];

export const mockArticles: Article[] = [
  {
    id: 1,
    title: 'Les Tendances Printemps-Été 2024',
    author: 'Sophie Martin',
    category: 'Tendances',
    excerpt: 'Découvrez les couleurs et styles qui feront sensation cette saison.',
    content: `Le printemps-été 2024 s'annonce coloré et audacieux. Les pastels côtoient les couleurs vives, les coupes oversized rencontrent la silhouette ajustée. Découvrez comment adopter ces tendances dans votre garde-robe quotidienne.`,
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=400&fit=crop',
    date: '2024-02-15',
    comments: [
         {
        id: 1,
        author: 'Marie Dubois',
        text: 'Super article ! Les conseils sont très utiles.',
        date: '2024-02-16T10:30:00',
        likes: 5
      },
      {
        id: 2,
        author: 'Pierre Martin',
        text: 'J\'adore ces tendances, hâte de les essayer !',
        date: '2024-02-16T14:20:00',
        likes: 3
        
      }
    ],
   
  },
  {
    id: 2,
    title: 'Comment Créer une Garde-Robe Durable',
    author: 'Claire Bernard',
    category: 'Ecologique',
    excerpt: 'Guide pratique pour une mode plus éthique et responsable.',
    content: `La mode durable n'est plus une option mais une nécessité. Découvrez comment choisir des pièces de qualité, les entretenir et les associer pour une garde-robe intemporelle et respectueuse de l'environnement.`,
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=400&fit=crop',
    date: '2024-02-10',
    comments: [
         {
        id: 1,
        author: 'Marinette Dupont',
        text: 'Super article ! Merci pour les conseils pratiques.',
        date: '2026-02-16T10:30:00',
        likes: 5
      },
      {
        id: 2,
        author: 'Hakira Bako',
        text: 'Hâte de les essayer !',
        date: '2026-02-16T14:22:00',
        likes: 5
      }
    ]
  },
  {
    id: 3,
    title: 'Les Accessoires Indispensables de la Saison',
    author: 'Marie Dubois',
    category: 'Accessoires',
    excerpt: 'Sacs, chaussures, bijoux : ce qu\'il faut avoir cette année.',
    content: `Les accessoires font toute la différence. Cette saison, les sacs XXL côtoient les minaudières, les bijoux en argent sont à l'honneur, et les chaussures plates prennent le pouvoir. Tour d'horizon des pièces à adopter.`,
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&h=400&fit=crop',
    date: '2026-02-05',
    comments: [

         {
        id: 1,
        author: 'Marie Dubois',
        text: 'Super article ! Les conseils sont très utiles.',
        date: '2026-02-16T10:30:00',
        likes: 5
      },
      {
        id: 2,
        author: 'Nancy DIESSONGO',
        text: 'J\'aime troooopppp !',
        date: '2026-02-16T14:20:00',
        likes: 6
      }
    ]
  },
  {
    id: 4,
    title: 'Le Streetwear au Féminin',
    author: 'Julie Robert',
    category: 'Streetwear',
    excerpt: 'Comment adopter le style streetwear avec élégance.',
    content: `Le streetwear s'invite dans toutes les garde-robes. Découvrez comment mixer pièces oversize et vêtements plus structurés pour un look urbain chic et confortable.`,
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&h=400&fit=crop',
    date: '2026-01-28',
    comments: [

         {
        id: 1,
        author: 'Marie Dubois',
        text: 'Super article ! Les conseils sont très utiles.',
        date: '2026-02-16T10:30:00',
        likes: 5
      },
      {
        id: 2,
        author: 'Vinoria SAWADOGO',
        text: 'Lancez une collection thème animé!',
        date: '2026-02-16T14:20:00',
        likes: 54
      }
    ]
  },
  {
    id: 5,
    title: 'Les Secrets du Style Parisien',
    author: 'Camille Lefebvre',
    category: 'Confection',
    excerpt: 'L\'élégance à la française décryptée.',
    content: `Le style parisien fascine le monde entier. Découvrez les pièces essentielles et les astuces pour adopter ce chic décontracté si caractéristique.`,
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&h=400&fit=crop',
    date: '2026-01-20',
    comments: [


         {
        id: 1,
        author: 'Marie Dubois',
        text: 'Super article ! Les conseils sont très utiles.',
        date: '2026-02-16T10:30:00',
        likes: 5
      },
      {
        id: 2,
        author: 'Pierre DesChamps',
        text: 'Je suis fannnn!!!!!',
        date: '2026-02-16T14:20:00',
        likes: 12
      }
    ]
  },
  {
    id: 6,
    title: 'Mode et Technologie : Le Mariage du Futur',
    author: 'Thomas Laurent',
    category: 'Luxe',
    excerpt: 'Quand la haute couture rencontre l\'innovation technologique.',
    content: `Les maisons de luxe intègrent de plus en plus la technologie dans leurs créations. Des tissus intelligents aux accessoires connectés, plongée dans le futur de la mode.`,
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&h=400&fit=crop',
    date: '2024-01-15',
    comments: [
         {
        id: 1,
        author: 'Alfred Dupuis',
        text: ' Conseils très utiles.',
        date: '2026-02-16T10:30:00',
        likes: 6
      },
      {
        id: 2,
        author: 'François Moreau',
        text: 'Continuez comme ça  !',
        date: '2026-02-16T14:20:00',
        likes: 3
      }
    ]
  }
];