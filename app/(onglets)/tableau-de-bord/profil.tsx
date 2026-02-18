import {
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    useFonts
} from '@expo-google-fonts/inter';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import {
    Alert,
    Image,
    Platform,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    useColorScheme,
    useWindowDimensions
} from 'react-native';

const MAX_WIDTH = 500;

export default function ProfileAgroConnect() {
    const { width: SCREEN_WIDTH } = useWindowDimensions();
    const CONTAINER_WIDTH = useMemo(() => Math.min(SCREEN_WIDTH, MAX_WIDTH), [SCREEN_WIDTH]);
    const router = useRouter();
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    // Thème cohérent avec le Dashboard
    const THEME = {
        primary: '#10B981',
        primaryDark: '#059669',
        bg: isDark ? '#0F172A' : '#F8FAFC',
        card: isDark ? '#1E293B' : '#FFFFFF',
        text: isDark ? '#F8FAFC' : '#1E293B',
        muted: isDark ? '#94A3B8' : '#64748B',
        border: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
        accentGold: '#F59E0B',
    };

    let [fontsLoaded] = useFonts({
        'Inter-Reg': Inter_400Regular,
        'Inter-Med': Inter_500Medium,
        'Inter-Semi': Inter_600SemiBold,
        'Inter-Bold': Inter_700Bold,
    });

    const font = (f: string) => fontsLoaded ? f : (Platform.OS === 'ios' ? 'System' : 'sans-serif');

    // --- FONCTIONS DE GESTION ---
    const handleLogout = () => {
        Alert.alert(
            "Déconnexion",
            "Souhaitez-vous vraiment quitter l'application ?",
            [
                { text: "Annuler", style: "cancel" },
                { 
                    text: "Déconnexion", 
                    style: "destructive", 
                    onPress: () => {
                        console.log("User logged out");
                        // router.replace('/login'); // À décommenter une fois la route login créée
                    } 
                }
            ]
        );
    };

    const handleEditProfile = () => {
        // Redirection vers la page d'édition (à créer)
        router.push('/modifier-profil');
    };

    if (!fontsLoaded) return null;

    return (
        <View style={[styles.outerContainer, { backgroundColor: THEME.bg }]}>
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                <SafeAreaView style={{ flex: 1 }}>
                    
                    {/* --- HEADER --- */}
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => router.back()} style={[styles.headerCircleBtn, { backgroundColor: THEME.card }]}>
                            <Ionicons name="chevron-back" size={22} color={THEME.text} />
                        </TouchableOpacity>
                        <Text style={[styles.headerTitle, { fontFamily: font('Inter-Bold'), color: THEME.text }]}>PROFIL</Text>
                        <TouchableOpacity 
                            onPress={() => router.push('/parametres')}
                            style={[styles.headerCircleBtn, { backgroundColor: THEME.card }]}
                        >
                            <Ionicons name="settings-outline" size={22} color={THEME.text} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollBody}>
                        
                        {/* --- HERO SECTION --- */}
                        <View style={styles.heroSection}>
                            <View style={styles.avatarWrapper}>
                                <Image 
                                    source={require('../../../assets/images/p1.jpg')} 
                                    style={[styles.avatar, { borderColor: THEME.card }]} 
                                />
                                <View style={[styles.starBadge, { backgroundColor: THEME.accentGold, borderColor: THEME.card }]}>
                                    <MaterialIcons name="star" size={14} color="white" />
                                </View>
                            </View>
                            
                            <Text style={[styles.userName, { fontFamily: font('Inter-Bold'), color: THEME.text }]}>Kofi Mensah</Text>
                            <Text style={[styles.userSubText, { fontFamily: font('Inter-Med'), color: THEME.muted }]}>Kumasi, Ghana • Premium Farmer</Text>

                            <View style={[styles.verifiedChip, { backgroundColor: isDark ? '#064E3B' : '#F0FDF4', borderColor: isDark ? '#065F46' : '#DCFCE7' }]}>
                                <MaterialIcons name="verified" size={16} color={THEME.primary} />
                                <Text style={[styles.verifiedText, { fontFamily: font('Inter-Bold'), color: THEME.primary }]}>VENDEUR VÉRIFIÉ</Text>
                            </View>

                            <TouchableOpacity style={styles.editButton} activeOpacity={0.8} onPress={handleEditProfile}>
                                <LinearGradient colors={[THEME.primary, THEME.primaryDark]} style={styles.editGradient}>
                                    <Text style={[styles.editButtonText, { fontFamily: font('Inter-Bold') }]}>MODIFIER LE PROFIL</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>

                        {/* --- STATS --- */}
                        <View style={styles.statsRow}>
                            <StatBox icon="map" val="25.4" label="HECTARES" theme={THEME} font={font} />
                            <StatBox icon="eco" val="06" label="CULTURES" theme={THEME} font={font} />
                            <StatBox icon="payments" val="142" label="VENTES" theme={THEME} font={font} />
                        </View>

                        {/* --- MENU SECTION (GESTION DU COMPTE) --- */}
                        <View style={styles.section}>
                            <Text style={[styles.sectionTitle, { fontFamily: font('Inter-Bold'), color: THEME.muted }]}>GESTION DU COMPTE</Text>
                            <View style={[styles.menuWrapper, { backgroundColor: THEME.card, borderColor: THEME.border }]}>
                                <MenuRow 
                                    icon="credit-card" 
                                    label="Méthodes de Paiement" 
                                    theme={THEME} font={font} 
                                    onPress={() => router.push('/paiements')}
                                />
                                <MenuRow 
                                    icon="security" 
                                    label="Sécurité & Confidentialité" 
                                    theme={THEME} font={font} 
                                    onPress={() => router.push('/securite')}
                                />
                                <MenuRow 
                                    icon="help-outline" 
                                    label="Aide & Support" 
                                    theme={THEME} font={font} 
                                    onPress={() => router.push('/support')}
                                />
                                <MenuRow 
                                    icon="logout" 
                                    label="Déconnexion" 
                                    theme={THEME} font={font} 
                                    color="#EF4444" 
                                    isLast 
                                    onPress={handleLogout}
                                />
                            </View>
                        </View>

                        <View style={{ height: 120 }} />
                    </ScrollView>

                    {/* --- NAVBAR DU DASHBOARD --- */}
                    <View style={styles.navWrapper}>
                        <View style={[styles.bottomNav, { backgroundColor: THEME.card, borderTopColor: THEME.border }]}>
                            <TouchableOpacity style={styles.navItem} onPress={() => router.push('/tableau-de-bord')}>
                                <Ionicons name="home-outline" size={22} color={THEME.muted} />
                                <Text style={[styles.navLabel, { color: THEME.muted, fontFamily: font('Inter-Semi') }]}>Accueil</Text>
                            </TouchableOpacity>
                            
                            <TouchableOpacity style={styles.navItem} onPress={() => router.push('/maps')}>
                                <Ionicons name="map-outline" size={22} color={THEME.muted} />
                                <Text style={[styles.navLabel, { color: THEME.muted, fontFamily: font('Inter-Semi') }]}>Maps</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.fabContainer} onPress={() => router.push('/ajouter')}>
                                <LinearGradient colors={[THEME.primary, '#059669']} style={styles.fab}>
                                    <Ionicons name="add" size={28} color="white" />
                                </LinearGradient>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.navItem} onPress={() => router.push('/marche')}>
                                <Ionicons name="stats-chart-outline" size={22} color={THEME.muted} />
                                <Text style={[styles.navLabel, { color: THEME.muted, fontFamily: font('Inter-Semi') }]}>Marché</Text>
                            </TouchableOpacity>
                            
                            <TouchableOpacity style={styles.navItem}>
                                <Ionicons name="person" size={22} color={THEME.primary} />
                                <Text style={[styles.navLabel, { color: THEME.primary, fontFamily: font('Inter-Bold') }]}>Profil</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                </SafeAreaView>
            </View>
        </View>
    );
}

/* --- COMPOSANTS INTERNES --- */

const StatBox = ({ icon, val, label, theme, font }: any) => (
    <View style={[styles.statBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={[styles.statIconBg, { backgroundColor: theme.primary + '15' }]}>
            <MaterialIcons name={icon} size={20} color={theme.primary} />
        </View>
        <Text style={[styles.statValue, { color: theme.text, fontFamily: font('Inter-Bold') }]}>{val}</Text>
        <Text style={[styles.statLabel, { color: theme.muted, fontFamily: font('Inter-Bold') }]}>{label}</Text>
    </View>
);

const MenuRow = ({ icon, label, theme, font, color, isLast, onPress }: any) => (
    <TouchableOpacity 
        activeOpacity={0.6}
        onPress={onPress}
        style={[styles.menuItem, !isLast && { borderBottomWidth: 1, borderBottomColor: theme.border }]}
    >
        <View style={styles.menuItemLeft}>
            <View style={[styles.menuIconBox, { backgroundColor: color === '#EF4444' ? '#EF444410' : theme.bg }]}>
                <MaterialIcons name={icon} size={20} color={color || theme.primary} />
            </View>
            <Text style={[styles.menuLabel, { color: color || theme.text, fontFamily: font('Inter-Med') }]}>{label}</Text>
        </View>
        {!color && <Ionicons name="chevron-forward" size={16} color={theme.muted} />}
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    outerContainer: { flex: 1, alignItems: 'center' },
    innerContainer: { flex: 1 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 10, paddingBottom: 15 },
    headerCircleBtn: { 
        width: 40, height: 40, borderRadius: 12, 
        justifyContent: 'center', alignItems: 'center',
        shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 5, elevation: 2 
    },
    headerTitle: { fontSize: 14, letterSpacing: 1 },
    scrollBody: { paddingBottom: 120 },
    
    heroSection: { alignItems: 'center', marginTop: 15, paddingHorizontal: 20 },
    avatarWrapper: { position: 'relative' },
    avatar: { width: 110, height: 110, borderRadius: 55, borderWidth: 4 },
    starBadge: { position: 'absolute', bottom: 2, right: 2, width: 28, height: 28, borderRadius: 14, borderWidth: 3, justifyContent: 'center', alignItems: 'center' },
    userName: { fontSize: 24, marginTop: 12 },
    userSubText: { fontSize: 13, marginTop: 4 },
    verifiedChip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginTop: 15, borderWidth: 1 },
    verifiedText: { fontSize: 11, marginLeft: 6 },
    editButton: { marginTop: 20, borderRadius: 14, overflow: 'hidden', elevation: 4, shadowColor: '#10B981', shadowOpacity: 0.3, shadowRadius: 8 },
    editGradient: { paddingHorizontal: 30, paddingVertical: 12 },
    editButtonText: { color: 'white', fontSize: 12 },

    statsRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 30 },
    statBox: { flex: 1, padding: 15, borderRadius: 24, alignItems: 'center', marginHorizontal: 5, elevation: 2, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 10, borderWidth: 1 },
    statIconBg: { width: 32, height: 32, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
    statValue: { fontSize: 18 },
    statLabel: { fontSize: 8, marginTop: 2 },

    section: { marginTop: 35, paddingHorizontal: 20 },
    sectionTitle: { fontSize: 12, letterSpacing: 1.2, marginLeft: 5, marginBottom: 15 },
    menuWrapper: { borderRadius: 24, borderWidth: 1, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 15 },
    menuItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
    menuItemLeft: { flexDirection: 'row', alignItems: 'center', gap: 15 },
    menuIconBox: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    menuLabel: { fontSize: 14 },

    navWrapper: { position: 'absolute', bottom: 0, left: 0, right: 0, alignItems: 'center' },
    bottomNav: {
        width: '100%', height: 85, flexDirection: 'row',
        justifyContent: 'space-around', alignItems: 'center', borderRadius: 25,
        elevation: 20, shadowColor: "#000", shadowOpacity: 0.12, shadowRadius: 20,
        borderTopWidth: 1, paddingBottom: 5
    },
    navItem: { alignItems: 'center', justifyContent: 'center' },
    navLabel: { fontSize: 10, marginTop: 4 },
    fabContainer: { top: -22 },
    fab: {
        width: 64, height: 64, borderRadius: 22,
        justifyContent: 'center', alignItems: 'center',
        elevation: 12, shadowColor: '#10B981', shadowOpacity: 0.4, shadowRadius: 12,
        borderWidth: 4, borderColor: 'white'
    },
});