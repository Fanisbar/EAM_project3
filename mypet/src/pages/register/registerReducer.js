export const initialState = {
  role: "",

  // account
  email: "",
  password: "",
  confirmPassword: "",

  // personal info
  firstName: "",
  lastName: "",
  phone: "",
  afm: "",
  address: "",
  city: "",
  country: "",
  zip: "",
};

export function registerReducer(state, action) {
  switch (action.type) {
    case "SET_ROLE":
      return {
        ...state,
        role: action.payload,
      };

    case "SET_ACCOUNT":
      return {
        ...state,
        ...action.payload,
      };

    case "SET_DETAILS":
      return {
        ...state,
        ...action.payload,
      };

    case "RESET_REGISTER":
      return initialState;

    default:
      return state;
  }
}
