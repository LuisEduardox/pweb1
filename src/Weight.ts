
export default class Weight{
    private pesos: number[];

    constructor(vetorPesos: number[]){
        this.pesos =  vetorPesos;
    }

    get pesosDoExame(): number[]{
        return this.pesos;
    }
}