const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".button");
const operators = document.querySelectorAll(".operator");

let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;
// 사칙연산 함수 compute
function compute(a, operate, b){
    a = Number(String(a).replace(/,/g, ""));
    b = Number(String(b).replace(/,/g, ""));
    switch (operate){
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "x":
            return a * b;
        case "/":
            return b === 0 ? NaN : a / b;
        default:
            return;
    }
}
// forEach로 buttons를 순환
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.textContent;
        console.log(value); // 요구 사항 : 변수 value를 콘솔에 출력
        // 숫자 처리 코드
        if(button.classList.contains("number")){
            if(display.textContent.length >= 8 && !waitingForSecondOperand) return;
            if(waitingForSecondOperand || display.textContent === "0"){
                display.textContent = String(value);
                waitingForSecondOperand = false;
            } else {
                const raw = display.textContent.replace(/,/g, "");
                const nextRaw = raw + String(value);
                display.textContent = nextRaw.replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            }
        }
        // 소수점 처리 코드
        if(button.classList.contains("point")){
            if(display.textContent.includes(".")) return;
            if(display.textContent === "0"){
                display.textContent = "0.";
            } else {
                display.textContent += ".";
            }
        }
        // 초기화 처리 코드
        if(button.id === "button__AC"){
            display.textContent = 0;
            firstOperand = null;
            operator = null;
            waitingForSecondOperand = false;
        }
        // 연산자 처리 코드
        if(button.classList.contains("operator")){
            const current = display.textContent;
            console.log(current, value); // 요구 사항 : 첫번째 피연산자와 연산자 콘솔에 출력
            if(firstOperand === null){
                firstOperand = current;
            } else if(operator != null && !waitingForSecondOperand){
                const result = compute(firstOperand, operator, current);
                display.textContent = result;
                firstOperand = palseFloat(result);
            }
            operator = value;
            waitingForSecondOperand = true;
            return;
        }
        // 부등호 처리 코드
        if(button.classList.contains("equal")){
            if(firstOperand === null || operator === null) return;
            const secondOperand = display.textContent;
            const result = compute(firstOperand, operator, secondOperand);

            display.textContent = String(result).slice(0, 16)
                .replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            firstOperand = parseFloat(result);
            operator = null;
            waitingForSecondOperand = true;
            return;
        }
        // invert 처리 코드
        if(button.id === "button__invert"){
            const current = display.textContent;
            if (current === "0"){
                display.textContent = "-0";
            } else if (current.startsWith("-")) {
                display.textContent = current.slice(1);
            } else {
                display.textContent = "-" + current;
            }
            return;
        }
        // 퍼센트 처리 코드
        if (button.id === "button__percent") {
            // 콤마 쓰면 제거
            const current = display.textContent.replace(/,/g, "");

            const result = Number(current) / 100;
            display.textContent = String(result);
            return;
        }
    });
});
