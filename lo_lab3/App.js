import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList } from 'react-native';

export default function HCTItemList() {
  const [hctInputText, setHctInputText] = useState('');
  const [hctItems, setHctItems] = useState([]);

  const hctAddItem = () => {
    if (hctInputText.trim() === '') {
      return;
    }
    setHctItems((hctCurrentItems) => [
      ...hctCurrentItems,
      { id: Math.random().toString(), text: hctInputText.trim() },
    ]);
    setHctInputText('');
  };

  return (
    <View style={hctStyles.hctScreen}>
      <View style={hctStyles.hctInputRow}>
        <TextInput
          style={hctStyles.hctTextBox}
          placeholder="Enter Item"
          value={hctInputText}
          onChangeText={setHctInputText}
          onSubmitEditing={hctAddItem}
        />
        <Button title="ADD" onPress={hctAddItem} />
      </View>

      <FlatList
        data={hctItems}
        keyExtractor={(hctEntry) => hctEntry.id}
        renderItem={({ item }) => (
          <View style={hctStyles.hctListCard}>
            <Text style={hctStyles.hctListText}>{item.text}</Text>
          </View>
        )}
      />
    </View>
  );
}

const hctStyles = StyleSheet.create({
  hctScreen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  hctInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  hctTextBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#9E9E9E',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginRight: 8,
    fontSize: 16,
  },
  hctListCard: {
    backgroundColor: '#78909C',
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginVertical: 4,
    borderRadius: 8,
    borderLeftWidth: 6,
    borderLeftColor: '#37474F',
  },
  hctListText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
});