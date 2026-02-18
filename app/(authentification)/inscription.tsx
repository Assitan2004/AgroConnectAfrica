import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    KeyboardAvoidingView, Platform,
    Pressable,
    SafeAreaView, ScrollView,
    StatusBar,
    StyleSheet, Text,
    TextInput, TouchableOpacity,
    View,
    useWindowDimensions
} from 'react-native';

const MAX_WIDTH = 500;

export default function RegisterScreen() {
    const router = useRouter();
    const { width: SCREEN_WIDTH } = useWindowDimensions();
    
    // Changé de true à false pour le blanc par défaut
    const [isDarkMode, setIsDarkMode] = useState(false); 
    const [focusedField, setFocusedField] = useState<string | null>(null);
    const [form, setForm] = useState({
        role: 'farmer',
        fullName: '',
        email: '',
        phone: ''
    });

    const CONTAINER_WIDTH = SCREEN_WIDTH > MAX_WIDTH ? MAX_WIDTH : SCREEN_WIDTH;

    const theme = {
        primary: '#10B981',
        bg: isDarkMode ? '#121214' : '#FFFFFF',
        card: isDarkMode ? '#1E1E22' : '#F8FAFC',
        text: isDarkMode ? '#F8FAFC' : '#111827',
        subText: isDarkMode ? '#94A3B8' : '#64748B',
        inputBg: isDarkMode ? '#1A1A1E' : '#F1F5F9',
        border: isDarkMode ? '#2D2D33' : '#E2E8F0',
    };

    const handleContinue = () => {
        if(form.fullName && form.email) {
            router.push('/infos-kyc');
        } else {
            alert("Veuillez remplir les informations essentielles.");
        }
    };

    return (
        <View style={[styles.outerContainer, { backgroundColor: isDarkMode ? '#0A0A0B' : '#F8FAFC' }]}>
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH, backgroundColor: theme.bg }]}>
                <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
                
                <SafeAreaView style={styles.flex}>
                    <View style={styles.navHeader}>
                        <TouchableOpacity 
                            onPress={() => router.back()} 
                            style={[styles.iconBtn, { backgroundColor: theme.card, borderColor: theme.border, borderWidth: 1 }]}
                        >
                            <Ionicons name="arrow-back" size={20} color={theme.text} />
                        </TouchableOpacity>
                        
                        <TouchableOpacity 
                            onPress={() => setIsDarkMode(!isDarkMode)} 
                            style={[styles.iconBtn, { backgroundColor: theme.card, borderColor: theme.border, borderWidth: 1 }]}
                        >
                            <Ionicons name={isDarkMode ? "sunny" : "moon"} size={18} color={theme.primary} />
                        </TouchableOpacity>
                    </View>

                    <KeyboardAvoidingView 
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
                        style={styles.flex}
                        keyboardVerticalOffset={Platform.OS === 'ios' ? 20 : 0}
                    >
                        <ScrollView 
                            showsVerticalScrollIndicator={false} 
                            contentContainerStyle={styles.scrollContent}
                            keyboardShouldPersistTaps="handled"
                        >
                            <View style={styles.heroSection}>
                                <Text style={[styles.mainTitle, { color: theme.text }]}>
                                    Créer votre{"\n"}
                                    <Text style={{ color: theme.primary }}>espace pro</Text>
                                </Text>
                                <View style={[styles.titleLine, { backgroundColor: theme.primary }]} />
                                <Text style={[styles.heroSub, { color: theme.subText }]}>
                                    Le futur de l'agritech commence ici.
                                </Text>
                            </View>

                            <View style={styles.section}>
                                <Text style={[styles.labelCaps, { color: theme.subText }]}>VOTRE PROFIL</Text>
                                <View style={styles.roleGrid}>
                                    {[
                                        { id: 'farmer', label: 'Agri', icon: 'sprout' },
                                        { id: 'investor', label: 'Invest', icon: 'finance' },
                                        { id: 'business', label: 'Business', icon: 'handshake' }
                                    ].map((item) => {
                                        const isSelected = form.role === item.id;
                                        return (
                                            <Pressable
                                                key={item.id}
                                                onPress={() => setForm({...form, role: item.id})}
                                                style={[
                                                    styles.roleCard,
                                                    { 
                                                        backgroundColor: isSelected ? theme.primary : theme.card, 
                                                        borderColor: isSelected ? theme.primary : theme.border, 
                                                        borderWidth: 1 
                                                    }
                                                ]}
                                            >
                                                <MaterialCommunityIcons 
                                                    name={item.icon as any} 
                                                    size={26} 
                                                    color={isSelected ? '#FFFFFF' : theme.primary} 
                                                />
                                                <Text style={[styles.roleLabel, { color: isSelected ? '#FFFFFF' : theme.text }]}>
                                                    {item.label}
                                                </Text>
                                            </Pressable>
                                        );
                                    })}
                                </View>
                            </View>

                            <View style={styles.formSection}>
                                <InputField 
                                    label="NOM COMPLET" 
                                    icon="person-outline" 
                                    placeholder="Ibrahim Traoré"
                                    theme={theme}
                                    isFocused={focusedField === 'name'}
                                    onFocus={() => setFocusedField('name')}
                                    onBlur={() => setFocusedField(null)}
                                    onChangeText={(val) => setForm({...form, fullName: val})}
                                />

                                <InputField 
                                    label="ADRESSE EMAIL" 
                                    icon="mail-outline" 
                                    placeholder="ibrahim@agro.af"
                                    theme={theme}
                                    isFocused={focusedField === 'email'}
                                    onFocus={() => setFocusedField('email')}
                                    onBlur={() => setFocusedField(null)}
                                    onChangeText={(val) => setForm({...form, email: val})}
                                />

                                <View style={styles.fieldWrapper}>
                                    <Text style={[styles.fieldLabel, { color: theme.subText }]}>TÉLÉPHONE</Text>
                                    <View style={styles.phoneRow}>
                                        <TouchableOpacity style={[styles.countryCode, { backgroundColor: theme.inputBg, borderColor: theme.border, borderWidth: 1 }]}>
                                            <Text style={{ fontWeight: '800', color: theme.text }}>NG</Text>
                                            <Ionicons name="chevron-down" size={12} color={theme.primary} />
                                        </TouchableOpacity>
                                        <View style={[
                                            styles.inputBox, 
                                            { 
                                                backgroundColor: theme.inputBg, 
                                                flex: 1, 
                                                borderColor: focusedField === 'phone' ? theme.primary : theme.border, 
                                                borderWidth: 1 
                                            }
                                        ]}>
                                            <TextInput 
                                                placeholder="800 000 0000" 
                                                placeholderTextColor={theme.subText} 
                                                style={[styles.textInput, { color: theme.text }]}
                                                keyboardType="phone-pad"
                                                onFocus={() => setFocusedField('phone')}
                                                onBlur={() => setFocusedField(null)}
                                                onChangeText={(val) => setForm({...form, phone: val})}
                                            />
                                        </View>
                                    </View>
                                </View>
                            </View>

                            <TouchableOpacity 
                                style={[styles.ultimateBtn, { backgroundColor: theme.text }]} 
                                activeOpacity={0.8}
                                onPress={handleContinue}
                            >
                                <Text style={[styles.btnText, { color: theme.bg }]}>CONTINUER</Text>
                                <View style={[styles.btnCircle, { backgroundColor: theme.primary }]}>
                                    <Ionicons name="arrow-forward" size={20} color="#FFF" />
                                </View>
                            </TouchableOpacity>

                        </ScrollView>
                    </KeyboardAvoidingView>
                </SafeAreaView>
            </View>
        </View>
    );
}

const InputField = ({ label, icon, theme, isFocused, ...props }: any) => (
    <View style={styles.fieldWrapper}>
        <Text style={[styles.fieldLabel, { color: theme.subText }]}>{label}</Text>
        <View style={[
            styles.inputBox, 
            { 
                backgroundColor: theme.inputBg, 
                borderColor: isFocused ? theme.primary : theme.border,
                borderWidth: 1
            }
        ]}>
            <Ionicons name={icon} size={20} color={isFocused ? theme.primary : theme.subText} />
            <TextInput 
                placeholderTextColor={theme.subText} 
                style={[styles.textInput, { color: theme.text }]} 
                {...props}
            />
        </View>
    </View>
);

const styles = StyleSheet.create({
    outerContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    innerContainer: { flex: 1, overflow: 'hidden' },
    flex: { flex: 1 },
    navHeader: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        paddingHorizontal: 24, 
        paddingTop: 10,
        paddingBottom: 20
    },
    iconBtn: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    scrollContent: { paddingHorizontal: 24, paddingBottom: 40, flexGrow: 1 },
    heroSection: { marginBottom: 35 },
    mainTitle: { fontSize: 36, fontWeight: '900', lineHeight: 42, letterSpacing: -1 },
    titleLine: { width: 45, height: 5, marginTop: 12, borderRadius: 10 },
    heroSub: { fontSize: 15, marginTop: 12, fontWeight: '500', opacity: 0.8 },
    section: { marginBottom: 30 },
    labelCaps: { fontSize: 11, fontWeight: '900', letterSpacing: 1.2, marginBottom: 15, opacity: 0.6 },
    roleGrid: { flexDirection: 'row', gap: 12 },
    roleCard: { 
        flex: 1, 
        height: 100, 
        borderRadius: 20, 
        justifyContent: 'center', 
        alignItems: 'center', 
        gap: 8,
    },
    roleLabel: { fontSize: 13, fontWeight: '700' },
    formSection: { gap: 20, marginBottom: 40 },
    fieldWrapper: { gap: 8 },
    fieldLabel: { fontSize: 10, fontWeight: '800', letterSpacing: 1, marginLeft: 4 },
    inputBox: { flexDirection: 'row', alignItems: 'center', borderRadius: 18, paddingHorizontal: 16, height: 60 },
    textInput: { flex: 1, marginLeft: 12, fontSize: 15, fontWeight: '600' },
    phoneRow: { flexDirection: 'row', gap: 10 },
    countryCode: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, borderRadius: 18, gap: 5 },
    ultimateBtn: { 
        width: '85%',              
        alignSelf: 'center',       
        height: 62,                
        borderRadius: 20, 
        flexDirection: 'row', 
        alignItems: 'center', 
        paddingLeft: 25,
        paddingRight: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
        elevation: 8,
        marginTop: 10
    },
    btnText: { fontSize: 14, fontWeight: '900', flex: 1, letterSpacing: 1 },
    btnCircle: { width: 48, height: 48, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
});