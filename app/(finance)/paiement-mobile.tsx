import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

const DARK_GREEN = '#064E3B';

export default function PaiementMobileScreen() {
    const router = useRouter();
    const [phoneNumber, setPhoneNumber] = useState('');
    const [amount, setAmount] = useState('25000');

    return (
        <View style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                <KeyboardAvoidingView 
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ flex: 1 }}
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                            <Ionicons name="chevron-back" size={24} color={DARK_GREEN} />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>Paiement Mobile</Text>
                        <View style={{ width: 44 }} />
                    </View>

                    <View style={styles.content}>
                        {/* Illustration / Logo Opérateur */}
                        <View style={styles.operatorCard}>
                            <Ionicons name="phone-portrait-outline" size={40} color={DARK_GREEN} />
                            <Text style={styles.operatorText}>Transfert Sécurisé</Text>
                        </View>

                        <Text style={styles.instruction}>Entrez les détails pour valider le paiement.</Text>

                        {/* Formulaire */}
                        <View style={styles.form}>
                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Numéro de téléphone</Text>
                                <View style={styles.inputContainer}>
                                    <Text style={styles.prefix}>+221</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="77 000 00 00"
                                        keyboardType="phone-pad"
                                        value={phoneNumber}
                                        onChangeText={setPhoneNumber}
                                    />
                                </View>
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Montant (XOF)</Text>
                                <View style={styles.inputContainer}>
                                    <TextInput
                                        style={[styles.input, styles.amountInput]}
                                        value={amount}
                                        onChangeText={setAmount}
                                        keyboardType="numeric"
                                    />
                                </View>
                            </View>
                        </View>

                        <View style={styles.infoBox}>
                            <Ionicons name="information-circle-outline" size={20} color="#64748B" />
                            <Text style={styles.infoText}>
                                Vous recevrez une demande de confirmation sur votre téléphone après avoir cliqué sur valider.
                            </Text>
                        </View>
                    </View>

                    {/* Bouton de validation */}
                    <View style={styles.footer}>
                        <TouchableOpacity 
                            style={styles.payBtn}
                            onPress={() => router.push('/(finance)/succes')}
                        >
                            <Text style={styles.payBtnText}>Confirmer le paiement</Text>
                            <Ionicons name="checkmark-circle" size={20} color="#FFF" />
                        </TouchableOpacity>
                    </View>
                </KeyboardAvoidingView>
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
        paddingVertical: 15,
    },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#1E293B' },
    backBtn: { width: 44, height: 44, backgroundColor: '#F8FAFC', borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    content: { flex: 1, paddingHorizontal: 25, paddingTop: 20 },
    operatorCard: {
        backgroundColor: '#F0FDF4',
        padding: 20,
        borderRadius: 24,
        alignItems: 'center',
        marginBottom: 30,
        borderWidth: 1,
        borderColor: '#DCFCE7',
    },
    operatorText: { marginTop: 10, fontSize: 16, fontWeight: '700', color: DARK_GREEN },
    instruction: { fontSize: 15, color: '#64748B', textAlign: 'center', marginBottom: 30 },
    form: { gap: 20 },
    inputGroup: { gap: 8 },
    label: { fontSize: 14, fontWeight: '700', color: '#1E293B', marginLeft: 4 },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        borderRadius: 16,
        paddingHorizontal: 15,
        height: 60,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    prefix: { fontSize: 16, fontWeight: '700', color: '#64748B', marginRight: 10 },
    input: { flex: 1, fontSize: 16, color: '#1E293B', fontWeight: '600' },
    amountInput: { fontSize: 20, color: DARK_GREEN, fontWeight: '800' },
    infoBox: {
        flexDirection: 'row',
        backgroundColor: '#F1F5F9',
        padding: 15,
        borderRadius: 16,
        marginTop: 30,
        gap: 10,
        alignItems: 'center'
    },
    infoText: { flex: 1, fontSize: 13, color: '#64748B', lineHeight: 18 },
    footer: { padding: 25, paddingBottom: 40 },
    payBtn: {
        backgroundColor: DARK_GREEN,
        height: 60,
        borderRadius: 20,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
    },
    payBtnText: { color: '#FFF', fontSize: 17, fontWeight: '700' }
});