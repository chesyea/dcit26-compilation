import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HCTHomeScreen from './screens/HomeScreen';
import HCTProductScreen from './screens/ProductScreen';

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
          name="ProductScreen"
          component={HCTProductScreen}
          options={{ title: 'Product' }}
        />
      </HCTStack.Navigator>
    </NavigationContainer>
  );
}