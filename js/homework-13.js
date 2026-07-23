class Drink {
  #temperature;
  constructor(name, price, volume, temperature) {
    this.name = name;
    this.price = price;
    this.volume = volume;
    this.#temperature = temperature;
  }

  getInfo() { }
  getTemperature() { }
  setTemperature() { }
  #cook() { }
  getDrink() { }
}

class Coffee extends Drink {
  #temperature;
  constructor(name, price, volume, temperature, grains, milk) {
    super(name, price, volume, temperature);
    this.grains = grains;
    this.milk = milk;
  }

  getInfo() {
    return `Кофе: ${this.name}, Цена: ${this.price} руб., Объем: ${this.volume} мл.`;
  }

  getTemperature() {
    return this.#temperature;
  }

  setTemperature(newTemperature) {
    this.#temperature = newTemperature;
  }

  #cook() {
    console.log(`Готовим кофе ${this.name} с температурой ${this.#temperature}°C.`);
  }

  getDrink() {
    this.#cook();
    return `Кофе: ${this.name}, Температура: ${this.#temperature}°C.`;
  }
}

class Tea extends Drink {
  #temperature;
  constructor(name, price, volume, temperature, type) {
    super(name, price, volume, temperature);
    this.type = type;
  }

  getInfo() {
    return `Чай: ${this.name}, Цена: ${this.price} руб., Объем: ${this.volume} мл.`;
  }

  getTemperature() {
    return this.#temperature;
  }

  setTemperature(newTemperature) {
    this.#temperature = newTemperature;
  }

  #cook() {
    console.log(`Готовим чай ${this.name} с температурой ${this.#temperature}°C.`);
  }

  getDrink() {
    this.#cook();
    return `Чай: ${this.name}, Температура: ${this.#temperature}°C.`;
  }
}

class Juice extends Drink {
  #temperature;
  constructor(name, price, volume, temperature, fruit) {
    super(name, price, volume, temperature);
    this.fruit = fruit;
  }

  getInfo() {
    return `Сок: ${this.name}, Цена: ${this.price} руб., Объем: ${this.volume} мл.`;
  }

  getTemperature() {
    return this.#temperature;
  }

  setTemperature(newTemperature) {
    this.#temperature = newTemperature;
  }

  #cook() {
    console.log(`Готовим сок ${this.name} с температурой ${this.#temperature}°C.`);
  }

  getDrink() {
    this.#cook();
    return `Сок: ${this.name}, Температура: ${this.#temperature}°C.`;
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
