import django_filters
from .models import Article

class ArticleFilter(django_filters.FilterSet):
    search = django_filters.CharFilter(method="search_filter")

    class Meta:
        model = Article
        fields = ["search"]

    def search_filter(self, queryset, name, value):
        return queryset.filter(
            title__icontains=value
        ) | queryset.filter(
            content__icontains=value
        ) | queryset.filter(
            author_name__icontains=value
        ) | queryset.filter(
            categories__icontains=value
        )