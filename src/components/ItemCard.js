import { Card, CardContent, CardMedia, Typography, CardActionArea } from "@mui/material";
import { useNavigate } from "react-router-dom";

function ItemCard({ item, category }) {
  const navigate = useNavigate();

 


  return (
    <Card
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 3,
        boxShadow: 3,
        transition: "all 0.3s ease-in-out",
        "&:hover": {
          transform: "scale(1.03)",
          boxShadow: 6,
        },
      }}
    >
      <CardActionArea
        onClick={() => navigate(`/product/${item.id}`)}
      >
        <CardMedia
          component="img"
          height="180"
          image={item.image}
          alt={item.itemname}
        />

        <CardContent sx={{ flexGrow: 1 , display:"flex", flexDirection:"column", justifyContent:"space-between"}}>
          <Typography variant="h6" fontWeight="600">
            {item.itemname}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {category}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default ItemCard;