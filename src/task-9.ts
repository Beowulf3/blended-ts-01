interface Container<T> {
    items: T[];
    addItem: (element: T) => void;
    getItem: (index: number) => T;
}

function getLastElement<T>(items: T[]): T {
    return items[items.length - 1];
}

let numberContainer: Container<number> = {
    items: [],
    addItem(element) {
        this.items.push(element);
    },
    getItem(index) {
        return this.items[index];
    },
};
numberContainer.addItem(1);
numberContainer.addItem(2);
numberContainer.addItem(3);
console.log(numberContainer.items);
console.log(numberContainer.getItem(2));
console.log(`Last element: ${getLastElement(numberContainer.items)}`);


let stringContainer: Container<string> = {
    items: [],
    addItem(element) {
        this.items.push(element);
    },
    getItem(index) {
        return this.items[index];
    },
};
stringContainer.addItem("first");
stringContainer.addItem("second");
stringContainer.addItem("third");
console.log(stringContainer.items);
console.log(stringContainer.getItem(1));
console.log(`Last element: ${getLastElement(stringContainer.items)}`);

