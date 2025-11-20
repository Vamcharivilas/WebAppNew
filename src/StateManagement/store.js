import { configureStore } from "@reduxjs/toolkit";
import counterReducer, {
  pageLevelRestrictionSlice,
  handleTabValuesSlice,
  SettingsSlice,
  IdentifyLeakerSlice,
} from "./actions";
import formChangesReducer from "./formChanges-slice";


export default configureStore({
  reducer: {
    counter: counterReducer,
    pageLevelRestriction: pageLevelRestrictionSlice.reducer,
    hanldeValues: handleTabValuesSlice.reducer,
    settings:SettingsSlice.reducer,
    identifyLeakers:IdentifyLeakerSlice.reducer,
    formChanges: formChangesReducer,
  },
});
