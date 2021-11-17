import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet, Button, Dimensions, TouchableOpacity } from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { FontAwesome } from 'react-native-vector-icons';
import { MaterialCommunityIcons } from 'react-native-vector-icons';
import { AntDesign } from 'react-native-vector-icons';
import Constants from 'expo-constants';
import { FontAwesome5 } from 'react-native-vector-icons';
import { Ionicons } from 'react-native-vector-icons';
import { Entypo } from 'react-native-vector-icons';
const {width, height} = Dimensions.get('window');

export default function ScanPay() {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);
  const [text, setText] = useState('Not yet scanned')

  const askForCameraPermission = () => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })()
  }

  // Request Camera Permission
  useEffect(() => {
    askForCameraPermission();
  }, []);

  // What happens when we scan the bar code
  const handleBarCodeScanned = ({ type, data }) => {
    setScanned(true);
    setText(data)
    // console.log('Type: ' + type + '\nData: ' + data)
  };

  // Check permissions and return the screens
  if (hasPermission === null) {
    return (
      <View style={styles.container}>
        <Text>Demande de permission de caméra</Text>
      </View>)
  }
  if (hasPermission === false) {
    return (
      <View style={styles.container}>
        <Text style={{ margin: 10 }}>No access to camera</Text>
        <Button title={'Permettre à la caméra'} onPress={() => askForCameraPermission()} />
      </View>
    )
  }

  // Return the View
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headertitle}>
          <View style={{justifyContent: 'center'}}>
              <Text style={{
                    fontWeight: '700',
                    color: '#ffffff',
                    fontSize: 24,
                  }}>Scan to pay</Text>
          </View>
          <View style={{justifyContent: 'center'}}>
            <View style={{flexDirection: 'row', justifyContent: 'center'}}>
              <TouchableOpacity style={{marginHorizontal: 5}}>
                <FontAwesome5
                  name="exchange-alt"
                  size={19}
                  style={{ color: '#ffffff' }}
                />
              </TouchableOpacity>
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
        <View style={{alignItems: 'center', paddingVertical: 50}}>    
            <View style={styles.barcodebox}>
              <BarCodeScanner
                onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
                style={{ height: 600, width: 400 }} />
            </View>
            <Text style={styles.maintext}>{text}</Text>

            {scanned &&
              <TouchableOpacity style={{width: 200, height: 32, backgroundColor: '#313552', alignItems: 'center', justifyContent: 'center', borderRadius: 22}} onPress={() => setScanned(false)}>
                <Text>Scan the QR code to pay</Text>
              </TouchableOpacity>
            }
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#010629',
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
  maintext: {
    fontSize: 16,
    margin: 20,
    color: '#ffffff'
  },
  barcodebox: {
    alignItems: 'center',
    justifyContent: 'center',
    height: height / 2.2,
    width: width / 1.1,
    overflow: 'hidden',
    borderRadius: 30,
    borderColor: '#B09DFB',
    borderWidth: 1
  }
});