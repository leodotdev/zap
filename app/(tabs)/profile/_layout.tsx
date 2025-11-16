import { Stack } from 'expo-router';

export default function ProfileLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Profile',
          headerLargeTitle: true,
        }}
      />
      <Stack.Screen
        name="orders"
        options={{
          title: 'Orders',
          headerLargeTitle: true,
        }}
      />
    </Stack>
  );
}
