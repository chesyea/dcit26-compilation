import { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  Button,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

export default function HCTHomeScreen({ navigation }) {
  const [hctUser, setHctUser] = useState(null);
  const [hctLoading, setHctLoading] = useState(true);
  const [hctError, setHctError] = useState('');

  const hctFetchUser = async () => {
    setHctLoading(true);
    setHctError('');
    try {
      const hctResponse = await fetch('https://randomuser.me/api/');
      const hctData = await hctResponse.json();
      setHctUser(hctData.results[0]);
    } catch (hctProblem) {
      setHctError('Failed to load user. Please try again.');
    }
    setHctLoading(false);
  };

  useEffect(() => {
    hctFetchUser();
  }, []);

  return (
    <View style={hctHome.hctScreen}>
      {hctLoading ? (
        <ActivityIndicator size="large" color="#2196F3" />
      ) : hctError !== '' ? (
        <Text style={hctHome.hctErrorText}>{hctError}</Text>
      ) : (
        <View style={hctHome.hctUserArea}>
          <TouchableOpacity
            onPress={() => navigation.navigate('ProfileScreen', { hctPerson: hctUser })}
          >
            <Image style={hctHome.hctPhoto} source={{ uri: hctUser.picture.large }} />
          </TouchableOpacity>
          <Text style={hctHome.hctName}>
            {hctUser.name.first} {hctUser.name.last}
          </Text>
          <Text style={hctHome.hctHint}>Tap the picture to view profile</Text>
        </View>
      )}

      <View style={hctHome.hctButtonArea}>
        <Button title="RANDOM USER" onPress={hctFetchUser} />
      </View>
    </View>
  );
}

const hctHome = StyleSheet.create({
  hctScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  hctUserArea: {
    alignItems: 'center',
  },
  hctPhoto: {
    width: 150,
    height: 150,
    borderRadius: 8,
  },
  hctName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 12,
  },
  hctHint: {
    fontSize: 12,
    color: '#888888',
    marginTop: 4,
  },
  hctErrorText: {
    color: '#E53935',
    fontSize: 14,
  },
  hctButtonArea: {
    marginTop: 16,
  },
});