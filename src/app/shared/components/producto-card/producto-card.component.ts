import { Component, input, output } from '@angular/core';
import { Planta } from '../../../models/planta.model';
import { CurrencyPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-producto-card',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './producto-card.component.html',
  styleUrls: ['./producto-card.component.scss']
})
export class ProductoCardComponent {
  // Modern Signal-based Input (requires Angular 17.1+)
  planta = input.required<Planta>();
  
  // Modern Signal-based Output
  verDetalle = output<Planta>();

  onVerDetalle(): void {
    this.verDetalle.emit(this.planta());
  }
}
