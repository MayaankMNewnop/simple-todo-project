import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Image, View } from 'react-native';
import SplashScreen from './screens/SplashScreen';
import Registrations from './screens/Registration';
import LoginScreen from './screens/LoginScreen';
import Dashboard from './screens/DashBoard'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

const Stack = createNativeStackNavigator();

export default function App() {
  
  return (
    <>
    <StatusBar style='dark'/>
    <View style={styles.mainContainer}>
      <Image source={require('./assets/background_image1.png')} style={{position:'absolute',top:0,left:0}} />
      <NavigationContainer>
        <Stack.Navigator screenOptions={{animation: 'slide_from_right', animationDuration: 300}}>
          <Stack.Screen name="Splash" component={SplashScreen} options={{headerShown: false, contentStyle:{backgroundColor:'transparent'}}}/>
          <Stack.Screen name='Registrations' component={Registrations} options={{headerShown: false, contentStyle:{backgroundColor:'transparent'}}}/>
          <Stack.Screen name='LoginScreen' component={LoginScreen} options={{headerShown: false, contentStyle:{backgroundColor:'transparent'}}}/>
          <Stack.Screen name='Dashboard' component={Dashboard} options={{headerShown: false, contentStyle:{backgroundColor:'transparent'}}}/>
        </Stack.Navigator>
      </NavigationContainer>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#F0F4F3',
  },
});
