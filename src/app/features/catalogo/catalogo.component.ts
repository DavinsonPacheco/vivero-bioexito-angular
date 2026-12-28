import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlantaService } from '../../core/services/planta.service';
import { ProductoCardComponent } from '../../shared/components/producto-card/producto-card.component';
import { Planta } from '../../models/planta.model';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, ProductoCardComponent],
  templateUrl: './catalogo.component.html',
  styleUrls: ['./catalogo.component.scss']
})
export class CatalogoComponent {
  private plantaService = inject(PlantaService);

  // Expose signals from the service
  plantas = this.plantaService.filteredPlantas;
  selectedCategory = this.plantaService.selectedCategory;
  searchTerm = this.plantaService.searchTerm;

  // Categories list
  categorias: string[] = ['Todos', 'Frutales', 'Cítricos', 'Ornamentales'];

  // Signal for selected product details modal
  selectedPlanta = signal<Planta | null>(null);

  // Search input handler
  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.plantaService.setSearchTerm(value);
  }

  // Clear search input
  clearSearch(): void {
    this.plantaService.setSearchTerm('');
  }

  // Category filter handler
  onSelectCategory(category: string): void {
    this.plantaService.setCategory(category);
  }

  // Modal actions
  openModal(planta: Planta): void {
    this.selectedPlanta.set(planta);
  }

  closeModal(): void {
    this.selectedPlanta.set(null);
  }
}
