import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
    ImageBackground,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    useWindowDimensions
} from 'react-native';

const MAX_WIDTH = 450;

export default function AuthWelcome() {
    const router = useRouter();
    const { width: SCREEN_WIDTH } = useWindowDimensions();
    const IS_DESKTOP = SCREEN_WIDTH > MAX_WIDTH;

    return (
        <View style={styles.outerContainer}>
            <View style={[styles.appContainer, { width: IS_DESKTOP ? MAX_WIDTH : '100%' }]}>
                <StatusBar barStyle="light-content" />
                
                {/* Section Hero avec ton image locale afrique.jpg */}
                <View style={styles.heroSection}>
                   <ImageBackground 
    source={require('../../assets/images/M1.jpg')} 
    style={styles.heroImage}
    resizeMode="cover"
>
                        <View style={[styles.floatingIcon, { top: 40, right: 30 }]}>
                            <MaterialCommunityIcons name="drone" size={24} color="#10B981" />
                        </View>
                    </ImageBackground>
                </View>

                <SafeAreaView style={styles.safeArea}>
                    <View style={styles.contentCard}>
                        <View style={styles.topIndicator} />

                        <View style={styles.headerText}>
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>AGROCONNECT AFRICA</Text>
                            </View>
                            
                            <Text style={styles.mainTitle}>
                                Révolutionnons{"\n"}
                                <Text style={styles.highlight}>l'agriculture</Text> ensemble.
                            </Text>
                            
                            <Text style={styles.description}>
                                Accédez à l'assistant IA, suivez vos sols et trouvez des acheteurs B2B partout sur le continent.
                            </Text>
                        </View>

                        <View style={styles.buttonGroup}>
                            <TouchableOpacity 
                                style={styles.primaryBtn}
                                activeOpacity={0.8}
                                onPress={() => router.push('/inscription')}
                            >
                                <Text style={styles.primaryBtnText}>Démarrer l'aventure</Text>
                                <Ionicons name="arrow-forward" size={20} color="#FFF" />
                            </TouchableOpacity>

                            <TouchableOpacity 
                                style={styles.secondaryBtn}
                                onPress={() => router.push('/connexion')}
                            >
                                <Text style={styles.secondaryBtnText}>
                                    Déjà membre ? <Text style={styles.loginLink}>Se connecter</Text>
                                </Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.footerFeatures}>
                            <View style={styles.feature}>
                                <Ionicons name="shield-checkmark" size={14} color="#94A3B8" />
                                <Text style={styles.featureText}>Sécurisé</Text>
                            </View>
                            <View style={styles.feature}>
                                <MaterialCommunityIcons name="brain" size={14} color="#94A3B8" />
                                <Text style={styles.featureText}>IA Temps Réel</Text>
                            </View>
                        </View>
                    </View>
                </SafeAreaView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    outerContainer: {
        flex: 1,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    appContainer: {
        flex: 1,
        backgroundColor: '#F8FAFC',
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 10,
        overflow: 'hidden',
    },
    heroSection: {
        height: '45%', 
        width: '100%',
    },
    heroImage: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    floatingIcon: {
        position: 'absolute',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        padding: 10,
        borderRadius: 15,
        elevation: 4,
    },
    safeArea: {
        flex: 1,
    },
    contentCard: { 
        flex: 1, 
        backgroundColor: '#FFFFFF', 
        borderTopLeftRadius: 40, 
        borderTopRightRadius: 40, 
        paddingHorizontal: 30, 
        paddingTop: 10,
        paddingBottom: 30,
        justifyContent: 'space-between',
        marginTop: -35, 
    },
    topIndicator: {
        width: 40,
        height: 5,
        backgroundColor: '#E2E8F0',
        borderRadius: 10,
        alignSelf: 'center',
        marginBottom: 20,
    },
    headerText: {
        marginBottom: 10,
    },
    badge: {
        backgroundColor: '#ECFDF5',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        alignSelf: 'flex-start',
        marginBottom: 15,
    },
    badgeText: { color: '#059669', fontWeight: '800', fontSize: 10 },
    mainTitle: { fontSize: 28, fontWeight: '800', color: '#1E293B', lineHeight: 36 },
    highlight: { color: '#10B981' },
    description: { fontSize: 15, color: '#64748B', marginTop: 10, lineHeight: 22 },
    buttonGroup: {
        gap: 12,
    },
    primaryBtn: { 
        backgroundColor: '#1E293B',
        height: 56, 
        borderRadius: 18, 
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'center', 
        gap: 12,
    },
    primaryBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
    secondaryBtn: { 
        height: 40, 
        alignItems: 'center', 
        justifyContent: 'center', 
    },
    secondaryBtnText: { color: '#64748B', fontSize: 14 },
    loginLink: { color: '#10B981', fontWeight: '800' },
    footerFeatures: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20,
    },
    feature: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    featureText: {
        fontSize: 10,
        color: '#94A3B8',
        fontWeight: '700',
    },
});