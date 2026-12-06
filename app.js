const num1Input = document.getElementById('a');
const num2Input = document.getElementById('b');
const resultP = document.getElementById('result');


document.querySelectorAll('#operations button').forEach(button => {
    button.onclick = () => {
        const operation = button.getAttribute('data-op');
        const n1 = parseFloat(num1Input.value);
        const n2 = parseFloat(num2Input.value);

        if (isNaN(n1) || isNaN(n2)) {
            resultP.textContent = "Please enter valid numbers!";
            return;
        }

        let res;
        switch (operation) {
            case '+': res = n1 + n2; break;
            case '-': res = n1 - n2; break;
            case '*': res = n1 * n2; break;
            case '/': 
                if (n2 === 0) {
                    resultP.textContent = "Error: Cannot divide by zero!";
                    return;
                }
                res = n1 / n2; 
                break;
        }
        resultP.textContent = `Result: ${res}`;
    };
});