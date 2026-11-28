import 'react-native-gesture-handler';
import { StyleSheet, Text } from 'react-native';
import { NavigationContainer, DrawerActions } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';

import HCTHomeScreen from './screens/HomeScreen';
import HCTProfileScreen from './screens/ProfileScreen';
import HCTAboutScreen from './screens/AboutScreen';

const HCTHomeStack = createStackNavigator();
const HCTAboutStack = createStackNavigator();
const HCTDrawer = createDrawerNavigator();

function HCTMenuButton({ hctNavigation }) {
  return (
    <Text
      style={hctApp.hctMenuIcon}
      onPress={() => hctNavigation.dispatch(DrawerActions.openDrawer())}
    >
      ☰
    </Text>
  );
}

function HCTHomeStackScreens() {
  return (
    <HCTHomeStack.Navigator>
      <HCTHomeStack.Screen
        name="HomeScreen"
        component={HCTHomeScreen}
        options={({ navigation }) => ({
          title: 'Home',
          headerLeft: () => <HCTMenuButton hctNavigation={navigation} />,
        })}
      />
      <HCTHomeStack.Screen
        name="ProfileScreen"
        component={HCTProfileScreen}
        options={{ title: 'Profile' }}
      />
    </HCTHomeStack.Navigator>
  );
}

function HCTAboutStackScreens() {
  return (
    <HCTAboutStack.Navigator>
      <HCTAboutStack.Screen
        name="AboutScreen"
        component={HCTAboutScreen}
        options={({ navigation }) => ({
          title: 'About',
          headerLeft: () => <HCTMenuButton hctNavigation={navigation} />,
        })}
      />
    </HCTAboutStack.Navigator>
  );
}

export default function HCTApp() {
  return (
    <NavigationContainer>
      <HCTDrawer.Navigator screenOptions={{ headerShown: false }}>
        <HCTDrawer.Screen name="Home" component={HCTHomeStackScreens} />
        <HCTDrawer.Screen name="About" component={HCTAboutStackScreens} />
      </HCTDrawer.Navigator>
    </NavigationContainer>
  );
}

const hctApp = StyleSheet.create({
  hctMenuIcon: {
    fontSize: 24,
    marginLeft: 16,
  },
});