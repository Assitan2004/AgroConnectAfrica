import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Dimensions,
    Platform,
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

export default function AIScanScreen() {
    const router = useRouter();

    return (
        <View style={styles.outerContainer}>
            <StatusBar barStyle="light-content" />
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                
                {/* Simulation de la Caméra */}
                <View style={styles.cameraBackground}>
                    
                    <SafeAreaView style={styles.flex}>
                        {/* Header */}
                        <View style={styles.header}>
                            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                                <Ionicons name="arrow-back" size={26} color="white" />
                            </TouchableOpacity>

                            <View style={styles.idBadge}>
                                <Ionicons name="shield-checkmark" size={16} color="#10B981" />
                                <Text style={styles.idBadgeText}>VÉRIFICATION D'ID</Text>
                            </View>

                            <TouchableOpacity style={styles.flashBtn}>
                                <Ionicons name="flash" size={24} color="white" />
                            </TouchableOpacity>
                        </View>

                        {/* Instructions */}
                        <View style={styles.instructionContainer}>
                            <Text style={styles.mainInstruction}>Alignez votre ID Nationale ou Passeport</Text>
                            <Text style={styles.subInstruction}>Assurez-vous que tous les détails sont clairs et lisibles dans le cadre</Text>
                        </View>

                        {/* Cadre de Scan Néon */}
                        <View style={styles.scannerArea}>
                            <View style={styles.neonFrame}>
                                <View style={[styles.corner, styles.topLeft]} />
                                <View style={[styles.corner, styles.topRight]} />
                                <View style={[styles.corner, styles.bottomLeft]} />
                                <View style={[styles.corner, styles.bottomRight]} />
                            </View>
                        </View>
                    </SafeAreaView>

                    {/* Footer Blanc Premium */}
                    <View style={styles.footerContainer}>
                        <View style={styles.footerHandle} />
                        
                        <View style={styles.footerActions}>
                            <TouchableOpacity style={styles.footerIconBtn}>
                                <View style={styles.smallCircle}>
                                    <Ionicons name="image-outline" size={22} color="#64748B" />
                                </View>
                                <Text style={styles.footerLabel}>GALERIE</Text>
                            </TouchableOpacity>

                            {/* Bouton de Capture Central */}
                            <TouchableOpacity 
                                activeOpacity={0.9}
                                style={styles.shutterButton}
                                onPress={() => router.push('/(authentification)/Succes')}
                            >
                                <View style={styles.shutterInner} />
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.footerIconBtn}>
                                <View style={styles.smallCircle}>
                                    <Ionicons name="help-circle-outline" size={24} color="#64748B" />
                                </View>
                                <Text style={styles.footerLabel}>GUIDE</Text>
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity style={styles.uploadLink}>
                            <Ionicons name="cloud-upload-outline" size={20} color="#10B981" />
                            <Text style={styles.uploadText}>Importer depuis la galerie</Text>
                        </TouchableOpacity>

                        <View style={styles.securityNote}>
                            <Ionicons name="lock-closed" size={12} color="#94A3B8" />
                            <Text style={styles.securityText}>SÉCURISÉ & CHIFFREMENT BANCAIRE</Text>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    outerContainer: { flex: 1, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center' },
    innerContainer: { flex: 1, backgroundColor: '#1A1A1A' },
    flex: { flex: 1 },
    cameraBackground: { flex: 1, backgroundColor: '#2D2D2D' },

    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 10 },
    backBtn: { width: 44, height: 44, justifyContent: 'center' },
    flashBtn: { width: 44, height: 44, justifyContent: 'center', alignItems: 'flex-end' },
    idBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, gap: 6, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
    idBadgeText: { color: 'white', fontSize: 10, fontWeight: '800', letterSpacing: 1 },

    instructionContainer: { alignItems: 'center', marginTop: 40, paddingHorizontal: 40 },
    mainInstruction: { color: 'white', fontSize: 22, fontWeight: '700', textAlign: 'center' },
    subInstruction: { color: 'rgba(255,255,255,0.6)', fontSize: 14, textAlign: 'center', marginTop: 12, lineHeight: 20 },

    scannerArea: { flex: 1, justifyContent: 'center', alignItems: 'center', marginBottom: 100 },
    neonFrame: { width: CONTAINER_WIDTH * 0.85, height: 230, position: 'relative' },
    corner: { position: 'absolute', width: 40, height: 40, borderColor: '#00FFB2', borderWidth: 3 },
    topLeft: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0, borderTopLeftRadius: 30 },
    topRight: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0, borderTopRightRadius: 30 },
    bottomLeft: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0, borderBottomLeftRadius: 30 },
    bottomRight: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0, borderBottomRightRadius: 30 },

    footerContainer: { backgroundColor: '#F8FAFC', borderTopLeftRadius: 40, borderTopRightRadius: 40, paddingBottom: Platform.OS === 'ios' ? 40 : 25, paddingTop: 12, alignItems: 'center' },
    footerHandle: { width: 40, height: 4, backgroundColor: '#E2E8F0', borderRadius: 2, marginBottom: 20 },
    footerActions: { flexDirection: 'row', width: '100%', justifyContent: 'space-around', alignItems: 'center', paddingHorizontal: 20 },
    footerIconBtn: { alignItems: 'center', gap: 6 },
    smallCircle: { width: 45, height: 45, borderRadius: 23, backgroundColor: '#F1F5F9', justifyContent: 'center', alignItems: 'center' },
    footerLabel: { fontSize: 9, fontWeight: '800', color: '#94A3B8', letterSpacing: 1 },

    shutterButton: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#00FFB2', justifyContent: 'center', alignItems: 'center', shadowColor: '#00FFB2', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.4, shadowRadius: 15, elevation: 10, borderWidth: 4, borderColor: '#FFF' },
    shutterInner: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#00FFB2' },

    uploadLink: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 30 },
    uploadText: { color: '#10B981', fontSize: 16, fontWeight: '700' },
    securityNote: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 25, opacity: 0.6 },
    securityText: { color: '#64748B', fontSize: 10, fontWeight: '700', letterSpacing: 0.5 }
});