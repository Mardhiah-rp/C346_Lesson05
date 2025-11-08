import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ToastAndroid } from 'react-native';
import { Picker } from '@react-native-picker/picker';


export default function App() {

    const [userType, setUserType] = useState(""); // default choice
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        const correctPassword = '123';     // the password to check
        let message = 'Error! Wrong Password!';  // default message
        // Compare the user's password with the correct one
        if (password === correctPassword) {
            message = 'Welcome ' + userType + ' ' + userName;
        }

        // Show the result in a Toast
        ToastAndroid.show(message, ToastAndroid.SHORT);
    };


    return (
        <View style={styles.container}>

            {/* Exercise 1B: User Type Picker */}
            <Text style={styles.label}>User Type:</Text>
            <Picker
                selectedValue={userType}
                onValueChange={(value) => setUserType(value)}
                style={styles.picker}
            >
                <Picker.Item label="Admin" value="Admin" />
                <Picker.Item label="Guest" value="Guest" />
            </Picker>

            {/* Exercise 1G: User Name Field */}
            <Text style={styles.label}>User Name:</Text>
            <TextInput
                style={styles.input}
                value={userName}
                onChangeText={setUserName}
                placeholder="Enter user name"
            />

            {/* Exercise 1A: Password Field */}
            <Text style={styles.label}>Password:</Text>
            <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="Enter password"
                secureTextEntry={true}
            />

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>LOG IN</Text>
            </TouchableOpacity>

            <StatusBar style="auto" />
        </View>
    );
}

// Styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'left',
        paddingHorizontal: 20,
    },
    label: {
        fontSize: 18,
        marginTop: 60,
    },
    picker: {
        height: 50,
        backgroundColor: "#eee",
        borderRadius: 6,
        marginBottom: 5
    },
    input: {
        borderWidth: 1,
        borderColor: '#888',
        borderRadius: 6,
        paddingHorizontal: 10,
        height: 40,
        marginVertical: 8,
    },
    button: {
        marginTop: 20,
        backgroundColor: "#007bff",
        paddingVertical: 12,
        borderRadius: 6,
        alignItems: 'center',
    },
    buttonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
    }
});
