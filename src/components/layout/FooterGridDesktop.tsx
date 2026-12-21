"use client";

import { useState } from "react";
import { Box, Grid, Typography, TextField, IconButton } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import InputAdornment from "@mui/material/InputAdornment";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import PinterestIcon from "@mui/icons-material/Pinterest";
import TwitterIcon from "@mui/icons-material/Twitter";
import CopyrightIcon from "@mui/icons-material/Copyright";
import Link from "next/link";

function FooterGridDesktop() {
  // Replace with your Gmail address
  const YOUR_GMAIL = "yourname@gmail.com";

  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !agreed) return;

    const subject = encodeURIComponent("New VIP Newsletter Signup");
    const body = encodeURIComponent(`Please add ${email} to the VIP drop list.`);
    window.location.href = `mailto:${YOUR_GMAIL}?subject=${subject}&body=${body}`;

    setSubmitted(true);
    setEmail("");
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={8} md={6}>
        <Box
          sx={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "14px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: "600" }}>
              Join our club for exclusive drops &amp; early access
            </Typography>

            {submitted ? (
              <Typography
                sx={{
                  backgroundColor: "#2b2b2b",
                  border: "1px solid #ffffff",
                  padding: "14px 16px",
                  fontWeight: "600",
                }}
              >
                Thanks! Send the pre-filled email in your mail app to confirm your spot.
              </Typography>
            ) : (
              <form onSubmit={handleSubmit}>
                <TextField
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  sx={{
                    width: "100%",
                    input: { color: "#ffffff" },
                    "& fieldset": {
                      borderColor: "#ffffff",
                    },
                    "&:hover fieldset": {
                      borderColor: "#ffffff",
                    },
                  }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton type="submit" edge="end">
                          <ArrowForwardIcon sx={{ color: "#ffffff" }} />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </form>
            )}

            <FormControlLabel
              control={
                <Checkbox
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  sx={{ color: "#ffffff", "&.Mui-checked": { color: "#ffffff" } }}
                />
              }
              label="By submitting your email, you agree to receive drop alerts and emails from us."
              sx={{
                "& .MuiFormControlLabel-label": {
                  fontWeight: "600",
                  width: "100%",
                  fontSize: "15px",
                },
              }}
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "30px",
            }}
          >
            <Box sx={{ display: "flex", gap: "10px" }}>
              <InstagramIcon sx={{ fontSize: "30px" }} />
              <FacebookOutlinedIcon sx={{ fontSize: "30px" }} />
              <PinterestIcon sx={{ fontSize: "30px" }} />
              <TwitterIcon sx={{ fontSize: "30px" }} />
            </Box>

            <Box sx={{ display: "flex", gap: "10px" }}>
              <CopyrightIcon />
              <Typography>2026 All Rights Reserved.</Typography>
            </Box>
          </Box>
        </Box>
      </Grid>

      <Grid item xs={6} sm={4} md={2}>
        <Box
          sx={{
            height: "400px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            padding: "4px",
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: "600" }}>
            Explore
          </Typography>

          <Typography>Collection</Typography>
          <Typography>Sustainability</Typography>
          <Typography>Privacy Policy</Typography>
          <Typography>Support System</Typography>
          <Typography>Terms &amp; Condition</Typography>
          <Typography>Copyright Notice</Typography>
        </Box>
      </Grid>

      <Grid item xs={12} sm={4} md={2}>
        <Box
          sx={{
            height: "400px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            padding: "4px",
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: "600" }}>
            Help &amp; Support
          </Typography>

          <Link href="/faq">
            <Typography sx={{ color: "#ffffff" }}>FAQs</Typography>
          </Link>
          <Link href="/contact-us">
            <Typography sx={{ color: "#ffffff" }}>Contact Us</Typography>
          </Link>
        </Box>
      </Grid>

      <Grid item xs={12} sm={4} md={2}>
        <Box
          sx={{
            height: "400px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            padding: "4px",
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: "600" }}>
            VIP Club
          </Typography>

          <Typography>Lookbook</Typography>
          <Typography>Visit Us</Typography>
        </Box>
      </Grid>
    </Grid>
  );
}

export default FooterGridDesktop;
