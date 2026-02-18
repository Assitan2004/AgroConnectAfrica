import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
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

// Import de la police Space Grotesk
import {
    SpaceGrotesk_400Regular,
    SpaceGrotesk_500Medium,
    SpaceGrotesk_700Bold,
    useFonts
} from '@expo-google-fonts/space-grotesk';

const MAX_WIDTH = 500;

const PRODUCTS_DATABASE: any = {
    '1': { 
        name: 'Avocats Hass', 
        price: '4.00', 
        unit: 'kg', 
        origin: 'KENYA', 
        availability: '5,000kg',
        minOrder: '100kg',
        producer: 'Koffi Mensah',
        rating: '4.9',
        reviews: '128',
        image: require('../../../../assets/images/i1.jpg'), 
        avatar: 'https://images.pexels.com/photos/2169434/pexels-photo-2169434.jpeg?auto=compress&cs=tinysrgb&w=150',
        desc: 'Avocats Hass de première qualité, riches en graisses saines avec une texture crémeuse parfaite. Récoltés à maturité optimale dans les hautes terres du Kenya.' 
    },
    '2': { 
        name: 'Poivrons Rouges', 
        price: '2.50', 
        unit: 'kg', 
        origin: 'NIGERIA', 
        availability: '1,200kg',
        minOrder: '50kg',
        producer: 'Chidi Okoro',
        rating: '4.7',
        reviews: '85',
        image: require('../../../../assets/images/i2.jpg'), 
        avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
        desc: 'Poivrons rouges croquants et sucrés, cultivés selon des méthodes durables dans les sols riches du Nigeria.' 
    },
    '3': { 
        name: 'Mangues Douces', 
        price: '3.00', 
        unit: 'pc', 
        origin: 'AFRIQUE DU S.', 
        availability: '2,500kg',
        minOrder: '20kg',
        producer: 'Thandiwe Dube',
        rating: '4.8',
        reviews: '210',
        image: require('../../../../assets/images/i3.jpg'), 
        avatar: 'https://images.pexels.com/photos/2709385/pexels-photo-2709385.jpeg?auto=compress&cs=tinysrgb&w=150',
        desc: 'Mangues juteuses et parfumées sélectionnées à la main pour leur saveur exceptionnelle et leur sucrosité naturelle.' 
    },
    '4': { 
        name: 'Oignons Rouges', 
        price: '1.80', 
        unit: 'kg', 
        origin: 'ÉGYPTE', 
        availability: '10,000kg',
        minOrder: '500kg',
        producer: 'Amira Hassan',
        rating: '4.6',
        reviews: '150',
        image: require('../../../../assets/images/i4.jpg'), 
        avatar: 'https://images.pexels.com/photos/3586798/pexels-photo-3586798.jpeg?auto=compress&cs=tinysrgb&w=150',
        desc: 'Oignons rouges fermes avec une saveur piquante, idéaux pour la conservation longue durée et l\'exportation.' 
    },
    '5': { 
        name: 'Maïs Jaune', 
        price: '1.20', 
        unit: 'pc', 
        origin: 'MALI', 
        availability: '15,000kg',
        minOrder: '1000kg',
        producer: 'Moussa Traoré',
        rating: '4.5',
        reviews: '95',
        image: require('../../../../assets/images/i5.jpg'), 
        avatar: 'https://images.pexels.com/photos/2531553/pexels-photo-2531553.jpeg?auto=compress&cs=tinysrgb&w=150',
        desc: 'Maïs jaune de qualité supérieure, sans OGM, parfait pour la consommation directe ou la transformation industrielle.' 
    },
    '6': { 
        name: 'Brocoli Bio', 
        price: '3.50', 
        unit: 'kg', 
        origin: 'MAROC', 
        availability: '800kg',
        minOrder: '10kg',
        producer: 'Malik Sow',
        rating: '4.9',
        reviews: '60',
        image: require('../../../../assets/images/i6.jpg'), 
        avatar: 'https://images.pexels.com/photos/2269872/pexels-photo-2269872.jpeg?auto=compress&cs=tinysrgb&w=150',
        desc: 'Brocoli certifié bio, cultivé avec soin sans engrais chimiques dans les fermes fertiles du Maroc.' 
    },
};

export default function ProductDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const [quantity, setQuantity] = useState(10);

    // Chargement de la police
    let [fontsLoaded] = useFonts({
        'SpaceGrotesk-Regular': SpaceGrotesk_400Regular,
        'SpaceGrotesk-Medium': SpaceGrotesk_500Medium,
        'SpaceGrotesk-Bold': SpaceGrotesk_700Bold,
    });

    const { width: SCREEN_WIDTH } = useWindowDimensions();
    const CONTAINER_WIDTH = SCREEN_WIDTH > MAX_WIDTH ? MAX_WIDTH : SCREEN_WIDTH;

    const productId = Array.isArray(id) ? id[0] : id;
    const product = (productId && PRODUCTS_DATABASE[productId]) ? PRODUCTS_DATABASE[productId] : PRODUCTS_DATABASE['1'];

    if (!fontsLoaded) return null;

    return (
        <View style={styles.outerContainer}>
            <StatusBar barStyle="dark-content" />
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                <SafeAreaView style={{ flex: 1 }}>
                    
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
                            <Feather name="chevron-left" size={24} color="black" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>Détails du produit</Text>
                        <View style={styles.headerRight}>
                            <TouchableOpacity style={styles.iconBtn}>
                                <Ionicons name="heart-outline" size={22} color="black" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom: 40}}>
                        <View style={styles.imageWrapper}>
                            <Image source={product.image} style={styles.mainImage} resizeMode="cover" />
                            <View style={styles.premiumLabel}>
                                <MaterialCommunityIcons name="check-decagram" size={16} color="white" />
                                <Text style={styles.premiumText}>QUALITÉ SUPÉRIEURE</Text>
                            </View>
                        </View>

                        <View style={styles.contentCard}>
                            <Text style={styles.productTitle}>{product.name}</Text>

                            <View style={styles.priceRow}>
                                <Text style={styles.priceText}>
                                    {product.price}€ <Text style={styles.unitText}>/ {product.unit}</Text>
                                </Text>
                                <View style={styles.stockBadge}>
                                    <Text style={styles.stockText}>En Stock</Text>
                                </View>
                            </View>

                            <View style={styles.verifiedCard}>
                                <View style={styles.verifiedIconBg}>
                                    <MaterialCommunityIcons name="shield-check" size={24} color="#10B981" />
                                </View>
                                <View style={{flex: 1, marginLeft: 12}}>
                                    <Text style={styles.verifiedTitle}>Producteur Vérifié</Text>
                                    <Text style={styles.verifiedSub}>Certifié conforme aux normes AgroConnect</Text>
                                </View>
                                <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                            </View>

                            <View style={styles.infoGrid}>
                                <InfoBox icon="archive-outline" label="DISPONIBILITÉ" value={product.availability} />
                                <InfoBox icon="basket-outline" label="MIN. COMMANDE" value={product.minOrder} />
                                <InfoBox icon="location-outline" label="ORIGINE" value={product.origin} isIon />
                            </View>

                            <View style={styles.qtyContainer}>
                                <Text style={styles.qtyLabel}>Quantité ({product.unit})</Text>
                                <View style={styles.qtySelector}>
                                    <TouchableOpacity onPress={() => setQuantity(Math.max(1, quantity - 1))} style={styles.qtyBtn}>
                                        <Feather name="minus" size={20} color="black" />
                                    </TouchableOpacity>
                                    <Text style={styles.qtyValue}>{quantity}</Text>
                                    <TouchableOpacity onPress={() => setQuantity(quantity + 1)} style={[styles.qtyBtn, {backgroundColor: '#10B981'}]}>
                                        <Feather name="plus" size={20} color="white" />
                                    </TouchableOpacity>
                                </View>
                            </View>

                            <View style={styles.actionRow}>
                                <TouchableOpacity 
                                    style={styles.chatBtn}
                                    onPress={() => router.push('/marche/message')} 
                                >
                                    <Ionicons name="chatbubble-outline" size={22} color="#10B981" />
                                    <Text style={styles.chatBtnText}>Discuter</Text>
                                </TouchableOpacity>
                                
                                <TouchableOpacity style={styles.orderBtnContainer}>
                                    <LinearGradient colors={['#10B981', '#059669']} style={styles.orderBtnGradient}>
                                        <Feather name="shopping-cart" size={20} color="white" />
                                        <Text style={styles.orderBtnText}>Commander</Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                            </View>

                            <Text style={styles.descText}>{product.desc}</Text>

                            <View style={styles.producerCard}>
                                <Image source={{ uri: product.avatar }} style={styles.avatar} />
                                <View style={{flex: 1, marginLeft: 12}}>
                                    <Text style={styles.producerName}>{product.producer}</Text>
                                    <View style={styles.ratingRow}>
                                        <Ionicons name="star" size={14} color="#F59E0B" />
                                        <Text style={styles.ratingText}>{product.rating} <Text style={{color: '#94A3B8'}}>({product.reviews} avis)</Text></Text>
                                    </View>
                                </View>
                                <TouchableOpacity style={styles.viewProfile}>
                                    <Text style={styles.viewProfileText}>Voir Profil</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </ScrollView>
                </SafeAreaView>
            </View>
        </View>
    );
}

// Sous-composant pour les petites boites d'infos
const InfoBox = ({ icon, label, value, isIon }: any) => (
    <View style={styles.infoBox}>
        {isIon ? <Ionicons name={icon} size={20} color="#10B981" /> : <MaterialCommunityIcons name={icon} size={20} color="#10B981" />}
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
    </View>
);

const styles = StyleSheet.create({
    outerContainer: { flex: 1, backgroundColor: '#F1F5F9', alignItems: 'center' },
    innerContainer: { flex: 1, backgroundColor: '#FFFFFF' },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15, backgroundColor: 'white' },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#1E293B', letterSpacing: -0.5 },
    iconBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#F8FAFC', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#F1F5F9' },
    headerRight: { flexDirection: 'row' },
    imageWrapper: { width: '100%', height: 350 },
    mainImage: { width: '100%', height: '100%' },
    premiumLabel: { position: 'absolute', top: 20, left: 20, backgroundColor: '#10B981', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, flexDirection: 'row', alignItems: 'center' },
    premiumText: { color: 'white', fontSize: 10, fontFamily: 'SpaceGrotesk-Bold', letterSpacing: 1.5 },
    contentCard: { padding: 24, marginTop: -30, backgroundColor: 'white', borderTopLeftRadius: 35, borderTopRightRadius: 35, elevation: 20, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 15 },
    productTitle: { fontSize: 28, fontWeight: '800', color: '#0F172A', letterSpacing: -1 },
    priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
    priceText: { fontSize: 26, fontFamily: 'SpaceGrotesk-Bold', color: '#10B981', letterSpacing: -1 },
    unitText: { color: '#94A3B8', fontSize: 16, fontFamily: 'SpaceGrotesk-Medium' },
    stockBadge: { backgroundColor: '#ECFDF5', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
    stockText: { color: '#10B981', fontSize: 12, fontFamily: 'SpaceGrotesk-Bold' },
    verifiedCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', padding: 16, borderRadius: 20, marginTop: 20, borderWidth: 1, borderColor: '#F1F5F9' },
    verifiedIconBg: { width: 48, height: 48, borderRadius: 12, backgroundColor: '#F0FDF4', justifyContent: 'center', alignItems: 'center' },
    verifiedTitle: { fontSize: 16, fontWeight: '700', color: '#1E293B' },
    verifiedSub: { fontSize: 12, fontFamily: 'SpaceGrotesk-Regular', color: '#64748B' },
    infoGrid: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 25, gap: 10 },
    infoBox: { flex: 1, backgroundColor: '#F8FAFC', padding: 12, borderRadius: 20, alignItems: 'center', borderWidth: 1, borderColor: '#F1F5F9' },
    infoLabel: { fontSize: 8, fontFamily: 'SpaceGrotesk-Bold', color: '#64748B', letterSpacing: 1, marginTop: 8 },
    infoValue: { fontSize: 11, fontFamily: 'SpaceGrotesk-Bold', color: '#0F172A', marginTop: 2 },
    qtyContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 30 },
    qtyLabel: { fontSize: 16, fontWeight: '700', color: '#1E293B' },
    qtySelector: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8FAFC', borderRadius: 18, padding: 4, borderWidth: 1, borderColor: '#F1F5F9' },
    qtyBtn: { width: 40, height: 40, borderRadius: 14, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', elevation: 2 },
    qtyValue: { fontSize: 18, fontFamily: 'SpaceGrotesk-Bold', paddingHorizontal: 20, color: '#0F172A' },
    actionRow: { flexDirection: 'row', marginTop: 30, gap: 12 },
    chatBtn: { flex: 1, height: 60, borderRadius: 20, borderWidth: 2, borderColor: '#10B981', justifyContent: 'center', alignItems: 'center', flexDirection: 'row' },
    chatBtnText: { marginLeft: 8, color: '#10B981', fontFamily: 'SpaceGrotesk-Bold', fontSize: 16 },
    orderBtnContainer: { flex: 1.5, height: 60, borderRadius: 20, overflow: 'hidden', elevation: 8, shadowColor: '#10B981', shadowOpacity: 0.3 },
    orderBtnGradient: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 },
    orderBtnText: { color: 'white', fontFamily: 'SpaceGrotesk-Bold', fontSize: 16 },
    descText: { fontSize: 14, fontFamily: 'SpaceGrotesk-Regular', color: '#64748B', lineHeight: 22, marginTop: 25 },
    producerCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8FAFC', padding: 15, borderRadius: 24, marginTop: 30, borderWidth: 1, borderColor: '#F1F5F9' },
    avatar: { width: 55, height: 55, borderRadius: 20, backgroundColor: '#E2E8F0' },
    producerName: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
    ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
    ratingText: { fontSize: 13, fontFamily: 'SpaceGrotesk-Medium', marginLeft: 4, color: '#0F172A' },
    viewProfile: { backgroundColor: '#FFFFFF', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0' },
    viewProfileText: { color: '#64748B', fontSize: 12, fontFamily: 'SpaceGrotesk-Bold' }
});