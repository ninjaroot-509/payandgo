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
const {width, height} = Dimensions.get('window');

const MethodPaiment2 = ({ navigation }) => {

  return (
    <ImageBackground
    //   source={require('../../assets/logo.png')}//changement du background image
      style={styles.backgroundImage}>
        <View style={styles.container}>
        <View style={styles.header}>
        <View style={styles.headertitle}>
          <View style={{justifyContent: 'center'}}>
            <TouchableOpacity style={{marginHorizontal: 5}}>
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
                    }}>Ask a friend to pay</Text>
                  </View>
          <View style={{width: 20, height: 20}}></View>
          </View>
        </View>
          <View style={{paddingHorizontal: 17}}>
            <View style={{paddingTop: 30}}>
                <View style={{}}>
                        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                            <View style={{flexDirection: 'row'}}>
                                <View style={{justifyContent: 'center'}}>
                                    <View style={{width: 40, height: 40, borderRadius: 40, backgroundColor: '#313552', alignItems: 'center', justifyContent: 'center'}}>
                                        <Ionicons name="person" size={17} style={{ color: '#B09DFB' }} />
                                    </View>
                                </View>
                                <View style={{justifyContent: 'center', paddingHorizontal: 10}}>
                                    <Text style={{
                                        color: '#B09DFB',
                                        fontWeight: '500',
                                        fontSize: 16,
                                    }}>randomemail@gmail.com</Text>
                                </View>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <Text style={{
                                        color: '#B09DFB',
                                        fontWeight: '700',
                                        fontSize: 14,
                                    }}>Edit</Text>
                            </View>
                        </View>
                    </View>
            </View>
            <View style={{}}>
                <View style={{alignItems: 'center', padding: 8}}>
                    <TouchableOpacity style={{width: width + 10, borderWidth: 0.9, borderColor: '#313552', justifyContent: 'center', padding: 15}}>
                        <View style={{flexDirection: 'row', paddingHorizontal: 5, justifyContent: 'space-between'}}>
                            <View style={{justifyContent: 'center'}}>
                                <Text style={{
                                    color: '#B09DFB',
                                    fontWeight: '500',
                                    fontSize: 16,
                                }}>Add someone else?</Text>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <AntDesign name="plus" size={20} style={{ color: '#B09DFB' }} />
                            </View>
                        </View>
                        </TouchableOpacity>
                    </View>
            </View>
            <View style={{padding: 8, alignItems: 'center', paddingTop: 50}}>
              <TextInput
                  placeholder={'Add a note'}
                  placeholderTextColor={'white'}
                  style={styles.input}
                  returnKeyType="next"
                />
            </View>
            <View style={{alignItems: 'center', paddingTop: 150}}>
                <TouchableOpacity onPress={() => navigation.navigate('ChooseRecipient')} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FB9DB9', borderRadius: 10, padding: 15, alignItems: 'center', justifyContent: 'center'}}>
                  <View style={{}}>
                    <Text style={{
                        color: '#010629',
                        fontWeight: '700',
                        fontSize: 14,
                    }}>Send request</Text>
                    </View>
                </TouchableOpacity>
            </View>
          </View>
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
    flex: 1,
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
    height: height / 4,
    padding: 12,
    borderRadius: 7,
    backgroundColor: '#313552',
    alignItems: 'center',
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

export default MethodPaiment2;