from django.core.management.base import BaseCommand
from apps.library.models import Book


class Command(BaseCommand):
    help = 'Добавляет стартовые книги в базу данных'

    def handle(self, *args, **options):
        books = [
            {
                "title": "Преступление и наказание",
                "author": "Фёдор Достоевский",
                "published_year": 1866,
                "description": "Роман о нравственных муках и внутренней борьбе человека."
            },
            {
                "title": "Война и мир",
                "author": "Лев Толстой",
                "published_year": 1869,
                "description": "Эпическое произведение о судьбах людей во времена войны."
            },
            {
                "title": "Мастер и Маргарита",
                "author": "Михаил Булгаков",
                "published_year": 1967,
                "description": "Фантастический роман о добре и зле, любви и истине."
            },
            {
                "title": "1984",
                "author": "Джордж Оруэлл",
                "published_year": 1949,
                "description": "Антиутопия о тотальном контроле государства."
            },
            {
                "title": "О дивный новый мир",
                "author": "Олдос Хаксли",
                "published_year": 1932,
                "description": "Антиутопия о будущем обществе."
            },
            {
                "title": "451 градус по Фаренгейту",
                "author": "Рэй Брэдбери",
                "published_year": 1953,
                "description": "История общества, где книги запрещены."
            },
            {
                "title": "Гарри Поттер и философский камень",
                "author": "Дж. К. Роулинг",
                "published_year": 1997,
                "description": "Начало истории о юном волшебнике."
            },
            {
                "title": "Хоббит",
                "author": "Дж. Р. Р. Толкин",
                "published_year": 1937,
                "description": "Приключения Бильбо Бэггинса."
            },
            {
                "title": "Три товарища",
                "author": "Эрих Мария Ремарк",
                "published_year": 1936,
                "description": "Роман о дружбе и любви."
            },
            {
                "title": "Алхимик",
                "author": "Пауло Коэльо",
                "published_year": 1988,
                "description": "История о поиске своей судьбы."
            },
            {
                "title": "Шерлок Холмс",
                "author": "Артур Конан Дойл",
                "published_year": 1892,
                "description": "Детективные истории о великом сыщике."
            },
            {
                "title": "Идиот",
                "author": "Фёдор Достоевский",
                "published_year": 1869,
                "description": "Роман о чистоте души и жестокости общества."
            },
            {
                "title": "Анна Каренина",
                "author": "Лев Толстой",
                "published_year": 1877,
                "description": "История трагической любви."
            },
            {
                "title": "Мёртвые души",
                "author": "Николай Гоголь",
                "published_year": 1842,
                "description": "Сатирическое произведение о российском обществе."
            },
            {
                "title": "Отцы и дети",
                "author": "Иван Тургенев",
                "published_year": 1862,
                "description": "Роман о конфликте поколений."
            },
        ]

        created_count = 0

        for item in books:
            _, created = Book.objects.get_or_create(
                title=item["title"],
                author=item["author"],
                published_year=item["published_year"],
                defaults={"description": item["description"]},
            )
            if created:
                created_count += 1

        self.stdout.write(self.style.SUCCESS(
            f'Команда выполнена. Добавлено новых книг: {created_count}'
        ))