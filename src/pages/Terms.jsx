import { Container, Typography, Divider, Box, Paper, Stack } from "@mui/material";
import GavelIcon from "@mui/icons-material/Gavel";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import UpdateIcon from "@mui/icons-material/Update";
import { Footer } from "../features/footer/Footer";

const Terms = () => (
    <>
  <Container sx={{ py: 6 }}>
    <Paper
      elevation={3}
      sx={{
        p: { xs: 3, md: 6 },
        borderRadius: 3,
        bgcolor: "background.paper",
      }}
    >
      {/* Title */}
      <Typography variant="h3" fontWeight={600} gutterBottom>
        Terms & Conditions
      </Typography>

      <Typography color="text.secondary" gutterBottom>
        Last updated: {new Date().toLocaleDateString()}
      </Typography>

      <Divider sx={{ mb: 4 }} />

      {/* Section 1 */}
      <Box mb={4}>
        <Stack direction="row" alignItems="center" spacing={1} mb={1}>
          <GavelIcon color="primary" />
          <Typography variant="h5" fontWeight={500} color="primary">
            1. Acceptance
          </Typography>
        </Stack>
        <Typography lineHeight={1.8} color="text.secondary">
          By using this website, you agree to our terms, including purchasing
          rules, payment policies, and content usage.
        </Typography>
      </Box>

      {/* Section 2 */}
      <Box mb={4}>
        <Stack direction="row" alignItems="center" spacing={1} mb={1}>
          <ShoppingCartIcon sx={{ color: "secondary.main" }} />
          <Typography variant="h5" fontWeight={500} color="secondary">
            2. Orders
          </Typography>
        </Stack>
        <Typography lineHeight={1.8} color="text.secondary">
          All orders are subject to availability and acceptance. We reserve the
          right to cancel or reject orders at any time.
        </Typography>
      </Box>

      {/* Section 3 */}
      <Box mb={4}>
        <Stack direction="row" alignItems="center" spacing={1} mb={1}>
          <UpdateIcon sx={{ color: "success.main" }} />
          <Typography variant="h5" fontWeight={500} color="success.main">
            3. Updates
          </Typography>
        </Stack>
        <Typography lineHeight={1.8} color="text.secondary">
          We may revise these terms without notice. Continued use of the website
          means acceptance of changes.
        </Typography>
      </Box>

      {/* Footer Note */}
      <Divider sx={{ mt: 4, mb: 2 }} />
      <Typography variant="body2" color="text.disabled" align="center">
        &copy; {new Date().getFullYear()} Mern Store. All rights reserved.
      </Typography>
    </Paper>
  </Container>
  <Footer/>
  </>
);

export default Terms;
