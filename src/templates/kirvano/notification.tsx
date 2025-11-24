"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Paper,
  Typography,
  IconButton,
  Box,
  styled,
  Slide,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

// Create a styled component for the pulsing dot
const PulsingDot = styled("div")({
  width: 8,
  height: 8,
  backgroundColor: "#4caf50",
  borderRadius: "50%",
  position: "relative",
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    borderRadius: "50%",
    backgroundColor: "#4caf50",
    opacity: 0.7,
    animation: "pulse 1.5s ease-out infinite",
  },
  "@keyframes pulse": {
    "0%": {
      transform: "scale(1)",
      opacity: 0.7,
    },
    "100%": {
      transform: "scale(4)",
      opacity: 0,
    },
  },
});

const NotificationKirvano: React.FC<{ product_name: string }> = ({
  product_name,
}) => {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);
  const [counter, setCounter] = useState(0);
  useEffect(() => {
    showNotification();

    const interval = setInterval(() => {
      showNotification();
      setCounter((state) => {
        if(state >= 3){
          clearInterval(interval)
        }else{
          state + 1
        }
        return state;
      })
    }, 60_000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const showNotification = useCallback(() => {
    setTimeout(() => {
      setShow(true);
      setOpen(true);
    }, 100);
    setTimeout(() => {
      setShow(false);
      // Remove component after exit animation completes
      setTimeout(() => {
        setOpen(false);
      }, 300);
    }, 5100);
  }, [show, open]);

  const handleClose = () => {
    setShow(false);
    setTimeout(() => {
      setOpen(false);
    }, 300);
  };

  if (!open) return null;

  const showNumber = (numb: number) => `${numb} pessoa${numb > 1 ? "s" : ""}`;
  return (
    <Box
      sx={{
        position: "fixed",
        top: 16,
        right: 16,
        zIndex: 1300,
      }}
    >
      <Slide direction="left" in={show} timeout={300}>
        <Paper
          elevation={3}
          sx={{
            maxWidth: 360,
            p: 2,
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            borderRadius: 2,
          }}
        >
          {/* Success indicator */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <PulsingDot />
          </Box>

          {/* Content */}
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography variant="subtitle2" sx={{ mb: 0.5, fontWeight: 500 }}>
              Sucesso de vendas
            </Typography>
            <Typography variant="body2" color="text.secondary">
              <Box component="span" sx={{ fontWeight: 500 }}>
                {showNumber(Math.floor(Math.random() * 3) + 1)}
              </Box>{" "}
              está comprando{" "}
              <Box component="span" sx={{ fontWeight: 500 }}>
                {product_name}
              </Box>{" "}
              neste momento.
            </Typography>
          </Box>

          {/* Close button */}
          <IconButton
            size="small"
            onClick={handleClose}
            sx={{ color: "text.secondary", p: 0.5 }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Paper>
      </Slide>
    </Box>
  );
};

export default NotificationKirvano;
