import { StyleSheet, View, Button } from 'react-native';

export default function HCTProfileScreen({ navigation }) {
  return (
    <View style={hctProfile.hctCenter}>
      <Button title="GO BACK HOME" onPress={() => navigation.goBack()} />
    </View>
  );
}

const hctProfile = StyleSheet.create({
  hctCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
});