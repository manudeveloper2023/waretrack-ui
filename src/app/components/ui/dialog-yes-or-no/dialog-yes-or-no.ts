import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-dialog-yes-or-no',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatButtonModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
  ],
  templateUrl: './dialog-yes-or-no.html',
  styleUrl: './dialog-yes-or-no.css',
})
export class DialogYesOrNo {
  readonly dialogRef = inject(MatDialogRef<DialogYesOrNo>);

  protected onYesClick() {
    this.dialogRef.close(true);
  }
  protected onNoClick() {
    this.dialogRef.close(false);
  }
}
