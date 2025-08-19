import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import SubmitButton from '../components/SubmitButton';
import InputButton from '../components/InputButton';
import LoginScreen from '../screens/LoginScreen';

function Registration({navigation}){

    function handleSignin() {
        navigation.navigate('LoginScreen');
    }
    function handleRegister() {
        navigation.navigate('LoginScreen');
    }
  return (
    <View style={styles.mainContainer}>
        <View style={styles.textBox}>
            <Text style={styles.text1}>Welcome to Onboard!</Text>
            <Text style={styles.text2}>Let me help to meet our tasks</Text>
        </View>
        <View style={styles.inputBoxes}>
            <InputButton placeholder={'Enter your full name'}/>
            <InputButton placeholder={'Enter your Email'} keyboardType={'email-address'}/>
            <InputButton placeholder={'Enter Password'} secureTextEntry={true}/>
            <InputButton placeholder={'Confirm Password'}/>  
        </View>
        <View style={styles.submitButton}>
            <View><SubmitButton title='Register' onPress={handleRegister} /></View>
            <View style={styles.otherOption}>
                <Text>Already have an account?</Text>
                <TouchableOpacity onPress={handleSignin}><Text style={{color:'#50C2C9'}}>Sign in</Text></TouchableOpacity>
            </View>
        </View>
    </View>
  )
}

export default Registration;

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        marginTop: 50,
    },
    textBox: {
        flex: 1,
        paddingHorizontal: 20,
        marginTop: 150,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    text1: {
        fontSize: 18,
        fontWeight: 900,
        color: '#333',
        fontFamily: 'Poppins',
        marginBottom: 20,
    },
    text2:{
        fontFamily: 'Poppins',
        fontSize: 13,
        fontWeight: '400',
        width: '40%',
        textAlign: 'center',
    },
    inputBoxes: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 25,
        marginLeft: 20,
        marginRight: 20,
        marginTop: 30,
    },
    submitButton: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 25,
    },
    otherOption: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 5,
    },
})