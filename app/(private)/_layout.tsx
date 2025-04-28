import { Redirect, Stack } from "expo-router"
import React from "react"

const AUTH_STATUS: string = "authenticated";

const PrivateLayout = () => {
  if (AUTH_STATUS === "no-authenticated") {
    return <Redirect href="/(public)/login" />;
  }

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
