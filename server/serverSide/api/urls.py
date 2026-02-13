from django.urls import path
from .views import register, login, profile
from .articleAndCommentViews import AllArticlesView, latest_articles, add_comment, delete_comment, edit_comment, create_article, article_detail_update_delete
from rest_framework_simplejwt.views import TokenRefreshView
urlpatterns = [
    path('register/', register),
    path('login/', login),
    path('profile/', profile),
    path("token/refresh/", TokenRefreshView.as_view()),
    # Articles
    path("latest/", latest_articles),
    path("articles/", AllArticlesView.as_view()),
    path("articles/<int:id>/", article_detail_update_delete), 
    path("articles/<int:id>/comment/", add_comment),

    # Comments
    path("comment/<int:id>/delete/", delete_comment),
    path("comment/<int:id>/edit/", edit_comment),

    # Create article
    path("article/create/", create_article),
]