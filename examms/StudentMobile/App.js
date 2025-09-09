import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

function HomeScreen({ navigation }) {
  return (
    <View style={styles.center}>
      <Text>Home Screen</Text>
      <Button
        title="Go to Form"
        onPress={() => navigation.navigate('Form')}
      />
    </View>
  );
}

// ...existing code...
function FormScreen({ navigation }) {
  const [studentId, setStudentId] = React.useState('');
  const [fullName, setFullName] = React.useState('');
  const [course, setCourse] = React.useState('');
  const [yearLevel, setYearLevel] = React.useState('');

  const handleSubmit = () => {
    alert('Form submitted!');
    navigation.goBack(); // Go back to Home after submit
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Record Form</Text>
      <TextInput
        style={styles.input}
        placeholder="Student ID"
        value={studentId}
        onChangeText={setStudentId}
      />
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={fullName}
        onChangeText={setFullName}
      />
      <TextInput
        style={styles.input}
        placeholder="Course"
        value={course}
        onChangeText={setCourse}
      />
      <TextInput
        style={styles.input}
        placeholder="Year Level"
        value={yearLevel}
        onChangeText={setYearLevel}
        keyboardType="numeric"
      />
      <Button title="Submit" onPress={handleSubmit} />
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}
// ...existing code...

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Form" component={FormScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 15,
    padding: 10,
    borderRadius: 5,
  },
});