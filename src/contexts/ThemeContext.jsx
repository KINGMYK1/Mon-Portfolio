/* eslint-disable no-unused-vars */
import React, { useState, createContext, useContext, useEffect, useMemo, useCallback } from 'react';
import PropTypes from 'prop-types';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Restaurer le thème depuis localStorage ou utiliser "dark" par défaut
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  const toggleTheme = useCallback(() => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme); // Sauvegarder dans localStorage
  }, [theme]);

  useEffect(() => {
    document.body.className = theme; // Appliquer la classe du thème au body
  }, [theme]);

  const contextValue = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

// Removed useTheme hook to comply with Fast Refresh requirements.