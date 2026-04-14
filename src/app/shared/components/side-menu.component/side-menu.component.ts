import { RouterLink, RouterLinkActive } from '@angular/router';
import { reactiveRoutes} from './../../../reactive/reactive.routes';
import { Component } from '@angular/core';

interface MenuItem {
  title: string;
  route: string;
}

const reactiveItems = reactiveRoutes[0].children ?? [];

@Component({
  selector: 'app-side-menu',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-menu.component.html',
  standalone: true
})
export class SideMenuComponent {

  reactiveMenu: MenuItem[] = reactiveItems
  .filter((item) => item.path !== '**')
  .map((item) => ({
    route: `reactive/${item.path}`,
    title: `${item.title}`
  }));

  authMenu = [{
    title: 'Registro', route: './auth'
  }];

  
  countryMenu = [{
    title: 'Paises', route: './country'
  }]

 }
