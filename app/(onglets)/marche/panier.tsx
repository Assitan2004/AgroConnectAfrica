import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Image,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    useWindowDimensions
} from 'react-native';

// Import de la police Inter
import {
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    useFonts
} from '@expo-google-fonts/inter';

const MAX_WIDTH = 500;

const COLORS = {
    primary: '#10B981',
    primaryDark: '#059669',
    background: '#F8FAFC',
    card: '#FFFFFF',
    text: '#1E293B',
    textMuted: '#94A3B8',
    border: '#F1F5F9',
};

export default function OrderSummaryPage() {
    const router = useRouter();
    const { width: SCREEN_WIDTH } = useWindowDimensions();
    const CONTAINER_WIDTH = SCREEN_WIDTH > MAX_WIDTH ? MAX_WIDTH : SCREEN_WIDTH;

    // Chargement de la police Inter
    let [fontsLoaded] = useFonts({
        'Inter-Regular': Inter_400Regular,
        'Inter-Medium': Inter_500Medium,
        'Inter-SemiBold': Inter_600SemiBold,
        'Inter-Bold': Inter_700Bold,
    });

    const [items, setItems] = useState([
        { id: '1', name: 'Organic Fertilizer (50kg)', price: 45.00, qty: 2, image: require('../../../assets/images/i1.jpg') },
        { id: '2', name: 'Cassava Seedlings', price: 120.00, qty: 1, image: require('../../../assets/images/i2.jpg'), detail: '(x100)' },
    ]);

    const subtotal = items.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const tax = subtotal * 0.05;
    const logistics = 15.00;
    const total = subtotal + tax + logistics;

    if (!fontsLoaded) return null;

    return (
        <View style={styles.outerContainer}>
            <StatusBar barStyle="dark-content" />
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                <SafeAreaView style={{ flex: 1 }}>
                    
                    {/* Header */}
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
                            <Feather name="chevron-left" size={24} color="black" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>Résumé de commande</Text>
                        <TouchableOpacity style={styles.iconBtn}>
                            <Feather name="trash-2" size={20} color="#EF4444" />
                        </TouchableOpacity>
                    </View>

                    {/* Progress Stepper */}
                    <View style={styles.stepperContainer}>
                        {[1, 2, 3, 4, 5, 6].map((step) => (
                            <View key={step} style={styles.stepWrapper}>
                                <View style={[styles.stepDot, step <= 5 ? styles.stepDotActive : null]} />
                                {step < 6 && <View style={[styles.stepLine, step < 5 ? styles.stepLineActive : null]} />}
                            </View>
                        ))}
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                        
                        {/* Section Items */}
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>Articles sélectionnés</Text>
                            <TouchableOpacity onPress={() => router.push('/marche')}>
                                <Text style={styles.addMoreText}>Ajouter plus</Text>
                            </TouchableOpacity>
                        </View>

                        {items.map((item) => (
                            <View key={item.id} style={styles.productCard}>
                                <Image source={item.image} style={styles.productImage} />
                                <View style={styles.productDetails}>
                                    <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
                                    <Text style={styles.productPrice}>{item.price.toFixed(2)}€ {item.detail}</Text>
                                    
                                    <View style={styles.qtySelector}>
                                        <TouchableOpacity style={styles.qtyBtn}>
                                            <Feather name="minus" size={16} color={COLORS.text} />
                                        </TouchableOpacity>
                                        <Text style={styles.qtyText}>{item.qty}</Text>
                                        <TouchableOpacity style={[styles.qtyBtn, {backgroundColor: COLORS.primary}]}>
                                            <Feather name="plus" size={16} color="white" />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                        ))}

                        {/* Section Logistique */}
                        <Text style={styles.sectionTitleSpaced}>Logistique & Livraison</Text>
                        <View style={styles.logisticsCard}>
                            <View style={styles.deliveryIconBg}>
                                <MaterialCommunityIcons name="truck-delivery-outline" size={24} color={COLORS.primary} />
                            </View>
                            <View style={{flex: 1, marginLeft: 12}}>
                                <Text style={styles.deliveryTitle}>Livraison Standard</Text>
                                <Text style={styles.deliverySub}>Arrivée estimée : 2-3 jours</Text>
                            </View>
                            <Text style={styles.deliveryPrice}>{logistics.toFixed(2)}€</Text>
                        </View>

                    </ScrollView>

                    {/* Bottom Checkout Card */}
                    <View style={styles.checkoutCard}>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Sous-total</Text>
                            <Text style={styles.summaryValue}>{subtotal.toFixed(2)}€</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <View style={styles.labelWithInfo}>
                                <Text style={styles.summaryLabel}>Taxe (TVA 5%)</Text>
                                <Ionicons name="information-circle-outline" size={14} color={COLORS.textMuted} style={{marginLeft: 4}} />
                            </View>
                            <Text style={styles.summaryValue}>{tax.toFixed(2)}€</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Frais logistiques</Text>
                            <Text style={styles.summaryValue}>{logistics.toFixed(2)}€</Text>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.totalRow}>
                            <Text style={styles.totalLabel}>Montant Total</Text>
                            <Text style={styles.totalPrice}>{total.toFixed(2)}€</Text>
                        </View>

                        <TouchableOpacity 
                            style={styles.payBtnContainer} 
                            activeOpacity={0.8}
                            onPress={() => router.push('/marche/paiement')}
                        >
                            <LinearGradient colors={[COLORS.primary, COLORS.primaryDark]} style={styles.payBtnGradient}>
                                <Text style={styles.payBtnText}>Procéder au paiement</Text>
                                <MaterialCommunityIcons name="wallet-outline" size={20} color="white" />
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>

                </SafeAreaView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    outerContainer: { flex: 1, backgroundColor: '#F1F5F9', alignItems: 'center' },
    innerContainer: { flex: 1, backgroundColor: COLORS.background },
    
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15, backgroundColor: 'white' },
    headerTitle: { fontSize: 18, fontFamily: 'Inter-Bold', color: COLORS.text, letterSpacing: -0.5 },
    iconBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#F1F5F9', justifyContent: 'center', alignItems: 'center' },
    
    stepperContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 10, backgroundColor: 'white' },
    stepWrapper: { flexDirection: 'row', alignItems: 'center' },
    stepDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#E2E8F0' },
    stepDotActive: { backgroundColor: COLORS.primary },
    stepLine: { width: 15, height: 2, backgroundColor: '#E2E8F0', marginHorizontal: 4 },
    stepLineActive: { backgroundColor: COLORS.primary },

    scrollContent: { padding: 20, paddingBottom: 280 },
    
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
    sectionTitle: { fontSize: 18, fontFamily: 'Inter-Bold', color: COLORS.text, letterSpacing: -0.5 },
    sectionTitleSpaced: { fontSize: 18, fontFamily: 'Inter-Bold', color: COLORS.text, marginTop: 30, marginBottom: 15, letterSpacing: -0.5 },
    addMoreText: { color: COLORS.primary, fontFamily: 'Inter-Bold' },

    productCard: { flexDirection: 'row', backgroundColor: 'white', borderRadius: 24, padding: 12, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
    productImage: { width: 90, height: 90, borderRadius: 18 },
    productDetails: { flex: 1, marginLeft: 15, justifyContent: 'space-between' },
    productName: { fontSize: 15, fontFamily: 'Inter-SemiBold', color: COLORS.text },
    productPrice: { fontSize: 14, fontFamily: 'Inter-Medium', color: COLORS.textMuted, marginTop: 2 },
    
    qtySelector: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
    qtyBtn: { width: 32, height: 32, borderRadius: 10, backgroundColor: '#F1F5F9', justifyContent: 'center', alignItems: 'center' },
    qtyText: { marginHorizontal: 15, fontFamily: 'Inter-Bold', fontSize: 16 },

    logisticsCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 16, borderRadius: 20, borderWidth: 1, borderColor: '#F1F5F9' },
    deliveryIconBg: { width: 48, height: 48, borderRadius: 14, backgroundColor: '#F0FDF4', justifyContent: 'center', alignItems: 'center' },
    deliveryTitle: { fontSize: 15, fontFamily: 'Inter-SemiBold', color: COLORS.text },
    deliverySub: { fontSize: 12, fontFamily: 'Inter-Medium', color: COLORS.textMuted },
    deliveryPrice: { fontSize: 15, fontFamily: 'Inter-Bold', color: COLORS.text },

    checkoutCard: { position: 'absolute', bottom: 0, width: '100%', backgroundColor: 'white', borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: 24, paddingBottom: 35, elevation: 20, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 20 },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
    labelWithInfo: { flexDirection: 'row', alignItems: 'center' },
    summaryLabel: { fontSize: 14, fontFamily: 'Inter-Medium', color: COLORS.textMuted },
    summaryValue: { fontSize: 14, fontFamily: 'Inter-SemiBold', color: COLORS.text },
    divider: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 15 },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    totalLabel: { fontSize: 18, fontFamily: 'Inter-Bold', color: COLORS.text, letterSpacing: -0.5 },
    totalPrice: { fontSize: 24, fontFamily: 'Inter-Bold', color: COLORS.primary, letterSpacing: -1 },
    
    payBtnContainer: { height: 60, borderRadius: 20, overflow: 'hidden' },
    payBtnGradient: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 },
    payBtnText: { color: 'white', fontSize: 16, fontFamily: 'Inter-Bold' }
});