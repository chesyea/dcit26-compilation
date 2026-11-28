import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';

const hctProducts = [
  {
    key: '1',
    title: 'Xbox',
    description: 'A gaming console made by Microsoft with access to Game Pass.',
    rating: '4.5/5',
  },
  {
    key: '2',
    title: 'PS5',
    description: 'A gaming console made by Sony with fast loading and exclusive games.',
    rating: '4.8/5',
  },
  {
    key: '3',
    title: 'Nintendo Switch',
    description: 'A hybrid console that can be played on a TV or as a handheld.',
    rating: '4.7/5',
  },
];

export default function HCTHomeScreen({ navigation }) {
  return (
    <View style={hctHome.hctScreen}>
      <FlatList
        data={hctProducts}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={hctHome.hctProductBox}
            onPress={() => navigation.navigate('ProductScreen', { hctSelected: item })}
          >
            <Text style={hctHome.hctProductName}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const hctHome = StyleSheet.create({
  hctScreen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
  hctProductBox: {
    borderWidth: 1,
    borderColor: '#9E9E9E',
    borderRadius: 6,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 10,
    backgroundColor: '#FAFAFA',
  },
  hctProductName: {
    fontSize: 16,
  },
});