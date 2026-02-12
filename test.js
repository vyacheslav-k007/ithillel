let base = 5;
let power = 3;
let result = 1;

if (base <= 0) {
    console.log("Невалідне число для base");
} else {
    for (let i = 0; i < power; i++) {
        result = result * base;
    }
    console.log(result);
}