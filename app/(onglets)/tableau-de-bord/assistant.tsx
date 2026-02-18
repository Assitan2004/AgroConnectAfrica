import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold, useFonts } from '@expo-google-fonts/inter';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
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
    View,
    useWindowDimensions
} from 'react-native';

const MAX_WIDTH = 500;

const COLORS = {
    primary: '#10B981',
    primaryDark: '#064E3B',
    accent: '#34D399',
    bg: '#F8FAFC', // Légèrement plus clair
    card: '#FFFFFF',
    text: '#0F172A',
    muted: '#64748B',
    border: 'rgba(226, 232, 240, 0.8)',
};

export default function AIAssistantScanner() {
    const { width: SCREEN_WIDTH } = useWindowDimensions();
    const CONTAINER_WIDTH = useMemo(() => Math.min(SCREEN_WIDTH, MAX_WIDTH), [SCREEN_WIDTH]);
    const router = useRouter();
    const [isRecording, setIsRecording] = useState(false);

    let [fontsLoaded] = useFonts({
        'Inter-Reg': Inter_400Regular,
        'Inter-Med': Inter_500Medium,
        'Inter-Semi': Inter_600SemiBold,
        'Inter-Bold': Inter_700Bold,
    });

    if (!fontsLoaded) return null;

    return (
        <View style={styles.outerContainer}>
            <StatusBar barStyle="dark-content" />
            
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                
                {/* --- HEADER --- */}
                <SafeAreaView style={styles.headerSafe}>
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.headerAction}>
                            <Feather name="chevron-left" size={24} color={COLORS.text} />
                        </TouchableOpacity>
                        
                        <View style={styles.headerCenter}>
                            <LinearGradient 
                                colors={[COLORS.primary, COLORS.primaryDark]} 
                                style={styles.aiOrb}
                            >
                                <MaterialCommunityIcons name="robot" size={20} color="white" />
                            </LinearGradient>
                            <View>
                                <Text style={[styles.headerTitle, { fontFamily: 'Inter-Bold' }]}>AgroBot IA</Text>
                                <View style={styles.statusRow}>
                                    <View style={styles.statusDot} />
                                    <Text style={[styles.headerStatus, { fontFamily: 'Inter-Semi' }]}>En ligne</Text>
                                </View>
                            </View>
                        </View>

                        <TouchableOpacity style={styles.headerAction}>
                            <Feather name="more-horizontal" size={20} color={COLORS.text} />
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>

                <ScrollView 
                    showsVerticalScrollIndicator={false} 
                    contentContainerStyle={styles.chatContainer}
                >
                    {/* Bot Bubble */}
                    <View style={styles.botRow}>
                        <View style={styles.botBubble}>
                            <Text style={[styles.botText, { fontFamily: 'Inter-Med' }]}>
                                Bonjour Ibrahim. Je suis prêt à analyser vos cultures. Que souhaitez-vous vérifier aujourd'hui ?
                            </Text>
                        </View>
                        <Text style={styles.timestamp}>10:24</Text>
                    </View>

                    {/* User Question */}
                    <View style={styles.userRow}>
                        <LinearGradient 
                            colors={[COLORS.primary, COLORS.primaryDark]} 
                            start={{x:0, y:0}} end={{x:1, y:1}}
                            style={styles.userBubble}
                        >
                            <Text style={[styles.userText, { fontFamily: 'Inter-Med' }]}>Analyse ce maïs, les feuilles jaunissent.</Text>
                        </LinearGradient>
                    </View>

                    {/* Result Card */}
                    <View style={styles.resultContainer}>
                        <View style={styles.resultCard}>
                            <View style={styles.imageHeader}>
                                <Image 
                                    source={{ uri: 'https://images.unsplash.com/photo-1590082873733-4f96d03d8dca' }} 
                                    style={styles.cropImage} 
                                />
                                <LinearGradient 
                                    colors={['rgba(16,185,129,0.5)', 'transparent']} 
                                    style={styles.scanOverlay}
                                />
                                <View style={styles.scanLine} />
                            </View>

                            <View style={styles.resultBody}>
                                <View style={styles.diagnosisRow}>
                                    <View>
                                        <Text style={[styles.diagLabel, { fontFamily: 'Inter-Bold' }]}>ANALYSE IA</Text>
                                        <Text style={[styles.diagTitle, { fontFamily: 'Inter-Bold' }]}>Helminthosporiose</Text>
                                    </View>
                                    <View style={styles.confidenceCircle}>
                                        <Text style={[styles.confidenceVal, { fontFamily: 'Inter-Bold' }]}>94%</Text>
                                    </View>
                                </View>

                                <View style={styles.actionGrid}>
                                    <View style={styles.actionItem}>
                                        <Ionicons name="water" size={16} color={COLORS.primary} />
                                        <Text style={[styles.actionText, { fontFamily: 'Inter-Semi' }]}>Irrigation -20%</Text>
                                    </View>
                                    <View style={styles.actionItem}>
                                        <MaterialCommunityIcons name="flask" size={16} color={COLORS.primary} />
                                        <Text style={[styles.actionText, { fontFamily: 'Inter-Semi' }]}>Azote requis</Text>
                                    </View>
                                </View>

                                <TouchableOpacity style={styles.fullReportBtn}>
                                    <Text style={[styles.fullReportText, { fontFamily: 'Inter-Bold' }]}>PLAN DE SOINS</Text>
                                    <Feather name="arrow-right" size={18} color="white" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </ScrollView>

                {/* --- FLOATING INPUT AREA --- */}
                <KeyboardAvoidingView 
                    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
                >
                    <View style={styles.inputArea}>
                        <View style={styles.suggestionRow}>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{paddingHorizontal: 20}}>
                                {['Météo', 'Dosage NPK', 'Prix Marché', 'Conseils Semis'].map((t, i) => (
                                    <TouchableOpacity key={i} style={styles.pill}>
                                        <Text style={[styles.pillText, { fontFamily: 'Inter-Semi' }]}>{t}</Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>

                        <View style={styles.inputBarContainer}>
                            <View style={styles.inputBar}>
                                <TouchableOpacity style={styles.attachBtn}>
                                    <Feather name="image" size={22} color={COLORS.muted} />
                                </TouchableOpacity>
                                
                                <TextInput 
                                    style={[styles.textInput, { fontFamily: 'Inter-Med' }]}
                                    placeholder="Posez une question..."
                                    placeholderTextColor={COLORS.muted}
                                    multiline
                                />

                                {/* LE BOUTON MICRO */}
                                <TouchableOpacity 
                                    style={[styles.micBtn, isRecording && styles.micBtnActive]}
                                    onPressIn={() => setIsRecording(true)}
                                    onPressOut={() => setIsRecording(false)}
                                >
                                    <Feather name="mic" size={20} color={isRecording ? 'white' : COLORS.primary} />
                                </TouchableOpacity>

                                {/* LE BOUTON CAMÉRA / ENVOYER */}
                                <TouchableOpacity style={styles.sendBtn}>
                                    <LinearGradient 
                                        colors={[COLORS.primary, COLORS.primaryDark]} 
                                        style={styles.sendBtnGradient}
                                    >
                                        <Feather name="camera" size={20} color="white" />
                                    </LinearGradient>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    outerContainer: { flex: 1, backgroundColor: '#E2E8F0', alignItems: 'center' },
    innerContainer: { flex: 1, backgroundColor: COLORS.bg },
    headerSafe: { backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: COLORS.border },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
    headerAction: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    headerCenter: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    aiOrb: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
    headerTitle: { fontSize: 16, color: COLORS.text },
    statusRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.primary },
    headerStatus: { fontSize: 10, color: COLORS.primary, textTransform: 'uppercase' },

    chatContainer: { padding: 20, paddingBottom: 220 },
    botRow: { marginBottom: 25, alignSelf: 'flex-start', maxWidth: '85%' },
    botBubble: { backgroundColor: 'white', padding: 16, borderRadius: 20, borderBottomLeftRadius: 4, elevation: 1, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5 },
    botText: { fontSize: 15, lineHeight: 22, color: COLORS.text },
    timestamp: { fontSize: 10, color: COLORS.muted, marginTop: 6, marginLeft: 5 },

    userRow: { alignSelf: 'flex-end', marginBottom: 25, maxWidth: '85%' },
    userBubble: { padding: 16, borderRadius: 20, borderBottomRightRadius: 4, elevation: 2 },
    userText: { fontSize: 15, color: 'white' },

    resultContainer: { width: '100%', marginBottom: 30 },
    resultCard: { backgroundColor: 'white', borderRadius: 28, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.border, elevation: 3 },
    imageHeader: { height: 180, width: '100%', position: 'relative' },
    cropImage: { width: '100%', height: '100%' },
    scanOverlay: { position: 'absolute', top: 0, left: 0, right: 0, height: '50%' },
    scanLine: { position: 'absolute', top: '50%', width: '100%', height: 2, backgroundColor: COLORS.primary },
    
    resultBody: { padding: 20 },
    diagnosisRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    diagLabel: { fontSize: 10, color: COLORS.muted, letterSpacing: 1 },
    diagTitle: { fontSize: 20, color: COLORS.text },
    confidenceCircle: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#F0FDF4', borderWeight: 2, borderColor: COLORS.primary, justifyContent: 'center', alignItems: 'center' },
    confidenceVal: { fontSize: 14, color: COLORS.primaryDark },

    actionGrid: { flexDirection: 'row', gap: 10, marginBottom: 20 },
    actionItem: { flex: 1, backgroundColor: '#F1F5F9', padding: 12, borderRadius: 14, flexDirection: 'row', alignItems: 'center', gap: 8 },
    actionText: { fontSize: 12, color: COLORS.text },

    fullReportBtn: { backgroundColor: COLORS.text, paddingVertical: 14, borderRadius: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 },
    fullReportText: { color: 'white', fontSize: 12 },

    inputArea: { position: 'absolute', bottom: 0, width: '100%', paddingBottom: Platform.OS === 'ios' ? 30 : 15 },
    suggestionRow: { marginBottom: 12 },
    pill: { backgroundColor: 'white', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 100, marginRight: 8, borderWidth: 1, borderColor: COLORS.border },
    pillText: { fontSize: 12, color: COLORS.text },

    inputBarContainer: { paddingHorizontal: 15 },
    inputBar: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        backgroundColor: 'white', 
        padding: 6, 
        borderRadius: 30, 
        borderWidth: 1, 
        borderColor: COLORS.border, 
        shadowColor: '#000', 
        shadowOpacity: 0.1, 
        shadowRadius: 10, 
        elevation: 8 
    },
    attachBtn: { width: 42, height: 42, justifyContent: 'center', alignItems: 'center' },
    textInput: { flex: 1, minHeight: 40, maxHeight: 100, paddingHorizontal: 10, fontSize: 15, color: COLORS.text },
    micBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#F1F5F9', justifyContent: 'center', alignItems: 'center', marginRight: 5 },
    micBtnActive: { backgroundColor: '#EF4444' }, // Rouge quand on enregistre
    sendBtn: { borderRadius: 22, overflow: 'hidden' },
    sendBtnGradient: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center' },
});