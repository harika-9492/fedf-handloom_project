import React from 'react';
import {
  Box,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Chip,
  Rating,
  Grid,
} from '@mui/material';
import { AddShoppingCart, Favorite, ArrowBack } from '@mui/icons-material';
import { useCart } from '../context/CartContext';
import ArtisanInfo from './ArtisanInfo';

// Add the same generateProductImage function here
const generateProductImage = (productId, productName) => {
  const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b', '#38f9d7'];
  const color = colors[productId % colors.length];
  
  const svg = `
    <svg width="400" height="500" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="${color}"/>
      <text x="50%" y="50%" text-anchor="middle" dy="0.3em" fill="white" font-family="Arial, sans-serif" font-size="16" font-weight="bold">
        ${productName}
      </text>
      <text x="50%" y="65%" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="12" opacity="0.8">
        Handloom Product
      </text>
    </svg>
  `;
  
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};

const ProductDetail = ({ product, onBack }) => {
  const { addToCart, addToWishlist, isInWishlist } = useCart();

  if (!product) return null;

  // Debug artisan data
  console.log('Product Detail - Artisan Data:', product.artisan);
  console.log('Artisan Type:', typeof product.artisan);

  return (
    <Card>
      <CardContent>
        {/* Back Button */}
        <Button 
          startIcon={<ArrowBack />} 
          onClick={onBack}
          sx={{ mb: 3 }}
        >
          Back to Products
        </Button>

        <Grid container spacing={4}>
          {/* Product Image */}
          <Grid size={{ xs: 12, md: 6 }}>
            <CardMedia
              component="img"
              height="400"
              image={product.images?.[0] || generateProductImage(product.id, product.name)}
              alt={product.name}
              sx={{ 
                width: '100%',
                height: 400,
                objectFit: 'contain',
                borderRadius: 2,
                backgroundColor: 'grey.50'
              }}
              onError={(e) => {
                e.target.src = generateProductImage(product.id, product.name);
              }}
            />
          </Grid>

          {/* Product Details */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h4" gutterBottom fontWeight="bold">
              {product.name}
            </Typography>
            
            {/* FIXED: Handle both string and object artisan data */}
            <Typography variant="h6" color="text.secondary" gutterBottom>
              By {typeof product.artisan === 'string' ? product.artisan : product.artisan?.name}
            </Typography>

            {/* Rating */}
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Rating value={product.rating} precision={0.1} size="large" readOnly />
              <Typography variant="body1" color="text.secondary" sx={{ ml: 2 }}>
                ({product.reviews} reviews)
              </Typography>
            </Box>

            {/* Price */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Typography variant="h3" color="primary.main" fontWeight="bold">
                {product.price}
              </Typography>
              {product.originalPrice && (
                <Typography variant="h5" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                  {product.originalPrice}
                </Typography>
              )}
            </Box>

            {/* Category */}
            <Chip 
              label={product.category} 
              color="primary" 
              variant="filled"
              sx={{ mb: 3 }}
            />

            {/* Description */}
            <Typography variant="body1" paragraph sx={{ mb: 3 }}>
              {product.description}
            </Typography>

            {/* Artisan Information - Only show if artisan exists */}
            {product.artisan && (
              <Box sx={{ mb: 4 }}>
                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  👨‍🎨 Crafted by Artisan
                </Typography>
                <ArtisanInfo artisan={product.artisan} />
              </Box>
            )}

            {/* Craftsmanship Details - Only show if data exists */}
            {(product.craftsmanship || product.materials || product.timeToCreate) && (
              <Box sx={{ mb: 4 }}>
                <Typography variant="h6" gutterBottom>
                  🛠️ Craftsmanship Details
                </Typography>
                <Grid container spacing={2}>
                  {product.craftsmanship && (
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Typography variant="body2" color="text.secondary">
                        <strong>Technique:</strong> {product.craftsmanship}
                      </Typography>
                    </Grid>
                  )}
                  {product.materials && product.materials.length > 0 && (
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Typography variant="body2" color="text.secondary">
                        <strong>Materials:</strong> {product.materials.join(', ')}
                      </Typography>
                    </Grid>
                  )}
                  {product.timeToCreate && (
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Typography variant="body2" color="text.secondary">
                        <strong>Creation Time:</strong> {product.timeToCreate}
                      </Typography>
                    </Grid>
                  )}
                </Grid>
              </Box>
            )}

            {/* Features */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" gutterBottom>
                Features:
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {product.features?.map((feature, index) => (
                  <Chip 
                    key={index}
                    label={feature} 
                    color="secondary" 
                    variant="outlined"
                  />
                ))}
              </Box>
            </Box>

            {/* Delivery Info */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="body2" color="text.secondary">
                🚚 Delivery: {product.deliveryTime}
              </Typography>
              <Typography variant="body2" color={product.inStock ? "success.main" : "error.main"}>
                {product.inStock ? "✅ In Stock" : "❌ Out of Stock"}
              </Typography>
            </Box>

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button 
                variant="contained" 
                size="large"
                startIcon={<AddShoppingCart />}
                onClick={() => addToCart(product)}
                disabled={!product.inStock}
                sx={{ flex: 1, minWidth: 200 }}
              >
                Add to Cart
              </Button>
              <Button 
                variant="outlined" 
                size="large"
                color={isInWishlist(product.id) ? "error" : "primary"}
                onClick={() => addToWishlist(product)}
              >
                <Favorite />
              </Button>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default ProductDetail;