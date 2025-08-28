import useAppStore from '@/src/common/infrastructure/store/zustand/useAppStore'
import { Redirect, Stack } from "expo-router"
import React from "react"

const PrivateLayout = () => {

  const user = useAppStore(state => state.auth.user);

  if (!user) {
    return <Redirect href="/(public)/login" />;
  }

  //TODO: En web no usar tabs

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="product/[id]" />
      {/* <Stack.Screen name="cart" /> */}
      {/* <Stack.Screen name="checkout" /> */}
    </Stack>
  );
};

export default PrivateLayout;
