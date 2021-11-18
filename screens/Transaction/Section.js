import React from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Text,
} from 'react-native';
import { AntDesign } from 'react-native-vector-icons';
import moment from 'moment';
const {width, height} = Dimensions.get('window');

const Section = ({ onPress, transac }) => {

  return (
    <TouchableOpacity onPress={onPress} style={{ borderBottomWidth: 0.9, borderColor: '#707070', justifyContent: 'center' }}> 
        <View
        style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingVertical: 10
        }}>
            <View>
            <Text
                style={{
                fontWeight: '500',
                color: '#A1A3B0',
                fontSize: 14,
                textAlign: 'left',
                }}>
                {transac?.pay_go_services === 1? 'Pay&Go P2P' : transac?.pay_go_services === 2? 'Paiment with card' : transac?.pay_go_services === 3? 'Found Raising' : transac?.pay_go_services === 4? 'Fill Card': transac?.pay_go_services === 5? 'reloded': transac?.pay_go_services === 6? 'banking services' : transac?.pay_go_services === 7? 'Paiment' : '' }
            </Text>
            <Text
                style={{
                fontWeight: '700',
                color: '#ffffff',
                fontSize: 16,
                textAlign: 'left',
                }}>
                {moment(transac.updated_at).fromNow()}
            </Text>
            </View>
            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <View style={{width: width / 2, justifyContent: 'center', alignItems: 'center'}}>
                <Text
                style={{
                    fontWeight: '700',
                    color: '#6BF1B9',
                    fontSize: 16,
                    textAlign: 'left',
                }}>
                +US$ {transac?.amount}
                </Text>
            </View>
            <View style={{justifyContent: 'center'}}>
                <AntDesign name="right"
                size={19}
                style={{ color: '#FB9DB9' }}
                />
            </View>
            </View>
        </View>
    </TouchableOpacity>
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

export default Section;