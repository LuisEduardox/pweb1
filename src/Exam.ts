import type Answer from "./Answer";
import type Weight from "./Weight";

export default class Exam{
    private weight: Weight;
    private answer: Answer;
    private exams: Answer[];

    constructor(answer: Answer, weight: Weight, exams: Answer[] = []){
        this.weight = weight;
        this.answer = answer;
        this.exams = exams;
    }

    get pesos(): Weight{
        return this.weight;
    }

    get repostas(): Answer{
        return this.answer;
    }

    public add(exam: Answer): void{
        this.exams.push(exam);
    }

    public avg(): number{
        if (this.exams.length === 0) {
            return 0;
        }

        let total = 0;
        const weights = this.weight.pesosDoExame;
        const correctAnswers = this.answer.repostasDoExame;

        for (let i = 0; i < this.exams.length; i++) {
            const exam = this.exams[i];
            if (exam === undefined) {
                continue;
            }

            let score = 0;
            const studentAnswers = exam.repostasDoExame;

            for (let j = 0; j < studentAnswers.length; j++) {
                const studentAnswer = studentAnswers[j];
                const correctAnswer = correctAnswers[j];
                const weight = weights[j];

                if (studentAnswer !== undefined && correctAnswer !== undefined && studentAnswer === correctAnswer && weight !== undefined) {
                    score += weight;
                }
            }

            total += score;
        }

        return total / this.exams.length;
    }

    public min(count = 1): number[]{
        const scores: number[] = [];
        const weights = this.weight.pesosDoExame;
        const correctAnswers = this.answer.repostasDoExame;

        for (let i = 0; i < this.exams.length; i++) {
            const exam = this.exams[i];
            if (exam === undefined) {
                continue;
            }

            let score = 0;
            const studentAnswers = exam.repostasDoExame;

            for (let j = 0; j < studentAnswers.length; j++) {
                const studentAnswer = studentAnswers[j];
                const correctAnswer = correctAnswers[j];
                const weight = weights[j];

                if (studentAnswer !== undefined && correctAnswer !== undefined && studentAnswer === correctAnswer && weight !== undefined) {
                    score += weight;
                }
            }

            scores.push(score);
        }

        const sorted = scores.sort((a, b) => a - b);
        return sorted.slice(0, Math.max(0, Math.trunc(count)));
    }

    public max(count = 1): number[]{
        const scores: number[] = [];
        const weights = this.weight.pesosDoExame;
        const correctAnswers = this.answer.repostasDoExame;

        for (let i = 0; i < this.exams.length; i++) {
            const exam = this.exams[i];
            if (exam === undefined) {
                continue;
            }

            let score = 0;
            const studentAnswers = exam.repostasDoExame;

            for (let j = 0; j < studentAnswers.length; j++) {
                const studentAnswer = studentAnswers[j];
                const correctAnswer = correctAnswers[j];
                const weight = weights[j];

                if (studentAnswer !== undefined && correctAnswer !== undefined && studentAnswer === correctAnswer && weight !== undefined) {
                    score += weight;
                }
            }

            scores.push(score);
        }

        const sorted = scores.sort((a, b) => b - a);
        return sorted.slice(0, Math.max(0, Math.trunc(count)));
    }

    public lt(limit: number): number[]{
        const scores: number[] = [];
        const weights = this.weight.pesosDoExame;
        const correctAnswers = this.answer.repostasDoExame;

        for (let i = 0; i < this.exams.length; i++) {
            const exam = this.exams[i];
            if (exam === undefined) {
                continue;
            }

            let score = 0;
            const studentAnswers = exam.repostasDoExame;

            for (let j = 0; j < studentAnswers.length; j++) {
                const studentAnswer = studentAnswers[j];
                const correctAnswer = correctAnswers[j];
                const weight = weights[j];

                if (studentAnswer !== undefined && correctAnswer !== undefined && studentAnswer === correctAnswer && weight !== undefined) {
                    score += weight;
                }
            }

            if (score < limit) {
                scores.push(score);
            }
        }

        return scores;
    }

    public gt(limit: number): number[]{
        const scores: number[] = [];
        const weights = this.weight.pesosDoExame;
        const correctAnswers = this.answer.repostasDoExame;

        for (let i = 0; i < this.exams.length; i++) {
            const exam = this.exams[i];
            if (exam === undefined) {
                continue;
            }

            let score = 0;
            const studentAnswers = exam.repostasDoExame;

            for (let j = 0; j < studentAnswers.length; j++) {
                const studentAnswer = studentAnswers[j];
                const correctAnswer = correctAnswers[j];
                const weight = weights[j];

                if (studentAnswer !== undefined && correctAnswer !== undefined && studentAnswer === correctAnswer && weight !== undefined) {
                    score += weight;
                }
            }

            if (score > limit) {
                scores.push(score);
            }
        }

        return scores;
    }
}