export interface Planta {
  id: number;
  nombre: string;
  nombreCientifico: string;
  descripcion: string;
  descripcionCorta: string;
  precio: number;
  categoria: 'Frutales' | 'Cítricos' | 'Ornamentales' | 'Asesoría';
  imagen: string;
  dificultadCuidado: 'Fácil' | 'Medio' | 'Difícil';
  cuidados: string[];
  beneficios?: string[];
  popular: boolean;
}
