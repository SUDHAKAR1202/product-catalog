import data from "../data/data.json";
import CategorySection from "../components/CategorySection";
import {
  Container,
  Typography,
  TextField,
  MenuItem,
  Box,
  Switch,
  FormControlLabel,
} from "@mui/material";
import { useState } from "react";

function Home({ mode, setMode }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  const categories = ["All", ...new Set(data.map((item) => item.category))];

 
  let filteredData = data.filter((item) => {
    const matchesSearch = item.itemname
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });


  if (sort === "az") {
    filteredData = [...filteredData].sort((a, b) =>
      a.itemname.localeCompare(b.itemname)
    );
  } else if (sort === "za") {
    filteredData = [...filteredData].sort((a, b) =>
      b.itemname.localeCompare(a.itemname)
    );
  }


  const groupedData = filteredData.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  const sortedCategories = Object.keys(groupedData).sort();

  return (
    <Container maxWidth={false} disableGutters sx={{ px: 2, mt: 3 }}>
      
     
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          Product Catalog
        </Typography>

        <FormControlLabel
          control={
            <Switch
              checked={mode === "dark"}
              onChange={() =>
                setMode(mode === "light" ? "dark" : "light")
              }
            />
          }
          label={mode === "dark" ? "Dark Mode" : "Light Mode"}
        />
      </Box>

      <Box
        sx={{
          display: "flex",
          gap: 2,
          mb: 3,
          flexWrap: "wrap",
          p: 2,
          backgroundColor: "background.paper", 
          borderRadius: 2,
          boxShadow: 1,
        }}
      >
        <TextField
          label="Search products"
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <TextField
          select
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          sx={{ minWidth: 150 }}
        >
          {categories.map((cat, index) => (
            <MenuItem key={index} value={cat}>
              {cat}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          label="Sort"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="default">Default</MenuItem>
          <MenuItem value="az">A → Z</MenuItem>
          <MenuItem value="za">Z → A</MenuItem>
        </TextField>
      </Box>

     
      {sortedCategories.length > 0 ? (
        sortedCategories.map((cat, index) => (
          <CategorySection
            key={index}
            categoryName={cat}
            items={groupedData[cat]}
          />
        ))
      ) : (
        <Typography>No results found</Typography>
      )}
    </Container>
  );
}

export default Home;