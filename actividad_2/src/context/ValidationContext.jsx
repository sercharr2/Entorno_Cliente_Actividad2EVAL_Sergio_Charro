import React, { createContext } from 'react';

export const ValidationContext = createContext();

export const ValidationProvider = ({ children }) => {
  const regex = {
    idPoliza: /^ID\d{5}$/,
    matricula: /^\d{4}[BCDFGHJKLMNPQRSTVWXYZ]{3}$/
  };

  return (
    <ValidationContext.Provider value={regex}>
      {children}
    </ValidationContext.Provider>
  );
};