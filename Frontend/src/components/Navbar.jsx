import { useState, useRef, useEffect } from "react";
import {
  HomeIcon,
  SearchIcon,
  AddIcon,
  UserIcon,
  MessageIcon,
  PinterestLogo,
  SettingIcon,
} from "./icons.jsx";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth.jsx";
import { checkAuth } from "../services/api.service.js";

function Navbar() {
  const [activeNav, setActiveNav] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const menuRef = useRef();
  const { isAuth, setIsAuth } = useAuth();
  useEffect(() => {
    const handler = (e) => {
      if (!menuRef.current?.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    if (!isAuth) return
    const handlefetch = async () => {
      const res = await checkAuth();
      setIsAuth(res);
    };
    handlefetch();
  }, [isAuth, setIsAuth]);

  const handlerlogout = () => {
    setIsAuth(false);
  };
  return (
    <>
      <nav
        className="sticky top-0 z-50 flex items-center justify-between gap-3 px-4 py-2.5 md:px-6"
        style={{
          background: "rgba(250,248,248,0.97)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid #eee",
        }}
      >
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2">
            <PinterestLogo />
          </Link>

          <div className="hidden md:flex gap-1">
            {[
              { id: "home", label: "Home" },
              { id: "explore", label: "Explore" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className="px-4 py-2.5 rounded-full text-sm font-semibold"
                style={{
                  background: activeNav === item.id ? "#1a1a1a" : "transparent",
                  color: activeNav === item.id ? "white" : "#555",
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div
          className={`flex-1 ${
            isAuth ? "max-w-3xl" : "max-w-xl"
          } mx-2 relative w-full`}
        >
          {/* Search Input */}
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full transition"
            style={{
              background: searchFocused ? "white" : "#f0e8e5",
              boxShadow: searchFocused ? "0 0 0 2px #e60023" : "none",
            }}
          >
            <SearchIcon />

            <input
              type="text"
              placeholder="Search ideas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className="flex-1 bg-transparent outline-none text-sm"
            />
          </div>

          {/* Search Dropdown */}
          {searchQuery && (
            <div className="absolute top-14 left-0 w-full bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden z-50">
              {/* Search action */}
              <div className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer">
                <SearchIcon />
                <span className="text-sm font-medium">
                  Search for "{searchQuery}"
                </span>
              </div>
              <div className="border-t" />
              <ul className="max-h-72 overflow-y-auto">
                <li className="px-4 py-3 hover:bg-gray-50 cursor-pointer text-sm">
                  {searchQuery}
                </li>
              </ul>
            </div>
          )}
        </div>

        {isAuth ? (
          <div className="flex items-center gap-2 relative" ref={menuRef}>
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="w-10 h-10 rounded-full overflow-hidden"
            >
              <img
                src="https://i.pravatar.cc/40?img=25"
                className="w-full h-full object-cover"
              />
            </button>
            {userMenuOpen && (
              <div className="absolute right-0 top-12 w-56 bg-white border rounded-xl shadow-lg py-2">
                <Link
                  to="/profile"
                  className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-100"
                >
                  <UserIcon />
                  Profile
                </Link>
                <Link
                  to="/"
                  className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-100"
                >
                  <SettingIcon />
                  Settings
                </Link>
                <div className="border-t my-2"></div>
                <button
                  onAbort={handlerlogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}

            <Link to="/create-pin">
              <button className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold text-white bg-red-600">
                <AddIcon />
                Create
              </button>
            </Link>
          </div>
        ) : (
          <Link to="/auth">
            <button className="sm:hidden px-3 py-2 rounded-full text-white bg-red-600 text-sm">
              Login
            </button>

            <button className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold text-white bg-red-600">
              Login
            </button>
          </Link>
        )}
      </nav>

      {isAuth && (
        <nav
          className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around px-4 py-3"
          style={{
            background: "rgba(255,247,245,0.98)",
            backdropFilter: "blur(12px)",
            borderTop: "1px solid #eee",
          }}
        >
          {[
            { id: "home", icon: <HomeIcon />, path: "/" },
            { id: "search", icon: <SearchIcon />, path: "/" },
            {
              id: "add",
              icon: <AddIcon />,
              path: "/create-pin",
              special: true,
            },
            { id: "profile", icon: <UserIcon />, path: "/profile" },
            { id: "setting", icon: <SettingIcon />, path: "/" },
          ].map((item) => (
            <Link to={item.path} key={item.id}>
              <button
                onClick={() => setActiveNav(item.id)}
                className="flex items-center justify-center w-12 h-12 rounded-full transition"
                style={{
                  background: item.special
                    ? "#e60023"
                    : activeNav === item.id
                      ? "#1a1a1a"
                      : "transparent",
                  color: item.special
                    ? "white"
                    : activeNav === item.id
                      ? "white"
                      : "#777",
                  transform: item.special ? "scale(1.1)" : "scale(1)",
                }}
              >
                {item.icon}
              </button>
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}

export default Navbar;
