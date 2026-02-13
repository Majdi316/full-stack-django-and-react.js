//TODO Libraries
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
//TODO API
import api from "../api";
//TODO MUI Components
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  Button,
  Avatar,
  Skeleton,
} from "@mui/material";
//TODO Icons
import ArticleIcon from "@mui/icons-material/Article";
import PersonIcon from "@mui/icons-material/Person";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
//TODO Main Component
const Home = () => {
  //TODO States
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  //TODO useEffect
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await api.get("latest/");
        setArticles(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);
  //TODO Return
  return (
    <div className="min-h-screen flex flex-col items-center justify-center  py-10 px-4 w-full">
      {/* Page Header */}
      <div className="text-center mb-10">
        <Typography variant="h3" className="font-bold text-white">
          Latest Articles
        </Typography>
        <Typography variant="subtitle1" className="text-gray-300 mt-2">
          Discover our newest posts and insights
        </Typography>
      </div>

      {/* Loading Skeleton */}
      {loading ? (
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="p-4">
              <Skeleton variant="text" height={40} />
              <Skeleton variant="text" height={20} />
              <Skeleton variant="rectangular" height={80} className="mt-2" />
            </Card>
          ))}
        </div>
      ) : articles.length === 0 ? (
        /* Empty State */
        <div className="text-center bg-white p-10 rounded-xl shadow-md max-w-xl mx-auto">
          <ArticleIcon sx={{ fontSize: 60 }} className="text-blue-500 mb-4" />
          <Typography variant="h5" className="mb-2 font-semibold">
            No Articles Yet
          </Typography>
          <Typography className="text-gray-600 mb-4">
            There are currently no published articles.
          </Typography>
          <Link to="/articles">
            <Button variant="contained" size="large">
              Browse Articles
            </Button>
          </Link>
        </div>
      ) : (
        /* Articles Grid */
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full">
          {articles.map((a) => (
            <Card
            sx={{bgcolor:"#111827"}}
              key={a.id}
              className=" rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <CardContent>
                {/* Title */}
                <Typography
                  variant="h6"
                  className="font-bold text-white mb-2 line-clamp-2"
                >
                  {a.title}
                </Typography>

                {/* Author + Date */}
                <div className="flex mt-5 items-center text-sm text-gray-300 mb-5 gap-4">
                  <div className="flex items-center gap-1">
                    <PersonIcon fontSize="small" />
                    {a.author_name}
                  </div>

                  <div className="flex items-center gap-1">
                    <CalendarTodayIcon fontSize="small" />
                    {new Date(a.created_at).toLocaleDateString()}
                  </div>
                </div>
                {/* Content Preview */}
                <Typography className="text-gray-300 text-sm mb-4 line-clamp-3">
                  {a.content}
                </Typography>

                {/* Categories */}
                <div className="flex flex-wrap gap-2 text-gray-300">
                  {a.categories.map((cat, index) => (
                    <Chip
                    sx={{color:"#D1D5DB",marginTop:"12px"}}
                      key={index}
                      label={cat}
                      size="small"
                      variant="outlined"
                    />
                  ))}
                </div>
              </CardContent>

              <CardActions className="px-4 pb-4">
                <Link to={`/articles/${a.id}`} className="w-full">
                  <Button sx={{bgcolor:"#DF9A1B"}} variant="contained" fullWidth className="rounded-xl">
                    Read More
                  </Button>
                </Link>
              </CardActions>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
