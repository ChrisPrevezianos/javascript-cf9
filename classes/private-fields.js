class Counter {
    #count = 0;

    constructor(initialValue = 0) {
        this.#count = initialValue;
    }


    increment() {
        this.#count++;
        return this.#count;
    }

    getCount() {
        return this.#count;
    }
}

const counter1 = new Counter();
console.log(counter1.increment())
console.log(counter1.increment())
console.log(counter1.increment())