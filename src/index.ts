import Answer from "./Answer";
import Exam from "./Exam";
import Weight from "./Weight";

const gabarito = new Answer(["a", "b", "c", "d", "e"]);
const pesos = new Weight([2, 2, 2, 2, 2]);

const prova = new Exam(gabarito, pesos);

prova.add(new Answer(["a", "b", "c", "d", "e"]));
prova.add(new Answer(["a", "b", "x", "d", "x"]));
prova.add(new Answer(["a", "x", "x", "x", "x"]));
prova.add(new Answer(["x", "x", "x", "x", "x"]));

console.log("Media:", prova.avg());
console.log("Menores notas:", prova.min());
console.log("2 menores:", prova.min(2));
console.log("Maiores notas:", prova.max());
console.log("2 maiores:", prova.max(2));
console.log("Notas menores que 3:", prova.lt(3));
console.log("Notas maiores que 3:", prova.gt(3));
