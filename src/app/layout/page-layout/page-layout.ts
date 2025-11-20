import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatNavList } from '@angular/material/list';
import { MatTabLink, MatTabNav, MatTabsModule } from '@angular/material/tabs';
import {
  RouterOutlet,
  RouterLinkWithHref,
  RouterLink,
  Router,
  RouterLinkActive,
} from '@angular/router';

export interface LayoutRoute {
  url: string;
  label: string;
}
export const PAGE_LAYOUT_ROUTES: LayoutRoute[] = [
  { url: '/index', label: 'Listar' },
  { url: '/delete', label: 'Eliminar' },
  { url: '/create', label: 'Crear' },
];
@Component({
  selector: 'app-page-layout',
  imports: [RouterOutlet, MatButtonModule, RouterLink, MatTabsModule, MatTabNav, MatTabLink],
  templateUrl: './page-layout.html',
  styleUrl: './page-layout.css',
})
export class PageLayout {
  protected items = PAGE_LAYOUT_ROUTES;
  activeLink = this.items[0].url;
}
