import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PlantaService } from '../../core/services/planta.service';
import { ProductoCardComponent } from '../../shared/components/producto-card/producto-card.component';
import { Planta } from '../../models/planta.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductoCardComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  private plantaService = inject(PlantaService);

  // Expose the read-only signal of popular plants
  featuredPlants = this.plantaService.popularPlantas;

  // Simple detail card view redirection/action mock
  verDetallePlanta(planta: Planta): void {
    // Navigate to catalogo with search term or set details
    this.plantaService.setSearchTerm(planta.nombre);
  }
}
