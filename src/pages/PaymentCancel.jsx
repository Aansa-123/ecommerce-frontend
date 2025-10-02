import React from "react";
import { Button, Paper, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import { Link } from "react-router-dom";

export default function PaymentCancel() {
  const theme = useTheme();
  const is480 = useMediaQuery(theme.breakpoints.down(480));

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
        <Typography variant="h4">Payment Cancelled</Typography>
        <Typography variant="body1">Your payment was cancelled. You can try again from your cart.</Typography>
        <Stack direction="row" gap={2} mt={2}>
          <Button component={Link} to="/cart" variant="contained">
            Back to Cart
          </Button>
          <Button component={Link} to="/" variant="outlined">
            Continue Shopping
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
}