import * as React from 'react';
import {
  Text,
  View,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  FlatList,
  TextInput,
  Alert,
} from 'react-native';
import Constants from 'expo-constants';
import { Card } from 'react-native-paper';
import { ScrollView } from 'react-native-gesture-handler';
import { FontAwesome } from 'react-native-vector-icons';
import { FontAwesome5 } from 'react-native-vector-icons';
import { AntDesign } from 'react-native-vector-icons';
import { getUser, removeUserSession } from '../Components/Common/Auth/Sessions';
import { Dimensions } from "react-native";
const {width, height} = Dimensions.get('window');

export default function Profile({ navigation }) {

  return (
    <View style={styles.container}>
      <View
          style={{
            position: 'absolute',
            paddingHorizontal: 15,
            paddingVertical: 25,
          }}>
          <TouchableOpacity>
            <AntDesign name="left" size={24} style={{ color: '#47494E' }} />
          </TouchableOpacity>
        </View>
        <View
          style={{
            position: 'absolute',
            right: 0,
            paddingHorizontal: 15,
            paddingVertical: 25,
          }}>
          <TouchableOpacity>
            <AntDesign name="setting" size={24} style={{ color: '#47494E' }} />
          </TouchableOpacity>
      </View>
      <View style={{paddingTop: 40}}>
        <View style={{flexDirection: 'row', justifyContent: 'center'}}>
          <Image style={{
            width: 90,
            height: 90,
            borderRadius: 50    
          }} 
          source={require('../assets/logo.png')}/>
          <View style={{ paddingHorizontal: 20,  justifyContent: 'center' }}>
              <View style={{flexDirection: 'row'}}>
                <Text
                  style={{
                    fontWeight: 'bold',
                    color: '#111214',
                    fontSize: 19,
                  }}>
                  khaled Elselhab
                </Text>
                <View style={{paddingHorizontal: 5}}>
                  <AntDesign name="flag" size={24} style={{ color: '#47A1EB' }} />
                </View>
              </View>
              <Text style={{ color: '#47494EBD', fontSize: 14, padding: 1 }}>
                Football player
              </Text>
              <View style={{ flexDirection: 'row' }}>
                <View
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: 2,
                  }}>
                  <FontAwesome5 name="star" color="#47494E" size={13} />
                </View>
                <View
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: 2,
                  }}>
                  <FontAwesome5 name="star" color="#47494E" size={13} />
                </View>
                <View
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: 2,
                  }}>
                  <FontAwesome5 name="star" color="#47494E" size={13} />
                </View>
                <View
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: 2,
                  }}>
                  <FontAwesome5 name="star" color="#47494E" size={13} />
                </View>
                <View
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: 2,
                  }}>
                  <FontAwesome5 name="star" color="#47494E" size={13} />
                </View>
              </View>
              <View style={{flexDirection: 'row', justifyContent: 'space-between', padding: 10, paddingHorizontal: 7}}>
                <TouchableOpacity
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: '#47A1EB',
                    borderRadius: 8,
                    height: 30
                  }}>
                  <Text style={{ color: '#fff', padding: 12 }}>Contact</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderWidth: 1,
                    borderColor: '#47A1EB',
                    borderRadius: 8,
                    height: 30
                  }}>
                  <Text style={{ color: '#47A1EB', padding: 12 }}>Follow</Text>
                </TouchableOpacity>
              </View>
          </View>
        </View>
      </View>

      <View style={{flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 30, paddingVertical: 22}}>
        <View style={{alignItems: 'center'}}>
          <Text style={{
            fontWeight: 'bold',
            color: '#111214',
            fontSize: 16,
          }}>Ranking</Text>
          <Text style={{
            color: '#47494E',
            fontSize: 13,
          }}>12</Text>
        </View>
        <View style={{alignItems: 'center'}}>
          <Text style={{
            fontWeight: 'bold',
            color: '#111214',
            fontSize: 16,
          }}>Following</Text>
          <Text style={{
            color: '#47494E',
            fontSize: 13,
          }}>1.3k</Text>
        </View>
        <View style={{alignItems: 'center'}}>
          <Text style={{
            fontWeight: 'bold',
            color: '#111214',
            fontSize: 16,
          }}>Followers</Text>
          <Text style={{
            color: '#47494E',
            fontSize: 13,
          }}>2000</Text>
        </View>
      </View>

      <View style={{
          height: height / 1.5,
          backgroundColor: '#ced3d9',
          borderTopStartRadius: 30,
          borderTopEndRadius: 30,
          shadowColor: "#000",
          shadowOffset: {
            width: 0,
            height: 2,
          },
          shadowOpacity: 0.25,
          shadowRadius: 3.84,

          elevation: 5,
          bottom: 0,
        }}>
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
        <View style={{alignItems: 'center', backgroundColor: '#EFF7FE', padding: 8, borderTopLeftRadius: 25, borderTopRightRadius: 25}}>
          <Text style={{
            fontWeight: '500',
            color: '#47A1EB',
            fontSize: 14,
            paddingHorizontal: 30,
            paddingVertical: 12,
            height: 80
          }}>Infos</Text>
        </View>
        <View style={{alignItems: 'center', backgroundColor: 'transparent', padding: 8, borderTopLeftRadius: 25, borderTopRightRadius: 25}}>
          <Text style={{
            fontWeight: '500',
            color: '#47A1EB',
            fontSize: 14,
            paddingHorizontal: 30,
            paddingVertical: 12,
            height: 80
          }}>Feed</Text>
        </View>
        <View style={{alignItems: 'center', backgroundColor: 'transparent', padding: 8, borderTopLeftRadius: 25, borderTopRightRadius: 25}}>
          <Text style={{
            fontWeight: '500',
            color: '#47A1EB',
            fontSize: 14,
            paddingHorizontal: 30,
            paddingVertical: 12,
            height: 80
          }}>Levels</Text>
        </View>
      </View>
      <View style={{
          height: height / 1.5,
          backgroundColor: '#EFF7FE',
          borderTopStartRadius: 30,
          borderTopEndRadius: 30,
          bottom: 35,
        }}>

        <View style={{padding: 30}}>
          <View style={{flexDirection: 'row', justifyContent: 'space-between', padding: 5}}>
            <View style={{}}>
              <Text style={{
                color: '#111214',
                fontSize: 14,
              }}>Date of birth</Text>
            </View>
            <View style={{}}>
              <Text style={{
                color: '#47494E',
                fontSize: 12,
              }}>00-00-0000</Text>
            </View>
          </View>
          <View style={{flexDirection: 'row', justifyContent: 'space-between', padding: 5}}>
            <View style={{}}>
              <Text style={{
                color: '#111214',
                fontSize: 14,
              }}>Date of birth</Text>
            </View>
            <View style={{}}>
              <Text style={{
                color: '#47494E',
                fontSize: 12,
              }}>test</Text>
            </View>
          </View>
          <View style={{flexDirection: 'row', justifyContent: 'space-between', padding: 5}}>
            <View style={{}}>
              <Text style={{
                color: '#111214',
                fontSize: 14,
              }}>Date of birth</Text>
            </View>
            <View style={{}}>
              <Text style={{
                color: '#47494E',
                fontSize: 12,
              }}>test</Text>
            </View>
          </View>
          <View style={{flexDirection: 'row', justifyContent: 'space-between', padding: 5}}>
            <View style={{}}>
              <Text style={{
                color: '#111214',
                fontSize: 14,
              }}>Date of birth</Text>
            </View>
            <View style={{}}>
              <Text style={{
                color: '#47494E',
                fontSize: 12,
              }}>test</Text>
            </View>
          </View>
          <View style={{flexDirection: 'row', justifyContent: 'space-between', padding: 5}}>
            <View style={{}}>
              <Text style={{
                color: '#111214',
                fontSize: 14,
              }}>Date of birth</Text>
            </View>
            <View style={{}}>
              <Text style={{
                color: '#47494E',
                fontSize: 12,
              }}>test</Text>
            </View>
          </View>
          <View style={{flexDirection: 'row', justifyContent: 'space-between', padding: 5}}>
            <View style={{}}>
              <Text style={{
                color: '#111214',
                fontSize: 14,
              }}>Date of birth</Text>
            </View>
            <View style={{}}>
              <Text style={{
                color: '#47494E',
                fontSize: 12,
              }}>test</Text>
            </View>
          </View>
        </View>

      </View>
          

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Constants.statusBarHeight,
    padding: 0,
    backgroundColor: '#EFF7FE',
  },
});