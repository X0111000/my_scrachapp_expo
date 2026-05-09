import { View, Text } from 'react-native'
import React from 'react'
import { Link } from "expo-router"

const ComponentName = () => {
  return (
    <View>
      <Text>first</Text>
      <Link href="/(auth)/signIn"><Text>Sign In</Text></Link>
    </View>
  )
}

export default ComponentName