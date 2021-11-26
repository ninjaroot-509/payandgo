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
import useBeneficiaries from '../../src/state/beneficiary/hooks/useBeneficiaries';
import Comfirm from './Comfirm'
const {width, height} = Dimensions.get('window');

const ChooseRecipient = ({ navigation, amount, note }) => {
  const [beneficiary, isLoading, setBeneficiary] = useBeneficiaries();
  const [beneficiaire, setBeneficiaire] = useState([]);
  const [step, setStep] = useState(false);

  useEffect(() => {
    if (!beneficiary.list || beneficiary.list.length === 0) {
      setBeneficiary();
    }
  }, [beneficiary?.list]);

  if (step === false) {
    return (
      <ImageBackground
        // source={require('../assets/logo.png')}//changement du background image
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
                      }}>Choose recipient</Text>
                    </View>
            <View style={{width: 20, height: 20}}></View>
            </View>
          </View>
            <View style={{paddingHorizontal: 17}}>
              <View style={{paddingVertical: 20}}>
                  <Text style={{
                    fontWeight: '500',
                    color: '#ffffff',
                    fontSize: 14,
                  }}>Please add or select a recipient to transfer funds</Text>
              </View>
              <View style={{alignItems: 'center', padding: 8}}>
                <TextInput
                    placeholder={'Recipient phone number'}
                    placeholderTextColor={'white'}
                    style={styles.input}
                    returnKeyType="next"
                  />
              </View>
            </View>
            <View style={{alignItems: 'center', paddingVertical: 25, paddingHorizontal: 17}}>
                <View style={{padding: 7}}>
                  <TouchableOpacity onPress={() => navigation.navigate('AlertModal')} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FB9DB9', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
                    <Text style={{
                      color: '#010629',
                      fontWeight: '700',
                      fontSize: 14,
                    }}>Next</Text>
                  </TouchableOpacity>
                </View>
                
              </View>
  
              <View style={{alignItems: 'center'}}>
                  <View style={{width: width / 1.1, height: 1.1, backgroundColor: '#707070'}}/>
              </View>
  
              <View style={{alignItems: 'center', paddingVertical: 20}}>
              <FlatList
                    style={{paddingHorizontal: 5}}
                      horizontal={true}
                      data={beneficiary?.list?.data}
                      showsHorizontalScrollIndicator={false}
                      keyExtractor={({ id }, index) => id}
                      renderItem={({ item }) => {
                      return (
                          <View style={{padding: 8}}>
                              <TouchableOpacity onPress={()=> {
                                setBeneficiaire(item)
                                setStep(true)
                              }} style={{width: 170, height: 170, backgroundColor: '#171B3A', borderRadius: 20, alignItems: 'center', justifyContent: 'center'}}>
                                  <View style={{paddingVertical: 8}}>
                                      <View style={{width: 65, height: 65, backgroundColor: '#313552', borderRadius: 50}}>
  
                                      </View>
                                  </View>
                                  <View style={{alignItems: 'center', paddingVertical: 8}}>
                                      <Text style={{
                                          color: '#ffffff',
                                          fontWeight: '700',
                                          fontSize: 14,
                                      }}>{item?.prenom_beneficaires}</Text>
                                      <Text style={{
                                          color: '#ffffff',
                                          fontWeight: '500',
                                          fontSize: 14,
                                      }}>{item?.relations_existant}</Text>
                                  </View>
                              </TouchableOpacity>
                          </View>
                      );
                  }}
              />
              </View>
              <View style={{alignItems: 'center', paddingTop: 40, paddingHorizontal: 17}}>
                <View style={{padding: 7}}>
                  <TouchableOpacity activeOpacity={0.8} style={{width: width / 1.1, borderWidth: 1, borderColor: '#FB9DB9', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
                    <Text style={{
                      color: '#FB9DB9',
                      fontWeight: '700',
                      fontSize: 14,
                    }}>See more recipients</Text>
                  </TouchableOpacity>
                </View>
                
              </View>
          </View>
        </ImageBackground>
    );
  } else {
    return (
      <Comfirm amount={amount} note={note} beneficiaire={beneficiaire} />
    )
  }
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

export default ChooseRecipient;