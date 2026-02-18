import { Stack } from 'expo-router';

export default function FinanceLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="carte-bancaire" />
      <Stack.Screen name="historique" />
      <Stack.Screen name="modes-paiement" />
      <Stack.Screen name="paiement-mobile" />
      <Stack.Screen name="succes" />
    </Stack>
  );
}