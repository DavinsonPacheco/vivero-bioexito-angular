import { Injectable, signal, computed } from '@angular/core';
import { Planta } from '../../models/planta.model';
import { PLANTAS_MOCK } from '../../data/plantas.data';

@Injectable({
  providedIn: 'root'
})
export class PlantaService {
  private plantasSignal = signal<Planta[]>(PLANTAS_MOCK);
  
  // State signals for filtering
  selectedCategory = signal<string>('Todos');
  searchTerm = signal<string>('');
  
  // Read-only signal exposing the raw list
  plantas = this.plantasSignal.asReadonly();
  
  // Derived state signal that auto-updates when filters change
  filteredPlantas = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    const category = this.selectedCategory();
    
    return this.plantasSignal().filter(planta => {
      const matchesCategory = category === 'Todos' || planta.categoria === category;
      const matchesTerm = term === '' || 
        planta.nombre.toLowerCase().includes(term) || 
        planta.nombreCientifico.toLowerCase().includes(term) || 
        planta.descripcionCorta.toLowerCase().includes(term);
      return matchesCategory && matchesTerm;
    });
  });
  
  // Derived state signal for popular items shown on Home page
  popularPlantas = computed(() => {
    return this.plantasSignal().filter(planta => planta.popular);
  });
  
  setCategory(category: string): void {
    this.selectedCategory.set(category);
  }
  
  setSearchTerm(term: string): void {
    this.searchTerm.set(term);
  }

  getPlantaById(id: number): Planta | undefined {
    return this.plantasSignal().find(p => p.id === id);
  }
}
