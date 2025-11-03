import { createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import { registrationReducer } from './reducers/registrationReducer';

const rootReducer = combineReducers({
  auth: registrationReducer,
});

export const store = createStore(rootReducer, applyMiddleware(thunk));
