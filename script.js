function showVariables() {
    let output = "";

    var x = 10;
    var x = 20;

    let y = 30;
    y = 40;

    const z = 50;

    output += `var x: ${x} <br>`;
    output += `let y: ${y} <br>`;
    output += `const z: ${z}`;

    document.getElementById("variablesOutput").innerHTML = output;
}

function showDataTypes() {

    let numberExample = 100;
    let stringExample = "Hello JavaScript";
    let booleanExample = true;
    let undefinedExample;
    let nullExample = null;
    let bigIntExample = 12345678901234567890n;

    let objectExample = { name: "Ashok", age: 25 };
    let arr = [1, 2, 3];

    let output = `
        number: ${typeof numberExample} <br>
        string: ${typeof stringExample} <br>
        boolean: ${typeof booleanExample} <br>
        undefined: ${typeof undefinedExample} <br>
        null: ${typeof nullExample} <br>
        bigint: ${typeof bigIntExample} <br>
        object: ${typeof objectExample} <br>
        array: ${typeof arr}
    `;

    document.getElementById("typesOutput").innerHTML = output;
}

function showPrecision() {

    let sum = 0.1 + 0.2;

    let output = `
        0.1 + 0.2 = ${sum} <br>
        0.1 + 0.2 === 0.3 ? ${sum === 0.3}
    `;

    document.getElementById("precisionOutput").innerHTML = output;
}

function showCoercion() {

    let output = `
        1 + "1" = ${1 + "1"} <br>
        1 - "1" = ${1 - "1"} <br>
        "5" * 2 = ${"5" * 2} <br>
        "5" + 2 = ${"5" + 2} <br>
        true + 1 = ${true + 1} <br>
        [] + [] = ${[] + []}
    `;

    document.getElementById("coercionOutput").innerHTML = output;
}