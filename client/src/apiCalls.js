import axios from "./utils/client.js";
import { LoginFailure, LoginStart, LoginSuccess } from "./context/AuthActions";

export const loginCall = async (userCredential, dispatch) => {
  dispatch(LoginStart);
  try {
    const res = await axios.post("/api/auth/login", userCredential);
    dispatch(LoginSuccess(res.data));
    return null; // success
  } catch (err) {
    dispatch(LoginFailure(err));
    return err; // return error
  }
};
