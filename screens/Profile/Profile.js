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
  ImageBackground,
  Alert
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
import { Feather } from 'react-native-vector-icons';
import { Fontisto } from 'react-native-vector-icons';
// or any pure javascript modules available in npm
import { Card } from 'react-native-paper';
import Carousel from 'react-native-snap-carousel';
import { removeUserSession } from '../../Components/Common/Auth/Sessions';
import useUsers from '../../src/state/user/hooks/useUsers';
import { Menu, MenuItem, MenuDivider } from 'react-native-material-menu';
const {width, height} = Dimensions.get('window');

const Profile = ({ navigation }) => {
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

  const [user, isLoading, setUsers] = useUsers();

  useEffect(() => {
    if (!user.details || user.details.length === 0) {
      setUsers();
    }
  }, [user?.details]);

  const [visible, setVisible] = useState(false);

  const hideMenu = () => setVisible(false);

  const showMenu = () => setVisible(true);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headertitle}>
          <View style={{justifyContent: 'center'}}>
              <Text style={{
                    fontWeight: '700',
                    color: '#ffffff',
                    fontSize: 24,
                  }}>My account</Text>
          </View>
          <View style={{justifyContent: 'center'}}>
            <View style={{flexDirection: 'row', justifyContent: 'center'}}>
            <Menu
              style={{backgroundColor: '#171B3A', borderRadius: 10}}
                visible={visible}
                anchor={
                  <TouchableOpacity onPress={showMenu} style={{marginHorizontal: 5}}>
                    <FontAwesome5
                      name="exchange-alt"
                      size={19}
                      style={{ color: '#ffffff' }}
                    />
                  </TouchableOpacity>}
                onRequestClose={hideMenu}
              >
                <MenuItem textStyle={{color: '#ffffff'}} onPress={hideMenu}>HTG</MenuItem>
                <MenuDivider />
                <MenuItem textStyle={{color: '#cacaca'}} disabled>US</MenuItem>
              </Menu>
              <TouchableOpacity style={{marginHorizontal: 5}}
              onPress={() => navigation.navigate('Notification')}>
                <Ionicons
                  name="notifications-outline"
                  size={19}
                  style={{ color: '#ffffff' }}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
        </View>
        <ScrollView style={{flex: 1}}>
          <View style={{justifyContent: 'center', paddingVertical: 25}}>
              <View style={{alignItems: 'center'}}>
                <View style={{alignItems: 'center'}}>
                  <Image style={{
                        width: 80,
                        height: 80,
                        borderRadius: 450
                    }} 
                    source={require('../../assets/logo.png')}/>
                </View>
                <View style={{alignItems: 'center', paddingVertical: 10}}>
                  <Text style={{
                    fontWeight: '700',
                    color: '#ffffff',
                    fontSize: 20,
                  }}>{user?.details?.data?.firstname} {user?.details?.data?.lastname}</Text>
                  <Text style={{
                    fontWeight: '500',
                    color: '#A1A3B0',
                    fontSize: 16,
                  }}>{user?.details?.data?.email}</Text>
                </View>
                <View style={{alignItems:'center', paddingVertical: 7}}>
                  <TouchableOpacity onPress={() => navigation.navigate('ProfileUpdate')} style={{width: 130, height: 40, borderWidth: 1, borderRadius: 10, borderColor: '#FB9DB9', alignItems: 'center', justifyContent: 'center'}}>
                    <Text style={{
                    fontWeight: '700',
                    color: '#FB9DB9',
                    fontSize: 14,
                  }}>Edit profile</Text>
                  </TouchableOpacity>
                </View>
              </View>
          </View>
          <View style={{justifyContent: 'center'}}>
              <View style={{alignItems: 'center', borderBottomWidth: 0.5, borderTopWidth: 0.5, borderColor: '#707070', paddingVertical: 18}}>
                  <View style={{padding: 8}}>
                    <TouchableOpacity onPress={() => navigation.navigate('BankingService')} style={{width: width / 1.1, backgroundColor: '#171B3A', justifyContent: 'center', borderRadius: 12, padding: 15}}>
                        <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                            <View style={{flexDirection: 'row'}}>
                                <View style={{justifyContent: 'center'}}>
                                    <AntDesign name="creditcard" size={20} style={{ color: '#B09DFB' }} />
                                </View>
                                <View style={{justifyContent: 'center', paddingHorizontal: 10}}>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '700',
                                        fontSize: 16,
                                    }}>Banking Services</Text>
                                </View>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <AntDesign name="right" size={20} style={{ color: '#B09DFB' }} />
                            </View>
                        </View>
                      </TouchableOpacity>
                  </View>
                  <View style={{padding: 8}}>
                    <TouchableOpacity onPress={() => navigation.navigate('Beneficiary')} style={{width: width / 1.1, backgroundColor: '#171B3A', justifyContent: 'center', borderRadius: 12, padding: 15}}>
                        <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                            <View style={{flexDirection: 'row'}}>
                                <View style={{justifyContent: 'center'}}>
                                    <Feather name="users" size={20} style={{ color: '#B09DFB' }} />
                                </View>
                                <View style={{justifyContent: 'center', paddingHorizontal: 10}}>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '700',
                                        fontSize: 16,
                                    }}>Beneficiary List</Text>
                                </View>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <AntDesign name="right" size={20} style={{ color: '#B09DFB' }} />
                            </View>
                        </View>
                      </TouchableOpacity>
                  </View>
                  <View style={{padding: 8}}>
                    <TouchableOpacity style={{width: width / 1.1, backgroundColor: '#171B3A', justifyContent: 'center', borderRadius: 12, padding: 15}}>
                        <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                            <View style={{flexDirection: 'row'}}>
                                <View style={{justifyContent: 'center'}}>
                                    <MaterialCommunityIcons
                                      name="cash-refund"
                                      size={20}
                                      style={{ color: '#B09DFB' }}
                                    />
                                </View>
                                <View style={{justifyContent: 'center', paddingHorizontal: 10}}>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '700',
                                        fontSize: 16,
                                    }}>Cash requests</Text>
                                </View>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <AntDesign name="right" size={20} style={{ color: '#B09DFB' }} />
                            </View>
                        </View>
                      </TouchableOpacity>
                  </View>
                  <View style={{padding: 8}}>
                    <TouchableOpacity style={{width: width / 1.1, backgroundColor: '#171B3A', justifyContent: 'center', borderRadius: 12, padding: 15}}>
                        <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                            <View style={{flexDirection: 'row'}}>
                                <View style={{justifyContent: 'center'}}>
                                    <MaterialCommunityIcons name="security" size={20} style={{ color: '#B09DFB' }} />
                                </View>
                                <View style={{justifyContent: 'center', paddingHorizontal: 10}}>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '700',
                                        fontSize: 16,
                                    }}>Change your PIN</Text>
                                </View>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <AntDesign name="right" size={20} style={{ color: '#B09DFB' }} />
                            </View>
                        </View>
                      </TouchableOpacity>
                  </View>
                  <View style={{padding: 8}}>
                    <TouchableOpacity style={{width: width / 1.1, backgroundColor: '#171B3A', justifyContent: 'center', borderRadius: 12, padding: 15}}>
                        <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                            <View style={{flexDirection: 'row'}}>
                                <View style={{justifyContent: 'center'}}>
                                    <MaterialCommunityIcons name="account-cog" size={20} style={{ color: '#B09DFB' }} />
                                </View>
                                <View style={{justifyContent: 'center', paddingHorizontal: 10}}>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '700',
                                        fontSize: 16,
                                    }}>Change your password</Text>
                                </View>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <AntDesign name="right" size={20} style={{ color: '#B09DFB' }} />
                            </View>
                        </View>
                      </TouchableOpacity>
                  </View>
                  <View style={{padding: 8}}>
                    <TouchableOpacity onPress={()=> navigation.navigate('ChangeLangue')} style={{width: width / 1.1, backgroundColor: '#171B3A', justifyContent: 'center', borderRadius: 12, padding: 15}}>
                        <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                            <View style={{flexDirection: 'row'}}>
                                <View style={{justifyContent: 'center'}}>
                                    <Fontisto name="world" size={20} style={{ color: '#B09DFB' }} />
                                </View>
                                <View style={{justifyContent: 'center', paddingHorizontal: 10}}>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '700',
                                        fontSize: 16,
                                    }}>Language</Text>
                                </View>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <AntDesign name="right" size={20} style={{ color: '#B09DFB' }} />
                            </View>
                        </View>
                      </TouchableOpacity>
                  </View>
                  <View style={{padding: 8}}>
                    <TouchableOpacity style={{width: width / 1.1, backgroundColor: '#171B3A', justifyContent: 'center', borderRadius: 12, padding: 15}}>
                        <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                            <View style={{flexDirection: 'row'}}>
                                <View style={{justifyContent: 'center'}}>
                                    <MaterialCommunityIcons name="chat-alert" size={20} style={{ color: '#B09DFB' }} />
                                </View>
                                <View style={{justifyContent: 'center', paddingHorizontal: 10}}>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '700',
                                        fontSize: 16,
                                    }}>Help Center</Text>
                                </View>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <AntDesign name="right" size={20} style={{ color: '#B09DFB' }} />
                            </View>
                        </View>
                      </TouchableOpacity>
                  </View>
              </View>
          </View>
          <View style={{paddingVertical: 18, alignItems: 'center'}}>
            <TouchableOpacity 
             onPress={() => {
              Alert.alert(
                  'Se Déconnecter',
                  'Es-tu sûr? De vouloir se déconnecter?',
                  [
                    {
                      text: 'Annuler',
                      onPress: () => {
                        return null;
                      },
                    },
                    {
                      text: 'Confirmer',
                      onPress: () => {
                        removeUserSession();
                        navigation.replace('SplashScreen');
                      },
                    },
                  ],
                  {cancelable: false},
                );
              
            }}
            style={{width: width / 1.1, borderWidth: 1, borderColor: '#F16B6B', borderRadius: 10, alignItems: 'center', justifyContent: 'center', padding: 15}}>
                  <Text style={{
                      color: '#F16B6B',
                      fontWeight: '700',
                      fontSize: 14,
                  }}>Sign out</Text>
              </TouchableOpacity>
          </View>
          <View style={{height: 100}}/>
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
    paddingTop: 40,
    paddingBottom: 10,
  },
  headertitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
});

export default Profile;