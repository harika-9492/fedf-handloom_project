import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductContext';
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  LinearProgress,
  AppBar,
  Toolbar,
  Badge,
  IconButton,
  Container,
} from '@mui/material';
import {
  TrendingUp,
  Share,
  Visibility,
  People,
  Inventory,
  NewReleases,
  Home,
  Logout,
  Person,
  Notifications
} from '@mui/icons-material';

const MarketingDashboard = () => {
  const { user: _user, logout } = useAuth();
  const { newProducts, approvedProducts, getUnreadNotifications } = useProducts();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Marketing statistics
  const stats = {
    totalProducts: approvedProducts.length,
    newThisWeek: newProducts.length,
    topCategory: approvedProducts.reduce((acc, product) => {
      acc[product.category] = (acc[product.category] || 0) + 1;
      return acc;
    }, {})
  };

  // Get top categories
  const topCategories = Object.entries(stats.topCategory)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 3);

  // Get popular artisans
  const popularArtisans = Object.entries(
    approvedProducts.reduce((acc, product) => {
      const artisanName = typeof product.artisan === 'string' ? product.artisan : product.artisan?.name;
      acc[artisanName] = (acc[artisanName] || 0) + 1;
      return acc;
    }, {})
  )
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5);

  const unreadNotifications = getUnreadNotifications ? getUnreadNotifications() : [];

  return (
    <Box sx={{ flexGrow: 1, bgcolor: "grey.50", minHeight: "100vh" }}>
      {/* Header - Fixed position */}
      <AppBar position="fixed" sx={{ bgcolor: "white", color: "text.primary", boxShadow: 1, zIndex: 1300 }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, color: "primary.main", fontWeight: "bold" }}>
            Global Loom Collective - Marketing Portal 📊
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* Notifications */}
            <IconButton>
              <Badge badgeContent={unreadNotifications.length} color="error">
                <Notifications />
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

      {/* Add space for fixed header and use Container for proper layout */}
      <Toolbar /> {/* This creates space for the fixed AppBar */}
      
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom fontWeight="bold">
            Marketing Dashboard 📊
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Analyze product performance and plan marketing campaigns
          </Typography>
        </Box>

        {/* Statistics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Inventory sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h3">
                  {stats.totalProducts}
                </Typography>
                <Typography variant="body2">
                  Total Products
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <NewReleases sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h3">
                  {stats.newThisWeek}
                </Typography>
                <Typography variant="body2">
                  New This Week
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <People sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h3">
                  {popularArtisans.length}
                </Typography>
                <Typography variant="body2">
                  Active Artisans
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: 'white' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <TrendingUp sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h3">
                  {topCategories[0]?.[1] || 0}
                </Typography>
                <Typography variant="body2">
                  Top Category Items
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          {/* New Products Section */}
          <Grid item xs={12} lg={8}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <NewReleases sx={{ fontSize: 32, color: 'primary.main', mr: 2 }} />
                  <Typography variant="h5" fontWeight="bold">
                    New Arrivals - Marketing Focus
                  </Typography>
                  <Chip 
                    label={`${newProducts.length} products`} 
                    color="primary" 
                    variant="filled"
                    sx={{ ml: 2 }}
                  />
                </Box>
                
                {newProducts.length > 0 ? (
                  <Grid container spacing={2}>
                    {newProducts.map((product) => (
                      <Grid item xs={12} key={product.id}>
                        <Card variant="outlined" sx={{ p: 2 }}>
                          <Box sx={{ display: 'flex', gap: 2 }}>
                            <CardMedia
                              component="img"
                              sx={{ width: 100, height: 100, borderRadius: 1, objectFit: 'contain' }}
                              image={product.images?.[0] || '/api/placeholder/400/500'}
                              alt={product.name}
                            />
                            <Box sx={{ flexGrow: 1 }}>
                              <Typography variant="h6" gutterBottom>
                                {product.name}
                              </Typography>
                              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                {product.description?.substring(0, 100)}...
                              </Typography>
                              <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                                <Chip label={product.category} size="small" color="primary" />
                                <Chip label="NEW" size="small" color="success" />
                                <Chip 
                                  label={typeof product.artisan === 'string' ? product.artisan : product.artisan?.name} 
                                  size="small" 
                                  variant="outlined" 
                                />
                              </Box>
                              <Typography variant="h6" color="primary.main">
                                {product.price}
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                              <Button size="small" startIcon={<TrendingUp />} variant="contained">
                                Promote
                              </Button>
                              <Button size="small" startIcon={<Share />} variant="outlined">
                                Share
                              </Button>
                              <Button size="small" startIcon={<Visibility />}>
                                View
                              </Button>
                            </Box>
                          </Box>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <NewReleases sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">
                      No new products this week
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Newly approved products will appear here for marketing campaigns
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Analytics Sidebar */}
          <Grid item xs={12} lg={4}>
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  📈 Top Categories
                </Typography>
                {topCategories.map(([category, count]) => (
                  <Box key={category} sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">{category}</Typography>
                      <Typography variant="body2" fontWeight="bold">{count}</Typography>
                    </Box>
                    <LinearProgress 
                      variant="determinate" 
                      value={(count / stats.totalProducts) * 100} 
                      sx={{ height: 8, borderRadius: 4 }}
                    />
                  </Box>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  👨‍🎨 Popular Artisans
                </Typography>
                <TableContainer>
                  <Table size="small">
                    <TableBody>
                      {popularArtisans.map(([artisan, count]) => (
                        <TableRow key={artisan}>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
                                {artisan?.charAt(0) || 'A'}
                              </Avatar>
                              <Typography variant="body2">{artisan}</Typography>
                            </Box>
                          </TableCell>
                          <TableCell align="right">
                            <Chip label={count} size="small" color="primary" />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* All Products Summary */}
        <Card sx={{ mt: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              All Products Overview ({approvedProducts.length} total)
            </Typography>
            <Grid container spacing={2}>
              {approvedProducts.slice(0, 6).map((product) => (
                <Grid item xs={12} sm={6} md={4} key={product.id}>
                  <Card variant="outlined">
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <CardMedia
                          component="img"
                          sx={{ width: 60, height: 60, borderRadius: 1, objectFit: 'contain' }}
                          image={product.images?.[0] || '/api/placeholder/400/500'}
                          alt={product.name}
                        />
                        <Box>
                          <Typography variant="subtitle2" gutterBottom noWrap>
                            {product.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {product.category} • {typeof product.artisan === 'string' ? product.artisan : product.artisan?.name}
                          </Typography>
                          <Typography variant="body2" fontWeight="bold" color="primary.main">
                            {product.price}
                          </Typography>
                        </Box>
                      </Box>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button size="small" startIcon={<TrendingUp />}>
                          Promote
                        </Button>
                        <Button size="small" startIcon={<Share />}>
                          Share
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
            {approvedProducts.length > 6 && (
              <Box sx={{ textAlign: 'center', mt: 2 }}>
                <Button variant="outlined">
                  View All {approvedProducts.length} Products
                </Button>
              </Box>
            )}
          </CardContent>
        </Card>

        {/* Marketing Campaigns Section */}
        <Card sx={{ mt: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              🚀 Active Marketing Campaigns
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Card sx={{ background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)', color: 'white' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      New Arrivals Campaign
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 2 }}>
                      Promoting {newProducts.length} new products across social media and email
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Chip label="Active" color="success" size="small" />
                      <Chip label={`${newProducts.length} Products`} variant="outlined" size="small" />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card sx={{ background: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)', color: 'white' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Artisan Spotlight
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 2 }}>
                      Featuring top artisans and their unique creations
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Chip label="Planning" color="warning" size="small" />
                      <Chip label={`${popularArtisans.length} Artisans`} variant="outlined" size="small" />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default MarketingDashboard;