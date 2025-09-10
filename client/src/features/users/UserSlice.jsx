import { createSlice } from '@reduxjs/toolkit'

export const counterSlice = createSlice({
  name: 'allUsers',
  initialState: {
    value: []
  },
  reducers: {
    setUsers: (state,action) => {
      state.value = action.payload
    }
  }
})

// Action creators are generated for each case reducer function
export const { setUsers } = counterSlice.actions

export default counterSlice.reducer