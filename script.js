/* =========================================
   PART 1: DATA STRUCTURES LOGIC
   ========================================= */

/* --- ARRAY LOGIC --- */
let myArray = [];

function renderArray() {
    const container = document.getElementById('array-visual');
    container.innerHTML = ''; 
    myArray.forEach(item => {
        const div = document.createElement('div');
        div.className = 'data-item';
        div.innerText = item;
        container.appendChild(div);
    });
}

function arrayInsert() {
    const input = document.getElementById('array-input');
    const val = input.value;
    if(val === '') return alert("Please enter a value");
    myArray.push(val);
    input.value = '';
    renderArray();
}

function arrayDelete() {
    const input = document.getElementById('array-input');
    const val = input.value;
    const index = myArray.indexOf(val);
    if (index > -1) {
        myArray.splice(index, 1);
    } else {
        alert("Value not found");
    }
    input.value = '';
    renderArray();
}

/* --- STACK LOGIC --- */
let myStack = [];

function renderStack() {
    const container = document.getElementById('stack-visual');
    container.innerHTML = '';
    [...myStack].reverse().forEach(item => {
        const div = document.createElement('div');
        div.className = 'data-item';
        div.style.width = "100%";
        div.style.textAlign = "center";
        div.style.marginBottom = "2px";
        div.innerText = item;
        container.appendChild(div);
    });
}

function stackPush() {
    const input = document.getElementById('stack-input');
    const val = input.value;
    if(val === '') return alert("Enter value");
    myStack.push(val);
    input.value = '';
    renderStack();
    document.getElementById('stack-message').innerText = `Pushed: ${val}`;
}

function stackPop() {
    if(myStack.length === 0) {
        document.getElementById('stack-message').innerText = "Error: Stack is Empty!";
        return;
    }
    const popped = myStack.pop();
    renderStack();
    document.getElementById('stack-message').innerText = `Popped: ${popped}`;
}

function stackPeek() {
    if(myStack.length === 0) {
        document.getElementById('stack-message').innerText = "Stack is Empty.";
    } else {
        const top = myStack[myStack.length - 1];
        document.getElementById('stack-message').innerText = `Peek (Top): ${top}`;
    }
}

function stackDisplay() {
    if(myStack.length === 0) {
        document.getElementById('stack-message').innerText = "Stack is Empty.";
    } else {
        document.getElementById('stack-message').innerText = `Full Stack: [ ${myStack.join(', ')} ]`;
    }
}

/* --- STACK CONVERTER (Infix/Postfix/Prefix) --- */
function getPrecedence(c) {
    if(c === '^') return 3;
    if(c === '*' || c === '/') return 2;
    if(c === '+' || c === '-') return 1;
    return -1;
}

function infixToPostfix(infix) {
    let stack = [];
    let result = "";
    for (let i = 0; i < infix.length; i++) {
        let c = infix[i];
        if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9')) {
            result += c;
        } else if (c === '(') {
            stack.push('(');
        } else if (c === ')') {
            while (stack.length > 0 && stack[stack.length - 1] !== '(') {
                result += stack.pop();
            }
            stack.pop(); 
        } else {
            while (stack.length > 0 && getPrecedence(c) <= getPrecedence(stack[stack.length - 1])) {
                result += stack.pop();
            }
            stack.push(c);
        }
    }
    while (stack.length > 0) result += stack.pop();
    return result;
}

function infixToPrefix(infix) {
    let reversed = infix.split('').reverse().join('');
    let chars = reversed.split('');
    for(let i=0; i<chars.length; i++){
        if(chars[i] === '(') chars[i] = ')';
        else if(chars[i] === ')') chars[i] = '(';
    }
    let swapped = chars.join('');
    let postfix = infixToPostfix(swapped);
    return postfix.split('').reverse().join('');
}

function convertExpression() {
    const input = document.getElementById('infix-input').value;
    if(!input) return alert("Enter an expression e.g. (A+B)");
    document.getElementById('out-infix').innerText = input;
    document.getElementById('out-postfix').innerText = infixToPostfix(input);
    document.getElementById('out-prefix').innerText = infixToPrefix(input);
}

/* --- QUEUE LOGIC --- */
let myQueue = [];

function renderQueue() {
    const container = document.getElementById('queue-visual');
    container.innerHTML = '';
    myQueue.forEach(item => {
        const div = document.createElement('div');
        div.className = 'data-item';
        div.innerText = item;
        container.appendChild(div);
    });
}

function queueEnqueue() {
    const input = document.getElementById('queue-input');
    const val = input.value;
    if(val === '') return alert("Enter value");
    myQueue.push(val);
    input.value = '';
    renderQueue();
}

function queueDequeue() {
    if(myQueue.length === 0) return alert("Queue is empty!");
    myQueue.shift();
    renderQueue();
}

/* --- TREE LOGIC --- */
class TreeNode {
    constructor(val) {
        this.val = parseInt(val);
        this.left = null;
        this.right = null;
    }
}

function insertBST(root, val) {
    if(!root) return new TreeNode(val);
    if(val < root.val) root.left = insertBST(root.left, val);
    else root.right = insertBST(root.right, val);
    return root;
}

let inorderRes = [], preorderRes = [], postorderRes = [];

function inorder(root) {
    if(!root) return;
    inorder(root.left);
    inorderRes.push(root.val);
    inorder(root.right);
}

function preorder(root) {
    if(!root) return;
    preorderRes.push(root.val);
    preorder(root.left);
    preorder(root.right);
}

function postorder(root) {
    if(!root) return;
    postorder(root.left);
    postorder(root.right);
    postorderRes.push(root.val);
}

function processTree() {
    const input = document.getElementById('tree-input').value;
    if(!input) return alert("Enter numbers separated by comma");
    const nums = input.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n));
    if(nums.length === 0) return;
    let root = null;
    nums.forEach(n => root = insertBST(root, n));
    inorderRes = []; preorderRes = []; postorderRes = [];
    inorder(root); preorder(root); postorder(root);
    document.getElementById('out-inorder').innerText = inorderRes.join(' -> ');
    document.getElementById('out-preorder').innerText = preorderRes.join(' -> ');
    document.getElementById('out-postorder').innerText = postorderRes.join(' -> ');
}


/* =========================================
   PART 2: ALGORITHMS LOGIC (RUN BUTTONS)
   ========================================= */

// Function for Python Code (Left Side)
function runAlgo(id) {
    executeLogic(id, `output-${id}`, "Python");
}

// Function for Pseudocode (Right Side)
function runPseudo(id) {
    executeLogic(id, `output-p-${id}`, "Pseudocode");
}

// Shared Logic Function
function executeLogic(id, outputId, type) {
    let outputBox = document.getElementById(outputId);
    outputBox.innerHTML = '<span style="color: yellow;">Running...</span>';

    setTimeout(() => {
        try {
            switch(id) {
                case 1: // Sum
                    let n1 = prompt(`${type}: Enter first number:`);
                    let n2 = prompt(`${type}: Enter second number:`);
                    if(n1 && n2) outputBox.innerText = `> Input: ${n1}, ${n2}\n> Sum: ${Number(n1) + Number(n2)}`;
                    else outputBox.innerText = "> Cancelled";
                    break;

                case 2: // Even Odd
                    let n = prompt(`${type}: Enter a number:`);
                    if(n) outputBox.innerText = `> Input: ${n}\n> Result: ${n % 2 === 0 ? "Even" : "Odd"}`;
                    else outputBox.innerText = "> Cancelled";
                    break;

                case 3: // Max of 3
                    let a = prompt(`${type}: Enter a:`);
                    let b = prompt(`${type}: Enter b:`);
                    let c = prompt(`${type}: Enter c:`);
                    if(a && b && c) outputBox.innerText = `> Input: ${a}, ${b}, ${c}\n> Max: ${Math.max(a, b, c)}`;
                    else outputBox.innerText = "> Cancelled";
                    break;

                case 4: // Factorial
                    let f = prompt(`${type}: Enter number:`);
                    if(f) {
                        let fact = 1; 
                        for(let i=1; i<=f; i++) fact *= i;
                        outputBox.innerText = `> Input: ${f}\n> Factorial: ${fact}`;
                    } else outputBox.innerText = "> Cancelled";
                    break;

                case 5: // Fibonacci
                    let fibN = prompt(`${type}: Enter terms:`);
                    if(fibN) {
                        let arr = [0, 1];
                        for(let i=2; i<fibN; i++) arr.push(arr[i-1] + arr[i-2]);
                        outputBox.innerText = `> Terms: ${fibN}\n> Series: ${arr.slice(0, fibN).join(', ')}`;
                    } else outputBox.innerText = "> Cancelled";
                    break;

                case 6: // Prime
                    let p = prompt(`${type}: Enter number:`);
                    if(p) {
                        let isPrime = true;
                        if(p < 2) isPrime = false;
                        for(let i=2; i<p; i++) if(p%i===0) isPrime=false;
                        outputBox.innerText = `> Input: ${p}\n> ${isPrime ? 'Prime' : 'Not Prime'}`;
                    } else outputBox.innerText = "> Cancelled";
                    break;

                case 7: // Swap
                    let s1 = prompt(`${type}: Enter A:`);
                    let s2 = prompt(`${type}: Enter B:`);
                    if(s1 && s2) outputBox.innerText = `> Before: A=${s1}, B=${s2}\n> After: A=${s2}, B=${s1}`;
                    else outputBox.innerText = "> Cancelled";
                    break;

                case 8: // Linear Search
                    let target = prompt(`${type}: Array is [10, 20, 30]. Find what?`);
                    if(target) {
                        let arr = [10, 20, 30];
                        let found = arr.includes(Number(target));
                        outputBox.innerText = `> Target: ${target}\n> ${found ? 'Found!' : 'Not Found'}`;
                    } else outputBox.innerText = "> Cancelled";
                    break;

                case 9: // Reverse
                    let str = prompt(`${type}: Enter string:`);
                    if(str) outputBox.innerText = `> Input: ${str}\n> Reversed: ${str.split('').reverse().join('')}`;
                    else outputBox.innerText = "> Cancelled";
                    break;

                case 10: // Area
                    let r = prompt(`${type}: Enter radius:`);
                    if(r) outputBox.innerText = `> Radius: ${r}\n> Area: ${(3.14159 * r * r).toFixed(2)}`;
                    else outputBox.innerText = "> Cancelled";
                    break;
            }
        } catch(e) {
            outputBox.innerText = "> Error in input.";
        }
    }, 200);
}