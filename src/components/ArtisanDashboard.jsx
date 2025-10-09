import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useProducts } from "../context/ProductContext";
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  AppBar,
  Toolbar,
  Tabs,
  Tab,
  Badge,
  Avatar,
  IconButton,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Snackbar,
  CircularProgress,
  InputAdornment,
  FormControlLabel,
  Switch,
} from "@mui/material";
import {
  Dashboard,
  Inventory,
  CloudUpload,
  Add,
  Home,
  Logout,
  Person,
  Notifications,
  Pending,
  CheckCircle,
  Cancel,
  Search,
  Edit,
  Visibility,
  Delete,
  Download,
  TrendingUp,
} from "@mui/icons-material";

const ArtisanDashboard = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [editingProduct, setEditingProduct] = useState(null);

  const { user, logout } = useAuth();
  const {
    artisanProducts,
    artisanPendingProducts,
    notifications,
    submitProduct,
    updateProduct,
    deleteProduct,
    markNotificationAsRead,
    getUnreadNotifications
  } = useProducts();

  const navigate = useNavigate();

  // New product form state
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    features: [''],
    materials: '',
    dimensions: '',
    careInstructions: '',
    stock: '',
    deliveryTime: '7-10 days',
    images: []
  });

  const [imagePreviews, setImagePreviews] = useState([]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Enhanced image upload with validation
  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    
    // Validate file types
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    const invalidFiles = files.filter(file => !validTypes.includes(file.type));
    
    if (invalidFiles.length > 0) {
      setSnackbar({ open: true, message: 'Please upload only JPEG, PNG, or WebP images', severity: 'error' });
      return;
    }
    
    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024;
    const oversizedFiles = files.filter(file => file.size > maxSize);
    
    if (oversizedFiles.length > 0) {
      setSnackbar({ open: true, message: 'Images must be less than 5MB', severity: 'error' });
      return;
    }

    // Limit to 5 images
    if (imagePreviews.length + files.length > 5) {
      setSnackbar({ open: true, message: 'Maximum 5 images allowed', severity: 'error' });
      return;
    }

    // Create preview URLs
    const previews = files.map(file => URL.createObjectURL(file));
    setImagePreviews(prev => [...prev, ...previews]);

    // Store files for submission
    setNewProduct(prev => ({
      ...prev,
      images: [...prev.images, ...files]
    }));
  };

  // Drag and drop handlers
  const handleDrop = (event) => {
    event.preventDefault();
    const files = Array.from(event.dataTransfer.files);
    handleImageUpload({ target: { files } });
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const removeImage = (index) => {
    const updatedPreviews = imagePreviews.filter((_, i) => i !== index);
    const updatedImages = newProduct.images.filter((_, i) => i !== index);

    setImagePreviews(updatedPreviews);
    setNewProduct(prev => ({ ...prev, images: updatedImages }));
  };

  const handleAddProduct = async () => {
    setLoading(true);
    try {
      // Basic validation
      if (!newProduct.name || !newProduct.description || !newProduct.price || !newProduct.category) {
        setSnackbar({ open: true, message: 'Please fill all required fields', severity: 'error' });
        return;
      }
      if (newProduct.images.length === 0) {
        setSnackbar({ open: true, message: 'Please add at least one product image', severity: 'error' });
        return;
      }

      // In a real app, you would upload images to a server and get URLs
      // For demo, we'll create placeholder image URLs
      const imageUrls = newProduct.images.map((file, index) =>
        file instanceof File ? URL.createObjectURL(file) : `/api/placeholder/400/500?${index}`
      );

      const productData = {
        ...newProduct,
        price: `₹${newProduct.price}`,
        rating: 0,
        reviews: 0,
        images: imageUrls,
        inStock: true,
        artisan: user.name,
        status: 'pending',
        submittedDate: new Date().toISOString(),
        id: editingProduct ? editingProduct.id : Date.now().toString()
      };

      if (editingProduct) {
        updateProduct(productData);
        setSnackbar({ open: true, message: 'Product updated successfully!', severity: 'success' });
      } else {
        submitProduct(productData);
        setSnackbar({ open: true, message: 'Product submitted for admin approval!', severity: 'success' });
      }

      setShowAddProduct(false);
      resetForm();
    } catch (error) {
      setSnackbar({ open: true, message: 'Failed to submit product', severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setNewProduct({
      name: '',
      description: '',
      price: '',
      category: '',
      features: [''],
      materials: '',
      dimensions: '',
      careInstructions: '',
      stock: '',
      deliveryTime: '7-10 days',
      images: []
    });
    setImagePreviews([]);
    setEditingProduct(null);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setNewProduct({
      name: product.name,
      description: product.description,
      price: product.price.replace('₹', ''),
      category: product.category,
      features: product.features || [''],
      materials: product.materials || '',
      dimensions: product.dimensions || '',
      careInstructions: product.careInstructions || '',
      stock: product.stock,
      deliveryTime: product.deliveryTime || '7-10 days',
      images: []
    });
    setImagePreviews(product.images || []);
    setShowAddProduct(true);
  };

  const handleDeleteProduct = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(productId);
      setSnackbar({ open: true, message: 'Product deleted successfully', severity: 'success' });
    }
  };

  const handleFeatureChange = (index, value) => {
    const updatedFeatures = [...newProduct.features];
    updatedFeatures[index] = value;
    setNewProduct(prev => ({ ...prev, features: updatedFeatures }));
  };

  const addFeatureField = () => {
    setNewProduct(prev => ({ ...prev, features: [...prev.features, ''] }));
  };

  const removeFeatureField = (index) => {
    if (newProduct.features.length > 1) {
      const updatedFeatures = newProduct.features.filter((_, i) => i !== index);
      setNewProduct(prev => ({ ...prev, features: updatedFeatures }));
    }
  };

  const getStatusChip = (status) => {
    const statusConfig = {
      pending: { color: 'warning', label: 'Pending Review', icon: <Pending /> },
      approved: { color: 'success', label: 'Approved', icon: <CheckCircle /> },
      rejected: { color: 'error', label: 'Rejected', icon: <Cancel /> }
    };
    const config = statusConfig[status] || { color: 'default', label: status };
    return <Chip icon={config.icon} label={config.label} color={config.color} size="small" />;
  };

  // Filter products based on search and status
  const myProducts = artisanProducts(user?.name) || [];
  const myPendingProducts = artisanPendingProducts(user?.name) || [];

  const filteredProducts = myProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || product.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Calculate performance metrics
  const totalProducts = myProducts.length + myPendingProducts.length;
  const approvalRate = totalProducts > 0 ? Math.round((myProducts.length / totalProducts) * 100) : 0;

  // Export functionality
  const exportProducts = () => {
    const csvData = myProducts.map(product => ({
      Name: product.name,
      Category: product.category,
      Price: product.price,
      Stock: product.stock,
      Status: product.status,
      'Submitted Date': product.submittedDate
    }));
    
    // Simple CSV conversion
    const headers = Object.keys(csvData[0] || {}).join(',');
    const rows = csvData.map(row => Object.values(row).join(','));
    const csv = [headers, ...rows].join('\n');
    
    // Download
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'my-products.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    
    setSnackbar({ open: true, message: 'Products exported successfully', severity: 'success' });
  };

  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index}>{value === index && <Box sx={{ py: 3 }}>{children}</Box>}</div>
  );

  const unreadNotifications = getUnreadNotifications();

  return (
    <Box sx={{ flexGrow: 1, bgcolor: "grey.50", minHeight: "100vh" }}>
      {/* Header - Fixed position */}
      <AppBar position="fixed" sx={{ bgcolor: "white", color: "text.primary", boxShadow: 1, zIndex: 1300 }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, color: "primary.main", fontWeight: "bold" }}>
            Global Loom Collective - Artisan Portal
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* Notifications */}
            <IconButton onClick={() => setShowNotifications(true)}>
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

      {/* Space for fixed header */}
      <Toolbar />

      <Container maxWidth="xl" sx={{ py: 4 }}>
        {/* Welcome Section */}
        <Card sx={{ mb: 4, background: "linear-gradient(135deg, #4CAF50 0%, #45a049 100%)", color: "white" }}>
          <CardContent sx={{ p: 4 }}>
            <Grid container spacing={3} alignItems="center">
              <Grid item xs={12} md={8}>
                <Typography variant="h4" gutterBottom fontWeight="bold">
                  Welcome, {user?.name}! 🎨
                </Typography>
                <Typography variant="h6" sx={{ opacity: 0.9, mb: 2 }}>
                  Manage your handloom products and track approvals
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Chip 
                    label={`${totalProducts} Total Products`} 
                    sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }} 
                  />
                  <Chip 
                    label={`${approvalRate}% Approval Rate`} 
                    sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }} 
                  />
                </Box>
              </Grid>
              <Grid item xs={12} md={4} sx={{ textAlign: 'center' }}>
                <Avatar
                  sx={{
                    width: 100,
                    height: 100,
                    mx: 'auto',
                    mb: 2,
                    bgcolor: 'rgba(255,255,255,0.2)',
                    fontSize: '2.5rem'
                  }}
                >
                  {user?.name?.charAt(0)}
                </Avatar>
                <Button 
                  variant="contained" 
                  size="large" 
                  startIcon={<Add />}
                  onClick={() => {
                    resetForm();
                    setShowAddProduct(true);
                  }}
                  sx={{ bgcolor: 'white', color: '#4CAF50', '&:hover': { bgcolor: 'grey.100' } }}
                >
                  Add New Product
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Inventory sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
                <Typography variant="h4" color="success.main">
                  {myProducts.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Approved Products
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Pending sx={{ fontSize: 40, color: 'warning.main', mb: 1 }} />
                <Typography variant="h4" color="warning.main">
                  {myPendingProducts.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Pending Approval
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <TrendingUp sx={{ fontSize: 40, color: 'info.main', mb: 1 }} />
                <Typography variant="h4" color="info.main">
                  {approvalRate}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Approval Rate
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Notifications sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                <Typography variant="h4" color="primary.main">
                  {unreadNotifications.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  New Notifications
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Main Content */}
        <Card>
          <CardContent sx={{ p: 0 }}>
            <Tabs 
              value={activeTab} 
              onChange={(e, newValue) => setActiveTab(newValue)} 
              sx={{ px: 3 }}
            >
              <Tab icon={<Dashboard />} label="My Products" />
              <Tab icon={<Pending />} label="Pending Approval" />
              <Tab icon={<Person />} label="My Profile" />
            </Tabs>

            {/* Products Tab */}
            <TabPanel value={activeTab} index={0}>
              <Box sx={{ px: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
                  <Typography variant="h6">My Approved Products ({filteredProducts.length})</Typography>
                  
                  <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    <TextField
                      size="small"
                      placeholder="Search products..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Search />
                          </InputAdornment>
                        ),
                      }}
                    />
                    <FormControl size="small" sx={{ minWidth: 120 }}>
                      <InputLabel>Status</InputLabel>
                      <Select
                        value={filterStatus}
                        label="Status"
                        onChange={(e) => setFilterStatus(e.target.value)}
                      >
                        <MenuItem value="all">All</MenuItem>
                        <MenuItem value="approved">Approved</MenuItem>
                        <MenuItem value="pending">Pending</MenuItem>
                      </Select>
                    </FormControl>
                    <Button 
                      variant="outlined" 
                      startIcon={<Download />}
                      onClick={exportProducts}
                    >
                      Export
                    </Button>
                    <Button 
                      variant="contained" 
                      startIcon={<Add />}
                      onClick={() => {
                        resetForm();
                        setShowAddProduct(true);
                      }}
                    >
                      Add Product
                    </Button>
                  </Box>
                </Box>

                {filteredProducts.length === 0 ? (
                  <Box sx={{ textAlign: 'center', py: 6 }}>
                    <Inventory sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">
                      {searchTerm || filterStatus !== 'all' ? 'No products match your search' : 'No approved products yet'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                      Submit your first product for approval
                    </Typography>
                    <Button 
                      variant="contained" 
                      onClick={() => {
                        resetForm();
                        setShowAddProduct(true);
                      }}
                    >
                      Add Your First Product
                    </Button>
                  </Box>
                ) : (
                  <TableContainer component={Paper}>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Product</TableCell>
                          <TableCell>Category</TableCell>
                          <TableCell>Price</TableCell>
                          <TableCell>Stock</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell>Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {filteredProducts.map((product) => (
                          <TableRow key={product.id} hover>
                            <TableCell>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                {product.images?.[0] && (
                                  <img 
                                    src={product.images[0]} 
                                    alt={product.name}
                                    style={{ 
                                      width: 50, 
                                      height: 50, 
                                      objectFit: 'cover', 
                                      borderRadius: 4 
                                    }}
                                  />
                                )}
                                <Box>
                                  <Typography fontWeight="bold">{product.name}</Typography>
                                  <Typography variant="body2" color="text.secondary">
                                    {product.description?.substring(0, 50)}...
                                  </Typography>
                                </Box>
                              </Box>
                            </TableCell>
                            <TableCell>
                              <Chip label={product.category} size="small" />
                            </TableCell>
                            <TableCell>{product.price}</TableCell>
                            <TableCell>
                              <Chip 
                                label={product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'} 
                                color={product.stock > 0 ? 'success' : 'error'} 
                                size="small" 
                              />
                            </TableCell>
                            <TableCell>{getStatusChip(product.status)}</TableCell>
                            <TableCell>
                              <Box sx={{ display: 'flex', gap: 1 }}>
                                <Button 
                                  size="small" 
                                  variant="outlined"
                                  startIcon={<Edit />}
                                  onClick={() => handleEditProduct(product)}
                                >
                                  Edit
                                </Button>
                                <Button 
                                  size="small" 
                                  color="info"
                                  startIcon={<Visibility />}
                                  onClick={() => navigate(`/product/${product.id}`)}
                                >
                                  View
                                </Button>
                                <Button 
                                  size="small" 
                                  color="error"
                                  startIcon={<Delete />}
                                  onClick={() => handleDeleteProduct(product.id)}
                                >
                                  Delete
                                </Button>
                              </Box>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                )}
              </Box>
            </TabPanel>

            {/* Pending Approval Tab */}
            <TabPanel value={activeTab} index={1}>
              <Box sx={{ px: 3 }}>
                <Typography variant="h6" gutterBottom>
                  Products Pending Approval ({myPendingProducts.length})
                </Typography>
                
                {myPendingProducts.length === 0 ? (
                  <Box sx={{ textAlign: 'center', py: 6 }}>
                    <CheckCircle sx={{ fontSize: 64, color: 'success.main', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">
                      No pending approvals
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      All your products have been reviewed
                    </Typography>
                  </Box>
                ) : (
                  <TableContainer component={Paper}>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Product Name</TableCell>
                          <TableCell>Category</TableCell>
                          <TableCell>Price</TableCell>
                          <TableCell>Submitted Date</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell>Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                         {myPendingProducts.map((product) => (
                          <TableRow key={product.id} hover>
                            <TableCell>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                {product.images?.[0] && (
                                  <img 
                                    src={product.images[0]} 
                                    alt={product.name}
                                    style={{ 
                                      width: 50, 
                                      height: 50, 
                                      objectFit: 'cover', 
                                      borderRadius: 4 
                                    }}
                                  />
                                )}
                                <Typography fontWeight="bold">{product.name}</Typography>
                              </Box>
                            </TableCell>
                            <TableCell>
                              <Chip label={product.category} size="small" />
                            </TableCell>
                            <TableCell>{product.price}</TableCell>
                            <TableCell>
                              {product.submittedDate ? new Date(product.submittedDate).toLocaleDateString() : 'N/A'}
                            </TableCell>
                            <TableCell>{getStatusChip(product.status)}</TableCell>
                            <TableCell>
                              <Button 
                                size="small" 
                                variant="outlined"
                                startIcon={<Edit />}
                                onClick={() => handleEditProduct(product)}
                              >
                                Edit
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                )}
              </Box>
            </TabPanel>

            {/* Profile Tab */}
            <TabPanel value={activeTab} index={2}>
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
                            width: 100,
                            height: 100,
                            mx: 'auto',
                            mb: 2,
                            bgcolor: 'primary.main',
                            fontSize: '2.5rem'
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
                        <Chip label="Verified Artisan" color="success" sx={{ mt: 1 }} />
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item xs={12} md={8}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" gutterBottom>
                          Artisan Statistics
                        </Typography>
                        <Grid container spacing={3}>
                          <Grid item xs={12} sm={6}>
                            <Card variant="outlined">
                              <CardContent sx={{ textAlign: 'center' }}>
                                <Typography variant="h4" color="success.main">
                                  {myProducts.length}
                                </Typography>
                                <Typography variant="body2">
                                  Approved Products
                                </Typography>
                              </CardContent>
                            </Card>
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <Card variant="outlined">
                              <CardContent sx={{ textAlign: 'center' }}>
                                <Typography variant="h4" color="warning.main">
                                  {myPendingProducts.length}
                                </Typography>
                                <Typography variant="body2">
                                  Pending Approval
                                </Typography>
                              </CardContent>
                            </Card>
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <Card variant="outlined">
                              <CardContent sx={{ textAlign: 'center' }}>
                                <Typography variant="h4" color="info.main">
                                  {approvalRate}%
                                </Typography>
                                <Typography variant="body2">
                                  Approval Rate
                                </Typography>
                              </CardContent>
                            </Card>
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <Card variant="outlined">
                              <CardContent sx={{ textAlign: 'center' }}>
                                <Typography variant="h4" color="primary.main">
                                  {totalProducts}
                                </Typography>
                                <Typography variant="body2">
                                  Total Products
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
      </Container>

      {/* Add/Edit Product Dialog */}
      <Dialog 
        open={showAddProduct} 
        onClose={() => {
          setShowAddProduct(false);
          resetForm();
        }}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h5" fontWeight="bold">
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {editingProduct ? 'Update your product details' : 'Submit your handloom product for admin approval'}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            {/* Image Upload Section */}
            <Grid item xs={12}>
              <Typography variant="subtitle2" gutterBottom>
                Product Images * ({imagePreviews.length}/5)
              </Typography>
              <Box 
                sx={{ 
                  border: '2px dashed #ccc', 
                  borderRadius: 2, 
                  p: 3, 
                  textAlign: 'center', 
                  mb: 2,
                  bgcolor: 'grey.50',
                  cursor: 'pointer'
                }}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onClick={() => document.getElementById('image-upload').click()}
              >
                <CloudUpload sx={{ fontSize: 48, color: 'text.secondary', mb: 1 }} />
                <Typography variant="body2" gutterBottom>
                  Drag & drop images here or click to browse
                </Typography>
                <Button 
                  variant="outlined" 
                  component="label"
                  startIcon={<CloudUpload />}
                  onClick={(e) => e.stopPropagation()}
                >
                  Upload Images
                  <input
                    id="image-upload"
                    type="file"
                    hidden
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                </Button>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                  Maximum 5 images (JPEG, PNG, WebP) • Max 5MB each
                </Typography>
              </Box>

              {/* Image Previews */}
              {imagePreviews.length > 0 && (
                <Box sx={{ mb: 3 }}>
                  <Typography variant="body2" gutterBottom>
                    Selected Images:
                  </Typography>
                  <Grid container spacing={1}>
                    {imagePreviews.map((preview, index) => (
                      <Grid item xs={4} sm={3} key={index}>
                        <Box sx={{ position: 'relative' }}>
                          <img 
                            src={preview} 
                            alt={`Preview ${index + 1}`}
                            style={{ 
                              width: '100%', 
                              height: 100, 
                              objectFit: 'cover', 
                              borderRadius: 8 
                            }}
                          />
                          <Button 
                            size="small" 
                            color="error"
                            sx={{ 
                              position: 'absolute', 
                              top: 4, 
                              right: 4, 
                              minWidth: 'auto',
                              width: 24,
                              height: 24,
                              fontSize: '12px'
                            }}
                            onClick={(e) => {
                              e.stopPropagation();
                              removeImage(index);
                            }}
                          >
                            ×
                          </Button>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              )}
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Product Name *"
                value={newProduct.name}
                onChange={(e) => setNewProduct(prev => ({ ...prev, name: e.target.value }))}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description *"
                multiline
                rows={3}
                value={newProduct.description}
                onChange={(e) => setNewProduct(prev => ({ ...prev, description: e.target.value }))}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Price (₹) *"
                type="number"
                value={newProduct.price}
                onChange={(e) => setNewProduct(prev => ({ ...prev, price: e.target.value }))}
                required
                InputProps={{
                  startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel>Category *</InputLabel>
                <Select
                  value={newProduct.category}
                  label="Category *"
                  onChange={(e) => setNewProduct(prev => ({ ...prev, category: e.target.value }))}
                >
                  <MenuItem value="Sarees">Sarees</MenuItem>
                  <MenuItem value="Kurtas">Kurtas</MenuItem>
                  <MenuItem value="Dress Materials">Dress Materials</MenuItem>
                  <MenuItem value="Accessories">Accessories</MenuItem>
                  <MenuItem value="Jackets">Jackets</MenuItem>
                  <MenuItem value="Home Decor">Home Decor</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="subtitle2" gutterBottom>
                Features & Highlights
              </Typography>
              {newProduct.features.map((feature, index) => (
                <Box key={index} sx={{ display: 'flex', gap: 1, mb: 1 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder={`Feature ${index + 1}`}
                    value={feature}
                    onChange={(e) => handleFeatureChange(index, e.target.value)}
                  />
                  {newProduct.features.length > 1 && (
                    <Button 
                      size="small" 
                      color="error"
                      onClick={() => removeFeatureField(index)}
                    >
                      Remove
                    </Button>
                  )}
                </Box>
              ))}
              <Button size="small" onClick={addFeatureField}>
                + Add Another Feature
              </Button>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Materials Used"
                value={newProduct.materials}
                onChange={(e) => setNewProduct(prev => ({ ...prev, materials: e.target.value }))}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Dimensions"
                placeholder="e.g., 6m x 1.2m"
                value={newProduct.dimensions}
                onChange={(e) => setNewProduct(prev => ({ ...prev, dimensions: e.target.value }))}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Care Instructions"
                multiline
                rows={2}
                value={newProduct.careInstructions}
                onChange={(e) => setNewProduct(prev => ({ ...prev, careInstructions: e.target.value }))}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Stock Quantity *"
                type="number"
                value={newProduct.stock}
                onChange={(e) => setNewProduct(prev => ({ ...prev, stock: e.target.value }))}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Delivery Time</InputLabel>
                <Select
                  value={newProduct.deliveryTime}
                  label="Delivery Time"
                  onChange={(e) => setNewProduct(prev => ({ ...prev, deliveryTime: e.target.value }))}
                >
                  <MenuItem value="3-5 days">3-5 days</MenuItem>
                  <MenuItem value="5-7 days">5-7 days</MenuItem>
                  <MenuItem value="7-10 days">7-10 days</MenuItem>
                  <MenuItem value="10-14 days">10-14 days</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={() => {
              setShowAddProduct(false);
              resetForm();
            }}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button 
            variant="contained" 
            onClick={handleAddProduct}
            disabled={loading}
            startIcon={loading ? <CircularProgress size={20} /> : null}
          >
            {loading ? 'Submitting...' : (editingProduct ? 'Update Product' : 'Submit for Approval')}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Notifications Dialog */}
      <Dialog 
        open={showNotifications} 
        onClose={() => setShowNotifications(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h6">Notifications</Typography>
        </DialogTitle>
        <DialogContent>
          {notifications.length === 0 ? (
            <Typography color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
              No notifications
            </Typography>
          ) : (
            notifications.map((notification) => (
              <Card 
                key={notification.id} 
                variant="outlined" 
                sx={{ 
                  mb: 1, 
                  p: 2, 
                  bgcolor: notification.read ? 'transparent' : 'action.hover',
                  cursor: 'pointer'
                }}
                onClick={() => markNotificationAsRead && markNotificationAsRead(notification.id)}
              >
                <Typography variant="body2">
                  {notification.message}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {notification.date ? new Date(notification.date).toLocaleDateString() : 'N/A'}
                </Typography>
                {notification.rejectionReason && (
                  <Alert severity="info" sx={{ mt: 1 }}>
                    <strong>Admin Feedback:</strong> {notification.rejectionReason}
                  </Alert>
                )}
              </Card>
            ))
          )}
        </DialogContent>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
      >
        <Alert 
          severity={snackbar.severity} 
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ArtisanDashboard;