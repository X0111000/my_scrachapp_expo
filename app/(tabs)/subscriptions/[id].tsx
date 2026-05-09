import { View, Text } from 'react-native';
import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import { Link } from 'expo-router';

const SubcriptionDetails = () => {

  const { id } = useLocalSearchParams<{ id: string }>()
  return (
    <View>
      <Text>Subcription Details : {id}</Text>
      <Link href="/">go to home page</Link>
    </View>
  )
}

export default SubcriptionDetails