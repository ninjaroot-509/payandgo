import React, { useState, useEffect } from 'react';
import {
  Image,
  View,
  StyleSheet,
} from 'react-native';
import { getToken, getUser } from '../Components/Common/Auth/Sessions';

const SplashScreen = ({ navigation }) => {

  useEffect(() => {
    setTimeout(() => {
      //Check if user_id is set or not
      //If not then send for Authentication
      //else send to Home Screen Auth
      getToken().then((value) => {
        if (value === null) {
          navigation.replace('OnStart');
        } else {
          navigation.replace('DrawerNavigationRoutes');
        }
      });
    }, 2000);
  });

  return (
    <View style={styles.container}>
      <View style={{padding: 20}}>
        <Image
          style={{
            width: 120,
            height: 133, 
          }}
          source={require('../assets/logo.png')}//changement du logo 
        />
      </View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#010629',
  },
});
