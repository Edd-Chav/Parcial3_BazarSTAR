import chaquetaDeMezclilla from "../../assets/chaquetademezclilla.jpg";
import camisetaOversize from "../../assets/camisaoversize.jpg";
import pantalonesCargo from "../../assets/pantalonescargo.jpg";
import sudaderaConCapucha from "../../assets/sudaderaconcapucha.jpg";
import featuredJean from "../../assets/jeanchrome.jpeg";
import featuredHoodie from "../../assets/hodiechrome.jpg";

export const products = [
  {
    id: "1",
    name: "Chaqueta de Mezclilla",
    price: 850,
    image: chaquetaDeMezclilla,
    description:
      "Chaqueta resistente con corte clasico y acabado casual para combinar con outfits de diario.",
    category: "Streetwear",
    accent: "#D97706",
  },
  {
    id: "2",
    name: "Camiseta Oversize",
    price: 350,
    image: camisetaOversize,
    description:
      "Camiseta amplia y comoda, ideal para un look relajado con tela suave y fresca.",
    category: "Basicos",
    accent: "#0F766E",
  },
  {
    id: "3",
    name: "Pantalones Cargo",
    price: 600,
    image: pantalonesCargo,
    description:
      "Pantalones funcionales con bolsillos amplios y ajuste comodo para uso urbano diario.",
    category: "Utility",
    accent: "#475569",
  },
  {
    id: "4",
    name: "Sudadera con Capucha",
    price: 750,
    image: sudaderaConCapucha,
    description:
      "Sudadera abrigadora con capucha y diseno moderno para dias frescos o noches casuales.",
    category: "Outerwear",
    accent: "#BE123C",
  },
  {
    id: "5",
    name: "Jeans ChromeHeart",
    price: 990,
    image: featuredJean,
    description:
      "Jeans de silueta recta con presencia marcada, ideal para looks urbanos de alto contraste.",
    category: "Premium",
    accent: "#1D4ED8",
  },
  {
    id: "6",
    name: "Hoodie ChromeHearts",
    price: 1150,
    image: featuredHoodie,
    description:
      "Hoodie premium con textura suave y fit relajado para elevar cualquier outfit casual.",
    category: "Premium",
    accent: "#7C3AED",
  },
];

export const featuredProducts = products.slice(4, 6);

export const offerCards = [
  {
    id: "offer-1",
    title: "Combo Premium",
    subtitle: "Jeans + Hoodie con envio gratis",
    description:
      "Llevate dos piezas destacadas con estilo urbano y una mejor relacion calidad-precio.",
    color: "#111827",
  },
  {
    id: "offer-2",
    title: "Semana Streetwear",
    subtitle: "Hasta 15% en seleccionados",
    description:
      "Descubre prendas clave para renovar tu closet con una seleccion enfocada en tendencia.",
    color: "#0F766E",
  },
];