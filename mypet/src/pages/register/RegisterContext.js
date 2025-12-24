
import React, { createContext, useReducer, useContext } from "react";
import { registerReducer, initialState } from "./registerReducer";

const RegisterContext = createContext();

export function RegisterProvider({ children }) {
  const [state, dispatch] = useReducer(registerReducer, initialState);

  return (
    <RegisterContext.Provider value={{ state, dispatch }}>
      {children}
    </RegisterContext.Provider>
  );
}

export function useRegister() {
  const context = useContext(RegisterContext);

  if (!context) {
    throw new Error("useRegister must be used inside RegisterProvider");
  }

  return context;
}
