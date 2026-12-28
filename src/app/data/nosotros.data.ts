import { InfoEmpresa } from '../models/nosotros.model';

export const INFO_EMPRESA_MOCK: InfoEmpresa = {
  historia: 'Bioéxito nació hace más de 12 años en el corazón de Ocaña, Norte de Santander, como una iniciativa de ingenieros agrónomos y productores locales apasionados por el potencial del campo colombiano. Al ver las dificultades técnicas que afrontaban los pequeños agricultores de la provincia de Ocaña, especialmente en la transición hacia cultivos de exportación como el aguacate Hass y la tecnificación de cítricos, decidimos crear un vivero de propagación que no solo vendiera plantas, sino que ofreciera una verdadera escuela de campo. A lo largo de la última década, nos hemos convertido en el principal aliado estratégico de la comunidad agrícola regional, acompañando a cientos de productores desde la preparación del suelo hasta la certificación de sus cosechas.',
  mision: 'Producir material vegetal de la más alta calidad genética y fitosanitaria, promoviendo prácticas agrícolas sostenibles y ofreciendo acompañamiento técnico personalizado que asegure la rentabilidad y el éxito productivo de las familias agricultoras en Ocaña y la región del Norte de Santander.',
  vision: 'Ser reconocidos para el año 2030 como el vivero líder en el oriente colombiano en la propagación de frutales tecnificados y pioneros en la transferencia tecnológica de cultivos de aguacate, contribuyendo activamente al desarrollo social, económico y ambiental de nuestro sector rural.',
  valores: [
    {
      titulo: 'Sostenibilidad',
      descripcion: 'Promovemos el uso eficiente del agua, la conservación de suelos y el uso prioritario de insumos orgánicos para proteger la biodiversidad de nuestra región.',
      icono: 'bi-leaf'
    },
    {
      titulo: 'Cercanía y Acompañamiento',
      descripcion: 'No somos solo vendedores; somos asesores de confianza que caminan el cultivo junto al productor, respondiendo a sus necesidades en el propio terreno.',
      icono: 'bi-people'
    },
    {
      titulo: 'Excelencia Fitosanitaria',
      descripcion: 'Garantizamos que cada plántula entregada cumpla con los más estrictos estándares de salud radicular y vigor genético.',
      icono: 'bi-patch-check'
    },
    {
      titulo: 'Innovación Agrícola',
      descripcion: 'Adaptamos e introducimos las mejores prácticas agronómicas del mundo (como técnicas avanzadas de poda e injertación) al contexto de la provincia de Ocaña.',
      icono: 'bi-lightbulb'
    }
  ],
  ubicacion: {
    direccion: 'Kilómetro 3, Vía Ocaña - Convención',
    ciudad: 'Ocaña',
    departamento: 'Norte de Santander',
    indicaciones: 'Sector El Cruce, a solo 10 minutos del casco urbano de Ocaña. Amplio parqueadero para camiones de carga.',
    coordenadas: '8.2384° N, 73.3541° W'
  },
  contacto: {
    telefono: '+57 312 456 7890',
    email: 'contacto@bioexito.com.co',
    horario: 'Lunes a Viernes: 6:00 AM - 4:00 PM | Sábados: 6:00 AM - 12:00 PM'
  }
};
