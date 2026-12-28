import { Injectable, signal } from '@angular/core';
import { EtapaPoda, RecomendacionPoda, GlosarioItem } from '../../models/poda.model';
import { ETAPAS_PODA, RECOMENDACIONES_PODA, GLOSARIO_PODA } from '../../data/poda.data';

@Injectable({
  providedIn: 'root'
})
export class PodaService {
  // Expose pruning data as Signals
  etapasPoda = signal<EtapaPoda[]>(ETAPAS_PODA);
  recomendaciones = signal<RecomendacionPoda[]>(RECOMENDACIONES_PODA);
  glosario = signal<GlosarioItem[]>(GLOSARIO_PODA);
}
