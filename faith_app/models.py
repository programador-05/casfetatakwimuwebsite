from django.db import models

class Service(models.Model):
    name=models.CharField(max_length=100)
    time=models.CharField(max_length=50)
    location=models.CharField(max_length=100, blank=True, null=True)

    def __str__(self):
        return self.name

