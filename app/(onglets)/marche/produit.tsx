import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    FlatList,
    Image,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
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
    useFonts,
} from '@expo-google-fonts/inter';

const MAX_WIDTH = 500;

const PRODUCTS_DATA = [
    { id: '1', name: 'Avocats Hass', price: '4.00', unit: 'kg', origin: 'KENYA', isBio: true, isLocal: false, image: require('../../../assets/images/i1.jpg') },
    { id: '2', name: 'Poivrons Rouges', price: '2.50', unit: 'kg', origin: 'NIGERIA', isBio: false, isLocal: true, image: require('../../../assets/images/i2.jpg') },
    { id: '3', name: 'Mangues Douces', price: '3.00', unit: 'pc', origin: 'S. AFRICA', isBio: true, isLocal: false, image: require('../../../assets/images/i3.jpg') },
    { id: '4', name: 'Oignons Rouges', price: '1.80', unit: 'kg', origin: 'ÉGYPTE', isBio: false, isLocal: true, image: require('../../../assets/images/i4.jpg') },
    { id: '5', name: 'Maïs Jaune', price: '1.20', unit: 'pc', origin: 'MALI', isBio: true, isLocal: true, image: require('../../../assets/images/i5.jpg') },
    { id: '6', name: 'Brocoli Bio', price: '3.50', unit: 'kg', origin: 'MAROC', isBio: true, isLocal: false, image: require('../../../assets/images/i6.jpg') },
];

const CATEGORIES = ['Tout', 'Fruits', 'Légumes', 'Graines', 'Tubercules'];

const COLORS = {
    primary: '#18bd86',
    background: '#F8FAFC',
    textDark: '#0F172A',
    textMuted: '#64748B',
    white: '#FFFFFF',
    border: '#F1F5F9',
};

export default function MarketplacePage() {
    const [activeCat, setActiveCat] = useState('Tout');
    const [filterBio, setFilterBio] = useState(false);
    const [favorites, setFavorites] = useState<string[]>([]);
    const router = useRouter();

    // Chargement de la police Inter
    let [fontsLoaded] = useFonts({
        'Inter-Regular': Inter_400Regular,
        'Inter-Medium': Inter_500Medium,
        'Inter-SemiBold': Inter_600SemiBold,
        'Inter-Bold': Inter_700Bold,
    });
    
    const { width: SCREEN_WIDTH } = useWindowDimensions();
    const CONTAINER_WIDTH = Math.min(SCREEN_WIDTH, MAX_WIDTH);
    const COLUMN_WIDTH = (CONTAINER_WIDTH - 52) / 2;

    const toggleFavorite = (id: string) => {
        setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
    };

    if (!fontsLoaded) return null;

    const renderProduct = ({ item }: { item: typeof PRODUCTS_DATA[0] }) => {
        const isFav = favorites.includes(item.id);
        return (
            <TouchableOpacity 
                style={[styles.productCard, { width: COLUMN_WIDTH }]}
                activeOpacity={0.95}
                onPress={() => router.push(`/marche/product/${item.id}`)}
            >
                <View style={styles.imageContainer}>
                    <Image source={item.image} style={styles.productImage} />
                    
                    <View style={styles.originBadge}>
                        <Text style={styles.originText}>{item.origin}</Text>
                    </View>
                    
                    {item.isBio && (
                        <View style={styles.bioTag}>
                            <MaterialCommunityIcons name="leaf" size={10} color="white" />
                            <Text style={styles.bioTagText}>BIO</Text>
                        </View>
                    )}

                    <TouchableOpacity 
                        style={styles.favCircle} 
                        onPress={() => toggleFavorite(item.id)}
                    >
                        <Ionicons name={isFav ? "heart" : "heart-outline"} size={18} color={isFav ? "#EF4444" : COLORS.textDark} />
                    </TouchableOpacity>
                </View>
                
                <View style={styles.productInfo}>
                    <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
                    <View style={styles.priceRow}>
                        <Text style={styles.priceText}>{item.price}€</Text>
                        <Text style={styles.unitText}>/{item.unit}</Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.outerContainer}>
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                <SafeAreaView style={styles.flex}>
                    
                    {/* Header modernisé */}
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
                            <Feather name="arrow-left" size={22} color={COLORS.textDark} />
                        </TouchableOpacity>
                        <View style={styles.titleWrapper}>
                            <Text style={styles.headerTitle}>AgroMarket</Text>
                            <View style={styles.onlineDot} />
                        </View>
                        <TouchableOpacity 
                            style={styles.headerBtn}
                            onPress={() => router.push('/marche/panier')}
                        >
                            <Feather name="shopping-cart" size={20} color={COLORS.textDark} />
                            <View style={styles.badge}><Text style={styles.badgeText}>3</Text></View>
                        </TouchableOpacity>
                    </View>

                    {/* Barre de recherche style "Apple" */}
                    <View style={styles.actionRow}>
                        <View style={styles.searchBar}>
                            <Feather name="search" size={18} color={COLORS.textMuted} />
                            <TextInput 
                                placeholder="Rechercher un produit..." 
                                style={styles.input}
                                placeholderTextColor={COLORS.textMuted}
                            />
                        </View>
                        <TouchableOpacity style={styles.filterBtn}>
                            <MaterialCommunityIcons name="tune-variant" size={22} color="white" />
                        </TouchableOpacity>
                    </View>

                    {/* Catégories style Pill */}
                    <View style={styles.filterSection}>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollGap}>
                            {CATEGORIES.map((cat) => (
                                <TouchableOpacity 
                                    key={cat} 
                                    onPress={() => setActiveCat(cat)}
                                    style={[styles.catChip, activeCat === cat && styles.catChipActive]}
                                >
                                    <Text style={[styles.catText, activeCat === cat && styles.catTextActive]}>{cat}</Text>
                                </TouchableOpacity>
                            ))}
                            <View style={styles.vDivider} />
                            <TouchableOpacity 
                                onPress={() => setFilterBio(!filterBio)}
                                style={[styles.pillFilter, filterBio && { backgroundColor: COLORS.primary, borderColor: COLORS.primary }]}
                            >
                                <MaterialCommunityIcons name="leaf" size={14} color={filterBio ? "white" : COLORS.primary} />
                                <Text style={[styles.pillText, filterBio && { color: "white" }]}>Bio</Text>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>

                    <FlatList
                        data={PRODUCTS_DATA}
                        renderItem={renderProduct}
                        keyExtractor={(item) => item.id}
                        numColumns={2}
                        contentContainerStyle={styles.listContent}
                        columnWrapperStyle={styles.columnGap}
                        showsVerticalScrollIndicator={false}
                    />

                </SafeAreaView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    outerContainer: { flex: 1, backgroundColor: '#EDF2F7', alignItems: 'center' },
    innerContainer: { flex: 1, backgroundColor: COLORS.background },
    flex: { flex: 1 },
    header: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        paddingHorizontal: 20, 
        paddingTop: Platform.OS === 'android' ? 40 : 10,
        paddingBottom: 10
    },
    headerBtn: { 
        width: 44, 
        height: 44, 
        borderRadius: 14, 
        backgroundColor: 'white', 
        justifyContent: 'center', 
        alignItems: 'center',
        ...Platform.select({
            ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10 },
            android: { elevation: 2 }
        })
    },
    titleWrapper: { flexDirection: 'row', alignItems: 'center' },
    headerTitle: { fontSize: 20, fontFamily: 'Inter-Bold', color: COLORS.textDark, letterSpacing: -0.5 },
    onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.primary, marginLeft: 5 },
    badge: { 
        position: 'absolute', 
        top: 8, 
        right: 8, 
        backgroundColor: COLORS.primary, 
        borderRadius: 10, 
        minWidth: 18, 
        height: 18, 
        justifyContent: 'center', 
        alignItems: 'center', 
        borderWidth: 2, 
        borderColor: 'white' 
    },
    badgeText: { color: 'white', fontSize: 9, fontFamily: 'Inter-Bold' },
    actionRow: { flexDirection: 'row', paddingHorizontal: 20, marginTop: 15, gap: 12 },
    searchBar: { 
        flex: 1, 
        flexDirection: 'row', 
        alignItems: 'center', 
        backgroundColor: 'white', 
        borderRadius: 16, 
        paddingHorizontal: 15, 
        height: 52,
        shadowColor: '#000', shadowOpacity: 0.02, shadowRadius: 10, elevation: 1
    },
    input: { flex: 1, marginLeft: 10, fontSize: 15, fontFamily: 'Inter-Medium', color: COLORS.textDark },
    filterBtn: { 
        width: 52, 
        height: 52, 
        backgroundColor: '#18bd86', 
        borderRadius: 16, 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    filterSection: { marginVertical: 20 },
    scrollGap: { paddingHorizontal: 20, gap: 8 },
    catChip: { 
        paddingHorizontal: 18, 
        paddingVertical: 10, 
        borderRadius: 100, 
        backgroundColor: 'white', 
        borderWidth: 1, 
        borderColor: COLORS.border 
    },
    catChipActive: { backgroundColor: '#18bd86', borderColor: '#18bd86' },
    catText: { fontSize: 13, fontFamily: 'Inter-SemiBold', color: COLORS.textMuted },
    catTextActive: { color: 'white' },
    vDivider: { width: 1, height: 20, backgroundColor: '#E2E8F0', alignSelf: 'center', marginHorizontal: 4 },
    pillFilter: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        paddingHorizontal: 14, 
        paddingVertical: 10, 
        borderRadius: 12, 
        backgroundColor: 'white', 
        gap: 6, 
        borderWidth: 1, 
        borderColor: COLORS.border 
    },
    pillText: { fontSize: 13, fontFamily: 'Inter-SemiBold', color: COLORS.textDark },
    listContent: { paddingBottom: 30, paddingHorizontal: 20 }, 
    columnGap: { justifyContent: 'space-between' },
    productCard: { 
        backgroundColor: 'white', 
        borderRadius: 24, 
        marginBottom: 16, 
        padding: 8,
        shadowColor: '#000', 
        shadowOpacity: 0.03, 
        shadowRadius: 15, 
        elevation: 2 
    },
    imageContainer: { height: 160, width: '100%', borderRadius: 18, overflow: 'hidden', backgroundColor: '#F1F5F9' },
    productImage: { width: '100%', height: '100%' },
    originBadge: { 
        position: 'absolute', 
        top: 8, 
        left: 8, 
        backgroundColor: 'rgba(255,255,255,0.85)', 
        paddingHorizontal: 8, 
        paddingVertical: 4, 
        borderRadius: 8 
    },
    originText: { color: COLORS.textDark, fontSize: 8, fontFamily: 'Inter-Bold', textTransform: 'uppercase' },
    bioTag: { 
        position: 'absolute', 
        bottom: 8, 
        left: 8, 
        backgroundColor: COLORS.primary, 
        flexDirection: 'row', 
        alignItems: 'center', 
        paddingHorizontal: 8, 
        paddingVertical: 4, 
        borderRadius: 6, 
        gap: 3 
    },
    bioTagText: { color: 'white', fontSize: 8, fontFamily: 'Inter-Bold' },
    favCircle: { 
        position: 'absolute', 
        top: 8, 
        right: 8, 
        backgroundColor: 'white', 
        width: 32, 
        height: 32, 
        borderRadius: 10, 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    productInfo: { paddingVertical: 12, paddingHorizontal: 4 },
    productName: { fontSize: 15, fontFamily: 'Inter-SemiBold', color: COLORS.textDark, marginBottom: 4 },
    priceRow: { flexDirection: 'row', alignItems: 'baseline' },
    priceText: { color: COLORS.primary, fontFamily: 'Inter-Bold', fontSize: 17 },
    unitText: { color: COLORS.textMuted, fontSize: 11, fontFamily: 'Inter-Medium', marginLeft: 2 },
});