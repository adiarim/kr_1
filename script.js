const students = [
  { 
    id: 1,
    name: "Tom", 
    age: 18, 
    city: "Bishkek",
    grades: [5, 4, 3, 5],
    hobbies: ["football", "gaming"],
    isGraduated: false
  },
  { 
    id: 2,
    name: "Anna", 
    age: 20, 
    city: "Osh",
    grades: [3, 2, 4, 3],
    hobbies: ["reading", "painting", "yoga"],
    isGraduated: true
  },
  { 
    id: 3,
    name: "Bob", 
    age: 19, 
    city: "Karakol",
    grades: [5, 5, 5, 4],
    hobbies: [],
    isGraduated: false
  },
  { 
    id: 4,
    name: "Lisa", 
    age: 22, 
    city: "Bishkek",
    grades: [4, 5, 5, 5],
    hobbies: ["volleyball", "travel"],
    isGraduated: true
  },
  { 
    id: 5,
    name: "John", 
    age: 21, 
    city: "Talas",
    grades: [2, 3, 2, 4],
    hobbies: ["movies", "football"],
    isGraduated: false
  },
  { 
    id: 6,
    name: "Mila", 
    age: 23, 
    city: "Osh",
    grades: [5, 4, 4, 5],
    hobbies: ["reading", "cooking"],
    isGraduated: true
  },
  { 
    id: 7,
    name: "Alex", 
    age: 19, 
    city: "Naryn",
    grades: [3, 3, 4, 3],
    hobbies: ["music", "football"],
    isGraduated: false
  },
  { 
    id: 8,
    name: "Kate", 
    age: 20, 
    city: "Bishkek",
    grades: [4, 4, 5, 5],
    hobbies: ["dance", "photography"],
    isGraduated: true
  },
  { 
    id: 9,
    name: "Nick", 
    age: 18, 
    city: "Talas",
    grades: [5, 5, 4, 5],
    hobbies: ["gaming", "reading"],
    isGraduated: false
  },
  { 
    id: 10,
    name: "Sara", 
    age: 21, 
    city: "Osh",
    grades: [4, 5, 3, 4],
    hobbies: ["travel", "yoga"],
    isGraduated: true
  }
];
console.log(students)

const container = document.querySelector("#students-container");

students.forEach(student => {
    const card = document.createElement("div");
    card.className = "card";

    let hobbiesText = "нет";
    if (student.hobbies.length > 0) {
        hobbiesText = student.hobbies.join(", ");
    }

    let statusColor = "red";
    if (student.isGraduated === true) {
        statusColor = "green";
    }

    card.innerHTML = `
        <h2>${student.name}</h2>
        <p>Возраст: ${student.age}</p>
        <p>Город: ${student.city}</p>
        <p>Оценки: ${student.grades.join(", ")}</p>
        <p>Хобби: ${hobbiesText}</p>
        <p>Статус: <span class="status-dot ${statusColor}"></span></p>
    `;

    container.appendChild(card);
});


const inputElement = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", function () {
    const name = inputElement.value.toLowerCase(); 
    let foundIndex = -1;

    for (let i = 0; i < students.length; i++) {
        if (students[i].name.toLowerCase() === name) {
            foundIndex = i;
        }
    }

    if (foundIndex === -1) {
        alert("Пользователь не найден");
    } else {
        alert("Индекс пользователя: " + foundIndex);
    }
});

const names = students.map(student => student.name);
console.log(names);

const youngStudents = students.filter(student => student.age <= 19);
console.log(youngStudents);

const studentsWith = students.map(function(student) {
    let sum = 0;
    for (let i = 0; i < student.grades.length; i++) {
        sum += student.grades[i];
    }
    const avg = sum / student.grades.length;

    return {
        id: student.id,
        name: student.name,
        grade: avg
    };
});

console.log(studentsWith);

let minAge = students[0].age;
let maxAge = students[0].age;

students.forEach(function(student) {
    if (student.age < minAge) {
        minAge = student.age;
    }
    if (student.age > maxAge) {
        maxAge = student.age;
    }
});

const ageDifference = maxAge - minAge;
console.log("Разница в возрасте:", ageDifference);

let graduatedCount = 0;

students.forEach(function(student) {
    if (student.isGraduated === true) {
        graduatedCount++;
    }
});

console.log("Количество выпускников:", graduatedCount);

const reversedStudents = students.slice().reverse();
console.log(reversedStudents);




