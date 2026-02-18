import {
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    useFonts
} from '@expo-google-fonts/inter';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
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
import Svg, { Defs, Path, Stop, LinearGradient as SvgGradient } from 'react-native-svg';

const MAX_WIDTH = 500;

const MARKET_DATA = [
    { id: '1', label: 'MAÏS', trend: '-0.15%', up: false },
    { id: '2', label: 'SORGHO', trend: '+0.95%', up: true },
    { id: '3', label: 'CAJOU', trend: '+4.10%', up: true },
    { id: '4', label: 'MIL', trend: '+1.20%', up: true },
];

const ACTIVE_CROPS = [
    { id: '1', name: 'Maïs - Champ Nord', planted: 'il y a 45 jours', status: 'OPTIMAL', progress: '75%', color: '#10B981' },
    { id: '2', name: 'Cacao - Colline', planted: 'Culture permanente', status: 'ATTENTION', progress: '40%', color: '#F97316' },
];

export default function DashboardAgroConnect() {
    const { width: SCREEN_WIDTH } = useWindowDimensions();
    const CONTAINER_WIDTH = useMemo(() => Math.min(SCREEN_WIDTH, MAX_WIDTH), [SCREEN_WIDTH]);
    const router = useRouter();
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    const THEME = {
        primary: '#10B981',
        accent: '#F97316',
        bg: isDark ? '#0F172A' : '#F8FAFC',
        card: isDark ? '#1E293B' : '#FFFFFF',
        text: isDark ? '#F8FAFC' : '#0F172A',
        muted: isDark ? '#94A3B8' : '#64748B',
        border: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
    };

    let [fontsLoaded] = useFonts({
        'Inter-Reg': Inter_400Regular,
        'Inter-Med': Inter_500Medium,
        'Inter-Semi': Inter_600SemiBold,
        'Inter-Bold': Inter_700Bold,
    });

    const scrollRef = useRef<ScrollView>(null);
    const [scrollX, setScrollX] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            if (scrollRef.current) {
                const nextX = scrollX + 0.8;
                scrollRef.current.scrollTo({ x: nextX > 1200 ? 0 : nextX, animated: false });
                setScrollX(nextX > 1200 ? 0 : nextX);
            }
        }, 25);
        return () => clearInterval(interval);
    }, [scrollX]);

    const font = (f: string) => fontsLoaded ? f : (Platform.OS === 'ios' ? 'System' : 'sans-serif');

    if (!fontsLoaded) return null;

    return (
        <View style={[styles.outerContainer, { backgroundColor: THEME.bg }]}>
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                <SafeAreaView style={{ flex: 1 }}>

                    {/* --- HEADER --- */}
                    <View style={styles.header}>
                        <View style={styles.userInfo}>
                            <TouchableOpacity style={[styles.avatarBorder, { borderColor: THEME.primary }]}>
                                <Image source={require('../../../assets/images/p1.jpg')} style={styles.avatar} />
                                <View style={styles.onlineBadge} />
                            </TouchableOpacity>
                            <View style={styles.userText}>
                                <Text style={[styles.greeting, { fontFamily: font('Inter-Reg'), color: THEME.muted }]}>Bonjour, Agriculteur</Text>
                                <Text style={[styles.appName, { fontFamily: font('Inter-Bold'), color: THEME.text }]}>AgroConnect Africa</Text>
                            </View>
                        </View>
                        <TouchableOpacity
                            style={[styles.notifButton, { backgroundColor: THEME.card }]}
                            onPress={() => router.push('/notifications')}
                        >
                            <Ionicons name="notifications" size={20} color={THEME.text} />
                            <View style={styles.notifBadge} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView 
                        showsVerticalScrollIndicator={false} 
                        contentContainerStyle={styles.scrollBody}
                    >
                        {/* --- WEATHER HERO --- */}
                        <View style={styles.weatherContainer}>
                            <LinearGradient
                                colors={['#FF8C00', '#F97316']}
                                start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                                style={styles.weatherHeroCard}
                            >
                                <View style={styles.weatherTopRow}>
                                    <View>
                                        <Text style={[styles.weatherCity, { fontFamily: font('Inter-Bold') }]}>DAKAR, SN</Text>
                                        <Text style={[styles.weatherTemp, { fontFamily: font('Inter-Bold') }]}>31°</Text>
                                    </View>
                                    <MaterialCommunityIcons name="weather-sunny" size={64} color="#FBBF24" />
                                </View>
                                <View style={styles.weatherDivider} />
                                <View style={styles.weatherMetrics}>
                                    <View style={styles.metricItem}>
                                        <Ionicons name="water" size={16} color="white" />
                                        <Text style={[styles.metricText, { fontFamily: font('Inter-Semi') }]}>10% Hum.</Text>
                                    </View>
                                    <View style={styles.metricItem}>
                                        <Ionicons name="leaf" size={16} color="white" />
                                        <Text style={[styles.metricText, { fontFamily: font('Inter-Semi') }]}>Optimal</Text>
                                    </View>
                                    <TouchableOpacity style={styles.weatherDetailsBtn}>
                                        <Text style={[styles.weatherDetailsBtnText, { fontFamily: font('Inter-Bold') }]}>VOIR PLUS</Text>
                                    </TouchableOpacity>
                                </View>
                            </LinearGradient>
                        </View>

                        {/* --- SERVICES (Vérifiez bien que router.push correspond à vos fichiers) --- */}
                        <View style={styles.paddingH}>
                            <Text style={[styles.sectionTitle, { fontFamily: font('Inter-Bold'), color: THEME.text }]}>Services</Text>
                            <View style={styles.quickGrid}>
                                <QuickAction icon="robot" label="IA ASSIST" theme={THEME} font={font} color="#6366F1" onPress={() => router.push('/tableau-de-bord/assistant')} />
                                <QuickAction icon="seed" label="MARCHÉ" theme={THEME} font={font} color="#10B981" onPress={() => router.push('/marche/produit')} />
                                <QuickAction icon="truck-delivery" label="LOGISTIQUE" theme={THEME} font={font} color="#F59E0B" onPress={() => router.push('/(logistique)/suivi')} />
                            </View>
                        </View>

                        {/* --- BENTO STATS --- */}
                        <View style={styles.bentoRow}>
                            <View style={[styles.statWidget, { backgroundColor: THEME.card }]}>
                                <View style={[styles.miniIconBg, { backgroundColor: '#38BDF820' }]}>
                                    <MaterialCommunityIcons name="water-percent" size={20} color="#38BDF8" />
                                </View>
                                <Text style={[styles.statPercent, { color: '#38BDF8', fontFamily: font('Inter-Bold') }]}>65%</Text>
                                <Text style={[styles.bentoVal, { fontFamily: font('Inter-Semi'), color: THEME.text }]}>Humidité Sol</Text>
                            </View>
                            <View style={[styles.statWidget, { backgroundColor: THEME.card }]}>
                                <View style={[styles.miniIconBg, { backgroundColor: '#10B98120' }]}>
                                    <MaterialCommunityIcons name="shield-check" size={20} color="#10B981" />
                                </View>
                                <Text style={[styles.statPercent, { color: '#10B981', fontFamily: font('Inter-Bold') }]}>90%</Text>
                                <Text style={[styles.bentoVal, { fontFamily: font('Inter-Semi'), color: THEME.text }]}>Santé Global</Text>
                            </View>
                        </View>

                        {/* --- MARKET TICKER --- */}
                        <View style={styles.marketSection}>
                            <View style={styles.sectionHeaderRow}>
                                <Text style={[styles.sectionTitle, { fontFamily: font('Inter-Bold'), color: THEME.text, paddingHorizontal: 20 }]}>Prix du Marché</Text>
                                <View style={styles.liveBadge}><View style={styles.liveDot} /><Text style={[styles.liveText, { fontFamily: font('Inter-Bold') }]}>LIVE</Text></View>
                            </View>
                            <ScrollView ref={scrollRef} horizontal scrollEnabled={false} showsHorizontalScrollIndicator={false} contentContainerStyle={styles.marketScroll}>
                                {[...MARKET_DATA, ...MARKET_DATA, ...MARKET_DATA].map((item, i) => (
                                    <TouchableOpacity key={i} style={[styles.marketCardMini, { backgroundColor: THEME.card, borderColor: THEME.border }]} onPress={() => router.push('/marche')}>
                                        <Text style={[styles.marketLabelMini, { fontFamily: font('Inter-Semi'), color: THEME.muted }]}>{item.label}</Text>
                                        <Text style={[styles.marketTrendMini, { color: item.up ? THEME.primary : '#EF4444', fontFamily: font('Inter-Bold') }]}>{item.trend}</Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>

                        {/* --- PARCELLES --- */}
                        <View style={styles.paddingH}>
                            <Text style={[styles.sectionTitle, { fontFamily: font('Inter-Bold'), color: THEME.text, marginBottom: 16 }]}>Mes Parcelles</Text>
                            {ACTIVE_CROPS.map(crop => (
                                <TouchableOpacity
                                    key={crop.id}
                                    style={[styles.cropCard, { backgroundColor: THEME.card }]}
                                    onPress={() => router.push('/tableau-de-bord/champs_detail')}
                                    activeOpacity={0.7}
                                >
                                    <View style={styles.cropTop}>
                                        <View style={[styles.cropIconBg, { backgroundColor: crop.color + '15' }]}>
                                            <MaterialCommunityIcons name={crop.id === '1' ? 'corn' : 'tree'} size={24} color={crop.color} />
                                        </View>
                                        <View style={{ flex: 1, marginLeft: 16 }}>
                                            <Text style={[styles.cropName, { fontFamily: font('Inter-Bold'), color: THEME.text }]}>{crop.name}</Text>
                                            <Text style={[styles.smallLabel, { fontFamily: font('Inter-Med'), color: THEME.muted }]}>{crop.planted}</Text>
                                        </View>
                                        <View style={[styles.statusBadge, { backgroundColor: crop.status === 'OPTIMAL' ? '#10B98120' : '#F59E0B20' }]}>
                                            <Text style={[styles.statusText, { color: crop.status === 'OPTIMAL' ? THEME.primary : '#F59E0B', fontFamily: font('Inter-Bold') }]}>{crop.status}</Text>
                                        </View>
                                    </View>
                                    <View style={styles.progressSection}>
                                        <View style={[styles.progressBg, { backgroundColor: isDark ? '#334155' : '#F1F5F9' }]}>
                                            <View style={[styles.progressFill, { width: crop.progress, backgroundColor: crop.color }]} />
                                        </View>
                                        <Text style={[styles.progressVal, { fontFamily: font('Inter-Bold'), color: THEME.text }]}>{crop.progress}</Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* --- CHART --- */}
                        <View style={[styles.paddingH, { marginTop: 10 }]}>
                            <View style={styles.sectionHeaderRow}>
                                <Text style={[styles.sectionTitle, { fontFamily: font('Inter-Bold'), color: THEME.text }]}>Croissance Globale</Text>
                                <Text style={{ fontSize: 12, color: THEME.primary, fontFamily: font('Inter-Bold'), marginRight: 20 }}>+12.5%</Text>
                            </View>
                            <View style={[styles.chartCard, { backgroundColor: THEME.card, borderColor: THEME.border }]}>
                                <Svg height="100" width={CONTAINER_WIDTH - 80}>
                                    <Defs>
                                        <SvgGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                                            <Stop offset="0" stopColor={THEME.primary} stopOpacity="0.3" />
                                            <Stop offset="1" stopColor={THEME.primary} stopOpacity="0" />
                                        </SvgGradient>
                                    </Defs>
                                    <Path
                                        d="M0,80 Q50,20 100,50 T200,30 T300,70 T400,20"
                                        fill="none"
                                        stroke={THEME.primary}
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                    />
                                    <Path
                                        d="M0,80 Q50,20 100,50 T200,30 T300,70 T400,20 V100 H0 Z"
                                        fill="url(#grad)"
                                    />
                                </Svg>
                                <View style={styles.chartDays}>
                                    {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((day, i) => (
                                        <Text key={i} style={[styles.chartDayText, { color: THEME.muted, fontFamily: font('Inter-Reg') }]}>{day}</Text>
                                    ))}
                                </View>
                            </View>
                        </View>

                        {/* Espacement pour ne pas être caché par la navbar */}
                        <View style={{ height: 120 }} />
                    </ScrollView>

                    {/* --- BOTTOM NAVBAR (CORRIGÉ POUR MOBILE) --- */}
                    <View style={styles.navWrapper} pointerEvents="box-none">
                        <View style={[styles.bottomNav, { backgroundColor: THEME.card, borderTopColor: THEME.border }]}>
                            <TouchableOpacity style={styles.navItem} onPress={() => router.push('/')}>
                                <Ionicons name="home" size={22} color={THEME.primary} />
                                <Text style={[styles.navLabel, { color: THEME.primary, fontFamily: font('Inter-Bold') }]}>Accueil</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.navItem} onPress={() => router.push('/maps')}>
                                <Ionicons name="map-outline" size={22} color={THEME.muted} />
                                <Text style={[styles.navLabel, { color: THEME.muted, fontFamily: font('Inter-Semi') }]}>Maps</Text>
                            </TouchableOpacity>

                            <View style={styles.fabWrapper} pointerEvents="box-none">
                                <TouchableOpacity style={styles.fabContainer} onPress={() => router.push('/ajouter')}>
                                    <LinearGradient colors={[THEME.primary, '#059669']} style={styles.fab}>
                                        <Ionicons name="add" size={28} color="white" />
                                    </LinearGradient>
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity style={styles.navItem} onPress={() => router.push('/marche')}>
                                <Ionicons name="stats-chart-outline" size={22} color={THEME.muted} />
                                <Text style={[styles.navLabel, { color: THEME.muted, fontFamily: font('Inter-Semi') }]}>Marché</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.navItem} onPress={() => router.push('/tableau-de-bord/profil')}>
                                <Ionicons name="person-outline" size={22} color={THEME.muted} />
                                <Text style={[styles.navLabel, { color: THEME.muted, fontFamily: font('Inter-Semi') }]}>Profil</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                </SafeAreaView>
            </View>
        </View>
    );
}

const QuickAction = ({ icon, label, theme, font, color, onPress }: any) => (
    <TouchableOpacity
        style={[styles.serviceBox, { backgroundColor: theme.card }]}
        onPress={onPress}
        activeOpacity={0.7}
    >
        <View style={[styles.serviceIconBg, { backgroundColor: color + '15' }]}>
            <MaterialCommunityIcons name={icon as any} size={26} color={color} />
        </View>
        <Text style={[styles.serviceText, { fontFamily: font('Inter-Bold'), color: theme.text }]}>{label}</Text>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    outerContainer: { flex: 1, alignItems: 'center' },
    innerContainer: { flex: 1 },
    header: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        paddingHorizontal: 20, 
        paddingTop: Platform.OS === 'android' ? 40 : 10, 
        marginBottom: 20 
    },
    userInfo: { flexDirection: 'row', alignItems: 'center' },
    avatarBorder: { 
        padding: 2, 
        borderRadius: 30, 
        borderWidth: 1.5,
        position: 'relative'
    },
    avatar: { width: 44, height: 44, borderRadius: 30 },
    onlineBadge: {
        width: 12, height: 12, borderRadius: 6,
        backgroundColor: '#10B981',
        position: 'absolute', bottom: -2, right: -2,
        borderWidth: 2, borderColor: '#fff'
    },
    userText: { marginLeft: 12 },
    greeting: { fontSize: 12 },
    appName: { fontSize: 18, letterSpacing: -0.5 },
    notifButton: { 
        width: 44, height: 44, borderRadius: 14, 
        justifyContent: 'center', alignItems: 'center',
        elevation: 2
    },
    notifBadge: { 
        width: 8, height: 8, borderRadius: 4, 
        backgroundColor: '#EF4444', position: 'absolute', 
        top: 12, right: 12, borderWidth: 1.5, borderColor: '#FFF' 
    },
    scrollBody: { paddingBottom: 20 },
    weatherContainer: { paddingHorizontal: 20, marginBottom: 25 },
    weatherHeroCard: {
        borderRadius: 30, padding: 24, height: 200,
        elevation: 8,
        overflow: 'hidden'
    },
    weatherTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    weatherCity: { color: 'white', opacity: 0.8, fontSize: 12, letterSpacing: 1 },
    weatherTemp: { fontSize: 64, color: 'white', marginTop: -5 },
    weatherDivider: { height: 1, backgroundColor: 'rgba(255,255,255,0.15)', marginVertical: 15 },
    weatherMetrics: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    metricItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    metricText: { color: 'white', fontSize: 13 },
    weatherDetailsBtn: { 
        backgroundColor: 'rgba(255,255,255,0.2)', 
        paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 
    },
    weatherDetailsBtnText: { color: 'white', fontSize: 10 },
    paddingH: { paddingHorizontal: 20 },
    sectionTitle: { fontSize: 16, marginBottom: 15 },
    quickGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
    serviceBox: { 
        width: '31%', borderRadius: 24, padding: 16, 
        alignItems: 'center', elevation: 2 
    },
    serviceIconBg: { marginBottom: 12, padding: 10, borderRadius: 18 },
    serviceText: { fontSize: 10, textAlign: 'center' },
    bentoRow: { flexDirection: 'row', paddingHorizontal: 20, gap: 15, marginBottom: 30 },
    statWidget: { 
        flex: 1, borderRadius: 28, padding: 20, elevation: 2 
    },
    miniIconBg: { width: 36, height: 36, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
    statPercent: { fontSize: 24, marginBottom: 4 },
    bentoVal: { fontSize: 13, opacity: 0.7 },
    marketSection: { marginBottom: 30 },
    sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
    liveBadge: { 
        flexDirection: 'row', alignItems: 'center', 
        backgroundColor: '#EF444415', paddingHorizontal: 10, 
        paddingVertical: 4, borderRadius: 10 
    },
    liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#EF4444', marginRight: 6 },
    liveText: { fontSize: 10, color: '#EF4444' },
    marketScroll: { paddingLeft: 20 },
    marketCardMini: { 
        borderRadius: 20, padding: 15, marginRight: 12, 
        width: 110, alignItems: 'center', borderWidth: 1 
    },
    marketLabelMini: { fontSize: 10, marginBottom: 5 },
    marketTrendMini: { fontSize: 16 },
    cropCard: { borderRadius: 28, padding: 20, marginBottom: 15, elevation: 2 },
    cropTop: { flexDirection: 'row', alignItems: 'center' },
    cropIconBg: { padding: 12, borderRadius: 16 },
    cropName: { fontSize: 16 },
    smallLabel: { fontSize: 11, marginTop: 2, opacity: 0.6 },
    statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
    statusText: { fontSize: 10 },
    progressSection: { flexDirection: 'row', alignItems: 'center', marginTop: 20, gap: 15 },
    progressBg: { flex: 1, height: 8, borderRadius: 10, overflow: 'hidden' },
    progressFill: { height: '100%', borderRadius: 10 },
    progressVal: { fontSize: 14, minWidth: 35 },
    chartCard: { padding: 20, borderRadius: 24, borderWidth: 1, elevation: 2 },
    chartDays: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginTop: 15 },
    chartDayText: { fontSize: 11, opacity: 0.5 },
    
    // --- NAVIGATION CORRIGÉE ---
    navWrapper: { 
        position: 'absolute', 
        bottom: 0, 
        left: 0, 
        right: 0, 
        height: 90, 
        justifyContent: 'flex-end'
    },
    bottomNav: {
        width: '100%', 
        height: 70, 
        flexDirection: 'row',
        justifyContent: 'space-around', 
        alignItems: 'center', 
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        elevation: 25, 
        shadowColor: "#000", 
        shadowOpacity: 0.1, 
        shadowRadius: 10,
        borderTopWidth: 1
    },
    navItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    navLabel: { fontSize: 10, marginTop: 4 },
    fabWrapper: {
        width: 70,
        height: 70,
        alignItems: 'center',
    },
    fabContainer: { 
        top: -30, // Sort de la barre
        zIndex: 10
    },
    fab: {
        width: 60, height: 60, borderRadius: 20,
        justifyContent: 'center', alignItems: 'center',
        elevation: 8, shadowColor: '#10B981', shadowOpacity: 0.3, shadowRadius: 10,
        borderWidth: 4, borderColor: 'white'
    },
});