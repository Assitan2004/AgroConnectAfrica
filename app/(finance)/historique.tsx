import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const DARK_GREEN = '#064E3B';

const PAYMENT_METHODS = [
    {
        category: "Mobile Money",
        data: [
            { id: 'wave', name: 'Wave', icon: 'water-outline', color: '#1DB954' },
            { id: 'om', name: 'Orange Money', icon: 'phone-portrait-outline', color: '#FF7900' },
            { id: 'free', name: 'Free Money', icon: 'flash-outline', color: '#E10000' },
        ]
    },
    {
        category: "Bancaire & Cartes",
        data: [
            { id: 'card', name: 'Carte Bancaire', icon: 'card-outline', color: DARK_GREEN },
            { id: 'transfer', name: 'Virement Bancaire', icon: 'business-outline', color: '#1E293B' },
        ]
    }
];

export default function ModesPaiementScreen() {
    const router = useRouter();
    const [selectedMethod, setSelectedMethod] = useState('wave');

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <SafeAreaView style={styles.safeArea}>
                
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <Ionicons name="chevron-back" size={24} color={DARK_GREEN} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Modes de paiement</Text>
                    <View style={{ width: 44 }} />
                </View>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                    
                    <View style={styles.hero}>
                        <Text style={styles.title}>Comment souhaitez-vous{"\n"}<Text style={styles.bold}>payer ?</Text></Text>
                        <Text style={styles.subtitle}>Sélectionnez votre méthode préférée pour vos transactions.</Text>
                    </View>

                    {PAYMENT_METHODS.map((section) => (
                        <View key={section.category} style={styles.section}>
                            <Text style={styles.sectionTitle}>{section.category}</Text>
                            <View style={styles.grid}>
                                {section.data.map((method) => {
                                    const isActive = selectedMethod === method.id;
                                    return (
                                        <TouchableOpacity 
                                            key={method.id}
                                            onPress={() => setSelectedMethod(method.id)}
                                            style={[styles.methodCard, isActive && styles.methodCardActive]}
                                        >
                                            <View style={[styles.iconBox, { backgroundColor: isActive ? DARK_GREEN : '#F8FAFC' }]}>
                                                <Ionicons 
                                                    name={method.icon as any} 
                                                    size={24} 
                                                    color={isActive ? "#FFF" : method.color} 
                                                />
                                            </View>
                                            <Text style={[styles.methodName, isActive && styles.methodNameActive]}>
                                                {method.name}
                                            </Text>
                                            {isActive && (
                                                <View style={styles.checkBadge}>
                                                    <Ionicons name="checkmark-circle" size={18} color={DARK_GREEN} />
                                                </View>
                                            )}
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                        </View>
                    ))}

                </ScrollView>

                {/* Footer Fixe */}
                <View style={styles.footer}>
                    <TouchableOpacity 
                        style={styles.confirmBtn}
                        onPress={() => router.push('/(finance)/succes')}
                    >
                        <Text style={styles.confirmBtnText}>Confirmer le choix</Text>
                        <Ionicons name="arrow-forward" size={20} color="#FFF" />
                    </TouchableOpacity>
                </View>

            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#FFFFFF' },
    safeArea: { flex: 1 },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#1F2937' },
    backBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#F3F4F6', justifyContent: 'center', alignItems: 'center' },
    scrollContent: { paddingHorizontal: 25, paddingTop: 20, paddingBottom: 120 },
    hero: { marginBottom: 35 },
    title: { fontSize: 28, color: '#1F2937', fontWeight: '300', lineHeight: 36 },
    bold: { fontWeight: '800', color: DARK_GREEN },
    subtitle: { fontSize: 15, color: '#6B7280', marginTop: 10 },
    section: { marginBottom: 30 },
    sectionTitle: { fontSize: 12, fontWeight: '800', color: '#94A3B8', letterSpacing: 1.5, marginBottom: 15, textTransform: 'uppercase' },
    grid: { gap: 12 },
    methodCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 20,
        backgroundColor: '#FFF',
        borderWidth: 1.5,
        borderColor: '#F1F5F9',
    },
    methodCardActive: {
        borderColor: DARK_GREEN,
        backgroundColor: '#F0FDF4',
    },
    iconBox: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
    methodName: { marginLeft: 16, fontSize: 16, fontWeight: '600', color: '#475569', flex: 1 },
    methodNameActive: { color: DARK_GREEN, fontWeight: '700' },
    checkBadge: { marginLeft: 10 },
    footer: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        paddingHorizontal: 25,
        paddingTop: 20,
        paddingBottom: 40,
        backgroundColor: 'rgba(255,255,255,0.9)',
    },
    confirmBtn: {
        backgroundColor: DARK_GREEN,
        height: 60,
        borderRadius: 20,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
        shadowColor: DARK_GREEN,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    confirmBtnText: { color: '#FFF', fontSize: 18, fontWeight: '700' }
});