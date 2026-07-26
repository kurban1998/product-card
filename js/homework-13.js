class Drink {
  #temperature;
  constructor(name, price, volume, temperature) {

    if (new.target === Drink) {
      throw new Error("Невозможно создать экземпляр абстрактного класса Drink");
    }

    this.name = name;
    this.price = price;
    this.volume = volume;
    this.#temperature = temperature;
  }

  getInfo() {
     return `Напиток: ${this.name}, Цена: ${this.price}, Объем: ${this.volume} мл, Температура: ${this.#temperature}°C`;
  }

  getTemperature() {
    return this.#temperature;
  }

  setTemperature(newTemperature) {
    this.#temperature = newTemperature;
  }

  #cook() {
    console.log(`Готовим ${this.name} c температурой ${this.#temperature}°C.`);
  }

  getDrink() { 
    this.#cook();
    return `Напиток: ${this.name}, Температура: ${this.#temperature}°C`;
  }
}

class Coffee extends Drink {
  constructor(name, price, volume, temperature, grains, milk) {
    super(name, price, volume, temperature);
    this.grains = grains;
    this.milk = milk;
  }
}

class Tea extends Drink {
  constructor(name, price, volume, temperature, type) {
    super(name, price, volume, temperature);
    this.type = type;
  }
}

class Juice extends Drink {
  constructor(name, price, volume, temperature, fruit) {
    super(name, price, volume, temperature);
    this.fruit = fruit;
  }
}

class Cafe {
  constructor(name, location) {
    this.name = name;
    this.location = location;
  }

  getInfo() {
    return `Кафе: ${this.name} находится в ${this.location}.`;
  }

  getOrder(drink) {
    drink.setTemperature(70);
    console.log(drink.getDrink());
    return "Заказ готов: " + drink.getInfo();
  }
}

const myCafe = new Cafe("My Cafe", "Moscow");

const coffee = new Coffee("Espresso", 300, 50, 60, "Arabica", false);
const tea = new Tea("Green Tea", 200, 200, 80, "Green");
const juice = new Juice("Orange Juice", 250, 300, 5, "Apple");

console.log(myCafe.getInfo());
console.log(myCafe.getOrder(coffee));
console.log(myCafe.getOrder(tea));
console.log(myCafe.getOrder(juice));
