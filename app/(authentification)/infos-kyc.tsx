import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Platform,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    useWindowDimensions,
    View
} from 'react-native';

const MAX_WIDTH = 500;

export default function IdentityVerification() {
    const router = useRouter();
    const { width: SCREEN_WIDTH } = useWindowDimensions();
    const CONTAINER_WIDTH = SCREEN_WIDTH > MAX_WIDTH ? MAX_WIDTH : SCREEN_WIDTH;

    const STEPS = [
        { id: 1, title: 'Scanner le document', sub: 'Carte ID, Passeport ou Permis', icon: 'card-account-details-outline' },
        { id: 2, title: 'Prendre un Selfie', sub: 'Vérification biométrique faciale', icon: 'face-recognition' },
        { id: 3, title: 'Validation IA', sub: 'Approbation instantanée par IA', icon: 'robot-outline' },
    ];

    return (
        <View style={styles.outerContainer}>
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                <StatusBar barStyle="dark-content" />
                <SafeAreaView style={styles.flex}>
                    
                    {/* Header Premium */}
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                            <Ionicons name="arrow-back" size={24} color="#1E293B" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>AgroConnect Safe</Text>
                        <View style={styles.headerRight}>
                             <MaterialCommunityIcons name="shield-check" size={24} color="#10B981" />
                        </View>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                        
                        {/* Illustration Hero - Glassmorphism style */}
                        <View style={styles.heroContainer}>
                            <View style={styles.mainCircle}>
                                <LinearGradient
                                    colors={['#F0FDF4', '#DCFCE7']}
                                    style={styles.blob}
                                />
                                <View style={styles.idCardShadow} />
                                <View style={styles.idCardPrimary}>
                                    <LinearGradient
                                        colors={['#FFFFFF', '#F9FAFB']}
                                        style={styles.cardGradient}
                                    >
                                        <MaterialCommunityIcons name="account-details" size={50} color="#10B981" />
                                        <View style={styles.cardLines}>
                                            <View style={styles.lineLong} />
                                            <View style={styles.lineShort} />
                                        </View>
                                    </LinearGradient>
                                </View>
                                <View style={styles.verifiedBadge}>
                                    <Ionicons name="checkmark" size={18} color="#FFF" />
                                </View>
                            </View>
                        </View>

                        {/* Texte d'introduction */}
                        <View style={styles.titleSection}>
                            <Text style={styles.mainTitle}>Vérification{"\n"}<Text style={styles.greenText}>Sécurisée</Text></Text>
                            <Text style={styles.subtitle}>
                                Nous devons confirmer votre identité avant d'activer votre portefeuille de transactions.
                            </Text>
                        </View>

                        {/* Liste des étapes visuelles */}
                        <View style={styles.stepsContainer}>
                            {STEPS.map((step, index) => (
                                <View key={step.id} style={styles.stepWrapper}>
                                    <View style={styles.stepRow}>
                                        <View style={[styles.iconWrapper, index === 0 && styles.activeIcon]}>
                                            <MaterialCommunityIcons 
                                                name={step.icon as any} 
                                                size={24} 
                                                color={index === 0 ? "#10B981" : "#94A3B8"} 
                                            />
                                        </View>
                                        <View style={styles.stepTextContent}>
                                            <Text style={styles.stepTitleText}>{step.title}</Text>
                                            <Text style={styles.stepSubText}>{step.sub}</Text>
                                        </View>
                                        {index === 0 && <Ionicons name="chevron-forward" size={18} color="#CBD5E1" />}
                                    </View>
                                    {index < STEPS.length - 1 && <View style={styles.connector} />}
                                </View>
                            ))}
                        </View>

                        {/* Bouton d'action principal */}
                        <TouchableOpacity 
                            activeOpacity={0.85}
                            onPress={() => router.push('/scanner-document')}
                            style={styles.ultimateBtn}
                        >
                            <LinearGradient
                                colors={['#1E293B', '#0F172A']}
                                style={styles.btnGradient}
                            >
                                <Text style={styles.btnText}>COMMENCER LE SCAN</Text>
                                <View style={styles.btnCircle}>
                                    <Ionicons name="camera" size={20} color="#10B981" />
                                </View>
                            </LinearGradient>
                        </TouchableOpacity>

                        {/* Mention légale / Sécurité */}
                        <View style={styles.securityRow}>
                            <Ionicons name="lock-closed" size={12} color="#94A3B8" />
                            <Text style={styles.securityLabel}>CONFORME AUX NORMES DE SÉCURITÉ BANCAIRE</Text>
                        </View>

                    </ScrollView>
                </SafeAreaView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    outerContainer: { flex: 1, backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' },
    innerContainer: { flex: 1, backgroundColor: '#FFFFFF' },
    flex: { flex: 1 },
    
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, height: 70 },
    backBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#F8FAFC', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#F1F5F9' },
    headerTitle: { fontSize: 16, fontWeight: '700', color: '#1E293B' },
    headerRight: { width: 44, alignItems: 'center' },

    scrollContent: { paddingHorizontal: 25, paddingTop: 10, paddingBottom: 40 },

    heroContainer: { height: 200, justifyContent: 'center', alignItems: 'center', marginVertical: 10 },
    mainCircle: { width: 160, height: 160, justifyContent: 'center', alignItems: 'center' },
    blob: { position: 'absolute', width: '100%', height: '100%', borderRadius: 80, opacity: 0.8 },
    idCardShadow: { position: 'absolute', width: 100, height: 130, borderRadius: 20, backgroundColor: '#10B981', opacity: 0.1, transform: [{ rotate: '-8deg' }, { translateY: 10 }] },
    idCardPrimary: {
        width: 100, height: 130, borderRadius: 20, backgroundColor: '#FFF',
        ...Platform.select({
            ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.1, shadowRadius: 15 },
            android: { elevation: 8 },
        })
    },
    cardGradient: { flex: 1, borderRadius: 20, justifyContent: 'center', alignItems: 'center', padding: 12 },
    cardLines: { marginTop: 12, width: '100%', gap: 4 },
    lineLong: { height: 3, width: '70%', backgroundColor: '#F1F5F9', borderRadius: 2 },
    lineShort: { height: 3, width: '40%', backgroundColor: '#F1F5F9', borderRadius: 2 },
    verifiedBadge: { position: 'absolute', bottom: 15, right: 10, backgroundColor: '#10B981', width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: '#FFF' },

    titleSection: { alignItems: 'center', marginBottom: 35 },
    mainTitle: { fontSize: 32, fontWeight: '900', color: '#1E293B', textAlign: 'center', lineHeight: 36 },
    greenText: { color: '#10B981' },
    subtitle: { fontSize: 14, color: '#64748B', textAlign: 'center', marginTop: 15, lineHeight: 20, paddingHorizontal: 10 },

    stepsContainer: { marginBottom: 40 },
    stepWrapper: { alignItems: 'flex-start' },
    stepRow: { flexDirection: 'row', alignItems: 'center', width: '100%', paddingVertical: 5 },
    iconWrapper: { width: 48, height: 48, borderRadius: 16, backgroundColor: '#F1F5F9', justifyContent: 'center', alignItems: 'center' },
    activeIcon: { backgroundColor: '#ECFDF5' },
    stepTextContent: { flex: 1, marginLeft: 16 },
    stepTitleText: { fontSize: 16, fontWeight: '700', color: '#1E293B' },
    stepSubText: { fontSize: 12, color: '#94A3B8', marginTop: 2 },
    connector: { width: 2, height: 20, backgroundColor: '#F1F5F9', marginLeft: 23, marginVertical: 2 },

    ultimateBtn: { height: 70, borderRadius: 22, overflow: 'hidden', elevation: 8, shadowColor: '#1E293B', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.2, shadowRadius: 15 },
    btnGradient: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingLeft: 25, paddingRight: 8 },
    btnText: { color: '#FFF', fontSize: 14, fontWeight: '900', flex: 1, letterSpacing: 1 },
    btnCircle: { backgroundColor: 'rgba(255,255,255,0.1)', width: 54, height: 54, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },

    securityRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 25 },
    securityLabel: { fontSize: 9, fontWeight: '800', color: '#CBD5E1', marginLeft: 6, letterSpacing: 0.5 }
});