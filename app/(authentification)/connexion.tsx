import {
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
    useFonts
} from '@expo-google-fonts/inter';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Dimensions,
    Image,
    KeyboardAvoidingView,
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

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const MAX_WIDTH = 500;
const CONTAINER_WIDTH = SCREEN_WIDTH > MAX_WIDTH ? MAX_WIDTH : SCREEN_WIDTH;

export default function LoginScreen() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState<string | null>(null);

    // Chargement des polices identiques au Dashboard
    let [fontsLoaded] = useFonts({
        'Inter-Reg': Inter_400Regular,
        'Inter-Semi': Inter_600SemiBold,
        'Inter-Bold': Inter_700Bold,
    });

    const font = (f: string) => fontsLoaded ? f : (Platform.OS === 'ios' ? 'System' : 'sans-serif');

    if (!fontsLoaded) return null;

    return (
        <View style={styles.outerContainer}>
            <StatusBar barStyle="dark-content" />
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                <SafeAreaView style={{ flex: 1 }}>
                    <KeyboardAvoidingView 
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                        style={{ flex: 1 }}
                    >
                        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
                            
                            {/* --- SECTION HERO FLOTTANTE --- */}
                            <View style={styles.heroWrapper}>
                                <View style={styles.imageFloatingCard}>
                                    <Image 
                                        // Utilise require pour ton image locale si tu l'as déjà
                                        source={{ uri: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000' }} 
                                        style={styles.heroImage}
                                    />
                                    <View style={styles.heroBadge}>
                                        <MaterialCommunityIcons name="leaf" size={14} color="#10B981" />
                                        <Text style={[styles.heroBadgeText, { fontFamily: font('Inter-Bold') }]}>AGRO AI ACTIVE</Text>
                                    </View>
                                </View>
                            </View>

                            <View style={styles.formContainer}>
                                {/* --- HEADER TEXTUEL --- */}
                                <View style={styles.headerText}>
                                    <Text style={[styles.title, { fontFamily: font('Inter-Bold') }]}>
                                        Heureux de vous{"\n"}
                                        <Text style={styles.titleGreen}>revoir.</Text>
                                    </Text>
                                    <Text style={[styles.subtitle, { fontFamily: font('Inter-Reg') }]}>
                                        Pilotez votre exploitation avec l'intelligence de demain.
                                    </Text>
                                </View>

                                {/* --- FORMULAIRE --- */}
                                <View style={styles.inputStack}>
                                    <View style={[styles.inputBox, isFocused === 'id' && styles.inputBoxActive]}>
                                        <Ionicons name="mail-unread-outline" size={20} color={isFocused === 'id' ? '#10B981' : '#94A3B8'} />
                                        <TextInput 
                                            placeholder="Email ou identifiant"
                                            placeholderTextColor="#94A3B8"
                                            onFocus={() => setIsFocused('id')}
                                            onBlur={() => setIsFocused(null)}
                                            style={[styles.textInput, { fontFamily: font('Inter-Semi') }]}
                                            autoCapitalize="none"
                                        />
                                    </View>

                                    <View style={[styles.inputBox, isFocused === 'pass' && styles.inputBoxActive]}>
                                        <Ionicons name="key-outline" size={20} color={isFocused === 'pass' ? '#10B981' : '#94A3B8'} />
                                        <TextInput 
                                            placeholder="Mot de passe"
                                            placeholderTextColor="#94A3B8"
                                            secureTextEntry={!showPassword}
                                            onFocus={() => setIsFocused('pass')}
                                            onBlur={() => setIsFocused(null)}
                                            style={[styles.textInput, { fontFamily: font('Inter-Semi') }]}
                                        />
                                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                                            <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={20} color="#94A3B8" />
                                        </TouchableOpacity>
                                    </View>
                                    
                                    <TouchableOpacity style={styles.forgotBtn}>
                                        <Text style={[styles.forgotText, { fontFamily: font('Inter-Bold') }]}>Identifiants oubliés ?</Text>
                                    </TouchableOpacity>
                                </View>

                                {/* --- BOUTON DE CONNEXION --- */}
                                <TouchableOpacity 
                                    activeOpacity={0.85} 
                                    style={styles.loginBtnWrapper} 
                                    onPress={() => router.push('/tableau-de-bord')}
                                >
                                    <LinearGradient 
                                        colors={['#10B981', '#059669']} 
                                        start={{x: 0, y: 0}} 
                                        end={{x: 1, y: 0}} 
                                        style={styles.loginBtn}
                                    >
                                        <Text style={[styles.loginBtnText, { fontFamily: font('Inter-Bold') }]}>Se connecter</Text>
                                        <Ionicons name="arrow-forward" size={20} color="white" />
                                    </LinearGradient>
                                </TouchableOpacity>

                                {/* --- SÉPARATEUR --- */}
                                <View style={styles.separatorContainer}>
                                    <View style={styles.line} />
                                    <Text style={[styles.separatorText, { fontFamily: font('Inter-Bold') }]}>OU VIA</Text>
                                    <View style={styles.line} />
                                </View>

                                {/* --- RÉSEAUX SOCIAUX --- */}
                                <View style={styles.socialRow}>
                                    <TouchableOpacity style={styles.socialCircle}>
                                        <Image 
                                            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png' }} 
                                            style={styles.socialIcon} 
                                        />
                                    </TouchableOpacity>
                                    
                                    <TouchableOpacity style={[styles.socialCircle, styles.biometricBtn]}>
                                        <Ionicons name="finger-print" size={28} color="#10B981" />
                                    </TouchableOpacity>

                                    <TouchableOpacity style={styles.socialCircle}>
                                        <Ionicons name="logo-apple" size={28} color="black" />
                                    </TouchableOpacity>
                                </View>

                                {/* --- FOOTER --- */}
                                <TouchableOpacity 
                                    style={styles.footerLink}
                                    onPress={() => router.push('/inscription')}
                                >
                                    <Text style={[styles.footerText, { fontFamily: font('Inter-Semi') }]}>
                                        Pas encore de compte ? <Text style={styles.footerBold}>Créer un profil</Text>
                                    </Text>
                                </TouchableOpacity>
                            </View>

                        </ScrollView>
                    </KeyboardAvoidingView>
                </SafeAreaView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    outerContainer: { flex: 1, backgroundColor: '#F1F5F9', alignItems: 'center' },
    innerContainer: { flex: 1, backgroundColor: '#FFFFFF' },
    
    heroWrapper: { height: 260, padding: 20, alignItems: 'center', marginTop: 10 },
    imageFloatingCard: { 
        width: '100%', height: '100%', borderRadius: 40, overflow: 'hidden', 
        elevation: 12, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 20 
    },
    heroImage: { width: '100%', height: '100%' },
    heroBadge: { 
        position: 'absolute', bottom: 20, right: 20, 
        backgroundColor: 'rgba(255,255,255,0.95)', flexDirection: 'row',
        paddingHorizontal: 12, paddingVertical: 8, borderRadius: 100,
        alignItems: 'center', gap: 6,
        borderWidth: 1, borderColor: '#F1F5F9'
    },
    heroBadgeText: { fontSize: 10, color: '#10B981', letterSpacing: 0.5 },

    formContainer: { paddingHorizontal: 30 },
    headerText: { marginBottom: 30, marginTop: 10 },
    title: { fontSize: 32, color: '#1E293B', letterSpacing: -1, lineHeight: 38 },
    titleGreen: { color: '#10B981' },
    subtitle: { fontSize: 15, color: '#94A3B8', marginTop: 8, lineHeight: 22 },

    inputStack: { gap: 15 },
    inputBox: { 
        flexDirection: 'row', alignItems: 'center', height: 60, 
        backgroundColor: '#F8FAFC', borderRadius: 20, paddingHorizontal: 20,
        borderWidth: 1.5, borderColor: '#F1F5F9'
    },
    inputBoxActive: { borderColor: '#10B981', backgroundColor: '#FFF' },
    textInput: { flex: 1, marginLeft: 12, fontSize: 16, color: '#1E293B' },
    forgotBtn: { alignSelf: 'flex-end', marginTop: 5 },
    forgotText: { fontSize: 13, color: '#10B981' },

    loginBtnWrapper: { marginTop: 30, borderRadius: 22, overflow: 'hidden', elevation: 8, shadowColor: '#10B981', shadowOpacity: 0.4, shadowRadius: 10 },
    loginBtn: { height: 65, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
    loginBtnText: { color: '#FFF', fontSize: 17 },

    separatorContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 30 },
    line: { flex: 1, height: 1.5, backgroundColor: '#F1F5F9' },
    separatorText: { paddingHorizontal: 15, fontSize: 10, color: '#CBD5E1', letterSpacing: 1 },

    socialRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 20 },
    socialCircle: {
        width: 60, height: 60, backgroundColor: '#FFF', borderRadius: 20, 
        justifyContent: 'center', alignItems: 'center',
        borderWidth: 1.5, borderColor: '#F1F5F9',
        elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5
    },
    biometricBtn: { backgroundColor: '#ECFDF5', borderColor: '#10B981' },
    socialIcon: { width: 24, height: 24 },

    footerLink: { marginTop: 35, marginBottom: 20, alignItems: 'center' },
    footerText: { color: '#64748B', fontSize: 15 },
    footerBold: { color: '#10B981' }
});