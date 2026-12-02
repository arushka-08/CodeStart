# Защита CodeStart

В документе используются роли **M1–M5** из задания. Перед защитой замените их именами участников и каждый разберите именно тот код, который написал и коммитил сам. Ниже по 15 строк кода для каждого участника и объяснение каждой строки.

## M1 — burger menu и карточки из данных

Фрагменты: `js/common.js` и `js/home.js`.

```js
01 const burger = document.querySelector("#burger");
02 const navigation = document.querySelector("#primary-nav");
03 if (!burger || !navigation) return;
04 const closeMenu = () => {
05   navigation.classList.remove("open");
06   burger.setAttribute("aria-expanded", "false");
07   burger.setAttribute("aria-label", "Open navigation");
08 };
09 burger.addEventListener("click", () => {
10   const isOpen = navigation.classList.toggle("open");
11   burger.setAttribute("aria-expanded", String(isOpen));
12 const projectGrid = document.querySelector("#project-grid");
13 if (!projectGrid) return;
14 const allProjects = Array.isArray(projectsData) ? projectsData : [];
15 projectGrid.replaceChildren(...cards);
```

| Строка | Объяснение |
| --- | --- |
| 01 | Находим единственную кнопку меню по стабильному `id`. |
| 02 | Находим связанный список навигации, который будет открываться. |
| 03 | Проверяем разметку до назначения событий; отсутствующий элемент не вызовет ошибку. |
| 04 | Создаём повторно используемое действие закрытия меню. |
| 05 | Удаляем CSS-класс, который показывает мобильное меню. |
| 06 | Обновляем ARIA-состояние кнопки для скринридера. |
| 07 | Обновляем доступное имя кнопки после закрытия. |
| 08 | Завершаем функцию закрытия. |
| 09 | Подписываемся на клик по burger-кнопке. |
| 10 | `classList.toggle` меняет состояние и возвращает новое значение. |
| 11 | Передаём новое состояние в атрибут `aria-expanded` как строку `true` или `false`. |
| 12 | В Home находим контейнер, куда нужно отрисовать проектные карточки. |
| 13 | Не запускаем рендер на странице, где контейнера нет. |
| 14 | Берём массив из `data.js`; `Array.isArray` защищает от неверной зависимости. |
| 15 | Заменяем карточки за одну операцию DOM, вместо вставки пользовательского текста как HTML. |

## M2 — тема и вкладки Python

Фрагменты: `js/common.js` и `js/python.js`.

```js
01 const toggle = document.querySelector("#theme-toggle");
02 const pageBody = document.body;
03 const pageRoot = document.documentElement;
04 if (!toggle || !pageBody || !pageRoot) return;
05 const applyTheme = (theme, shouldSave = true) => {
06   const isDark = theme === "dark";
07   pageRoot.dataset.theme = isDark ? "dark" : "light";
08   pageBody.classList.toggle("dark", isDark);
09   toggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
10   localStorage.setItem("codestart_theme", isDark ? "dark" : "light");
11 const tabList = document.querySelector('[role="tablist"]');
12 if (!tabList) return;
13 const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
14 tab.setAttribute("aria-selected", String(isSelected));
15 if (panel) panel.hidden = !isSelected;
```

| Строка | Объяснение |
| --- | --- |
| 01 | Выбираем общий переключатель, который повторяется на пяти страницах. |
| 02 | Сохраняем ссылку на `body`, где по требованию переключается класс `.dark`. |
| 03 | Корневой элемент управляет атрибутом, который выбирает палитру CSS. |
| 04 | Инициализация останавливается, если обязательной разметки нет. |
| 05 | `applyTheme` собирает обновление вида и сохранённого выбора в одном месте. |
| 06 | Строгое сравнение `===` превращает строку темы в логическое состояние. |
| 07 | `data-theme` меняет CSS-переменные для всей страницы. |
| 08 | Класс на `body` выполняет прямое требование задания о `.dark`. |
| 09 | Кнопка сообщает клавиатурному и экранному пользователю, какое действие доступно. |
| 10 | Выбор сохраняется строкой по ключу `codestart_theme`; блок `try/catch` обрабатывает запрет хранилища. |
| 11 | Вкладки Python выбираются по роли WAI-ARIA, а не по внешнему виду. |
| 12 | Этот скрипт ничего не делает на остальных четырёх страницах. |
| 13 | Создаём обычный массив вкладок, чтобы легко проходить их по клавишам. |
| 14 | Только выбранная вкладка получает `aria-selected="true"`. |
| 15 | Скрываем панели, которые не относятся к активной вкладке. |

## M3 — конвертер EAX и возврат наверх

Фрагменты: `js/assembly.js` и `js/scrolltop.js`.

```js
01 const form = document.querySelector("#converter-form");
02 if (!form) return;
03 const value = rawValue.trim();
04 if (value.length === 0) return { error: "Enter a whole number to convert." };
05 const patterns = { "10": /^\d+$/, "2": /^[01]+$/, "16": /^(?:0[xX])?[0-9a-fA-F]+$/ };
06 if (!patterns[base].test(value)) return { error: "Use digits for the selected base." };
07 const normalizedValue = base === "16" ? value.replace(/^0[xX]/, "") : value;
08 const number = Number.parseInt(normalizedValue, Number(base));
09 if (!Number.isSafeInteger(number) || number < 0 || number > 4294967295) return { error: "Value is outside the unsigned 32-bit range." };
10 const fullBinary = number.toString(2).padStart(32, "0");
11 const groupedBinary = fullBinary.match(/.{4}/g)?.join(" ") ?? fullBinary;
12 const hexValue = `0x${number.toString(16).toUpperCase().padStart(8, "0")}`;
13 instructionOutput.textContent = `mov eax, ${hexValue}`;
14 button.className = "scrolltop-button";
15 window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
```

| Строка | Объяснение |
| --- | --- |
| 01 | Получаем форму-конвертер на странице Assembly. |
| 02 | Проверяем зависимость прежде чем читать её поля. |
| 03 | Убираем пробелы с краёв значения, введённого посетителем. |
| 04 | Возвращаем понятную ошибку для пустого ввода. |
| 05 | Для каждой системы счисления задан собственный набор допустимых символов. |
| 06 | Валидируем строку до `parseInt`, иначе он мог бы принять только её начало. |
| 07 | Удаляем необязательный префикс `0x` перед разбором hex. |
| 08 | Преобразуем строку в целое число в выбранном основании. |
| 09 | Допускаем только целые беззнаковые значения от 0 до `2^32 − 1`. |
| 10 | Представляем число ровно 32 битами, добавив ведущие нули. |
| 11 | Для чтения группируем биты по четыре и разделяем пробелами. |
| 12 | Получаем 8 hex-цифр, прописные буквы и стандартный префикс. |
| 13 | Вставляем готовую команду в страницу через `textContent`. |
| 14 | Scroll-to-top создаётся в JavaScript и получает CSS-класс из отдельного файла стилей. |
| 15 | Возвращаемся к координате 0; режим движения учитывает настройку reduced motion. |

## M4 — Java starter plan и счётчик символов

Фрагменты: `js/java.js`.

```js
01 const messageField = document.querySelector("#message");
02 if (!messageField) return;
03 const counter = document.querySelector("#message-counter");
04 const length = messageField.value.length;
05 counter.textContent = `${length} / 300`;
06 meter.classList.toggle("near-limit", length > 240 && length < 270);
07 meter.classList.toggle("at-limit", length >= 270);
08 const form = document.querySelector("#java-form");
09 form.addEventListener("submit", (event) => {
10   event.preventDefault();
11   setFieldError(fullName, fullName.value.trim() ? "" : "Please enter your full name.");
12   const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
13   const phoneIsValid = phone.value.trim() === "" || /^\+7 7\d{2} \d{3} \d{2} \d{2}$/.test(phone.value.trim());
14   const firstInvalid = form.querySelector(".invalid");
15   form.reset();
```

| Строка | Объяснение |
| --- | --- |
| 01 | Находим textarea, в которой посетитель пишет дополнительное сообщение. |
| 02 | Если textarea отсутствует, счётчик не должен запускаться. |
| 03 | Получаем элемент, показывающий число символов. |
| 04 | Считаем длину текущего текста. Атрибут `maxlength="300"` ограничивает ввод. |
| 05 | Обновляем текст безопасным `textContent`. |
| 06 | После 240 символов включаем предупреждающий цвет. |
| 07 | С 270 символов включаем более заметное состояние лимита. |
| 08 | Валидатор отдельно получает форму, имеющую `novalidate`. |
| 09 | Проверка запускается событием отправки, а не inline-обработчиком в HTML. |
| 10 | `preventDefault` оставляет пользователя на странице, чтобы показать результат проверки. |
| 11 | `trim()` не даёт считать одни пробелы полноценным именем. |
| 12 | Проверяется простая форма email с символом `@` и доменной частью. |
| 13 | Телефон необязателен; если указан, формат соответствует маске Казахстана. |
| 14 | В DOM ищется первое поле/группа с ошибкой для последующего фокуса. |
| 15 | При успешной отправке форма очищается; данные никуда не отправляются. |

## M5 — C++ слайдер и Java modal

Фрагменты: `js/cpp.js` и `js/modal.js`.

```js
01 const slider = document.querySelector("#cpp-slider");
02 if (!slider) return;
03 const dots = Array.from(slider.querySelectorAll("[data-slide-dot]"));
04 { title: "Games that feel alive.", category: "REAL-TIME WORLDS", image: "images/cpp/games.svg", alt: "An illustrated game controller", tags: ["UNREAL ENGINE", "REAL-TIME"] },
05 let activeSlide = 0;
06 activeSlide = (requestedIndex + slides.length) % slides.length;
07 image.src = slide.image;
08 title.textContent = slide.title;
09 dot.setAttribute("aria-current", String(isActive));
10 if (event.key === "ArrowLeft") updateSlider(activeSlide - 1);
11 const modal = document.querySelector("#oop-modal");
12 if (!modal) return;
13 const openButtons = Array.from(document.querySelectorAll("[data-concept]"));
14 description.textContent = concept.description;
15 document.body.classList.add("no-scroll");
```

| Строка | Объяснение |
| --- | --- |
| 01 | Слайдер изолирован корневым элементом; поиск контролов идёт внутри него. |
| 02 | На страницах без слайдера код безопасно завершается. |
| 03 | Собираем точки в массив для обновления состояния слайда. |
| 04 | Слайды описаны данными, а SVG-иллюстрации хранятся локально в проекте. |
| 05 | `let` нужен, потому что текущий индекс меняется. |
| 06 | Остаток от деления зацикливает карусель в обе стороны. |
| 07 | Выбранная локальная SVG-иллюстрация отображается в `<img>`. |
| 08 | Заголовок нового слайда обновляется как обычный текст. |
| 09 | Скринридер получает состояние текущей точки. |
| 10 | Стрелка влево переключает назад без автоплея. |
| 11 | OOP modal есть только на странице Java, поэтому выбирается по id. |
| 12 | Отсутствующий блок не вызывает ошибок на других страницах. |
| 13 | Кнопки открытия указывают, какой объект концепции нужно показать. |
| 14 | Описание окна устанавливается через `textContent`, без HTML-разбора. |
| 15 | На время диалога блокируется прокрутка фона; при закрытии класс снимается и фокус возвращается к кнопке. |

## Возможные вопросы преподавателя

1. **Что произойдёт, если убрать `preventDefault()`?** Браузер выполнит обычную отправку формы и перезагрузит страницу; ошибки и сообщение этого сценария исчезнут.
2. **Почему в карточках и модальном окне используется `textContent`, а не `innerHTML`?** Текст не интерпретируется как разметка, поэтому строка с HTML не превращается в активные элементы.
3. **Где хранится тема и в каком виде?** В `localStorage` под ключом `codestart_theme`, как строка `dark` или `light`.
4. **Почему калькулятор допускает число максимум 4,294,967,295?** Это `2^32 − 1`, наибольшее беззнаковое значение, помещающееся в 32 бита.
5. **Как работает клавиатурная навигация во вкладках и карусели?** Обработчик `keydown` слушает `ArrowLeft` и `ArrowRight`, меняет активный индекс/вкладку и при необходимости переносит фокус.
6. **Зачем нужны `aria-expanded`, `aria-selected` и `aria-live`?** Они сообщают вспомогательным технологиям об изменении состояния меню, вкладки и динамического результата.
7. **Что такое `defer`?** Браузер загружает внешний скрипт параллельно разбору HTML и исполняет его после разбора документа в порядке подключения.
8. **Куда отправляется форма Java?** Никуда: она проверяет поля, показывает результат и очищает форму. Сервер и отправка в этом задании не нужны.
9. **Почему для карточек не нужен `innerHTML`?** Каждый узел создаётся через `createElement`, а посетительские строки выводятся через `textContent`.
10. **Зачем в форме сначала находить первое поле с ошибкой?** Фокус сразу переводится к месту, где пользователь может исправить ввод.

## Сценарий демонстрации на 3 минуты

Это трёхминутная демонстрационная часть. В требованиях курса на командную защиту указано 6–8 минут; после неё оставьте время, чтобы каждый участник открыл свой JavaScript и разобрал собственную функцию.

| Время | Что показать и сказать |
| --- | --- |
| 0:00–0:20 | «Это CodeStart — вводный сайт по четырём языкам. Здесь пять страниц и единая система навигации. Все функции написаны на Vanilla JavaScript». |
| 0:20–0:48 | На Home открыть и закрыть мобильное меню, затем отфильтровать Python-проекты и найти карточку поиском. Показать число совпадений и состояние без результатов. |
| 0:48–1:18 | Переключить тему, обновить страницу, открыть Python. Показать, что выбор темы сохранился, и перейти между вкладками мышью и стрелками. |
| 1:18–1:45 | На Assembly ввести значение и показать 32 бита группами по четыре, 8 hex-цифр и команду `mov eax`. Коротко объяснить предел 32-bit unsigned. |
| 1:45–2:07 | На C++ перейти кнопкой и стрелкой клавиатуры между применениями. Открыть и закрыть сообщение ошибки. На Java открыть одну OOP-концепцию и закрыть Escape. |
| 2:07–2:40 | На Java отправить пустую форму, исправить ошибки, показать телефон/возраст и live-счётчик. Заполнить корректно и показать сообщение об успехе с очищенными полями. |
| 2:40–3:00 | «Каждый модуль принадлежит конкретному участнику. Сейчас покажем ключевые 15 строк по своей функции и объясним выбранные элементы, события и изменения DOM». |

Перед выступлением замените M1–M5 именами, согласуйте демонстрацию на 375px и 1280px, откройте DevTools Console и проверьте, что там нет ошибок.
