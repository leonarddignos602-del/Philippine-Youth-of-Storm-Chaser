 const team = {
  regional_leader: [
    {
      name: "Marco Polo Ibañez",
      region: "Luzon",
      occupation: "Weather Specialist & Storm Chaser at DOST PAGASA",
      area: "NCR",
      image: "marco.webp"
    },
    {
      name: "Charles Xavier Galdones",
      region: "Visayas",
      area: "Central Visayas",
      image: "charles.webp"
    },
    { name: "LJ Deluvio", region: "Mindanao", area: "Caraga", image: "lj.webp" },
  ],
  other_member: [
    {
      luzon: [
        {
          name: "Alistair Clark Sanglitan",
          area: "Calabarzon",
          image: "alistair.webp"
        },
        { 
          name: "Claine John Dizon", 
          area: "Cagayan Valley",
          image: "claine.webp"
        },
        { 
          name: "David Jhun Carpiso",
          area: "Calabarzon"
        },
        {
          name: "Enrique Christian Bustamante",
          area: "Calabarzon",
        },
        {
          name: "Keon Consigna",
          area: "NCR",
          image: "keon.webp"
        },
        {
          name: "Leonard Dignos",
          area: "Calabarzon",
          image: "leonard.webp"
        }, {
          name: "Zeid Constantino",
          area: "Cagayan Valley",
          src: "zeid.webp"
        }
      ],
    },
    {
      visayas: [
        {
          name: "Dibbon Luis Carin",
          area: "Central Visayas",
          image: "dibbon.webp"
        },
        {
          name: "Gavin Zeus Pepito",
          area: "Central Visayas",
          image: "gavin.webp"
        },
        {
          name: "Jan Ray Maniel",
          area: "Central Visayas"
        },
        {
          name: "Jim Emmanuel Formentera",
          area: "Central Visayas"
        },
        {
          name: "Ken Jearim Nepomuceno",
          area: "Central Visayas",
        },
        {
          name: "Kent Lloyd Heredia",
          area: "Central Visayas",
        }
      ],
    },
    {
      mindanao: [
        {
          name: "Aaron Gonzales",
          area: "Zamboanga Peninsula"
        },
        {
          name: "Daniel Justine Tarranza",
          area: "Libungan, Cotabato",
          image: "daniel.webp"
        },
        {
          name: "Elton Jade",
          area: "Zamboanga Peninsula"
        },
        {
          name: "Gabriel Galupo",
          area: "Davao Region",
        },
        {
          name: "Gemrick Saraniogon",
          area: "Zamboanga Peninsula",
          image: "gemrick.webp",
          status: "Temporary Leave"
        },
        {
          name: "Jacob Adlao",
          area: "Zamboanga Peninsula"
        },
        {
          name: "Jansen Langit",
          area: "Caraga",
          image: "jansen.webp"
        },
        {
          name: "Jireh Adlao",
          area: "Zamboanga Peninsula"
        },
        {
          name: "Jolex Langit",
          area: "Caraga",
          image: "jolex.webp"
        },
        {
          name: "Kreza Mercader",
          area: "Zamboanga Peninsula"
        },
        {
          name: "Liveby Mondejar",
          area: "Davao Region"
        },
        {
          name: "Mac Henry Española",
          area: "Caraga"
        },
        {
          name: "Patrick Griffin Pepito",
          area: "Zamboanga Peninsula"
        },
        {
          name: "Ryden Soriso",
          area: "Caraga",
          image: "ryden.webp"
        },
        {
          name: "Vince Caga",
          area: "Caraga",
          image: "vince.webp"
        },
       {
        name: "Xavier Jace S. Divinagracia",
        area: "Zamboanga Peninsula",
        image: "xavier.webp"
       },
        {
          name: "Zaq Villanueva",
          area: "Caraga",
          image: "zaq.webp"
        },
      ],
    },
  ],
};

let teammateName = [
  ...team.regional_leader.map(l => l.name),
];
const region = ["luzon", "visayas", "mindanao"];
team.other_member.forEach((t,i) => t[region[i]].forEach(m => teammateName = [...teammateName, m.name]));

export {teammateName, team};
