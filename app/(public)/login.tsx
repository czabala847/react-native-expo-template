import useAppStore from "@/src/common/infrastructure/store/zustand/useAppStore"
import { AppButton, AppTextInput } from "@/src/common/presentation/components"
import { router } from "expo-router"
import React from "react"
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from "react-native"

const LoginScreen = () => {
  const login = useAppStore((state) => state.auth.login);

  const { height } = useWindowDimensions();

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView className="flex-1">
        <View
          style={{ minHeight: height }}
          className="w-full items-center justify-center px-4 md:px-0 flex-row"
        >
          <View className="bg-primary hidden md:flex md:flex-1 md:h-full items-center justify-center">
            <Text>Logo</Text>
          </View>
          <View className="flex-1 items-center md:px-8">
            <Text>Portal clientes</Text>
            <Text className="text-3xl font-bold text-center mb-4">
              Iniciar sesión
            </Text>
            <Text>Por favor ingrese sus datos de acceso</Text>

            <View className="w-full my-8">
              <AppTextInput icon="user" placeholder="Usuario" />

              <AppTextInput
                icon="lock"
                secureTextEntry
                placeholder="Contraseña"
              />

              <AppButton
                onPress={() => {
                  login("Admin");
                  router.push("/(private)/(tabs)/home");
                }}
              >
                Iniciar sesión
              </AppButton>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;
