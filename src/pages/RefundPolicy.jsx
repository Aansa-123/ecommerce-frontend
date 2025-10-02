import { Container, Typography, Divider, Box, Paper, Stack } from "@mui/material";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import SyncAltIcon from "@mui/icons-material/SyncAlt";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { Footer } from "../features/footer/Footer";

const RefundPolicy = () => (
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
        Return & Refund Policy
      </Typography>

      <Typography color="text.secondary" gutterBottom>
        Last updated: {new Date().toLocaleDateString()}
      </Typography>

      <Divider sx={{ mb: 4 }} />

      {/* Section 1 */}
      <Box mb={4}>
        <Stack direction="row" alignItems="center" spacing={1} mb={1}>
          <AssignmentTurnedInIcon sx={{ color: "primary.main" }} />
          <Typography variant="h5" fontWeight={500} color="primary">
            1. Eligibility
          </Typography>
        </Stack>
        <Typography lineHeight={1.8} color="text.secondary">
          Items can be returned within 7 days if unused, in original packaging, and accompanied by proof of purchase.
        </Typography>
      </Box>

      {/* Section 2 */}
      <Box mb={4}>
        <Stack direction="row" alignItems="center" spacing={1} mb={1}>
          <SyncAltIcon sx={{ color: "secondary.main" }} />
          <Typography variant="h5" fontWeight={500} color="secondary">
            2. Process
          </Typography>
        </Stack>
        <Typography lineHeight={1.8} color="text.secondary">
          Contact support with your order number to initiate a return. Approved returns must be shipped back at your expense.
        </Typography>
      </Box>

      {/* Section 3 */}
      <Box mb={4}>
        <Stack direction="row" alignItems="center" spacing={1} mb={1}>
          <AccessTimeIcon sx={{ color: "success.main" }} />
          <Typography variant="h5" fontWeight={500} color="success.main">
            3. Refund Timeline
          </Typography>
        </Stack>
        <Typography lineHeight={1.8} color="text.secondary">
          Refunds are issued to the original payment method within 7–10 business days after receiving the returned item.
        </Typography>
      </Box>

      {/* Footer */}
      <Divider sx={{ mt: 4, mb: 2 }} />
      <Typography variant="body2" color="text.disabled" align="center">
        &copy; {new Date().getFullYear()} Mern Store. All rights reserved.
      </Typography>
    </Paper>
  </Container>
  <Footer/>
  </>
);

export default RefundPolicy;
