export interface Dish {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  precio: string;
}

export interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

export const DEFAULT_MENU_DATA: Category[] = [
  {
    id: "platos-marinos",
    nombre: "Platos Marinos",
    items: [
      {
        nombre: "Ceviche Mixto",
        descripcion: "Ceviche preparado con tollo y mariscos.",
        precio: "Personal: S/.35.00 | Fuente: S/.45.00 | Familiar: S/.55.00",
        imagen: ""
      },
      {
        nombre: "Ceviche Mixto Especial",
        descripcion: "Ceviche preparado con tollo, mariscos y chicharrón de tollo.",
        precio: "Personal: S/.45.00 | Fuente: S/.55.00 | Familiar: S/.65.00",
        imagen: ""
      },
      {
        nombre: "Ceviche Carretillero",
        descripcion: "Ceviche preparado con tollo, mariscos y chicharrón de pota.",
        precio: "Personal: S/.45.00 | Fuente: S/.55.00 | Familiar: S/.65.00",
        imagen: ""
      },
      {
        nombre: "Ceviche de Pescado",
        descripcion: "Ceviche preparado con tollo y acompañado con las guarniciones tradicionales.",
        precio: "Personal: S/.35.00 | Fuente: S/.45.00 | Familiar: S/.55.00",
        imagen: ""
      },
      {
        nombre: "Leche de Tigre",
        descripcion: "Preparación cítrica y concentrada elaborada con tollo y la base del ceviche.",
        precio: "Personal: S/.20.00",
        imagen: ""
      },
      {
        nombre: "Parihuela",
        descripcion: "Sopa marina concentrada preparada con cabrilla y mariscos.",
        precio: "Personal: S/.35.00 | Fuente: S/.45.00 | Familiar: S/.55.00",
        imagen: ""
      },
      {
        nombre: "Sudado Tradicional",
        descripcion: "Cabrilla cocinada en un jugo concentrado y sazonado al estilo tradicional.",
        precio: "Personal: S/.30.00 | Fuente: S/.40.00 | Familiar: S/.50.00",
        imagen: ""
      },
      {
        nombre: "Sudado Mixto",
        descripcion: "Sudado preparado con cabrilla y una selección de mariscos.",
        precio: "Personal: S/.35.00 | Fuente: S/.45.00 | Familiar: S/.55.00",
        imagen: ""
      },
      {
        nombre: "Chupe de Camarones",
        descripcion: "Chupe cremoso y sustancioso preparado con camarones.",
        precio: "Personal: S/.30.00",
        imagen: ""
      },
      {
        nombre: "Chupe de Pescado",
        descripcion: "Chupe preparado con pescado. La carta no detalla la variedad utilizada.",
        precio: "Personal: S/.30.00",
        imagen: ""
      },
      {
        nombre: "Chupe de Mariscos",
        descripcion: "Chupe cremoso preparado con una selección de mariscos.",
        precio: "Personal: S/.30.00",
        imagen: ""
      },
      {
        nombre: "Arroz con Mariscos",
        descripcion: "Arroz sazonado y preparado con una selección de mariscos.",
        precio: "Personal: S/.25.00 | Fuente: S/.35.00 | Familiar: S/.45.00",
        imagen: ""
      },
      {
        nombre: "Arroz con Langostino",
        descripcion: "Arroz sazonado y preparado con langostinos.",
        precio: "Personal: S/.25.00 | Fuente: S/.35.00 | Familiar: S/.45.00",
        imagen: ""
      },
      {
        nombre: "Pescado a lo Macho",
        descripcion: "Pescado servido con preparación a lo macho.",
        precio: "Personal: S/.25.00",
        imagen: ""
      }
    ]
  },
  {
    id: "chicharrones-y-jaleas",
    nombre: "Chicharrones y Jaleas",
    items: [
      {
        nombre: "Chicharrón de Pescado",
        descripcion: "Trozos de tollo sazonados y fritos hasta quedar crocantes, acompañados con yucas fritas.",
        precio: "Personal: S/.25.00 | Fuente: S/.35.00 | Familiar: S/.45.00",
        imagen: ""
      },
      {
        nombre: "Chicharrón Mixto",
        descripcion: "Fritura crocante de tollo y mariscos, acompañada con yucas fritas.",
        precio: "Personal: S/.35.00 | Fuente: S/.45.00 | Familiar: S/.55.00",
        imagen: ""
      },
      {
        nombre: "Jalea",
        descripcion: "Fritura marina preparada con cabrilla y mariscos apanados.",
        precio: "Fuente: S/.35.00 | Familiar: S/.45.00",
        imagen: ""
      }
    ]
  },
  {
    id: "trios-duos-y-rondas",
    nombre: "Tríos, Dúos y Rondas",
    items: [
      {
        nombre: "Trío Marino",
        descripcion: "Combinación de ceviche, arroz con mariscos y chicharrón.",
        precio: "S/.50.00",
        imagen: ""
      },
      {
        nombre: "Trío Norteño",
        descripcion: "Combinación de arroz con pato, cabrito y carne seca.",
        precio: "S/.50.00",
        imagen: ""
      },
      {
        nombre: "Dúo Marino",
        descripcion: "Permite escoger entre ceviche con chicharrón, ceviche con arroz con mariscos o arroz con mariscos con chicharrón.",
        precio: "S/.40.00",
        imagen: ""
      },
      {
        nombre: "Dúo Norteño",
        descripcion: "Combinación de arroz con pato y cabrito.",
        precio: "S/.40.00",
        imagen: ""
      },
      {
        nombre: "Ronda Norteña",
        descripcion: "Combinación de arroz con pato, cabrito, carne seca y ceviche.",
        precio: "S/.65.00",
        imagen: ""
      },
      {
        nombre: "Ronda Marina",
        descripcion: "Combinación de ceviche, arroz con mariscos, chicharrón y chaufa de mariscos.",
        precio: "S/.65.00",
        imagen: ""
      }
    ]
  },
  {
    id: "platos-selvaticos",
    nombre: "Platos Selváticos",
    items: [
      {
        nombre: "Tacacho con Cecina",
        descripcion: "Plato amazónico preparado con tacacho de plátano y cecina.",
        precio: "S/.35.00",
        imagen: ""
      },
      {
        nombre: "Cecina Mixta",
        descripcion: "Preparación selvática de cecina mixta especial.",
        precio: "S/.45.00",
        imagen: ""
      }
    ]
  },
  {
    id: "guarniciones",
    nombre: "Guarniciones",
    items: [
      {
        nombre: "Yuca Frita",
        descripcion: "Porción adicional de yuca frita.",
        precio: "S/.6.00",
        imagen: ""
      },
      {
        nombre: "Papa Frita",
        descripcion: "Porción adicional de papas fritas.",
        precio: "S/.6.00",
        imagen: ""
      },
      {
        nombre: "Choclo",
        descripcion: "Porción adicional de choclo.",
        precio: "S/.5.00",
        imagen: ""
      },
      {
        nombre: "Arroz",
        descripcion: "Porción adicional de arroz.",
        precio: "S/.5.00",
        imagen: ""
      },
      {
        nombre: "Yuca con Camote",
        descripcion: "Porción adicional combinada de yuca y camote.",
        precio: "S/.4.00",
        imagen: ""
      }
    ]
  },
  {
    id: "chaufas",
    nombre: "Chaufas",
    items: [
      {
        nombre: "Chaufa de Pollo",
        descripcion: "Arroz chaufa salteado con pollo y sazón oriental.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Chaufa de Langostinos",
        descripcion: "Arroz chaufa salteado con langostinos.",
        precio: "S/.25.00",
        imagen: ""
      },
      {
        nombre: "Chaufa de Mariscos",
        descripcion: "Arroz chaufa salteado con una selección de mariscos.",
        precio: "S/.25.00",
        imagen: ""
      },
      {
        nombre: "Chaufa de Carne",
        descripcion: "Arroz chaufa salteado con carne.",
        precio: "S/.25.00",
        imagen: ""
      },
      {
        nombre: "Chaufa Mar y Tierra",
        descripcion: "Arroz chaufa que combina ingredientes marinos y carnes.",
        precio: "S/.30.00",
        imagen: ""
      }
    ]
  },
  {
    id: "platos-criollos-a-la-carta",
    nombre: "Platos Criollos a la Carta",
    items: [
      {
        nombre: "Saltado de Lomo Fino",
        descripcion: "Lomo fino salteado con cebolla, tomate y sazón criolla.",
        precio: "S/.30.00",
        imagen: ""
      },
      {
        nombre: "Saltado de Pollo",
        descripcion: "Pollo salteado con cebolla, tomate y sazón criolla.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Saltado Mar y Tierra",
        descripcion: "Saltado que combina ingredientes marinos y carne.",
        precio: "S/.30.00",
        imagen: ""
      },
      {
        nombre: "Pollo Frito",
        descripcion: "Pollo sazonado y frito crujiente.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Pollo a la Plancha",
        descripcion: "Pollo sazonado y cocinado a la plancha.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Carne Seca Personal",
        descripcion: "Porción personal de carne seca tradicional.",
        precio: "S/.30.00",
        imagen: ""
      },
      {
        nombre: "Carne Seca Fuente",
        descripcion: "Fuente de carne seca para compartir.",
        precio: "S/.50.00",
        imagen: ""
      },
      {
        nombre: "Chicharrón de Pollo",
        descripcion: "Trozos de pollo sazonados y fritos hasta quedar dorados y crocantes.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Arroz con Pato",
        descripcion: "Arroz verde preparado con pato y sazón norteña.",
        precio: "S/.30.00",
        imagen: ""
      },
      {
        nombre: "Seco de Pato",
        descripcion: "Pato preparado en una salsa de seco con sazón tradicional.",
        precio: "S/.30.00",
        imagen: ""
      },
      {
        nombre: "Seco de Cabrito",
        descripcion: "Cabrito cocinado lentamente en salsa de seco al estilo norteño.",
        precio: "S/.30.00",
        imagen: ""
      },
      {
        nombre: "Pescado Frito",
        descripcion: "Pescado sazonado y frito.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Cuy con Papas",
        descripcion: "Cuy entero acompañado con papas.",
        precio: "S/.70.00",
        imagen: ""
      },
      {
        nombre: "Medio Cuy con Papas",
        descripcion: "Media porción de cuy acompañada con papas.",
        precio: "S/.35.00",
        imagen: ""
      },
      {
        nombre: "Un Cuarto de Cuy con Papas",
        descripcion: "Un cuarto de cuy acompañado con papas.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Chicharrón de Chancho",
        descripcion: "Carne de chancho frita hasta obtener una textura dorada y crocante.",
        precio: "S/.25.00",
        imagen: ""
      },
      {
        nombre: "Tacu Tacu con Lomo Saltado",
        descripcion: "Tacu tacu acompañado con lomo saltado.",
        precio: "S/.35.00",
        imagen: ""
      }
    ]
  },
  {
    id: "bebidas-en-jarra",
    nombre: "Bebidas en Jarra",
    items: [
      {
        nombre: "Chicha de Jora - 1 litro",
        descripcion: "Jarra de un litro de bebida tradicional fermentada de maíz.",
        precio: "S/.8.00",
        imagen: ""
      },
      {
        nombre: "Chicha Morada - 1 litro",
        descripcion: "Jarra de un litro de chicha morada.",
        precio: "S/.15.00",
        imagen: ""
      },
      {
        nombre: "Limonada Frozen - 1 litro",
        descripcion: "Jarra de un litro de limonada con textura frozen.",
        precio: "S/.15.00",
        imagen: ""
      }
    ]
  },
  {
    id: "bebidas-gasificadas",
    nombre: "Bebidas Gasificadas",
    items: [
      {
        nombre: "Coca-Cola o Inca Kola - 500 ml",
        descripcion: "Gaseosa Coca-Cola o Inca Kola en presentación de 500 mililitros.",
        precio: "S/.4.00",
        imagen: ""
      },
      {
        nombre: "Coca-Cola o Inca Kola - 625 ml",
        descripcion: "Gaseosa Coca-Cola o Inca Kola en presentación de 625 mililitros.",
        precio: "S/.6.00",
        imagen: ""
      },
      {
        nombre: "Coca-Cola o Inca Kola - 1 litro",
        descripcion: "Gaseosa Coca-Cola o Inca Kola en botella de un litro.",
        precio: "S/.8.00",
        imagen: ""
      },
      {
        nombre: "Coca-Cola o Inca Kola - 1.5 litros",
        descripcion: "Gaseosa Coca-Cola o Inca Kola en botella de un litro y medio.",
        precio: "S/.10.00",
        imagen: ""
      },
      {
        nombre: "Coca-Cola o Inca Kola - 2 litros",
        descripcion: "Gaseosa Coca-Cola o Inca Kola en botella de dos litros.",
        precio: "S/.12.00",
        imagen: ""
      },
      {
        nombre: "Coca-Cola o Inca Kola - 2.5 litros",
        descripcion: "Gaseosa Coca-Cola o Inca Kola en botella de dos litros y medio.",
        precio: "S/.14.00",
        imagen: ""
      },
      {
        nombre: "Coca-Cola o Inca Kola - 3 litros",
        descripcion: "Gaseosa Coca-Cola o Inca Kola en botella de tres litros.",
        precio: "S/.16.00",
        imagen: ""
      },
      {
        nombre: "Pepsi - 500 ml",
        descripcion: "Gaseosa Pepsi en presentación de 500 mililitros.",
        precio: "S/.3.00",
        imagen: ""
      },
      {
        nombre: "Pepsi - 1 litro",
        descripcion: "Gaseosa Pepsi en botella de un litro.",
        precio: "S/.6.00",
        imagen: ""
      },
      {
        nombre: "Pepsi - 1.5 litros",
        descripcion: "Gaseosa Pepsi en botella de un litro y medio.",
        precio: "S/.8.00",
        imagen: ""
      },
      {
        nombre: "Pepsi - 3 litros",
        descripcion: "Gaseosa Pepsi en botella de tres litros.",
        precio: "S/.13.00",
        imagen: ""
      },
      {
        nombre: "Sporade",
        descripcion: "Bebida rehidratante Sporade.",
        precio: "S/.3.00",
        imagen: ""
      },
      {
        nombre: "Powerade",
        descripcion: "Bebida rehidratante Powerade.",
        precio: "S/.3.00",
        imagen: ""
      },
      {
        nombre: "Guaraná",
        descripcion: "Bebida gaseosa sabor guaraná.",
        precio: "S/.2.50",
        imagen: ""
      },
      {
        nombre: "Agua Mineral - 500 ml",
        descripcion: "Botella de agua mineral de 500 mililitros.",
        precio: "S/.2.50",
        imagen: ""
      }
    ]
  },
  {
    id: "cervezas",
    nombre: "Cervezas",
    items: [
      {
        nombre: "Cristal",
        descripcion: "Cerveza Cristal.",
        precio: "S/.9.50",
        imagen: ""
      },
      {
        nombre: "Pilsen Callao",
        descripcion: "Cerveza Pilsen Callao.",
        precio: "S/.10.00",
        imagen: ""
      },
      {
        nombre: "Pilsen Pequeña",
        descripcion: "Cerveza Pilsen en presentación pequeña.",
        precio: "S/.5.00",
        imagen: ""
      },
      {
        nombre: "Pilsen en Lata",
        descripcion: "Cerveza Pilsen en presentación de lata.",
        precio: "S/.5.00",
        imagen: ""
      },
      {
        nombre: "Cusqueña Malta",
        descripcion: "Cerveza Cusqueña en variedad Malta.",
        precio: "S/.11.00",
        imagen: ""
      },
      {
        nombre: "Cusqueña Malta Pequeña",
        descripcion: "Cerveza Cusqueña Malta en presentación pequeña.",
        precio: "S/.5.00",
        imagen: ""
      },
      {
        nombre: "Cusqueña Trigo",
        descripcion: "Cerveza Cusqueña en variedad Trigo.",
        precio: "S/.11.00",
        imagen: ""
      },
      {
        nombre: "Cusqueña Trigo Pequeña",
        descripcion: "Cerveza Cusqueña Trigo en presentación pequeña.",
        precio: "S/.5.00",
        imagen: ""
      },
      {
        nombre: "Corona",
        descripcion: "Cerveza Corona.",
        precio: "S/.7.00",
        imagen: ""
      }
    ]
  },
  {
    id: "vinos-y-licores",
    nombre: "Vinos y Licores",
    items: [
      {
        nombre: "Queirolo Rosé",
        descripcion: "Vino rosé de la marca Queirolo.",
        precio: "S/.25.00",
        imagen: ""
      },
      {
        nombre: "Queirolo Borgoña",
        descripcion: "Vino Borgoña de la marca Queirolo.",
        precio: "S/.25.00",
        imagen: ""
      },
      {
        nombre: "Tabernero Rosé",
        descripcion: "Vino rosé de la marca Tabernero.",
        precio: "S/.25.00",
        imagen: ""
      },
      {
        nombre: "Tabernero Borgoña",
        descripcion: "Vino Borgoña de la marca Tabernero.",
        precio: "S/.25.00",
        imagen: ""
      },
      {
        nombre: "Ecopello Semiseco",
        descripcion: "Vino semiseco de la marca Ecopello.",
        precio: "S/.23.00",
        imagen: ""
      },
      {
        nombre: "Los Reyes Semiseco",
        descripcion: "Vino semiseco de la marca Los Reyes.",
        precio: "S/.23.00",
        imagen: ""
      },
      {
        nombre: "Mike's Vodka",
        descripcion: "Bebida preparada a base de vodka.",
        precio: "S/.6.00",
        imagen: ""
      },
      {
        nombre: "Ron Cabo Blanco",
        descripcion: "Ron de la marca Cabo Blanco.",
        precio: "S/.30.00",
        imagen: ""
      },
      {
        nombre: "Ron Cartavio Black o Blanco",
        descripcion: "Ron Cartavio disponible en las variedades Black o Blanco.",
        precio: "S/.30.00",
        imagen: ""
      },
      {
        nombre: "Aguardiente de Maracuyá",
        descripcion: "Aguardiente sabor maracuyá.",
        precio: "S/.25.00",
        imagen: ""
      },
      {
        nombre: "Aguardiente de Menta",
        descripcion: "Aguardiente sabor menta.",
        precio: "S/.25.00",
        imagen: ""
      },
      {
        nombre: "Queirolo Acholado",
        descripcion: "Pisco acholado de la marca Queirolo.",
        precio: "S/.30.00",
        imagen: ""
      },
      {
        nombre: "Queirolo Quebranta",
        descripcion: "Pisco Quebranta de la marca Queirolo.",
        precio: "S/.30.00",
        imagen: ""
      },
      {
        nombre: "Aguardiente Cogollo",
        descripcion: "Aguardiente denominado Cogollo.",
        precio: "S/.25.00",
        imagen: ""
      },
      {
        nombre: "Red Label",
        descripcion: "Whisky Johnnie Walker Red Label.",
        precio: "S/.70.00",
        imagen: ""
      },
      {
        nombre: "Black Label",
        descripcion: "Whisky Johnnie Walker Black Label.",
        precio: "S/.120.00",
        imagen: ""
      },
      {
        nombre: "Flor de Caña 4 Años",
        descripcion: "Ron Flor de Caña con cuatro años de añejamiento.",
        precio: "S/.50.00",
        imagen: ""
      },
      {
        nombre: "Russkaya Green Apple",
        descripcion: "Bebida alcohólica Russkaya sabor manzana verde.",
        precio: "S/.30.00",
        imagen: ""
      },
      {
        nombre: "Pisco Vargas",
        descripcion: "Pisco de la marca Vargas.",
        precio: "S/.35.00",
        imagen: ""
      },
      {
        nombre: "Tequila José Cuervo",
        descripcion: "Tequila de la marca José Cuervo.",
        precio: "S/.80.00",
        imagen: ""
      },
      {
        nombre: "Old Times",
        descripcion: "Licor de la marca Old Times.",
        precio: "S/.30.00",
        imagen: ""
      }
    ]
  },
  {
    id: "informacion-del-negocio",
    nombre: "Información del Negocio",
    items: [
      {
        nombre: "Ubicación",
        descripcion: "Diego Ferré Sur 351, Jayanca. ¡Los esperamos para compartir momentos inigualables en familia!",
        precio: "",
        imagen: ""
      }
    ]
  }
];
