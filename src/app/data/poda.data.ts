import { EtapaPoda, GlosarioItem, RecomendacionPoda } from '../models/poda.model';

export const ETAPAS_PODA: EtapaPoda[] = [
  {
    id: 1,
    titulo: 'Poda de Formación',
    descripcion: 'Se realiza durante los primeros 3 años del árbol. Su objetivo principal es estructurar un esqueleto fuerte capaz de soportar grandes cosechas futuras, manteniendo una copa baja que facilite las tareas de control fitosanitario y recolección.',
    detallesTecnicos: [
      'Despunte inicial: Se corta la yema apical a una altura de 60-80 cm del suelo para estimular la brotación de ramas laterales.',
      'Selección de ramas principales: Se eligen de 3 a 4 ramas secundarias bien distribuidas en forma espiral alrededor del tronco, separadas por unos 10-15 cm entre sí.',
      'Sistemas clásicos: "Formación en vaso" (centro abierto para máxima aireación y luz) y "Eje central" (un líder vertical con ramas laterales escalonadas).',
      'Eliminar brotes muy bajos: Todo brote que nazca a menos de 40 cm del suelo debe ser eliminado.'
    ],
    epocaRecomendada: 'Primeros años de crecimiento activo (evitando meses de sequías severas o heladas).',
    icono: 'bi-scissors'
  },
  {
    id: 2,
    titulo: 'Poda de Fructificación',
    descripcion: 'Comienza alrededor del tercer o cuarto año, coincidiendo con la primera floración comercial. Está orientada a regular el equilibrio del árbol induciendo la creación de ramas cargadoras y ramas de renovación.',
    detallesTecnicos: [
      'Eliminación de ramas improductivas: Quitar ramillas débiles, sombreadas o deformes en el interior de la copa.',
      'Favorecer ramas horizontales: Las ramas con inclinaciones de 45° a 60° acumulan más reservas y producen flores de mejor calidad frente a las verticales.',
      'Aclareo de ramillas: En zonas muy densas, se eliminan ramillas secundarias para permitir que la luz active las yemas florales internas.'
    ],
    epocaRecomendada: 'Al finalizar la cosecha y antes del siguiente flujo de floración principal.',
    icono: 'bi-flower1'
  },
  {
    id: 3,
    titulo: 'Poda de Producción',
    descripcion: 'Se aplica a árboles adultos en plena producción. Su fin es maximizar la entrada de luz solar a todas las partes de la copa y garantizar una ventilación constante para evitar problemas fúngicos y asegurar frutos de calibre comercial.',
    detallesTecnicos: [
      'Apertura de "ventanas de luz": Se remueven ramas superiores gruesas que generen excesiva sombra (efecto sombrilla) sobre el interior del árbol.',
      'Control de altura: Despuntar las ramas más altas del árbol para mantener la copa a una altura máxima de 4 a 5 metros, facilitando el manejo.',
      'Eliminar ramas faldonas: Recortar las ramas inferiores que toquen el suelo o impidan el paso del personal y maquinaria.'
    ],
    epocaRecomendada: 'Inmediatamente después de culminada la cosecha principal.',
    icono: 'bi-tree-fill'
  },
  {
    id: 4,
    titulo: 'Poda de Mantenimiento',
    descripcion: 'Es una labor higiénica y de orden que se realiza de manera regular. Consiste en limpiar el árbol de elementos indeseables que consumen energía sin aportar a la producción o que representan riesgos sanitarios.',
    detallesTecnicos: [
      'Remoción de chupones: Corte al ras de brotes verticales muy vigorosos y de rápido crecimiento que roban savia al árbol.',
      'Retirar madera muerta: Cortar ramas secas, quebradas o astilladas que puedan herir otras partes del árbol con el viento.',
      'Corregir cruces: Eliminar una de las dos ramas que se rocen o crucen entre sí, evitando heridas por fricción que sirven de entrada a patógenos.'
    ],
    epocaRecomendada: 'Cualquier época del año, preferiblemente en periodos secos moderados.',
    icono: 'bi-shield-fill-check'
  },
  {
    id: 5,
    titulo: 'Poda de Renovación / Rejuvenecimiento',
    descripcion: 'Diseñada para huertos viejos, improductivos, sombreados entre sí o que hayan sufrido daños severos por heladas o enfermedades de raíz. Reemplaza la estructura vieja por brotes nuevos vigorosos.',
    detallesTecnicos: [
      'Poda de tocón (recepa): Corte severo del tronco principal a una altura de 1 a 1.5 metros para forzar una brotación masiva.',
      'Ejecución por fases: Para no perder ingresos drásticamente, se recomienda podar el 20-33% de los árboles del lote cada año (poda por franjas).',
      'Selección de rebrotes: De los múltiples brotes que nacen en el tocón, se seleccionan los 3 mejores y se eliminan los demás tras 6 meses.',
      'Protección de cortes: Obligatorio pintar los grandes cortes con pasta bordelesa o cúprica para evitar pudriciones y quemaduras de sol.'
    ],
    epocaRecomendada: 'Época de reposo vegetativo profundo o justo al terminar la cosecha del lote.',
    icono: 'bi-arrow-repeat'
  },
  {
    id: 6,
    titulo: 'Poda Sanitaria',
    descripcion: 'Intervención de emergencia enfocada a contener focos de infección dentro del cultivo. Se retiran tejidos atacados por hongos, bacterias o plagas barrenadoras antes de que colapsen el árbol completo o se propaguen.',
    detallesTecnicos: [
      'Corte higiénico: Cortar la rama afectada al menos 20-30 cm por debajo de la zona visiblemente enferma (madera sana).',
      'Desinfección instantánea: Limpiar la herramienta de poda con alcohol al 70% o solución clorada después de cada corte individual.',
      'Eliminación de residuos: Sacar la madera enferma del huerto y quemarla o enterrarla de forma segura, nunca dejarla sobre el suelo del lote.'
    ],
    epocaRecomendada: 'Inmediata ante la detección del problema fitosanitario (cualquier momento del año).',
    icono: 'bi-heart-pulse-fill'
  }
];

export const RECOMENDACIONES_PODA: RecomendacionPoda[] = [
  {
    titulo: 'La Regla del 20%',
    descripcion: 'Nunca remuevas más del 20% del follaje total de un árbol de aguacate en una sola temporada. Eliminar demasiadas hojas reduce la capacidad fotosintética, induce un estrés severo y expone las ramas internas y el tronco a quemaduras por radiación solar directa.',
    tipo: 'Técnica',
    icono: 'bi-exclamation-triangle-fill'
  },
  {
    titulo: 'Desinfección de Herramientas',
    descripcion: 'Las herramientas de corte (tijeras de mano, serruchos, motosierras) actúan como vectores de transmisión de enfermedades fúngicas como la Phytophthora o la antracnosis. Desinfecta las hojas de corte con alcohol al 70% o una mezcla de agua con cloro (1:9) al pasar de un árbol a otro.',
    tipo: 'Herramientas',
    icono: 'bi-virus'
  },
  {
    titulo: 'Sellado de Heridas Grandes',
    descripcion: 'Cualquier corte que supere los 2.5 centímetros de diámetro debe ser sellado inmediatamente con una pasta cicatrizante agrícola que contenga fungicida (pasta cúprica). Esto previene que la humedad y las esporas de hongos penetren en la madera expuesta.',
    tipo: 'Técnica',
    icono: 'bi-bandaid-fill'
  },
  {
    titulo: 'Protección Solar tras Podas Fuertes',
    descripcion: 'La corteza de las ramas y el tronco del aguacate es muy sensible al sol directo. Al realizar podas severas o de renovación, aplica pintura acrílica blanca a base de agua diluida al 50% con agua en el tronco y ramas principales expuestas para reflejar la radiación solar y evitar el "anillamiento".',
    tipo: 'Seguridad',
    icono: 'bi-brightness-high-fill'
  },
  {
    titulo: 'Equipo de Protección Personal (EPP)',
    descripcion: 'Para realizar podas seguras, utiliza guantes de cuero para evitar cortes y ampollas, gafas de seguridad para proteger los ojos de astillas o ramas pequeñas que caen, casco al trabajar bajo árboles grandes, y botas con puntera si operas motosierras.',
    tipo: 'Seguridad',
    icono: 'bi-person-badge-fill'
  }
];

export const GLOSARIO_PODA: GlosarioItem[] = [
  {
    termino: 'Apical',
    definicion: 'Relativo al ápice o extremo superior de una rama o del tronco principal del árbol. La yema apical ejerce dominancia inhibiendo la brotación lateral.'
  },
  {
    termino: 'Chupón',
    definicion: 'Brote de crecimiento vertical sumamente vigoroso que se origina en las ramas principales o el tronco. Consume gran cantidad de nutrientes e interfiere con la iluminación de la copa sin producir frutos de calidad.'
  },
  {
    termino: 'Copa',
    definicion: 'Conjunto de ramas, hojas y frutos que forman la parte superior de un árbol y definen su volumen y estructura aérea.'
  },
  {
    termino: 'Despunte',
    definicion: 'Corte de la porción terminal de una rama para frenar su crecimiento longitudinal y forzar la activación y crecimiento de yemas laterales, aumentando la densidad de ramificación.'
  },
  {
    termino: 'Faldón',
    definicion: 'Ramas inferiores del árbol que cuelgan muy bajo, llegando en ocasiones a tocar el suelo. Suelen producir frutos de baja calidad debido al sombreado y al contacto con la humedad del suelo.'
  },
  {
    termino: 'Recepa',
    definicion: 'Poda drástica que consiste en cortar el tronco principal a poca altura del suelo (1 a 1.5 metros) para obligar al árbol a emitir nuevos rebrotes y regenerar su estructura completa.'
  },
  {
    termino: 'Vecería (Alternancia)',
    definicion: 'Fenómeno por el cual un árbol produce una gran cosecha de frutos un año (año "ON") seguido de una cosecha muy escasa al año siguiente (año "OFF"). La poda adecuada ayuda a mitigar este comportamiento.'
  },
  {
    termino: 'Yema Florífera',
    definicion: 'Brote especializado que contiene los primordios de las flores. En el aguacate, suelen ubicarse principalmente en los extremos de las ramas laterales del último flujo de crecimiento.'
  }
];
