import { StyleSheet, Text, View } from 'react-native';

export default function HCTGreetingScreen() {
  return (
    <View style={hctLayout.hctMainScreen}>
      <Text style={hctLayout.hctGreetingText}>Hello World!</Text>
    </View>
  );
}

const hctLayout = StyleSheet.create({
  hctMainScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#64B5F6',
  },
  hctGreetingText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});