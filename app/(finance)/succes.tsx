import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Dimensions,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const { width } = Dimensions.get('window');
const DARK_GREEN = '#064E3B';

export default function SuccessScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <SafeAreaView style={styles.safeArea}>
                
                <View style={styles.content}>
                    {/* Icône de succès avec cercles concentriques */}
                    <View style={styles.iconWrapper}>
                        <View style={styles.circleOuter}>
                            <View style={styles.circleInner}>
                                <Ionicons name="checkmark-sharp" size={60} color="#FFF" />
                            </View>
                        </View>
                    </View>

                    {/* Texte de confirmation */}
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>Opération réussie !</Text>
                        <Text style={styles.description}>
                            Votre transaction a été traitée avec succès. Vous allez recevoir une confirmation par e-mail d'ici quelques instants.
                        </Text>
                    </View>

                    {/* Détails de la transaction (Optionnel) */}
                    <View style={styles.receiptCard}>
                        <View style={styles.receiptRow}>
                            <Text style={styles.receiptLabel}>Montant</Text>
                            <Text style={styles.receiptValue}>25 000 XOF</Text>
                        </View>
                        <View style={[styles.receiptRow, { borderBottomWidth: 0 }]}>
                            <Text style={styles.receiptLabel}>Référence</Text>
                            <Text style={styles.receiptValue}>#TXN-99821</Text>
                        </View>
                    </View>
                </View>

                {/* Bouton de retour */}
                <View style={styles.footer}>
                    <TouchableOpacity 
                        style={styles.mainBtn}
                        onPress={() => router.replace('/(finance)/carte-bancaire')}
                    >
                        <Text style={styles.mainBtnText}>Retour au tableau de bord</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                        style={styles.secondaryBtn}
                        onPress={() => router.push('/(finance)/historique')}
                    >
                        <Text style={styles.secondaryBtnText}>Voir l'historique</Text>
                    </TouchableOpacity>
                </View>

            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#FFFFFF' },
    safeArea: { flex: 1 },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 30,
    },
    iconWrapper: {
        marginBottom: 40,
    },
    circleOuter: {
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: '#ECFDF5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    circleInner: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: DARK_GREEN,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: DARK_GREEN,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 10,
    },
    textContainer: {
        alignItems: 'center',
        marginBottom: 40,
    },
    title: {
        fontSize: 26,
        fontWeight: '800',
        color: '#1F2937',
        marginBottom: 12,
    },
    description: {
        fontSize: 15,
        color: '#6B7280',
        textAlign: 'center',
        lineHeight: 22,
        paddingHorizontal: 10,
    },
    receiptCard: {
        width: '100%',
        backgroundColor: '#F8FAFC',
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    receiptRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    receiptLabel: {
        color: '#94A3B8',
        fontWeight: '600',
    },
    receiptValue: {
        color: '#1E293B',
        fontWeight: '700',
    },
    footer: {
        paddingHorizontal: 25,
        paddingBottom: 40,
    },
    mainBtn: {
        backgroundColor: DARK_GREEN,
        height: 60,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    mainBtnText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '700',
    },
    secondaryBtn: {
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
    },
    secondaryBtnText: {
        color: DARK_GREEN,
        fontSize: 16,
        fontWeight: '600',
    },
});