import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'; // Corrigé ici
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import {
    Image,
    Platform,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    useWindowDimensions
} from 'react-native';

import {
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    useFonts,
} from '@expo-google-fonts/inter';

const MAX_WIDTH = 500;

const COLORS = {
    primary: '#18bd86', // Vert Agriculture
    primaryDark: '#065F46',
    background: '#F8FAFC',
    card: '#FFFFFF',
    textDark: '#0d1b17',
    textMuted: '#64748B',
    border: '#F1F5F9',
    accentBlue: '#3b82f6',
    accentOrange: '#f97316',
};

const MARKET_DATA = [
    { label: "CACAO", value: "+2.45%", up: true },
    { label: "MAÏS", value: "-0.80%", up: false },
    { label: "CAFÉ", value: "+1.12%", up: true },
    { label: "SOJA", value: "+3.20%", up: true },
    { label: "RIZ", value: "-0.15%", up: false },
];

export default function MarketplaceAgroConnect() {
    const { width: SCREEN_WIDTH } = useWindowDimensions();
    const CONTAINER_WIDTH = useMemo(() => Math.min(SCREEN_WIDTH, MAX_WIDTH), [SCREEN_WIDTH]);
    const router = useRouter();

    let [fontsLoaded] = useFonts({
        'Inter-Regular': Inter_400Regular,
        'Inter-Medium': Inter_500Medium,
        'Inter-SemiBold': Inter_600SemiBold,
        'Inter-Bold': Inter_700Bold,
    });

    const font = (f: string) => fontsLoaded ? f : (Platform.OS === 'ios' ? 'System' : 'sans-serif');

    if (!fontsLoaded) return null;

    return (
        <View style={styles.outerContainer}>
            <StatusBar barStyle="dark-content" />
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                <SafeAreaView style={{ flex: 1 }}>
                    
                    {/* --- HEADER --- */}
                    <View style={styles.header}>
                        <View style={styles.profileSection}>
                            <View style={styles.avatarBorder}>
                                <Image source={require('../../../assets/images/p1.jpg')} style={styles.avatar} />
                                <View style={styles.onlineDot} />
                            </View>
                            <View style={styles.welcomeText}>
                                <Text style={[styles.greeting, { fontFamily: font('Inter-Bold') }]}>MARKETPLACE</Text>
                                <Text style={[styles.userName, { fontFamily: font('Inter-Bold') }]}>AgroConnect</Text>
                            </View>
                        </View>
                        <TouchableOpacity style={styles.headerActionBtn}>
                            <Feather name="shopping-bag" size={20} color={COLORS.textDark} />
                            <View style={styles.badgeCount} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                        
                        {/* --- HERO --- */}
                        <View style={styles.heroSection}>
                            <Text style={[styles.heroTitle, { fontFamily: font('Inter-Bold') }]}>Sourcing</Text>
                            <View style={styles.row}>
                                <Text style={[styles.heroTitle, { color: COLORS.primary, fontFamily: font('Inter-Bold') }]}>Agricole</Text>
                                <MaterialCommunityIcons name="leaf" size={32} color={COLORS.primary} style={{marginLeft: 10}} />
                            </View>
                            <Text style={[styles.heroSub, { fontFamily: font('Inter-Medium') }]}>Fruits, légumes, matériel et terrains certifiés.</Text>
                        </View>

                        {/* --- SEARCH --- */}
                        <View style={styles.searchWrapper}>
                            <View style={styles.searchBox}>
                                <Feather name="search" size={18} color={COLORS.textMuted} />
                                <TextInput 
                                    placeholder="Rechercher (ex: Tracteur, Tomate...)" 
                                    placeholderTextColor={COLORS.textMuted} 
                                    style={[styles.searchInput, { fontFamily: font('Inter-Medium') }]} 
                                />
                                <TouchableOpacity style={[styles.filterBtn, { backgroundColor: COLORS.primary }]}>
                                    <Ionicons name="options-outline" size={20} color="white" />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* --- BENTO GRID --- */}
                        <View style={styles.bentoContainer}>
                            <TouchableOpacity 
                                activeOpacity={0.85} 
                                style={[styles.largeCard, { backgroundColor: COLORS.primary }]} 
                                onPress={() => router.push("/marche/produit")}
                            >
                                <MaterialCommunityIcons name="food-apple-outline" size={90} color="rgba(255,255,255,0.15)" style={styles.bgIcon} />
                                <View style={styles.iconBoxGlass}>
                                    <MaterialCommunityIcons name="carrot" size={24} color="white" />
                                </View>
                                <View>
                                    <Text style={[styles.cardTitle, { color: 'white', fontFamily: font('Inter-Bold') }]}>Fruits & Légumes</Text>
                                    <Text style={[styles.cardDesc, { color: 'rgba(255,255,255,0.8)', fontFamily: font('Inter-Medium') }]}>Récoltes fraîches du jour direct producteur.</Text>
                                </View>
                                <View style={styles.explorerBadgeWhite}>
                                    <Text style={[styles.explorerText, { color: COLORS.primary, fontFamily: font('Inter-Bold') }]}>PARCOURIR</Text>
                                    <Feather name="chevron-right" size={12} color={COLORS.primary} />
                                </View>
                            </TouchableOpacity>

                            <View style={styles.smallCardCol}>
                                <TouchableOpacity 
                                    style={styles.smallCard}
                                    onPress={() => router.push("/marche/service")}
                                >
                                    <View style={[styles.smallIconBox, {backgroundColor: '#EFF6FF'}]}>
                                        <MaterialCommunityIcons name="tractor" size={22} color={COLORS.accentBlue} />
                                    </View>
                                    <Text style={[styles.smallCardTitle, { fontFamily: font('Inter-Bold') }]}>Tracteurs</Text>
                                    <Text style={[styles.smallCardSub, { fontFamily: font('Inter-Medium') }]}>Location & Achat</Text>
                                </TouchableOpacity>

                                <TouchableOpacity 
                                    style={[styles.smallCard, { backgroundColor: COLORS.accentOrange }]}
                                    onPress={() => router.push("/marche/service ")}
                                >
                                    <View style={[styles.smallIconBox, {backgroundColor: 'rgba(255,255,255,0.2)'}]}>
                                        <MaterialCommunityIcons name="terrain" size={22} color="white" />
                                    </View>
                                    <Text style={[styles.smallCardTitle, { color: 'white', fontFamily: font('Inter-Bold') }]}>Champs</Text>
                                    <Text style={[styles.smallCardSub, { color: 'rgba(255,255,255,0.8)', fontFamily: font('Inter-Medium') }]}>Terrains fertiles</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* --- TICKER MARCHÉ --- */}
                        <View style={styles.tickerSection}>
                            <View style={styles.sectionHeaderRow}>
                                <Text style={[styles.tickerTitle, { fontFamily: font('Inter-Bold') }]}>COURS DES DENRÉES</Text>
                                <View style={styles.liveBadge}><View style={styles.liveDot} /><Text style={[styles.liveText, {fontFamily: font('Inter-Bold')}]}>LIVE</Text></View>
                            </View>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tickerScroll}>
                                {MARKET_DATA.map((item, index) => (
                                    <View key={index} style={styles.tickerItem}>
                                        <Text style={[styles.tickerLabel, { fontFamily: font('Inter-Bold') }]}>{item.label}</Text>
                                        <View style={styles.tickerValueRow}>
                                            <Text style={[styles.tickerValue, { color: item.up ? COLORS.primary : '#EF4444', fontFamily: font('Inter-Bold') }]}>{item.value}</Text>
                                            <Feather name={item.up ? "trending-up" : "trending-down"} size={14} color={item.up ? COLORS.primary : '#EF4444'} />
                                        </View>
                                    </View>
                                ))}
                            </ScrollView>
                        </View>
                        
                        <View style={{ height: 140 }} />
                    </ScrollView>

                    {/* --- BOTTOM NAVIGATION --- */}
                    <View style={styles.navWrapper}>
                        <View style={styles.bottomNav}>
                            <TouchableOpacity style={styles.navItem} onPress={() => router.push('/')}>
                                <Ionicons name="home-outline" size={22} color={COLORS.textMuted} />
                                <Text style={[styles.navLabel, { color: COLORS.textMuted, fontFamily: font('Inter-Semi') }]}>Accueil</Text>
                            </TouchableOpacity>
                            
                            <TouchableOpacity style={styles.navItem}>
                                <Ionicons name="map-outline" size={22} color={COLORS.textMuted} />
                                <Text style={[styles.navLabel, { color: COLORS.textMuted, fontFamily: font('Inter-Semi') }]}>Maps</Text>
                            </TouchableOpacity>
                            
                            <TouchableOpacity style={styles.fabContainer} activeOpacity={0.8}>
                                <LinearGradient colors={[COLORS.primary, COLORS.primaryDark]} style={styles.fab}>
                                    <Ionicons name="add" size={32} color="white" />
                                </LinearGradient>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.navItem}>
                                <Ionicons name="bar-chart" size={22} color={COLORS.primary} />
                                <Text style={[styles.navLabel, { color: COLORS.primary, fontFamily: font('Inter-Bold') }]}>Marché</Text>
                            </TouchableOpacity>
                            
                            <TouchableOpacity style={styles.navItem} onPress={() => router.push('/tableau-de-bord/profil')}>
                                <Ionicons name="person-outline" size={22} color={COLORS.textMuted} />
                                <Text style={[styles.navLabel, { color: COLORS.textMuted, fontFamily: font('Inter-Semi') }]}>Profil</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                </SafeAreaView>
            </View>
        </View>
    );
}

// ... Les styles restent inchangés ...
const styles = StyleSheet.create({
    outerContainer: { flex: 1, backgroundColor: '#F8FAFC', alignItems: 'center' },
    innerContainer: { flex: 1, backgroundColor: 'white' },
    row: { flexDirection: 'row', alignItems: 'center' },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 10, marginBottom: 15 },
    profileSection: { flexDirection: 'row', alignItems: 'center' },
    avatarBorder: { width: 44, height: 44, borderRadius: 22, padding: 2, borderWidth: 1.5, borderColor: COLORS.primary },
    avatar: { width: '100%', height: '100%', borderRadius: 20, backgroundColor: '#E2E8F0' },
    onlineDot: { position: 'absolute', bottom: 0, right: 0, width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.primary, borderWidth: 2, borderColor: 'white' },
    welcomeText: { marginLeft: 12 },
    greeting: { fontSize: 8, color: COLORS.textMuted, letterSpacing: 2 },
    userName: { fontSize: 17, color: COLORS.textDark, marginTop: -2 },
    headerActionBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: 'white', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
    badgeCount: { position: 'absolute', top: 10, right: 10, width: 7, height: 7, borderRadius: 4, backgroundColor: '#EF4444', borderWidth: 1.5, borderColor: 'white' },
    scrollContent: { paddingHorizontal: 20, paddingBottom: 20 },
    heroSection: { marginTop: 10, marginBottom: 25 },
    heroTitle: { fontSize: 40, lineHeight: 44, color: COLORS.textDark, letterSpacing: -1.5 },
    heroSub: { fontSize: 15, color: COLORS.textMuted, marginTop: 8 },
    searchWrapper: { marginBottom: 30 },
    searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8FAFC', paddingLeft: 18, paddingRight: 6, height: 56, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border },
    searchInput: { flex: 1, marginLeft: 12, fontSize: 15, color: COLORS.textDark },
    filterBtn: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
    bentoContainer: { flexDirection: 'row', gap: 15, height: 230 },
    largeCard: { flex: 1.5, borderRadius: 28, padding: 20, justifyContent: 'space-between', overflow: 'hidden', elevation: 4, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10 },
    bgIcon: { position: 'absolute', right: -15, bottom: -10 },
    iconBoxGlass: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)' },
    smallCardCol: { flex: 1, gap: 15 },
    smallCard: { flex: 1, backgroundColor: 'white', borderRadius: 22, padding: 15, justifyContent: 'center', borderWidth: 1, borderColor: COLORS.border },
    smallIconBox: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
    cardTitle: { fontSize: 20, letterSpacing: -0.5 },
    cardDesc: { fontSize: 12, marginTop: 4, lineHeight: 16 },
    smallCardTitle: { fontSize: 14, color: COLORS.textDark },
    smallCardSub: { fontSize: 10, color: COLORS.textMuted, marginTop: 2 },
    explorerBadgeWhite: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10, gap: 4, marginTop: 10 },
    explorerText: { fontSize: 9 },
    tickerSection: { marginTop: 40 },
    sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
    liveBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FEF2F2', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
    liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#EF4444', marginRight: 4 },
    liveText: { fontSize: 9, color: '#EF4444', letterSpacing: 0.8 },
    tickerTitle: { fontSize: 10, color: COLORS.textMuted, letterSpacing: 1.5 },
    tickerScroll: { gap: 12 },
    tickerItem: { minWidth: 110, backgroundColor: 'white', padding: 15, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border },
    tickerLabel: { fontSize: 9, color: COLORS.textMuted },
    tickerValueRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 },
    tickerValue: { fontSize: 15 },
    navWrapper: { position: 'absolute', bottom: 0, left: 0, right: 0 },
    bottomNav: {
        flexDirection: 'row',
        height: Platform.OS === 'ios' ? 88 : 70,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingBottom: Platform.OS === 'ios' ? 20 : 0,
    },
    navItem: { alignItems: 'center', justifyContent: 'center', flex: 1 },
    navLabel: { fontSize: 12, marginTop: 4 },
    fabContainer: { marginTop: -45 },
    fab: {
        width: 60,
        height: 60,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 5,
        borderColor: 'white',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    }
});