import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { INFO_EMPRESA_MOCK } from '../../data/nosotros.data';
import { InfoEmpresa } from '../../models/nosotros.model';

@Component({
  selector: 'app-nosotros',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './nosotros.component.html',
  styleUrls: ['./nosotros.component.scss']
})
export class NosotrosComponent {
  // Load institutional information
  empresaInfo: InfoEmpresa = INFO_EMPRESA_MOCK;
}
