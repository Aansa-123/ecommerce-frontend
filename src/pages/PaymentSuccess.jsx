import React, { useEffect } from "react";
import { Box, Button, Paper, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { resetCartByUserIdAsync } from "../features/cart/CartSlice";
import { selectLoggedInUser } from "../features/auth/AuthSlice";

// PayFast return_url page: clear cart and show success.
export default function PaymentSuccess() {
  const theme = useTheme();
  const is480 = useMediaQuery(theme.breakpoints.down(480));
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const loggedInUser = useSelector(selectLoggedInUser);

  // Optional: read PayFast params if needed for debugging/display
  const params = new URLSearchParams(location.search);
  const pf_payment_id = params.get("pf_payment_id");

  useEffect(() => {
    if (loggedInUser?._id) {
      // Clear cart after successful card payment
      dispatch(resetCartByUserIdAsync(loggedInUser._id));
    }
    // Server notify_url will set order status to Pending.
  }, [dispatch, loggedInUser?._id]);

  return (
    <Stack width={"100vw"} height={"100vh"} justifyContent={"center"} alignItems={"center"}>
      <Stack
        component={Paper}
        boxShadow={is480 ? "none" : ""}
        rowGap={3}
        elevation={1}
        p={is480 ? 2 : 4}
        justifyContent={"center"}
        alignItems={"center"}
      >
        <Typography variant="h4">Payment Successful</Typography>
        {pf_payment_id && (
          <Typography variant="body2" color="text.secondary">
            Reference: {pf_payment_id}
          </Typography>
        )}
        <Typography variant="body1">Thank you! Your payment has been received.</Typography>
        <Box display="flex" gap={2} mt={2}>
          <Button component={Link} to="/orders" variant="contained">
            Go to My Orders
          </Button>
          <Button onClick={() => navigate("/")} variant="outlined">
            Continue Shopping
          </Button>
        </Box>
      </Stack>
    </Stack>
  );
}