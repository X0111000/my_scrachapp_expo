import { View, Text } from 'react-native'
import React from 'react'
import { Link } from "expo-router"
const ComponentName = () => {
  return (
    <View>
      <Text>sign in here</Text>
      <Link href="/(auth)/signUp"><Text>Sign Up</Text></Link>
    </View>
  )
}

export default ComponentName