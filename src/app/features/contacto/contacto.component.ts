import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { INFO_EMPRESA_MOCK } from '../../data/nosotros.data';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.scss']
})
export class ContactoComponent {
  private fb = inject(FormBuilder);

  // Load institutional contact details
  contactoInfo = INFO_EMPRESA_MOCK;

  // Signal to control simulated form submission state
  enviado = signal<boolean>(false);

  // Define reactive form
  contactoForm: FormGroup = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    correo: ['', [Validators.required, Validators.email]],
    telefono: ['', [Validators.required, Validators.pattern(/^3[0-9]{9}$/)]], // 10-digit mobile starting with 3
    mensaje: ['', [Validators.required, Validators.minLength(10)]]
  });

  // Check form field validity helper
  isFieldInvalid(field: string): boolean {
    const control = this.contactoForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit(): void {
    if (this.contactoForm.valid) {
      console.log('Formulario enviado con éxito:', this.contactoForm.value);
      // Simulate backend sending delay
      this.enviado.set(true);
      this.contactoForm.reset();
    } else {
      // Mark all fields as touched to display validation errors
      this.contactoForm.markAllAsTouched();
    }
  }

  resetFormState(): void {
    this.enviado.set(false);
  }
}
