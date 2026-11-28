import { StyleSheet, View, Button } from 'react-native';

export default function HCTAboutScreen({ navigation }) {
  return (
    <View style={hctAbout.hctCenter}>
      <Button title="GO BACK" onPress={() => navigation.navigate('Home')} />
    </View>
  );
}

const hctAbout = StyleSheet.create({
  hctCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
});