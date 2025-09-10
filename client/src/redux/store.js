import { configureStore } from '@reduxjs/toolkit'
import allUsersReduces from '../features/users/UserSlice'
export default configureStore({
    reducer: {
        allUsers: allUsersReduces
    }
})