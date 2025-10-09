import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useProducts } from '../context/ProductContext';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  AppBar,
  Toolbar,
  Tabs,
  Tab,
  Badge,
  Rating,
  Avatar,
  IconButton,
  TextField,
  InputAdornment,
  Chip,
  Drawer,
} from "@mui/material";
import {
  ShoppingBag,
  Favorite,
  Dashboard,
  Home,
  Logout,
  Person,
  Search,
  ShoppingCart,
  Receipt,
  NewReleases,
  Whatshot,
} from "@mui/icons-material";
import ProductListing from "./ProductListing";
import ProductDetail from "./ProductDetail";
import Cart from "./Cart";
import Wishlist from "./Wishlist";
import Checkout from "./Checkout";
import OrderHistory from "./OrderHistory";

// Add this function to BuyerDashboard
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

// Sample product data - Updated to rupees
const handloomProducts = [
  {
    id: 1,
    name: "Banarasi Silk Saree",
    price: "₹2,845",
    originalPrice: "₹3,999",
    artisan: {
      name: "Weavers Collective",
      location: "Varanasi, Uttar Pradesh",
      experience: "3rd Generation",
      story: "Our family has been weaving Banarasi silk sarees for over 75 years, preserving the traditional techniques passed down through generations.",
      rating: 4.9,
      productsCount: 124,
      verified: true,
    },
    rating: 4.8,
    reviews: 124,
    description: "Authentic Banarasi silk saree with intricate zari work and traditional patterns. Handwoven by skilled artisans from Varanasi.",
    features: ["Pure Silk", "Zari Work", "Handwoven", "Traditional Design"],
    images: ["/5.webp"],
    category: "Sarees",
    inStock: true,
    deliveryTime: "5-7 days",
    isNew: true,
    dateAdded: new Date('2024-01-15')
  },
  {
    id: 2,
    name: "Cotton Dress Material",
    price: "₹999",
    originalPrice: "₹1,199",
    artisan: "Traditional Textiles",
    rating: 4.5,
    reviews: 89,
    description: "Soft and breathable cotton dress material with traditional block prints. Perfect for summer wear.",
    features: ["100% Cotton", "Hand Block Print", "Breathable", "Eco-friendly"],
    images: ["/2.webp"],
    category: "Dress Materials",
    inStock: true,
    deliveryTime: "3-5 days",
    isNew: true,
    dateAdded: new Date('2024-01-10')
  },
  {
    id: 3,
    name: "Embroidered Jacket",
    price: "₹799",
    originalPrice: "₹899",
    artisan: "Craft Masters",
    rating: 4.9,
    reviews: 67,
    description: "Elegant embroidered jacket with traditional mirror work and intricate thread embroidery.",
    features: ["Hand Embroidery", "Mirror Work", "Premium Fabric", "Traditional Motifs"],
    images: ["/3.webp"],
    category: "Jackets",
    inStock: true,
    deliveryTime: "7-10 days",
    isNew: false,
    dateAdded: new Date('2024-01-05')
  },
  {
    id: 4,
    name: "Handwoven Stole",
    price: "₹749",
    originalPrice: "₹999",
    artisan: "Heritage Weavers",
    rating: 4.7,
    reviews: 203,
    description: "Lightweight handwoven stole with traditional patterns. Perfect accessory for any outfit.",
    features: ["Handwoven", "Lightweight", "Multi-purpose", "Traditional Patterns"],
    images: ["/4.webp"],
    category: "Accessories",
    inStock: true,
    deliveryTime: "2-4 days",
    isNew: true,
    dateAdded: new Date('2024-01-18')
  },
  {
    id: 5,
    name: "Traditional Kurta Set",
    price: "₹1,299",
    originalPrice: "₹2,999",
    artisan: "Ethnic Creations",
    rating: 4.6,
    reviews: 156,
    description: "Complete traditional kurta set with matching bottoms and dupatta. Elegant and comfortable.",
    features: ["Complete Set", "Comfort Fit", "Traditional Design", "Premium Cotton"],
    images: ["/1.avif"],
    category: "Kurtas",
    inStock: true,
    deliveryTime: "4-6 days",
    isNew: false,
    dateAdded: new Date('2024-01-08')
  },
  {
    id: 6,
    name: "Silk Scarf with Prints",
    price: "₹400",
    originalPrice: "₹600",
    artisan: "Silk Artisans",
    rating: 4.4,
    reviews: 92,
    description: "Luxurious silk scarf with traditional hand-block prints. Adds elegance to any ensemble.",
    features: ["Pure Silk", "Hand Block Print", "Luxurious", "Versatile"],
    images: ["/6.webp"],
    category: "Accessories",
    inStock: true,
    deliveryTime: "3-5 days",
    isNew: true,
    dateAdded: new Date('2024-01-20')
  }
];

const BuyerDashboard = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const { user, logout } = useAuth();
  const { getCartItemsCount, wishlist, orders } = useCart();
  const { approvedProducts = [], newProducts = [] } = useProducts();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const handleBackToProducts = () => {
    setSelectedProduct(null);
  };

  const handleProceedToCheckout = () => {
    setShowCart(false);
    setShowCheckout(true);
  };

  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index}>{value === index && <Box sx={{ py: 3 }}>{children}</Box>}</div>
  );

  // Use approvedProducts from context OR fallback to handloomProducts
  const allProducts = approvedProducts.length > 0 ? approvedProducts : handloomProducts;

  // Filter products based on search term - FIXED
  const filteredProducts = allProducts.filter(product => {
    const artisanName = typeof product.artisan === 'string' ? product.artisan : product.artisan?.name;
    return (
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      artisanName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Get new products - use from context OR calculate from allProducts
  const newProductsList = newProducts.length > 0 ? newProducts :
    allProducts.filter(product => product.isNew)
      .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));

  return (
    <Box sx={{ flexGrow: 1, bgcolor: "grey.50", minHeight: "100vh" }}>
      {/* Header - Fixed position */}
      <AppBar position="fixed" sx={{ bgcolor: "white", color: "text.primary", boxShadow: 1, zIndex: 1300 }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, color: "primary.main", fontWeight: "bold" }}>
            Global Loom Collective
          </Typography>

          {/* Search Bar */}
          <TextField
            size="small"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ mr: 2, width: 300, display: { xs: 'none', md: 'block' } }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
          />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* Cart Icon */}
            <IconButton onClick={() => setShowCart(true)}>
              <Badge badgeContent={getCartItemsCount()} color="error">
                <ShoppingCart />
              </Badge>
            </IconButton>
            {/* Wishlist Icon */}
            <IconButton onClick={() => setShowWishlist(true)}>
              <Badge badgeContent={wishlist.length} color="error">
                <Favorite />
              </Badge>
            </IconButton>
            <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
              <Person />
            </Avatar>

            <Button
              color="inherit"
              startIcon={<Home />}
              component={Link}
              to="/"
              sx={{ display: { xs: 'none', sm: 'flex' } }}
            >
              Home
            </Button>
            <Button
              color="inherit"
              startIcon={<Logout />}
              onClick={handleLogout}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Add padding to account for fixed header */}
      <Box sx={{ pt: 8 }}>
        <Container maxWidth="xl" sx={{ py: 4 }}>
          {/* Welcome Section */}
          <Card sx={{ mb: 4, background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "white" }}>
            <CardContent>
              <Typography variant="h4" gutterBottom fontWeight="bold">
                Welcome, {user?.name}! 👋
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9 }}>
                Discover authentic handloom products from skilled artisans
              </Typography>
            </CardContent>
          </Card>

          {/* New Products Section */}
          {newProductsList.length > 0 && activeTab === 0 && !selectedProduct && !showCheckout && (
            <Card sx={{ mb: 4, border: '2px solid', borderColor: 'primary.main' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <NewReleases sx={{ fontSize: 32, color: 'primary.main', mr: 2 }} />
                  <Typography variant="h5" fontWeight="bold" color="primary.main">
                    New Arrivals 🎉
                  </Typography>
                  <Chip
                    label="Just Added"
                    color="primary"
                    variant="filled"
                    sx={{ ml: 2 }}
                  />
                </Box>

                <Grid container spacing={3}>
                  {newProductsList.slice(0, 4).map((product) => (
                    <Grid item xs={12} sm={6} md={3} key={product.id}>
                      <Card
                        sx={{
                          cursor: 'pointer',
                          transition: 'transform 0.2s',
                          '&:hover': { transform: 'translateY(-4px)' },
                          position: 'relative'
                        }}
                        onClick={() => handleProductClick(product)}
                      >
                        {/* New Badge */}
                        <Chip
                          label="NEW"
                          color="success"
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                            zIndex: 1
                          }}
                        />

                        <CardMedia
                          component="img"
                          height="200"
                          image={product.images?.[0] || generateProductImage(product.id, product.name)}
                          alt={product.name}
                          sx={{
                            objectFit: 'contain',
                            width: '100%',
                            height: 200,
                            backgroundColor: 'grey.50'
                          }}
                          onError={(e) => {
                            e.target.src = generateProductImage(product.id, product.name);
                          }}
                        />
                        <CardContent>
                          <Typography variant="h6" gutterBottom noWrap>
                            {product.name}
                          </Typography>
                          {/* FIXED: Handle both string and object artisan data */}
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            By {typeof product.artisan === 'string' ? product.artisan : product.artisan?.name}
                          </Typography>

                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <Rating value={product.rating} readOnly size="small" />
                            <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                              ({product.reviews || 0})
                            </Typography>
                          </Box>

                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                            <Typography variant="h6" color="primary.main">
                              {product.price}
                            </Typography>
                            {product.originalPrice && (
                              <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                                {product.originalPrice}
                              </Typography>
                            )}
                          </Box>

                          <Chip
                            label={product.category}
                            size="small"
                            color="primary"
                            variant="outlined"
                          />
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>

                {newProductsList.length > 4 && (
                  <Box sx={{ textAlign: 'center', mt: 3 }}>
                    <Button
                      variant="outlined"
                      startIcon={<Whatshot />}
                      onClick={() => setActiveTab(1)}
                    >
                      View All New Products ({newProductsList.length})
                    </Button>
                  </Box>
                )}
              </CardContent>
            </Card>
          )}

          {/* Main Content */}
          {selectedProduct ? (
            <ProductDetail
              product={selectedProduct}
              onBack={handleBackToProducts}
            />
          ) : showCheckout ? (
            <Checkout onBack={() => setShowCheckout(false)} />
          ) : (
            <Card>
              <CardContent sx={{ p: 0 }}>
                <Tabs
                  value={activeTab}
                  onChange={(e, newValue) => setActiveTab(newValue)}
                  sx={{ px: 3 }}
                >
                  <Tab icon={<Dashboard />} label="All Products" />
                  <Tab icon={<NewReleases />} label="New Arrivals" />
                  <Tab icon={<Favorite />} label="Categories" />
                  <Tab icon={<Receipt />} label="My Orders" />
                  <Tab icon={<Person />} label="My Profile" />
                </Tabs>
                <TabPanel value={activeTab} index={0}>
                  <ProductListing
                    products={filteredProducts}
                    onProductClick={handleProductClick}
                    searchTerm={searchTerm}
                  />
                </TabPanel>
                <TabPanel value={activeTab} index={1}>
                  <Box sx={{ px: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                      <NewReleases sx={{ fontSize: 32, color: 'primary.main', mr: 2 }} />
                      <Typography variant="h4" fontWeight="bold">
                        New Arrivals
                      </Typography>
                      <Chip
                        label={`${newProductsList.length} products`}
                        color="primary"
                        variant="filled"
                        sx={{ ml: 2 }}
                      />
                    </Box>

                    {newProductsList.length > 0 ? (
                      <ProductListing
                        products={newProductsList}
                        onProductClick={handleProductClick}
                        searchTerm={searchTerm}
                      />
                    ) : (
                      <Box sx={{ textAlign: 'center', py: 6 }}>
                        <NewReleases sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                        <Typography variant="h6" color="text.secondary">
                          No new products available
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Check back later for new handloom arrivals
                        </Typography>
                      </Box>
                    )}
                  </Box>
                </TabPanel>
                <TabPanel value={activeTab} index={2}>
                  <Box sx={{ px: 3, textAlign: 'center', py: 6 }}>
                    <Typography variant="h6" color="text.secondary">
                      Browse products by categories
                    </Typography>
                    <Grid container spacing={2} sx={{ mt: 2, justifyContent: 'center' }}>
                      {['Sarees', 'Kurtas', 'Dress Materials', 'Accessories', 'Jackets'].map(category => (
                        <Grid item xs={6} sm={4} md={2.4} key={category}>
                          <Card
                            sx={{
                              cursor: 'pointer',
                              transition: 'transform 0.2s',
                              '&:hover': { transform: 'translateY(-4px)' }
                            }}
                            onClick={() => setSearchTerm(category)}
                          >
                            <CardContent sx={{ textAlign: 'center', p: 3 }}>
                              <Typography variant="h6">{category}</Typography>
                            </CardContent>
                          </Card>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                </TabPanel>
                <TabPanel value={activeTab} index={3}>
                  <OrderHistory />
                </TabPanel>
                <TabPanel value={activeTab} index={4}>
                  <Box sx={{ px: 3 }}>
                    <Typography variant="h5" gutterBottom fontWeight="bold">
                      My Profile
                    </Typography>
                    <Grid container spacing={3}>
                      <Grid item xs={12} md={4}>
                        <Card>
                          <CardContent sx={{ textAlign: 'center', p: 4 }}>
                            <Avatar
                              sx={{
                                width: 80,
                                height: 80,
                                mx: 'auto',
                                mb: 2,
                                bgcolor: 'primary.main',
                                fontSize: '2rem'
                              }}
                            >
                              {user?.name?.charAt(0)}
                            </Avatar>
                            <Typography variant="h6" gutterBottom>
                              {user?.name}
                            </Typography>
                            <Typography color="text.secondary" gutterBottom>
                              {user?.email}
                            </Typography>
                            <Chip label="Buyer" color="primary" sx={{ mt: 1 }} />
                          </CardContent>
                        </Card>
                      </Grid>
                      <Grid item xs={12} md={8}>
                        <Card>
                          <CardContent>
                            <Typography variant="h6" gutterBottom>
                              Account Summary
                            </Typography>
                            <Grid container spacing={3}>
                              <Grid item xs={12} sm={6}>
                                <Card variant="outlined">
                                  <CardContent sx={{ textAlign: 'center' }}>
                                    <Typography variant="h4" color="primary.main">
                                      {getCartItemsCount()}
                                    </Typography>
                                    <Typography variant="body2">
                                      Items in Cart
                                    </Typography>
                                  </CardContent>
                                </Card>
                              </Grid>
                              <Grid item xs={12} sm={6}>
                                <Card variant="outlined">
                                  <CardContent sx={{ textAlign: 'center' }}>
                                    <Typography variant="h4" color="secondary.main">
                                      {wishlist.length}
                                    </Typography>
                                    <Typography variant="body2">
                                      Wishlist Items
                                    </Typography>
                                  </CardContent>
                                </Card>
                              </Grid>
                              <Grid item xs={12} sm={6}>
                                <Card variant="outlined">
                                  <CardContent sx={{ textAlign: 'center' }}>
                                    <Typography variant="h4" color="success.main">
                                      {orders.length}
                                    </Typography>
                                    <Typography variant="body2">
                                      Total Orders
                                    </Typography>
                                  </CardContent>
                                </Card>
                              </Grid>
                              <Grid item xs={12} sm={6}>
                                <Card variant="outlined">
                                  <CardContent sx={{ textAlign: 'center' }}>
                                    <Typography variant="h4" color="info.main">
                                      ₹{orders.reduce((total, order) => total + order.total, 0).toFixed(2)}
                                    </Typography>
                                    <Typography variant="body2">
                                      Total Spent
                                    </Typography>
                                  </CardContent>
                                </Card>
                              </Grid>
                            </Grid>
                          </CardContent>
                        </Card>
                      </Grid>
                    </Grid>
                  </Box>
                </TabPanel>
              </CardContent>
            </Card>
          )}
        </Container>
      </Box>

      {/* Cart Drawer */}
      <Drawer
        anchor="right"
        open={showCart}
        onClose={() => setShowCart(false)}
        sx={{
          '& .MuiDrawer-paper': {
            width: { xs: '100%', sm: 400 }
          }
        }}
      >
        <Cart
          onClose={() => setShowCart(false)}
          onProceedToCheckout={handleProceedToCheckout}
        />
      </Drawer>

      {/* Wishlist Drawer */}
      <Drawer
        anchor="right"
        open={showWishlist}
        onClose={() => setShowWishlist(false)}
        sx={{
          '& .MuiDrawer-paper': {
            width: { xs: '100%', sm: 400 }
          }
        }}
      >
        <Wishlist onClose={() => setShowWishlist(false)} />
      </Drawer>
    </Box>
  );
};

export default BuyerDashboard;