import { Stack } from "expo-router"
import React from "react"

const PublicLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShadowVisible: false,
        headerShown: false
      }}
    >
      <Stack.Screen name="login" />
    </Stack>
  );
};

export default PublicLayout;
