import { Component, inject, signal } from '@angular/core';
import {
  Form,
  FormControl,
  FormGroup,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
export interface LaptopForm {
  code: FormControl<string>;
  brand: FormControl<string>;
  price: FormControl<number>;
  creationDate: FormControl<Date>;
  status: FormControl<boolean>;
}
export interface Brand {
  value: number;
  label: string;
}
export const BRANDS: Brand[] = [
  { value: 1, label: 'Dell' },
  { value: 2, label: 'HP' },
  { value: 3, label: 'Lenovo' },
  { value: 4, label: 'Apple' },
];
@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatIconModule,
    MatRadioModule,
    MatButtonModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private fb = inject(NonNullableFormBuilder);
  protected laptopForm!: FormGroup<LaptopForm>;
  protected minDate = new Date(2022, 0, 1);
  protected brands = signal<Brand[]>(BRANDS);
  constructor() {
    this.laptopForm = this.fb.group({
      code: this.fb.control('', {
        validators: [Validators.required, Validators.pattern('^[A-Z]{2}-\\d{4}$')],
      }),
      brand: this.fb.control('', {
        validators: [Validators.required],
      }),
      price: this.fb.control(0, {
        validators: [Validators.required, Validators.min(1)],
      }),
      creationDate: this.fb.control(new Date(), {
        validators: [Validators.required],
      }),
      status: this.fb.control(false, {
        validators: [Validators.required],
      }),
    });

    this.laptopForm.valueChanges.subscribe((value) => {
      console.log('Form Value Changes:', value);
    });
  }
}
