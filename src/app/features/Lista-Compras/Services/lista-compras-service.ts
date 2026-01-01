import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../../environments/environment';
import {IlistaCompras} from '../Interfaces/ilista-compras';

@Injectable({
  providedIn: 'root',
})
export class ListaComprasService {
  private http = inject(HttpClient);
  private apiURL = `${environment.apiUrl}/ItemListaCompras`;
  private apiURLFiltro = `${environment.apiUrl}/ItemListaCompras/mes-atual`;

  adicionar(item:IlistaCompras){
    return this.http.post<IlistaCompras>(this.apiURL, item)
  }

  remover(id:number){
    return this.http.delete<IlistaCompras>(this.apiURL+`?id=${id}`);
  }

  lista(){
    return this.http.get<IlistaCompras[]>(this.apiURLFiltro);
  }
}
