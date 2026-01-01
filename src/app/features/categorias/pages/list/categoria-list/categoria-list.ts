import {Component, inject, signal} from '@angular/core';
import {CategoriaApi} from '../../../services/categoria-api';
import {Categoria} from '../../../models/categoria';
import {RouterLink} from '@angular/router';
import {TableModule} from 'primeng/table';
import {Button, ButtonDirective} from 'primeng/button';
import {Toast} from 'primeng/toast';
import {ConfirmPopup, ConfirmPopupModule} from 'primeng/confirmpopup';
import {ConfirmationService, MessageService} from 'primeng/api';
import {Card} from 'primeng/card';


@Component({
  selector: 'app-categoria-list',
  imports: [
    RouterLink,
    TableModule,
    ButtonDirective,
    Toast,
    ConfirmPopup,
    Button,
    ConfirmPopupModule,
    Card
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './categoria-list.html',
  styleUrl: './categoria-list.css',
})
export class CategoriaList {
private service = inject(CategoriaApi);
categories= signal<Categoria[]>([]);

  constructor(
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {
  this.carregar();
}
carregar() {
  this.service.lista().subscribe(this.categories.set);
}

confirm1(event:Event,id:number) {
  this.confirmationService.confirm({
    target: event.currentTarget as EventTarget,
    message: 'Deseja realmente excluir a categoria?',
    icon: 'pi pi-info-circle',
    acceptLabel: 'Sim',
    rejectLabel: 'Não',
    rejectButtonProps: {
      label: 'Cancel',
      severity: 'secondary',
      outlined: true
    },
    acceptButtonProps: {
      label: 'Delete',
      severity: 'danger'
    },
    accept: () => {
      console.log(id);
      this.messageService.add({ severity: 'success', summary: 'Confirmado', detail: 'Categoria Removida com Sucesso', life: 3000 });
    },
    reject: () => {
      this.messageService.add({ severity: 'error', summary: 'Rejeitado', detail: 'Foi rejeirada a remoção', life: 3000 });
    }
  });
}

excluir(id:number){
  this.service.excluir(id).subscribe(()=>this.carregar());
}

  protected readonly confirm = confirm;
}

