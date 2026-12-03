/**
 * Datos de Cascanuez para la demo (fuente: INFO.md del equipo, carta de 15 páginas publicada en Deliver Cajamarca, 3-dic-2026).
 * Nada inventado: lo no verificado va como «Por confirmar» o «Consultar».
 * Razón social y RUC del pie son ficticios (datos de ejemplo), por pedido de Frank.
 */
export const NEGOCIO = {
  nombre: 'Cascanuez',
  lema: 'Café · pastelería · salón de té',
  direccion: 'Jr. Amalia Puga 554',
  ciudad: 'Cajamarca',
  coords: '−7.15611 · −78.51842',
  telefono: '076 366089',
  deliver: 'https://www.delivercaj.com/cascanuez',
  rappi: 'https://www.rappi.com.pe/restaurantes/110341-cascanuez',
  facebook: 'https://www.facebook.com/cascanuezcajamarca',
  mapa: 'https://www.google.com/maps/search/?api=1&query=-7.15611,-78.51842',
  demoUrl: 'https://frank-abanto.pages.dev/',
  razonSocial: 'Casa de Infusiones Servicios S.A.C.',
  ruc: '20000000003',
};

export const PRECIO = { chica: 14, grande: 22 } as const;
export type Tamano = keyof typeof PRECIO;
export const soles = (n: number) => `S/\u2009${n}`;

/** Familias deducidas de los ingredientes publicados: guía orientativa, no clasificación del local. */
export const FAMILIAS = ['Con té', 'Floral', 'Frutal y cítrico', 'Especiado', 'Andino'] as const;
export type Familia = (typeof FAMILIAS)[number];

export type Infusion = { n: number; nombre: string; ingredientes: string; familias: Familia[]; slug: string };

const RAW: [string, string, Familia[]][] = [
  ['Estela Anís', 'Anís, anís estrella, flores de aciano', ['Especiado', 'Floral']],
  ['Manzanilla Adorada', 'Flor de manzanilla, flores de aciano', ['Floral']],
  ['Aurora de Menta', 'Menta, flor blanca, altea', ['Floral']],
  ['Hierba Luisa Radiante', 'Hierba luisa, cáscara de naranja, botón de oro', ['Andino', 'Frutal y cítrico', 'Floral']],
  ['Cedrón del Monte', 'Hojas de cedrón, flor blanca, rosas', ['Andino', 'Floral']],
  ['Coca de Altar', 'Hojas de coca, cedrón, altea', ['Andino']],
  ['Armonía del Cielo', 'Toronjil, milenrama, pimpinela, manzanilla, limón, aciano', ['Floral', 'Frutal y cítrico']],
  ['Muña Celestial', 'Muña, hierba buena, mejorana, anís, naranja, rosas', ['Andino', 'Especiado', 'Floral', 'Frutal y cítrico']],
  ['Templo del Sol', 'Té verde, flores de aciano', ['Con té', 'Floral']],
  ['Diosa Primavera', 'Hibisco, aciano, rosas, altea, manzanilla', ['Floral']],
  ['Divina Amazona', 'Hojas de canela, té verde, cola de caballo, jengibre con piña, aceite de lima', ['Con té', 'Especiado', 'Frutal y cítrico']],
  ['Chai de los Apus', 'Té negro, limón, flores de cártamo, bergamota', ['Con té', 'Frutal y cítrico']],
  ['Blanco Amanecer', 'Té blanco, rosas', ['Con té', 'Floral']],
  ['Cordillera Escarlata', 'Piña, hibisco, manzana, flores de sauco', ['Frutal y cítrico', 'Floral']],
  ['Rooibos del Eden', 'Anís estrella, lúcuma, botón de oro, anís', ['Especiado', 'Andino']],
  ['Selva Sagrada', 'Té verde, membrillo, manzana, limón, aciano', ['Con té', 'Frutal y cítrico']],
  ['Atardecer Tropical', 'Naranja, aguaymanto, anís, mango, piña, flor de caléndula, cártamo', ['Frutal y cítrico', 'Andino', 'Especiado']],
  ['Amor de Cacao', 'Cáscara de cacao, nibs de chocolate, toffee, canela, clavo de olor, flores', ['Especiado']],
  ['Eterno Deseo', 'Té negro, fresas, sauco, hibisco, clavo de olor, flor de sauco', ['Con té', 'Frutal y cítrico', 'Especiado']],
  ['Caricia Silvestre', 'Anís, cedrón, yacón, piña, botón de oro', ['Andino', 'Especiado', 'Frutal y cítrico']],
  ['Delirio de Amor', 'Cedrón, hibisco, fresa, cártamo', ['Andino', 'Floral', 'Frutal y cítrico']],
  ['Dulzura de Lúcuma', 'Lúcuma, anís estrella, anís, botón de oro', ['Andino', 'Especiado']],
  ['Bendito Emoliente', 'Cebada, cola de caballo, linaza, flor blanca, piña, boldo, uña de gato, chía', ['Andino']],
];

export const slugify = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const INFUSIONES: Infusion[] = RAW.map(([nombre, ingredientes, familias], i) => ({
  n: i + 1, nombre, ingredientes, familias, slug: slugify(nombre),
}));
export const CUENTA: Record<Familia, number> = Object.fromEntries(
  FAMILIAS.map((f) => [f, INFUSIONES.filter((i) => i.familias.includes(f)).length]),
) as Record<Familia, number>;
export const num2 = (n: number) => String(n).padStart(2, '0');

/* ---------- La carta (precios de la carta publicada en Deliver Cajamarca) ---------- */
export type Fila = { nombre: string; precio: string; detalle?: string };
export type Grupo = { titulo: string; filas: Fila[]; nota?: string };
const f = (nombre: string, precio: string, detalle?: string): Fila => ({ nombre, precio, detalle });

export const DESAYUNOS: Grupo = { titulo: 'Desayunos', filas: [
  f('Americano', 'S/ 26', 'Huevos con jamón o tocino, tostadas, cake, jugo de piña, papaya o mixto y café'),
  f('Continental', 'S/ 22', 'Tostadas con mantequilla y mermelada, cake, jugo de piña, papaya, naranja o mixto, café o infusión'),
] };
export const DESAYUNOS_M: Grupo = { titulo: 'Desayunos', filas: [
  f('Americano', 'S/ 26', 'Huevos con jamón o tocino, tostadas, cake, jugo y café'),
  f('Continental', 'S/ 22', 'Tostadas, mantequilla y mermelada, cake, jugo, café o infusión'),
] };
export const CHOCOLATE: Grupo = { titulo: 'Chocolate caliente', filas: [
  f('El de la casa', 'S/ 16', 'Chocolate caliente con mezcla de especias y leche'),
  f('Choco C', 'S/ 17', 'El de la casa, con marshmallow o crema'),
] };
export const CHOCOLATE_M: Grupo = { titulo: 'Chocolate caliente', filas: [
  f('El de la casa', 'S/ 16', 'Con mezcla de especias y leche'),
  f('Choco C', 'S/ 17', 'Con marshmallow o crema'),
] };
export const CAFE: Grupo = { titulo: 'Café', filas: [
  f('Americano', 'S/ 8'), f('Pasado', 'S/ 7'), f('Espresso', 'S/ 7'), f('Espresso cortado', 'S/ 9'),
  f('Capuccino', 'S/ 16'), f('Mocaccino', 'S/ 14'), f('Affogato', 'S/ 17'),
] };

export const POSTRES_TEMPORADA: Fila[] = [f('Cheese cake cascanuez', 'S/ 19'), f('Crep roll mango', 'S/ 13'), f('T. profiterol chocolate', 'S/ 13')];
export const VITRINA_RESENAS = ['Pie de pecanas', 'Torta de piña', 'Tres leches', 'Tarta de coco', 'Cheesecake de trufa'];

/** 12 pestañas de «La carta». Cada hoja: columna izquierda y derecha. */
export const CARTA: { id: string; tab: string; izq: Grupo[]; der: Grupo[] }[] = [
  { id: 'temporada', tab: 'Temporada',
    izq: [
      { titulo: 'Sándwiches de temporada', filas: [f('S Danger dog', 'S/ 16'), f('S milanesa de lomo al queso', 'S/ 20'), f('Wrap de pavo', 'S/ 19')] },
      { titulo: 'Fondos', filas: [f('Pierna a la plancha', 'S/ 29', 'Con puré de la casa y arroz'), f('Spaghetti con ragú de verduras', 'S/ 30', 'Con pollo crunch')] },
    ],
    der: [
      { titulo: 'Postres', filas: POSTRES_TEMPORADA },
      { titulo: 'Bebidas', filas: [f('Batido tropical', 'S/ 15'), f('Chocofrozen de la casa', 'S/ 16'), f('Vino especiado de la casa', 'S/ 17', 'Caliente')] },
    ] },
  { id: 'desayunos', tab: 'Desayunos', izq: [DESAYUNOS], der: [CHOCOLATE] },
  { id: 'cafe', tab: 'Café', izq: [{ titulo: 'Café', filas: CAFE.filas.slice(0, 4) }], der: [{ titulo: 'Con leche y postre', filas: CAFE.filas.slice(4) }] },
  { id: 'infusiones', tab: 'Infusiones',
    izq: [{ titulo: 'Tetera', filas: [f('Tetera chica', 'S/ 14', 'Precio único para las 23 mezclas'), f('Tetera grande', 'S/ 22', 'Precio único para las 23 mezclas')] }],
    der: [{ titulo: 'Las 23 mezclas', filas: [], nota: 'Estela Anís, Manzanilla Adorada, Aurora de Menta, Hierba Luisa Radiante, Cedrón del Monte, Coca de Altar, Armonía del Cielo, Muña Celestial, Templo del Sol, Diosa Primavera, Divina Amazona, Chai de los Apus, Blanco Amanecer, Cordillera Escarlata, Rooibos del Eden, Selva Sagrada, Atardecer Tropical, Amor de Cacao, Eterno Deseo, Caricia Silvestre, Delirio de Amor, Dulzura de Lúcuma y Bendito Emoliente. Elige la tuya en el Jardín de infusiones.' }] },
  { id: 'jugos', tab: 'Jugos',
    izq: [{ titulo: 'Jugos', filas: [f('Limonada', 'S/ 8'), f('Naranjada', 'S/ 8'), f('Fresa', 'S/ 11'), f('Granadilla', 'S/ 15'), f('Naranja, durazno o tuna', 'S/ 13'), f('Piña, papaya o melón', 'S/ 10')] }],
    der: [{ titulo: 'Mezclas', filas: [f('Mixto o mandarina', 'S/ 10'), f('Mango o maracuyá', 'S/ 10'), f('Citrus Punch', 'S/ 15'), f('Red Blossom', 'S/ 15'), f('Especial', 'S/ 13')] }] },
  { id: 'batidos', tab: 'Batidos',
    izq: [{ titulo: 'Batidos', filas: [f('Colorado', 'S/ 13', 'Fresa, plátano, naranja'), f('Sensación', 'S/ 15', 'Lúcuma, fresa'), f('Tropical', 'S/ 15', 'Mango, piña, coco'), f('Chirimix', 'S/ 15', 'Chirimoya, piña, maracuyá'), f('Bali', 'S/ 11', 'Mango, plátano')] }],
    der: [{ titulo: 'Bebidas', filas: [f('Agua', 'S/ 4'), f('Gaseosa', 'S/ 4'), f('Gaseosa 500 ml', 'S/ 7'), f('Chicha morada', 'S/ 8')] }] },
  { id: 'sandwiches', tab: 'Sándwiches',
    izq: [{ titulo: 'Clásicos', filas: [f('Pollo', 'S/ 15'), f('Pollo con queso', 'S/ 17'), f('Pollo con durazno', 'S/ 17'), f('Pavo', 'S/ 20'), f('Mixto', 'S/ 16'), f('Mixto completo', 'S/ 19'), f('Asado', 'S/ 18'), f('Jamón de casa', 'S/ 19'), f('Triple clásico', 'S/ 17'), f('Triple pollo', 'S/ 18')] }],
    der: [{ titulo: 'De la casa', filas: [f('De la casa', 'S/ 24'), f('Caprese', 'S/ 13'), f('Caprese Cascanuez', 'S/ 20'), f('A la francesa', 'S/ 20'), f('Chicken BBQ', 'S/ 20'), f('Chicharrón de cerdo', 'S/ 20'), f('A la florentina', 'S/ 20'), f('Lomito criollo', 'S/ 24'), f('Club Cascanuez', 'S/ 33')] }] },
  { id: 'burgers', tab: 'Burgers',
    izq: [{ titulo: 'Burgers', nota: 'De carne o de pollo.', filas: [f('Clásica', 'S/ 19'), f('Royal', 'S/ 21'), f('Americana', 'S/ 21'), f('Gourmet', 'S/ 26')] }],
    der: [{ titulo: 'Omelette', filas: [f('Jamón y queso', 'S/ 22'), f('Vegetariano', 'S/ 19')] }] },
  { id: 'wraplette', tab: 'Wraplette y kids',
    izq: [{ titulo: 'Wraplette', filas: [f('Pollo a la florentina', 'S/ 26'), f('Jamón en salsa rosa', 'S/ 25'), f('Pollo al pastor', 'S/ 26'), f('Chicken BBQ Ranch', 'S/ 26')] }],
    der: [{ titulo: 'Kids', filas: [f('Linguini a lo Alfredo', 'S/ 31'), f('Mac & Cheese', 'S/ 31')] }] },
  { id: 'piqueos', tab: 'Piqueos y sopas',
    izq: [{ titulo: 'Piqueos', filas: [f('Chicharrón de pollo', 'S/ 33'), f('Alitas Diabla o BBQ', 'S/ 38'), f('Humita', 'S/ 8,50'), f('Humita con queso', 'S/ 10'), f('Salchipapa', 'S/ 22'), f('Salchipapa XXL', 'S/ 27', 'Salchicha, chorizo, tocino y huevo'), f('Tequeños', 'S/ 20', 'Rellenos de queso, con guacamole')] }],
    der: [{ titulo: 'Sopas', filas: [f('Dieta de pollo', 'S/ 24'), f('Crema de temporada', 'S/ 20')] }] },
  { id: 'especialidades', tab: 'Especialidades',
    izq: [{ titulo: 'Lomo', nota: 'Con 2 guarniciones a elegir.', filas: [f('A la plancha', 'S/ 46'), f('En salsa de champiñones', 'S/ 48'), f('A la pimienta', 'S/ 48'), f('A la parmesana', 'S/ 49'), f('Al queso y chimichurri', 'S/ 48'), f('Saltado con arroz', 'S/ 42'), f('Milanesa', 'S/ 46')] }],
    der: [{ titulo: 'Pollo', nota: 'Con 2 guarniciones a elegir.', filas: [f('A la plancha', 'S/ 35'), f('Pechuga BBQ', 'S/ 37'), f('A la naranja', 'S/ 36'), f('Saltado con arroz', 'S/ 33'), f('Milanesa', 'S/ 35'), f('Filete de pierna a la plancha', 'S/ 30')] }] },
  { id: 'nonna', tab: 'De la nonna',
    izq: [{ titulo: 'De la nonna', filas: [f('Lasagna de carne', 'S/ 33', 'Con pan al ajo')] }],
    der: [{ titulo: 'Guarniciones', filas: [f('Papas fritas', 'S/ 14'), f('Papa amarilla frita', 'S/ 16'), f('Camote frito', 'S/ 14'), f('Arroz', 'S/ 8'), f('Ensalada mixta', 'S/ 25'), f('Verduras salteadas', 'S/ 22')] }] },
];
