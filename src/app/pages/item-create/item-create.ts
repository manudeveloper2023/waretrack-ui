import { Component, inject, signal } from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldControl, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';

import {
  Form,
  FormControl,
  FormGroup,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ItemModelCreate, ItemService } from '../../services/item-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ItemModel } from '../item-all/item-all';

export interface ItemForm {
  name: FormControl<string>;
  description: FormControl<string>;
  quantity: FormControl<number>;
}

@Component({
  selector: 'app-item-create',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatIconModule,
    MatRadioModule,
    MatButtonModule,
  ],
  templateUrl: './item-create.html',
  styleUrl: './item-create.css',
})
export class ItemCreate {
  private fb = inject(NonNullableFormBuilder);
  protected itemForm!: FormGroup<ItemForm>;
  private itemService = inject(ItemService);
  private snackbar = inject(MatSnackBar);

  constructor() {
    this.itemForm = this.fb.group({
      name: this.fb.control('', Validators.required),
      description: this.fb.control('', Validators.required),
      quantity: this.fb.control(0, [Validators.required, Validators.min(1)]),
    });
  }
  protected blockDecimal(event: KeyboardEvent) {
    if (event.key === '.' || event.key === ',') {
      event.preventDefault();
    }
  }

  protected onSubmit(): void {
    if (!this.itemForm.valid) return;

    const itemData = this.itemForm.value;

    const payload: ItemModelCreate = {
      name: itemData.name!,
      description: itemData.description!,
      quantity: itemData.quantity!,
    };

    this.itemService.store(payload).subscribe({
      next: (item: ItemModel) => {
        this.snackbar.open(`Item "${item.name}" created successfully!`, 'Close', {
          duration: 3000,
        });
      },
      error: (error) => {
        const msg = error?.error?.message || error.message || 'Unknown error';
        this.snackbar.open(`Error creating item: ${msg}`, 'Close', {
          duration: 3000,
        });
      },
    });
  }
}
