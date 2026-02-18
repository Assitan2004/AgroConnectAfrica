import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Dimensions,
    Platform,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const MAX_WIDTH = 500;
const CONTAINER_WIDTH = SCREEN_WIDTH > MAX_WIDTH ? MAX_WIDTH : SCREEN_WIDTH;

export default function FarmProfileSetup() {
    const router = useRouter();
    
    // Logique d'état pour le formulaire
    const [form, setForm] = useState({
        landSize: '',
        primaryCrop: 'Sélectionner la culture principale',
        location: ''
    });
    const [investorMode, setInvestorMode] = useState(false);

    // Fonction de validation et soumission
    const handleComplete = () => {
        if (!form.landSize || !form.location || form.primaryCrop === 'Sélectionner la culture principale') {
            Alert.alert("Profil Incomplet", "Veuillez remplir tous les détails pour continuer.");
            return;
        }
        
        // Logique projet : Enregistrement des données ici (API call)
        console.log("Enregistrement du Profil Agricole:", { ...form, investorMode });
        
        // NAVIGATION : On pointe vers le dossier tableau-de-bord
        router.replace('/tableau-de-bord');
    };

    return (
        <View style={styles.outerContainer}>
            <StatusBar barStyle="dark-content" />
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                <SafeAreaView style={styles.flex}>
                    
                    {/* Header avec barre de progression - Étape finale à 100% */}
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                            <Ionicons name="arrow-back" size={24} color="#1E293B" />
                        </TouchableOpacity>
                        <View style={styles.progressContainer}>
                            <View style={[styles.progressBar, { width: '100%' }]} />
                            <View style={[styles.progressBarBackground]} />
                        </View>
                        <View style={{ width: 44 }} />
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                        
                        <View style={styles.titleSection}>
                            <Text style={styles.mainTitle}>Configuration du Profil</Text>
                            <Text style={styles.subtitle}>
                                Aidez-nous à adapter votre tableau de bord à vos besoins agricoles.
                            </Text>
                        </View>

                        {/* Formulaire avec liaison d'état */}
                        <View style={styles.formContainer}>
                            <View style={styles.inputWrapper}>
                                <Text style={styles.inputLabel}>Taille de l'exploitation (Hectares)</Text>
                                <View style={styles.inputContainer}>
                                    <View style={styles.iconBox}>
                                        <MaterialCommunityIcons name="ruler-square" size={20} color="#94A3B8" />
                                    </View>
                                    <TextInput 
                                        style={styles.textInput}
                                        placeholder="ex: 2.5"
                                        placeholderTextColor="#CBD5E1"
                                        keyboardType="numeric"
                                        value={form.landSize}
                                        onChangeText={(val) => setForm({...form, landSize: val})}
                                    />
                                </View>
                            </View>

                            <View style={styles.inputWrapper}>
                                <Text style={styles.inputLabel}>Culture Principale</Text>
                                <TouchableOpacity 
                                    style={styles.inputContainer} 
                                    activeOpacity={0.7}
                                    onPress={() => {
                                        // Simulation de sélection (Ex: Maïs)
                                        setForm({...form, primaryCrop: 'Maïs'}); 
                                    }}
                                >
                                    <View style={styles.iconBox}>
                                        <MaterialCommunityIcons name="sprout" size={20} color="#94A3B8" />
                                    </View>
                                    <Text style={[styles.placeholderStyle, form.primaryCrop !== 'Sélectionner la culture principale' && {color: '#1E293B'}]}>
                                        {form.primaryCrop}
                                    </Text>
                                    <Ionicons name="chevron-down" size={20} color="#94A3B8" />
                                </TouchableOpacity>
                            </View>

                            <View style={styles.inputWrapper}>
                                <Text style={styles.inputLabel}>Localisation de la ferme</Text>
                                <View style={styles.inputContainer}>
                                    <View style={styles.iconBox}>
                                        <MaterialCommunityIcons name="map-marker-outline" size={20} color="#94A3B8" />
                                    </View>
                                    <TextInput 
                                        style={styles.textInput}
                                        placeholder="Région, Pays"
                                        placeholderTextColor="#CBD5E1"
                                        value={form.location}
                                        onChangeText={(val) => setForm({...form, location: val})}
                                    />
                                </View>
                            </View>
                        </View>

                        {/* Toggle Mode Investisseur */}
                        <View style={styles.investorCard}>
                            <View style={styles.investorContent}>
                                <Text style={styles.investorTitle}>Mode Investisseur</Text>
                                <Text style={styles.investorSubtitle}>
                                    Activez pour voir les opportunités d'investissement et soutenir d'autres agriculteurs.
                                </Text>
                            </View>
                            <Switch
                                trackColor={{ false: "#E2E8F0", true: "#10B981" }}
                                thumbColor={Platform.OS === 'ios' ? '#FFFFFF' : investorMode ? '#FFFFFF' : '#F4F3F4'}
                                onValueChange={() => setInvestorMode(!investorMode)}
                                value={investorMode}
                            />
                        </View>

                        {/* Bouton de validation finale */}
                        <TouchableOpacity 
                            activeOpacity={0.8}
                            style={styles.completeBtnContainer}
                            onPress={handleComplete}
                        >
                            <LinearGradient 
                                colors={['#34D399', '#059669']} 
                                start={{x:0, y:0}} end={{x:1, y:0}} 
                                style={styles.completeBtn}
                            >
                                <Text style={styles.completeBtnText}>Terminer la configuration</Text>
                                <Ionicons name="chevron-forward" size={20} color="#FFF" />
                            </LinearGradient>
                        </TouchableOpacity>

                        <TouchableOpacity 
                            style={styles.skipBtn}
                            onPress={() => router.replace('/tableau-de-bord')}
                        >
                            <Text style={styles.skipText}>Ignorer pour l'instant</Text>
                        </TouchableOpacity>

                        <View style={styles.stepIndicator}>
                            <View style={styles.line} />
                            <Text style={styles.stepText}>DERNIÈRE ÉTAPE</Text>
                            <View style={styles.line} />
                        </View>

                    </ScrollView>
                </SafeAreaView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    outerContainer: { flex: 1, backgroundColor: '#F8FAFC', alignItems: 'center' },
    innerContainer: { flex: 1, backgroundColor: '#FFFFFF' },
    flex: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 15 },
    backBtn: { width: 44, height: 44, justifyContent: 'center' },
    progressContainer: { flex: 1, height: 6, position: 'relative', marginHorizontal: 40 },
    progressBarBackground: { position: 'absolute', width: '100%', height: '100%', backgroundColor: '#F1F5F9', borderRadius: 10 },
    progressBar: { position: 'absolute', height: '100%', backgroundColor: '#34D399', borderRadius: 10, zIndex: 1 },
    scrollContent: { paddingHorizontal: 25, paddingTop: 30, paddingBottom: 40 },
    titleSection: { marginBottom: 35 },
    mainTitle: { fontSize: 34, fontWeight: '900', color: '#111827', letterSpacing: -1 },
    subtitle: { fontSize: 16, color: '#64748B', marginTop: 10, lineHeight: 24 },
    formContainer: { gap: 20, marginBottom: 30 },
    inputWrapper: { gap: 8 },
    inputLabel: { fontSize: 15, fontWeight: '700', color: '#111827', marginLeft: 4 },
    inputContainer: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        backgroundColor: '#F8FAFC', 
        borderRadius: 20, 
        paddingHorizontal: 16, 
        height: 65,
        borderWidth: 1,
        borderColor: '#F1F5F9'
    },
    iconBox: { width: 35 },
    textInput: { flex: 1, fontSize: 16, color: '#1E293B', fontWeight: '500' },
    placeholderStyle: { flex: 1, fontSize: 16, color: '#94A3B8', fontWeight: '500' },
    investorCard: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        backgroundColor: '#F8FAFC', 
        padding: 24, 
        borderRadius: 25, 
        marginBottom: 40,
        borderWidth: 1,
        borderColor: '#F1F5F9'
    },
    investorContent: { flex: 1, paddingRight: 20 },
    investorTitle: { fontSize: 18, fontWeight: '800', color: '#111827', marginBottom: 6 },
    investorSubtitle: { fontSize: 13, color: '#64748B', lineHeight: 18 },
    completeBtnContainer: { 
        borderRadius: 25, 
        overflow: 'hidden', 
        shadowColor: '#059669', 
        shadowOffset: { width: 0, height: 10 }, 
        shadowOpacity: 0.2, 
        shadowRadius: 15,
        elevation: 8 
    },
    completeBtn: { height: 65, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
    completeBtnText: { color: '#FFF', fontSize: 18, fontWeight: '800' },
    skipBtn: { marginTop: 25, alignItems: 'center' },
    skipText: { color: '#94A3B8', fontSize: 15, fontWeight: '600' },
    stepIndicator: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 40, gap: 15, opacity: 0.3 },
    line: { height: 1, width: 60, backgroundColor: '#94A3B8' },
    stepText: { fontSize: 11, fontWeight: '800', color: '#94A3B8', letterSpacing: 1.5 }
});