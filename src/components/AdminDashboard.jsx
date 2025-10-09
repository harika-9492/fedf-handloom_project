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
  Alert,
  Snackbar,
  CardMedia,
} from "@mui/material";
import {
  Dashboard,
  People,
  Inventory,
  Home,
  Logout,
  Person,
  Notifications,
  Pending,
  CheckCircle,
  Cancel,
  Visibility,
} from "@mui/icons-material";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedProductForView, setSelectedProductForView] = useState(null);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [showProductDetails, setShowProductDetails] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const { user, logout } = useAuth();
  const {
    products,
    pendingProducts,
    notifications,
    approveProduct,
    rejectProduct,
    markNotificationAsRead,
    getUnreadNotifications
  } = useProducts();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleApproveProduct = (productId) => {
    approveProduct(productId);
    setSnackbar({ open: true, message: 'Product approved successfully!', severity: 'success' });
  };

  const handleRejectProduct = (productId) => {
    if (!rejectionReason.trim()) {
      setSnackbar({ open: true, message: 'Please provide a rejection reason', severity: 'error' });
      return;
    }

    rejectProduct(productId, rejectionReason);
    setShowRejectDialog(false);
    setRejectionReason("");
    setSnackbar({ open: true, message: 'Product rejected successfully!', severity: 'success' });
  };

  const handleOpenRejectDialog = (product) => {
    setSelectedProduct(product);
    setShowRejectDialog(true);
  };

  const handleViewProductDetails = (product) => {
    setSelectedProductForView(product);
    setShowProductDetails(true);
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

  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index}>{value === index && <Box sx={{ py: 3 }}>{children}</Box>}</div>
  );

  const unreadNotifications = getUnreadNotifications();

  // Statistics
  const totalProducts = products.length;
  const pendingCount = pendingProducts.length;
  const totalArtisans = [...new Set(products.map(p => p.artisan))].length;

  return (
    <Box sx={{ flexGrow: 1, bgcolor: "grey.50", minHeight: "100vh" }}>
      {/* Header - Fixed position */}
      <AppBar position="fixed" sx={{ bgcolor: "#2c3e50", color: "white", zIndex: 1300 }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
            Global Loom Collective - Admin Portal 🔒
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
           
            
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

      {/* Add proper padding to account for fixed header */}
      <Box sx={{ pt: '80px' }}>
        <Container maxWidth="xl" sx={{ py: 4 }}>
          {/* Welcome Section */}
          <Card sx={{ mb: 4, background: "linear-gradient(135deg, #2c3e50 0%, #3498db 100%)", color: "white" }}>
            <CardContent>
              <Typography variant="h4" gutterBottom fontWeight="bold">
                Admin Dashboard
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9 }}>
                Manage products, approvals, and platform operations
              </Typography>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h4" color="primary.main">
                    {totalProducts}
                  </Typography>
                  <Typography variant="body2">
                    Approved Products
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h4" color="warning.main">
                    {pendingCount}
                  </Typography>
                  <Typography variant="body2">
                    Pending Approvals
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h4" color="success.main">
                    {totalArtisans}
                  </Typography>
                  <Typography variant="body2">
                    Active Artisans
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
                <Tab icon={<Dashboard />} label="Overview" />
                <Tab icon={<Pending />} label="Pending Approvals" />
                <Tab icon={<Inventory />} label="All Products" />
                <Tab icon={<People />} label="Artisans" />
              </Tabs>

              {/* Rest of the AdminDashboard content remains the same */}
              <TabPanel value={activeTab} index={0}>
                <Box sx={{ px: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Platform Overview
                  </Typography>
                  
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                      <Card variant="outlined">
                        <CardContent>
                          <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                            Recent Pending Products
                          </Typography>
                          {pendingProducts.slice(0, 3).map((product) => (
                            <Box key={product.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1, borderBottom: '1px solid #f0f0f0' }}>
                              <Box>
                                <Typography variant="body2" fontWeight="bold">
                                  {product.name}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  By {product.artisan} • {product.category}
                                </Typography>
                              </Box>
                              <Chip label="Pending" color="warning" size="small" />
                            </Box>
                          ))}
                          {pendingProducts.length === 0 && (
                            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
                              No pending products
                            </Typography>
                          )}
                        </CardContent>
                      </Card>
                    </Grid>
                   
                    <Grid item xs={12} md={6}>
                      <Card variant="outlined">
                        <CardContent>
                          <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                            Quick Actions
                          </Typography>
                          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <Button
                              variant="outlined"
                              startIcon={<Pending />}
                              onClick={() => setActiveTab(1)}
                            >
                              Review Pending Products ({pendingCount})
                            </Button>
                            <Button
                              variant="outlined"
                              startIcon={<Inventory />}
                              onClick={() => setActiveTab(2)}
                            >
                              View All Products ({totalProducts})
                            </Button>
                            <Button
                              variant="outlined"
                              startIcon={<People />}
                              onClick={() => setActiveTab(3)}
                            >
                              Manage Artisans ({totalArtisans})
                            </Button>
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  </Grid>
                </Box>
              </TabPanel>

              {/* Other TabPanels remain the same */}
              <TabPanel value={activeTab} index={1}>
                <Box sx={{ px: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h6">Products Pending Approval</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {pendingCount} products waiting for review
                    </Typography>
                  </Box>
                  {pendingProducts.length === 0 ? (
                    <Box sx={{ textAlign: 'center', py: 6 }}>
                      <CheckCircle sx={{ fontSize: 64, color: 'success.main', mb: 2 }} />
                      <Typography variant="h6" color="text.secondary">
                        No pending approvals
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        All products have been reviewed
                      </Typography>
                    </Box>
                  ) : (
                    <TableContainer component={Paper}>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell>Product Details</TableCell>
                            <TableCell>Artisan</TableCell>
                            <TableCell>Category</TableCell>
                            <TableCell>Price</TableCell>
                            <TableCell>Submitted</TableCell>
                            <TableCell>Actions</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {pendingProducts.map((product) => (
                            <TableRow key={product.id} hover>
                              <TableCell>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                  <Box
                                    sx={{
                                      width: 60,
                                      height: 60,
                                      bgcolor: 'grey.200',
                                      borderRadius: 1,
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      overflow: 'hidden'
                                    }}
                                  >
                                    {product.images && product.images.length > 0 ? (
                                      <img
                                        src={product.images[0]}
                                        alt={product.name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                      />
                                    ) : (
                                      <Typography variant="caption" color="grey.500">
                                        No Image
                                      </Typography>
                                    )}
                                  </Box>
                                  <Box>
                                    <Typography fontWeight="bold">{product.name}</Typography>
                                    <Typography variant="body2" color="text.secondary">
                                      {product.description?.substring(0, 80)}...
                                    </Typography>
                                    {product.features && product.features.length > 0 && (
                                      <Box sx={{ mt: 1 }}>
                                        {product.features.slice(0, 3).map((feature, index) => (
                                          <Chip key={index} label={feature} size="small" sx={{ mr: 0.5, mb: 0.5 }} />
                                        ))}
                                        {product.features.length > 3 && (
                                          <Chip label={`+${product.features.length - 3} more`} size="small" variant="outlined" />
                                        )}
                                      </Box>
                                    )}
                                  </Box>
                                </Box>
                              </TableCell>
                              <TableCell>
                                <Typography fontWeight="bold">{product.artisan}</Typography>
                              </TableCell>
                              <TableCell>
                                <Chip label={product.category} color="primary" size="small" />
                              </TableCell>
                              <TableCell>{product.price}</TableCell>
                              <TableCell>
                                {product.submittedDate ? new Date(product.submittedDate).toLocaleDateString() : 'N/A'}
                              </TableCell>
                              <TableCell>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                  <Button
                                    size="small"
                                    variant="contained"
                                    color="success"
                                    startIcon={<CheckCircle />}
                                    onClick={() => handleApproveProduct(product.id)}
                                  >
                                    Approve
                                  </Button>
                                  <Button
                                    size="small"
                                    variant="outlined"
                                    color="error"
                                    startIcon={<Cancel />}
                                    onClick={() => handleOpenRejectDialog(product)}
                                  >
                                    Reject
                                  </Button>
                                  <Button
                                    size="small"
                                    startIcon={<Visibility />}
                                    onClick={() => handleViewProductDetails(product)}
                                  >
                                    View Details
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

              <TabPanel value={activeTab} index={2}>
                <Box sx={{ px: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    All Approved Products
                  </Typography>
                  
                  {products.length === 0 ? (
                    <Box sx={{ textAlign: 'center', py: 6 }}>
                      <Inventory sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                      <Typography variant="h6" color="text.secondary">
                        No approved products yet
                      </Typography>
                    </Box>
                  ) : (
                    <TableContainer component={Paper}>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell>Product Name</TableCell>
                            <TableCell>Artisan</TableCell>
                            <TableCell>Category</TableCell>
                            <TableCell>Price</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Approved Date</TableCell>
                            <TableCell>Actions</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {products.map((product) => (
                            <TableRow key={product.id} hover>
                              <TableCell>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                  <Box
                                    sx={{
                                      width: 50,
                                      height: 50,
                                      bgcolor: 'grey.200',
                                      borderRadius: 1,
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      overflow: 'hidden'
                                    }}
                                  >
                                    {product.images && product.images.length > 0 ? (
                                      <img
                                        src={product.images[0]}
                                        alt={product.name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                      />
                                    ) : (
                                      <Typography variant="caption" color="grey.500">
                                        No Image
                                      </Typography>
                                    )}
                                  </Box>
                                  <Typography fontWeight="bold">{product.name}</Typography>
                                </Box>
                              </TableCell>
                              <TableCell>{product.artisan}</TableCell>
                              <TableCell>
                                <Chip label={product.category} size="small" />
                              </TableCell>
                              <TableCell>{product.price}</TableCell>
                              <TableCell>{getStatusChip(product.status || 'approved')}</TableCell>
                              <TableCell>
                                {product.approvedDate ? new Date(product.approvedDate).toLocaleDateString() : 'N/A'}
                              </TableCell>
                              <TableCell>
                                <Button
                                  size="small"
                                  startIcon={<Visibility />}
                                  onClick={() => handleViewProductDetails(product)}
                                >
                                  View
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

              <TabPanel value={activeTab} index={3}>
                <Box sx={{ px: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Registered Artisans
                  </Typography>
                  
                  {products.length === 0 ? (
                    <Box sx={{ textAlign: 'center', py: 6 }}>
                      <People sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                      <Typography variant="h6" color="text.secondary">
                        No artisans registered yet
                      </Typography>
                    </Box>
                  ) : (
                    <TableContainer component={Paper}>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell>Artisan Name</TableCell>
                            <TableCell>Products Count</TableCell>
                            <TableCell>Categories</TableCell>
                            <TableCell>Last Product Added</TableCell>
                            <TableCell>Status</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {Object.entries(
                            products.reduce((acc, product) => {
                              const artisanName = product.artisan;
                              if (!acc[artisanName]) {
                                acc[artisanName] = {
                                  name: artisanName,
                                  products: [],
                                  categories: new Set()
                                };
                              }
                              acc[artisanName].products.push(product);
                              acc[artisanName].categories.add(product.category);
                              return acc;
                            }, {})
                          ).map(([artisanName, data]) => (
                            <TableRow key={artisanName} hover>
                              <TableCell>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                  <Avatar sx={{ bgcolor: 'primary.main' }}>
                                    {data.name.charAt(0)}
                                  </Avatar>
                                  <Typography fontWeight="bold">{data.name}</Typography>
                                </Box>
                              </TableCell>
                              <TableCell>
                                <Typography variant="h6" color="primary.main">
                                  {data.products.length}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                  {Array.from(data.categories).map(category => (
                                    <Chip key={category} label={category} size="small" />
                                  ))}
                                </Box>
                              </TableCell>
                              <TableCell>
                                {data.products[0]?.approvedDate
                                  ? new Date(data.products[0].approvedDate).toLocaleDateString()
                                  : data.products[0]?.submittedDate
                                  ? new Date(data.products[0].submittedDate).toLocaleDateString()
                                  : 'N/A'
                                }
                              </TableCell>
                              <TableCell>
                                <Chip label="Active" color="success" size="small" />
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  )}
                </Box>
              </TabPanel>
            </CardContent>
          </Card>
        </Container>
      </Box>

      {/* Product Details Dialog */}
      <Dialog
        open={showProductDetails}
        onClose={() => setShowProductDetails(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h5" fontWeight="bold">
            Product Details
          </Typography>
        </DialogTitle>
        <DialogContent>
          {selectedProductForView && (
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardMedia
                    component="img"
                    height="400"
                    image={selectedProductForView.images?.[0] || '/api/placeholder/400/500'}
                    alt={selectedProductForView.name}
                    sx={{ objectFit: 'cover' }}
                  />
                </Card>
                {selectedProductForView.images && selectedProductForView.images.length > 1 && (
                  <Grid container spacing={1} sx={{ mt: 1 }}>
                    {selectedProductForView.images.slice(1).map((image, index) => (
                      <Grid item xs={4} key={index}>
                        <Card>
                          <CardMedia
                            component="img"
                            height="80"
                            image={image}
                            alt={`${selectedProductForView.name} ${index + 2}`}
                            sx={{ objectFit: 'cover' }}
                          />
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                )}
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="h4" gutterBottom>
                  {selectedProductForView.name}
                </Typography>
                <Typography variant="h6" color="primary.main" gutterBottom>
                  {selectedProductForView.price}
                </Typography>
                <Typography variant="body1" paragraph>
                  {selectedProductForView.description}
                </Typography>
               
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                    Category:
                  </Typography>
                  <Chip label={selectedProductForView.category} color="primary" />
                </Box>
               
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                    Artisan:
                  </Typography>
                  <Typography variant="body1">
                    {selectedProductForView.artisan}
                  </Typography>
                </Box>
               
                {selectedProductForView.features && selectedProductForView.features.length > 0 && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                      Features:
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {selectedProductForView.features.map((feature, index) => (
                        <Chip key={index} label={feature} size="small" variant="outlined" />
                      ))}
                    </Box>
                  </Box>
                )}
               
                {selectedProductForView.materials && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                      Materials:
                    </Typography>
                    <Typography variant="body1">
                      {selectedProductForView.materials}
                    </Typography>
                  </Box>
                )}
                {selectedProductForView.dimensions && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                      Dimensions:
                    </Typography>
                    <Typography variant="body1">
                      {selectedProductForView.dimensions}
                    </Typography>
                  </Box>
                )}
                {selectedProductForView.careInstructions && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                      Care Instructions:
                    </Typography>
                    <Typography variant="body1">
                      {selectedProductForView.careInstructions}
                    </Typography>
                  </Box>
                )}
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Chip
                    label={`Stock: ${selectedProductForView.stock || 'N/A'}`}
                    color={selectedProductForView.stock > 0 ? 'success' : 'error'}
                    size="small"
                  />
                  <Chip
                    label={`Delivery: ${selectedProductForView.deliveryTime || 'N/A'}`}
                    variant="outlined"
                    size="small"
                  />
                  <Chip
                    label={selectedProductForView.status || 'approved'}
                    color={selectedProductForView.status === 'approved' ? 'success' : 'warning'}
                    size="small"
                  />
                </Box>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowProductDetails(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Reject Product Dialog */}
      <Dialog
        open={showRejectDialog}
        onClose={() => setShowRejectDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h6">Reject Product</Typography>
        </DialogTitle>
        <DialogContent>
          {selectedProduct && (
            <>
              <Alert severity="warning" sx={{ mb: 2 }}>
                You are about to reject: <strong>{selectedProduct.name}</strong>
              </Alert>
              <Typography variant="body2" gutterBottom>
                Please provide a reason for rejection. This will be sent to the artisan.
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={4}
                placeholder="Enter rejection reason..."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                sx={{ mt: 2 }}
              />
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowRejectDialog(false)}>Cancel</Button>
          <Button
            variant="contained"
            color="error"
            onClick={() => selectedProduct && handleRejectProduct(selectedProduct.id)}
          >
            Reject Product
          </Button>
        </DialogActions>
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

export default AdminDashboard;