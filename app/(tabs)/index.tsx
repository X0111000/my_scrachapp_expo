import "@/global.css";
import { Text, View } from "react-native";
import { Link } from "expo-router";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
      <Link href="/testpage" className="mt-4 rounded bg-black p-4">
        <Text className="text-white">Go to Test Page</Text>
      </Link>
      <Link href="/(auth)/signIn" className="mt-4 rounded bg-black p-4">
        <Text className="text-white">Sign in</Text>
      </Link>
      <Link href="/(auth)/signUp" className="mt-4 rounded bg-black p-4">
        <Text className="text-white">sign up</Text>
      </Link>
      <Link href="/subscriptions/1" className="mt-4 rounded bg-black p-4">
        <Text className="text-white">View Subscription Details</Text>
      </Link>
      <Link
        className="mt-4 rounded bg-black p-4 "
        href={{
          pathname: "/subscriptions/[id]",
          params: { id: "anything" },
        }}
      >
        <Text className="text-zinc-100">your anything subscription </Text>
      </Link>
    </View>
  );
}
