import { Component, inject, signal, WritableSignal } from '@angular/core';
import { MatTable, MatTableModule } from '@angular/material/table';
import { ItemService } from '../../services/item-service';

export interface ItemModel {
  id: number;
  name: string;
  description: string;
  quantity: number;
}
@Component({
  selector: 'app-item-all',
  imports: [MatTableModule],
  templateUrl: './item-all.html',
  styleUrl: './item-all.css',
})
export class ItemAll {
  private itemService = inject(ItemService);
  protected displayedColumns: string[] = ['id', 'name', 'description', 'quantity'];
  protected datasource: WritableSignal<ItemModel[]> = signal<ItemModel[]>([]);
  constructor() {
    this.itemService.index().subscribe((items: ItemModel[]) => {
      this.datasource.set(items);
    });
  }
}
