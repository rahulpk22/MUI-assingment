import { useEffect, useState } from "react";

import {
  Button,
  DialogActions,
  DialogContent,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

function ProductForm({ product, closeDialog, refreshProducts }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [image, setImage] = useState("");

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/categories")
      .then((response) => response.json())
      .then((data) => setCategories(data))
      .catch((error) => console.log(error));
  }, []);

  useEffect(() => {
    if (product) {
      setTitle(product.title || "");
      setPrice(product.price || "");
      setDescription(product.description || "");
      setCategoryId(product.category?.id || "");
      setImage(product.images?.[0] || "");
    } else {
      setTitle("");
      setPrice("");
      setDescription("");
      setCategoryId("");
      setImage("");
    }
  }, [product]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const productData = {
      title,
      price: Number(price),
      description,
      categoryId: Number(categoryId),
      images: [image],
    };

    if (product) {
      fetch(`https://api.escuelajs.co/api/v1/products/${product.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productData),
      })
        .then((response) => response.json())
        .then(() => {
          refreshProducts();
          closeDialog();
        })
        .catch((error) => console.log(error));
    } else {
      fetch("https://api.escuelajs.co/api/v1/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productData),
      })
        .then((response) => response.json())
        .then(() => {
          refreshProducts();
          closeDialog();
        })
        .catch((error) => console.log(error));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <DialogContent>
        <TextField
          label="Product Title"
          fullWidth
          margin="normal"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <TextField
          label="Price"
          type="number"
          fullWidth
          margin="normal"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <TextField
          label="Description"
          fullWidth
          multiline
          rows={3}
          margin="normal"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <FormControl fullWidth margin="normal" required>
          <InputLabel>Category</InputLabel>

          <Select
            value={categoryId}
            label="Category"
            onChange={(e) => setCategoryId(e.target.value)}
          >
            {categories.map((category) => (
              <MenuItem key={category.id} value={category.id}>
                {category.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          label="Image URL"
          fullWidth
          margin="normal"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />

        {image && (
          <img
            src={image}
            alt="Preview"
            style={{
              width: "100%",
              height: "180px",
              objectFit: "cover",
              marginTop: "15px",
              borderRadius: "8px",
              border: "1px solid #ddd",
            }}
          />
        )}
      </DialogContent>

      <DialogActions>
        <Button color="error" onClick={closeDialog}>
          Cancel
        </Button>

        <Button variant="contained" type="submit"color="inherit">
          {product ? "Update Product" : "Save Product"}
        </Button>
      </DialogActions>
    </form>
  );
}

export default ProductForm;
