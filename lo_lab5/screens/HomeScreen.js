import { StyleSheet, View, Button } from 'react-native';

export default function HCTHomeScreen({ navigation }) {
  return (
    <View style={hctHome.hctCenter}>
      <Button title="PROFILE" onPress={() => navigation.navigate('ProfileScreen')} />
    </View>
  );
}

const hctHome = StyleSheet.create({
  hctCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
});