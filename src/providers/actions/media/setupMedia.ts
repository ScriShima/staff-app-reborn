import { registerGlobals, mediaDevices } from 'react-native-webrtc';
import * as mediasoup from 'mediasoup-client';
import Utils from '../utils';
import { store } from '../../../../App';

export const canProduce = async (type) => {
  try {
    let devices = await mediaDevices.enumerateDevices();
    console.log('test2');

    devices = devices.filter(
      (device) =>
        device.kind &&
        device.kind.startsWith(type) &&
        device.kind.endsWith('input'),
    );
    console.log(
      `${type} devices: ${devices.map((device) => device.label).join(', ')}`,
    );
    return devices.length > 0;
  } catch (e) {
    console.error('can not enumerate devices');
    return false;
  }
};

const setupMedia = () => async (dispatch) => {
  registerGlobals();

  const device = new mediasoup.Device();
  const rtpCapabilities = await Utils.socket.request(
    'getRouterRtpCapabilities',
  );
  rtpCapabilities.headerExtensions = rtpCapabilities.headerExtensions.filter(
    (ext) => ext.uri !== 'urn:3gpp:video-orientation',
  );
  await device.load({ routerRtpCapabilities: rtpCapabilities });

  console.log('loading>>>ondevicechange');
  console.log('test', mediaDevices);

  mediaDevices.ondevicechange = async () => {
    dispatch({
      type: 'devices',
      video: await canProduce('video'),
      audio: await canProduce('audio'),
    });
  };

  console.log('loading>>>device-ready');

  dispatch({
    type: 'device-ready',
    device,
    video: await canProduce('video'),
    audio: await canProduce('audio'),
  });
  console.log('loading>>>');

  console.log('mediasoup device ready');

  const { uuid } = store.getState().media;

  const producerTransportParams = await Utils.socket.request(
    'createProducerTransport',
    { uuid },
  );

  console.log('producerTransportParams', producerTransportParams);

  const producerTransport = device.createSendTransport(producerTransportParams);

  console.log('producer transport created');

  producerTransport.on(
    'connect',
    async ({ dtlsParameters }, callback, error) => {
      console.log('connecting producer', dtlsParameters, uuid);
      try {
        await Utils.socket.request('connectProducerTransport', {
          dtlsParameters,
          uuid,
        });
        callback();
      } catch (e) {
        error();
      }
    },
  );

  producerTransport.on('connectionstatechange', (state) => {
    switch (state) {
      case 'connecting':
        console.log('producer transport connecting');
        break;
      case 'connected':
        console.log('producer transport connected');
        break;
      case 'failed':
        console.log('producer transport failed');
        producerTransport.close();
        break;
      default:
        console.log(`producer transport ${state}`);
        break;
    }
  });

  producerTransport.on(
    'produce',
    async ({ kind, rtpParameters, appData }, callback, error) => {
      const { name, email } = store.getState().user;
      const { key } = store.getState().meeting;
      try {
        const { id } = await Utils.socket.request('produce', {
          kind,
          rtpParameters,
          uuid,
          name,
          email,
          appData,
          key,
        });
        console.log(`producing ${kind}`);
        callback({ id });
      } catch (e) {
        error();
      }
    },
  );

  const consumerTransportParams = await Utils.socket.request(
    'createConsumerTransport',
    { uuid },
  );

  console.log('consumerTransportParams', consumerTransportParams);

  const consumerTransport = device.createRecvTransport(consumerTransportParams);

  console.log('consumer transport created');

  consumerTransport.on(
    'connect',
    async ({ dtlsParameters }, callback, error) => {
      console.log('connecting consumer');
      try {
        await Utils.socket.request('connectConsumerTransport', {
          dtlsParameters,
          uuid,
        });
        callback();
      } catch (e) {
        error();
      }
    },
  );

  consumerTransport.on('connectionstatechange', (state) => {
    switch (state) {
      case 'connecting':
        console.log('consumer transport connecting');
        break;
      case 'connected':
        console.log('consumer transport connected');
        break;
      case 'failed':
        console.log('consumer transport failed');
        consumerTransport.close();
        break;
      default:
        console.log(`consumer transport ${state}`);
        break;
    }
  });

  dispatch({
    type: 'transports',
    data: { producerTransport, consumerTransport },
  });
};

export default setupMedia;
