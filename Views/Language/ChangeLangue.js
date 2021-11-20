import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Text,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { FontAwesome } from 'react-native-vector-icons';
import { MaterialCommunityIcons } from 'react-native-vector-icons';
import { AntDesign } from 'react-native-vector-icons';
import Constants from 'expo-constants';
import { FontAwesome5 } from 'react-native-vector-icons';
import { Ionicons } from 'react-native-vector-icons';
import { Entypo } from 'react-native-vector-icons';
import '../../i18n';
import {useTranslation} from 'react-i18next';
const {width, height} = Dimensions.get('window');

const ChangeLangue = ({ navigation }) => {
  const {t, i18n} = useTranslation();
  
  const [currentLanguage, setLanguage] =useState(i18n.language);
  
  const changeLanguage = value => {
    i18n
      .changeLanguage(value)
      .then(() => setLanguage(value))
      .catch(err => console.log(err));
  };

  return (
        <View style={styles.container}>
        <View style={styles.header}>
        <View style={styles.headertitle}>
          <View style={{justifyContent: 'center'}}>
            <TouchableOpacity onPress={()=> navigation.goBack()} style={{marginHorizontal: 5}}>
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
                    }}>{t('Change language')}</Text>
                  </View>
          <View style={{width: 20, height: 20}}></View>
          </View>
        </View>
          <View style={{paddingHorizontal: 17}}>
            <View style={{paddingVertical: 15}}>
                <View style={{alignItems: 'center', padding: 8}}>
                    <Text style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 16,
                        textAlign: 'left'
                    }}>{t('Description language')}</Text>
                  </View>
                <View style={{alignItems: 'center', padding: 8}}>
                    <TouchableOpacity onPress={() => changeLanguage('en')} style={{width: width / 1.1, backgroundColor: '#171B3A', justifyContent: 'center', borderRadius: 12, padding: 10}}>
                        <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                            <View style={{ justifyContent: 'center' }}>
                                <Text style={{
                                    color: '#ffffff',
                                    fontWeight: '700',
                                    fontSize: 16,
                                }}>English</Text>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <View style={{width: 18, height: 18, borderWidth: 2, borderRadius: 50, borderColor: '#cacaca', alignItems: 'center', justifyContent: 'center'}}>
                                  {(currentLanguage == 'en' &&
                                      <View style={{width: 10, height: 10, backgroundColor: '#FB9DB9', borderRadius: 50}} />
                                  )}
                                </View>
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>
                <View style={{alignItems: 'center', padding: 8}}>
                    <TouchableOpacity onPress={() => changeLanguage('fr')} style={{width: width / 1.1, backgroundColor: '#171B3A', justifyContent: 'center', borderRadius: 12, padding: 10}}>
                        <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                            <View style={{ justifyContent: 'center' }}>
                                <Text style={{
                                    color: '#ffffff',
                                    fontWeight: '700',
                                    fontSize: 16,
                                }}>French</Text>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <View style={{width: 18, height: 18, borderWidth: 2, borderRadius: 50, borderColor: '#cacaca', alignItems: 'center', justifyContent: 'center'}}>
                                  {(currentLanguage == 'fr' &&
                                        <View style={{width: 10, height: 10, backgroundColor: '#FB9DB9', borderRadius: 50}} />
                                    )}
                                </View>
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>
                <View style={{alignItems: 'center', padding: 8}}>
                    <TouchableOpacity onPress={() => changeLanguage('ht')} style={{width: width / 1.1, backgroundColor: '#171B3A', justifyContent: 'center', borderRadius: 12, padding: 10}}>
                        <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                            <View style={{ justifyContent: 'center' }}>
                                <Text style={{
                                    color: '#ffffff',
                                    fontWeight: '700',
                                    fontSize: 16,
                                }}>Hatian Creole</Text>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <View style={{width: 18, height: 18, borderWidth: 2, borderRadius: 50, borderColor: '#cacaca', alignItems: 'center', justifyContent: 'center'}}>
                                  {(currentLanguage == 'ht' &&
                                        <View style={{width: 10, height: 10, backgroundColor: '#FB9DB9', borderRadius: 50}} />
                                    )}
                                </View>
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>
                <View style={{alignItems: 'center', padding: 8}}>
                    <TouchableOpacity onPress={() => changeLanguage('es')} style={{width: width / 1.1, backgroundColor: '#171B3A', justifyContent: 'center', borderRadius: 12, padding: 10}}>
                        <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                            <View style={{ justifyContent: 'center' }}>
                                <Text style={{
                                    color: '#ffffff',
                                    fontWeight: '700',
                                    fontSize: 16,
                                }}>Spanish</Text>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <View style={{width: 18, height: 18, borderWidth: 2, borderRadius: 50, borderColor: '#cacaca', alignItems: 'center', justifyContent: 'center'}}>
                                  {(currentLanguage == 'es' &&
                                        <View style={{width: 10, height: 10, backgroundColor: '#FB9DB9', borderRadius: 50}} />
                                    )}
                                </View>
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
          </View>
        </View>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: width,
    height: height + height / 1.5,
    resizeMode: 'contain',
    opacity: 1,
  },
  container: {
    flex: 1,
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

export default ChangeLangue;