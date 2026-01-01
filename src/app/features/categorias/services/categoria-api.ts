import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../../environments/environment';
import {Categoria} from '../models/categoria';
import {CategoriaCreateDto} from '../models/categoria-create-dto';

@Injectable({
  providedIn: 'root',
})
export class CategoriaApi {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/Categoria`;

  lista(){
    return this.http.get<Categoria[]>(this.apiUrl);
  }

  criar(dto:CategoriaCreateDto){
    return this.http.post<CategoriaCreateDto>(this.apiUrl, dto);
  }

  excluir(id:number){
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
