/**
 *
 */
const scope = 'src/containers/StaffList';

/*** */
export const WebService = {
  GET_LOCATIONS: 'get_locations',
  UPDATE_LOCATION: 'update_location',
};

/*** */
export const GET_LOCATIONS = `${scope}/GET_LOCATIONS`;
export const GET_LOCATIONS_SUCCESS = `${scope}/GET_LOCATIONS_SUCCESS`;
export const GET_LOCATIONS_ERROR = `${scope}/GET_LOCATIONS_ERROR`;

export const UPDATE_LOCATION = `${scope}/UPDATE_LOCATION`;
export const UPDATE_LOCATION_SUCCESS = `${scope}/UPDATE_LOCATION_SUCCESS`;
export const UPDATE_LOCATION_ERROR = `${scope}/UPDATE_LOCATION_ERROR`;
