import { createSelector } from 'reselect';
import { initialState } from './reducer';

/**
 * Direct selector to the addCategory state domain
 */

const selectAddCategoryDomain = (state) => state.addCategory || initialState;

/**
 * Other specific selectors
 */

const makeSelectServiceSectionsList = createSelector(
  selectAddCategoryDomain,
  (substate) =>
    substate?.serviceSectionsList?.map((serviceSection) => ({
      ...serviceSection,
      value: serviceSection?.id,
      label: serviceSection?.title,
    }))
);
const makeSelectLoading = createSelector(
  selectAddCategoryDomain,
  (substate) => substate.loading
);
const makeSelectError = createSelector(
  selectAddCategoryDomain,
  (substate) => substate.error
);

/**
 * Default selector used by AddCategory
 */

const makeSelectAddCategory = () =>
  createSelector(selectAddCategoryDomain, (substate) => substate);

export default makeSelectAddCategory;
export {
  selectAddCategoryDomain,
  makeSelectServiceSectionsList,
  makeSelectLoading,
  makeSelectError,
};
