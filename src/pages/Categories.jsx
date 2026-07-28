import { useEffect, useState } from "react";

import Layout from "../components/Layout";
import CategoryForm from "../components/CategoryForm";

import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const getCategories = () => {
    fetch("https://api.escuelajs.co/api/v1/categories")
      .then((response) => response.json())
      .then((data) => setCategories(data))
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    getCategories();
  }, []);

  const handleAdd = () => {
    setSelectedCategory(null);
    setOpen(true);
  };

  const handleEdit = (category) => {
    setSelectedCategory(category);
    setOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      fetch(`https://api.escuelajs.co/api/v1/categories/${id}`, {
        method: "DELETE",
      })
        .then(() => getCategories())
        .catch((error) => console.log(error));
    }
  };

  return (
    <Layout>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          Categories
        </Typography>

        <Button variant="contained" color="iherit" startIcon={<AddIcon />} onClick={handleAdd}>
          Add Category
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>Image</strong>
              </TableCell>

              <TableCell>
                <strong>Name</strong>
              </TableCell>

              <TableCell align="center">
                <strong>Actions</strong>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {categories.map((category) => (
              <TableRow key={category.id}>
                <TableCell>
                  <img
                    src={category.image}
                    alt={category.name}
                    width="70"
                    height="70"
                    style={{
                      objectFit: "cover",
                      borderRadius: "6px",
                    }}
                  />
                </TableCell>

                <TableCell>{category.name}</TableCell>

                <TableCell align="center">
                  <IconButton
                    color="inherit"
                    onClick={() => handleEdit(category)}
                  >
                    <EditIcon />
                  </IconButton>

                  <IconButton
                    color="error"
                    onClick={() => handleDelete(category.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {selectedCategory ? "Edit Category"  : "Add Category"}
        </DialogTitle>

        <CategoryForm
          category={selectedCategory}
          closeDialog={() => setOpen(false)}
          refreshCategories={getCategories}
        />
      </Dialog>
    </Layout>
  );
}

export default Categories;
