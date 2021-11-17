import React, { useState, useEffect, useRef } from 'react';
import {
  SafeAreaView,
  View,
  StatusBar,
  StyleSheet,
  ActivityIndicator,
  Animated,
  Dimensions,
  FlatList,
  TouchableWithoutFeedback,
  TouchableOpacity,
  Image,
  TextInput,
  AsyncImage,
  Text,
  SearchBar,
  ImageBackground
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useScrollToTop } from '@react-navigation/native';
import { FontAwesome } from 'react-native-vector-icons';
import { MaterialCommunityIcons } from 'react-native-vector-icons';
import { AntDesign } from 'react-native-vector-icons';
import Constants from 'expo-constants';
import { FontAwesome5 } from 'react-native-vector-icons';
import { Ionicons } from 'react-native-vector-icons';
import { Entypo } from 'react-native-vector-icons';
// or any pure javascript modules available in npm
import { Card } from 'react-native-paper';
import PhoneInput from 'react-native-phone-number-input';
const {width, height} = Dimensions.get('window');

const AddBeneficiary2 = ({ navigation }) => {
    const phoneInput = useRef(null);
    const Person = [
        { id: 1, price: '200', date: '03/12/21' },
        { id: 2, price: '200', date: '03/12/21' },
        { id: 3, price: '200', date: '03/12/21' },
        { id: 4, price: '200', date: '03/12/21' },
      ];

      const footer = () => {
        return (
            <View style={{padding: 5}}>
                <View style={{width: width / 2.2, height: 170, borderWidth: 1, borderColor: '#FB9DB9', borderRadius: 20, alignItems: 'center', justifyContent: 'center'}}>
                    <View style={{alignItems: 'center'}}>
                        <AntDesign
                            name="plus"
                            size={24}
                            style={{ color: '#FB9DB9' }}
                        />
                    </View>
                    <View style={{alignItems: 'center', paddingVertical: 8}}>
                        <Text style={{
                            color: '#FB9DB9',
                            fontWeight: '700',
                            fontSize: 14,
                        }}>Add</Text>
                    </View>
                </View>
            </View>
        );
      };

  return (
    <ImageBackground
      // source={require('../assets/logo.png')}//changement du background image
      style={styles.backgroundImage}>
        <View style={styles.container}>
        <View style={styles.header}>
        <View style={styles.headertitle}>
          <View style={{justifyContent: 'center'}}>
            <TouchableOpacity onPress={() => navigation.navigate('MethodPaiment')} style={{marginHorizontal: 5}}>
                <AntDesign
                  name="left"
                  size={19}
                  style={{ color: '#ffffff' }}
                />
              </TouchableOpacity>
          </View>
          <View style={{justifyContent: 'center'}}>
                <Text style={{
                        fontWeight: '700',
                        color: '#ffffff',
                        fontSize: 20,
                        textAlign: 'left'
                    }}>Beneficiaries</Text>
                  </View>
          <View style={{width: 20, height: 20}}></View>
          </View>
        </View>
        <ScrollView>
          <View style={{alignItems: 'center'}}>
                <FlatList
                    horizontal={false}
                    numColumns={2}
                    data={Person}
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={({ id }, index) => id}
                    renderItem={({ item }) => {
                    return (
                        <View style={{padding: 5}}>
                            <View style={{width: width / 2.2, height: 170, backgroundColor: '#171B3A', borderRadius: 20, alignItems: 'center', justifyContent: 'center'}}>
                                <View style={{paddingVertical: 8}}>
                                    <View style={{width: 65, height: 65, backgroundColor: '#313552', borderRadius: 50}}>

                                    </View>
                                </View>
                                <View style={{alignItems: 'center', paddingVertical: 8}}>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '700',
                                        fontSize: 14,
                                    }}>Beneficiary Name</Text>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '500',
                                        fontSize: 14,
                                    }}>Randomemail@......</Text>
                                </View>
                            </View>
                        </View>
                    );
                }}
                ListFooterComponent={footer}
                />  
                

            </View>
        </ScrollView>
        </View>
      </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: width,
    height: height + height / 1.5,
    resizeMode: 'contain',
    opacity: 1,
    backgroundColor: '#010629'
  },
  container: {
    flex: 1
  },
  header: {
    justifyContent: 'center',
    paddingVertical: 40
  },
  headertitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
  input: {
    width: width / 1.1,
    height: 50,
    padding: 12,
    borderRadius: 7,
    backgroundColor: '#313552',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,

    elevation: 3,
  }
});

export default AddBeneficiary2;