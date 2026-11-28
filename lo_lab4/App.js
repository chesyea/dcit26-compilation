import { useState } from 'react';
import { StyleSheet, View, Button } from 'react-native';
import SampleModal from './components/SampleModal';

export default function HCTMainScreen() {
  const [hctShowModal, setHctShowModal] = useState(false);

  return (
    <View style={hctMain.hctCenterScreen}>
      <Button title="CLICK ME" onPress={() => setHctShowModal(true)} />

      <SampleModal
        hctIsVisible={hctShowModal}
        hctOnClose={() => setHctShowModal(false)}
      />
    </View>
  );
}

const hctMain = StyleSheet.create({
  hctCenterScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
});