import { Planta } from '../models/planta.model';

export const PLANTAS_MOCK: Planta[] = [
  {
    id: 1,
    nombre: 'Aguacate Hass',
    nombreCientifico: 'Persea americana "Hass"',
    descripcion: 'El árbol de aguacate más codiciado del mercado internacional. Produce frutos de excelente calidad con cáscara rugosa que cambia de verde a oscuro al madurar. Ideal para el clima de Ocaña y la región del Norte de Santander en altitudes medias.',
    descripcionCorta: 'Árbol frutal líder de exportación, excelente adaptabilidad y alto rendimiento.',
    precio: 35000,
    categoria: 'Frutales',
    imagen: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80',
    dificultadCuidado: 'Medio',
    cuidados: [
      'Riego moderado sin encharcar el suelo para evitar la pudrición de raíz (Phytophthora).',
      'Exposición a sol directo mínimo 6 horas al día.',
      'Suelo franco-arenoso, con excelente drenaje y un pH entre 5.5 y 6.5.',
      'Requiere podas de formación en sus primeros años para asegurar una buena estructura.'
    ],
    beneficios: [
      'Alta rentabilidad y demanda en mercados nacionales y extranjeros.',
      'Producción constante después del tercer año de sembrado.',
      'Frutos ricos en grasas saludables, potasio y vitaminas.'
    ],
    popular: true
  },
  {
    id: 2,
    nombre: 'Aguacate Lorena (Papelillo)',
    nombreCientifico: 'Persea americana "Lorena"',
    descripcion: 'Variedad nacional de aguacate de piel lisa, verde brillante y pulpa cremosa de sabor suave. Es ideal para climas templados y cálidos, muy apetecido para consumo local por su gran tamaño y excelente textura.',
    descripcionCorta: 'Variedad nacional de piel lisa y fruto grande, perfecta para consumo local.',
    precio: 28000,
    categoria: 'Frutales',
    imagen: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=600&q=80',
    dificultadCuidado: 'Fácil',
    cuidados: [
      'Riego regular durante los primeros meses tras el trasplante.',
      'Fertilización orgánica rica en nitrógeno y potasio durante la fase de crecimiento.',
      'Proteger de vientos fuertes que puedan quebrar sus ramas cargadas de frutos.'
    ],
    beneficios: [
      'Crecimiento rápido y fructificación temprana.',
      'Gran tamaño de fruto con excelente relación pulpa-semilla.',
      'Alta tolerancia a plagas comunes locales.'
    ],
    popular: true
  },
  {
    id: 3,
    nombre: 'Limón Tahití',
    nombreCientifico: 'Citrus x latifolia',
    descripcion: 'Árbol cítrico vigoroso, sin espinas, que produce limones de gran tamaño, jugosos y sin semillas. Es una de las variedades frutales de mayor demanda comercial en Colombia, adaptándose muy bien a la topografía de Ocaña.',
    descripcionCorta: 'Cítrico muy productivo, frutos jugosos sin semilla y sin espinas en sus ramas.',
    precio: 22000,
    categoria: 'Cítricos',
    imagen: 'https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&w=600&q=80',
    dificultadCuidado: 'Fácil',
    cuidados: [
      'Requiere suelos profundos y bien abonados con compost orgánico.',
      'Riego frecuente durante las épocas de sequía severa.',
      'Exposición directa al sol para potenciar la floración y el cuajado de frutos.'
    ],
    beneficios: [
      'Cosecha continua durante todo el año.',
      'Frutos con alto contenido de jugo y excelente acidez para consumo y cocina.',
      'Árbol ornamentalmente atractivo con un aroma cítrico refrescante.'
    ],
    popular: true
  },
  {
    id: 4,
    nombre: 'Naranja Valencia',
    nombreCientifico: 'Citrus sinensis "Valencia"',
    descripcion: 'La naranja dulce por excelencia para jugo. El árbol es vigoroso, de tamaño mediano a grande, y produce frutos con una pulpa de color naranja intenso y alto contenido de azúcar. Excelente para establecer huertos comerciales.',
    descripcionCorta: 'La naranja dulce ideal para jugos, con excelente conservación postcosecha.',
    precio: 24000,
    categoria: 'Cítricos',
    imagen: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=600&q=80',
    dificultadCuidado: 'Fácil',
    cuidados: [
      'Podas de limpieza para retirar ramas secas e interiores cruzadas.',
      'Aplicación preventiva de micronutrientes (Zinc, Manganeso, Boro).',
      'Control periódico de hormiga arriera en las primeras etapas del cultivo.'
    ],
    beneficios: [
      'Frutos dulces que toleran muy bien el transporte postcosecha.',
      'Alto contenido de Vitamina C y antioxidantes.',
      'Árbol longevo que produce por más de 20 años bajo buenos cuidados.'
    ],
    popular: false
  },
  {
    id: 5,
    nombre: 'Mandarina Arrayana',
    nombreCientifico: 'Citrus reticulata "Arrayana"',
    descripcion: 'La mandarina más popular de Colombia. Produce frutos fáciles de pelar, de sabor dulce con una acidez equilibrada muy agradable. Ideal tanto para el consumo familiar directo en fincas como para comercialización regional.',
    descripcionCorta: 'La mandarina más dulce y tradicional del campo colombiano, de fácil pelado.',
    precio: 23000,
    categoria: 'Cítricos',
    imagen: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=600&q=80',
    dificultadCuidado: 'Fácil',
    cuidados: [
      'Mantener el suelo con coberturas vegetales para retener humedad.',
      'Fertilización orgánica al inicio del periodo de lluvias.',
      'Evitar el encharcamiento para prevenir la gomosis en la base del tronco.'
    ],
    beneficios: [
      'Muy apetecida en los mercados de la provincia de Ocaña.',
      'Árboles muy cargueros y de porte mediano fácil de cosechar.',
      'Excelente fuente de hidratación y vitamina C.'
    ],
    popular: false
  },
  {
    id: 6,
    nombre: 'Anturio Rojo',
    nombreCientifico: 'Anthurium andreanum',
    descripcion: 'Hermosa planta ornamental caracterizada por sus llamativas espatas de color rojo brillante en forma de corazón y sus hojas de verde oscuro. Aporta un toque exótico y tropical a los jardines de sombra y espacios interiores bien iluminados.',
    descripcionCorta: 'Planta de interior con flores rojas de larga duración en forma de corazón.',
    precio: 18000,
    categoria: 'Ornamentales',
    imagen: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    dificultadCuidado: 'Medio',
    cuidados: [
      'Ubicación en semisombra, nunca sol directo que queme sus hojas.',
      'Humedad ambiental alta: rociar sus hojas con agua sin cal.',
      'Riego espaciado: esperar que el sustrato se seque ligeramente en la superficie.'
    ],
    beneficios: [
      'Floración continua que dura meses.',
      'Purifica el aire del hogar absorbiendo toxinas comunes.',
      'Excelente elemento de diseño de interiores y paisajismo sombreado.'
    ],
    popular: true
  },
  {
    id: 7,
    nombre: 'Cuna de Moisés',
    nombreCientifico: 'Spathiphyllum wallisii',
    descripcion: 'Elegante planta de hojas verdes y flores blancas que simulan velas. Es famosa mundialmente por su capacidad para purificar el aire de interiores y su increíble facilidad de mantenimiento, adaptándose a espacios con luz indirecta media a baja.',
    descripcionCorta: 'Elegante flor blanca, excelente purificadora de aire y de muy bajos requerimientos.',
    precio: 15000,
    categoria: 'Ornamentales',
    imagen: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=600&q=80',
    dificultadCuidado: 'Fácil',
    cuidados: [
      'Regar cuando las hojas comiencen a verse ligeramente caídas.',
      'Limpiar el polvo de las hojas con un paño húmedo periódicamente.',
      'Fertilizar con abono líquido para plantas de interior cada 2 meses en primavera-verano.'
    ],
    beneficios: [
      'Filtra formaldehído, benceno y monóxido de carbono del aire.',
      'Muy resistente y longeva, ideal para principiantes en la jardinería.',
      'Flores de color blanco puro que transmiten paz y elegancia.'
    ],
    popular: false
  },
  {
    id: 8,
    nombre: 'Palma de Cera',
    nombreCientifico: 'Ceroxylon quindiuense',
    descripcion: 'Plántulas de nuestro árbol nacional. Crece de manera espectacular en climas de cordillera. Aunque es de crecimiento lento, es ideal para fincas de la provincia de Ocaña que busquen promover la reforestación y la conservación del paisaje andino.',
    descripcionCorta: 'El árbol nacional de Colombia, ideal para paisajismo rural y conservación ecológica.',
    precio: 45000,
    categoria: 'Ornamentales',
    imagen: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80',
    dificultadCuidado: 'Difícil',
    cuidados: [
      'Requiere suelos húmedos pero bien drenados con alto contenido de materia orgánica.',
      'Clima templado a frío de montaña (altitudes superiores a 1500 msnm).',
      'Proteger en su etapa de plántula de animales de pastoreo.'
    ],
    beneficios: [
      'Gran valor ecológico: hábitat del loro orejiamarillo.',
      'Símbolo cultural andino de majestuosidad.',
      'Aporte al ecoturismo y reforestación nativa regional.'
    ],
    popular: false
  },
  {
    id: 9,
    nombre: 'Durazno Gran Jarillo',
    nombreCientifico: 'Prunus persica "Gran Jarillo"',
    descripcion: 'Variedad de durazno perfectamente adaptada a las zonas templadas-frías del Norte de Santander. Produce un fruto de excelente tamaño, pulpa amarilla, firme y dulce, muy apreciado en la gastronomía local de dulces y conservas.',
    descripcionCorta: 'Variedad de durazno adaptada a zonas templadas y altas de la región, fruto muy dulce.',
    precio: 32000,
    categoria: 'Frutales',
    imagen: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80',
    dificultadCuidado: 'Medio',
    cuidados: [
      'Necesita acumular horas de frío para una óptima floración en época seca.',
      'Poda anual de fructificación para mantener las ramas productivas jóvenes cerca del eje.',
      'Control de plagas foliares como el "torque" de la hoja mediante preventivos orgánicos.'
    ],
    beneficios: [
      'Fruto de alto valor comercial en mercados locales y repostería regional.',
      'Excelente sabor e idoneidad para preparar postres típicos.',
      'Floración rosada primaveral sumamente estética en las fincas.'
    ],
    popular: false
  },
  {
    id: 10,
    nombre: 'Café Variedad Colombia',
    nombreCientifico: 'Coffea arabica "Colombia"',
    descripcion: 'Plántulas de café seleccionadas de alta calidad, resistentes a la roya (Hemileia vastatrix). Desarrollada por Cenicafé, esta variedad ofrece un excelente perfil de taza con notas frutales y achocolatadas, ideal para los caficultores de la provincia de Ocaña.',
    descripcionCorta: 'Cafeto de alta productividad y resistencia a la roya, excelente perfil de taza.',
    precio: 8000,
    categoria: 'Frutales',
    imagen: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80',
    dificultadCuidado: 'Medio',
    cuidados: [
      'Siembra bajo semisombra regulada (asociado con sombríos como plátano o guamo).',
      'Mantener deshierbe limpio alrededor del plato del árbol.',
      'Abonar 3-4 veces al año según análisis de suelo y época de lluvias.'
    ],
    beneficios: [
      'Producción de café especial de alta cotización en el mercado colombiano.',
      'Planta resistente que reduce gastos en fungicidas químicos.',
      'Promueve la tradición y economía cafetera de Norte de Santander.'
    ],
    popular: true
  }
];
