import { StyleSheet, Text, View, Image, ScrollView, Button, Modal } from 'react-native';

const hctLongText =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.\n\n' +
  'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida.\n\n' +
  'Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue, eros est euismod turpis, id tincidunt sapien risus a quam. Maecenas fermentum consequat mi. Donec fermentum. Pellentesque malesuada nulla a mi. Duis sapien sem, aliquet nec, commodo eget, consequat quis, neque.\n\n' +
  'Aliquam faucibus, elit ut dictum aliquet, felis nisl adipiscing sapien, sed malesuada diam lacus eget erat. Cras mollis scelerisque nunc. Nullam arcu. Aliquam consequat. Curabitur augue lorem, dapibus quis, laoreet et, pretium ac, nisi. Aenean magna nisl, mollis quis, molestie eu, feugiat in, orci. In hac habitasse platea dictumst.\n\n' +
  'Fusce convallis, mauris imperdiet gravida bibendum, nisl turpis suscipit mauris, sed placerat ipsum urna sed risus. In convallis tellus a mauris. Curabitur non elit ut libero tristique sodales. Mauris a lacus. Donec mattis semper leo. In hac habitasse platea dictumst. Vivamus facilisis diam at odio. Mauris dictum, nisi eget consequat elementum, lacus ligula molestie metus, non feugiat orci magna ac sem.';

export default function SampleModal({ hctIsVisible, hctOnClose }) {
  return (
    <Modal visible={hctIsVisible} animationType="slide" onRequestClose={hctOnClose}>
      <View style={hctModal.hctModalScreen}>
        <Image
          style={hctModal.hctPhoto}
          source={require('../assets/picq.jpg')}
          resizeMode="cover"
        />

        <ScrollView style={hctModal.hctScrollArea}>
          <Text style={hctModal.hctBodyText}>{hctLongText}</Text>
        </ScrollView>

        <View style={hctModal.hctCloseArea}>
          <Button title="CLOSE" color="#E53935" onPress={hctOnClose} />
        </View>
      </View>
    </Modal>
  );
}

const hctModal = StyleSheet.create({
  hctModalScreen: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  hctPhoto: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignSelf: 'center',
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  hctScrollArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
  },
  hctBodyText: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 22,
    textAlign: 'justify',
  },
  hctCloseArea: {
    marginTop: 16,
    alignItems: 'center',
  },
});