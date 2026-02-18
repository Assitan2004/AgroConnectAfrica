import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Dimensions,
    ImageBackground,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const MAX_WIDTH = 500;
const CONTAINER_WIDTH = SCREEN_WIDTH > MAX_WIDTH ? MAX_WIDTH : SCREEN_WIDTH;

export default function WelcomeScreen() {
    const router = useRouter();

    return (
        <View style={styles.outerContainer}>
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                <StatusBar barStyle="light-content" />
                
                <ImageBackground 
                    source={{ uri: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000' }} 
                    style={styles.background}
                    resizeMode="cover"
                >
                    <LinearGradient
                        colors={['rgba(0,0,0,0.3)', 'transparent', 'rgba(0,0,0,0.7)']}
                        style={styles.gradient}
                    >
                        <SafeAreaView style={styles.safeArea}>
                            
                            {/* Logo d'en-tête */}
                            <View style={styles.header}>
                                <View style={styles.logoCircle}>
                                    <MaterialCommunityIcons name="leaf" size={24} color="#10B981" />
                                </View>
                                <Text style={styles.headerBrand}>AGROCONNECT AFRICA</Text>
                            </View>

                            {/* Carte Centrale (Effet de Verre) */}
                            <View style={styles.centerContent}>
                                <BlurView intensity={35} tint="light" style={styles.glassCard}>
                                    <Text style={styles.helloText}>Bonjour<Text style={styles.dot}>.</Text></Text>
                                    <Text style={styles.cardSubtitle}>
                                        Le futur de l'agriculture{"\n"}africaine,{"\n"}entre vos mains.
                                    </Text>
                                </BlurView>
                            </View>

                            {/* Actions du Pied de Page */}
                            <View style={styles.footer}>
                                <TouchableOpacity 
                                    style={styles.mainBtn}
                                    onPress={() => router.push('/(accueil)/choix-langue')}
                                >
                                    <LinearGradient
                                        colors={['#10B981', '#34D399']}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={styles.btnGradient}
                                    >
                                        <Text style={styles.btnText}>Rejoindre la Révolution</Text>
                                        <Ionicons name="arrow-forward" size={20} color="#064E3B" />
                                    </LinearGradient>
                                </TouchableOpacity>

                                <TouchableOpacity style={styles.loginLink} onPress={() => router.push('/(authentification)/connexion')}>
                                    <Text style={styles.loginText}>
                                        Déjà un compte ? <Text style={styles.loginBold}>Se connecter</Text>
                                    </Text>
                                </TouchableOpacity>

                                <View style={styles.pagination}>
                                    <View style={[styles.pagiDot, styles.pagiActive]} />
                                    <View style={styles.pagiDot} />
                                    <View style={styles.pagiDot} />
                                </View>
                            </View>

                        </SafeAreaView>
                    </LinearGradient>
                </ImageBackground>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    outerContainer: { flex: 1, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center' },
    innerContainer: { flex: 1, overflow: 'hidden' },
    background: { flex: 1 },
    gradient: { flex: 1, paddingHorizontal: 25 },
    safeArea: { flex: 1 },
    
    header: { alignItems: 'center', marginTop: 30 },
    logoCircle: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)' },
    headerBrand: { color: 'white', fontSize: 11, fontWeight: '800', letterSpacing: 3, marginTop: 15 },

    centerContent: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    glassCard: { 
        width: '80%', 
        paddingVertical: 35, 
        paddingHorizontal: 20, 
        borderRadius: 40, 
        alignItems: 'center', 
        borderWidth: 1.5, 
        borderColor: 'rgba(255,255,255,0.3)',
        overflow: 'hidden'
    },
    helloText: { color: 'white', fontSize: 50, fontWeight: '800', letterSpacing: -2 }, 
    dot: { color: '#10B981' },
    cardSubtitle: { color: 'white', fontSize: 16, textAlign: 'center', marginTop: 15, lineHeight: 24, fontWeight: '500', opacity: 0.9 }, 

    footer: { paddingBottom: 30, alignItems: 'center' },
    mainBtn: { width: '100%', borderRadius: 30, overflow: 'hidden', elevation: 10, shadowColor: '#10B981', shadowOpacity: 0.3, shadowRadius: 15 },
    btnGradient: { height: 65, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 12 },
    btnText: { color: '#064E3B', fontSize: 18, fontWeight: '800' },

    loginLink: { marginTop: 25 },
    loginText: { color: 'white', fontSize: 14, opacity: 0.8 },
    loginBold: { fontWeight: '800', opacity: 1 },

    pagination: { flexDirection: 'row', gap: 8, marginTop: 40 },
    pagiDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.3)' },
    pagiActive: { backgroundColor: '#10B981', width: 20 },
});