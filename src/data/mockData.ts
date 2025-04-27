export const studentData = {
  name: "João Silva",
  id: "2020010203",
  credits: {
    total: 15,
    lunch: 8,
    dinner: 7
  },
  photoUrl: "https://i.pravatar.cc/150?img=8",
};

export const transactionHistory = [
  { id: 1, date: "2023-04-26", type: "Almoço", amount: -1, location: "RU Central" },
  { id: 2, date: "2023-04-25", type: "Jantar", amount: -1, location: "RU Central" },
  { id: 3, date: "2023-04-24", type: "Almoço", amount: -1, location: "RU Central" },
  { id: 4, date: "2023-04-23", type: "Recarga", amount: 10, location: "Online" },
  { id: 5, date: "2023-04-22", type: "Jantar", amount: -1, location: "RU Central" },
  { id: 6, date: "2023-04-21", type: "Almoço", amount: -1, location: "RU Central" },
];

export const mockLunchMenu = {
  weekRange: "14/04 a 18/04/2025",
  items: [
    {
      day: "Segunda-Feira",
      mainDish: "Escondidinho de carne moída",
      altOption: "",
      vegetarianOption: "Salpicão de soja",
      sides: ["Feijão", "Arroz", "Macarrão"],
      garnish: ["Salada", "Farinha"],
      dessert: "Fruta",
      drink: "Suco de fruta"
    },
    {
      day: "Terça-Feira",
      mainDish: "Salpicão de porco",
      altOption: "Isca de frango na chapa",
      vegetarianOption: "Salada de berinjela",
      sides: ["Feijão", "Arroz", "Macarrão"],
      garnish: ["Salada", "Farinha"],
      dessert: "Musse de maracujá",
      drink: "Suco de fruta"
    },
    {
      day: "Quarta-Feira",
      mainDish: "Peixe frito",
      altOption: "Frango ensopado",
      vegetarianOption: "Ovo no forno com legumes",
      sides: ["Baião", "", "Macarrão"],
      garnish: ["Salada", "Farinha"],
      dessert: "Fruta",
      drink: "Suco de fruta"
    },
    {
      day: "Quinta-Feira",
      mainDish: "Frango assado de forno",
      altOption: "",
      vegetarianOption: "Fricassê de legumes",
      sides: ["Feijão", "Arroz", "Macarrão"],
      garnish: ["Salada", "Farinha"],
      dessert: "Paçoca",
      drink: "Suco de fruta"
    },
    {
      day: "Sexta-Feira",
      mainDish: "FERIADO",
      altOption: "",
      vegetarianOption: "",
      sides: ["", "", ""],
      garnish: ["", ""],
      dessert: "",
      drink: ""
    }
  ]
};

export const mockDinnerMenu = {
  weekRange: "14/04 a 18/04/2025",
  items: [
    {
      day: "Segunda-Feira",
      mainDish: "Pernil assado de forno",
      altOption: "Isca de frango na chapa",
      vegetarianOption: "Lasanha de berinjela",
      sides: ["Caldo de feijão", "Arroz", "Macarrão"],
      garnish: ["Salada", "Farinha"],
      dessert: "Fruta",
      drink: "Suco de fruta"
    },
    {
      day: "Terça-Feira",
      mainDish: "Estrogonofe de carne",
      altOption: "",
      vegetarianOption: "Soja a jardineira",
      sides: ["Caldo de legumes", "Arroz", "Macarrão"],
      garnish: ["Salada", "Farinha"],
      dessert: "Musse de maracujá",
      drink: "Suco de fruta"
    },
    {
      day: "Quarta-Feira",
      mainDish: "Fricassê de frango",
      altOption: "",
      vegetarianOption: "Bolinho de feijão",
      sides: ["Sopa de feijão", "Arroz", "Macarrão"],
      garnish: ["Salada", "Farinha"],
      dessert: "Fruta",
      drink: "Suco de fruta"
    },
    {
      day: "Quinta-Feira",
      mainDish: "Peixe frito",
      altOption: "Frango xadrez",
      vegetarianOption: "Berinjela recheada",
      sides: ["Baião", "", "Macarrão"],
      garnish: ["Salada", "Farinha"],
      dessert: "Paçoca",
      drink: "Suco de fruta"
    },
    {
      day: "Sexta-Feira",
      mainDish: "FERIADO",
      altOption: "",
      vegetarianOption: "",
      sides: ["", "", ""],
      garnish: ["", ""],
      dessert: "",
      drink: ""
    }
  ]
};
