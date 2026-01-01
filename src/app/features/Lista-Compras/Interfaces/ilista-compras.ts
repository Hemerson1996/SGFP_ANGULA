export interface IlistaCompras {

  itemListaCompra_Id?:number;
  usuario_Id:number;
  categoria_Id:number;
  nome_Produto:string;
  valor_Unitario:number;
  quantidade_Produto:number|null;
  sub_Total_Produtos:number;
  data_Compra_Produtos:Date|string;
  tipoVariacao?:number;
  percentualVariacao?:number;
}
