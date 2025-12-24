
export const initialState = {
  role: null, // "owner" | "vet"

  // ----------------
  // Account (shared)
  // ----------------
  account: {
    email: "",
    password: "",
  },

  // ----------------
  // Owner details
  // ----------------
  owner: {
    firstName: "",
    lastName: "",
    phone: "",
    afm: "",
    address: "",
    city: "",
    country: "",
    zip: "",
  },

  // ----------------
  // Vet details
  // ----------------
  vet: {
    firstName: "",
    lastName: "",
    personalPhone: "",
    afm: "",

    clinicAddress: "",
    clinicCity: "",
    clinicCountry: "",
    clinicZip: "",

    workPhone: "",
    experienceYears: "",

    licenseFile: null,
    signFile: null,
  },
};

// ================================
// Reducer
// ================================
export function registerReducer(state, action) {
  switch (action.type) {
    // ----------------
    // Role
    // ----------------
    case "SET_ROLE":
      return {
        ...state,
        role: action.payload,
      };

    // ----------------
    // Account (shared)
    // ----------------
    case "SET_ACCOUNT":
      return {
        ...state,
        account: {
          ...state.account,
          ...action.payload,
        },
      };

    // ----------------
    // Owner
    // ----------------
    case "SET_OWNER_DETAILS":
      return {
        ...state,
        owner: {
          ...state.owner,
          ...action.payload,
        },
      };

    // ----------------
    // Vet
    // ----------------
    case "SET_VET_DETAILS":
      return {
        ...state,
        vet: {
          ...state.vet,
          ...action.payload,
        },
      };

    // ----------------
    // Reset (on success / logout)
    // ----------------
    case "RESET_REGISTER":
      return initialState;

    // ----------------
    // Default
    // ----------------
    default:
      return state;
  }
}
