class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }

    work() {
        console.log(`${this.name} работает.`);
    }
}

class Developer extends Employee {
    constructor(name, salary, programmingLanguage) {
        super(name, salary);
        this.programmingLanguage = programmingLanguage;
    }

    work() {
        console.log(`${this.name} пишет код на ${this.programmingLanguage}.`);
    }
}

class Manager extends Employee {

    #team = [];

    constructor(name, salary) {
        super(name, salary);
    }

    addDeveloper(dev) {
        if (!(dev instanceof Developer)) {
            console.log(`${dev.name} не является разработчиком!`);
        }
        else {
            this.#team.push(dev);
        }
    }

    work() {
        console.log(`${this.name} управляет ${this.#team.length} разработчиками.`);
    }
}

const empl1 = new Employee("Olya", 20000);

const dev1 = new Developer("Ivan", 40000, "C#");
const dev2 = new Developer("Oleg", 30000, "C++");
const dev3 = new Developer("Katya", 45000, "JS");
const dev4 = new Developer("Evgeniya", 50000, "Swift");

const manager = new Manager("Andrey", 80000);

empl1.work();

dev1.work();
dev2.work();
dev3.work();
dev4.work();

manager.addDeveloper(dev1);
manager.addDeveloper(dev2);
manager.addDeveloper(dev3);
manager.addDeveloper(dev4);
manager.addDeveloper(empl1);
manager.work();
