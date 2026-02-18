import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold, useFonts } from '@expo-google-fonts/inter';
import { Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import {
    ImageBackground,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    useWindowDimensions
} from 'react-native';

const MAX_WIDTH = 500;

const COLORS = {
    primary: '#10B981', 
    bgLight: '#F8FAFC',
    bgDark: '#0d1c17',
    cardDark: '#1a312a',
    textDark: '#0F172A',
    muted: '#64748B',
    borderLight: '#E2E8F0',
    warning: '#F59E0B',
    white: '#FFFFFF',
};

export default function CropDetails() {
    const { width: SCREEN_WIDTH } = useWindowDimensions();
    const CONTAINER_WIDTH = useMemo(() => Math.min(SCREEN_WIDTH, MAX_WIDTH), [SCREEN_WIDTH]);
    const router = useRouter();

    let [fontsLoaded] = useFonts({
        'Inter-Regular': Inter_400Regular,
        'Inter-Medium': Inter_500Medium,
        'Inter-SemiBold': Inter_600SemiBold,
        'Inter-Bold': Inter_700Bold,
    });

    if (!fontsLoaded) return null;

    const isDark = false; 

    return (
        <View style={styles.outerContainer}>
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
            
            <View style={[styles.innerContainer, { 
                width: CONTAINER_WIDTH, 
                backgroundColor: isDark ? COLORS.bgDark : COLORS.bgLight 
            }]}>
                
                {/* Header */}
                <SafeAreaView style={[styles.headerContainer, isDark && styles.borderDark]}>
                    <View style={styles.header}>
                        <TouchableOpacity style={styles.iconBtn} onPress={() => router.back()}>
                            <MaterialIcons name="arrow-back-ios" size={20} color={isDark ? '#FFF' : COLORS.textDark} />
                        </TouchableOpacity>
                        <Text style={[styles.headerTitle, isDark && styles.textWhite]}>Détails Parcelle</Text>
                        <TouchableOpacity style={styles.iconBtn}>
                            <MaterialIcons name="more-horiz" size={24} color={isDark ? '#FFF' : COLORS.textDark} />
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollBody}>
                    
                    {/* Hero Section Interactive */}
                    <TouchableOpacity 
                        activeOpacity={0.9} 
                        onPress={() => router.push('/champs_analyse')}
                        style={styles.heroWrapper}
                    >
                        <ImageBackground 
                            source={{ uri: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=600&auto=format&fit=crop' }}
                            style={styles.heroImage}
                            imageStyle={{ borderRadius: 32 }}
                        >
                            <LinearGradient colors={['transparent', 'rgba(0,0,0,0.7)']} style={styles.heroOverlay}>
                                <View style={styles.heroContent}>
                                    <View style={styles.badge}>
                                        <Text style={styles.badgeText}>SANTÉ OPTIMALE</Text>
                                    </View>
                                    <Text style={styles.heroTitle}>Maïs - Champ Nord</Text>
                                    <View style={styles.locationRow}>
                                        <Ionicons name="location-sharp" size={16} color="rgba(255,255,255,0.8)" />
                                        <Text style={styles.heroSubtitle}>Secteur B12 • Dakar</Text>
                                    </View>
                                </View>
                            </LinearGradient>
                        </ImageBackground>
                    </TouchableOpacity>

                    {/* Stats Grid Rapide */}
                    <View style={styles.statsGrid}>
                        <StatCard icon="leaf" label="Santé" value="94%" />
                        <StatCard icon="water" label="Humidité" value="42%" />
                        <StatCard icon="trending-up" label="Rendement" value="+12%" />
                    </View>

                    {/* Section Capteurs IoT */}
                    <View style={styles.sectionHeaderRow}>
                        <Text style={[styles.sectionTitle, isDark && styles.textWhite]}>Capteurs IoT</Text>
                        <TouchableOpacity onPress={() => router.push('/champs_analyse')}>
                            <Text style={styles.linkText}>Analyse complète ↗</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.paddingH}>
                        <View style={[styles.sensorMainCard, isDark && styles.cardDarkBg]}>
                            <View style={styles.sensorHeader}>
                                <View>
                                    <Text style={styles.sensorSub}>QUALITÉ DU SOL</Text>
                                    <Text style={[styles.sensorValue, isDark && styles.textWhite]}>Excellente</Text>
                                </View>
                                <View style={styles.statusPill}>
                                    <View style={styles.liveDot} />
                                    <Text style={styles.liveText}>LIVE</Text>
                                </View>
                            </View>
                            <View style={styles.chartWrapper}>
                                {[40, 65, 45, 80, 55, 95, 70, 85].map((h, i) => (
                                    <View key={i} style={[styles.bar, { height: `${h}%`, backgroundColor: i === 5 ? COLORS.primary : 'rgba(16, 185, 129, 0.2)' }]} />
                                ))}
                            </View>
                        </View>
                    </View>

                    {/* Widgets Température & Humidité Air */}
                    <View style={styles.statsRow}>
                        <MiniSensor icon="thermometer" label="Temp. Air" value="28.4°C" color="#ea580c" />
                        <MiniSensor icon="opacity" label="Hum. Air" value="72%" color="#2563eb" />
                    </View>

                    {/* IA Assistant - Actions Recommandées */}
                    <Text style={[styles.sectionTitle, isDark && styles.textWhite]}>IA Assistant • Actions</Text>
                    <View style={styles.paddingH}>
                        <TaskItem title="Irrigation Prévue" sub="Activation auto à 18h00" color={COLORS.primary} icon="water" />
                        <TaskItem title="Alerte Azote" sub="Baisse détectée par satellite" color={COLORS.warning} icon="flash" />
                    </View>

                    {/* Calendrier Cultural (Restauré) */}
                    <Text style={[styles.sectionTitle, isDark && styles.textWhite]}>Calendrier Cultural</Text>
                    <View style={styles.timelineContainer}>
                        <TimelineItem title="Semis & Germination" sub="Terminé • 15 Mai" status="done" />
                        <TimelineItem title="Développement" sub="Phase actuelle • Floraison J-10" status="active" />
                        <TimelineItem title="Récolte Estimée" sub="À venir • ~ 15 Septembre" status="todo" isLast />
                    </View>

                    <View style={{ height: 160 }} />
                </ScrollView>

                {/* FAB Fixe */}
                <View style={[styles.fabWrapper, { width: CONTAINER_WIDTH }]}>
                    <TouchableOpacity style={styles.fab} onPress={() => router.push('/tableau-de-bord/champs_analyse')}>
                        <LinearGradient colors={[COLORS.primary, '#059669']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.fabGradient}>
                            <MaterialCommunityIcons name="google-analytics" size={24} color="#FFF" />
                            <Text style={styles.fabText}>Lancer l'Analyse IA</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

// --- Composants Internes ---

const StatCard = ({ icon, label, value }) => (
    <View style={styles.statCard}>
        <View style={styles.iconCircleSmall}><Ionicons name={icon as any} size={18} color={COLORS.primary} /></View>
        <Text style={styles.statLabel}>{label}</Text>
        <Text style={styles.statValue}>{value}</Text>
    </View>
);

const MiniSensor = ({ icon, label, value, color }) => (
    <View style={styles.miniSensor}>
        <View style={[styles.miniIconBox, { backgroundColor: color + '15' }]}>
            <MaterialIcons name={icon as any} size={20} color={color} />
        </View>
        <View>
            <Text style={styles.sensorSub}>{label}</Text>
            <Text style={styles.miniSensorValue}>{value}</Text>
        </View>
    </View>
);

const TaskItem = ({ title, sub, color, icon }) => (
    <View style={[styles.taskItem, { borderLeftColor: color }]}>
        <View style={[styles.taskIconCircle, { backgroundColor: color + '15' }]}>
            <Ionicons name={icon as any} size={20} color={color} />
        </View>
        <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.taskTitle}>{title}</Text>
            <Text style={styles.taskSub} numberOfLines={1}>{sub}</Text>
        </View>
        <TouchableOpacity style={styles.taskBtn}><Ionicons name="chevron-forward" size={18} color={COLORS.muted} /></TouchableOpacity>
    </View>
);

const TimelineItem = ({ title, sub, status, isLast = false }) => (
    <View style={styles.timelineRow}>
        <View style={styles.timelineLeft}>
            {status === 'done' ? <MaterialIcons name="check-circle" size={22} color={COLORS.primary} /> :
             status === 'active' ? <View style={styles.activeDot} /> :
             <MaterialIcons name="radio-button-unchecked" size={22} color={COLORS.borderLight} />}
            {!isLast && <View style={styles.timelineLine} />}
        </View>
        <View style={styles.timelineRight}>
            <Text style={[styles.timelineTitle, status === 'todo' && { color: COLORS.muted }]}>{title}</Text>
            <Text style={[styles.timelineSub, status === 'active' && { color: COLORS.primary }]}>{sub}</Text>
        </View>
    </View>
);

const styles = StyleSheet.create({
    outerContainer: { flex: 1, backgroundColor: '#E2E8F0', alignItems: 'center' },
    innerContainer: { flex: 1, overflow: 'hidden' },
    headerContainer: { backgroundColor: COLORS.white, zIndex: 10 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
    headerTitle: { fontSize: 18, fontFamily: 'Inter-Bold', color: COLORS.textDark },
    iconBtn: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F8FAFC', borderRadius: 16 },
    scrollBody: { paddingBottom: 20 },
    heroWrapper: { padding: 16, marginTop: 10 },
    heroImage: { height: 280, justifyContent: 'flex-end', overflow: 'hidden' },
    heroOverlay: { padding: 24, height: '100%', justifyContent: 'flex-end' },
    heroContent: { flex: 1, justifyContent: 'flex-end' },
    badge: { backgroundColor: COLORS.primary, alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14, marginBottom: 10 },
    badgeText: { fontSize: 10, fontFamily: 'Inter-Bold', color: '#FFF' },
    heroTitle: { color: '#FFF', fontSize: 28, fontFamily: 'Inter-Bold' },
    locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5, gap: 4 },
    heroSubtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 14, fontFamily: 'Inter-Medium' },
    statsGrid: { flexDirection: 'row', paddingHorizontal: 16, gap: 12, marginTop: -40 },
    statCard: { flex: 1, backgroundColor: COLORS.white, padding: 16, borderRadius: 24, alignItems: 'center', elevation: 5 },
    iconCircleSmall: { width: 36, height: 36, borderRadius: 12, backgroundColor: '#F0FDF4', justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
    statLabel: { fontSize: 11, color: COLORS.muted, fontFamily: 'Inter-Medium' },
    statValue: { fontSize: 18, fontFamily: 'Inter-Bold', color: COLORS.textDark },
    sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginTop: 32, marginBottom: 16 },
    sectionTitle: { fontSize: 18, fontFamily: 'Inter-Bold', color: COLORS.textDark, paddingHorizontal: 20, marginTop: 32, marginBottom: 16 },
    linkText: { color: COLORS.primary, fontFamily: 'Inter-SemiBold', fontSize: 14 },
    sensorMainCard: { backgroundColor: COLORS.white, padding: 24, borderRadius: 32 },
    sensorHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
    sensorSub: { fontSize: 10, fontFamily: 'Inter-Bold', color: COLORS.muted, letterSpacing: 1.5 },
    sensorValue: { fontSize: 28, fontFamily: 'Inter-Bold' },
    statusPill: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FEF2F2', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
    liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#EF4444', marginRight: 6 },
    liveText: { fontSize: 10, fontFamily: 'Inter-Bold', color: '#EF4444' },
    chartWrapper: { height: 80, flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
    bar: { flex: 1, borderRadius: 8 },
    statsRow: { flexDirection: 'row', padding: 16, gap: 16 },
    miniSensor: { flex: 1, backgroundColor: COLORS.white, padding: 16, borderRadius: 24, flexDirection: 'row', alignItems: 'center', gap: 12 },
    miniIconBox: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    miniSensorValue: { fontSize: 15, fontFamily: 'Inter-Bold' },
    paddingH: { paddingHorizontal: 16 },
    taskItem: { backgroundColor: COLORS.white, padding: 16, borderRadius: 24, flexDirection: 'row', alignItems: 'center', marginBottom: 12, borderLeftWidth: 6 },
    taskIconCircle: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
    taskTitle: { fontSize: 15, fontFamily: 'Inter-Bold' },
    taskSub: { fontSize: 12, color: COLORS.muted },
    taskBtn: { padding: 4 },
    timelineContainer: { paddingHorizontal: 24, marginTop: 10 },
    timelineRow: { flexDirection: 'row', minHeight: 60 },
    timelineLeft: { alignItems: 'center', width: 22, marginRight: 15 },
    timelineLine: { width: 2, flex: 1, backgroundColor: COLORS.borderLight, marginVertical: 4 },
    timelineRight: { flex: 1, paddingBottom: 15 },
    timelineTitle: { fontSize: 15, fontFamily: 'Inter-Bold' },
    timelineSub: { fontSize: 13, color: COLORS.muted },
    activeDot: { width: 14, height: 14, borderRadius: 7, backgroundColor: COLORS.primary, borderWidth: 3, borderColor: '#ECFDF5' },
    fabWrapper: { position: 'absolute', bottom: 40, alignItems: 'center', paddingHorizontal: 20 },
    fab: { width: '100%', borderRadius: 24, overflow: 'hidden', elevation: 10 },
    fabGradient: { height: 64, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 12 },
    fabText: { fontSize: 16, fontFamily: 'Inter-Bold', color: '#FFF' },
    cardDarkBg: { backgroundColor: '#f97316' },
    textWhite: { color: '#FFF' },
    borderDark: { backgroundColor: COLORS.bgDark }
});