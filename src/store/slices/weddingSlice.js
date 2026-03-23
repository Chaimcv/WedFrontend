import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentStep: 1,
  weddingData: {
    destination: null,
    dates: {
      arrival: null,
      wedding: null,
      departure: null,
    },
    guestCount: 0,
    religion: null,
    culture: null,
    functions: [], // Array of selected functions
    theme: null,
    vendors: [], // Selected vendors
    siteExploration: null,
  },
  estimatedCost: 0,
  loading: false,
  error: null,
};

const weddingSlice = createSlice({
  name: 'wedding',
  initialState,
  reducers: {
    setDestination: (state, action) => {
      state.weddingData.destination = action.payload;
    },
    setDates: (state, action) => {
      state.weddingData.dates = action.payload;
    },
    setGuestCount: (state, action) => {
      state.weddingData.guestCount = action.payload;
    },
    setReligionAndCulture: (state, action) => {
      state.weddingData.religion = action.payload.religion;
      state.weddingData.culture = action.payload.culture;
    },
    setFunctions: (state, action) => {
      state.weddingData.functions = action.payload;
    },
    setTheme: (state, action) => {
      state.weddingData.theme = action.payload;
    },
    addVendor: (state, action) => {
      state.weddingData.vendors.push(action.payload);
    },
    removeVendor: (state, action) => {
      state.weddingData.vendors = state.weddingData.vendors.filter(v => v.id !== action.payload);
    },
    updateEstimatedCost: (state, action) => {
      state.estimatedCost = action.payload;
    },
    nextStep: (state) => {
      state.currentStep += 1;
    },
    prevStep: (state) => {
      if (state.currentStep > 1) state.currentStep -= 1;
    },
    resetPlanning: (state) => {
      return initialState;
    },
  },
});

export const { 
  setDestination, 
  setDates, 
  setGuestCount, 
  setReligionAndCulture, 
  setFunctions, 
  setTheme, 
  addVendor, 
  removeVendor, 
  updateEstimatedCost,
  nextStep,
  prevStep,
  resetPlanning 
} = weddingSlice.actions;

export default weddingSlice.reducer;
