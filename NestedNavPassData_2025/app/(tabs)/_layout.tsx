import colors from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { Tabs, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect } from "react";
import { createDrawerNavigator } from '@react-navigation/drawer';
import HomeScreen from ".";
import FamilyScreen from "./family";
import SchoolScreen from "./school";
export default function TabsLayout() {
  const { name, activity } = useLocalSearchParams(); // Retrieve passed data
  const router = useRouter();
  const Drawer = createDrawerNavigator();

  useEffect(() => {
    if (!name || !activity) {
      router.replace("/"); // Redirect to entry screen if no data
    }
  }, [name, activity]);

    return (
      <Drawer.Navigator
        screenOptions={{
          drawerActiveTintColor: colors.secondary,
          drawerInactiveTintColor: colors.mediumgrey,
          headerStyle: {
            backgroundColor: colors.secondary,
          },
          headerShadowVisible: false,
          headerTintColor: colors.darkbackground,
          drawerStyle: {
            backgroundColor: colors.lightbackground,
          },
        
          
        }}
      >
        <Drawer.Screen
          name="index"
          component = {HomeScreen}
          options={{
            headerTitle: name + "'s Home",
            drawerIcon: ({ focused, color }) => (
              <Ionicons
                name={focused ? "home-sharp" : "home-outline"}
                size={24}
                color={color}
              />
            ),
          }}
          initialParams={{ name, activity }}
        />
        <Drawer.Screen
          name="family"
          component = {FamilyScreen}
          options={{
            headerTitle: name + "'s Family",
            drawerIcon: ({ focused, color }) => (
              <Ionicons
                name={focused ? "people" : "people-outline"}
                size={24}
                color={color}
              />
            ),
          }}
          initialParams={{ name, activity }}
        />
        <Drawer.Screen
          name="school"
          component={SchoolScreen}
          options={{
            headerTitle: "School Activity: " + activity,
            drawerIcon: ({ focused, color }) => (
              <Ionicons
                name={focused ? "school" : "school-outline"}
                size={24}
                color={color}
              />
            ),
          }}
          initialParams={{ name, activity }}
        />
      </Drawer.Navigator>
    );
  
}
