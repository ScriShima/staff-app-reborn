import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, FlatList } from 'react-native';
import {
  Container, ListItem, Left, Body, Right, Text, Icon,
} from 'native-base';

import { MobileAPI, NavigationService } from '@clinic/services';
import { Avatar, Header, Fab } from '@clinic/components';

import Styles from './Styles';
import SetupLocationDetail from '../Details';
import { Modalize } from 'react-native-modalize';
import { translate } from 'i18n';
import { FormattedMessage } from 'Components/FormattedMessage';
import messages from '../messages';

function SetupList({ navigation }) {
  const [locations, setLocations] = useState([]);
  const [isRefreshing, setisRefreshing] = useState(false);
  const [isFabVisible, setIsFabVisible] = useState(true);
  const [openLocation, setOpenLocation] = useState();
  const modalizeRef = useRef();

  useEffect(() => {
    async function getLocations() {
      try {
        // TODO add pagination
        const { data } = await MobileAPI.getInstance()
          .runAction('get_locations');

        setLocations(data);
      } catch (e) {
        // @TODO: Handle the error somehow, not only console log
        console.error(e);
      }
    }

    getLocations();
  }, [isRefreshing]);

  // const handleLocationPress = useCallback((location) => {
  //   setOpenLocation(location);
  //   setIsFabVisible(false);

  //   modalizeRef.current?.open();
  // }, deps);

  return (
    <Container>
      <Header title={translate(
        messages.Locations.scope,
        messages.Locations.options
      )} />

      <FlatList
        data={locations}
        renderItem={({ item: location, index }) => {
          const {
            title,
            bill_address_l1,
            bill_address_l2,
          } = location;

          return (
            <ListItem
              onPress={() => navigation.replace('SetupLocationsDetails', { location })}
            // onPress={() => handleLocationPress(location) }
            >
              <Body>
                <View>
                  <Text style={Styles.name}>{title}</Text>
                  <View>
                    <Text style={Styles.address}>{bill_address_l1}</Text>
                    <Text style={Styles.address}>{bill_address_l2}</Text>
                  </View>
                </View>
              </Body>
              <Right>
                <Icon name="chevron-right" type="MaterialCommunityIcons" />
              </Right>
            </ListItem>
          );
        }}
      />
      {isFabVisible && (
        <Fab onPress={() => NavigationService.navigate('SetupLocationsAdd', { onSubmit: () => setisRefreshing(true) })} />
      )}
      <Modalize
        ref={modalizeRef}
        adjustToContentHeight
        disableScrollIfPossible={false}
        onClosed={() => setIsFabVisible(true)}
      >
        <SetupLocationDetail location={openLocation} />
      </Modalize>
    </Container>
  );
}

export default SetupList;
