import { Tabs } from "expo-router";

export default function TabLayout() {
  return(
    <Tabs
    screenOptions={{
      headerShown: false,
      headerStyle: {
        backgroundColor: "#006eff"
      },
    headerTintColor: "#fff",
    headerTitleStyle: {
      fontWeight: "bold"
    }
  }}
  >
    <Tabs.Screen
    name = "index"
    options={{
      title: "Home"
    }}
    />

    <Tabs.Screen
    name = "explore"
    options={{
      title: "Perfil"
    }}
    />
    <Tabs.Screen 
    name = "explore1"
    options={{
      title: "Histórico"
    }}
    />

    </Tabs>
  );
}

