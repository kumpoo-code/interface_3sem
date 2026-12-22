# Отчёт по лабораторной работе № 4

## Шаг 1. Подключение формы логина к JavaScript
В `login.html` после формы добавлен элемент `<p id="login-message"></p>`.
В `js/app.js` найдена форма `.login-form`, подписан обработчик `submit` с `event.preventDefault()`,
вызывается `validateLogin(login, password)`, результат выводится в `#login-message`.

## Шаг 2. Подсветка успеха и ошибки
В `style.css` добавлены классы `.message--success` и `.message--error`.
В обработчике `submit` через `classList.toggle` переключаются классы в зависимости от пары
`ivanov / student123`.

## Шаг 3. Вкладки «Профиль» и «Оценки»
В `profile.html` добавлена навигация `.tabs` с кнопками `data-target`, карточка профиля
обёрнута в `#tab-profile`, добавлен список `#grades-list` в `#tab-grades`.
В `style.css` добавлены `.is-hidden`, `.tab-button.is-active` и стили списка.

## Шаг 4. Логика переключения вкладок
В `app.js` для всех `.tab-button` подписан `click`: снимается `is-active` со всех кнопок,
всем панелям добавляется `is-hidden`, затем активной кнопке и её панели классы меняются.

## Шаг 5. Рендер оценок в DOM
При загрузке `profile.html` массив `grades` перебирается через `forEach`, для каждого предмета
создаётся `li` с текстом `${g.subject} — ${g.grade}` и добавляется в `#grades-list`.

## Скриншоты

![](../screenshots/lab_4/empty.png)

Ошибка входа: пустые поля, сообщение красны

![](../screenshots/lab_4/error_pas.png)

Ошибка входа: неверные данные, сообщение красным.

![](../screenshots/lab_4/good.png)

Успешный вход: сообщение зелёным.

![](../screenshots/lab_4/profile.png)

Главная страцица с вкладками.

![](../screenshots/lab_4/grad.png)

Вкладка «Оценки» с отрисованным списком.

# Домашнее задание

## 1. Подсветка пустого поля
В обработчике `submit` добавлено:
```js
loginInput.classList.toggle("input--error", login === "");
passwordInput.classList.toggle("input--error", password === "");