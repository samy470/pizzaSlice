import { createStore } from 'redux';

// ACTIONS
const ADD_USER = 'ADD_USER';
const REMOVE_USER = 'REMOVE_USER';

const addUser = (name, age) => ({ 
  type: ADD_USER, 
  payload: { name, age } 
});

const removeUser = (id) => ({ 
  type: REMOVE_USER, 
  payload: id 
});

// REDUCER
const users = (state = [], action) => {
  switch (action.type) {
    case ADD_USER:
      return [...state, { 
        id: Date.now(), 
        ...action.payload 
      }];
    case REMOVE_USER:
      return state.filter(user => user.id !== action.payload);
    default:
      return state;
  }
};

// STORE
const store = createStore(users);

// USAGE
store.dispatch(addUser('John', 25));
store.dispatch(addUser('Jane', 30));
console.log(store.getState()); // Array with 2 users