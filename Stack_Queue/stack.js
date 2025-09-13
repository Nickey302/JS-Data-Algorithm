export default class Stack {
    constructor(array) {
        this.array = [];
        if (array) this.array = array;
    }
    getBuffer() {
        return this.array.slice();
    }
    isEmpty() {
        return this.array.length == 0;
    }
    // console.log(stack1);
    peek() {
        return this.array[this.array.length - 1];
    }
}

Stack.prototype.push = function(value) {
    this.array.push(value);
}

Stack.prototype.pop = function() {
    return this.array.pop();
}


// 스택 클래스의 인스턴스
let stack1 = new Stack();


// 접근
function stackAccessNthTopNode(stack, n) {
    var bufferArray = stack.getBuffer()
    if(n<=0) throw 'error'

    var bufferStack = new Stack(bufferArray)

    while(--n!==0) {
        bufferStack.pop()
    }
    return bufferStack.pop()
}

var stack2 = new Stack()
stack2.push(1)
stack2.push(2)
stack2.push(3)
console.log(stackAccessNthTopNode(stack2, 3));

// 검색
function stackSearch(stack, element) {
    var bufferArray = stack.getBuffer()

    var bufferStack = new Stack(bufferArray)

    while(!bufferStack.isEmpty()) {
        if(bufferStack.pop()==element) return true
    }
    return false;
}

