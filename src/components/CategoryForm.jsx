import { useEffect, useState } from "react";

import { Button, DialogActions, DialogContent, TextField } from "@mui/material";

function CategoryForm({ category, closeDialog, refreshCategories }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (category) {
      setName(category.name);
      setImage(category.image);
    } else {
      setName("");
      setImage("");
    }
  }, [category]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const categoryData = {
      name,
      image,
    };

    if (category) {
      fetch(`https://api.escuelajs.co/api/v1/categories/${category.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(categoryData),
      })
        .then((response) => response.json())
        .then(() => {
          refreshCategories();
          closeDialog();
        })
        .catch((error) => console.log(error));
    } else {
      fetch("https://api.escuelajs.co/api/v1/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(categoryData),
      })
        .then((response) => response.json())
        .then(() => {
          refreshCategories();
          closeDialog();
        })
        .catch((error) => console.log(error));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <DialogContent>
        <TextField
          label="Category Name"
          fullWidth
          margin="normal"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <TextField
          label="Image URL"
          fullWidth
          margin="normal"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />
      </DialogContent>

      <DialogActions>
        <Button color="error" onClick={closeDialog}>
          Cancel
        </Button>

        <Button type="submit" variant="contained">
          {category ? "Update" : "Save"}
        </Button>
      </DialogActions>
    </form>
  );
}

export default CategoryForm;
