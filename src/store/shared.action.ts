import { ThunkActionType } from "@src/typings/redux";
import { setIsAuth, setLoadingInitial } from "./shared.slice";
import router from "@src/router/router";

export const handleInitialLoad = (): ThunkActionType => async (dispatch) => {
  try {
    dispatch(setLoadingInitial(true));

    dispatch(setIsAuth(true));
    await router.navigate("/");
  } catch (error) {
    console.log("ERROR: ", error);
  } finally {
    dispatch(setLoadingInitial(false));
  }
};
