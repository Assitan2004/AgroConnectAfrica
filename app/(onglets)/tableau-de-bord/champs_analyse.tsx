import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
    Dimensions,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Svg, { Defs, Path, Stop, LinearGradient as SvgGradient } from 'react-native-svg';

const { width: WINDOW_WIDTH } = Dimensions.get('window');
const MAX_WIDTH = 500;
const ACTUAL_WIDTH = WINDOW_WIDTH > MAX_WIDTH ? MAX_WIDTH : WINDOW_WIDTH;

const COLORS = {
    primary: '#13eca4',
    secondary: '#6366F1',
    background: '#FBFDFF', // Un peu plus clair/frais
    card: '#FFFFFF',
    text: '#0F172A',
    subText: '#94A3B8', // Plus doux
    border: '#F1F5F9',
    blue: '#3b82f6',
    orange: '#f59e0b',
    green: '#10b981'
};

export default function FieldAnalyticsScreen() {
    return (
        <View style={styles.outerContainer}>
            <SafeAreaView style={[styles.container, { width: ACTUAL_WIDTH }]}>
                <StatusBar barStyle="dark-content" />

                {/* HEADER ÉPURÉ */}
                <View style={styles.header}>
                    <TouchableOpacity style={styles.headerBtn}>
                        <Ionicons name="chevron-back" size={20} color={COLORS.text} />
                    </TouchableOpacity>
                    <View style={styles.headerCenter}>
                        <Text style={styles.headerTitle}>North Field</Text>
                        <View style={styles.statusBadge}>
                            <View style={styles.statusDot} />
                            <Text style={styles.statusText}>Live Analytics</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={styles.headerBtn}>
                        <Ionicons name="notifications-outline" size={20} color={COLORS.text} />
                    </TouchableOpacity>
                </View>

                <ScrollView 
                    showsVerticalScrollIndicator={false} 
                    contentContainerStyle={styles.scrollContent}
                >
                    
                    {/* HERO YIELD - Look Néomorphique léger */}
                    <View style={styles.heroSection}>
                        <Text style={styles.tagline}>RENDEMENT PRÉVU</Text>
                        <View style={styles.yieldRow}>
                            <Text style={styles.mainValue}>12.4</Text>
                            <View style={styles.unitContainer}>
                                <Text style={styles.mainUnit}>Tons/Ha</Text>
                                <View style={styles.trendBadge}>
                                    <Ionicons name="trending-up" size={12} color={COLORS.green} />
                                    <Text style={styles.trendText}>15%</Text>
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* CHART CARD - Design Minimaliste */}
                    <View style={styles.chartBento}>
                        <View style={styles.chartHeader}>
                            <View>
                                <Text style={styles.chartTitle}>Croissance</Text>
                                <Text style={styles.chartSub}>Performance hebdomadaire</Text>
                            </View>
                            <View style={styles.timePills}>
                                <TouchableOpacity style={[styles.pill, styles.pillActive]}>
                                    <Text style={styles.pillTextActive}>1M</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.pill}>
                                    <Text style={styles.pillText}>3M</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                        
                        <View style={styles.svgWrapper}>
                            <Svg height="160" width={ACTUAL_WIDTH - 60} viewBox="0 0 400 120">
                                <Defs>
                                    <SvgGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                                        <Stop offset="0" stopColor={COLORS.primary} stopOpacity="0.3" />
                                        <Stop offset="1" stopColor={COLORS.primary} stopOpacity="0" />
                                    </SvgGradient>
                                </Defs>
                                <Path
                                    d="M0 100 Q 50 80, 100 20 T 200 60 T 300 100 T 400 20 V 120 H 0 Z"
                                    fill="url(#grad)"
                                />
                                <Path
                                    d="M0 100 Q 50 80, 100 20 T 200 60 T 300 100 T 400 20"
                                    stroke={COLORS.primary}
                                    strokeWidth="4"
                                    strokeLinecap="round"
                                    fill="none"
                                />
                            </Svg>
                        </View>
                    </View>

                    {/* COMPOSITION DU SOL - Bento Grid plus propre */}
                    <Text style={styles.sectionLabel}>COMPOSITION DU SOL</Text>
                    <View style={styles.soilGrid}>
                        <SoilBento label="Nitrogène" value="42" unit="mg" progress={0.8} color="#10B981" />
                        <SoilBento label="Phosphore" value="28" unit="mg" progress={0.6} color="#6366F1" />
                    </View>
                    <View style={[styles.soilGrid, {marginTop: 12}]}>
                        <SoilBento label="Potassium" value="35" unit="mg" progress={0.7} color="#F59E0B" />
                        <View style={styles.riskSmallCard}>
                             <Ionicons name="water" size={20} color={COLORS.blue} />
                             <Text style={styles.riskSmallValue}>72%</Text>
                             <Text style={styles.riskSmallLabel}>Humidité</Text>
                        </View>
                    </View>

                    {/* AI RECOMMENDATION - Style Dark Mode flottant */}
                    <View style={styles.aiCard}>
                        <LinearGradient 
                            colors={['#1e293b', '#0f172a']} 
                            style={styles.aiGradient}
                        >
                            <View style={styles.aiHeader}>
                                <View style={styles.aiIconBg}>
                                    <MaterialIcons name="auto-awesome" size={16} color={COLORS.primary} />
                                </View>
                                <Text style={styles.aiTitle}>IA ADVISOR</Text>
                            </View>
                            <Text style={styles.aiText}>
                                Augmentez l'irrigation de <Text style={{color: COLORS.primary, fontWeight: '700'}}>5%</Text> dans le secteur B.
                            </Text>
                            <TouchableOpacity style={styles.aiBtn}>
                                <Text style={styles.aiBtnText}>Optimiser maintenant</Text>
                            </TouchableOpacity>
                        </LinearGradient>
                    </View>

                </ScrollView>
            </SafeAreaView>
        </View>
    );
}

const SoilBento = ({ label, value, unit, progress, color }: any) => (
    <View style={styles.soilBento}>
        <Text style={styles.soilBentoLabel}>{label}</Text>
        <Text style={styles.soilBentoValue}>{value}<Text style={styles.soilBentoUnit}> {unit}</Text></Text>
        <View style={styles.miniProgress}>
            <View style={[styles.miniProgressFill, { width: `${progress * 100}%`, backgroundColor: color }]} />
        </View>
    </View>
);

const styles = StyleSheet.create({
    outerContainer: { flex: 1, backgroundColor: '#F1F5F9', alignItems: 'center' },
    container: { flex: 1, backgroundColor: COLORS.background },
    header: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        paddingHorizontal: 24, 
        paddingVertical: 20 
    },
    headerBtn: { 
        width: 40, 
        height: 40, 
        borderRadius: 12, 
        backgroundColor: COLORS.card, 
        justifyContent: 'center', 
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border
    },
    headerCenter: { alignItems: 'center' },
    headerTitle: { fontSize: 16, fontWeight: '700', color: COLORS.text },
    statusBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
    statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.primary },
    statusText: { fontSize: 10, fontWeight: '600', color: COLORS.subText, letterSpacing: 0.3 },
    
    scrollContent: { paddingHorizontal: 24, paddingBottom: 40 },
    
    heroSection: { marginTop: 10, marginBottom: 25 },
    tagline: { fontSize: 11, fontWeight: '800', color: COLORS.subText, letterSpacing: 1 },
    yieldRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 8 },
    mainValue: { fontSize: 56, fontWeight: '800', color: COLORS.text, lineHeight: 60 },
    unitContainer: { marginLeft: 10, justifyContent: 'center' },
    mainUnit: { fontSize: 16, fontWeight: '600', color: COLORS.subText },
    trendBadge: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        gap: 2, 
        backgroundColor: '#f0fdf4', 
        paddingHorizontal: 6, 
        paddingVertical: 2, 
        borderRadius: 6,
        marginTop: 4
    },
    trendText: { fontSize: 12, fontWeight: '700', color: COLORS.green },

    chartBento: { 
        backgroundColor: COLORS.card, 
        borderRadius: 24, 
        padding: 20, 
        borderWidth: 1,
        borderColor: COLORS.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.02,
        shadowRadius: 10,
    },
    chartHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
    chartTitle: { fontSize: 16, fontWeight: '700', color: COLORS.text },
    chartSub: { fontSize: 12, color: COLORS.subText, marginTop: 2 },
    timePills: { flexDirection: 'row', backgroundColor: '#F8FAFC', borderRadius: 10, padding: 4 },
    pill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
    pillActive: { backgroundColor: '#FFF', elevation: 1 },
    pillText: { fontSize: 11, fontWeight: '700', color: COLORS.subText },
    pillTextActive: { fontSize: 11, fontWeight: '700', color: COLORS.text },
    svgWrapper: { alignItems: 'center', overflow: 'hidden' },

    sectionLabel: { fontSize: 12, fontWeight: '800', color: COLORS.text, marginTop: 30, marginBottom: 16 },
    soilGrid: { flexDirection: 'row', gap: 12 },
    soilBento: { flex: 1, backgroundColor: COLORS.card, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: COLORS.border },
    soilBentoLabel: { fontSize: 11, fontWeight: '600', color: COLORS.subText, marginBottom: 8 },
    soilBentoValue: { fontSize: 24, fontWeight: '800', color: COLORS.text },
    soilBentoUnit: { fontSize: 12, color: COLORS.subText },
    miniProgress: { height: 6, backgroundColor: '#F1F5F9', borderRadius: 3, marginTop: 12 },
    miniProgressFill: { height: '100%', borderRadius: 3 },

    riskSmallCard: { flex: 1, backgroundColor: COLORS.card, borderRadius: 20, padding: 16, justifyContent: 'center', borderWidth: 1, borderColor: COLORS.border },
    riskSmallValue: { fontSize: 18, fontWeight: '800', color: COLORS.text, marginTop: 4 },
    riskSmallLabel: { fontSize: 11, color: COLORS.subText },

    aiCard: { marginTop: 24, borderRadius: 24, overflow: 'hidden' },
    aiGradient: { padding: 20 },
    aiHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
    aiIconBg: { width: 28, height: 28, borderRadius: 8, backgroundColor: 'rgba(19, 236, 164, 0.1)', justifyContent: 'center', alignItems: 'center' },
    aiTitle: { fontSize: 11, fontWeight: '800', color: COLORS.primary, letterSpacing: 1 },
    aiText: { color: '#F1F5F9', fontSize: 15, lineHeight: 22 },
    aiBtn: { 
        backgroundColor: COLORS.primary, 
        marginTop: 16, 
        paddingVertical: 12, 
        borderRadius: 12, 
        alignItems: 'center' 
    },
    aiBtnText: { fontWeight: '700', fontSize: 14, color: '#0F172A' },
});