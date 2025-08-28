import useAppStore from "@/src/common/infrastructure/store/zustand/useAppStore"
import { AppButton } from "@/src/common/presentation/components"
import React from "react"
import { Text, View } from "react-native"

const HomeScreen = () => {
  const userLogged = useAppStore((state) => state.auth.user);
  const logout = useAppStore((state) => state.auth.logout);

  return (
    <View className="flex-1 bg-red-400 md:bg-yellow-400">
      <Text className="text-xl font-bold text-center md:text-4xl">
        HomeScreen
      </Text>
      <Text>{userLogged}</Text>
      <Text>{process.env.NODE_ENV}</Text>
      <AppButton onPress={() => logout()}>Cerrar sesión</AppButton>
    </View>
  );
};

export default HomeScreen;
