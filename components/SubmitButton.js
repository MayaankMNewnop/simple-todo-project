import { StyleSheet, Text, View,TouchableOpacity } from 'react-native'
import React from 'react'

function SubmitButton({title,onPress}){
  return (
    <View>
       <TouchableOpacity onPress={onPress} style={styles.button}>
            <Text style={styles.buttonText}>{title}</Text>
        </TouchableOpacity>
    </View>
  )
}

export default SubmitButton;

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#50C2C9',
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        height: 60,
        width: 350,
    },
    buttonText:{
        fontFamily: 'Poppins_500Medium',
        fontWeight: 'bold',
        fontSize: 18,
        color: '#FFFFFF',
    }
})