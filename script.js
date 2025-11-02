const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".button");
const operators = document.querySelectorAll(".operator");

// 초기값
let currentNum = "0";
// firstOperand, operator 변수 초기화
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;

// compute 함수 사칙연산
function compute(a, operate, b){
    a = Number(String(a).replace(/,/g, ""));
    b = Number(String(b).replace(/,/g, ""));
    switch (operate){
        case "+":
            return a + b;
            // break;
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

// 모든 버튼에 클릭 리스너 등록
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        // if (button.classList.contains("equal")){}
        const value = button.textContent;
        // 각 버튼 value를 콘솔에 출력
        console.log(value);
        // class = "number" 0~9 처리
        if(button.classList.contains("number")){
            // 현재 화면 숫자가 8자리 이상이면 입력 안되게 막음
            if (display.textContent.length >= 8 && !waitingForSecondOperand) return;
            // waitingForSecondOperand 나 현재 화면이 "0"이면 새 숫자로 교체, 0 여러번 막기
            if(waitingForSecondOperand || display.textContent === "0"){
                display.textContent = String(value);
                waitingForSecondOperand = false;
            } else {
                const raw = display.textContent.replace(/,/g, "");
                const nextRaw = raw + String(value);
                display.textContent = nextRaw.replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
                /*
                display.textContent += String(value);
                // .replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
                */
            }
        }
        // "." 처리
        if (button.classList.contains("point")) {
            // "."을 포함하고 있다면 "." 입력을 막는다
            if(display.textContent.includes(".")) {
                return;
                // 초기값 0일때, 0. 으로 시작
            } else if(display.textContent === "0") {
                display.textContent = "0.";
            } else {
                display.textContent += ".";
            }
        }
        // display를 0으로 초기화
        if (button.id === "button__AC") {
            display.textContent = "0";
            // 피연산자 및 연산자 초기화
            firstOperand = null;
            operator = null;
            waitingForSecondOperand = false;
            return;
        }
        // button class = "operator" 
        if (button.classList.contains("operator")){
            // 현재 화면의 숫자를 display에 표시
            const current = display.textContent;
            // 현재 숫자와 누른 연산자 디버깅
            console.log(current, value);

            // 첫 피연산자가 없다면 지금 값을 첫 피연산자로 저장
            if (firstOperand === null){
                firstOperand = current;
            // 연산자 이고 두번쨰 피연산자가 아니라면
            } else if (operator != null && !waitingForSecondOperand){
                // 첫피연산자와 display에 표시된 값을 계산
                const result = compute(firstOperand, operator, current);
                // 계산된 값을 화면에 표시한다.
                display.textContent = String(result).slice(0, 16)
                // 결과를 다음 계산의 첫 피연산자로 사용
                firstOperand = parseFloat(result);
            }
            // 방금 누른 연산자 저장
            operator = value;
            // 다음 숫자부터 새로 표시
            waitingForSecondOperand = true;
            return;
        }
        // = 버튼 처리
        if (button.classList.contains("equal")){
            // 첫 피연산자 또는 연산자가 없다면 no return
            if (firstOperand === null || operator === null) return;
            // secondValue를 현재 표시된 값으로 변수 지정
            const secondValue = display.textContent;
            // 계산된 값을 result로 변수 지정
            const result = compute(firstOperand, operator, secondValue);
            
            // result를 화면에 표시
            display.textContent = String(result).slice(0, 16)
                .replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
            // result를 다음 firstOperand로
            firstOperand = parseFloat(result);
            // 연산자 종료
            operator = null;
            // 다음 숫자부터 새로 표시
            waitingForSecondOperand = true;
            return;
        }
    });
});

/*
let a = 0;
let b = '';  

function handleNumber(num) {
    if (display.textContent === "0" && num === "0") {
        console.log(num);
        return
       
    } else {
        b = b + num;
        console.log(2);
    }
    display.textContent = b;
}
// '1' + '1' 
period.addEventListener("click", (event) => {
    if (display.textContent === "0") {
        display.textContent = 0.
    }
    ;
})

buttons.addEventListener("click", (event) => {
    const target = event.target;

    if (!target.classList.contains("button")) return;

    if (target.classList.contains("number")) {
        handleNumber(target.textContent);
    }
});
*/