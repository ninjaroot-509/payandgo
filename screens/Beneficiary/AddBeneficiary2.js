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
import Modal from 'react-native-modal';
const {width, height} = Dimensions.get('window');

const AddBeneficiary2 = ({ navigation, beneficiaryList }) => {
  const [beneficiaryModal, setBeneficiaryModal] = useState(false);
  const [beneficiary, setBeneficiary] = useState('');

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

      const handleChoose = (item) => {
        setBeneficiary(item)
        setTimeout(() => {
          setBeneficiaryModal(true)
        }, 100);
      }

  return (
    <ImageBackground
      // source={require('../assets/logo.png')}//changement du background image
      style={styles.backgroundImage}>
        <View style={styles.container}>
        <Modal
          isVisible={beneficiaryModal}
          onRequestClose={() => {
            setBeneficiaryModal(false);
          }}
          onBackButtonPress={() => {
            setBeneficiaryModal(false);
          }}>
          <View
            style={{
              backgroundColor: '#313552',
              height: height / 1.4,
              borderRadius: 15,
            }}>
            <View style={{ paddingVertical: 20 }}>
              <View style={{flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 15}}>
                <TouchableOpacity onPress={()=> setBeneficiaryModal(false)} style={{justifyContent: 'center'}}>
                  <AntDesign
                    name="close"
                    size={19}
                    style={{ color: '#ffffff' }}
                  />
                </TouchableOpacity>
                <TouchableOpacity style={{justifyContent: 'center'}}>
                  <Text style={{
                        fontWeight: '700',
                        color: '#FB9DB9',
                        fontSize: 16,
                    }}>Add account</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={{paddingVertical: 8, alignItems: 'center'}}>
                <View style={{width: 75, height: 75, backgroundColor: '#313552', borderRadius: 50, elevation: 4}}>
                  <Image style={{
                      width: 75,
                      height: 75,
                      borderRadius: 50
                  }} 
                  source={require('../../assets/logo.png')}/>
                </View>
            </View>
            <View style={{paddingVertical: 20}}>
              <View style={{borderTopWidth: 0.4, justifyContent: 'center', borderColor: '#cacaca'}}>
                <View style={{justifyContent: 'center', paddingHorizontal: 20, paddingVertical: 15}}>
                  <Text style={{
                          fontWeight: '500',
                          color: '#A1A3B0',
                          fontSize: 14,
                      }}>Full name</Text>
                  <Text style={{
                          fontWeight: '700',
                          color: '#ffffff',
                          fontSize: 16,
                      }}>{beneficiary?.prenom_beneficaires}</Text>
                </View>
              </View>
              <View style={{borderTopWidth: 0.4, justifyContent: 'center', borderColor: '#cacaca'}}>
                <View style={{justifyContent: 'center', paddingHorizontal: 20, paddingVertical: 15}}>
                  <Text style={{
                          fontWeight: '500',
                          color: '#A1A3B0',
                          fontSize: 14,
                      }}>Email</Text>
                  <Text style={{
                          fontWeight: '700',
                          color: '#ffffff',
                          fontSize: 16,
                      }}>{beneficiary?.email_beneficiaires}</Text>
                </View>
              </View>
              <View style={{borderTopWidth: 0.4, justifyContent: 'center', borderColor: '#cacaca'}}>
                <View style={{justifyContent: 'center', paddingHorizontal: 20, paddingVertical: 15}}>
                  <Text style={{
                          fontWeight: '500',
                          color: '#A1A3B0',
                          fontSize: 14,
                      }}>Phone number</Text>
                  <Text style={{
                          fontWeight: '700',
                          color: '#ffffff',
                          fontSize: 16,
                      }}>{beneficiary?.phone_numbert}</Text>
                </View>
              </View>
              <View style={{borderTopWidth: 0.4, justifyContent: 'center', borderColor: '#cacaca'}}>
                <View style={{justifyContent: 'center', paddingHorizontal: 20, paddingVertical: 15}}>
                  <Text style={{
                          fontWeight: '500',
                          color: '#A1A3B0',
                          fontSize: 14,
                      }}>Relationship</Text>
                  <Text style={{
                          fontWeight: '700',
                          color: '#ffffff',
                          fontSize: 16,
                      }}>{beneficiary?.relations_existant}</Text>
                </View>
              </View>
              <View style={{}}>
              <View style={{flexDirection: 'row', justifyContent: 'space-between', padding: 15}}>
                <View style={{width: 20, height: 20}}/>
              <TouchableOpacity style={{justifyContent: 'center'}}>
                  <Text style={{
                        fontWeight: '700',
                        color: '#FB9DB9',
                        fontSize: 16,
                    }}>delete</Text>
                </TouchableOpacity>
              </View>
              </View>
            </View>
          </View>
        </Modal>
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
                    data={beneficiaryList}
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={({ id }, index) => id}
                    renderItem={({ item }) => {
                    return (
                        <View style={{padding: 5}}>
                            <TouchableOpacity onPress={()=> handleChoose(item)} style={{width: width / 2.2, height: 170, backgroundColor: '#171B3A', borderRadius: 20, alignItems: 'center', justifyContent: 'center'}}>
                                <View style={{paddingVertical: 8}}>
                                    <View style={{width: 75, height: 75, backgroundColor: '#313552', borderRadius: 50, elevation: 4}}>
                                      <Image style={{
                                          width: 75,
                                          height: 75,
                                          borderRadius: 50
                                      }} 
                                      source={require('../../assets/logo.png')}/>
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