import React from 'react';

export const ClimaContext = React.createContext();

export const ClimaProvider = ({ children }) => {
  const [climaContext, setClimaContext] = React.useState(null);
  
  return (
    <ClimaContext.Provider value={{ climaContext, setClimaContext }}>
      {children}
    </ClimaContext.Provider>
  );
};