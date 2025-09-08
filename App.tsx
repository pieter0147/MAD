import React from 'react';
import {StyleSheet, Text, View, Image} from 'react-native';

//komponen fungsi yang return JSX
const App = () => {
  return (
    // JSX
    <View>
      <View style={styles.redbox}>
        <Text style={styles.title}>My Profile</Text>
        <View style={styles.profile}>
      <Image
          source={require('./assets/marco.jpeg')}
          style={styles.Image}
        />
      <Text style={styles.name}>Pieter, Marcovan Filippo Leanro</Text>
      <Text style={styles.info}>NIM: 105022310094</Text>
      <Text style={styles.info}>Registration Num: S22310444</Text>
      <Text style={styles.info}>Age: 20</Text>
      <Text style={styles.info}>Subject: MAD</Text>
      <Text style={styles.info}>Major: Informatika</Text>
      <Text style={styles.info}>Hobby: Basket</Text>
      <Text style={styles.info}>Dreams: Boxer</Text>
      </View>
      </View>
    </View>
  );
};

export default App;
const styles = StyleSheet.create({
  title: {
    backgroundColor: 'black',
    color: 'white',
    fontSize: 25,
    textAlign: 'center',
    margin: 20,
    fontWeight: '500',
    borderRadius: 10,
  },

  redbox: {
    backgroundColor: "#E5E0D9",
    borderColor: 'black',
    borderWidth: 5,
    padding: 15,
    margin: 10,
    borderRadius: 20,
    alignItems: 'center'
  },
  
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 10
  },

  info: {
    fontSize: 18,
    color: "#000000ff",
    marginBottom: 5
  },
  Image: {
    width: 200,
    height: 250,
    borderWidth: 3,
    borderColor: "#000000ff",
    marginBottom: 10,
  },
});
