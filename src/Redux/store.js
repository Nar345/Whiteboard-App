
// import { createStore } from 'redux';
// import dashboardReducer from './Reducer/dashboardReducer';

// // Create and configure the Redux store
// const dashboardStore = createStore(dashboardReducer);

// export default dashboardStore;


import { createSlice } from "@reduxjs/toolkit";

import { configureStore } from "@reduxjs/toolkit";

// import boardSlice from "./Actions/boardSlice";
import boardSlice from "./Action/Action";
const dashboardStore =configureStore({
      reducer:{
        boards:boardSlice, //key =slice name, value = reducer
      }
});

export default dashboardStore;