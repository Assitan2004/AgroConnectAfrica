import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Dimensions,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const { width } = Dimensions.get('window');
const DARK_GREEN = '#064E3B';

export default function CarteBancaireScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <SafeAreaView style={styles.safeArea}>
                
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <Ionicons name="chevron-back" size={24} color={DARK_GREEN} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Ma Carte</Text>
                    <TouchableOpacity style={styles.settingsBtn}>
                        <Ionicons name="settings-outline" size={24} color={DARK_GREEN} />
                    </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                    
                    {/* Carte Bancaire Virtuelle */}
                    <View style={styles.cardContainer}>
                        <LinearGradient
                            colors={[DARK_GREEN, '#022c22']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.creditCard}
                        >
                            <View style={styles.cardHeader}>
                                <Text style={styles.cardType}>PREMIUM ACCOUNT</Text>
                                <Ionicons name="wifi-outline" size={24} color="rgba(255,255,255,0.6)" style={{ transform: [{ rotate: '90deg' }] }} />
                            </View>

                            {/* Puce de la carte */}
                            <View style={styles.chipContainer}>
                                <View style={styles.chipDesign} />
                            </View>

                            <Text style={styles.cardNumber}>**** **** **** 8842</Text>

                            <View style={styles.cardFooter}>
                                <View>
                                    <Text style={styles.cardLabel}>TITULAIRE</Text>
                                    <Text style={styles.cardValue}>JEAN DUPONT</Text>
                                </View>
                                <View style={{ alignItems: 'flex-end' }}>
                                    <Text style={styles.cardLabel}>EXPIRE</Text>
                                    <Text style={styles.cardValue}>12/28</Text>
                                </View>
                            </View>
                        </LinearGradient>
                    </View>

                    {/* Actions Rapides */}
                    <View style={styles.actionRow}>
                        <TouchableOpacity style={styles.actionItem}>
                            <View style={styles.iconCircle}><Ionicons name="lock-closed" size={20} color={DARK_GREEN} /></View>
                            <Text style={styles.actionLabel}>Geler</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionItem}>
                            <View style={styles.iconCircle}><Ionicons name="eye" size={20} color={DARK_GREEN} /></View>
                            <Text style={styles.actionLabel}>Infos</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionItem}>
                            <View style={styles.iconCircle}><Ionicons name="snow" size={20} color={DARK_GREEN} /></View>
                            <Text style={styles.actionLabel}>Limites</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Solde */}
                    <View style={styles.balanceCard}>
                        <Text style={styles.balanceLabel}>Solde disponible</Text>
                        <View style={styles.amountRow}>
                            <Text style={styles.balanceAmount}>2 450 000</Text>
                            <Text style={styles.currency}>XOF</Text>
                        </View>
                    </View>

                    {/* Bouton Historique */}
                    <TouchableOpacity 
                        style={styles.historyButton}
                        onPress={() => router.push('/(finance)/historique')}
                    >
                        <Text style={styles.historyButtonText}>Historique des transactions</Text>
                        <Ionicons name="arrow-forward" size={20} color="#FFF" />
                    </TouchableOpacity>

                </ScrollView>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8FAFC' },
    safeArea: { flex: 1 },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
    },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#1E293B' },
    backBtn: { width: 44, height: 44, backgroundColor: '#FFF', borderRadius: 12, justifyContent: 'center', alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5 },
    settingsBtn: { width: 44, height: 44, backgroundColor: '#FFF', borderRadius: 12, justifyContent: 'center', alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5 },
    scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
    cardContainer: {
        width: '100%',
        height: 220,
        marginVertical: 20,
        shadowColor: DARK_GREEN,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 8,
    },
    creditCard: { flex: 1, borderRadius: 24, padding: 25, justifyContent: 'space-between' },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    cardType: { color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: '700', letterSpacing: 1 },
    chipContainer: { width: 45, height: 35, backgroundColor: '#D4AF37', borderRadius: 6, opacity: 0.8 },
    cardNumber: { color: '#FFF', fontSize: 22, fontWeight: '700', letterSpacing: 2, marginVertical: 15 },
    cardFooter: { flexDirection: 'row', justifyContent: 'space-between' },
    cardLabel: { color: 'rgba(255,255,255,0.5)', fontSize: 10, fontWeight: '700', marginBottom: 2 },
    cardValue: { color: '#FFF', fontSize: 14, fontWeight: '600' },
    actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30, paddingHorizontal: 10 },
    actionItem: { alignItems: 'center' },
    iconCircle: { width: 55, height: 55, borderRadius: 18, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', marginBottom: 8, elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5 },
    actionLabel: { fontSize: 13, fontWeight: '600', color: '#64748B' },
    balanceCard: { backgroundColor: '#FFF', padding: 25, borderRadius: 24, marginBottom: 20, borderWidth: 1, borderColor: '#F1F5F9' },
    balanceLabel: { fontSize: 14, color: '#94A3B8', fontWeight: '600', marginBottom: 5 },
    amountRow: { flexDirection: 'row', alignItems: 'baseline' },
    balanceAmount: { fontSize: 32, fontWeight: '800', color: '#0F172A', marginRight: 8 },
    currency: { fontSize: 18, fontWeight: '700', color: DARK_GREEN },
    historyButton: { backgroundColor: DARK_GREEN, height: 65, borderRadius: 20, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 12, shadowColor: DARK_GREEN, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
    historyButtonText: { color: '#FFF', fontSize: 16, fontWeight: '700' }
});