import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  pizzas: ["pepperoni", "margherita", "bbq chicken"],
  sauce: true
}

export const pizzaSlice = createSlice({
  name: 'pizza',
  initialState,
  reducers: {
    ToggleEvent: (state) => {
      state.sauce = !state.sauce
    },
    addEvent: (state, action) => {
      state.pizzas = [...state.pizzas, action.payload]
    }
  }
})

export const { ToggleEvent, addEvent } = pizzaSlice.actions
export default pizzaSlice.reducer
