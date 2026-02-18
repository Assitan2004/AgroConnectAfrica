import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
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
  secondary: '#34D399',
  accent: '#2DD4BF', 
  background: '#FFFFFF',
  surface: '#F8FAFC',
  text: '#1E293B',
  textMuted: '#64748B',
  border: '#F1F5F9',
};

export default function PaymentSuccessPage() {
  const router = useRouter();
  const { width: SCREEN_WIDTH } = useWindowDimensions();
  const CONTAINER_WIDTH = Math.min(SCREEN_WIDTH, MAX_WIDTH);

  // Chargement de la police
  let [fontsLoaded] = useFonts({
      'SpaceGrotesk-Regular': SpaceGrotesk_400Regular,
      'SpaceGrotesk-Medium': SpaceGrotesk_500Medium,
      'SpaceGrotesk-Bold': SpaceGrotesk_700Bold,
  });

  if (!fontsLoaded) return null;

  return (
    <View style={styles.outerContainer}>
      <StatusBar barStyle="dark-content" />
      <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
        <SafeAreaView style={styles.flex}>
          
          {/* --- HEADER --- */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.replace('/(tabs)')} style={styles.closeBtn}>
              <Ionicons name="close" size={24} color={COLORS.text} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>DÉTAILS DE LA TRANSACTION</Text>
            <View style={{ width: 44 }} />
          </View>

          <View style={styles.content}>
            {/* --- SUCCESS ICON --- */}
            <View style={styles.successIconWrapper}>
              <LinearGradient
                colors={[COLORS.primary, COLORS.secondary]}
                style={styles.successIconCircle}
              >
                <Ionicons name="checkmark" size={42} color="white" />
              </LinearGradient>
            </View>

            {/* --- TITLE & MESSAGE --- */}
            <Text style={styles.title}>Paiement Réussi !</Text>
            <Text style={styles.subTitle}>
              Votre commande a été validée. AgroConnect prépare vos produits pour une livraison rapide.
            </Text>

            {/* --- TRANSACTION CARD (Bento Style) --- */}
            <View style={styles.transactionCard}>
              <Text style={styles.investLabel}>MONTANT TOTAL PAYÉ</Text>
              <Text style={styles.investAmount}>235.50€</Text>
              
              <View style={styles.detailsList}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>ID Transaction</Text>
                  <View style={styles.idValueRow}>
                    <Text style={styles.detailValueBold}>#AG-98234-TX</Text>
                    <Feather name="copy" size={14} color={COLORS.textMuted} style={{ marginLeft: 6 }} />
                  </View>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Date</Text>
                  <Text style={styles.detailValue}>04 Fév 2026, 18:45 GMT</Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Type d'achat</Text>
                  <View style={styles.assetRow}>
                    <View style={styles.assetDot} />
                    <Text style={styles.detailValue}>Produits & Intrants</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* --- ILLUSTRATION --- */}
            <Image 
              source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2329/2329532.png' }} 
              style={styles.illustration}
              resizeMode="contain"
            />
          </View>

          {/* --- FOOTER ACTIONS --- */}
          <View style={styles.footer}>
            <TouchableOpacity activeOpacity={0.8} style={styles.btnShadow}>
              <LinearGradient
                colors={['#42E695', '#3BB2B8']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.primaryBtn}
              >
                <MaterialCommunityIcons name="file-document-outline" size={20} color="white" />
                <Text style={styles.primaryBtnText}>Télécharger le reçu</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity 
                activeOpacity={0.7} 
                style={styles.secondaryBtn}
                onPress={() => router.replace('/(tabs)')} 
            >
              <MaterialCommunityIcons name="view-dashboard-outline" size={20} color={COLORS.text} />
              <Text style={styles.secondaryBtnText}>Retour au tableau de bord</Text>
            </TouchableOpacity>

            <View style={styles.securityBadge}>
              <Ionicons name="shield-checkmark" size={16} color={COLORS.primary} />
              <Text style={styles.securityText}>Sécurisé par AgroConnect AI Guardian</Text>
            </View>
          </View>

        </SafeAreaView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  outerContainer: { flex: 1, backgroundColor: '#E2E8F0', alignItems: 'center' },
  innerContainer: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerTitle: { fontSize: 11, fontFamily: 'SpaceGrotesk-Bold', color: COLORS.textMuted, letterSpacing: 1.5 },
  closeBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center' },
  
  content: { flex: 1, alignItems: 'center', paddingHorizontal: 30 },
  successIconWrapper: { marginTop: 10, marginBottom: 20 },
  successIconCircle: { 
    width: 80, 
    height: 80, 
    borderRadius: 40, 
    justifyContent: 'center', 
    alignItems: 'center',
    elevation: 10,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.3,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 }
  },
  title: { fontSize: 28, fontFamily: 'SpaceGrotesk-Bold', color: COLORS.text, marginBottom: 10, letterSpacing: -0.5 },
  subTitle: { fontSize: 14, fontFamily: 'SpaceGrotesk-Regular', color: COLORS.textMuted, textAlign: 'center', lineHeight: 20 },

  transactionCard: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 22,
    marginTop: 30,
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 15,
  },
  investLabel: { fontSize: 10, fontFamily: 'SpaceGrotesk-Bold', color: COLORS.primary, textAlign: 'center', letterSpacing: 1.5 },
  investAmount: { fontSize: 38, fontFamily: 'SpaceGrotesk-Bold', color: COLORS.text, textAlign: 'center', marginTop: 5, letterSpacing: -1.5 },
  detailsList: { marginTop: 20, borderTopWidth: 1, borderTopColor: COLORS.border, paddingTop: 15 },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  detailLabel: { color: COLORS.textMuted, fontSize: 13, fontFamily: 'SpaceGrotesk-Medium' },
  detailValue: { color: COLORS.text, fontSize: 13, fontFamily: 'SpaceGrotesk-Bold' },
  detailValueBold: { color: COLORS.text, fontSize: 13, fontFamily: 'SpaceGrotesk-Bold' },
  idValueRow: { flexDirection: 'row', alignItems: 'center' },
  assetRow: { flexDirection: 'row', alignItems: 'center' },
  assetDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary, marginRight: 8 },

  illustration: { width: 140, height: 100, marginTop: 20, opacity: 0.5 },

  footer: { padding: 25, paddingBottom: 30 },
  btnShadow: { elevation: 8, shadowColor: COLORS.primary, shadowOpacity: 0.2, shadowRadius: 10 },
  primaryBtn: { 
    height: 60, 
    borderRadius: 20, 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center',
    gap: 10
  },
  primaryBtnText: { color: 'white', fontSize: 16, fontFamily: 'SpaceGrotesk-Bold' },
  secondaryBtn: { 
    height: 60, 
    borderRadius: 20, 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center',
    gap: 10,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    marginTop: 15
  },
  secondaryBtnText: { color: COLORS.text, fontSize: 16, fontFamily: 'SpaceGrotesk-Bold' },
  securityBadge: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginTop: 20,
    backgroundColor: '#ECFDF5',
    paddingVertical: 12,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#D1FAE5'
  },
  securityText: { fontSize: 11, color: COLORS.primary, marginLeft: 8, fontFamily: 'SpaceGrotesk-Bold' },
});