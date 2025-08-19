import { StyleSheet, Image, View,Text } from 'react-native'
import React from 'react'
import SubmitButton from '../components/SubmitButton';

function SplashScreen({navigation}) {
    function handleGetStarted() {
        navigation.navigate('Registrations');
    }

  return (
    <View style={styles.mainContainer}>
      <View style={styles.subContainer}>
        <View style={styles.imageSection}><Image source={require('../assets/background_image_splashscreen.png')}/></View>
        <View style={styles.textSection}>
            <View><Text style={styles.textHeader}>Gets things with TODs</Text></View>
            <View><Text style={styles.text}>Lorem ipsum dolor sit amet consectetur. Eget sit nec et euismod. Consequat urna quam felis interdum quisque. Malesuada adipiscing tristique ut eget sed.</Text></View>
        </View>
        <View style={styles.buttonSection}>
            <SubmitButton title={'Get Started'} onPress={handleGetStarted}/>
        </View>
      </View>
    </View>
  )
}

export default SplashScreen;

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
    },
    subContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    imageSection: {
        width: '100%',
        alignItems: 'center',
        justifyContent: 'flex-start',
        marginTop: 80,
    },
    textSection: {
        width: '50%',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 60,
        marginBottom: 50,
    },
    textHeader: {
        fontFamily: 'Poppins',
        fontSize: 18,
        color: '#00000CC',
        textAlign: 'center',
        marginBottom: 10,
        fontWeight: '900',
        marginBottom: 20,
    },
    text:{
        fontFamily: 'Poppins',
        fontSize: 13,
        color: '#3B3B3B',
        textAlign: 'center',
        marginBottom: 20,
        fontWeight: 400,
        lineHeight: 20,
    },
    buttonSection: {
        width: '80%',
        alignItems: 'center',
        justifyContent: 'center',
    },
})