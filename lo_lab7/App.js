import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HCTHomeScreen from './screens/HomeScreen';
import HCTProfileScreen from './screens/ProfileScreen';

const HCTStack = createStackNavigator();

export default function HCTApp() {
  return (
    <NavigationContainer>
      <HCTStack.Navigator>
        <HCTStack.Screen
          name="HomeScreen"
          component={HCTHomeScreen}
          options={{ title: 'Home' }}
        />
        <HCTStack.Screen
          name="ProfileScreen"
          component={HCTProfileScreen}
          options={{ title: 'Profile' }}
        />
      </HCTStack.Navigator>
    </NavigationContainer>
  );
}