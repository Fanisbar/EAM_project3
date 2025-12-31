import React from "react";
import { Link } from "react-router-dom";
import PetLogoBlack from "../media/mypet_logo_black.png"; 
import "../../src/theme.js";

import { AppBar, Toolbar, Box, paperClasses } from "@mui/material";
import theme from "../../src/theme.js";

export default function WhiteHeader() {
  return (
    <AppBar 
      position="fixed" 
      sx={{
        backgroundColor: theme.palette.background.paper,
        boxShadow: 'none',
        width: '100%',
        left: 0,
        top: 0,
        zIndex: 1100,
      }}
    >
      <Toolbar 
        sx={{
          justifyContent: 'space-between',
          height: '76px',
          padding: '0 22px !important',
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Link to="/" style={{ display: "flex", alignItems: "center" }}>
            <img 
              src={PetLogoBlack} 
              alt="MyPet Logo" 
              style={{
                height: '55px',
                width: 'auto',
                transition: '0.1s'
              }} 
            />
          </Link>
        </Box>
      </Toolbar>
    </AppBar>
  );
}