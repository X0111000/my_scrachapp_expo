import { Tabs } from "expo-router";
import { Image, View } from "react-native";
import { home } from "@/constans/icons";

const IconWithBackground = ({ icon, color, size, focused }) => (
  <View
    style={{
      width: size + 16,
      height: size + 16,
      justifyContent: "center",
      alignItems: "center",
      borderRadius: (size + 16) / 2,
      backgroundColor: focused ? "orange" : "transparent",
    }}
  >
    <Image
      source={icon}
      style={{ width: size, height: size, tintColor: color }}
    />
  </View>
);

const TabsLayout = () => (
  <Tabs
    screenOptions={{
      headerShown: false,

      tabBarStyle: {
        height: 70,
        marginVertical: 10,
        marginHorizontal: 10,
        borderRadius: 25,
        backgroundColor: "black",
      },
      tabBarActiveTintColor: "white",
    }}
  >
   
   
   {/*tabs for home*/}
    <Tabs.Screen
      name="index"
      options={{
        title: "Home",
        tabBarIcon: ({ color, size, focused }) => (
          <IconWithBackground
            icon={home}
            color={color}
            size={size}
            focused={focused}
          />
        ),
      }}
    />



    {/*tabs for insights*/}
    <Tabs.Screen name="insights" options={{ title: "Insights" }} />



    
    {/*tabs for settings*/}
    <Tabs.Screen name="settings" options={{ title: "Settings" }} />



    
    {/*tabs for subscriptions*/}
    <Tabs.Screen name="subcriptions" options={{ title: "Subscriptions" }} />




    
    <Tabs.Screen name="subscriptions/[id]" options={{ href: null }} />
  </Tabs>
);

export default TabsLayout;
