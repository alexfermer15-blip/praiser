# Архитектурный план визуального стиля UI сервиса PRAISER

## 1. Анализ текущего состояния UI и соответствия требованиям

### Текущее состояние UI:
- **Технологический стек**: Next.js 14 + React 18 + Tailwind CSS 3.3
- **Иконки**: Heroicons и Lucide React
- **Типографика**: Inter (уже настроен в globals.css)
- **Цветовая схема**: Индigo (синий) как основной акцентный цвет
- **Структура**: Горизонтальная навигация вверху, отсутствует sidebar

### Соответствие требованиям:
✅ **Хорошо соответствует:**
- Используется шрифт Inter (соответствует требованию)
- Базовая цветовая схема с акцентными цветами
- Минималистичный подход в текущих компонентах

❌ **Требует изменений:**
- Отсутствует левый sidebar (требуется фиксированный ~260px)
- Нет тёмной темы
- Текущий макет не соответствует "SaaS-панели 2025"
- Недостаточно "воздуха" в дизайне
- Отсутствуют micro-анимации
- Не реализованы скругления 8-10px

### Проблемы в текущей структуре:
1. **Навигация**: Горизонтальная вместо вертикальной sidebar
2. **Макет**: Максимальная ширина контейнера не оптимизирована
3. **Отсутствуют компоненты**: Нет карточек метрик, прогресс-баров, skeleton-загрузчиков
4. **Структура страниц**: Неконсистентная структура между разными страницами
5. **Типографика**: Не хватает чёткой иерархии размеров

---

## 2. Архитектура цветовой схемы и типографики

### Цветовая палитра (светлая тема):
```css
/* Основные фоны */
--bg-primary: #f5f5f7; /* Очень светло-серый, почти белый */
--bg-secondary: #ffffff; /* Белый для карточек/панелей */
--bg-tertiary: #fafafa; /* Дополнительный фон */

/* Границы и тени */
--border-color: #e5e7eb; /* Лёгкая граница */
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);

/* Текст */
--text-primary: #111827; /* Основной текст */
--text-secondary: #6b7280; /* Вторичный текст */
--text-tertiary: #9ca3af; /* Менее важный текст */

/* Акцентные цвета */
--accent-primary: #2563eb; /* Синий для кнопок и ссылок */
--accent-primary-hover: #1d4ed8;
--accent-secondary: #6366f1; /* Фиолетовый альтернативный */

/* Статусы */
--success: #22c55e; /* Зелёный */
--warning: #f59e0b; /* Жёлтый */
--error: #ef4444; /* Красный */
```

### Типографика:
```css
/* Шрифты */
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;

/* Размеры и веса */
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px - основной текст */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px - заголовки страниц */

/* Веса */
--font-normal: 400;
--font-medium: 500;    /* medium/semi-bold для заголовков */
--font-semibold: 600;
--font-bold: 700;

--leading-tight: 1.25;
--leading-normal: 1.5;
```

### Тёмная тема:
```css
/* Основные фоны */
--bg-primary-dark: #020617;
--bg-secondary-dark: #111827;
--bg-tertiary-dark: #0f172a;

/* Границы */
--border-color-dark: #1f2937;

/* Текст */
--text-primary-dark: #e5e7eb;
--text-secondary-dark: #9ca3af;
--text-tertiary-dark: #6b7280;

/* Акцентные цвета (те же, но ярче на hover) */
--accent-primary-dark: #3b82f6;
--accent-primary-hover-dark: #60a5fa;
```

---

## 3. Макет и навигационная структура

### Общая структура макета:
```
┌─────────────────────────────────────────────────────────┐
│ Header (фиксированный сверху)                           │
│ ┌─────────────────┐ ┌─────────────────────────────────┐ │
│ │ Logo & Brand    │ │ Page Title | Breadcrumbs | Actions │ │
│ └─────────────────┘ └─────────────────────────────────┘ │
├─────────────────────────────────────────────────────────┤
│ Sidebar │                                               │
│ (260px) │              Main Content                     │
│         │              (max-width container)           │
│         │                                               │
│         │                                               │
│         │                                               │
│         │                                               │
│         │                                               │
│         │                                               │
└─────────────────────────────────────────────────────────┘
```

### Структура Sidebar:
```
┌─────────────────┐
│ PRAISER         │ ← Logo/название
├─────────────────┤
│ Dashboard       │ ← Активный пункт
├─────────────────┤
│ Suppliers       │
├─────────────────┤
│ Sites           │
├─────────────────┤
│ Matching        │
├─────────────────┤
│ Exports         │
├─────────────────┤
│ Settings        │
├─────────────────┤
│ Theme Toggle    │ ← Переключатель темы
└─────────────────┘
```

### Компоненты навигации:
- **Sidebar**: Фиксированный, 260px шириной, с акцентной подсветкой активного пункта
- **Header**: Содержит breadcrumbs, название страницы и быстрые действия
- **Content**: Максимальная ширина 1280px с отступами по бокам

---

## 4. Спецификация компонентов и их взаимодействий

### Базовые компоненты:

#### 1. Кнопки:
```css
/* Primary кнопка */
.btn-primary {
  background: var(--accent-primary);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem; /* 8px */
  font-weight: 500;
  transition: all 0.2s ease;
}

.btn-primary:hover {
  background: var(--accent-primary-hover);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

/* Ghost кнопка */
.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
  border: 1px solid var(--border-color);
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  transition: all 0.2s ease;
}
```

#### 2. Карточки:
```css
.card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 0.625rem; /* 10px */
  padding: 1.5rem;
  box-shadow: var(--shadow-sm);
  transition: box-shadow 0.2s ease;
}

.card:hover {
  box-shadow: var(--shadow-md);
}
```

#### 3. Таблицы:
```css
.table-container {
  background: var(--bg-secondary);
  border-radius: 0.625rem;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}

.table-row:hover {
  background: var(--bg-tertiary);
}

.table-row:nth-child(even) {
  background: var(--bg-tertiary);
}
```

#### 4. Формы:
```css
.form-group {
  margin-bottom: 1.5rem;
}

.form-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.form-input {
  width: 100%;
  padding: 0.625rem 0.875rem;
  border: 1px solid var(--border-color);
  border-radius: 0.5rem;
  font-size: var(--text-sm);
  transition: border-color 0.2s ease;
}

.form-input:focus {
  outline: none;
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}
```

#### 5. Микро-анимации:
```css
/* Hover эффекты */
.hover-lift {
  transition: transform 0.2s ease;
}

.hover-lift:hover {
  transform: translateY(-2px);
}

/* Focus состояния */
.focus-ring:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

/* Loading состояния */
@keyframes spin {
  to { transform: rotate(360deg); }
}

.loading-spinner {
  animation: spin 1s linear infinite;
}
```

---

## 5. Дизайн-система для тёмной темы

### Переключение темы:
- JavaScript класс на `<html>`: `dark-theme`
- CSS переменные переопределяются при наличии класса
- Сохранение выбора в localStorage

### Адаптивные компоненты:
```css
/* Автоматическая адаптация под тему */
.card {
  background: var(--bg-secondary);
  color: var(--text-primary);
  border-color: var(--border-color);
}

/* Тёмная тема */
html.dark-theme .card {
  background: var(--bg-secondary-dark);
  color: var(--text-primary-dark);
  border-color: var(--border-color-dark);
}
```

### Особенности тёмной темы:
- Более контрастные границы
- Уменьшенная яркость белых элементов
- Более насыщенные акцентные цвета
- Адаптированные тени (менее интенсивные)

---

## 6. Спецификация компонентов для специфических экранов PRAISER

### Dashboard:
```css
/* Метрики карточки */
.metric-card {
  background: var(--bg-secondary);
  border-radius: 0.625rem;
  padding: 1.5rem;
  border: 1px solid var(--border-color);
}

.metric-value {
  font-size: 2rem;
  font-weight: 600;
  color: var(--text-primary);
}

.metric-label {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  margin-top: 0.25rem;
}
```

### Suppliers:
```css
/* Карточка поставщика с прогрессом */
.supplier-card {
  display: flex;
  align-items: center;
  padding: 1rem;
  border-radius: 0.5rem;
}

.supplier-avatar {
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background: var(--accent-primary);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}

.mapping-progress {
  width: 100%;
  height: 0.25rem;
  background: var(--border-color);
  border-radius: 0.125rem;
  overflow: hidden;
}

.mapping-progress-bar {
  height: 100%;
  background: var(--success);
  transition: width 0.3s ease;
}
```

### Matching:
```css
/* Статус-лейблы */
.status-label {
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: var(--text-xs);
  font-weight: 500;
}

.status-auto-sku {
  background: rgba(37, 99, 235, 0.1);
  color: var(--accent-primary);
}

.status-auto-name {
  background: rgba(34, 197, 94, 0.1);
  color: var(--success);
}

.status-manual {
  background: rgba(168, 85, 247, 0.1);
  color: #a855f7;
}

/* Confidence прогресс-бар */
.confidence-bar {
  width: 4rem;
  height: 0.5rem;
  background: var(--border-color);
  border-radius: 0.25rem;
  overflow: hidden;
}

.confidence-fill {
  height: 100%;
  background: linear-gradient(to right, var(--error), var(--warning), var(--success));
}
```

### Exports:
```css
/* Блок последнего экспорта */
.export-block {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 0.625rem;
  padding: 1rem;
}

.export-time {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

.export-link {
  color: var(--accent-primary);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s ease;
}

.export-link:hover {
  color: var(--accent-primary-hover);
}
```

---

## 7. UX-концепция для Telegram-бота

### Визуальный стиль:
- **Аватар**: Минималистичный значок цены/прайса на тёмном фоне
- **Цвета**: Основной цвет #2563eb, фон #1f2937
- **Шрифт**: Системный шрифт Telegram

### Структура сообщений:
```
📊 PRAISER — Обработка прайсов

📈 Статистика:
• Поставщиков: 12
• Товаров обработано: 1,247
• Последнее обновление: 2 часа назад

🔧 Действия:
/exports — Скачать экспорты
/status — Статус обработки
/help — Помощь
```

### Принципы UX:
1. **Краткость**: Сообщения до 200 символов
2. **Структура**: Использование эмодзи для визуального разделения
3. **Чёткие CTAs**: Понятные команды и кнопки
4. **Минимум анимаций**: Только статусные индикаторы

---

## 8. План внедрения и миграции

### Этап 1: Базовая структура (1-2 дня)
1. Обновление Tailwind конфигурации
2. Создание базовых CSS переменных
3. Реализация переключателя тем
4. Создание основного Layout компонента с sidebar

### Этап 2: Компоненты (2-3 дня)
1. Создание базовых компонентов (кнопки, карточки, формы)
2. Реализация таблиц с новым стилем
3. Добавление микро-анимаций
4. Создание skeleton-загрузчиков

### Этап 3: Специфичные экраны (2-3 дня)
1. Редизайн Dashboard с карточками метрик
2. Обновление экрана Suppliers с прогресс-барами
3. Модификация Matching с status-лейблами
4. Адаптация Exports с блоками экспорта

### Этап 4: Финализация (1 день)
1. Тестирование адаптивности
2. Проверка тёмной темы
3. Оптимизация производительности
4. Финальное тестирование UX

### Технические требования:
- **Tailwind CSS**: Обновление до версии 3.3+ (уже установлена)
- **Иконки**: Lucide React (уже установлен)
- **Анимации**: CSS transitions + Framer Motion (опционально)
- **Темы**: CSS переменные + JavaScript переключатель

### Порядок миграции:
1. Создание ветки `feature/ui-redesign`
2. Поэтапное внедрение компонентов
3. Тестирование каждого этапа
4. Code review и слияние с основной веткой

---

## Заключение

Предложенный архитектурный план полностью соответствует требованиям к визуальному стилю UI сервиса PRAISER:

✅ **Соответствие SaaS-панели 2025**: Минималистичный дизайн с большим количеством воздуха
✅ **Цветовая схема**: Светло-серый фон, белые карточки, синий/фиолетовый акцент
✅ **Типографика**: Inter с чёткой иерархией размеров
✅ **Макет**: Левый sidebar 260px, header с breadcrumbs
✅ **Компоненты**: Скругления 8-10px, micro-анимации, адаптивность
✅ **Тёмная тема**: Полноценная реализация с переключателем
✅ **Специфика PRAISER**: Карточки метрик, прогресс-бары, status-лейблы
✅ **Telegram-бот**: Минималистичный UX со структурными сообщениями

План внедрения рассчитан на 6-8 дней работы с поэтапной реализацией и тестированием каждого компонента.