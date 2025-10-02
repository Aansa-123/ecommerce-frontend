import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  createContactMessageAsync,
  selectContactStatus,
} from "../ContactSlice";
import {
  Container,
  Typography,
  TextField,
  Button,
  Stack,
  Divider,
} from "@mui/material";
import { toast } from "react-toastify";

const ContactForm = () => {
  const dispatch = useDispatch();
  const status = useSelector(selectContactStatus);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createContactMessageAsync(formData))
      .unwrap()
      .then(() => {
        toast.success("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch(() => {
        toast.error("Failed to send message.");
      });
  };

  return (
    <Container sx={{ py: 4, maxHeight: "80vh", overflowY: "auto" }}>
      <Typography variant="h3" gutterBottom>
        Contact Us
      </Typography>
      <Divider sx={{ mb: 3 }} />

      <form onSubmit={handleSubmit}>
        <Stack spacing={2} sx={{ mt: 3, maxWidth: 400 }}>
          <TextField
            label="Your Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            fullWidth
            required
          />
          <TextField
            label="Your Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            fullWidth
            required
          />
          <TextField
            label="Message"
            name="message"
            multiline
            rows={4}
            value={formData.message}
            onChange={handleChange}
            fullWidth
            required
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={status === "pending"}
          >
            {status === "pending" ? "Sending..." : "Send Message"}
          </Button>
        </Stack>
      </form>
    </Container>
  );
};

export default ContactForm;
