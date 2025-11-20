import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../constants/api';

export interface ItemModelCreate {
  name: string;
  description: string;
  quantity: number;
}

export interface ItemModel {
  id: number;
  name: string;
  description: string;
  quantity: number;
}
@Injectable({
  providedIn: 'root',
})
export class ItemService {
  private apiUrl = API_URL + '/items';
  private http = inject(HttpClient);

  index(): Observable<ItemModel[]> {
    return this.http.get<ItemModel[]>(this.apiUrl);
  }

  store(item: ItemModelCreate): Observable<ItemModel> {
    return this.http.post<ItemModel>(this.apiUrl, item);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
