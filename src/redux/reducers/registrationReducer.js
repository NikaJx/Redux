import {
  FETCH_DATA_FAILURE,
  FETCH_DATA_REQUEST,
  FETCH_DATA_SUCCESS,
  HANDLE_CHANGE_INPUTS,
  NEXT_STEP,
  PREV_STEP,
  SET_AGREE,
  SET_ERROR,
} from '../constants/registrationConstants';

const initialState = {
  step: 1,
  formData: {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  },
  status: '',
  selectOption: '',
  dropDownData: [],
  dropDownDataStatus: '',
  error: {},
  agree: false,
};

export const registrationReducer = (state = initialState, action) => {
  switch (action.type) {
    case HANDLE_CHANGE_INPUTS: {
      const { name, value } = action.payload;
      return {
        ...state,
        formData: {
          ...state.formData,
          [name]: value,
        },
      };
    }
    case NEXT_STEP: {
      return {
        ...state,
        step: state.step + 1,
      };
    }
    case PREV_STEP: {
      return {
        ...state,
        step: state.step - 1,
      };
    }
    case SET_AGREE: {
      return {
        ...state,
        agree: action.paylaod,
      };
    }
    case SET_ERROR: {
      return {
        ...state,
        error: action.paylaod,
      };
    }
    case FETCH_DATA_REQUEST: {
      return {
        ...state,
        status: 'loading',
      };
    }
    case FETCH_DATA_SUCCESS: {
      return {
        ...state,
        status: 'idle',
        formData: action.paylaod,
      };
    }
    case FETCH_DATA_FAILURE: {
      return {
        ...state,
        status: 'error',
        error: action.paylaod,
      };
    }
    default:
      return state;
  }
};
