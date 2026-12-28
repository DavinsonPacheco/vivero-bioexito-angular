export interface ValorEmpresa {
  titulo: string;
  descripcion: string;
  icono: string;
}

export interface InfoEmpresa {
  historia: string;
  mision: string;
  vision: string;
  valores: ValorEmpresa[];
  ubicacion: {
    direccion: string;
    ciudad: string;
    departamento: string;
    indicaciones: string;
    coordenadas: string;
  };
  contacto: {
    telefono: string;
    email: string;
    horario: string;
  };
}
