import { Component } from '@angular/core';
import {TieredMenu} from 'primeng/tieredmenu';
import {MenuItem} from 'primeng/api';
import {Router} from '@angular/router';
import {PanelMenu} from 'primeng/panelmenu';
import {Menu} from 'primeng/menu';

@Component({
  selector: 'app-menu',
  imports: [
    Menu
  ],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Navbar {
  items:MenuItem[] | undefined;
  constructor(private router:Router) {
  }

  ngOnInit() {
    this.items =[
      {
        label:'Dashboard',
        items:[
          {
            label: 'Home',
            icon:'pi pi-home',
            routerLink:'/'
          }
        ]
      }
      ,{
        label:'Gasto',
        icon:'pi pi-pencil',
        items:[{
          label:'Compras do Mês',
          icon: 'pi pi-cart-plus',
          routerLink:'lista-compras'
        }
        ]
      }
    ]
  }
}
