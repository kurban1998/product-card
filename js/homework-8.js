// 1. создать объект с моими данными
const person = {
  firstName: "Kurban",
  lastName: "Kurbanov",
  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  },
  age: 28,
  email: "kurban.kurban1998@mail.ru",
  address: {
    country: "Moscow",
    street: "Aviamotornaya",
    house: 3
  }
}

// 2. создать объект машина
const car = {
  brand: "Lada",
  color: "#ffffff",
  yearRelease: 1999,
  price: 340000
}

// 3. создать свойство и присвоить значение (объект)
car.carOwner = person;
console.log(car);

// 4. добавить свойство новое, если не то игнор.
function addMaxSpeed(obj) {
  if (!("maxSpeed" in obj)) obj.maxSpeed = 200;
}

addMaxSpeed(car);
console.log(car);

// 5. выводить свойство, если есть
const showProperty = (obj, brand) => {
  console.log(`${obj["brand"]}`);
}

showProperty(car, car.brand);


// 6. создать массив строк
const fruits = ["watermelon", "apple", "lemon"];

// 7. создать массив объектов и добавить новый элемент
const books = [
  { 
    name: "Война и мир", 
    author: "Лев Толстой", 
    yearPublication: 1869 
  },
  { 
    name: "Преступление и наказание", 
    author: "Фёдор Достоевский", 
    yearPublication: 1866 
  },
  { 
    name: "Мастер и Маргарита", 
    author: "Михаил Булгаков", 
    yearPublication: 1967 
  },
  { 
    name: "Улисс", 
    author: "Джеймс Джойс", 
    yearPublication: 1922 
  },
  { 
    name: "Сто лет одиночества", 
    author: "Габриэль Гарсиа", 
    yearPublication: 1967 
  }
]

books.push({ name: "1984", author: "Джордж Оруэлл", yearPublication: 1949 });
console.log(books);

// 8. объеденение массивов в один
const lordOfRingsbooks = [
  { 
    name: "Братство Кольца", 
    author: "Дж. Р. Р. Толкин", 
    yearPublication: 1954 
  },
  { 
    name: "Преступление и наказание", 
    author: "Дж. Р. Р. Толкин", 
    yearPublication: 1954 
  },
  { 
    name: "Мастер и Маргарита", 
    author: "Дж. Р. Р. Толкин", 
    yearPublication: 1955 
  }
]

const bookArray = [...books, ...lordOfRingsbooks];
console.log(bookArray);

//9. Создать функцию, чтобы отбирал редкие книги
bookArray.map((book) => {
  if (book.yearPublication <= 1950) {
    book.isRare = true;
  }
  else {
    book.isRare = false;
  }
});

console.log(bookArray);
