export default class Queue {
    constructor(array) {
        this.array = []
        if (array) this.array = array
    }
    getBuffer() {
        return this.array.slice()
    }
    isEmpty() {
        return this.array.length == 0
    }
}

Queue.prototype.peek = function() {
    return this.array[0]
}

Queue.prototype.enqueue = function(value) {
    return this.array.push(value)
}

Queue.prototype.dequeue = function(value) {
    return this.array.shift()
}

// 큐 클래스의 인스턴스
var queue1 = new Queue()

// queue1.enqueue(1)
// queue1.enqueue(2)
// queue1.enqueue(3)

// console.log(queue1);

// queue1.dequeue()
// console.log(queue1);

// queue1.dequeue()
// console.log(queue1);

// 접근
function queueAccessNthTopNode(queue, n) {
    var bufferArray = queue.getBuffer()
    if(n<=0) throw 'error'

    var bufferQueue = new Queue(bufferArray)

    while(--n!==0) {
        bufferQueue.dequeue()
    }
    return bufferQueue.dequeue()
}

// 검색
function queueSearch(queue, element) {
    var bufferArray = queue.getBuffer()

    var bufferQueue = new Queue(bufferArray)

    while(!bufferQueue.isEmpty()) {
        if(bufferQueue.dequeue()==element) {
            return true
        }
    }
    return false;
}
