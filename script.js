

let inputBox = document.getElementById("inputbox");
let buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach((button) => {
    button.onclick = () => {

        let value = button.innerText;

        if (value === "AC") {

            expression = "";
            inputBox.value = "";

        } 
        else if (value === "DEL") {

            expression = expression.slice(0, -1);
            inputBox.value = expression;

        } 
        else if (value === "=") {

            try {
                expression = eval(expression).toString();
                inputBox.value = expression;
            } catch {
                inputBox.value = "Error";
                expression = "";
            }

        } 
        

       
        else {

            expression += value;
            inputBox.value = expression;

        }

    };
});

