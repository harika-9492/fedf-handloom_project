import React from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  AppBar,
  Toolbar,
} from "@mui/material";

const Home = () => {
  return (
    <Box sx={{ flexGrow: 1, minHeight: "100vh" }}>
      {/* Header */}
      <AppBar position="static" sx={{ bgcolor: "white", color: "text.primary" }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, color: "primary.main", fontWeight: "bold" }}>
            Global Loom Collective
          </Typography>
          <Button color="inherit" component={Link} to="/login">
            Login
          </Button>
          <Button variant="contained" component={Link} to="/register" sx={{ ml: 2 }}>
            Sign Up
          </Button>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg, rgba(102,126,234,0.9), rgba(118,75,162,0.8))",
          color: "white",
          py: 15,
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
            Connecting Artisans with the World
          </Typography>
          <Typography variant="h5" gutterBottom sx={{ mb: 4, opacity: 0.9 }}>
            Discover authentic handloom products crafted by skilled artisans from around the globe.
          </Typography>
          <Button
            variant="contained"
            size="large"
            component={Link}
            to="/register"
            sx={{
              px: 4,
              py: 1.5,
              fontSize: "1.1rem",
              background: "linear-gradient(135deg, #FF6B6B, #FFD93D)",
            }}
          >
            Get Started
          </Button>
        </Container>
      </Box>

      {/* Features Section */}
      <Container sx={{ py: 8 }}>
        <Typography variant="h3" component="h2" textAlign="center" gutterBottom fontWeight="bold">
          Why Choose Global Loom Collective?
        </Typography>
        <Grid container spacing={4} sx={{ mt: 2 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: "100%", textAlign: "center" }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h4" gutterBottom>🌍</Typography>
                <Typography variant="h5" gutterBottom>Global Reach</Typography>
                <Typography>
                  Connect with buyers and artisans from around the world.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: "100%", textAlign: "center" }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h4" gutterBottom>🎨</Typography>
                <Typography variant="h5" gutterBottom>Authentic Crafts</Typography>
                <Typography>
                  Genuine handloom products with traditional craftsmanship.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: "100%", textAlign: "center" }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h4" gutterBottom>💼</Typography>
                <Typography variant="h5" gutterBottom>Multiple Roles</Typography>
                <Typography>
                  Platforms for buyers, artisans, marketers, and administrators.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Dashboard Links */}
      <Box sx={{ bgcolor: "grey.50", py: 8 }}>
        <Container>
          <Typography variant="h4" component="h2" textAlign="center" gutterBottom fontWeight="bold">
            Access Your Dashboard
          </Typography>
          <Grid container spacing={3} sx={{ mt: 2, justifyContent: "center" }}>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Button
                fullWidth
                variant="contained"
                component={Link}
                to="/buyer"
                sx={{ py: 2 }}
              >
                Buyer Dashboard
              </Button>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Button
                fullWidth
                variant="contained"
                component={Link}
                to="/artisan"
                sx={{ py: 2, background: "linear-gradient(135deg, #4CAF50, #45a049)" }}
              >
                Artisan Dashboard
              </Button>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Button
                fullWidth
                variant="contained"
                component={Link}
                to="/marketing"
                sx={{ py: 2, background: "linear-gradient(135deg, #FF6B6B, #FFD93D)" }}
              >
                Marketing Dashboard
              </Button>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Button
                fullWidth
                variant="contained"
                component={Link}
                to="/admin"
                sx={{ py: 2, bgcolor: "#2c3e50" }}
              >
                Admin Dashboard
              </Button>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;