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
    clinicCountry: "Ελλάδα",
    clinicZip: "",

    workPhone: "",
    experienceYears: "",

    specialties: [],
    bio: "",

    isVisible: true,
    image: null,
  },
};

// ================================
// Reducer
// ================================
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
        account: {
          ...state.account,
          ...action.payload,
        },
      };

    case "SET_OWNER_DETAILS":
      return {
        ...state,
        owner: {
          ...state.owner,
          ...action.payload,
        },
      };

    case "SET_VET_DETAILS":
      return {
        ...state,
        vet: {
          ...state.vet,
          ...action.payload,
        },
      };

    case "RESET_REGISTER":
      return initialState;

    default:
      return state;
  }
}
