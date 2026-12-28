export interface EtapaPoda {
  id: number;
  titulo: string;
  descripcion: string;
  detallesTecnicos: string[];
  epocaRecomendada: string;
  icono: string;
}

export interface GlosarioItem {
  termino: string;
  definicion: string;
}

export interface RecomendacionPoda {
  titulo: string;
  descripcion: string;
  tipo: 'Herramientas' | 'Seguridad' | 'Técnica';
  icono: string;
}
