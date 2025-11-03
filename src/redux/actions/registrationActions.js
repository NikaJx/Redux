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

export const handleChangeInputs = (payload) => ({
  type: HANDLE_CHANGE_INPUTS,
  payload,
});
export const nextStep = () => ({ type: NEXT_STEP });
export const prevStep = () => ({ type: PREV_STEP });
export const setError = (payload) => ({ type: SET_ERROR, payload });
export const setAgree = (payload) => ({ type: SET_AGREE, payload });

export const fetchData = (formData) => {
  return async (dispatch) => {
    dispatch({ type: FETCH_DATA_REQUEST });

    try {
      const res = await fetch('', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('SErver error');

      const data = await res.json();

      dispatch({ type: FETCH_DATA_SUCCESS, payload: data });
    } catch (error) {
      dispatch({ type: FETCH_DATA_FAILURE, payload: error.message });
    }
  };
};
