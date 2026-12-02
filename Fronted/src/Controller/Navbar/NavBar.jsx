import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";
import { Auth } from "./Auth";

const repairServices = [
  "Refrigerator Repair",
  "Washing Machine Repair",
  "AC Repair",
  "TV Repair",
  "Microwave Repair",
  "Water Purifier Repair",
  "Electrician",
  "Other Electronics",
];

export const NavBar = () => {
  const navigate = useNavigate();

  const [searchValue, setSearchValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredServices = repairServices.filter((item) =>
    item.toLowerCase().includes(searchValue.trim().toLowerCase()),
  );

  const handleSearch = (value = searchValue) => {
    const query = value.trim();

    if (!query) return;

    const matchedService = repairServices.find(
      (item) => item.toLowerCase() === query.toLowerCase(),
    );

    const serviceToNavigate = matchedService || query;

    const slug = encodeURIComponent(serviceToNavigate.replace(/\s+/g, "-"));

    navigate(`/search?q=${encodeURIComponent(query)}`);

    setSearchValue("");
    setShowSuggestions(false);
  };

  const handleSuggestionClick = (service) => {
    handleSearch(service);
  };

  return (
    <>
      <style>{`
        .fn-navbar {
          width: 100%;
          min-height: 76px;
          padding: 0 5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          background: #ffffff;
          border-bottom: 1px solid #f0e9f6;
          box-shadow: 0 4px 18px rgba(40, 20, 60, .04);
          position: sticky;
          top: 0;
          z-index: 1000;
          font-family: Inter, Arial, sans-serif;
        }

        .fn-logo {
          flex-shrink: 0;
          font-size: 27px;
          font-weight: 850;
          letter-spacing: -1px;
          text-decoration: none;
          color: #7c3aed;
        }

        .fn-logo span {
          color: #ec4899;
        }

        .fn-nav-right {
          display: flex;
          align-items: center;
          gap: 25px;
          flex-shrink: 0;
        }

        .fn-nav-links {
          display: flex;
          align-items: center;
          gap: 25px;
        }

        .fn-nav-links a {
          color: #51445f;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: .2s;
        }

        .fn-nav-links a:hover,
        .fn-nav-links a.active {
          color: #9333ea;
        }

        .fn-nav-links a.active {
          position: relative;
        }

        .fn-nav-links a.active::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -8px;
          width: 100%;
          height: 2px;
          background: #9333ea;
          border-radius: 5px;
        }

        /* SEARCH */

        .fn-search-wrapper {
          position: relative;
          flex: 1;
          max-width: 440px;
          min-width: 180px;
        }

        .fn-search-box {
          width: 100%;
          height: 43px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 5px 0 14px;
          background: #faf8fd;
          border: 1px solid #e9def7;
          border-radius: 12px;
          transition: .2s;
        }

        .fn-search-box:focus-within {
          background: #ffffff;
          border-color: #a78bfa;
          box-shadow: 0 0 0 3px rgba(139,92,246,.10);
        }

        .fn-search-icon {
          flex-shrink: 0;
          color: #8b5cf6;
        }

        .fn-search-input {
          width: 100%;
          min-width: 0;
          height: 100%;
          outline: none;
          border: none;
          background: transparent;
          color: #30213e;
          font-size: 13px;
          font-weight: 500;
        }

        .fn-search-input::placeholder {
          color: #a39aaf;
        }

        .fn-search-button {
          height: 33px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 0 13px;
          flex-shrink: 0;
          color: #ffffff;
          background: #7c3aed;
          border: none;
          border-radius: 9px;
          font-size: 12px;
          font-weight: 750;
          cursor: pointer;
          transition: .2s;
        }

        .fn-search-button:hover {
          background: #6d28d9;
        }

        .fn-search-suggestions {
          position: absolute;
          top: calc(100% + 9px);
          left: 0;
          right: 0;
          z-index: 1100;
          padding: 8px;
          background: #ffffff;
          border: 1px solid #eee5f7;
          border-radius: 13px;
          box-shadow: 0 12px 35px rgba(40,20,60,.13);
        }

        .fn-suggestion-heading {
          padding: 7px 10px;
          color: #a098ad;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .fn-suggestion-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px 10px;
          color: #51445f;
          background: transparent;
          border: none;
          border-radius: 9px;
          text-align: left;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: .2s;
        }

        .fn-suggestion-item:hover {
          color: #7c3aed;
          background: #f7f2ff;
        }

        .fn-suggestion-item svg {
          color: #8b5cf6;
          flex-shrink: 0;
        }

        .fn-no-suggestion {
          padding: 13px 10px;
          color: #93899f;
          font-size: 12px;
        }

        @media (max-width: 950px) {
          .fn-navbar {
            padding: 0 3%;
            gap: 15px;
          }

          .fn-nav-right {
            gap: 15px;
          }

          .fn-nav-links {
            gap: 15px;
          }

          .fn-search-wrapper {
            max-width: 340px;
          }
        }

        @media (max-width: 650px) {
          .fn-navbar {
            min-height: 112px;
            height: auto;
            padding: 10px 15px;
            flex-wrap: wrap;
            gap: 9px;
          }

          .fn-logo {
            font-size: 23px;
          }

          .fn-nav-links {
            display: none;
          }

          .fn-nav-right {
            gap: 8px;
          }

          .fn-search-wrapper {
            order: 3;
            flex-basis: 100%;
            max-width: none;
          }

          .fn-search-box {
            height: 40px;
          }

          .fn-search-button {
            height: 31px;
            padding: 0 11px;
          }
        }

        @media (max-width: 360px) {
          .fn-search-input {
            font-size: 12px;
          }

          .fn-search-button {
            font-size: 11px;
            padding: 0 9px;
          }
        }
      `}</style>

      <header className="fn-navbar">
        {/* LOGO */}
        <NavLink to="/" className="fn-logo">
          Fix<span>Near</span>.
        </NavLink>

        {/* SEARCH BAR */}
        <div className="fn-search-wrapper">
          <form
            className="fn-search-box"
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
          >
            <Search size={19} className="fn-search-icon" />

            <input
              type="text"
              className="fn-search-input"
              placeholder="Search repair services..."
              value={searchValue}
              onChange={(e) => {
                setSearchValue(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              autoComplete="off"
            />

            {searchValue && (
              <button
                type="button"
                onClick={() => {
                  setSearchValue("");
                  setShowSuggestions(false);
                }}
                className="text-slate-400 hover:text-purple-600"
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}

            <button type="submit" className="fn-search-button">
              <Search size={14} />
              Search
            </button>
          </form>

          {/* SUGGESTIONS */}
          {showSuggestions && searchValue.trim() && (
            <div className="fn-search-suggestions">
              <div className="fn-suggestion-heading">Suggested Services</div>

              {filteredServices.length > 0 ? (
                filteredServices.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className="fn-suggestion-item"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleSuggestionClick(item)}
                  >
                    <Search size={15} />
                    {item}
                  </button>
                ))
              ) : (
                <div className="fn-no-suggestion">
                  No matching service found. Press Enter to search this term.
                </div>
              )}
            </div>
          )}
        </div>

        {/* NAVIGATION + AUTH */}
        <div className="fn-nav-right">
          <nav className="fn-nav-links">
            <NavLink to="/" end>
              Home
            </NavLink>

            <NavLink to="/about">About</NavLink>

            <NavLink to="/contact">Contact</NavLink>
          </nav>

          <Auth />
        </div>
      </header>
    </>
  );
};
