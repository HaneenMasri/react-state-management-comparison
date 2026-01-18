import { createSlice, PayloadAction } from "@reduxjs/toolkit";
// import { createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// export const fetchUsers = createAsyncThunk("user/fetchUsers", async () => {
//   const response = await axios.get("https://jsonplaceholder.typicode.com/users");
//   return response.data;
// });

const userSlice = createSlice({
  name: "user",
  initialState: { 
  name: "Guest User", 
  users: [], 
  loading: false 
},
  reducers: {
    updateName: (state, action: PayloadAction<string>) => {
      state.name = action.payload;
    },
  },

  // extraReducers: (builder) => {
  //   builder
  //     .addCase(fetchUsers.pending, (state) => {
  //       state.loading = true;
  //     })
  //     .addCase(fetchUsers.fulfilled, (state, action) => {
  //       state.loading = false;
  //       state.users = action.payload; 
  //     })
  //     .addCase(fetchUsers.rejected, (state) => {
  //       state.loading = false;
  //     });
  // },
});

export const { updateName } = userSlice.actions;
export default userSlice.reducer;