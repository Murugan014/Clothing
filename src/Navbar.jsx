import React from 'react';
import './Navbar.css';

const Navbar = () => {
  const categories = [
    { name: 'Women', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=150&q=80' },
    { name: 'Men', image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&q=80', active: true },
    { name: 'Kids', image: 'https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?w=150&q=80' },
    { name: 'Footwear', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=150&q=80' },
    { name: 'Sleepwear', image: 'https://images.unsplash.com/photo-1562572159-4ebcd318f4dd?w=150&q=80' },
    { name: 'GenZ Store', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=150&q=80' },
    { name: 'Accessories', image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=150&q=80' },
  ];

  return (
    <nav className="navbar-container">
      {/* 1. TOP UTILITY BAR */}
      <div className="top-bar">
        <div className="top-bar-left">
          <span className="top-link"><span className="icon">🚚</span> Free Shipping</span>
          <span className="top-link"><span className="icon">🏬</span> Return To Store</span>
          <span className="top-link"><span className="icon">🎁</span> Online Gift Card</span>
        </div>
        <div className="top-bar-right">
          <span className="top-link"><span className="icon">📍</span> Delivering To</span>
          <span className="divider">|</span>
          <span className="top-link">Download Our Apps</span>
          <span className="divider">|</span>
          <span className="top-link">Store Locator</span>
          <span className="divider">|</span>
          <span className="top-link">Help</span>
        </div>
      </div>

      {/* 2. MAIN MIDDLE BAR */}
      <div className="middle-bar">
        {/* Brand Logo */}
        <div className="logo-box">
          <span className="logo-text">max</span>
        </div>

        {/* Search Bar */}
        <div className="search-container">
          <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input type="text" placeholder="What are you looking for?" className="search-input" />
        </div>

        {/* User Utilities */}
        <div className="actions-container">
          <button className="auth-btn">SIGN UP / SIGN IN</button>
          
          <div className="action-item">
            <svg className="action-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span>Favourites</span>
          </div>

          <div className="action-item">
            <svg className="action-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span>Basket</span>
          </div>

          <div className="action-item">
            <svg className="action-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
            <span>More</span>
          </div>
        </div>
      </div>

      {/* 3. BOTTOM CATEGORIES BAR */}
      <div className="categories-bar">
        {categories.map((category, index) => (
          <div key={index} className="category-item">
            <img src={category.image} alt={category.name} className="category-image" />
            <span className={`category-name ${category.active ? 'active-text' : ''}`}>
              {category.name}
            </span>
          </div>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;