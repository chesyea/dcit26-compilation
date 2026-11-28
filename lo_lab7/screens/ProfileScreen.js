import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';

export default function HCTProfileScreen({ route }) {
  const { hctPerson } = route.params;

  const hctFullName = `${hctPerson.name.title} ${hctPerson.name.first} ${hctPerson.name.last}`;
  const hctBirthday = new Date(hctPerson.dob.date).toLocaleDateString();
  const hctRegistered = new Date(hctPerson.registered.date).toLocaleDateString();
  const hctPlace = hctPerson.location;
  const hctAddress = `${hctPlace.street.number} ${hctPlace.street.name}, ${hctPlace.city}, ${hctPlace.state}, ${hctPlace.country}`;

  return (
    <ScrollView style={hctProfile.hctScreen} contentContainerStyle={hctProfile.hctContent}>
      <Image style={hctProfile.hctPhoto} source={{ uri: hctPerson.picture.large }} />
      <Text style={hctProfile.hctName}>{hctFullName}</Text>

      <View style={hctProfile.hctSection}>
        <Text style={hctProfile.hctSectionTitle}>About</Text>
        <Text style={hctProfile.hctDetail}>Age: {hctPerson.dob.age}</Text>
        <Text style={hctProfile.hctDetail}>Birthday: {hctBirthday}</Text>
        <Text style={hctProfile.hctDetail}>Gender: {hctPerson.gender}</Text>
        <Text style={hctProfile.hctDetail}>Address: {hctAddress}</Text>
      </View>

      <View style={hctProfile.hctSection}>
        <Text style={hctProfile.hctSectionTitle}>Contact</Text>
        <Text style={hctProfile.hctDetail}>Email: {hctPerson.email}</Text>
        <Text style={hctProfile.hctDetail}>Phone: {hctPerson.phone}</Text>
        <Text style={hctProfile.hctDetail}>Cell: {hctPerson.cell}</Text>
      </View>

      <View style={hctProfile.hctSection}>
        <Text style={hctProfile.hctSectionTitle}>Other</Text>
        <Text style={hctProfile.hctDetail}>Username: {hctPerson.login.username}</Text>
        <Text style={hctProfile.hctDetail}>Nationality: {hctPerson.nat}</Text>
        <Text style={hctProfile.hctDetail}>Date Registered: {hctRegistered}</Text>
      </View>
    </ScrollView>
  );
}

const hctProfile = StyleSheet.create({
  hctScreen: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  hctContent: {
    alignItems: 'center',
    padding: 16,
  },
  hctPhoto: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginTop: 10,
  },
  hctName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 8,
  },
  hctSection: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 14,
    marginTop: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  hctSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 6,
  },
  hctDetail: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 3,
  },
});