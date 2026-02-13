from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated,IsAdminUser
from rest_framework.response import Response
from .models import Article, Comment
from .serializers import ArticleSerializer, CommentSerializer
from rest_framework import status
from rest_framework import generics
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from .filters import ArticleFilter
from rest_framework.permissions import AllowAny

# HOME PAGE – LATEST 3 ARTICLES
@api_view(["GET"])
@permission_classes([AllowAny])
def latest_articles(request):
    articles = Article.objects.all().order_by("-created_at")[:3]
    serializer = ArticleSerializer(articles, many=True)
    return Response(serializer.data)


# ALL ARTICLES WITH SEARCH
class AllArticlesView(generics.ListAPIView):
    queryset = Article.objects.all().order_by("-created_at")
    serializer_class = ArticleSerializer
    permission_classes = [AllowAny]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    search_fields = ["title", "content", "author_name", "categories"]
    ordering_fields = ["created_at", "title"]
    ordering = ["-created_at"]

# ADD COMMENT (ONLY LOGGED IN)
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def add_comment(request, id):
    article = Article.objects.get(id=id)

    comment = Comment.objects.create(
        content=request.data["content"],
        article=article,
        user=request.user
    )

    serializer = CommentSerializer(comment)
    return Response(serializer.data)

@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def delete_comment(request, id):
    try:
        comment = Comment.objects.get(id=id)
        # Allow if owner OR admin
        if request.user.is_staff or comment.user == request.user:
            comment.delete()
            return Response({"message": "Comment deleted"})
        return Response({"error": "Not allowed"}, status=403)
    except Comment.DoesNotExist:
        return Response({"error": "Not found"}, status=404)
    
@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def edit_comment(request, id):
    try:
        comment = Comment.objects.get(id=id)
        if comment.user != request.user:
            return Response({"error": "Not allowed"}, status=403)
        comment.content = request.data["content"]
        comment.save()
        serializer = CommentSerializer(comment)
        return Response(serializer.data)
    except Comment.DoesNotExist:
        return Response({"error": "Not found"}, status=404)
    
@api_view(["POST"])
@permission_classes([IsAuthenticated, IsAdminUser])
def create_article(request):
    serializer = ArticleSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(["GET", "PUT", "DELETE"])
def article_detail_update_delete(request, id):
    """
    GET: Get article details (anyone)
    PUT: Update article (admin only)
    DELETE: Delete article (admin only)
    """
    try:
        article = Article.objects.get(id=id)
    except Article.DoesNotExist:
        return Response({"error": "Article not found"}, status=404)

    # GET article details
    if request.method == "GET":
        serializer = ArticleSerializer(article)
        return Response(serializer.data)

    # PUT (update)
    if request.method == "PUT":
        if not request.user.is_authenticated or not request.user.is_staff:
            return Response({"error": "Not allowed"}, status=403)
        serializer = ArticleSerializer(article, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)

    # DELETE
    if request.method == "DELETE":
        if not request.user.is_authenticated or not request.user.is_staff:
            return Response({"error": "Not allowed"}, status=403)
        article.delete()
        return Response({"message": "Article deleted"}, status=200)