import randomWords from 'random-words';

const initialState = {
  key: randomWords(4).join('-'),
  errors: {
    key: null,
  },
  room: null,
  ended: false,
  messages: [],
};

const meetingProviderReducer = (
  state = initialState,
  action: {
    message: any;
    type: any;
    value: any;
    error: any;
  },
) => {
  switch (action.type) {
    case 'message':
      return {
        ...state,
        messages: [...state.messages, action.message],
      };

    case 'meeting-key':
      return {
        ...state,
        key: action.value,
        ended: false,
      };
    case 'meeting-key-random':
      return {
        ...state,
        key: randomWords(4).join('-'),
        ended: false,
        errors: { ...initialState.errors },
      };
    case 'meeting-errors-clear':
      return {
        ...state,
        errors: { ...initialState.errors },
      };
    case 'meeting-errors-key':
      return {
        ...state,
        errors: {
          ...state.errors,
          key: action.error,
        },
      };
    case 'meeting-room':
      return {
        ...state,
        room: action.value,
        ended: false,
      };
    case 'leave':
      return {
        ...state,
        ended: action.value,
      };
    default:
      return state;
  }
};

export default meetingProviderReducer;
