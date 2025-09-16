/**
 * Combine all reducers in this file and export the combined reducers.
 */

import { combineReducers } from 'redux';

import languageProviderReducer from 'providers/LanguageProvider/reducer';
import meetingProviderReducer from './providers/MeetingProvider/reducers';
import videoProviderReducer from './providers/VideoProvider/reducers';
import userProviderReducer from './providers/UserProvider/reducers';
import reviewsReducer from 'containers/Reviews/slice/reducer';
import staffShiftsReducer from 'containers/StaffShifts/slice/reducer';
import staffServicesReducer from 'containers/StaffServices/slice/reducer';
import locationsReducer from 'containers/Locations/slice/reducer';
import staffRegisterReducer from 'screens/public/LoginScreen/SignUp/redux/reducer';
import addNewSaleReducer from 'screens/staff/AddNewSale/redux/reducer';
import addCategoryReducer from 'containers/ServiceCategory/reducer';

// function lastAction(state = null, action: string) {
//   return action;
// }

/**
 * Merges the main reducer with the router state and dynamically injected reducers
 */
export default function createReducer(injectedReducers = {}) {
  const rootReducer = combineReducers({
    language: languageProviderReducer,
    meeting: meetingProviderReducer,
    media: videoProviderReducer,
    user: userProviderReducer,
    reviews: reviewsReducer,
    staffShifts: staffShiftsReducer,
    staffServices: staffServicesReducer,
    locations: locationsReducer,
    staffRegister: staffRegisterReducer,
    addNewSaler: addNewSaleReducer,
    addCategory: addCategoryReducer,
    ...injectedReducers,
    // lastAction,
  });
  return rootReducer;
}
