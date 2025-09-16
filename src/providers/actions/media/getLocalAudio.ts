import { mediaDevices } from 'react-native-webrtc';
import { store } from '../../../../App';

import Utils from '../utils';
import releaseLocalAudio from './releaseLocalAudio';

const getLocalAudio = () => async (dispatch) => {
  dispatch({ type: 'switching', value: true, kind: 'microphone' });
  dispatch({ type: 'local-audio', data: {} });
  const { device, transports, live } = store.getState().media;
  if (!device.canProduce('audio')) {
    return console.error('microphone not found');
  }

  try {
    const stream = await mediaDevices.getUserMedia({ audio: true });

    if (!live) {
      dispatch({ type: 'local-audio', data: { stream } });
      return dispatch({ type: 'switching', value: false });
    }

    const track = stream.getAudioTracks()[0];

    track.onended = () => {
      dispatch(releaseLocalAudio());
    };
    const params = { track, appData: { kind: 'audio' } };

    const producer = await transports.producer.produce(params);

    dispatch({ type: 'local-audio', data: { stream, producer } });
  } catch (err) {
    console.log('audio produce error', err);
    dispatch(releaseLocalAudio());
    console.error('microphone not available');
  }

  dispatch({ type: 'switching', value: false });
};

export default getLocalAudio;
