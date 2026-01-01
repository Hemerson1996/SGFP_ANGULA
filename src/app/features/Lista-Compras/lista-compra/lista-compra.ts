import {Component, computed, signal} from '@angular/core';
import {IlistaCompras} from '../Interfaces/ilista-compras';
import {ListaComprasService} from '../Services/lista-compras-service';
import {ScrollPanel} from 'primeng/scrollpanel';
import {TableModule} from 'primeng/table';
import {CurrencyPipe, NgIf} from '@angular/common';
import {FloatLabel} from 'primeng/floatlabel';
import {FormsModule} from '@angular/forms';
import {InputText} from 'primeng/inputtext';
import {InputNumber} from 'primeng/inputnumber';
import {Button} from 'primeng/button';
import {StyleClass} from 'primeng/styleclass';

@Component({
  selector: 'app-lista-compra',
  imports: [
    ScrollPanel,
    TableModule,
    CurrencyPipe,
    FloatLabel,
    FormsModule,
    InputText,
    InputNumber,
    Button,
    NgIf,
  ],
  templateUrl: './lista-compra.html',
  styleUrl: './lista-compra.css',
})
export class ListaCompra {
  itens = signal<IlistaCompras[]>([]);

  totalLista = computed(()=>this.itens().reduce(
    (acc,item)=>acc + (item?.sub_Total_Produtos ?? 0),0))

  nome_Produto='';
  quantidade_Produto= 1;
  valor_Unitario=0;

  constructor(private service:ListaComprasService) {
  }

  ngOnInit() {
    this.service.lista().subscribe(data=>this.itens.set(data));
  }

  adicionar() {
    const item : IlistaCompras = {
      usuario_Id:1,
      categoria_Id:1,
      nome_Produto:this.nome_Produto,
      valor_Unitario:this.valor_Unitario,
      quantidade_Produto:this.quantidade_Produto,
      sub_Total_Produtos:this.quantidade_Produto * this.valor_Unitario,
      data_Compra_Produtos:new Date()
    }
    this.service.adicionar(item).subscribe({
      next:(response)=>{
        console.log(response);
        this.itens.update(lista => [...lista, response]);
      },
        error: (err) => {
        console.error('❌ Erro ao cadastrar item:', err);
      }

    });
  }

  remover(item:number) {
    this.service.remover(item!).subscribe(() =>{
      this.itens.update(lista=>lista.filter(i=>i.itemListaCompra_Id !== item));
    });
  }
}
