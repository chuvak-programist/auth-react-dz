import { createSlice, createSelector, createEntityAdapter } from "@reduxjs/toolkit";
import { fetchContacts, addContact, deleteContact, updateContact, register, logIn, logOut, refreshUser } from "./operations";

const contactsAdapter = createEntityAdapter();

const contactsSlice = createSlice({
  name: "contacts",
  initialState: contactsAdapter.getInitialState({
    isLoading: false,
    error: null,
    filter: "",
    name: "",
    number: "",
    user: { name: null, email: null },
    token: null,
    isLoggedIn: false,
    isRefreshing: false,
  }),
  reducers: {
    setFilter: (state, action) => { state.filter = action.payload; },
    updateForm: (state, action) => {
      const { field, value } = action.payload;
      if (field in state) state[field] = value;
    },
    clearForm: (state) => {
      state.name = "";
      state.number = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isLoggedIn = true;
      })
      .addCase(logIn.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isLoggedIn = true;
      })
      .addCase(logOut.fulfilled, (state) => {
        state.user = { name: null, email: null };
        state.token = null;
        state.isLoggedIn = false;
        contactsAdapter.removeAll(state);
      })
      .addCase(refreshUser.pending, (state) => { state.isRefreshing = true; })
      .addCase(refreshUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isLoggedIn = true;
        state.isRefreshing = false;
      })
      .addCase(refreshUser.rejected, (state) => { state.isRefreshing = false; })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        contactsAdapter.setAll(state, action.payload);
      })
      .addCase(addContact.fulfilled, (state, action) => {
        contactsAdapter.addOne(state, action.payload);
        state.name = "";
        state.number = "";
      })
      .addCase(deleteContact.fulfilled, (state, action) => {
        contactsAdapter.removeOne(state, action.payload);
      })
      .addCase(updateContact.fulfilled, (state, action) => {
        contactsAdapter.upsertOne(state, action.payload);
      })
      .addMatcher((a) => a.type.endsWith("/pending"), (state) => { state.isLoading = true; })
      .addMatcher((a) => a.type.endsWith("/fulfilled"), (state) => { state.isLoading = false; state.error = null; })
      .addMatcher((a) => a.type.endsWith("/rejected"), (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { setFilter, updateForm, clearForm } = contactsSlice.actions;
export const contactsReducer = contactsSlice.reducer;
export const { selectAll: selectContacts } = contactsAdapter.getSelectors((state) => state.contacts);
export const selectFilter = (state) => state.contacts.filter;
export const selectFilteredContacts = createSelector(
  [selectContacts, selectFilter],
  (items, filter) => {
    const normalized = filter.trim().toLowerCase();
    return normalized ? items.filter(c => c.name.toLowerCase().includes(normalized)) : items;
  }
);