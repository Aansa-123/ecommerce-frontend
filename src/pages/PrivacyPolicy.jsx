import { Container, Typography, Divider, Box, Paper, Stack } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import GavelIcon from "@mui/icons-material/Gavel";
import SecurityIcon from "@mui/icons-material/Security";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import { Footer } from "../features/footer/Footer";

const PrivacyPolicy = () => (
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
        Privacy Policy
      </Typography>

      <Typography color="text.secondary" gutterBottom>
        Last updated: {new Date().toLocaleDateString()}
      </Typography>

      <Divider sx={{ mb: 4 }} />

      {/* Section 1 */}
      <Box mb={4}>
        <Stack direction="row" alignItems="center" spacing={1} mb={1}>
          <InfoIcon sx={{ color: "primary.main" }} />
          <Typography variant="h5" fontWeight={500} color="primary">
            1. Introduction
          </Typography>
        </Stack>
        <Typography lineHeight={1.8} color="text.secondary">
          We value your privacy and are committed to protecting your personal information.
          This policy explains how we collect, use, and safeguard your data when you interact with our website.
        </Typography>
      </Box>

      {/* Section 2 */}
      <Box mb={4}>
        <Stack direction="row" alignItems="center" spacing={1} mb={1}>
          <AccountBoxIcon sx={{ color: "secondary.main" }} />
          <Typography variant="h5" fontWeight={500} color="secondary">
            2. Information We Collect
          </Typography>
        </Stack>
        <Typography lineHeight={1.8} color="text.secondary">
          - Personal details (name, email, phone number, address)<br />
          - Order and payment details<br />
          - Technical data such as IP address and browser type
        </Typography>
      </Box>

      {/* Section 3 */}
      <Box mb={4}>
        <Stack direction="row" alignItems="center" spacing={1} mb={1}>
          <GavelIcon sx={{ color: "warning.main" }} />
          <Typography variant="h5" fontWeight={500} color="warning.main">
            3. Use of Information
          </Typography>
        </Stack>
        <Typography lineHeight={1.8} color="text.secondary">
          Your data is used to process orders, provide customer support, improve services, and comply with legal requirements.
        </Typography>
      </Box>

      {/* Section 4 */}
      <Box mb={4}>
        <Stack direction="row" alignItems="center" spacing={1} mb={1}>
          <SecurityIcon sx={{ color: "success.main" }} />
          <Typography variant="h5" fontWeight={500} color="success.main">
            4. Data Protection
          </Typography>
        </Stack>
        <Typography lineHeight={1.8} color="text.secondary">
          We secure your data with industry-standard measures. We never sell your personal information.
        </Typography>
      </Box>

      {/* Section 5 */}
      <Box mb={4}>
        <Stack direction="row" alignItems="center" spacing={1} mb={1}>
          <ContactMailIcon sx={{ color: "error.main" }} />
          <Typography variant="h5" fontWeight={500} color="error.main">
            5. Contact Us
          </Typography>
        </Stack>
        <Typography lineHeight={1.8} color="text.secondary">
          📧 aansarana786@gmail.com <br />
          📞 +88015-88888-9999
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

export default PrivacyPolicy;
