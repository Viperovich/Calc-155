document.addEventListener('DOMContentLoaded', function() {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.btn');
    //todo : 
    let disp = '';
    let realA = '';
    let realB = '';
    let memA = '';
    let flotA = false;
    let flotB = false;
    let flotn = false;

    let sign = '';
    let memorysign = false;

    let mem = '';
    let expOrder = '';
    let lastOperation = null;
    let lastOperand = null;


    let expV = false;
    let finish = false;
    let overflow = false;
    const wheelValue = document.getElementById('wheel-value');
    const topLabel = document.querySelector('.top-label');
    const bottomLabel = document.querySelector('.bottom-label');
    const topArrow = document.querySelector('.top-arrow');
    const bottomArrow = document.querySelector('.bottom-arrow');
    
    // Все возможные позиции колесика
    const positions = [
        {value: 0, top: '2', bottom: '10'},
        {value: 2, top: '4', bottom: '0'},
        {value: 4, top: '6', bottom: '2'},
        {value: 6, top: '8', bottom: '4'},
        {value: 8, top: '10', bottom: '6'},
        {value: 10, top: '0', bottom: '8'}
    ];
    
    let currentPosition = 0;
    const digit = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', ','];
    const memOperands =['П-','П+', 'ИП','СП']; 
    const twoOperands =['-', '+', '×', '÷'];


    // Функция обновления экрана
    function updateDisplay(value) {
        display.textContent = value;
    }

    // Очистка
    function clearAll(){
    if(overflow){
        disp = '';
        realA = '';
        realB = '';
        flotA = false;
        flotB = false;
        flotn = false;
        
        sign = '';
        memorysign = false;
        
        
        lastOperation = null;
        lastOperand = null;
        

        currentPosition = 0;
        wheelValue.textContent = currentPosition;
        topLabel.textContent = currentPosData.top;
        bottomLabel.textContent = currentPosData.bottom;
        finish = false;
        overflow = false;
        display.textContent = '0';
        return;
    }
    
    disp = '';
    realA = '';
    realB = '';
    flotA = false;
    flotB = false;
    flotn = false;
    
    sign = '';
    memorysign = false;
    
    lastOperation = null;
    lastOperand = null;
    
    currentPosition = 0;
    updateWheelDisplay();
    finish = false;
    overflow = false;
    display.textContent = '0';
    console.log(disp,realA,realB,sign,finish)
}

    function OverFlowing(){
        display.textContent = ". . . . . . . .";
    }

    // Выполнение операции
    function executeLastOperation() {
        if(overflow) {
            OverFlowing();
            return;
        }
                if (sign && realB !== '') {
                    switch(sign){
                        case '+':
                            realA = (+realB) + (+realA);
                            break;
                        case '-':
                            console.log(realA ,realB, memA);
                            if(realB !== memA) realA = realB - realA;
                            else realA = realA - memA;
                            break;
                        case '×':
                            if(realB === '') realA = realA * realA;
                            else realA = realB * realA;
                            break;
                        case '÷':
                            if(realA === '' || realA === 0){
                                display.textContent = ". . . . . . . .";
                                disp = 0;
                                realA = disp;
                                return;
                            }
                            if(realB !== memA) realA = realB / realA;
                            else realA = realA / memA;
                            break;
                        case '':
                            break;  
                    
                    }
                    lastOperation = sign;
                    lastOperand = memA;
                    realB ='';  
                }
                else if(sign && realB === '' && finish === false){
                    
                    lastOperation = sign;
                    realB =  memA;
                    lastOperand = memA;
                }
                let aStr = realA.toString();
                if((aStr.includes('9999999999') || aStr.includes('000000001') || aStr.includes('000000002'))){
                    if(realA.toFixed(11) !== 0) realA = realA.toFixed(11);
                }
                expOrder = '';
                update1();
                return;
    }
    function update1(){
        if(flotA || flotB) flotn = true;
        let aStr = Math.abs(realA).toString();
        if(aStr.length > 12 && flotn){
            realA = parseFloat(realA.toString().slice(0, 12))
        }
        else if(aStr.length === 12 && flotn){
            if(realA.toString().includes(',') === false){
                if(flotA) flotA =false;
                if(flotB) flotB = false;
                flotn = false;
            }
        }
        if(aStr.length > 11 && !flotn){
            realA = parseFloat(realA.toString().slice(0, 11));
        }
        aStr = Math.abs(realA).toString();
        if(aStr.includes('e')){
            realA = parseFloat(exponentialForm[0]); 
        }
        let decimals = currentPosition; // сколько знаков после запятой
        let formatted = Number(realA).toFixed(decimals);
        disp = formatted;
        if(disp !== '')updateDisplay(disp);
        else updateDisplay(0);
    }
    // Обработка клика по кнопкам
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.textContent;

            // Если цифра или запятая
        if(digit.includes(key)){
        if(overflow) {
            OverFlowing();
            return;
        }
                if(sign === ''){
                    if(key === ',' && (disp === '' || disp === '0')){
                        disp = '0.';
                        flotB = true;
                        realA = 0;
                        display.textContent = disp;
                        updateDisplay(disp);
                        return;
                    }
                    else if(key === ','){
                        if(flotB === false) disp+='.';
                        flotB = true;
                        realA = disp;
                        display.textContent = disp;
                        updateDisplay(disp);
                        return;
                    }
                    else{
                        if(disp.toString().length <= 12 && flotB){ 
                            if(memorysign !== false){
                                disp =key;
                                memorysign = false;
                                }
                                else disp += key
                            realA = disp;
                            updateDisplay(disp);
                            return;
                        }
                        else if(disp.toString().length <= 11){
                            if(key === '0' && (disp === '' || disp === '0' || disp === 0)){
                                display.textContent = 0;
                                signdisplay.textContent = '';
                                return;
                            }
                            if(memorysign !== false){
                            disp =key;
                            memorysign = false;
                            }
                            else disp += key
                        }
                        else if(memorysign !== false){
                            disp =key;
                            memorysign = false;
                            }
                        realA = disp;
                        updateDisplay(disp);
                    }
                }
                else if(realA !== ''  && realB === '' && finish){
                    if(memorysign === false){
                        realB = memA;
                        console.log(realB, "<-b");
                    }
                    else memorysign = false;
                    disp = '';
                    if(key === ',' && (disp === '' || disp === '0')){
                        disp = '0.';
                        flotA = true;
                        realA = 0;
                        display.textContent = disp;
                        updateDisplay(disp);
                        return;
                    } 
                    else if(key === ','){
                        if(flotA === false) disp= disp + ',';
                        flotA = true;
                        realA = disp;
                        display.textContent = disp;
                        updateDisplay(disp);
                        return;
                    }
                    
                    realA = key;
                    disp = realA;
                    finish = false;
                    updateDisplay(disp);
                    return;
                }
                else if(sign !== ''){
                    if(realB === ''){
                        realB = realA;
                        console.log(realB);
                        disp = '';
                        realA = disp;
                    }
                    if(key === ',' && (disp === '' || disp === '0')){
                        disp = '0.';
                        flotA = true;
                        realA = 0;
                        display.textContent = disp;
                        updateDisplay(disp);
                        return;
                    } 
                    else if(key === ','){
                        if(disp.toString().includes('.') === false) disp= disp + '.';
                        flotA = true;
                        realA = disp;
                        display.textContent = disp;
                        updateDisplay(disp);
                        return;
                    }
                    else{
                        if(disp.toString().length <= 12 && flotA){ 
                            if(memorysign !== false){
                                disp =key;
                                memorysign = false;
                                }
                                else disp += key
                            realA = disp;
                            updateDisplay(disp);
                            return;
                        }
                        if(disp.toString().length <= 11){
                            if(key === '0' && disp === ''){
                                disp = 0;
                                display.textContent = 0;
                                signdisplay.textContent = '';
                                return;
                            }
                            else if(disp === 0 || disp === "0"){
                                 disp = key;
                                 realA = disp;
                                 updateDisplay(disp);
                                 return;
                                }
                            else if(memorysign !== false){
                                    disp =key;
                                    memorysign = false;
                                    }
                            else disp += key
                        } 
                        else if(memorysign !== false){
                            disp =key;
                            memorysign = false;
                            }
                        realA = disp;
                        updateDisplay(disp);
                        
                    }
            }         
    }

            // Если операция
        if (twoOperands.includes(key)) {
        memA = realA;
        
        if(sign !== lastOperation && finish){
            realB = '';
            if(disp !== '')updateDisplay(disp);
             else display.textContent = 0;
            return;
        }
        if(realB !== '' || sign === key){
            executeLastOperation();
        } 
        else{
             if(disp !== '')updateDisplay(disp);
             else display.textContent = 0;
        }
        sign = key;
        return;
        }
        if(memOperands.includes(key)){
            if(overflow) {
                OverFlowing();
                return;
            }
            if(realA === '')realA = 0;
            let signm = key;
            switch (signm) {
                case 'П+':
                    mem = (+mem) + (+realA);
                    break;
                case 'П-':
                    mem = mem - realA;
                    break;
                case 'ИП':
                    realA = mem;
                    break;
                case 'СП':
                    mem = 0;
                    break;
            }
            finish = false;
            memorysign = true;
            realA = mem;
            update1();
            realA = '';
            sign = '';
        }

            // Кнопка "="
        if (key === '=') {
            if (lastOperation && lastOperand !== null && realB === '') {
                realB = memA;
                executeLastOperation();
            }
            else {
                memA = realA;
                executeLastOperation();
            }
            finish = true;
        }

            // Кнопка "С"
        if (key === 'С') {
                clearAll();
            }
        if (key === 'СК'){
            disp = '';
            realA = 0;
            if(realB !== '' || memA !== '') flotA = false;
            else flotB = false;
            flotn = false;
            memorysign = false;
            display.textContent = '0';
            return;
        }
        
        });
    });

    // Изначально
    updateDisplay('0');

    
    
    // Функция обновления отображения
    function updateWheelDisplay() {
        const currentPosData = positions.find(p => p.value === currentPosition);
        
        wheelValue.textContent = currentPosition;
        topLabel.textContent = currentPosData.top;
        bottomLabel.textContent = currentPosData.bottom;
        
        console.log('Положение запятой установлено:', currentPosition);
        // Здесь будет логика применения значения к калькулятору
    }
    
    // Функция для вращения колесика вверх
    function rotateUp() {
        const currentIndex = positions.findIndex(p => p.value === currentPosition);
        const nextIndex = (currentIndex + 1) % positions.length;
        currentPosition = positions[nextIndex].value;
        updateWheelDisplay();
        update1();
    }
    
    // Функция для вращения колесика вниз
    function rotateDown() {
        const currentIndex = positions.findIndex(p => p.value === currentPosition);
        const prevIndex = (currentIndex - 1 + positions.length) % positions.length;
        currentPosition = positions[prevIndex].value;
        updateWheelDisplay();
        update1();
    }
    
    // Обработчики кликов на стрелки
    topArrow.addEventListener('click', rotateUp);
    bottomArrow.addEventListener('click', rotateDown);
    
    // Инициализация начального состояния
    updateWheelDisplay();
    
    // Добавим анимацию при клике
    function addClickAnimation(element) {
        element.style.transform = 'scale(0.95)';
    }
    
    topArrow.addEventListener('click', () => addClickAnimation(wheelValue));
    bottomArrow.addEventListener('click', () => addClickAnimation(wheelValue));
});
