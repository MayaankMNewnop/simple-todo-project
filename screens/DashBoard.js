import React from 'react';
import { StyleSheet, View, Image, Text, TouchableOpacity,ScrollView } from 'react-native';

const tasks = [
  'Learning Programming by 12PM',
  'Learn how to cook by 1PM',
  'Learn how to play at 2PM',
  'Have lunch at 4PM',
  'Going to travel 6PM',
];


export default function Dashboard() {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.headerSection}>
        <Image source={require('../assets/backgroundimage_dashboardcircle.png')} style={styles.circleBg} />
        <View style={styles.profileCircle}>
          <Image source={require('../assets/dashboard_profile_pic.png')} style={styles.profileImg} />
        </View>
        <Text style={styles.nameText}>Welcome Jeegar goyani</Text>
      </View>

      <View style={styles.clockContainer}>
        <Text style={styles.greeting}>Good Afternoon</Text>
        <Image source={require('../assets/dashboard_clock.png')} style={styles.clockImg} />
      </View>

      <Text style={styles.taskTitle}>Task list</Text>

      <View style={styles.taskBox}>
        <View style={styles.taskHeader}>
          <Text style={styles.dailyTask}>Daily Task</Text>
          <TouchableOpacity>
            <Text style={styles.addTask}>+</Text>
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.taskList} contentContainerStyle={{paddingBottom: 8}}>
          {tasks.map((task, idx) => (
            <View style={styles.taskItem} key={idx}>
              <View style={[styles.checkbox, idx === 0 && styles.checked]}>
                {idx === 0 && <View style={styles.checkboxInner} />}
              </View>
              <Text style={styles.taskText}>{task}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#F0F4F3',
    alignItems: 'center',
  },
  headerSection: {
    width: 430,
    height: 270,
    backgroundColor: '#44cfd0',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 18,
  },
  circleBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    resizeMode: 'contain',
  },
  profileCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    overflow: 'hidden',
  },
  profileImg: {
    width: 100,
    height: 100,
    borderRadius: 42.5,
    resizeMode: 'cover',
  },
  nameText: {
    fontFamily: 'Poppins',
    fontWeight: 'bold',
    fontSize: 18,
    color: '#fff',
    marginBottom: 7,
  },
  clockContainer: {
   alignItems: 'center',
   justifyContent: 'center',
   width: 370,
   marginTop: 8,
   marginBottom: 10,
   gap: 10,
  },
  clockImg: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
    marginBottom: 25,
    marginLeft: 10,
  },
  greeting: {
    fontSize: 12,
    color: '#282828',
    textAlign: 'right',
    marginLeft: 50,
    marginRight: 10,
    fontFamily: 'Poppins',
    fontWeight: 'bold',
    alignSelf: 'flex-end',
  },
  taskTitle: {
    fontWeight: 'bold',
    fontSize: 17,
    color: '#282828',
    marginLeft: 20,
    alignSelf: 'flex-start',
    marginBottom: 15,
  },
  taskBox: {
    marginTop: 10,
    width: 370,
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
    elevation: 5,
    alignSelf: 'center',
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    alignItems: 'center',
  },
  dailyTask: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#222',
  },
  addTask: {
    fontSize: 21,
    color: '#44cfd0',
    fontWeight: 'bold',
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  checkbox: {
    width: 17,
    height: 17,
    borderWidth: 2,
    borderColor: '#282828',
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxInner: {
    width: 12,
    height: 12,
    backgroundColor: '#50C2C9',
  },
  taskText: {
    fontSize: 14,
    color: '#222',
  },
  taskList:{
    maxHeight: 130,
  }
});
