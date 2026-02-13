/* eslint-disable no-unused-vars */
//TODO Libraries
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
//TODO API
import api from "../api";
//TODO MUI Components
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Select,
  MenuItem,
  Button,
  CircularProgress,
  Pagination,
} from "@mui/material";
import { useTheme, useMediaQuery } from "@mui/material";
//TODO Main Component
const Articles = () => {
  //TODO Variables
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  //TODO States
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");
  const [ordering, setOrdering] = useState("-created_at");
  const [page, setPage] = useState(1);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  //TODO Functions
  const fetchArticles = async () => {
    try {
      setLoading(true);
      const res = await api.get(
        `articles/?search=${search}&ordering=${ordering}&page=${page}`,
      );
      setArticles(res.data.results);
      setCount(res.data.count);
      // eslint-disable-next-line no-empty
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };
  //TODO useEffect
  useEffect(() => {
    const delay = setTimeout(() => {
      fetchArticles();
    }, 400);

    return () => clearTimeout(delay);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, ordering, page]);

  const totalPages = Math.ceil(count / 10);
  //TODO Return
  return (
    <div className="p-6 w-full">
      <h2 className=" text-white text-3xl mb-4 font-semibold">All Articles</h2>
      <div className="flex gap-4 mb-4">
        <TextField
          label="Search articles"
          fullWidth
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />

        <Select value={ordering} onChange={(e) => setOrdering(e.target.value)}>
          <MenuItem value="-created_at">Newest</MenuItem>
          <MenuItem value="created_at">Oldest</MenuItem>
          <MenuItem value="title">Title A-Z</MenuItem>
          <MenuItem value="-title">Title Z-A</MenuItem>
        </Select>
      </div>

      {loading ? (
        <div className="text-center my-10">
          <CircularProgress />
        </div>
      ) : isMobile ? (
        <div className="space-y-4">
          {articles.map((a) => (
            <Paper key={a.id} sx={{ p: 2,bgcolor:"#111827",color:"white" }}>
              <h3>{a.title}</h3>
              <p>{a.author_name}</p>
              <p>{new Date(a.created_at).toLocaleDateString()}</p>
              <Button
              sx={{bgcolor:"#DF9A1B"}}
                component={Link}
                to={`/articles/${a.id}`}
                variant="contained"
                fullWidth
              >
                Open
              </Button>
            </Paper>
          ))}
        </div>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "#111827", color: "white" }}>
                <TableCell sx={{ color: "white" }}>Title</TableCell>
                <TableCell sx={{ color: "white" }}>Author</TableCell>
                <TableCell sx={{ color: "white" }}>Created</TableCell>
                <TableCell sx={{ color: "white" }} align="center">
                  Open
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {articles.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    No articles found
                  </TableCell>
                </TableRow>
              )}

              {articles?.map((a, index) =>
                index % 2 == 0 ? (
                  <TableRow sx={{ bgcolor: "#9CA3AF" }} key={a.id}>
                    <TableCell sx={{ fontWeight: "bold", fontSize: "17px" }}>
                      {a.title}
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold", fontSize: "17px" }}>
                      {a.author_name}
                    </TableCell>

                    <TableCell sx={{ fontWeight: "bold", fontSize: "17px" }}>
                      {new Date(a.created_at).toLocaleDateString()}
                    </TableCell>

                    <TableCell align="center">
                      <Button
                        sx={{ bgcolor: "#DF9A1B" }}
                        component={Link}
                        to={`/articles/${a.id}`}
                        variant="contained"
                      >
                        Open
                      </Button>
                    </TableCell>
                  </TableRow>
                ) : (
                  <TableRow sx={{ bgcolor: "#E5E7EB" }} key={a.id}>
                    <TableCell sx={{ fontWeight: "bold", fontSize: "17px" }}>
                      {a.title}
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold", fontSize: "17px" }}>
                      {a.author_name}
                    </TableCell>

                    <TableCell sx={{ fontWeight: "bold", fontSize: "17px" }}>
                      {new Date(a.created_at).toLocaleDateString()}
                    </TableCell>

                    <TableCell align="center">
                      <Button
                        sx={{ bgcolor: "#DF9A1B" }}
                        component={Link}
                        to={`/articles/${a.id}`}
                        variant="contained"
                      >
                        Open
                      </Button>
                    </TableCell>
                  </TableRow>
                ),
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      {totalPages > 1 && (
        <div className="flex justify-center mt-6">
          <Pagination
            count={totalPages}
            page={page}
            onChange={(e, value) => setPage(value)}
            color="primary"
          />
        </div>
      )}
    </div>
  );
};

export default Articles;
