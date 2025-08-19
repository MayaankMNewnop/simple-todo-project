import { StyleSheet, Text, View,Image,TouchableOpacity} from 'react-native'
import { Dimensions } from 'react-native'

import React from 'react'
import InputButton from '../components/InputButton';
import SubmitButton from '../components/SubmitButton';

const { width, height } = Dimensions.get('window');
//console.log("Width: ", width, "Height: ", height);
function LoginScreen({navigation}){

    function handleSignUp(){
        navigation.navigate('Registrations')
    }

    function handleLogin(){
        navigation.navigate('Dashboard')
    }

  return (
    <View style={styles.mainContainer}>
        <View style={styles.header}><Text style={styles.headerText}>Welcome Back</Text></View>
        <View style ={styles.imageBox}><Image source={require('../assets/background_image_loginScreen.png')}/></View>
        <View style={styles.inputBoxes}>
            <InputButton placeholder={'Enter your Email'} onPress={()=>{}} keyboardType='email-address'/>
            <InputButton placeholder={'Enter Password'} onPress={()=>{}} secureTextEntry={true}/>
        </View>
        <View style={styles.forgotPassword}><Text style={{color:'#50C2C9'}}>Forgot Password?</Text></View>
        <View style={styles.submitButton}>
            <SubmitButton title='Login' onPress={handleLogin}/>
        </View>
        <View style={styles.signupBox}>
            <Text>Already have an account ?</Text>
            <TouchableOpacity onPress={handleSignUp}><Text style={{color:'#50C2C9'}}>Sign Up</Text></TouchableOpacity>
        </View>
    </View>
  )
}

export default LoginScreen;

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: height * 0.2,
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        justifyContent: 'center',
        paddingBottom: 15,
    },
    headerText:{
        fontFamily: 'Poppins',
        fontWeight: '700',
        fontSize: 18,
    },
    imageBox:{
        width: width * 0.50,
        height: height * 0.18,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 20,
        paddingTop: 20,
    },
    inputBoxes:{
        width: width * 0.82,
        height: height * 0.13,
        gap: 20,
        marginTop: 50,
        marginBottom: 50,
    },
    forgotPassword:{
        width: width * 0.82,
        alignItems: 'center',
        marginBottom: 45,
        marginTop: 24,
    },
    submitButton:{
        width: width * 0.82,
        height: height * 0.13,
        marginBottom: -25,
    },
    signupBox:{
        flexDirection: 'row',
        width: width * 0.45,
        alignItems: 'center',
        gap: 6,
    },
})