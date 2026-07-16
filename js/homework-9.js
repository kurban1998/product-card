import { userComments } from "./comments.js";

// 2. Фильтрация
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let newArr = numbers.filter(num => num >= 5);
console.log(newArr);

// 3. Поиск
let books = ["Мастер и Маргарита", "Преступление и наказание", "Убить пересмешника", "Великий Гэтсби"];
console.log(books.includes("Великий Гэтсби"));
console.log(books.includes("Гарри Поттер"));

// 4. Перевернуть (создать свою функцию)
function reverseArray(array) {
  return array.reverse();
}

console.log(reverseArray(books));
console.log(reverseArray(numbers));

// 7. Вывод почты с '.com'
console.log(userComments.filter(com => com.email.includes(".com")));

// 8. Изменить postID
userComments.map(com => {
  if (com.id <= 5) {
    com.postId = 2;
  }
  else {
    com.postId = 1;
  }
})

console.log(userComments);

// 9. Оставить только id и name
const newArrayComments = structuredClone(userComments);
console.log(newArrayComments.map(obj => ({ id: obj.id, name: obj.name })));

// 10. Добавить новое свойство isInvalid
userComments.forEach(obj => {
  if (obj.body.length >= 180) {
    obj.isInvalid = true;
  }
  else {
    obj.isInvalid = false;
  }
});

console.log(userComments);

// 11. reduce
const emailArr = [];
userComments.reduce((_, curr) => {
  emailArr.push(curr.email);
}, emailArr)

console.log(emailArr);

// 12. массив в пункте 11 к строке
console.log(emailArr.join(';'));