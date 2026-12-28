import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PodaService } from '../../core/services/poda.service';
import { EtapaPoda } from '../../models/poda.model';

@Component({
  selector: 'app-aguacate',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './aguacate.component.html',
  styleUrls: ['./aguacate.component.scss']
})
export class AguacateComponent {
  private podaService = inject(PodaService);

  // Expose signals from PodaService
  etapas = this.podaService.etapasPoda;
  recomendaciones = this.podaService.recomendaciones;
  glosarioRaw = this.podaService.glosario;

  // Signal for the active step in the pruning stepper (defaults to step 1)
  selectedStep = signal<number>(1);

  // Signal for glossary search term
  searchTermGlosario = signal<string>('');

  // Derived state to get the currently selected stage object
  activeEtapa = computed(() => {
    return this.etapas().find(e => e.id === this.selectedStep()) || this.etapas()[0];
  });

  // Derived state for the filtered glossary list
  filteredGlosario = computed(() => {
    const term = this.searchTermGlosario().toLowerCase().trim();
    if (term === '') return this.glosarioRaw();
    return this.glosarioRaw().filter(item => 
      item.termino.toLowerCase().includes(term) || 
      item.definicion.toLowerCase().includes(term)
    );
  });

  // Action methods
  setStep(stepId: number): void {
    this.selectedStep.set(stepId);
  }

  nextStep(): void {
    if (this.selectedStep() < this.etapas().length) {
      this.selectedStep.update(s => s + 1);
    }
  }

  prevStep(): void {
    if (this.selectedStep() > 1) {
      this.selectedStep.update(s => s - 1);
    }
  }

  onGlossarySearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTermGlosario.set(value);
  }

  clearGlossarySearch(): void {
    this.searchTermGlosario.set('');
  }
}
