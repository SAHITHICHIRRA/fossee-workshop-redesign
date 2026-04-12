from django.urls import re_path as url

from cms import views

app_name = "cms"

urlpatterns = [
    url(r'^$', views.home, name='home'),
    url(r'^(?P<permalink>.+)$', views.home, name='home')
]