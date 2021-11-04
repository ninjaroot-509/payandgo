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
  Camera
} from 'react-native';
import Constants from 'expo-constants';
import { Card } from 'react-native-paper';
import { ScrollView } from 'react-native-gesture-handler';
import { FontAwesome } from 'react-native-vector-icons';
import { FontAwesome5 } from 'react-native-vector-icons';
import { AntDesign } from 'react-native-vector-icons';
import { getUser, removeUserSession } from '../../Components/Common/Auth/Sessions';
import { Dimensions } from "react-native";
// import BarcodeScanner from 'react-native-scan-barcode';
const {width, height} = Dimensions.get('window');


const ScanPay = () => {
    const barcodeReceived = (e) => {
      console.log('Barcode: ' + e.data);
      console.log('Type: ' + e.type);
    }

    return (
      <View style={styles.container}>
        {/* <BarcodeScanner
          onBarCodeRead={barcodeReceived}
          style={{ flex: 1 }}
          torchMode={'off'}
          cameraType={'back'}
        /> */}
      </View>
    );
}
export default ScanPay;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cameraView: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  maskOutter: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  maskInner: {
    width: 300,
    backgroundColor: 'transparent',
    borderColor: 'white',
    borderWidth: 1,
  },
  maskFrame: {
    backgroundColor: 'rgba(1,1,1,0.6)',
  },
  maskRow: {
    width: '100%',
  },
  maskCenter: { flexDirection: 'row' },
});