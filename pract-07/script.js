function calcTask1() {
    let a = Number(document.getElementById("t1_a").value);
    let b = Number(document.getElementById("t1_b").value);
    let c = Number(document.getElementById("t1_c").value);

    if (a <= 0 || b <= 0 || c <= 0) {
        document.getElementById("res1").innerText = "Введіть коректні числа більше 0";
        return;
    }
    if (a + b <= c || a + c <= b || b + c <= a) {
        document.getElementById("res1").innerText = "Такого трикутника не існує";
        return;
    }

    let p = (a + b + c) / 2;
    let s = Math.sqrt(p * (p - a) * (p - b) * (p - c));
    document.getElementById("res1").innerText = "Площа: " + s.toFixed(2);
}

function calcTask2() {
    let a = Number(document.getElementById("t2_a").value);
    let b = Number(document.getElementById("t2_b").value);
    let angle = Number(document.getElementById("t2_angle").value);

    if (a <= 0 || b <= 0 || angle <= 0 || angle >= 180) {
        document.getElementById("res2").innerText = "Перевірте правильність даних";
        return;
    }

    let rad = angle * Math.PI / 180;
    let s = 0.5 * a * b * Math.sin(rad);
    document.getElementById("res2").innerText = "Площа: " + s.toFixed(2);
}

function calcTask3() {
    let a = Number(document.getElementById("t3_a").value);
    let h = Number(document.getElementById("t3_h").value);

    if (a <= 0 || h <= 0) {
        document.getElementById("res3").innerText = "Введіть числа більше 0";
        return;
    }

    let s = 0.5 * a * h;
    document.getElementById("res3").innerText = "Площа: " + s.toFixed(2);
}

function calcTask5() {
    let a = Number(document.getElementById("t5_a").value);
    let b = Number(document.getElementById("t5_b").value);
    let c = Number(document.getElementById("t5_c").value);
    let r = Number(document.getElementById("t5_r").value);

    if (a <= 0 || b <= 0 || c <= 0 || r <= 0) {
        document.getElementById("res5").innerText = "Введіть числа більше 0";
        return;
    }

    let s = (a * b * c) / (4 * r);
    document.getElementById("res5").innerText = "Площа: " + s.toFixed(2);
}

function calcTask6() {
    let str = document.getElementById("t6_num").value.trim();

    if (str === "" || isNaN(str)) {
        document.getElementById("res6").innerText = "Введіть коректне число";
        return;
    }

    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed = reversed + str[i];
    }

    if (str === reversed) {
        document.getElementById("res6").innerText = "Число є паліндромом";
    } else {
        document.getElementById("res6").innerText = "Число НЕ є паліндромом";
    }
}

function calcTask7() {
    let w1 = document.getElementById("t7_w1").value.toLowerCase().trim();
    let w2 = document.getElementById("t7_w2").value.toLowerCase().trim();

    if (w1 === "" || w2 === "") {
        document.getElementById("res7").innerText = "Введіть обидва слова";
        return;
    }

    if (w1.length !== w2.length) {
        document.getElementById("res7").innerText = "не анаграма";
        return;
    }

    let sorted1 = w1.split("").sort().join("");
    let sorted2 = w2.split("").sort().join("");

    if (sorted1 === sorted2) {
        document.getElementById("res7").innerText = "анаграма";
    } else {
        document.getElementById("res7").innerText = "не анаграма";
    }
}

function calcTask8() {
    let n = Number(document.getElementById("t8_n").value);

    if (n <= 0 || !Number.isInteger(n)) {
        document.getElementById("res8").innerText = "Введіть ціле число від 1";
        return;
    }

    if (n === 1 || n === 2) {
        document.getElementById("res8").innerText = "Число Фібоначчі: 1";
        return;
    }

    let prev1 = 1;
    let prev2 = 1;
    let current = 0;

    for (let i = 3; i <= n; i++) {
        current = prev1 + prev2;
        prev1 = prev2;
        prev2 = current;
    }

    document.getElementById("res8").innerText = "Число Фібоначчі: " + current;
}

function calcTask9() {
    let num = Number(document.getElementById("t9_num").value);

    if (num <= 0 || !Number.isInteger(num)) {
        document.getElementById("res9").innerText = "Число не належить послідовності";
        return;
    }

    if (num === 1) {
        document.getElementById("res9").innerText = "Число належить послідовності Фібоначчі";
        return;
    }

    let a = 1;
    let b = 1;
    let next = a + b;

    while (next < num) {
        a = b;
        b = next;
        next = a + b;
    }

    if (next === num) {
        document.getElementById("res9").innerText = "Число належить послідовності Фібоначчі";
    } else {
        document.getElementById("res9").innerText = "Число НЕ належить послідовності";
    }
}