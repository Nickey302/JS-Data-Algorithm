import Stack from './stack.js'
import Queue from './Queue.js'

// 스택을 사용해 큐를 구현하기

class TwoStackQueue {
    constructor() {
        this.inbox = new Stack()
        this.outbox = new Stack()
    }
    enqueue(val) {
        this.inbox.push(val)
    }
    dequeue() {
        if (this.outbox.isEmpty()) {
            while (!this.inbox.isEmpty()) {
                this.outbox.push(this.inbox.pop())
            }
        }
        return this.outbox.pop()
    }
}



var queue = new TwoStackQueue()
queue.enqueue(1)
queue.enqueue(2)
queue.enqueue(3)
// console.log(queue);

queue.dequeue()
queue.dequeue()
queue.dequeue()
// console.log(queue);

// 큐를 사용해 스택을 구현하기

class QueueStack {
    constructor() {
        this.inbox = new Queue()
    }
    push(val) {
        this.inbox.enqueue(val)
    }
    pop() {
        var size = this.inbox.array.length - 1
        var counter = 0
        var bufferQueue = new Queue()

        while (++counter <= size) {
            bufferQueue.enqueue(this.inbox.dequeue())
        }
            var popped = this.inbox.dequeue()
            this.inbox = bufferQueue
            return popped
        }
}



var stack = new QueueStack()

stack.push(1)
stack.push(2)
stack.push(3)
stack.push(4)
stack.push(5)

// console.log(stack.pop());
// console.log(stack.pop());
// console.log(stack.pop());
// console.log(stack.pop());
// console.log(stack.pop());

class Customer {
    constructor(name, order) {
        this.name = name
        this.order = order
    }
}

class Cashier {
    constructor() {
        this.customers = new Queue()
    }
    addOrder(customer) {
        this.customers.enqueue(customer)
    }
    deliverOrder() {
        var finishedCustomer = this.customers.dequeue()

        console.log(finishedCustomer.name + ", your " + finishedCustomer.order + " is ready!")
    }
}



var cashier = new Cashier()
var customer1 = new Customer("Jim", "Fries")
var customer2 = new Customer("Sammie", "Burger")
var customer3 = new Customer("Peter", "Drink")

cashier.addOrder(customer1)
cashier.addOrder(customer2)
cashier.addOrder(customer3)

console.log(cashier.deliverOrder());
console.log(cashier.deliverOrder());
console.log(cashier.deliverOrder());

