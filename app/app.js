import './i18n';
import React from 'react';
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import createReducer from './redux/reducers';
import rootSaga from './redux/rootSaga';
import { Landing, NotFound } from './containers/pageListAsync';
import RegistrationPage from './containers/Auth/RegistrationPage';
import LoginPage from './containers/Auth/LoginPage';
import DashboardLayout from './containers/Dashboard/DashboardLayout';
import AllCars from '@/containers/Dashboard/Cars/AllCars';
// import AddCars from '@/containers/Dashboard/Cars/AddCar';
import CarPage from './containers/Dashboard/Cars/CarPage';
import CarFormPage from './containers/Dashboard/Cars/CarFormPage';

const sagaMiddleware = createSagaMiddleware();
const reducer = createReducer();
const store = configureStore({
  reducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(sagaMiddleware),
  devTools:
    window.__REDUX_DEVTOOLS_EXTENSION__ &&
    window.__REDUX_DEVTOOLS_EXTENSION__(),
});

sagaMiddleware.run(rootSaga);

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Dashboard layout with nested routes */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route path="carsPage" element={<CarPage />} />
            <Route path="all-car" element={<AllCars />} />
            <Route path="carsPage/add" element={<CarFormPage />} />
            {/* <Route path="carsPage/add/" element={<AddCars />} /> */}
          </Route>

          <Route path="/*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover={false}
        theme="colored"
      />
    </Provider>
  );
}

export default App;
