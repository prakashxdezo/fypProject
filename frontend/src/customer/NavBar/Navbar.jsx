import {
  Box,
  Button,
  IconButton,
  InputBase,
  useMediaQuery,
  useTheme,
  Badge,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import React, { useState } from "react";
import { mainCategory } from "../../data/Category/mainCategory";
import CategorySheet from "./CategorySheet";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import StorefrontIcon from "@mui/icons-material/Storefront";
import { Avatar } from "@mui/material";
import { useNavigate } from "react-router";
import { useAppSelector } from "../../Redux Toolkit/store";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const Navbar = () => {
  const { user } = useAppSelector((store) => store.user) ?? {};
  const { wishlist } = useAppSelector((store) => store.wishlist);
  const wishlistCount = wishlist?.products?.length || 0;
  const theme = useTheme();
  const isLarge = useMediaQuery(theme.breakpoints.up("lg"));
  const [showSheet, setShowSheet] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("action-figures");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  return (
    <Box
      className="sticky top-0 left-0 right-0 z-50"
      sx={{ boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }}
    >
      {/* Top bar - dark navy */}
      <div
        style={{ background: "#1a1a2e" }}
        className="px-5 lg:px-16 h-[64px] flex items-center justify-between gap-4"
      >
        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-2 cursor-pointer shrink-0"
        >
          {!isLarge && (
            <IconButton sx={{ color: "white" }}>
              <MenuIcon />
            </IconButton>
          )}
          <span className="nav-logo text-2xl text-white tracking-wider">
            TOY<span style={{ color: "#e85d04" }}>VERSE</span>
          </span>
        </div>

        {/* Search bar - eBay style full width */}
        <form
          onSubmit={handleSearch}
          className="flex-1 max-w-2xl hidden sm:flex items-center"
          style={{
            background: "white",
            borderRadius: "4px",
            overflow: "hidden",
            border: "2px solid #e85d04",
          }}
        >
          <InputBase
            placeholder="Search for toys, games, figures..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{ flex: 1, px: 2, fontSize: 14 }}
          />
          <button
            type="submit"
            style={{
              background: "#e85d04",
              border: "none",
              padding: "10px 18px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
            }}
          >
            <SearchIcon sx={{ color: "white", fontSize: 20 }} />
          </button>
        </form>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {user?.fullName ? (
            <Button
              onClick={() => navigate("/account")}
              sx={{ color: "white", textTransform: "none", gap: 1 }}
            >
              <Avatar
                src={user?.profilePicture || ""}
                sx={{ width: 28, height: 28, bgcolor: "#6366f1", fontSize: 13 }}
              >
                {!user?.profilePicture &&
                  user?.fullName?.charAt(0)?.toUpperCase()}
              </Avatar>
              <span className="hidden lg:block text-sm">{user?.fullName}</span>
            </Button>
          ) : (
            <Button
              onClick={() => navigate("/login")}
              sx={{
                color: "white",
                textTransform: "none",
                fontSize: 13,
                gap: 0.5,
              }}
              startIcon={<AccountCircleIcon fontSize="small" />}
            >
              <span className="hidden sm:block">Sign In</span>
            </Button>
          )}

          <IconButton
            sx={{ color: "white" }}
            onClick={() => navigate("/account/wishlist")}
          >
            <Badge badgeContent={wishlistCount || 0} color="error">
              <FavoriteIcon />
            </Badge>
          </IconButton>

          <IconButton onClick={() => navigate("/cart")} sx={{ color: "white" }}>
            <Badge badgeContent={0} color="error">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>

          <Button
            onClick={() => navigate("/become-seller")}
            variant="contained"
            startIcon={<StorefrontIcon fontSize="small" />}
            sx={{
              background: "#e85d04",
              color: "white",
              fontSize: 12,
              px: 2,
              py: 0.8,
              display: { xs: "none", md: "flex" },
              "&:hover": { background: "#c94e00" },
            }}
          >
            Sell
          </Button>
        </div>
      </div>

      {/* Category nav bar */}
      <div
        style={{ background: "#16213e" }}
        className="px-5 lg:px-16 h-[42px] flex items-center gap-0 overflow-x-auto"
      >
        {mainCategory.map((item) => (
          <div
            key={item.categoryid}
            onMouseLeave={() => setShowSheet(false)}
            onMouseEnter={() => {
              setShowSheet(true);
              setSelectedCategory(item.categoryid);
            }}
            className="flex items-center gap-1 cursor-pointer h-[42px] px-4 border-b-2 border-transparent hover:border-orange-500 transition-all whitespace-nowrap"
            style={{ color: "#cbd5e1" }}
            onMouseOver={(e) => (e.currentTarget.style.color = "#fff")}
            onMouseOut={(e) => (e.currentTarget.style.color = "#cbd5e1")}
          >
            <span className="text-sm font-semibold">{item.name}</span>
            <KeyboardArrowDownIcon sx={{ fontSize: 16 }} />
          </div>
        ))}
        <div
          className="flex items-center gap-1 cursor-pointer h-[42px] px-4 border-b-2 border-transparent hover:border-orange-500 transition-all whitespace-nowrap ml-auto"
          style={{ color: "#94a3b8" }}
          onClick={() => navigate("/products/all")}
        >
          <span className="text-sm">All Toys →</span>
        </div>
      </div>

      {/* Dropdown sheet */}
      {showSheet && (
        <div
          onMouseLeave={() => setShowSheet(false)}
          onMouseEnter={() => setShowSheet(true)}
          className="absolute left-0 right-0"
          style={{ top: "106px" }}
        >
          <CategorySheet
            selectedCategory={selectedCategory}
            setShowSheet={setShowSheet}
          />
        </div>
      )}
    </Box>
  );
};

export default Navbar;
