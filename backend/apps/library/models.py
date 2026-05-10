from django.contrib.auth.models import User
from django.db import models


class Book(models.Model):
    title = models.CharField("Название", max_length=255)
    author = models.CharField("Автор", max_length=255)
    published_year = models.IntegerField("Год публикации")
    description = models.TextField("Описание", blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} — {self.author}"

    class Meta:
        verbose_name = "Книга"
        verbose_name_plural = "Книги"


class Order(models.Model):
    STATUS_CHOICES = [
        ("создан", "Создан"),
        ("в_процессе", "В процессе"),
        ("выдан", "Выдан"),
    ]

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='orders',
        verbose_name="Пользователь"
    )
    book = models.ForeignKey(
        Book,
        on_delete=models.CASCADE,
        related_name='orders',
        verbose_name="Книга"
    )
    status = models.CharField("Статус", max_length=20, choices=STATUS_CHOICES, default="создан")
    ordered_at = models.DateTimeField("Дата заказа", auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} → {self.book.title}"

    class Meta:
        verbose_name = "Заказ"
        verbose_name_plural = "Заказы"