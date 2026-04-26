import ItemCard from "./ItemCard";
import { Box, Typography, Grid } from "@mui/material";

function CategorySection({ categoryName, items }) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h5" fontWeight="600" mb={2}>
        {categoryName}
      </Typography>

      <Grid container spacing={3} alignItems="stretch">
        {items.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={index} sx={{ display: "flex"}}>
            <ItemCard item={item} category={categoryName} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default CategorySection;