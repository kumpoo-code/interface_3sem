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
    { subject: "Математика", semester: 2, grade: 3 }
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

console.log("getAverageGradeByYear(grades, [2, 3]):", getAverageGradeByYear(grades, [2, 3]));