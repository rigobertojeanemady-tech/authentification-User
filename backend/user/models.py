from django.db import models
import uuid
# Create your models here.

class user(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=255)
    email = models.EmailField(max_length=100, unique=True)
    password = models.CharField(max_length=200)
    solde = models.DecimalField(max_digits=10, decimal_places=2)

    class Meta:
        ordering = ["-id"]
    def __str__(self):
        return f"{self.name}"