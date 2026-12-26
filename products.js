const products = [
  {
    "name": "Perno hexagonal grado 2 con tuerca",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Acabado pulido",
    "page": 2,
    "image": "assets/2-1.webp"
  },
  {
    "name": "Perno carrocero grado 2 con tuerca",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Acabado pulido",
    "page": 2,
    "image": "assets/2-2.webp"
  },
  {
    "name": "Tuerca hexagonal",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Acabado pulido",
    "page": 2,
    "image": "assets/2-3.webp"
  },
  {
    "name": "Arandela plana",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Acabado pulido",
    "page": 2,
    "image": "assets/2-4.webp"
  },
  {
    "name": "Perno hexagonal zincado de grado 2",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Zincado blanco",
    "page": 3,
    "image": "assets/3-1.webp"
  },
  {
    "name": "Tuerca hexagonal zincada",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Zincado blanco",
    "page": 3,
    "image": "assets/3-2.webp"
  },
  {
    "name": "Arandela plana zincada",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Zincado blanco",
    "page": 3,
    "image": "assets/3-3.webp"
  },
  {
    "name": "Arandela de presión zincada",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Zincado blanco",
    "page": 3,
    "image": "assets/3-4.webp"
  },
  {
    "name": "Perno Galvanizado A-325",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Galvanizado",
    "page": 4,
    "image": "assets/4-1.webp"
  },
  {
    "name": "Tuerca galvanizada 2H",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Galvanizado",
    "page": 4,
    "image": "assets/4-2.webp"
  },
  {
    "name": "Arandela plana F436",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Galvanizado",
    "page": 4,
    "image": "assets/4-3.webp"
  },
  {
    "name": "Arandela de presión galvanizada",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Galvanizado",
    "page": 4,
    "image": "assets/4-4.webp"
  },
  {
    "name": "Perno hexagonal UNC grados 5 y 8",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Pernos UNC y UNF",
    "page": 5,
    "image": "assets/5-1.webp"
  },
  {
    "name": "Tuerca UNC de grado 5",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Pernos UNC y UNF",
    "page": 5,
    "image": "assets/5-2.webp"
  },
  {
    "name": "Perno hexagonal UNF grados 5 y 8",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Pernos UNC y UNF",
    "page": 5,
    "image": "assets/5-3.webp"
  },
  {
    "name": "Tuerca UNF grados 5 y 8",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Pernos UNC y UNF",
    "page": 5,
    "image": "assets/5-4.webp"
  },
  {
    "name": "Perno hexagonal 8.8 de rosca normal y fina",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Rosca métrica",
    "page": 6,
    "image": "assets/6-1.webp"
  },
  {
    "name": "Perno hexagonal 10.9",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Rosca métrica",
    "page": 6,
    "image": "assets/6-2.webp"
  },
  {
    "name": "Tuerca métrica 8.8 de rosca normal",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Rosca métrica",
    "page": 6,
    "image": "assets/6-3.webp"
  },
  {
    "name": "Tuerca métrica 8.8 de rosca fina",
    "category": "PERNOS Y CONJUNTOS",
    "section": "Rosca métrica",
    "page": 6,
    "image": "assets/6-4.webp"
  },
  {
    "name": "Perno hexagonal inoxidable A-304",
    "category": "ACERO INOXIDABLE",
    "section": "Pernos inoxidables",
    "page": 7,
    "image": "assets/7-1.webp"
  },
  {
    "name": "Perno hexagonal inoxidable A2-70",
    "category": "ACERO INOXIDABLE",
    "section": "Pernos inoxidables",
    "page": 7,
    "image": "assets/7-2.webp"
  },
  {
    "name": "Perno Allen inoxidable con cabeza",
    "category": "ACERO INOXIDABLE",
    "section": "Pernos inoxidables",
    "page": 7,
    "image": "assets/7-3.webp"
  },
  {
    "name": "Tuerca hexagonal inoxidable",
    "category": "ACERO INOXIDABLE",
    "section": "Tuercas, arandelas y varillas",
    "page": 8,
    "image": "assets/8-1.webp"
  },
  {
    "name": "Arandela plana inoxidable",
    "category": "ACERO INOXIDABLE",
    "section": "Tuercas, arandelas y varillas",
    "page": 8,
    "image": "assets/8-2.webp"
  },
  {
    "name": "Arandela de presión inoxidable",
    "category": "ACERO INOXIDABLE",
    "section": "Tuercas, arandelas y varillas",
    "page": 8,
    "image": "assets/8-3.webp"
  },
  {
    "name": "Varilla roscada inoxidable",
    "category": "ACERO INOXIDABLE",
    "section": "Tuercas, arandelas y varillas",
    "page": 8,
    "image": "assets/8-4.webp"
  },
  {
    "name": "Perno Allen de cabeza cilíndrica UNC",
    "category": "PERNOS ESPECIALES",
    "section": "Pernos Allen",
    "page": 9,
    "image": "assets/9-1.webp"
  },
  {
    "name": "Perno Allen cilíndrico de rosca fina UNF",
    "category": "PERNOS ESPECIALES",
    "section": "Pernos Allen",
    "page": 9,
    "image": "assets/9-2.webp"
  },
  {
    "name": "Perno Allen sin cabeza",
    "category": "PERNOS ESPECIALES",
    "section": "Pernos Allen",
    "page": 9,
    "image": "assets/9-3.webp"
  },
  {
    "name": "Perno Allen de cabeza plana avellanada",
    "category": "PERNOS ESPECIALES",
    "section": "Pernos Allen",
    "page": 9,
    "image": "assets/9-4.webp"
  },
  {
    "name": "Perno con brida",
    "category": "PERNOS ESPECIALES",
    "section": "Pernos con tipo de cabezas",
    "page": 10,
    "image": "assets/10-1.webp"
  },
  {
    "name": "Perno de cabeza francesa",
    "category": "PERNOS ESPECIALES",
    "section": "Pernos con tipo de cabezas",
    "page": 10,
    "image": "assets/10-2.webp"
  },
  {
    "name": "Perno de arado con tuerca",
    "category": "PERNOS ESPECIALES",
    "section": "Pernos con tipo de cabezas",
    "page": 10,
    "image": "assets/10-3.webp"
  },
  {
    "name": "Perno hexagonal de rosca total",
    "category": "PERNOS ESPECIALES",
    "section": "Pernos con tipo de cabezas",
    "page": 10,
    "image": "assets/10-4.webp"
  },
  {
    "name": "Pernito de máquina con zincado amarillo",
    "category": "TORNILLOS Y ANCLAJES",
    "section": "Pernitos de máquina",
    "page": 11,
    "image": "assets/11-1.webp"
  },
  {
    "name": "Pernito de máquina de cabeza redonda",
    "category": "TORNILLOS Y ANCLAJES",
    "section": "Pernitos de máquina",
    "page": 11,
    "image": "assets/11-2.webp"
  },
  {
    "name": "Pernito de máquina de cabeza plana",
    "category": "TORNILLOS Y ANCLAJES",
    "section": "Pernitos de máquina",
    "page": 11,
    "image": "assets/11-3.webp"
  },
  {
    "name": "Tornillo de encarne de cabeza pan",
    "category": "TORNILLOS Y ANCLAJES",
    "section": "Tornillos",
    "page": 12,
    "image": "assets/12-1.webp"
  },
  {
    "name": "Tornillo de encarne de cabeza hexagonal",
    "category": "TORNILLOS Y ANCLAJES",
    "section": "Tornillos",
    "page": 12,
    "image": "assets/12-2.webp"
  },
  {
    "name": "Tornillo chipboard para aglomerado",
    "category": "TORNILLOS Y ANCLAJES",
    "section": "Tornillos",
    "page": 12,
    "image": "assets/12-3.webp"
  },
  {
    "name": "Perno de expansión para anclaje",
    "category": "TORNILLOS Y ANCLAJES",
    "section": "Anclajes y sujeción",
    "page": 13,
    "image": "assets/13-1.webp"
  },
  {
    "name": "Tarugo de nylon",
    "category": "TORNILLOS Y ANCLAJES",
    "section": "Anclajes y sujeción",
    "page": 13,
    "image": "assets/13-2.webp"
  },
  {
    "name": "Tarugo para ladrillo de seis huecos",
    "category": "TORNILLOS Y ANCLAJES",
    "section": "Anclajes y sujeción",
    "page": 13,
    "image": "assets/13-3.webp"
  },
  {
    "name": "Abrazadera en U",
    "category": "TORNILLOS Y ANCLAJES",
    "section": "Anclajes y sujeción",
    "page": 13,
    "image": "assets/13-4.webp"
  },
  {
    "name": "Tuerca de seguridad",
    "category": "TUERCAS Y ARANDELAS",
    "section": "Tuercas especiales",
    "page": 14,
    "image": "assets/14-1.webp"
  },
  {
    "name": "Tuerca castillo",
    "category": "TUERCAS Y ARANDELAS",
    "section": "Tuercas especiales",
    "page": 14,
    "image": "assets/14-2.webp"
  },
  {
    "name": "Tuerca alta",
    "category": "TUERCAS Y ARANDELAS",
    "section": "Tuercas especiales",
    "page": 14,
    "image": "assets/14-3.webp"
  },
  {
    "name": "Tuerca cónica",
    "category": "TUERCAS Y ARANDELAS",
    "section": "Tuercas especiales",
    "page": 14,
    "image": "assets/14-4.webp"
  },
  {
    "name": "Tuerca mariposa",
    "category": "TUERCAS Y ARANDELAS",
    "section": "Tuercas de fijación",
    "page": 15,
    "image": "assets/15-1.webp"
  },
  {
    "name": "Tuerca con brida",
    "category": "TUERCAS Y ARANDELAS",
    "section": "Tuercas de fijación",
    "page": 15,
    "image": "assets/15-2.webp"
  },
  {
    "name": "Tuerca de torque con brida",
    "category": "TUERCAS Y ARANDELAS",
    "section": "Tuercas de fijación",
    "page": 15,
    "image": "assets/15-3.webp"
  },
  {
    "name": "Tuerca de torque",
    "category": "TUERCAS Y ARANDELAS",
    "section": "Tuercas de fijación",
    "page": 15,
    "image": "assets/15-4.webp"
  },
  {
    "name": "Tuerca 2H negra",
    "category": "TUERCAS Y ARANDELAS",
    "section": "Tuercas 2H y varillas",
    "page": 16,
    "image": "assets/16-1.webp"
  },
  {
    "name": "Tuerca 2H zincada",
    "category": "TUERCAS Y ARANDELAS",
    "section": "Tuercas 2H y varillas",
    "page": 16,
    "image": "assets/16-2.webp"
  },
  {
    "name": "Varilla roscada zincada de grado 2",
    "category": "TUERCAS Y ARANDELAS",
    "section": "Tuercas 2H y varillas",
    "page": 16,
    "image": "assets/16-3.webp"
  },
  {
    "name": "Varilla roscada negra grados 8.8, 10.9 y B7",
    "category": "TUERCAS Y ARANDELAS",
    "section": "Tuercas 2H y varillas",
    "page": 16,
    "image": "assets/16-4.webp"
  },
  {
    "name": "Arandela de presión",
    "category": "TUERCAS Y ARANDELAS",
    "section": "Arandelas",
    "page": 17,
    "image": "assets/17-1.webp"
  },
  {
    "name": "Arandela doble",
    "category": "TUERCAS Y ARANDELAS",
    "section": "Arandelas",
    "page": 17,
    "image": "assets/17-2.webp"
  },
  {
    "name": "Arandela chapera",
    "category": "TUERCAS Y ARANDELAS",
    "section": "Arandelas",
    "page": 17,
    "image": "assets/17-3.webp"
  },
  {
    "name": "Arandela angosta",
    "category": "TUERCAS Y ARANDELAS",
    "section": "Arandelas",
    "page": 17,
    "image": "assets/17-4.webp"
  },
  {
    "name": "Remache POP Diamond",
    "category": "REMACHES Y CHAVETAS",
    "section": "Remaches y pinos",
    "page": 18,
    "image": "assets/18-1.webp"
  },
  {
    "name": "Remache de golpe",
    "category": "REMACHES Y CHAVETAS",
    "section": "Remaches y pinos",
    "page": 18,
    "image": "assets/18-2.webp"
  },
  {
    "name": "Tuerca remache",
    "category": "REMACHES Y CHAVETAS",
    "section": "Remaches y pinos",
    "page": 18,
    "image": "assets/18-3.webp"
  },
  {
    "name": "Pino elástico",
    "category": "REMACHES Y CHAVETAS",
    "section": "Remaches y pinos",
    "page": 18,
    "image": "assets/18-4.webp"
  },
  {
    "name": "Chaveta partida",
    "category": "REMACHES Y CHAVETAS",
    "section": "Chavetas y graseras",
    "page": 19,
    "image": "assets/19-1.webp"
  },
  {
    "name": "Chaveta tipo R",
    "category": "REMACHES Y CHAVETAS",
    "section": "Chavetas y graseras",
    "page": 19,
    "image": "assets/19-2.webp"
  },
  {
    "name": "Alemita o grasera recta",
    "category": "REMACHES Y CHAVETAS",
    "section": "Chavetas y graseras",
    "page": 19,
    "image": "assets/19-3.webp"
  },
  {
    "name": "Alemita o grasera curva",
    "category": "REMACHES Y CHAVETAS",
    "section": "Chavetas y graseras",
    "page": 19,
    "image": "assets/19-4.webp"
  },
  {
    "name": "Alemita o grasera semicurva",
    "category": "REMACHES Y CHAVETAS",
    "section": "Chavetas y graseras",
    "page": 19,
    "image": "assets/19-5.webp"
  },
  {
    "name": "Abrazadera metálica",
    "category": "LÍNEA AUTOMOTRIZ",
    "section": "Accesorios automotrices",
    "page": 20,
    "image": "assets/20-1.webp"
  },
  {
    "name": "Tapón de cárter",
    "category": "LÍNEA AUTOMOTRIZ",
    "section": "Accesorios automotrices",
    "page": 20,
    "image": "assets/20-2.webp"
  },
  {
    "name": "Perno central con tuerca",
    "category": "LÍNEA AUTOMOTRIZ",
    "section": "Accesorios automotrices",
    "page": 20,
    "image": "assets/20-3.webp"
  },
  {
    "name": "Tuerca de rueda alta y baja",
    "category": "LÍNEA AUTOMOTRIZ",
    "section": "Accesorios automotrices",
    "page": 20,
    "image": "assets/20-4.webp"
  },
  {
    "name": "Prisionero completo",
    "category": "LÍNEA AUTOMOTRIZ",
    "section": "Prisioneros y conos",
    "page": 21,
    "image": "assets/21-1.webp"
  },
  {
    "name": "Prisionero sin accesorios",
    "category": "LÍNEA AUTOMOTRIZ",
    "section": "Prisioneros y conos",
    "page": 21,
    "image": "assets/21-2.webp"
  },
  {
    "name": "Cono abierto",
    "category": "LÍNEA AUTOMOTRIZ",
    "section": "Prisioneros y conos",
    "page": 21,
    "image": "assets/21-3.webp"
  },
  {
    "name": "Cono cerrado",
    "category": "LÍNEA AUTOMOTRIZ",
    "section": "Prisioneros y conos",
    "page": 21,
    "image": "assets/21-4.webp"
  },
  {
    "name": "Perno de rueda para Toyota",
    "category": "LÍNEA AUTOMOTRIZ",
    "section": "Pernos de rueda",
    "page": 22,
    "image": "assets/22-1.webp"
  },
  {
    "name": "Perno de rueda para Nissan",
    "category": "LÍNEA AUTOMOTRIZ",
    "section": "Pernos de rueda",
    "page": 22,
    "image": "assets/22-2.webp"
  },
  {
    "name": "Perno de rueda para Mercedes-Benz",
    "category": "LÍNEA AUTOMOTRIZ",
    "section": "Pernos de rueda",
    "page": 22,
    "image": "assets/22-3.webp"
  },
  {
    "name": "Perno de rueda para Volvo",
    "category": "LÍNEA AUTOMOTRIZ",
    "section": "Pernos de rueda",
    "page": 22,
    "image": "assets/22-4.webp"
  },
  {
    "name": "Perno para tensor de grado 10.9",
    "category": "LÍNEA AUTOMOTRIZ",
    "section": "Pernos y tuercas",
    "page": 23,
    "image": "assets/23-1.webp"
  },
  {
    "name": "Perno 8.8 de paso fino con tuerca",
    "category": "LÍNEA AUTOMOTRIZ",
    "section": "Pernos y tuercas",
    "page": 23,
    "image": "assets/23-2.webp"
  },
  {
    "name": "Perno de cardán",
    "category": "LÍNEA AUTOMOTRIZ",
    "section": "Pernos y tuercas",
    "page": 23,
    "image": "assets/23-3.webp"
  },
  {
    "name": "Tuerca de cardán",
    "category": "LÍNEA AUTOMOTRIZ",
    "section": "Pernos y tuercas",
    "page": 23,
    "image": "assets/23-4.webp"
  },
  {
    "name": "Broca HSS-R para fierro",
    "category": "HERRAMIENTAS Y PUNTAS",
    "section": "Brocas y machos",
    "page": 24,
    "image": "assets/24-1.webp"
  },
  {
    "name": "Broca para concreto",
    "category": "HERRAMIENTAS Y PUNTAS",
    "section": "Brocas y machos",
    "page": 24,
    "image": "assets/24-2.webp"
  },
  {
    "name": "Machos de roscar SKC métricos, UNC y UNF",
    "category": "HERRAMIENTAS Y PUNTAS",
    "section": "Brocas y machos",
    "page": 24,
    "image": "assets/24-3.webp"
  },
  {
    "name": "Tornillo autobrocante con arandela",
    "category": "HERRAMIENTAS Y PUNTAS",
    "section": "Autobrocantes y puntas",
    "page": 25,
    "image": "assets/25-1.webp"
  },
  {
    "name": "Dado magnético",
    "category": "HERRAMIENTAS Y PUNTAS",
    "section": "Autobrocantes y puntas",
    "page": 25,
    "image": "assets/25-2.webp"
  },
  {
    "name": "Punta de destornillador",
    "category": "HERRAMIENTAS Y PUNTAS",
    "section": "Autobrocantes y puntas",
    "page": 25,
    "image": "assets/25-3.webp"
  }
];
