import {StyleSheet, Text, View, Image} from 'react-native';
import React from 'react';

const Flexbox = () => {
  return (
    <>
      <View style={styles.container}>
        <View style={styles.redcontainer}>
          <View style={styles.blackbox} />
          <View style={styles.whitebox} />
          <View style={styles.yellowbox} />
        </View>

        <View style={styles.middlecontainer}>
          <Image source={require('./assets/unklab.png')}
          style={styles.Image}
          resizeMode='contain'/>

        </View>
        <View style={styles.bluecontainer}>
          <View style={styles.blackbox1} />
          <View style={styles.greenbox} />
          <View style={styles.purplebox} />
        </View>
      </View>
    </>
  );
};

export default Flexbox;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  redcontainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'red',
    alignItems: 'center',
  },
  middlecontainer: {
    flex: 3,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  bluecontainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'blue',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  blackbox: {
    width: 80,
    height: 80,
    backgroundColor: 'black',
    marginLeft: 10,
  },
  whitebox: {
    width: 80,
    height: 80,
    marginLeft: 20,
    backgroundColor: 'white',
  },
  yellowbox: {
    width: 80,
    height: 80,
    marginLeft: 20,
    backgroundColor: 'yellow',
  },
  blackbox1: {
    width: 80,
    height: 80,
    marginLeft: 20,
    backgroundColor: 'black',
  },
  greenbox: {
    width: 80,
    height: 80,
    marginLeft: 20,
    backgroundColor: 'green',
  },
  purplebox: {
    width: 80,
    height: 80,
    marginLeft: 20,
    backgroundColor: 'purple',
  },
  Image: {
    width: 400,
    height: 150,

  }
});
