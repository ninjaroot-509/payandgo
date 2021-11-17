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
import Carousel from 'react-native-snap-carousel';
const {width, height} = Dimensions.get('window');

const ManageWallet = ({ navigation }) => {
  const SlideHome = [
    { id: 1, picture: 'https://i.pravatar.cc/309', title: 'lorem' },
    { id: 2, picture: 'https://i.pravatar.cc/306', title: 'Test' },
    { id: 3, picture: 'https://i.pravatar.cc/303', title: 'lorem' },
    { id: 4, picture: 'https://i.pravatar.cc/304', title: 'lorem' },
    { id: 5, picture: 'https://i.pravatar.cc/305', title: 'lorem' },
    { id: 6, picture: 'https://i.pravatar.cc/306', title: 'lorem' },
    { id: 7, picture: 'https://i.pravatar.cc/307', title: 'lorem' },
    { id: 8, picture: 'https://i.pravatar.cc/308', title: 'lorem' },
  ];

  const Activity = [
    { id: 1, price: '200', date: '03/12/21' },
    { id: 2, price: '200', date: '03/12/21' },
    { id: 3, price: '200', date: '03/12/21' },
    { id: 4, price: '200', date: '03/12/21' },
    { id: 5, price: '200', date: '03/12/21' },
    { id: 6, price: '200', date: '03/12/21' },
    { id: 7, price: '200', date: '03/12/21' },
    { id: 8, price: '200', date: '03/12/21' },
  ];

  const itemWidth = (width - 15) / 2;
  const carouselRef = useRef(null);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headertitle}>
        <View style={{justifyContent: 'center'}}>
            <TouchableOpacity onPress={() => navigation.navigate('DrawerNavigationRoutes')} style={{marginHorizontal: 5}}>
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
                    }}>Manage Wallet</Text>
          </View>
          <View style={{width: 20, height: 20}}></View>
        </View>
        </View>
        <ScrollView style={{flex: 1}}>
          <View>
          <Carousel
              layout={'default'} 
              // layoutCardOffset={`8`} 
              // autoplay
              // delay={2000}
              data={SlideHome}
              keyExtractor={({ id }, index) => id}
              ref={carouselRef}
              sliderWidth={width}
              sliderHeight={height}
              itemHeight={height}
              itemWidth={width / 1.17}
              inactiveSlideOpacity={0.5}
              renderItem={({ item }) => {
                return (
                  <View style={{alignItems: 'center'}}>
                    <View style={{backgroundColor: '#04381d', width: width / 1.15, borderRadius: 24, elevation: 1.2}}>
                      <View style={{alignItems: 'center'}}>
                        <Image
                          style={{width: width / 1.15, height: 170, borderRadius: 24, paddingHorizontal: 5}}
                          source={require('../../assets/gradient.png')}
                        />
                      </View>
                      <View style={{position:'absolute', justifyContent: 'center', paddingHorizontal: 8}}>
                        <View style={{justifyContent: 'center', padding: 13}}>
                            <Text
                              style={{
                                fontWeight: '500',
                                color: '#ffffff',
                                fontSize: 16,
                                textAlign: 'left',
                              }}>
                              Your Balance
                            </Text>
                            <Text
                              style={{
                                fontWeight: '700',
                                color: '#ffffff',
                                fontSize: 32,
                                textAlign: 'left',
                              }}>
                              US$ 00.00
                            </Text>
                          </View>
                        <View style={{justifyContent: 'center', padding: 13}}>
                          <Text
                            style={{
                              fontWeight: '500',
                              color: '#ffffff',
                              fontSize: 14,
                              textAlign: 'left',
                            }}>
                            Account type
                          </Text>
                          <Text
                            style={{
                              fontWeight: '700',
                              color: '#ffffff',
                              fontSize: 20,
                              textAlign: 'left',
                            }}>
                            123 4567 8901
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>
                );
              }}
            />
          </View>
          <View style={{paddingVertical: 10}}>
              <View style={{ paddingHorizontal: 14, paddingVertical: 7}}>
                <Text
                  style={{
                    fontWeight: '700',
                    color: '#ffffff',
                    fontSize: 20,
                    textAlign: 'left',
                  }}>
                  Account overview
                </Text>
              </View>
              <View style={{ padding: 8 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-around'}}>
                  <View style={{ alignItems:'center' }}>
                    <View style={{backgroundColor: '#313552', elevation: 4, width: width / 2.25, height: 90, justifyContent: 'center', borderRadius: 20}}>
                      <View style={{paddingHorizontal: 15}}>
                          <Text
                            style={{
                                fontWeight: '500',
                                color: '#A1A3B0',
                                fontSize: 13,
                                textAlign: 'left',
                            }}>
                            Deposits
                            </Text>
                            <Text
                            style={{
                                fontWeight: '700',
                                color: '#ffffff',
                                fontSize: 20,
                                textAlign: 'left',
                            }}>
                            5
                            </Text>
                      </View>
                    </View>
                  </View>
                  <View style={{ alignItems:'center' }}>
                    <View style={{backgroundColor: '#313552', elevation: 4, width: width / 2.25, height: 90, justifyContent: 'center', borderRadius: 20}}>
                        <View style={{paddingHorizontal: 15}}>
                          <Text
                            style={{
                                fontWeight: '500',
                                color: '#A1A3B0',
                                fontSize: 13,
                                textAlign: 'left',
                            }}>
                            Transfers
                            </Text>
                            <Text
                            style={{
                                fontWeight: '700',
                                color: '#ffffff',
                                fontSize: 20,
                                textAlign: 'left',
                            }}>
                            10
                            </Text>
                        </View>
                    </View>
                  </View>
                </View>
              </View>
              <View style={{ padding: 8 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-around'}}>
                  <View style={{ alignItems:'center' }}>
                    <View style={{backgroundColor: '#313552', elevation: 4, width: width / 2.25, height: 90, justifyContent: 'center', borderRadius: 20}}>
                      <View style={{paddingHorizontal: 15}}>
                          <Text
                            style={{
                                fontWeight: '500',
                                color: '#A1A3B0',
                                fontSize: 13,
                                textAlign: 'left',
                            }}>
                            Funds on hold
                            </Text>
                            <Text
                            style={{
                                fontWeight: '700',
                                color: '#ffffff',
                                fontSize: 20,
                                textAlign: 'left',
                            }}>
                            US$ 200.00
                            </Text>
                      </View>
                    </View>
                  </View>
                  <View style={{ alignItems:'center' }}>
                    <View style={{backgroundColor: '#313552', elevation: 4, width: width / 2.25, height: 90, justifyContent: 'center', borderRadius: 20}}>
                        <View style={{paddingHorizontal: 15}}>
                          <Text
                            style={{
                                fontWeight: '500',
                                color: '#A1A3B0',
                                fontSize: 13,
                                textAlign: 'left',
                            }}>
                            Amounts spent
                            </Text>
                            <Text
                            style={{
                                fontWeight: '700',
                                color: '#ffffff',
                                fontSize: 20,
                                textAlign: 'left',
                            }}>
                            US$ 500.00
                            </Text>
                        </View>
                    </View>
                  </View>
                </View>
              </View>
              <View style={{ padding: 8 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-around'}}>
                  <View style={{ alignItems:'center' }}>
                    <View style={{backgroundColor: '#313552', elevation: 4, width: width / 2.25, height: 90, justifyContent: 'center', borderRadius: 20}}>
                      <View style={{paddingHorizontal: 15}}>
                          <Text
                            style={{
                                fontWeight: '500',
                                color: '#A1A3B0',
                                fontSize: 13,
                                textAlign: 'left',
                            }}>
                            Visa card balance
                            </Text>
                            <Text
                            style={{
                                fontWeight: '700',
                                color: '#ffffff',
                                fontSize: 20,
                                textAlign: 'left',
                            }}>
                            US$ 300.00
                            </Text>
                      </View>
                    </View>
                  </View>
                  <View style={{ alignItems:'center' }}>
                    <View style={{backgroundColor: '#313552', elevation: 4, width: width / 2.25, height: 90, justifyContent: 'center', borderRadius: 20}}>
                        <View style={{paddingHorizontal: 15}}>
                          <Text
                            style={{
                                fontWeight: '500',
                                color: '#A1A3B0',
                                fontSize: 13,
                                textAlign: 'left',
                            }}>
                            Save to buy
                            </Text>
                            <Text
                            style={{
                                fontWeight: '700',
                                color: '#ffffff',
                                fontSize: 20,
                                textAlign: 'left',
                            }}>
                            US$ 50.00
                            </Text>
                        </View>
                    </View>
                  </View>
                </View>
              </View>
              <View style={{ padding: 8 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-around'}}>
                  <View style={{ alignItems:'center' }}>
                    <View style={{backgroundColor: '#313552', elevation: 4, width: width / 2.25, height: 90, justifyContent: 'center', borderRadius: 20}}>
                      <View style={{paddingHorizontal: 15}}>
                          <Text
                            style={{
                                fontWeight: '500',
                                color: '#A1A3B0',
                                fontSize: 13,
                                textAlign: 'left',
                            }}>
                            Save for later
                            </Text>
                            <Text
                            style={{
                                fontWeight: '700',
                                color: '#ffffff',
                                fontSize: 20,
                                textAlign: 'left',
                            }}>
                            US$ 20.00
                            </Text>
                      </View>
                    </View>
                  </View>
                  <View style={{ alignItems:'center' }}>
                    <View style={{backgroundColor: '#313552', elevation: 4, width: width / 2.25, height: 90, justifyContent: 'center', borderRadius: 20}}>
                        <View style={{paddingHorizontal: 15}}>
                          <Text
                            style={{
                                fontWeight: '500',
                                color: '#A1A3B0',
                                fontSize: 13,
                                textAlign: 'left',
                            }}>
                            Pay & Go coins
                            </Text>
                            <Text
                            style={{
                                fontWeight: '700',
                                color: '#ffffff',
                                fontSize: 20,
                                textAlign: 'left',
                            }}>
                            3
                            </Text>
                        </View>
                    </View>
                  </View>
                </View>
              </View>
          </View>
        </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 0,
    backgroundColor: '#010629'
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
});

export default ManageWallet;