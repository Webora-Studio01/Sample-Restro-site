export interface MenuItem {
  name: string;
  description?: string;
}

export interface MenuCategory {
  title: string;
  subtitle?: string;
  items: MenuItem[];
}

export interface BanquetMenu {
  id: string;
  name: string;
  style: string;
  pricePerPerson: string;
  categories: MenuCategory[];
  note?: string;
}

export const BENVENUTO_LETTER = {
  title: "BENVENUTO!",
  subtitle: "An Invitation to Dine Together — Italian Style",
  paragraphs: [
    "At our restaurant, we believe that the heart of Italian dining is sharing — sharing food, stories, laughter, and unforgettable moments around the table. For us, every gathering is an opportunity to slow down, enjoy beautiful food, and celebrate the company of others.",
    "Our banquet offering has been created with this spirit in mind. Designed for groups, it reflects the way we grew up eating — large, generous dishes placed in the centre of the table, made with care, and meant to be enjoyed together. Think handmade pastas, fresh local produce, slow-cooked sauces, and flavours that take you straight to a Sunday lunch in a bustling Italian home.",
    "Whether you're planning a birthday, a business lunch, a family reunion, or just a night out with friends, we invite you to experience our banquet menus — crafted to suit a range of tastes and dietary needs, and served with the warmth and generosity that defines true Italian hospitality.",
    "From our kitchen to your table, we look forward to making your next occasion one to remember."
  ],
  signOff: "With gratitude,",
  signature: "Team La Regina"
};

export const BANQUET_MENUS: BanquetMenu[] = [
  {
    id: "roma",
    name: "ROMA MENU",
    style: "SHARING STYLE",
    pricePerPerson: "$45 P/P",
    categories: [
      {
        title: "APPETIZERS",
        items: [
          {
            name: "FOCACCIA",
            description: "Garlic base with rosemary & herb"
          },
          {
            name: "ANTIPASTI",
            description:
              "Selection of Italian cured meats: Prosciutto, Mortadella, Bresaola with Marinated Olives, Arancini and Mozzarella"
          }
        ]
      },
      {
        title: "MAINS",
        items: [
          {
            name: "A LA CARTE SELECTION",
            description:
              "Choose any 2 pastas (without seafood) and 1 pizza (without seafood) from the A La Carte menu"
          }
        ]
      }
    ]
  },
  {
    id: "milano",
    name: "MILANO MENU",
    style: "SHARING STYLE",
    pricePerPerson: "$51 P/P",
    categories: [
      {
        title: "APPETIZERS",
        items: [
          {
            name: "FOCACCIA",
            description: "Rosemary and herb"
          },
          {
            name: "ANTIPASTI",
            description:
              "Selection of Italian cured meats: Prosciutto, Mortadella, Bresaola with Marinated Olives, Arancini and Mozzarella"
          }
        ]
      },
      {
        title: "MAINS",
        items: [
          {
            name: "A LA CARTE SELECTION",
            description:
              "Choose any 2 pastas and 1 pizza from the A La Carte menu"
          }
        ]
      },
      {
        title: "DESSERTS",
        subtitle: "Choose any one type of dessert from the following:",
        items: [
          { name: "TIRAMISU" },
          { name: "PANNA COTTA" },
          { name: "CHURROS" },
          { name: "CANNOLI" }
        ]
      }
    ]
  },
  {
    id: "sienna",
    name: "SIENNA MENU",
    style: "SHARING STYLE",
    pricePerPerson: "$61 P/P",
    categories: [
      {
        title: "APPETIZER",
        items: [
          {
            name: "CHEESE FOCACCIA",
            description: "Garlic base with cheese and Rosemary and herb"
          }
        ]
      },
      {
        title: "ENTREE",
        items: [
          {
            name: "ANTIPASTI",
            description:
              "Selection of Italian cured meats: Prosciutto, Mortadella, Bresaola with Marinated Olives, Arancini and Mozzarella"
          },
          {
            name: "ARANCINI",
            description:
              "Fried Italian risotto stuffed with fresh mozzarella, parmesan cheese and sauce. Please contact us to know about the flavor of Arancini balls for that week"
          },
          {
            name: "CRUMBED OLIVES",
            description:
              "Crumbed olives, stuffed with feta cheese, served with aioli"
          }
        ]
      },
      {
        title: "MAINS",
        subtitle:
          "Choose any 2 pastas and 1 pizza from the A La Carte menu. Choose any one among following:",
        items: [
          {
            name: "PORCHETTA",
            description: "Pork-belly with mashed potatoes and red wine jus"
          },
          {
            name: "BISTECCA",
            description: "Grilled rump steak served with fries and salad"
          }
        ]
      },
      {
        title: "DESSERTS",
        subtitle: "Choose any one type of dessert from the following:",
        items: [
          { name: "TIRAMISU" },
          { name: "PANNA COTTA" },
          { name: "CHURROS" },
          { name: "CANNOLI" }
        ]
      }
    ]
  },
  {
    id: "venezia",
    name: "VENEZIA MENU",
    style: "SHARING STYLE",
    pricePerPerson: "$69 P/P",
    categories: [
      {
        title: "APPETIZERS",
        items: [
          {
            name: "CHEESE FOCACCIA",
            description: "Garlic base with cheese and Rosemary and herb"
          }
        ]
      },
      {
        title: "ENTREE",
        subtitle: "Choose any two among following:",
        items: [
          {
            name: "BURRATA",
            description:
              "Burrata cheese served with mixed olive and focaccia bread"
          },
          {
            name: "CALAMARI",
            description:
              "Salt & pepper baby calamari with aioli and rocket salad"
          },
          {
            name: "CAPRESE",
            description: "Fresh tomato, Boccoccini, olive oil, basil pesto"
          },
          {
            name: "MEATBALLS",
            description:
              "Pork & beef mince meatballs, cooked in Napoli sauce, served with bread"
          }
        ]
      },
      {
        title: "MAINS",
        items: [
          {
            name: "SALMON",
            description:
              "Pan-seared Salmon with steamed vegetables and sauce vierge"
          },
          {
            name: "PORCHETTA",
            description: "Pork-belly with mashed potatoes and red wine jus"
          }
        ]
      },
      {
        title: "DESSERTS",
        subtitle: "Choose any one type of dessert from the following:",
        items: [
          { name: "TIRAMISU" },
          { name: "PANNA COTTA" },
          { name: "CHURROS" },
          { name: "CANNOLI" }
        ]
      }
    ]
  }
];

export const SIGNATURE_DISHES = [
  {
    name: "Porchetta",
    menu: "Sienna & Venezia Menus",
    price: "Included in $61 / $69 P/P",
    description: "Pork-belly with mashed potatoes and red wine jus",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80"
  },
  {
    name: "Burrata",
    menu: "Venezia Menu",
    price: "Included in $69 P/P",
    description: "Burrata cheese served with mixed olive and focaccia bread",
    image:
      "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=1000&q=80"
  },
  {
    name: "Antipasti",
    menu: "Roma, Milano & Sienna Menus",
    price: "From $45 P/P",
    description:
      "Selection of Italian cured meats: Prosciutto, Mortadella, Bresaola with Marinated Olives, Arancini and Mozzarella",
    image:
      "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=1000&q=80"
  },
  {
    name: "Pan-Seared Salmon",
    menu: "Venezia Menu",
    price: "Included in $69 P/P",
    description: "Pan-seared Salmon with steamed vegetables and sauce vierge",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1000&q=80"
  }
];
