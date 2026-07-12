import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import LoginScreen      from './src/screens/Login';
import RegisterScreen   from './src/screens/Register';
import ForgotPasswordScreen from './src/screens/ForgotPassword';
import ResetPasswordScreen  from './src/screens/ResetPassword';
import HomeScreen       from './src/screens/Home';
import CameraScreen     from './src/screens/Camera';
import PreviewScreen    from './src/screens/Preview';
import ResultScreen     from './src/screens/Result';
import AppointmentScreen from './src/screens/Appointment';
import HistoryScreen    from './src/screens/History';
import ProfileScreen    from './src/screens/Profile';

import { AuthProvider, useAuth } from './src/context/AuthContext';

const Stack = createStackNavigator();

function RootNavigator() {
    const { isAuthenticated, loading, user } = useAuth();

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
                <ActivityIndicator size="large" color="#007AFF" />
            </View>
        );
    }

    return (
        <Stack.Navigator 
            initialRouteName={isAuthenticated ? "Home" : "Login"} 
            screenOptions={{ headerShown: false }}
        >
            {!isAuthenticated ? (
                <>
                    <Stack.Screen name="Login" component={LoginScreen} />
                    <Stack.Screen name="Register" component={RegisterScreen} />
                    <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
                    <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
                </>
            ) : (
                <>
                    <Stack.Screen 
                        name="Home" 
                        component={HomeScreen} 
                        initialParams={{ 
                            role: user?.role || 'User', 
                            email: user?.email || '', 
                            fullName: user?.full_name || '', 
                            userId: user?.id || '' 
                        }} 
                    />
                    <Stack.Screen name="Camera"      component={CameraScreen} />
                    <Stack.Screen name="Preview"     component={PreviewScreen} />
                    <Stack.Screen name="Result"      component={ResultScreen} />
                    <Stack.Screen name="Appointment" component={AppointmentScreen} />
                    <Stack.Screen name="History"     component={HistoryScreen} />
                    <Stack.Screen name="Profile"     component={ProfileScreen} />
                </>
            )}
        </Stack.Navigator>
    );
}

export default function App() {
    return (
        <SafeAreaProvider>
            <AuthProvider>
                <NavigationContainer>
                    <StatusBar style="auto" />
                    <RootNavigator />
                </NavigationContainer>
            </AuthProvider>
        </SafeAreaProvider>
    );
}
