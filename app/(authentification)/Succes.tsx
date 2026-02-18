import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Platform,
    Pressable // Plus performant pour le Web
    ,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    useWindowDimensions
} from 'react-native';

const MAX_WIDTH = 500;

export default function SuccessScreen() {
    const router = useRouter();
    const { width: SCREEN_WIDTH } = useWindowDimensions();
    const CONTAINER_WIDTH = Math.min(SCREEN_WIDTH, MAX_WIDTH);
    
    const scaleAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            tension: 50,
            friction: 7,
            useNativeDriver: true,
        }).start();
    }, []);

    const ProfileBadge = ({ icon, label, color, status }: any) => (
        <View style={styles.badgeCard}>
            <View style={[styles.badgeIconBox, { backgroundColor: `${color}15` }]}>
                <MaterialCommunityIcons name={icon} size={24} color={color} />
            </View>
            <View style={styles.badgeTextContent}>
                <Text style={styles.badgeLabel}>{label}</Text>
                <View style={styles.statusRow}>
                    <View style={[styles.statusDot, { backgroundColor: color }]} />
                    <Text style={[styles.badgeStatus, { color: color }]}>{status || 'Activé'}</Text>
                </View>
            </View>
            <Ionicons name="checkmark-circle" size={20} color={color} />
        </View>
    );

    return (
        <View style={styles.outerContainer}>
            <StatusBar barStyle="dark-content" />
            
            {/* Background géré pour ne pas gêner les clics */}
            <View style={StyleSheet.absoluteFill}>
                <LinearGradient 
                    colors={['#F8FAFC', '#F1F5F9']} 
                    style={{ flex: 1 }} 
                />
            </View>
            
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                <SafeAreaView style={styles.container}>
                    <View style={styles.content}>
                        
                        <View style={styles.headerSection}>
                            <View style={styles.haloEffect} />
                            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                                <LinearGradient 
                                    colors={['#10B981', '#059669']} 
                                    style={styles.mainCheckCircle}
                                >
                                    <Ionicons name="checkmark-done" size={54} color="#FFF" />
                                </LinearGradient>
                            </Animated.View>
                        </View>

                        <View style={styles.textSection}>
                            <Text style={styles.title}>Succès !</Text>
                            <Text style={styles.subtitle}>
                                Votre identité numérique a été validée. Vous avez désormais accès à l'intégralité des services AgroConnect.
                            </Text>
                        </View>

                        <View style={styles.badgesContainer}>
                            <ProfileBadge icon="leaf" label="Profil Agricole" color="#10B981" status="Vérifié" />
                            <ProfileBadge icon="shield-crown" label="Accès Premium" color="#0EA5E9" status="Illimité" />
                        </View>

                        <View style={styles.actionSection}>
                            {/* Utilisation de Pressable pour une meilleure compatibilité PC/Web */}
                            <Pressable 
                                style={({ pressed }) => [
                                    styles.primaryButton,
                                    { opacity: pressed ? 0.8 : 1, cursor: 'pointer' } as any
                                ]}
                                onPress={() => router.replace('/FarmProfileSetup')}
                            >
                                <LinearGradient 
                                    colors={['#0F172A', '#1E293B']} 
                                    start={{x: 0, y: 0}}
                                    end={{x: 1, y: 0}}
                                    style={styles.btnGradient}
                                >
                                    <Text style={styles.btnText}>Explorer mon profil</Text>
                                    <View style={styles.btnIconBox}>
                                        <Ionicons name="arrow-forward" size={20} color="#0F172A" />
                                    </View>
                                </LinearGradient>
                            </Pressable>

                            <TouchableOpacity 
                                style={[styles.secondaryButton, { cursor: 'pointer' } as any]}
                                onPress={() => router.replace('/')}
                            >
                                <Text style={styles.secondaryBtnText}>Retour à l'accueil</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.footer}>
                            <MaterialCommunityIcons name="shield-check" size={14} color="#94A3B8" />
                            <Text style={styles.footerText}>CERTIFIÉ PAR AGRO-BLOCKCHAIN</Text>
                        </View>
                    </View>
                </SafeAreaView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    outerContainer: { flex: 1, backgroundColor: '#F8FAFC', alignItems: 'center' },
    innerContainer: { flex: 1, zIndex: 10 }, // Force le contenu au dessus du background
    container: { flex: 1 },
    content: { flex: 1, paddingHorizontal: 30, justifyContent: 'center', alignItems: 'center' },
    
    headerSection: { marginBottom: 35, alignItems: 'center', justifyContent: 'center' },
    haloEffect: { 
        position: 'absolute', width: 180, height: 180, borderRadius: 90, 
        backgroundColor: '#10B981', opacity: 0.08 
    },
    mainCheckCircle: { 
        width: 100, height: 100, borderRadius: 30,
        alignItems: 'center', justifyContent: 'center',
        ...Platform.select({
            ios: { shadowColor: '#10B981', shadowOpacity: 0.3, shadowRadius: 20, shadowOffset: { width: 0, height: 10 } },
            android: { elevation: 15 },
            web: { boxShadow: '0px 10px 25px rgba(16, 185, 129, 0.3)' }
        })
    },
    
    textSection: { alignItems: 'center', marginBottom: 40 },
    title: { 
        fontFamily: 'Inter-Bold', // Assure-toi d'avoir chargé Inter
        fontSize: 36, 
        fontWeight: '900', 
        color: '#0F172A', 
        textAlign: 'center', 
        letterSpacing: -1.5 
    },
    subtitle: { 
        fontFamily: 'Inter-Regular',
        fontSize: 16, 
        color: '#64748B', 
        textAlign: 'center', 
        lineHeight: 24, 
        marginTop: 12 
    },

    badgesContainer: { width: '100%', gap: 12, marginBottom: 40 },
    badgeCard: { 
        flexDirection: 'row', alignItems: 'center', 
        backgroundColor: '#FFF', 
        padding: 16, borderRadius: 24, 
        borderWidth: 1, borderColor: '#F1F5F9',
        ...Platform.select({
            web: { boxShadow: '0px 4px 12px rgba(0,0,0,0.03)' },
            default: { elevation: 2 }
        })
    },
    badgeIconBox: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
    badgeTextContent: { flex: 1, marginLeft: 16 },
    badgeLabel: { fontFamily: 'Inter-SemiBold', fontSize: 16, color: '#1E293B' },
    statusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
    statusDot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
    badgeStatus: { fontFamily: 'Inter-Medium', fontSize: 13, fontWeight: '600' },

    actionSection: { width: '100%', gap: 12 },
    primaryButton: { borderRadius: 24, overflow: 'hidden', height: 64 },
    btnGradient: { 
        flex: 1, flexDirection: 'row', alignItems: 'center', 
        paddingHorizontal: 24, justifyContent: 'space-between'
    },
    btnText: { fontFamily: 'Inter-SemiBold', color: '#FFF', fontSize: 18 },
    btnIconBox: { 
        width: 36, height: 36, borderRadius: 12, backgroundColor: '#FFF', 
        alignItems: 'center', justifyContent: 'center' 
    },
    secondaryButton: { height: 50, alignItems: 'center', justifyContent: 'center' },
    secondaryBtnText: { fontFamily: 'Inter-Medium', color: '#94A3B8', fontSize: 16 },

    footer: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 40 },
    footerText: { fontFamily: 'Inter-Bold', fontSize: 11, color: '#94A3B8', letterSpacing: 1.2 }
});