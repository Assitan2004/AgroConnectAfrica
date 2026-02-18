import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Dimensions,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    useWindowDimensions
} from 'react-native';

const { width } = Dimensions.get('window');
const MAX_WIDTH = 500;

const LANGUAGES = [
    { id: 'en', label: 'English', icon: 'earth' },
    { id: 'fr', label: 'Français', icon: 'earth' },
    { id: 'ar', label: 'العربية', icon:  'earth'},
    { id: 'es', label: 'Español', icon: 'earth' },
];

export default function LanguageSelectionScreen() {
    const router = useRouter();
    const [selectedId, setSelectedId] = useState('fr');
    const { width: SCREEN_WIDTH } = useWindowDimensions();
    const CONTAINER_WIDTH = SCREEN_WIDTH > MAX_WIDTH ? MAX_WIDTH : SCREEN_WIDTH;

    return (
        <View style={styles.outerContainer}>
            <View style={styles.bgDecoration} />
            
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                <SafeAreaView style={styles.safeArea}>
                    
                    {/* Header avec progression 1/2 */}
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                            <View style={styles.backBtnInner}>
                                <Feather name="chevron-left" size={24} color="#1E293B" />
                            </View>
                        </TouchableOpacity>
                        
                        <View style={styles.progressWrapper}>
                            <View style={styles.progressBackground}>
                                <View style={[styles.progressFill, { width: '50%' }]} />
                            </View>
                            <Text style={styles.progressText}>Étape 1 sur 2</Text>
                        </View>
                        <View style={{ width: 44 }} />
                    </View>

                    {/* Titres */}
                    <View style={styles.titleSection}>
                        <Text style={styles.mainTitle}>
                            <Text style={styles.blackText}>Sélectionnez</Text> la langue
                        </Text>
                        <Text style={styles.subtitle}>
                            Quelle langue préférez-vous pour piloter votre exploitation ?
                        </Text>
                    </View>

                    {/* Grille des langues */}
                    <View style={styles.grid}>
                        {LANGUAGES.map((lang) => {
                            const isSelected = selectedId === lang.id;
                            return (
                                <View key={lang.id} style={styles.cardContainer}>
                                    <TouchableOpacity
                                        activeOpacity={0.8}
                                        onPress={() => setSelectedId(lang.id)}
                                        style={[
                                            styles.langCard,
                                            isSelected && styles.langCardSelected
                                        ]}
                                    >
                                        {isSelected && (
                                            <View style={styles.checkBadge}>
                                                <Ionicons name="checkmark-sharp" size={14} color="#FFF" />
                                            </View>
                                        )}
                                        
                                        <View style={[
                                            styles.iconCircle,
                                            { backgroundColor: isSelected ? '#10B981' : '#F1F5F9' }
                                        ]}>
                                            <MaterialCommunityIcons 
                                                name={lang.icon as any} 
                                                size={28} 
                                                color={isSelected ? "#FFF" : "#64748B"} 
                                            />
                                        </View>
                                        
                                        <Text style={[
                                            styles.langLabel,
                                            isSelected && styles.langLabelSelected
                                        ]}>
                                            {lang.label}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            );
                        })}
                    </View>

                    {/* Footer - Bouton Noir */}
                    <View style={styles.footer}>
                        <TouchableOpacity 
                            onPress={() => router.push('/selection-pays')}
                            style={styles.confirmBtn}
                        >
                            <View style={styles.btnBlack}>
                                <Text style={styles.btnText}>Continuer</Text>
                                <Feather name="arrow-right" size={20} color="white" style={{marginLeft: 10}} />
                            </View>
                        </TouchableOpacity>
                    </View>

                </SafeAreaView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    outerContainer: { flex: 1, backgroundColor: '#F8FAFC', alignItems: 'center' },
    bgDecoration: { position: 'absolute', top: -50, right: -50, width: 200, height: 200, borderRadius: 100, backgroundColor: '#F1F5F9' },
    innerContainer: { flex: 1 },
    safeArea: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 10 },
    backBtnInner: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', elevation: 2 },
    progressWrapper: { flex: 1, alignItems: 'center', paddingHorizontal: 20 },
    progressBackground: { height: 6, width: '100%', backgroundColor: '#E2E8F0', borderRadius: 10 },
    progressFill: { height: '100%', backgroundColor: '#10B981', borderRadius: 10 },
    progressText: { fontSize: 10, fontWeight: '800', color: '#94A3B8', marginTop: 8, textTransform: 'uppercase' },
    titleSection: { alignItems: 'center', marginTop: 40, marginBottom: 40, paddingHorizontal: 30 },
    mainTitle: { fontSize: 28, fontWeight: '900', color: '#10B981', textAlign: 'center' },
    blackText: { color: '#1E293B' },
    subtitle: { fontSize: 15, color: '#64748B', textAlign: 'center', marginTop: 12, lineHeight: 22 },
    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', paddingHorizontal: 15 },
    cardContainer: { width: '45%', margin: '2.5%' },
    langCard: { width: '100%', aspectRatio: 1, backgroundColor: '#FFF', borderRadius: 30, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#F1F5F9', elevation: 4 },
    langCardSelected: { borderColor: '#10B981' },
    checkBadge: { position: 'absolute', top: 15, right: 15, width: 24, height: 24, borderRadius: 12, backgroundColor: '#10B981', justifyContent: 'center', alignItems: 'center', zIndex: 10 },
    iconCircle: { width: 56, height: 56, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
    langLabel: { fontSize: 16, fontWeight: '600', color: '#64748B' },
    langLabelSelected: { color: '#1E293B', fontWeight: '800' },
    footer: { position: 'absolute', bottom: 40, left: 0, right: 0, paddingHorizontal: 25 },
    confirmBtn: { width: '100%', elevation: 8, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 10 },
    btnBlack: { height: 65, borderRadius: 20, backgroundColor: '#1E293B', flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
    btnText: { color: 'white', fontSize: 18, fontWeight: '700' },
});