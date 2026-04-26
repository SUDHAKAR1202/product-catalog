import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardMedia,
  Chip,
  Button,
  Divider,
} from "@mui/material";
import data from "../data/data.json";

function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

 
  const item = data.find((i) => i.id === Number(id));

  
  if (!item) return <Typography>Product not found</Typography>;

  const category = item.category;

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      
    
      <Button
        variant="contained"
        onClick={() => navigate(-1)}
        sx={{ mb: 3, textTransform: "none" }}
      >
        ← Back
      </Button>

      <Grid container spacing={4}>
        
       
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              borderRadius: 4,
              overflow: "hidden",
              position: "sticky",
              top: 20,
            }}
          >
            <Box sx={{ overflow: "hidden" }}>
              <CardMedia
                component="img"
                image={item.image}
                alt={item.itemname}
                sx={{
                  height: 420,
                  objectFit: "cover",
                  transition: "transform 0.4s ease",
                  "&:hover": {
                    transform: "scale(1.08)",
                  },
                }}
              />
            </Box>
          </Card>
        </Grid>

     
        <Grid item xs={12} md={6}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            {item.itemname}
          </Typography>

          <Chip
            label={category}
            color="primary"
            sx={{ mb: 2, fontWeight: "bold" }}
          />

          <Divider sx={{ mb: 2 }} />

          <Typography variant="h6" gutterBottom>
            Specifications
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {item.itemprops.map((prop, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  backgroundColor: "background.paper",
                  boxShadow: 1,
                }}
              >
                <Typography fontWeight="500">
                  {prop.label}
                </Typography>
                <Typography color="text.secondary">
                  {prop.value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}

export default ItemDetail;