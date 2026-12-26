function validateLogin(login, password) {
    if (login === "" || password === "") {
        return "Заполните поля";
    }

    if (login === "ivanov" && password === "student123") {
        return "Добро пожаловать!";
    }

    return "Неверный логин или пароль";
}

const grades = [
    { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
    { subject: "Базы данных. Теоретические основы", semester: 3, grade: 4 },
    { subject: "Численные методы", semester: 2, grade: 4 },
    { subject: "Математика", semester: 2, grade: 3 },
    { subject: "Разработка пользовательского интерфейса", semester: 4, grade: 5 },
    { subject: "ООП", semester: 4, grade: 4 }
];

function getGradesBySemester(grades, semester) {
    return grades.filter(function (item) {
        return item.semester === semester;
    });
}

function getAverageGrade(grades) {
    const sum = grades.reduce(function (total, item) {
        return total + item.grade;
    }, 0);
    return sum / grades.length;
}

function getAverageGradeBySemester(grades, semester) {
    const semesterGrades = getGradesBySemester(grades, semester);

    if (semesterGrades.length === 0) {
        return 0;
    }

    return getAverageGrade(semesterGrades);
}

function getBestSubject(grades) {
    return grades.reduce(function (best, current) {
        if (current.grade > best.grade) {
            return current;
        }
        return best;
    });
}

function getAverageGradeByYear(grades, semesters) {
    const yearGrades = grades.filter(function (item) {
        return semesters.includes(item.semester);
    });

    if (yearGrades.length === 0) {
        return 0;
    }

    return getAverageGrade(yearGrades);
}

console.log("validateLogin('', ''):", validateLogin("", ""));
console.log("validateLogin('ivanov', 'student133'):", validateLogin("ivanov", "student133"));
console.log("validateLogin('ivanov', 'student123'):", validateLogin("ivanov", "student123"));

console.log("getGradesBySemester(grades, 3):", getGradesBySemester(grades, 3));

console.log("getAverageGrade(grades):", getAverageGrade(grades));
console.log("getAverageGradeBySemester(grades, 3):", getAverageGradeBySemester(grades, 3));

console.log("getBestSubject(grades):", getBestSubject(grades));

console.log("getAverageGradeByYear(grades, [3, 4]):", getAverageGradeByYear(grades, [3, 4]));

// 4 лаба
const form = document.querySelector(".login-form");

if (form) {
    const message = document.querySelector("#login-message");
    const loginInput = document.querySelector("#login");
    const passwordInput = document.querySelector("#pwd");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const login = loginInput.value;
        const password = passwordInput.value;

        message.textContent = validateLogin(login, password);

        const isSuccess = login === "ivanov" && password === "student123";
        message.classList.toggle("message--success", isSuccess);
        message.classList.toggle("message--error", !isSuccess);

        loginInput.classList.toggle("input--error", login === "");
        passwordInput.classList.toggle("input--error", password === "");
    });
}

const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

if (tabButtons.length > 0) {
    tabButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            tabButtons.forEach((b) => b.classList.remove("is-active"));
            tabPanels.forEach((p) => p.classList.add("is-hidden"));
            btn.classList.add("is-active");
            document.querySelector(btn.dataset.target).classList.remove("is-hidden");
        });
    });
}
const list = document.querySelector("#grades-list");

if (list) {
    grades.forEach((g) => {
        const item = document.createElement("li");
        item.textContent = `${g.subject} — ${g.grade}`;
        list.appendChild(item);
    });
}

