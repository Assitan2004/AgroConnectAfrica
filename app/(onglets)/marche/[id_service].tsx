import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import {
    Dimensions,
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    useWindowDimensions
} from 'react-native';

const MAX_WIDTH = 500;
const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function ServiceDetailScreen() {
    const { id_service } = useLocalSearchParams();
    const router = useRouter();
    const { width: windowWidth } = useWindowDimensions();
    const CONTAINER_WIDTH = windowWidth > MAX_WIDTH ? MAX_WIDTH : windowWidth;

    return (
        <View style={styles.outerContainer}>
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
                    
                    {/* 1. SECTION IMAGE HERO */}
                    <View style={styles.imageWrapper}>
                        <Image 
                            source={{ uri: "https://images.unsplash.com/photo-1594498653385-d5172b532c00?w=800" }} 
                            style={styles.mainImage} 
                            resizeMode="cover"
                        />
                        <SafeAreaView style={styles.headerOverlay}>
                            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                                <Feather name="chevron-left" size={28} color="black" />
                            </TouchableOpacity>
                            <View style={styles.headerTitleContainer}>
                                <Text style={styles.headerTitleText}>Equipment Details</Text>
                            </View>
                            <View style={styles.headerActions}>
                                <TouchableOpacity style={styles.circleBtn}><Feather name="heart" size={20} color="black" /></TouchableOpacity>
                                <TouchableOpacity style={[styles.circleBtn, {marginLeft: 10}]}><Feather name="share-2" size={20} color="black" /></TouchableOpacity>
                            </View>
                        </SafeAreaView>
                        
                        <View style={styles.statusBadge}>
                            <Text style={styles.statusText}>AVAILABLE</Text>
                        </View>

                        {/* Indicateur de pagination (petits points) */}
                        <View style={styles.paginationDots}>
                            <View style={[styles.dot, styles.activeDot]} />
                            <View style={styles.dot} />
                            <View style={styles.dot} />
                            <View style={styles.dot} />
                        </View>
                    </View>

                    {/* 2. INFOS PRINCIPALES */}
                    <View style={styles.contentCard}>
                        <Text style={styles.title}>John Deere 5075E Tractor</Text>
                        <View style={styles.locationRow}>
                            <Ionicons name="location" size={16} color="#10B981" />
                            <Text style={styles.locationText}>Nakuru County, Kenya</Text>
                            <View style={styles.ratingBox}>
                                <Ionicons name="star" size={14} color="#F59E0B" />
                                <Text style={styles.ratingText}>4.9 (124 reviews)</Text>
                            </View>
                        </View>

                        {/* 3. GRILLE DE SPÉCIFICATIONS (DESIGN BLANC) */}
                        <View style={styles.specGrid}>
                            <View style={styles.specBox}>
                                <MaterialCommunityIcons name="lightning-bolt" size={24} color="#10B981" />
                                <Text style={styles.specLabel}>POWER</Text>
                                <Text style={styles.specValue}>75 HP</Text>
                            </View>
                            <View style={styles.specBox}>
                                <MaterialCommunityIcons name="fuel" size={24} color="#10B981" />
                                <Text style={styles.specLabel}>FUEL</Text>
                                <Text style={styles.specValue}>Diesel</Text>
                            </View>
                            <View style={styles.specBox}>
                                <MaterialCommunityIcons name="calendar-outline" size={24} color="#10B981" />
                                <Text style={styles.specLabel}>YEAR</Text>
                                <Text style={styles.specValue}>2023</Text>
                            </View>
                        </View>

                        <Text style={styles.sectionTitle}>Description</Text>
                        <Text style={styles.description}>
                            Experience high-performance farming with the 2023 John Deere 5075E. Perfect for tilling, hauling, and heavy-duty field work. Well-maintained and includes a professional operator if requested. Equipped with modern GPS tracking and climate-controlled cab for comfort.
                        </Text>

                        {/* 4. SECTION RÉSERVATION (PRIX + BOUTON) */}
                        <View style={styles.reservationBox}>
                           <View>
                               <Text style={styles.totalLabel}>TOTAL FOR 3 DAYS</Text>
                               <Text style={styles.totalPrice}>$450.00</Text>
                           </View>
                           <TouchableOpacity style={styles.reserveBtn}>
                                <LinearGradient colors={['#10B981', '#10B981']} style={styles.reserveGradient}>
                                    <Text style={styles.reserveText}>Reserve Now</Text>
                                </LinearGradient>
                           </TouchableOpacity>
                        </View>

                        {/* 5. SELECT DATES (CALENDRIER) */}
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>Select Dates</Text>
                            <Text style={styles.priceDay}>$150/day</Text>
                        </View>
                        <View style={styles.calendarContainer}>
                            <Image 
                                source={{ uri: 'https://i.ibb.co/L5Zf3M4/calendar-mock.png' }} // Remplacez par un vrai composant calendrier plus tard
                                style={styles.calendarMock}
                                resizeMode="contain"
                            />
                        </View>

                        {/* 6. LOCATION (CARTE) */}
                        <Text style={styles.sectionTitle}>Location</Text>
                        <View style={styles.mapContainer}>
                            <Image 
                                source={{ uri: 'https://i.ibb.co/p3P8YfB/map-mock.png' }} // Image de la carte
                                style={styles.mapImage}
                            />
                            <View style={styles.mapPin}>
                                <View style={styles.pinCircle} />
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    outerContainer: { flex: 1, backgroundColor: '#F1F5F9', alignItems: 'center' },
    innerContainer: { flex: 1, backgroundColor: '#F8FAFC' },
    imageWrapper: { width: '100%', height: 380 },
    mainImage: { width: '100%', height: '100%' },
    headerOverlay: { position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 40 },
    backBtn: { width: 45, height: 45, borderRadius: 23, backgroundColor: 'white', justifyContent: 'center', alignItems: 'center' },
    headerTitleContainer: { flex: 1, alignItems: 'center' },
    headerTitleText: { fontSize: 18, fontWeight: '700', color: '#1E293B' },
    headerActions: { flexDirection: 'row' },
    circleBtn: { width: 45, height: 45, borderRadius: 23, backgroundColor: 'white', justifyContent: 'center', alignItems: 'center' },
    statusBadge: { position: 'absolute', top: 60, right: 20, backgroundColor: '#10B981', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
    statusText: { color: '#065F46', fontWeight: '900', fontSize: 10 },
    paginationDots: { position: 'absolute', bottom: 50, alignSelf: 'center', flexDirection: 'row', gap: 6 },
    dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.5)' },
    activeDot: { backgroundColor: '#10B981', width: 12 },
    
    contentCard: { flex: 1, backgroundColor: '#F8FAFC', marginTop: -30, borderTopLeftRadius: 35, borderTopRightRadius: 35, padding: 25 },
    title: { fontSize: 26, fontWeight: '900', color: '#1E293B' },
    locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
    locationText: { color: '#10B981', marginLeft: 5, fontSize: 15, fontWeight: '600' },
    ratingBox: { flexDirection: 'row', alignItems: 'center', marginLeft: 15 },
    ratingText: { marginLeft: 4, fontWeight: '700', color: '#64748B' },
    
    specGrid: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 25 },
    specBox: { width: '30%', backgroundColor: 'white', padding: 15, borderRadius: 20, alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
    specLabel: { fontSize: 9, color: '#94A3B8', fontWeight: '800', marginTop: 8 },
    specValue: { fontSize: 15, fontWeight: '900', color: '#1E293B', marginTop: 2 },
    
    sectionTitle: { fontSize: 20, fontWeight: '800', color: '#1E293B', marginTop: 10, marginBottom: 10 },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 },
    priceDay: { color: '#10B981', fontWeight: 'bold' },
    description: { fontSize: 15, color: '#64748B', lineHeight: 22, fontWeight: '500' },
    
    reservationBox: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'transparent', marginVertical: 20 },
    totalLabel: { fontSize: 11, fontWeight: '800', color: '#94A3B8' },
    totalPrice: { fontSize: 28, fontWeight: '900', color: '#1E293B' },
    reserveBtn: { width: '60%', height: 60, borderRadius: 20, overflow: 'hidden', elevation: 5 },
    reserveGradient: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    reserveText: { color: 'white', fontWeight: '800', fontSize: 18 },

    calendarContainer: { width: '100%', backgroundColor: 'white', borderRadius: 25, padding: 15, marginTop: 10, elevation: 2 },
    calendarMock: { width: '100%', height: 250 },

    mapContainer: { width: '100%', height: 200, borderRadius: 25, overflow: 'hidden', marginTop: 10, backgroundColor: '#E2E8F0' },
    mapImage: { width: '100%', height: '100%' },
    mapPin: { position: 'absolute', top: '50%', left: '50%', marginLeft: -15, marginTop: -15 },
    pinCircle: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#10B981', borderWidth: 5, borderColor: 'rgba(16, 185, 129, 0.3)' }
});