import { store } from '../../../../App';
import Utils from '../utils';

const joinRoom = (key) => async (dispatch) => {
  const { uuid } = store.getState().media;
  const room = await Utils.socket.request('joinRoom', { key, uuid });
  console.log(`socket.io: joined room ${room}`);
  dispatch({ type: 'meeting-room', value: room });
};

export default joinRoom;
