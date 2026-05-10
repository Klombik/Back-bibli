# Library Management System

Веб-приложение для управления библиотекой, разработанное с использованием:

- Python
- Django
- React
- TypeScript
- JavaScript
- PostgreSQL
- Docker
- Git
- PyCharm

## Основные возможности

### Для пользователя
- регистрация
- вход в систему
- просмотр каталога книг
- оформление заказа книги
- просмотр своих заказов

### Для администратора
- вход в систему
- добавление новых книг
- удаление книг
- доступ к Django Admin

## Архитектура

Проект соответствует паттерну MVC:

- **Model** — Django models (`Book`, `Order`)
- **View** — React-страницы и интерфейс пользователя
- **Controller** — Django views и API endpoints

## Структура проекта

```text
library-system/
├── docker-compose.yml
├── README.md
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   ├── manage.py
│   ├── config/
│   └── apps/
│       └── library/
└── frontend/
    ├── Dockerfile
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    └── src/