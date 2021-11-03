import React, { useState, useEffect } from 'react';
import Login from '../Views/Login';
import Signup from '../Views/Signup';
import Signup2 from '../Views/Signup2';
import Signup3 from '../Views/Signup3';
import Signup4 from '../Views/Signup4';
import Home from '../screens/Home';
import Profile from '../screens/Profile';
import Notification from '../screens/Notification';
import ScanPay from '../screens/ScanPay';
import AddCash from '../screens/AddCash';
import AddCash2 from '../screens/AddCash2';
import AddCash3 from '../screens/AddCash3';
import AddCash4 from '../screens/AddCash4';
import AddCash5 from '../screens/AddCash5';
import AddCashCredit from '../screens/AddCashCredit';
import AddCashCredit2 from '../screens/AddCashCredit2';
import AddCashBank from '../screens/AddCashBank';
import AddBill from '../screens/AddBill';
import AlertModal from '../screens/AlertModal';
import TransferFund from '../screens/TransferFund';
import ChooseRecipient from '../screens/ChooseRecipient';
import Statistic from '../screens/Statistic';
import Check from '../Views/Check';
import Check2 from '../Views/Check2';
import CreatePin from '../Views/CreatePin';
import ForgotPassword from '../Views/ForgotPassword';
import ForgotPassword2 from '../Views/ForgotPassword2';
import ForgotPassword3 from '../Views/ForgotPassword3';
import ForgotPassword4 from '../Views/ForgotPassword4';
import EmailSent from '../Views/EmailSent';
import NewPassword from '../Views/NewPassword';
import SplashScreen from '../Views/SplashScreen';
import OnStart from '../Views/OnStart/OnStart';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import 'moment/locale/fr';
// import useUsers from '../src/state/user/hooks/useUsers';

import {
  View,
  TouchableOpacity,
  Text,
  Dimensions,
  StyleSheet
} from 'react-native';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();


function HomeStack() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen
        options={{ headerShown: false }}
        name="Home"
        component={Home}
      />
    </Stack.Navigator>
  );
}


function MyTab({ navigation, route }) {
  return (
    <Tab.Navigator
      tabBarOptions={{
        keyboardHidesTabBar: true, //<====
      }}
      tabBar={(props) => <MyTabBar {...props} />}>
      <Tab.Screen
        options={{ headerShown: false }}
        name="HomeStack"
        component={HomeStack}
      />
      <Tab.Screen
        options={{ headerShown: false }}
        name="ScanPay"
        component={ScanPay}
      />
      <Tab.Screen
        options={{ headerShown: false }}
        name="Statistic"
        component={Statistic}
      />
      <Tab.Screen
        options={{ headerShown: false }}
        name="Profile"
        component={Profile}
      />
    </Tab.Navigator>
  );
}

function MyTabBar({ state, descriptors, navigation }) {
  return (
        <View 
        style={{ position: 'absolute', height: 55, width: Dimensions.get('window').width, 
        shadowOffset: {
          width: 0,
          height: 0,
        },
        shadowOpacity: 0.2,
        elevation: 5, bottom: 0, backgroundColor: '#010629' }}>
          <View style={StyleSheet.absoluteFill}>
            <View style={{ flexDirection: 'row', flex: 1, alignItems: 'center', justifyContent: 'center' }}>
              {state.routes.map((route, index) => {
                const { options } = descriptors[route.key];
                const label =
                  options.tabBarLabel !== undefined
                    ? options.tabBarLabel
                    : options.title !== undefined
                    ? options.title
                    : route.name;
      
                const isFocused = state.index === index;
      
                const onPress = () => {
                  const event = navigation.emit({
                    type: 'tabPress',
                    target: route.key,
                  });
      
                  if (!isFocused && !event.defaultPrevented) {
                    navigation.navigate(route.name);
                  }
                };
      
                const onLongPress = () => {
                  navigation.emit({
                    type: 'tabLongPress',
                    target: route.key,
                  });
                };
                let iconName;
                let size = 20;
                let color = isFocused ? '#B09DFB' : '#A1A3B0';
                if (label === 'HomeStack') {
                  iconName = isFocused ? 'ios-wallet-sharp' : 'ios-wallet-outline';
                } else if (label === 'ScanPay') {
                  iconName = isFocused ? 'scan-sharp' : 'scan-sharp';
                } else if (label === 'Statistic') {
                  iconName = isFocused ? 'stats-chart' : 'stats-chart';
                } else if (label === 'Profile') {
                  iconName = isFocused ? 'ios-person-sharp' : 'ios-person-outline';
                }

                return (
                  <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityStates={isFocused ? ['selected'] : []}
                  accessibilityLabel={options.tabBarAccessibilityLabel}
                  testID={options.tabBarTestID}
                  onPress={onPress}
                  onLongPress={onLongPress}
                  style={{
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Ionicons name={iconName} size={size} color={color} />
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>
  );
}

const AppStart = () => {
  // const [temp, setTemp] = useState(0);
  // const [user, isLoading, setUsers] = useUsers();

  // useEffect(() => {
  //   if (!user.details || user.details.length === 0) {
  //     setUsers();
  //   }
  // }, [temp]);

  // useEffect(() => {
  //   setInterval(() => {
  //     setTemp((prevTemp) => prevTemp + 1);
  //   }, 3000);
  // }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="AddBill">
        {/* SplashScreen which will come once for 5 Seconds */}
        <Stack.Screen
          name="SplashScreen"
          component={SplashScreen}
          options={{ headerShown: false }}
        />
        {/* Auth Navigator: Include Login and Signup */}
        <Stack.Screen
          name="OnStart"
          component={OnStart}
          options={{ headerShown: false }}
        />
        {/* Navigation Drawer as a landing page */}
        <Stack.Screen
          name="DrawerNavigationRoutes"
          component={MyTab}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AddCash"
          component={AddCash}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AddCash2"
          component={AddCash2}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AddCash3"
          component={AddCash3}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AddCash4"
          component={AddCash4}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AddCash5"
          component={AddCash5}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AddCashCredit"
          component={AddCashCredit}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AddCashCredit2"
          component={AddCashCredit2}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AddCashBank"
          component={AddCashBank}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AddBill"
          component={AddBill}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AlertModal"
          component={AlertModal}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="TransferFund"
          component={TransferFund}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ChooseRecipient"
          component={ChooseRecipient}
          options={{ headerShown: false }}
        />
        {/* page Login */}
        <Stack.Screen
          options={{ headerShown: false }}
          name="Auth"
          component={Login}
        />
        {/* page Signup */}
        <Stack.Screen
          options={{ headerShown: false }}
          name="Signup"
          component={Signup}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="Signup2"
          component={Signup2}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="Signup3"
          component={Signup3}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="Signup4"
          component={Signup4}
        />
        {/* page check */}
        <Stack.Screen
          options={{ headerShown: false }}
          name="Check"
          component={Check}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="Check2"
          component={Check2}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="CreatePin"
          component={CreatePin}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="ForgotPassword"
          component={ForgotPassword}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="ForgotPassword2"
          component={ForgotPassword2}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="ForgotPassword3"
          component={ForgotPassword3}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="ForgotPassword4"
          component={ForgotPassword4}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="EmailSent"
          component={EmailSent}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="NewPassword"
          component={NewPassword}
        />
        <Stack.Screen
          options={{ headerShown: false, tabBarVisible: false }}
          name="Notification"
          component={Notification}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
export default AppStart;