import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Chip,
  Rating,
} from '@mui/material';
import { 
  AddShoppingCart, 
  Favorite, 
  LocationOn,
  Verified 
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';

// Local SVG placeholder generator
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

const ProductListing = ({ products, onProductClick, searchTerm }) => {
  const { addToCart, addToWishlist, isInWishlist } = useCart();

  if (products.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 6, px: 3 }}>
        <Typography variant="h6" color="text.secondary">
          No products found for "{searchTerm}"
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Try searching for something else
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ px: 3 }}>
      <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
        {searchTerm ? `Search results for "${searchTerm}"` : 'All Handloom Products'}
      </Typography>
      
      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={product.id}>
            <Card 
              sx={{ 
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': { 
                  transform: 'translateY(-4px)',
                  boxShadow: 4
                }
              }}
            >
              {/* Product Image */}
              <Box onClick={() => onProductClick(product)}>
                <CardMedia
                  component="img"
                  height="200"
                  image={product.images?.[0] || generateProductImage(product.id, product.name)}
                  alt={product.name}
                  sx={{ 
                    objectFit: 'contain',
                    width: '100%',
                    height: 200,
                    backgroundColor: 'grey.50',
                    cursor: 'pointer'
                  }}
                  onError={(e) => {
                    e.target.src = generateProductImage(product.id, product.name);
                  }}
                />
              </Box>

              <CardContent>
                <Typography 
                  variant="h6" 
                  component="div" 
                  gutterBottom 
                  noWrap
                  onClick={() => onProductClick(product)}
                  sx={{ cursor: 'pointer' }}
                >
                  {product.name}
                </Typography>
                
                {/* FIXED: Handle both string and object artisan data */}
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  By {typeof product.artisan === 'string' ? product.artisan : product.artisan?.name}
                </Typography>

                {/* Brief Artisan Info - Only show if artisan is an object with location */}
                {product.artisan && typeof product.artisan === 'object' && product.artisan.location && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                    <LocationOn fontSize="small" color="action" />
                    <Typography variant="caption" color="text.secondary">
                      {product.artisan.location}
                    </Typography>
                    {product.artisan.verified && (
                      <Verified fontSize="small" color="primary" />
                    )}
                  </Box>
                )}

                {/* Craftsmanship Badge */}
                {product.craftsmanship && (
                  <Chip 
                    label={product.craftsmanship}
                    size="small"
                    color="primary"
                    variant="outlined"
                    sx={{ mb: 1 }}
                  />
                )}

                {/* Rating */}
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Rating value={product.rating} precision={0.1} size="small" readOnly />
                  <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                    ({product.reviews})
                  </Typography>
                </Box>

                {/* Price */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Typography variant="h6" color="primary.main" fontWeight="bold">
                    {product.price}
                  </Typography>
                  {product.originalPrice && (
                    <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                      {product.originalPrice}
                    </Typography>
                  )}
                </Box>

                {/* Features */}
                <Box sx={{ mb: 2 }}>
                  {product.features?.slice(0, 2).map((feature, index) => (
                    <Chip 
                      key={index}
                      label={feature} 
                      size="small" 
                      sx={{ mr: 0.5, mb: 0.5 }}
                    />
                  ))}
                </Box>

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button 
                    variant="contained" 
                    size="small"
                    startIcon={<AddShoppingCart />}
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                    }}
                    sx={{ flex: 1 }}
                  >
                    Add to Cart
                  </Button>
                  <Button 
                    variant="outlined" 
                    size="small"
                    color={isInWishlist(product.id) ? "error" : "primary"}
                    onClick={(e) => {
                      e.stopPropagation();
                      addToWishlist(product);
                    }}
                  >
                    <Favorite />
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ProductListing;