# Безобразов — bezobrazov-site

Авторский сайт романа в работе **Безобразов** (Vasilii Berezin), hommage à *Apollon Bezobrazov* de Boris Poplavski (1932).

## Структура

```
bezobrazov-site/
├── index.html      # одностраничник, RU/FR/EN
├── style.css       # бумажная сепия, serif, минимум
├── script.js       # lang-switch + reveal on scroll, без библиотек
└── README.md
```

## Стек

- Vanilla HTML/CSS/JS (никаких зависимостей)
- Google Fonts: GFS Didot + Cormorant Garamond
- Без node_modules, без сборки — открывается двойным кликом по `index.html`

## Локально посмотреть

```bash
open ~/Desktop/bezobrazov-site/index.html
```

Или поднять локальный сервер (для тестов lang-switcha с localStorage):

```bash
cd ~/Desktop/bezobrazov-site
python3 -m http.server 8000
# затем открыть http://localhost:8000
```

## Деплой на GitHub Pages

```bash
cd ~/Desktop/bezobrazov-site
git init
git add .
git commit -m "Bezobrazov — initial site, RU/FR/EN, paper aesthetic"
gh repo create vasiliiberezinart-ops/bezobrazov --public --source=. --remote=origin --push
gh api -X POST /repos/vasiliiberezinart-ops/bezobrazov/pages \
  -f "source[branch]=main" -f "source[path]=/"
```

После — сайт будет доступен по `https://vasiliiberezinart-ops.github.io/bezobrazov/` через 1-2 минуты.

## Домен (опционально)

- `bezobrazov.art` (~$15/year) — рекомендую, под микрокредит уже взят `microcredit.art`
- `bezobrazov.eu.org` — бесплатно через eu.org-зонтик (есть в `~/Desktop/eu-org-setup/`)
- `bezobrazov.berezin.fr` — если когда-то возьмёшь berezin.fr

После покупки — добавить файл `CNAME` в корень с одной строкой (домен) и настроить DNS на `vasiliiberezinart-ops.github.io`.

## Эстетика — что внутри сайта

**Палитра**
- `#f3ead7` — кремовая бумага (фон)
- `#2c241b` — sepia ink (текст)
- `#7a3a3a` — выцветший бордовый (акцент)
- `#8a7a63` — линии, разделители

**Типографика**
- Заголовки: **GFS Didot** — классическая, русско-французская, передаёт книгу
- Текст: **Cormorant Garamond** — современный поздний garamond, justify + hyphens

**Эффекты**
- Бумажный grain через inline SVG noise (мягкий multiply)
- Reveal текста при скролле (IntersectionObserver, без GSAP)
- Плавающая стрелка ↓ внизу первого экрана
- Decorative chapter-num в фоне (как на лимитированных изданиях)

## Что добавить позже

- [ ] **Аудио**: Vasya читает первую страницу Поплавского по-русски (`<audio controls>`)
- [ ] **Архивные фото**: 1932 Поплавский на Монпарнасе (свободные снимки) + 2022+ твои Парижа
- [ ] **Реальный отрывок из романа** — после написания writing sample для PEN
- [ ] **News / journal** — короткие записи (по 2-3 в год)
- [ ] **Newsletter** (опционально, через Buttondown / Substack)

## Языковая логика

- Switcher RU/FR/EN в правом верхнем углу
- Каждый блок имеет три варианта `data-tr="..._ru/fr/en"`, CSS показывает только текущий
- Выбор сохраняется в `localStorage` (на следующий заход помнит язык)
- Дефолт — **RU**

## Связь с другими проектами

| Проект | Связь |
|---|---|
| **Microcrédit** (microcredit.art) | Фигурирует в гл. IV как современная форма «нищего рая» Поплавского |
| **PEN/Bare Life Review submission** (15.06.2026) | Ссылка на этот сайт идёт в project description как public landing |
| **Master 2 Paris 8 (VAPP)** | Сайт = доказательство активности проекта для UFR |
| **PAUSE Collège de France** | Сайт = institutional visibility для досье |
