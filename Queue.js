class MyQueue {
  constructor() {
    this.stack1 = new Stack(); // main stack
    this.stack2 = new Stack(); // helper stack
  }

  enqueue(item) {
    this.stack1.push(item);
   }  // add to rear
  dequeue()     {
        if (this.stack2.isEmpty()) {
            while (!this.stack1.isEmpty()) {
                this.stack2.push(this.stack1.pop());
            }
        }
        return this.stack2.pop();

   }  // remove from front
  peek()        {  
        if (this.stack2.isEmpty()) {
            while (!this.stack1.isEmpty()) {
                this.stack2.push(this.stack1.pop());
            }
        }
        return this.stack2.peek();
  }  // view front without removing
  isEmpty()     { 
    return this.stack1.isEmpty() && this.stack2.isEmpty();
  }  // check if empty
}