import { StyleSheet, Text, View } from 'react-native';

export default function HCTProductScreen({ route }) {
  const { hctSelected } = route.params;

  return (
    <View style={hctProduct.hctScreen}>
      <Text style={hctProduct.hctLabel}>Title:</Text>
      <Text style={hctProduct.hctInfo}>{hctSelected.title}</Text>

      <Text style={hctProduct.hctLabel}>Description:</Text>
      <Text style={hctProduct.hctInfo}>{hctSelected.description}</Text>

      <Text style={hctProduct.hctLabel}>Rating:</Text>
      <Text style={hctProduct.hctInfo}>{hctSelected.rating}</Text>

      <Text style={hctProduct.hctLabel}>Key:</Text>
      <Text style={hctProduct.hctInfo}>{hctSelected.key}</Text>
    </View>
  );
}

const hctProduct = StyleSheet.create({
  hctScreen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
  hctLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 10,
  },
  hctInfo: {
    fontSize: 14,
    color: '#333333',
  },
});