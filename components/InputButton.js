import { StyleSheet, Text, View,TextInput } from 'react-native'
import React from 'react'

function InputButton({placeholder,onPress,keyboardType='default',secureTextEntry=false}) {
  return (
    <View style={styles.textInput}> 
      <TextInput placeholder={placeholder} onPress={onPress} keyboardType={keyboardType} secureTextEntry={secureTextEntry}/>
    </View>
  )
}

export default InputButton;

const styles = StyleSheet.create({
    textInput:{
        width: '100%',
        height: 48,
        backgroundColor: '#FFFFFF',
        paddingLeft: 14,
        fontSize: 16,
        borderRadius: 45,
        alignItems:'flex-start'
    }
})