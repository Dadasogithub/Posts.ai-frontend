import { AppBar, Toolbar, IconButton, Box, Button, Typography } from "@mui/material";
import { Brightness4, Brightness7, Logout } from "@mui/icons-material";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const { mode, toggleTheme } = useTheme();
  const { logout, token } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <AppBar position="fixed" elevation={2} sx={{ backgroundColor: 'background.paper', color: 'text.primary', zIndex: 1100 }}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ fontWeight: 'bold', mr: 4 }}>
          primetrade.ai
        </Typography>
        <Box sx={{ flexGrow: 1 }} />
        <IconButton onClick={toggleTheme} color="inherit" sx={{ mr: 1 }}>
          {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
        </IconButton>
        {token && (
          <Button
            color="inherit"
            startIcon={<Logout />}
            onClick={handleLogout}
            sx={{ ml: 1 }}
          >
            Logout
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}