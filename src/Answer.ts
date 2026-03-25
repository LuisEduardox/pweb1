
export default class Answer{
    private answer: string[]

    constructor(answer: string[]){
        this.answer = answer;
    }

    get repostasDoExame(): string[]{
        return this.answer ;
    } 
}