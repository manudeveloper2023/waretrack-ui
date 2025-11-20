import { Component, inject, signal, WritableSignal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { ItemModel } from '../item-all/item-all';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ItemService } from '../../services/item-service';
import { MatDialog } from '@angular/material/dialog';
import { DialogYesOrNo } from '../../components/ui/dialog-yes-or-no/dialog-yes-or-no';

@Component({
  selector: 'app-item-delete',
  imports: [MatTableModule, MatIconModule, MatButtonModule],
  templateUrl: './item-delete.html',
  styleUrl: './item-delete.css',
})
export class ItemDelete {
  protected displayedColumns: string[] = ['id', 'name', 'description', 'quantity', 'actions'];
  protected datasource: WritableSignal<ItemModel[]> = signal<ItemModel[]>([]);
  private itemService = inject(ItemService);
  readonly dialog = inject(MatDialog);
  constructor() {
    this.itemService.index().subscribe((items: ItemModel[]) => {
      this.datasource.set(items);
    });
  }

  onDelete(id: number) {
    const dialogRef = this.dialog.open(DialogYesOrNo);
    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.deleteItem(id);
      } else {
        // User chose not to delete
      }
    });
  }

  protected deleteItem(id: number) {
    this.itemService.delete(id).subscribe({
      next: () => {
        const updatedItems = this.datasource().filter((item) => item.id !== id);
        this.datasource.set(updatedItems);
      },
      error: (err) => {
        console.error('Error deleting item:', err);
      },
    });
  }
}
