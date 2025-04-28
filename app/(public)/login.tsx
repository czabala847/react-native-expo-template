import { router } from "expo-router"
import React from "react"
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
} from "react-native"

const LoginScreen = () => {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView>
        <Text>LoginScreen</Text>
        <TextInput placeholder="Usuario" />
        <TextInput placeholder="Password" secureTextEntry />
        <TouchableOpacity
          onPress={() => router.push("/(private)/(tabs)/home")}
        >
          <Text>Iniciar</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;
