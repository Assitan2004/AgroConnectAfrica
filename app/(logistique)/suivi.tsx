import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import {
    ArrowRight,
    Bell,
    Compass,
    Filter,
    Package,
    Search,
    Settings,
    ShieldCheck,
    Star,
    Truck,
    User
} from 'lucide-react-native';
import React, { useState } from 'react';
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
    View
} from 'react-native';

import {
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_900Black,
    useFonts
} from '@expo-google-fonts/inter';

const MAX_WIDTH = 500;

const SERVICES_LOGISTIQUE = [
    { id: '1', nom: "AgroTrans Inc.", note: "4.8", prix: "50", badges: ['Frigo', 'Assuré'], image: require('../../assets/images/logo1.jpg') },
    { id: '2', nom: "Sahara Logistics", note: "4.5", prix: "20", badges: ['Vérifié'], image: require('../../assets/images/logo2.jpg') },
    { id: '3', nom: "AgroTrans Inc.", note: "4.8", prix: "50", badges: ['Frigo', 'Assuré'], image: require('../../assets/images/logo3.jpg') },
    { id: '4', nom: "Sahara Logistics", note: "4.5", prix: "20", badges: ['Vérifié'], image: require('../../assets/images/logo2.jpg') }
];

export default function AppTransportModerne() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('explore'); // explore, track, profile
    const [searchFocus, setSearchFocus] = useState(false);

    let [fontsLoaded] = useFonts({
        'Inter-Reg': Inter_400Regular,
        'Inter-Semi': Inter_600SemiBold,
        'Inter-Bold': Inter_700Bold,
        'Inter-Black': Inter_900Black,
    });

    if (!fontsLoaded) return null;

    // --- CONTENU DYNAMIQUE DES PAGES ---

    const renderExplore = () => (
        <View>
            <View style={styles.searchContainer}>
                <View style={[styles.searchBox, searchFocus && styles.searchBoxActive]}>
                    <Search size={18} color={searchFocus ? "#F97316" : "#94A3B8"} />
                    <TextInput 
                        style={styles.input}
                        placeholder="Destination, transporteur..."
                        placeholderTextColor="#94A3B8"
                        onFocus={() => setSearchFocus(true)}
                        onBlur={() => setSearchFocus(false)}
                    />
                    <TouchableOpacity style={styles.filterIconButton}>
                        <Filter size={18} color="#FFF" />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.grid}>
                {SERVICES_LOGISTIQUE.map((item) => (
                    <TouchableOpacity key={item.id} style={styles.card} activeOpacity={0.95}>
                        <View style={styles.cardHeader}>
                            <View style={styles.logoContainer}><Image source={item.image} style={styles.logo} /></View>
                            <View style={styles.cardMainInfo}>
                                <Text style={styles.cardName}>{item.nom}</Text>
                                <View style={styles.statsRow}>
                                    <View style={styles.ratingTag}>
                                        <Star size={12} color="#F97316" fill="#F97316" />
                                        <Text style={styles.ratingText}>{item.note}</Text>
                                    </View>
                                    <Text style={styles.moyensText}>• Camion</Text>
                                </View>
                            </View>
                            {/* PRIX PASSÉ EN ORANGE */}
                            <Text style={styles.priceValue}>{item.prix}€</Text>
                        </View>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );

    const renderTracking = () => (
        <View style={styles.pagePadding}>
            <Text style={styles.sectionTitle}>Suivi en temps réel</Text>
            <View style={styles.trackingCard}>
                <View style={styles.trackingHeader}>
                    <View style={styles.packageIconBox}><Package color="#F97316" size={24} /></View>
                    <View>
                        <Text style={styles.trackingId}>Commande #FR-9920</Text>
                        <Text style={styles.trackingStatus}>En cours de livraison</Text>
                    </View>
                </View>
                <View style={styles.timeline}>
                    <View style={styles.timelineItem}>
                        <View style={styles.dotActive} /><View style={styles.lineActive} />
                        <Text style={styles.timelineText}>Entrepôt Lyon</Text>
                    </View>
                    <View style={styles.timelineItem}>
                        <View style={styles.dotActive} /><View style={styles.line} />
                        <Text style={styles.timelineTextBold}>Transit Paris</Text>
                    </View>
                    <View style={styles.timelineItem}>
                        <View style={styles.dot} />
                        <Text style={styles.timelineTextInactive}>Destination</Text>
                    </View>
                </View>
            </View>
        </View>
    );

    const renderProfile = () => (
        <View style={styles.pagePadding}>
            <View style={styles.profileHero}>
                <View style={styles.largeAvatarContainer}>
                    <Image source={require('../../assets/images/p1.jpg')} style={styles.largeAvatar} />
                    <View style={styles.editBadge}><Settings size={14} color="#FFF" /></View>
                </View>
                <Text style={styles.userName}>Alexandre Dupont</Text>
                <Text style={styles.userRole}>Utilisateur Premium</Text>
            </View>
            <View style={styles.menuGroup}>
                <TouchableOpacity style={styles.menuItem}>
                    <Bell size={20} color="#64748B" /><Text style={styles.menuText}>Notifications</Text><ArrowRight size={16} color="#CBD5E1" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.menuItem}>
                    <ShieldCheck size={20} color="#64748B" /><Text style={styles.menuText}>Sécurité & Paiement</Text><ArrowRight size={16} color="#CBD5E1" />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            
            <View style={styles.maxWidthWrapper}>
                
                {/* --- HEADER FLOTTANT --- */}
                <View style={styles.headerContainer}>
                    <BlurView intensity={80} tint="light" style={styles.headerBlur}>
                        <SafeAreaView>
                            <View style={styles.header}>
                                <View style={styles.headerTitleContainer}>
                                    <Text style={styles.headerSubtitle}>
                                        {activeTab === 'explore' ? 'Transport ' : activeTab.toUpperCase()}
                                    </Text>
                                    <Text style={styles.headerTitle}>
                                        {activeTab === 'explore' ? 'Logistique' : activeTab === 'track' ? 'Suivi Colis' : 'Mon Profil'}
                                    </Text>
                                </View>
                                <TouchableOpacity style={styles.profileWrapper} onPress={() => setActiveTab('profile')}>
                                    <Image source={require('../../assets/images/p1.jpg')} style={styles.avatarImg} />
                                </TouchableOpacity>
                            </View>
                        </SafeAreaView>
                    </BlurView>
                </View>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                    <View style={{ height: Platform.OS === 'ios' ? 120 : 90 }} />
                    
                    {activeTab === 'explore' && renderExplore()}
                    {activeTab === 'track' && renderTracking()}
                    {activeTab === 'profile' && renderProfile()}

                    <View style={{ height: 140 }} />
                </ScrollView>

                {/* --- BOTTOM TAB BAR MODERNE --- */}
                <BlurView intensity={90} tint="light" style={styles.tabBar}>
                    <View style={styles.tabInner}>
                        <TouchableOpacity style={styles.tabItem} onPress={() => setActiveTab('explore')}>
                            <Compass size={24} color={activeTab === 'explore' ? "#F97316" : "#94A3B8"} />
                            <Text style={[styles.tabLabel, activeTab === 'explore' && styles.tabLabelActive]}>Explorer</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.tabItem} onPress={() => setActiveTab('track')}>
                            <Package size={24} color={activeTab === 'track' ? "#F97316" : "#94A3B8"} />
                            <Text style={[styles.tabLabel, activeTab === 'track' && styles.tabLabelActive]}>Suivi</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.tabItem} onPress={() => setActiveTab('profile')}>
                            <User size={24} color={activeTab === 'profile' ? "#F97316" : "#94A3B8"} />
                            <Text style={[styles.tabLabel, activeTab === 'profile' && styles.tabLabelActive]}>Profil</Text>
                        </TouchableOpacity>
                    </View>
                </BlurView>

                {/* --- FAB (NOUVELLE EXPÉDITION) --- */}
                {activeTab === 'explore' && (
                    <View style={styles.fabWrapper}>
                        <TouchableOpacity style={styles.fabTouch} activeOpacity={0.9}>
                            <Text style={styles.fabText}>Nouvelle Expédition</Text>
                            <View style={styles.fabIconBox}><Truck size={20} color="#FFF" /></View>
                        </TouchableOpacity>
                    </View>
                )}

            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F1F5F9', alignItems: 'center' },
    maxWidthWrapper: { flex: 1, width: '100%', maxWidth: MAX_WIDTH, backgroundColor: '#F8FAFC', position: 'relative' },
    headerContainer: { position: 'absolute', top: 0, width: '100%', zIndex: 100 },
    headerBlur: { borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.3)' },
    header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 15, paddingTop: Platform.OS === 'android' ? 40 : 10 },
    headerTitleContainer: { flex: 1 },
    headerSubtitle: { fontSize: 22, fontFamily: 'Inter-Black', color: '#0F172A'},
    headerTitle: { fontSize: 22, fontFamily: 'Inter-Black', color: '#F97316' },
    profileWrapper: { width: 42, height: 42, borderRadius: 21, borderWidth: 2, borderColor: '#FFF' },
    avatarImg: { width: '100%', height: '100%', borderRadius: 21 },
    scrollContent: { paddingHorizontal: 20 },
    
    // Explore
    searchContainer: { marginVertical: 20 },
    searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', borderRadius: 20, paddingHorizontal: 15, height: 64, borderWidth: 1, borderColor: '#E2E8F0' },
    searchBoxActive: { borderColor: '#F97316' },
    input: { flex: 1, marginLeft: 12, fontSize: 16, fontFamily: 'Inter-Reg', color: '#0F172A' },
    filterIconButton: { backgroundColor: '#F97316', width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    grid: { gap: 16 },
    card: { backgroundColor: '#FFF', borderRadius: 24, padding: 20, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 20 },
    cardHeader: { flexDirection: 'row', alignItems: 'center' },
    logoContainer: { width: 56, height: 56, borderRadius: 16, backgroundColor: '#F8FAFC', overflow: 'hidden' },
    logo: { width: '100%', height: '100%' },
    cardMainInfo: { flex: 1, marginLeft: 14 },
    cardName: { fontSize: 16, fontFamily: 'Inter-Bold', color: '#0F172A' },
    statsRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
    ratingTag: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF7ED', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
    ratingText: { fontSize: 12, fontFamily: 'Inter-Bold', color: '#C2410C', marginLeft: 3 },
    moyensText: { fontSize: 12, color: '#94A3B8', marginLeft: 6 },
    
    // PRIX EN ORANGE
    priceValue: { fontSize: 18, fontFamily: 'Inter-Black', color: '#0F172A' },

    // Tracking & Profile Shared
    pagePadding: { paddingTop: 20 },
    sectionTitle: { fontSize: 18, fontFamily: 'Inter-Bold', color: '#0F172A', marginBottom: 20 },
    
    // Tracking Specific
    trackingCard: { backgroundColor: '#FFF', borderRadius: 24, padding: 24, borderWidth: 1, borderColor: '#F1F5F9' },
    trackingHeader: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 30 },
    packageIconBox: { width: 50, height: 50, borderRadius: 15, backgroundColor: '#FFF7ED', justifyContent: 'center', alignItems: 'center' },
    trackingId: { fontSize: 12, color: '#94A3B8', fontFamily: 'Inter-Semi' },
    trackingStatus: { fontSize: 16, color: '#0F172A', fontFamily: 'Inter-Bold' },
    timeline: { gap: 0 },
    timelineItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 15, height: 60 },
    dotActive: { width: 14, height: 14, borderRadius: 7, backgroundColor: '#F97316', zIndex: 2 },
    dot: { width: 14, height: 14, borderRadius: 7, backgroundColor: '#E2E8F0', zIndex: 2 },
    lineActive: { position: 'absolute', left: 6, top: 14, width: 2, height: 50, backgroundColor: '#F97316' },
    line: { position: 'absolute', left: 6, top: 14, width: 2, height: 50, backgroundColor: '#E2E8F0' },
    timelineText: { fontSize: 14, color: '#64748B', fontFamily: 'Inter-Reg' },
    timelineTextBold: { fontSize: 14, color: '#0F172A', fontFamily: 'Inter-Bold' },
    timelineTextInactive: { fontSize: 14, color: '#CBD5E1', fontFamily: 'Inter-Reg' },

    // Profile Specific
    profileHero: { alignItems: 'center', marginBottom: 30 },
    largeAvatarContainer: { position: 'relative' },
    largeAvatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 4, borderColor: '#FFF' },
    editBadge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#F97316', width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: '#F8FAFC' },
    userName: { fontSize: 22, fontFamily: 'Inter-Black', color: '#0F172A', marginTop: 15 },
    userRole: { fontSize: 14, color: '#94A3B8', fontFamily: 'Inter-Semi' },
    menuGroup: { backgroundColor: '#FFF', borderRadius: 24, padding: 8 },
    menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 15 },
    menuText: { flex: 1, fontSize: 15, fontFamily: 'Inter-Semi', color: '#334155' },

    // Tabs
    tabBar: { position: 'absolute', bottom: 0, width: '100%', borderTopWidth: 1, borderTopColor: 'rgba(0,0,0,0.05)' },
    tabInner: { flexDirection: 'row', justifyContent: 'space-around', paddingTop: 15, paddingBottom: Platform.OS === 'ios' ? 35 : 20 },
    tabItem: { alignItems: 'center', gap: 4 },
    tabLabel: { fontSize: 10, fontFamily: 'Inter-Bold', color: '#94A3B8' },
    tabLabelActive: { color: '#F97316' },

    // FAB (BOUTON NOUVELLE EXPÉDITION EN #0F172A)
    fabWrapper: { position: 'absolute', bottom: 100, left: 20, right: 20 },
    fabTouch: { 
        backgroundColor: '#0F172A', 
        borderRadius: 22, 
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        paddingHorizontal: 25, 
        height: 64,
        elevation: 8,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 }
    },
    fabText: { color: '#FFF', fontSize: 16, fontFamily: 'Inter-Bold' },
    fabIconBox: { 
        backgroundColor: 'rgba(255,255,255,0.1)', 
        width: 40, 
        height: 40, 
        borderRadius: 12, 
        justifyContent: 'center', 
        alignItems: 'center' 
    }
});