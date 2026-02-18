import {
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    useFonts
} from '@expo-google-fonts/inter';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Image,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    useWindowDimensions
} from 'react-native';

const MAX_WIDTH = 500;

export default function ServicesLandHub() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('Materiel');
    const { width: SCREEN_WIDTH } = useWindowDimensions();
    const CONTAINER_WIDTH = SCREEN_WIDTH > MAX_WIDTH ? MAX_WIDTH : SCREEN_WIDTH;

    // Chargement de la police Inter
    let [fontsLoaded] = useFonts({
        'Inter-Reg': Inter_400Regular,
        'Inter-Med': Inter_500Medium,
        'Inter-Semi': Inter_600SemiBold,
        'Inter-Bold': Inter_700Bold,
    });

    const font = (f: string) => fontsLoaded ? f : (Platform.OS === 'ios' ? 'System' : 'sans-serif');

    if (!fontsLoaded) return null;

    return (
        <View style={styles.outerContainer}>
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                <SafeAreaView style={styles.safeArea}>
                    
                    {/* Header Moderne */}
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.iconCircle}>
                            <Feather name="chevron-left" size={24} color="#1E293B" />
                        </TouchableOpacity>
                        <Text style={[styles.headerTitle, { fontFamily: font('Inter-Bold') }]}>Services & Terres</Text>
                        <View style={styles.headerRight}>
                            <TouchableOpacity style={styles.iconCircle}>
                                <Feather name="search" size={20} color="#1E293B" />
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.iconCircle, { marginLeft: 10 }]}>
                                <Feather name="bell" size={20} color="#1E293B" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Onglets Matériel / Immobilier */}
                    <View style={styles.tabWrapper}>
                        <TouchableOpacity 
                            style={[styles.tab, activeTab === 'Materiel' && styles.activeTab]}
                            onPress={() => setActiveTab('Materiel')}
                        >
                            <MaterialCommunityIcons 
                                name="tractor" 
                                size={20} 
                                color={activeTab === 'Materiel' ? '#10B981' : '#94A3B8'} 
                            />
                            <Text style={[
                                styles.tabText, 
                                { fontFamily: font('Inter-Semi') },
                                activeTab === 'Materiel' && styles.activeTabText
                            ]}>Matériel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity 
                            style={[styles.tab, activeTab === 'Immobilier' && styles.activeTab]}
                            onPress={() => setActiveTab('Immobilier')}
                        >
                            <MaterialCommunityIcons 
                                name="terrain" 
                                size={20} 
                                color={activeTab === 'Immobilier' ? '#10B981' : '#94A3B8'} 
                            />
                            <Text style={[
                                styles.tabText, 
                                { fontFamily: font('Inter-Semi') },
                                activeTab === 'Immobilier' && styles.activeTabText
                            ]}>Terres</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                        
                        {/* Filtres Rapides horizontaux */}
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll} contentContainerStyle={{paddingRight: 20}}>
                            <TouchableOpacity style={styles.mainFilter}>
                                <Text style={[styles.mainFilterText, { fontFamily: font('Inter-Bold') }]}>Tout l'équipement</Text>
                                <Feather name="chevron-down" size={16} color="white" />
                            </TouchableOpacity>
                            {['Tracteurs', 'Moissonneuses', 'Drones', 'Stockage'].map((f, i) => (
                                <TouchableOpacity key={i} style={styles.subFilter}>
                                    <Text style={[styles.subFilterText, { fontFamily: font('Inter-Semi') }]}>{f}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>

                        <View style={styles.sectionHeader}>
                            <Text style={[styles.sectionTitle, { fontFamily: font('Inter-Bold') }]}>ANNONCES PREMIUM À LA UNE</Text>
                            <Text style={[styles.availableCount, { fontFamily: font('Inter-Bold') }]}>248 Disponibles</Text>
                        </View>

                        <ServiceCard 
                            font={font}
                            id="tractor_75hp"
                            image="https://images.unsplash.com/photo-1594498653385-d5172b532c00?w=800"
                            title="John Deere 8R 410"
                            badge="ANNONCE VÉRIFIÉE"
                            badgeColor="#10B981"
                            price="250€"
                            priceUnit="/jour"
                            salePrice="Vente 380 000€"
                            stats={[
                                { icon: 'clock-outline', text: '420 Heures' },
                                { icon: 'calendar-range', text: 'Modèle 2023' }
                            ]}
                            tags={['410 CV', '4 roues motrices', 'Nairobi, KE']}
                            buttonText="Voir les détails"
                        />

                        <ServiceCard 
                            font={font}
                            id="land_100ha"
                            image="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800"
                            title="100 Hectares de Terre Fertile"
                            badge="NOUVELLE ANNONCE"
                            badgeColor="#3B82F6"
                            price="1 500€"
                            priceUnit="/ha"
                            salePrice="Total 150k€"
                            stats={[
                                { icon: 'map-marker-radius', text: 'Vallée Centrale, Rift' }
                            ]}
                            tags={['Accès direct eau', 'Terre noire Grade A']}
                            buttonText="Voir la carte"
                            isMap
                        />

                    </ScrollView>
                </SafeAreaView>
            </View>
        </View>
    );
}

const ServiceCard = ({ id, image, title, badge, badgeColor, price, priceUnit, salePrice, stats, tags, buttonText, isMap, font }) => {
    const router = useRouter();

    return (
        <View style={styles.card}>
            <TouchableOpacity 
                activeOpacity={0.9} 
                onPress={() => router.push(`/marche/${id}`)}
                style={styles.imageWrapper}
            >
                <Image source={{ uri: image }} style={styles.cardImage} />
                <View style={[styles.cardBadge, { backgroundColor: badgeColor }]}>
                    <Text style={[styles.cardBadgeText, { fontFamily: font('Inter-Bold') }]}>{badge}</Text>
                </View>
                <TouchableOpacity style={styles.heartOverlay}>
                    <Feather name="heart" size={18} color="#1E293B" />
                </TouchableOpacity>
            </TouchableOpacity>
            
            <View style={styles.cardContent}>
                <View style={styles.cardHeaderRow}>
                    <View style={{flex: 1}}>
                        <Text style={[styles.cardTitle, { fontFamily: font('Inter-Bold') }]}>{title}</Text>
                        <View style={styles.statsRow}>
                            {stats.map((s, i) => (
                                <View key={i} style={styles.statItem}>
                                    <MaterialCommunityIcons name={s.icon as any} size={14} color="#64748B" />
                                    <Text style={[styles.statText, { fontFamily: font('Inter-Reg') }]}>{s.text}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                    <View style={styles.priceContainer}>
                        <Text style={[styles.priceText, { fontFamily: font('Inter-Bold') }]}>{price}<Text style={styles.priceUnit}>{priceUnit}</Text></Text>
                        <Text style={[styles.salePriceText, { fontFamily: font('Inter-Semi') }]}>{salePrice}</Text>
                    </View>
                </View>

                <View style={styles.tagsRow}>
                    {tags.map((t, i) => (
                        <View key={i} style={styles.tag}>
                            <Text style={[styles.tagText, { fontFamily: font('Inter-Semi') }]}>{t}</Text>
                        </View>
                    ))}
                </View>

                <View style={styles.cardActions}>
                    <TouchableOpacity 
                        style={styles.mainBtn}
                        onPress={() => router.push(`/marche/${id}`)}
                    >
                        <LinearGradient 
                            colors={['#1E293B', '#1E293B']} 
                            style={styles.btnGradient}
                        >
                            {isMap && <Feather name="map-pin" size={16} color="white" style={{marginRight: 8}} />}
                            <Text style={[styles.btnText, { fontFamily: font('Inter-Bold') }]}>{buttonText}</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.shareBtn}>
                        <Feather name="share-2" size={18} color="#1E293B" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    outerContainer: { flex: 1, backgroundColor: '#F1F5F9', alignItems: 'center' },
    innerContainer: { flex: 1, backgroundColor: '#F8FAFC', overflow: 'hidden' },
    safeArea: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 15 },
    headerTitle: { fontSize: 18, color: '#1E293B' },
    iconCircle: { width: 42, height: 42, borderRadius: 12, backgroundColor: 'white', justifyContent: 'center', alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5 },
    headerRight: { flexDirection: 'row' },
    tabWrapper: { flexDirection: 'row', backgroundColor: '#E2E8F0', marginHorizontal: 20, borderRadius: 16, padding: 4, marginBottom: 15 },
    tab: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 10, borderRadius: 12 },
    activeTab: { backgroundColor: 'white', elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5 },
    tabText: { marginLeft: 8, fontSize: 14, color: '#94A3B8' },
    activeTabText: { color: '#1E293B' },
    filterScroll: { paddingLeft: 20, marginBottom: 20, flexGrow: 0 },
    mainFilter: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#10B981', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 30, marginRight: 10 },
    mainFilterText: { color: 'white', marginRight: 5 },
    subFilter: { backgroundColor: 'white', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 30, marginRight: 10, borderWidth: 1, borderColor: '#E2E8F0' },
    subFilterText: { color: '#64748B' },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 15 },
    sectionTitle: { fontSize: 11, color: '#94A3B8', letterSpacing: 1 },
    availableCount: { fontSize: 11, color: '#10B981' },
    scrollContent: { paddingBottom: 120 },
    card: { backgroundColor: 'white', marginHorizontal: 20, borderRadius: 28, marginBottom: 20, overflow: 'hidden', borderWidth: 1, borderColor: '#F1F5F9', elevation: 4, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 12 },
    imageWrapper: { height: 220, width: '100%' },
    cardImage: { width: '100%', height: '100%' },
    cardBadge: { position: 'absolute', top: 15, left: 15, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
    cardBadgeText: { color: 'white', fontSize: 9 },
    heartOverlay: { position: 'absolute', top: 15, right: 15, backgroundColor: 'white', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
    cardContent: { padding: 18 },
    cardHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
    cardTitle: { fontSize: 19, color: '#1E293B' },
    statsRow: { flexDirection: 'row', marginTop: 6 },
    statItem: { flexDirection: 'row', alignItems: 'center', marginRight: 15 },
    statText: { fontSize: 12, color: '#64748B', marginLeft: 4 },
    priceContainer: { alignItems: 'flex-end' },
    priceText: { fontSize: 20, color: '#10B981' },
    priceUnit: { fontSize: 13, color: '#94A3B8' },
    salePriceText: { fontSize: 11, color: '#64748B', marginTop: 2 },
    tagsRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 16 },
    tag: { backgroundColor: '#F1F5F9', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, marginRight: 8, marginBottom: 8 },
    tagText: { fontSize: 11, color: '#475569' },
    cardActions: { flexDirection: 'row', marginTop: 15, gap: 10 },
    mainBtn: { flex: 1, height: 52, borderRadius: 16, overflow: 'hidden' },
    btnGradient: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
    btnText: { color: 'white', fontSize: 15 },
    shareBtn: { width: 52, height: 52, backgroundColor: '#F1F5F9', borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
});