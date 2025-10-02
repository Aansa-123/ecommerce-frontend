import { Container, Typography, Divider, Box, Stack } from "@mui/material";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import InventoryIcon from "@mui/icons-material/Inventory";
import { Footer } from "../features/footer/Footer";

const ShippingPolicy = () => (
  <>
  <Container sx={{ py: 6, maxHeight: "80vh", overflowY: "auto" }}>
    <Stack spacing={3}>
      {/* Title */}
      <Stack spacing={1}>
        <Typography variant="h3" fontWeight={600}>
          Shipping Policy
        </Typography>
        <Typography color="text.secondary" fontSize="0.9rem">
          Last updated: {new Date().toLocaleDateString()}
        </Typography>
      </Stack>

      <Divider />

      {/* Section 1 */}
      <Box>
        <Stack direction="row" alignItems="center" spacing={1}>
          <LocalShippingIcon color="primary" />
          <Typography variant="h5" fontWeight={500}>
            1. Delivery Time
          </Typography>
        </Stack>
        <Typography color="text.secondary" mt={1}>
          Orders are delivered within 3–7 business days across Pakistan. Delivery
          times may vary during holidays or sales.
        </Typography>
      </Box>

      {/* Section 2 */}
      <Box>
        <Stack direction="row" alignItems="center" spacing={1}>
          <AttachMoneyIcon color="success" />
          <Typography variant="h5" fontWeight={500}>
            2. Shipping Charges
          </Typography>
        </Stack>
        <Typography color="text.secondary" mt={1}>
          Shipping fees are calculated at checkout. Free shipping may apply on
          promotional orders.
        </Typography>
      </Box>

      {/* Section 3 */}
      <Box>
        <Stack direction="row" alignItems="center" spacing={1}>
          <InventoryIcon color="secondary" />
          <Typography variant="h5" fontWeight={500}>
            3. Tracking
          </Typography>
        </Stack>
        <Typography color="text.secondary" mt={1}>
          Customers receive tracking details once the order is dispatched.
        </Typography>
      </Box>
    </Stack>
  </Container>
  <Footer/>
  </>
);

export default ShippingPolicy;
