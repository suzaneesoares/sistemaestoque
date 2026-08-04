export interface Estoque {
    id_estoque?: number;
    id?: number; 
    localizacao: string;
    quantidade: number;
    id_produto?: number;
    produto?: {          
        id: number;
    };
}