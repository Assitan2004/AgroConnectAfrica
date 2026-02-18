import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';

// Import de la police Space Grotesk
import {
  SpaceGrotesk_400Regular,
  SpaceGrotesk_500Medium,
  SpaceGrotesk_700Bold,
  useFonts
} from '@expo-google-fonts/space-grotesk';

const MAX_WIDTH = 500;

const COLORS = {
  primary: '#10B981', 
  primaryDark: '#059669',
  background: '#FFFFFF',
  surface: '#F8FAFC',
  text: '#1E293B',
  textMuted: '#94A3B8',
  border: '#F1F5F9',
};

export default function PaymentDetailsPage() {
  const router = useRouter();
  const { width: SCREEN_WIDTH } = useWindowDimensions();
  const CONTAINER_WIDTH = useMemo(() => Math.min(SCREEN_WIDTH, MAX_WIDTH), [SCREEN_WIDTH]);

  // Chargement de la police
  let [fontsLoaded] = useFonts({
      'SpaceGrotesk-Regular': SpaceGrotesk_400Regular,
      'SpaceGrotesk-Medium': SpaceGrotesk_500Medium,
      'SpaceGrotesk-Bold': SpaceGrotesk_700Bold,
  });

  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const handlePayment = () => {
    router.push('/marche/PaymentSuccess'); 
  };

  if (!fontsLoaded) return null;

  return (
    <View style={styles.outerContainer}>
      <StatusBar barStyle="dark-content" />
      <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
        <SafeAreaView style={styles.flex}>
          
          {/* --- HEADER --- */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
              <Ionicons name="chevron-back" size={24} color={COLORS.text} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Détails de paiement</Text>
            <View style={{ width: 45 }} />
          </View>

          {/* --- STEPPER (6/6) --- */}
          <View style={styles.stepperContainer}>
              {[1, 2, 3, 4, 5, 6].map((dot) => (
                  <View 
                      key={dot} 
                      style={[styles.stepDot, dot === 6 ? styles.stepDotActive : null]} 
                  />
              ))}
          </View>

          <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.flex}
          >
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
              
              {/* --- VIRTUAL CARD PREVIEW --- */}
              <LinearGradient
                colors={['#064E3B', '#10B981', '#34D399']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.virtualCard}
              >
                <View style={styles.cardTopRow}>
                  <View>
                    <Text style={styles.cardBrandLabel}>AGROCONNECT AFRICA</Text>
                    <Text style={styles.cardTierLabel}>Premium Farmer Portal</Text>
                  </View>
                  <MaterialCommunityIcons name="contactless-payment" size={32} color="white" style={{ opacity: 0.8 }} />
                </View>

                <View style={styles.cardMiddleRow}>
                  <Text style={styles.cardLabel}>NUMÉRO DE CARTE</Text>
                  <Text style={styles.cardNumberText}>
                    {cardNumber ? cardNumber.replace(/\d{4}(?=.)/g, '$&  ') : '••••  ••••  ••••  ••••'}
                  </Text>
                </View>

                <View style={styles.cardBottomRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cardLabel}>TITULAIRE</Text>
                    <Text style={styles.cardValueText}>{cardName.toUpperCase() || 'NOM PRÉNOM'}</Text>
                  </View>
                  <View>
                    <Text style={styles.cardLabel}>EXPIRATION</Text>
                    <Text style={styles.cardValueText}>{expiry || 'MM/YY'}</Text>
                  </View>
                </View>
              </LinearGradient>

              {/* --- FORMULAIRE --- */}
              <View style={styles.form}>
                <View style={styles.inputGroup}>
                  <View style={styles.labelRow}>
                    <Text style={styles.inputLabel}>NUMÉRO DE CARTE</Text>
                    <MaterialCommunityIcons name="credit-card" size={18} color={COLORS.textMuted} />
                  </View>
                  <TextInput
                    style={styles.input}
                    placeholder="0000 0000 0000 0000"
                    placeholderTextColor={COLORS.textMuted}
                    keyboardType="numeric"
                    maxLength={16}
                    onChangeText={setCardNumber}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>NOM SUR LA CARTE</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Jean Dupont"
                    placeholderTextColor={COLORS.textMuted}
                    onChangeText={setCardName}
                  />
                </View>

                <View style={styles.row}>
                  <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                    <Text style={styles.inputLabel}>DATE D'EXPIRATION</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="MM/YY"
                      placeholderTextColor={COLORS.textMuted}
                      keyboardType="numeric"
                      maxLength={5}
                      onChangeText={setExpiry}
                    />
                  </View>
                  <View style={[styles.inputGroup, { flex: 1, marginLeft: 10 }]}>
                    <Text style={styles.inputLabel}>CVV</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="123"
                      placeholderTextColor={COLORS.textMuted}
                      keyboardType="numeric"
                      secureTextEntry
                      maxLength={3}
                      onChangeText={setCvv}
                    />
                  </View>
                </View>

                <View style={styles.securityNotice}>
                  <Ionicons name="shield-checkmark" size={18} color={COLORS.primary} />
                  <Text style={styles.securityText}>Paiement sécurisé crypté PCI-DSS</Text>
                </View>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>

          {/* --- FOOTER --- */}
          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total de la commande</Text>
              <Text style={styles.totalValue}>235.50€</Text>
            </View>
            
            <TouchableOpacity activeOpacity={0.8} onPress={handlePayment}>
              <LinearGradient
                colors={[COLORS.primary, COLORS.primaryDark]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.payButton}
              >
                <Text style={styles.payButtonText}>Payer maintenant</Text>
                <Ionicons name="lock-closed" size={20} color="white" style={{ marginLeft: 10 }} />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  outerContainer: { flex: 1, backgroundColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center' },
  innerContainer: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
  },
  headerTitle: { fontSize: 18, fontFamily: 'SpaceGrotesk-Bold', color: COLORS.text, letterSpacing: -0.5 },
  headerBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#F8FAFC', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#F1F5F9' },
  stepperContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, paddingBottom: 10, backgroundColor: 'white' },
  stepDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#E2E8F0' },
  stepDotActive: { backgroundColor: COLORS.primary, width: 25 },
  scrollContent: { padding: 25, paddingBottom: 40 },
  virtualCard: {
    height: 200,
    borderRadius: 24,
    padding: 25,
    marginBottom: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
  },
  cardTopRow: { flexDirection: 'row', justifyContent: 'space-between' },
  cardBrandLabel: { color: 'white', fontSize: 12, fontFamily: 'SpaceGrotesk-Bold', letterSpacing: 1.5 },
  cardTierLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 10, fontFamily: 'SpaceGrotesk-Medium', marginTop: 2 },
  cardMiddleRow: { marginVertical: 25 },
  cardLabel: { color: 'rgba(255,255,255,0.5)', fontSize: 9, fontFamily: 'SpaceGrotesk-Bold', letterSpacing: 1.2 },
  cardNumberText: { color: 'white', fontSize: 20, fontFamily: 'SpaceGrotesk-Bold', marginTop: 5, letterSpacing: 3 },
  cardBottomRow: { flexDirection: 'row', alignItems: 'flex-end' },
  cardValueText: { color: 'white', fontSize: 13, fontFamily: 'SpaceGrotesk-Bold', marginTop: 4, letterSpacing: 0.5 },
  form: { flex: 1 },
  inputGroup: { marginBottom: 20 },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  inputLabel: { fontSize: 11, fontFamily: 'SpaceGrotesk-Bold', color: COLORS.text, letterSpacing: 1 },
  input: {
    height: 55,
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    paddingHorizontal: 20,
    fontSize: 15,
    fontFamily: 'SpaceGrotesk-Medium',
    color: COLORS.text,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  row: { flexDirection: 'row' },
  securityNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ECFDF5',
    padding: 12,
    borderRadius: 12,
    marginTop: 10,
  },
  securityText: { fontSize: 12, color: '#065F46', marginLeft: 8, fontFamily: 'SpaceGrotesk-Bold' },
  footer: {
    padding: 25,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  totalLabel: { fontSize: 14, fontFamily: 'SpaceGrotesk-Medium', color: COLORS.textMuted },
  totalValue: { fontSize: 22, fontFamily: 'SpaceGrotesk-Bold', color: COLORS.primary, letterSpacing: -1 },
  payButton: {
    height: 60,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  payButtonText: { color: 'white', fontSize: 17, fontFamily: 'SpaceGrotesk-Bold' }
});