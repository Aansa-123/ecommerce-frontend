import { Container, Typography, Divider, Box, Paper, Stack } from "@mui/material";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import PaymentIcon from "@mui/icons-material/Payment";
import ReplayIcon from "@mui/icons-material/Replay";
import { Footer } from "../features/footer/Footer";

const FAQ = () => (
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
        Frequently Asked Questions
      </Typography>

      <Divider sx={{ mb: 4 }} />

      {/* Question 1 */}
      <Box mb={4}>
        <Stack direction="row" alignItems="center" spacing={1} mb={1}>
          <LocalShippingIcon sx={{ color: "primary.main" }} />
          <Typography variant="h5" fontWeight={500} color="primary">
            1. How long does delivery take?
          </Typography>
        </Stack>
        <Typography lineHeight={1.8} color="text.secondary">
          Typically 3–7 business days across Pakistan.
        </Typography>
      </Box>

      {/* Question 2 */}
      <Box mb={4}>
        <Stack direction="row" alignItems="center" spacing={1} mb={1}>
          <PaymentIcon sx={{ color: "secondary.main" }} />
          <Typography variant="h5" fontWeight={500} color="secondary">
            2. Which payment methods are accepted?
          </Typography>
        </Stack>
        <Typography lineHeight={1.8} color="text.secondary">
          JazzCash, EasyPaisa, debit/credit cards, and bank transfers.
        </Typography>
      </Box>

      {/* Question 3 */}
      <Box mb={4}>
        <Stack direction="row" alignItems="center" spacing={1} mb={1}>
          <ReplayIcon sx={{ color: "success.main" }} />
          <Typography variant="h5" fontWeight={500} color="success.main">
            3. Can I return a product?
          </Typography>
        </Stack>
        <Typography lineHeight={1.8} color="text.secondary">
          Yes, within 7 days of delivery if unused and in original packaging.
        </Typography>
      </Box>

      {/* Footer Note */}
      <Divider sx={{ mt: 4, mb: 2 }} />
      <Typography variant="body2" color="text.disabled" align="center">
        Still have questions? Contact our support team anytime.
      </Typography>
    </Paper>
  </Container>
  <Footer/>
  </>
);

export default FAQ;
