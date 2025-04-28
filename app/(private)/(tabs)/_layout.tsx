import { Tabs } from "expo-router"
import React from "react"

const TabsLayout = () => {
  return (
    <Tabs>
      <Tabs.Screen name="home/index" options={{ title: "Home" }} />
      <Tabs.Screen name="categories/index" options={{ title: "Categories" }} />
      <Tabs.Screen name="notifications/index" options={{ title: "Notifications" }} />
      <Tabs.Screen name="settings/index" options={{ title: "Settings" }} />
    </Tabs>
  );
};

export default TabsLayout;
