import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Image,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    useWindowDimensions
} from 'react-native';

const MAX_WIDTH = 500;

const COUNTRIES = [
    { id: 'dz', name: 'Algérie', region: 'Afrique du Nord', flag: 'https://flagcdn.com/w160/dz.png' },
    { id: 'ao', name: 'Angola', region: 'Afrique Centrale', flag: 'https://flagcdn.com/w160/ao.png' },
    { id: 'bj', name: 'Bénin', region: 'Afrique de l\'Ouest', flag: 'https://flagcdn.com/w160/bj.png' },
    { id: 'bw', name: 'Botswana', region: 'Afrique Australe', flag: 'https://flagcdn.com/w160/bw.png' },
    { id: 'bf', name: 'Burkina Faso', region: 'Afrique de l\'Ouest', flag: 'https://flagcdn.com/w160/bf.png' },
    { id: 'bi', name: 'Burundi', region: 'Afrique Centrale', flag: 'https://flagcdn.com/w160/bi.png' },
    { id: 'cm', name: 'Cameroun', region: 'Afrique Centrale', flag: 'https://flagcdn.com/w160/cm.png' },
    { id: 'ci', name: 'Côte d’Ivoire', region: 'Afrique de l\'Ouest', flag: 'https://flagcdn.com/w160/ci.png' },
    { id: 'ml', name: 'Mali', region: 'Afrique de l\'Ouest', flag: 'https://flagcdn.com/w160/ml.png' },
    { id: 'sn', name: 'Sénégal', region: 'Afrique de l\'Ouest', flag: 'https://flagcdn.com/w160/sn.png' },
];

export default function SelectionPays() {
    const router = useRouter();
    const { width: SCREEN_WIDTH } = useWindowDimensions();
    const [selectedId, setSelectedId] = useState('sn');
    const [search, setSearch] = useState('');

    const CONTAINER_WIDTH = SCREEN_WIDTH > MAX_WIDTH ? MAX_WIDTH : SCREEN_WIDTH;

    return (
        <View style={styles.outerContainer}>
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                <StatusBar barStyle="dark-content" />
                
                <SafeAreaView style={styles.safeArea}>
                    {/* Header avec Barre de Progression (Étape 2 sur 2) */}
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                            <Ionicons name="chevron-back" size={28} color="#000" />
                        </TouchableOpacity>
                        
                        <View style={styles.progressWrapper}>
                            <View style={styles.progressBarBg}>
                                <View style={[styles.progressBarFill, { width: '100%' }]} />
                            </View>
                            <Text style={styles.stepText}>Étape 2 sur 2</Text>
                        </View>

                        <View style={{ width: 40 }} />
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                        <View style={styles.hero}>
                            <Text style={styles.mainTitle}>
                                <Text style={styles.blackText}>Dans quel pays</Text>{"\n"}
                                <Text style={styles.highlightText}>cultivez-vous ?</Text>
                            </Text>
                            <Text style={styles.subtitle}>
                                Sélectionnez votre pays pour des analyses sur mesure.
                            </Text>
                        </View>

                        {/* Barre de recherche modernisée */}
                        <View style={styles.searchWrapper}>
                            <Ionicons name="search-outline" size={20} color="#10B981" />
                            <TextInput 
                                placeholder="Rechercher un pays..." 
                                style={styles.input}
                                value={search}
                                onChangeText={setSearch}
                                placeholderTextColor="#94A3B8"
                                            />
                        </View>

                        {/* Liste des pays avec cartes gris clair */}
                        <View style={styles.countryList}>
                            {COUNTRIES.filter(c => c.name.toLowerCase().includes(search.toLowerCase())).map((country) => {
                                const isActive = selectedId === country.id;
                                return (
                                    <TouchableOpacity 
                                        key={country.id}
                                        onPress={() => setSelectedId(country.id)}
                                        style={[styles.countryRow, isActive && styles.rowActive]}
                                        activeOpacity={0.7}
                                    >
                                        <View style={styles.flagCircle}>
                                            <Image source={{ uri: country.flag }} style={styles.flagImg} />
                                        </View>
                                        <View style={styles.countryInfo}>
                                            <Text style={styles.countryName}>{country.name}</Text>
                                            <Text style={styles.countryRegion}>{country.region}</Text>
                                        </View>
                                        {isActive && (
                                            <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                                        )}
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </ScrollView>

                    {/* Footer avec bouton Noir */}
                    <View style={styles.footer}>
                        <TouchableOpacity 
                            onPress={() => router.push('/(authentification)')} 
                            style={styles.continueButton}
                        >
                            <Text style={styles.buttonText}>Continuer</Text>
                            <Ionicons name="arrow-forward" size={22} color="#FFF" />
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    outerContainer: { flex: 1, backgroundColor: '#FFFFFF', alignItems: 'center' },
    innerContainer: { flex: 1, backgroundColor: '#FFFFFF' },
    safeArea: { flex: 1 },
    header: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        paddingHorizontal: 20, 
        paddingVertical: 15 
    },
    backBtn: { width: 40 },
    progressWrapper: { flex: 1, alignItems: 'center' },
    progressBarBg: { height: 6, width: '100%', backgroundColor: '#F1F5F9', borderRadius: 10 },
    progressBarFill: { height: '100%', backgroundColor: '#10B981', borderRadius: 10 },
    stepText: { fontSize: 10, fontWeight: '700', color: '#94A3B8', marginTop: 4, textTransform: 'uppercase' },

    scrollContent: { paddingHorizontal: 25, paddingBottom: 150 },
    hero: { marginTop: 20, marginBottom: 30 },
    mainTitle: { fontSize: 32, fontWeight: '900', lineHeight: 38 },
    blackText: { color: '#000' },
    highlightText: { color: '#10B981' },
    subtitle: { fontSize: 15, color: '#64748B', marginTop: 12, lineHeight: 22, fontWeight: '500' },
    
    searchWrapper: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        backgroundColor: '#F8FAFC', 
        borderRadius: 20, 
        paddingHorizontal: 20, 
        height: 55, 
        borderWidth: 1, 
        borderColor: '#E2E8F0', 
        marginBottom: 25 
    },
    input: { flex: 1, marginLeft: 10, fontSize: 16, color: '#000', fontWeight: '600' },
    
    countryList: { gap: 12 },
    countryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 14,
        backgroundColor: '#F8FAFC', 
        borderRadius: 25,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    rowActive: { 
        borderColor: '#10B981', 
        backgroundColor: '#FFFFFF', 
    },
    flagCircle: { width: 45, height: 45, borderRadius: 22.5, overflow: 'hidden', backgroundColor: '#E2E8F0' },
    flagImg: { width: '100%', height: '100%', resizeMode: 'cover' },
    countryInfo: { flex: 1, marginLeft: 15 },
    countryName: { fontSize: 16, fontWeight: '700', color: '#1E293B' },
    countryRegion: { fontSize: 12, color: '#94A3B8', fontWeight: '600', marginTop: 2 },
    
    footer: { 
        position: 'absolute', 
        bottom: 0, 
        width: '100%', 
        padding: 25, 
        backgroundColor: 'rgba(255,255,255,0.95)', 
        alignItems: 'center' 
    },
    continueButton: {
        width: '100%',
        height: 60,
        backgroundColor: '#1E293B',
        borderRadius: 20,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
    },
    buttonText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
});