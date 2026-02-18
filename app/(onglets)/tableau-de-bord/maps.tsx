import { Manrope_400Regular, Manrope_600SemiBold, Manrope_700Bold, Manrope_800ExtraBold, useFonts } from '@expo-google-fonts/manrope';
import { Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import React, { useMemo } from 'react';
import {
    Dimensions,
    ImageBackground,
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
    primary: '#2beead',
    bgDark: '#10221c',
    glass: 'rgba(16, 34, 28, 0.6)',
    organicGlass: 'rgba(43, 238, 173, 0.1)',
};

export default function InteractiveMap() {
    const { width: SCREEN_WIDTH } = useWindowDimensions();
    const CONTAINER_WIDTH = useMemo(() => Math.min(SCREEN_WIDTH, MAX_WIDTH), [SCREEN_WIDTH]);

    let [fontsLoaded] = useFonts({
        'Manrope-Regular': Manrope_400Regular,
        'Manrope-SemiBold': Manrope_600SemiBold,
        'Manrope-Bold': Manrope_700Bold,
        'Manrope-ExtraBold': Manrope_800ExtraBold,
    });

    if (!fontsLoaded) return null;

    return (
        <View style={styles.outerContainer}>
            <StatusBar barStyle="light-content" />
            
            {/* Map Container */}
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                {/* Simulation Fond Carte Topographique */}
                <ImageBackground 
                    source={{ uri: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1000&auto=format&fit=crop' }}
                    style={styles.mapBackground}
                    imageStyle={{ opacity: 0.4, tintColor: '#000' }}
                >
                    {/* Overlay Gradient Sombre */}
                    <View style={styles.gradientOverlay} />

                    {/* Floating UI: Top Navigation */}
                    <SafeAreaView style={styles.topControls}>
                        <View style={styles.searchBar}>
                            <Ionicons name="search" size={20} color={COLORS.primary} />
                            <TextInput 
                                placeholder="Search farms or logistics" 
                                placeholderTextColor="rgba(255,255,255,0.4)"
                                style={styles.searchInput}
                            />
                            <MaterialIcons name="mic" size={20} color="rgba(255,255,255,0.6)" />
                        </View>

                        <View style={styles.layerSelector}>
                            <TouchableOpacity style={[styles.layerBtn, styles.layerBtnActive]}>
                                <Text style={styles.layerTextActive}>TERRAIN</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.layerBtn}>
                                <Text style={styles.layerText}>HEATMAP</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.layerBtn}>
                                <Text style={styles.layerText}>LOGISTICS</Text>
                            </TouchableOpacity>
                        </View>
                    </SafeAreaView>

                    {/* Map Markers Simulation */}
                    <View style={styles.mapContent}>
                        {/* Tractor Marker */}
                        <View style={[styles.markerContainer, { top: '25%', left: '20%' }]}>
                            <View style={styles.organicMarker}>
                                <MaterialCommunityIcons name="tractor" size={20} color={COLORS.primary} />
                            </View>
                            <View style={styles.markerStem} />
                            <View style={styles.markerLabel}>
                                <Text style={styles.markerLabelText}>JD-8R · <Text style={{color: COLORS.primary}}>ACTIVE</Text></Text>
                            </View>
                        </View>

                        {/* Pop-up Info Harvest */}
                        <View style={[styles.popUpContainer, { top: '35%', right: '10%' }]}>
                            <View style={styles.glassPopUp}>
                                <View style={styles.popHeader}>
                                    <Text style={styles.popBadge}>LIVE STATS</Text>
                                    <Ionicons name="close" size={14} color="rgba(255,255,255,0.4)" />
                                </View>
                                <Text style={styles.popTitle}>Cacao Harvest</Text>
                                <Text style={styles.popSub}>Naira Valley, Plot B</Text>
                                <View style={styles.progressBarBg}>
                                    <View style={[styles.progressBarFill, { width: '85%' }]} />
                                </View>
                                <View style={styles.popFooter}>
                                    <Text style={styles.popReady}>85% Ready</Text>
                                    <Text style={styles.popEst}>Est. 4 Days</Text>
                                </View>
                            </View>
                            <View style={styles.markerEco}>
                                <View style={styles.pingAnimation} />
                                <View style={styles.organicMarkerLarge}>
                                    <MaterialCommunityIcons name="leaf" size={24} color={COLORS.primary} />
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* Map Controls (Side) */}
                    <View style={styles.sideControls}>
                        <TouchableOpacity style={styles.controlBtn}><Ionicons name="add" size={24} color="#FFF" /></TouchableOpacity>
                        <TouchableOpacity style={styles.controlBtn}><Ionicons name="remove" size={24} color="#FFF" /></TouchableOpacity>
                        <TouchableOpacity style={[styles.controlBtn, {marginTop: 15}]}>
                            <MaterialIcons name="my-location" size={22} color={COLORS.primary} />
                        </TouchableOpacity>
                    </View>

                    {/* Nearby Opportunities Carousel */}
                    <View style={styles.bottomSection}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>Nearby Opportunities</Text>
                            <Text style={styles.viewAll}>VIEW ALL</Text>
                        </View>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.carouselContainer}>
                            <OpportunityCard 
                                type="LEASE" 
                                title="Sovereign Acres" 
                                dist="12.4 km away" 
                                price="$1,200" 
                                unit="/mo"
                                img="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=400&auto=format&fit=crop"
                            />
                            <OpportunityCard 
                                type="RENT" 
                                title="John Deere 8R" 
                                dist="Available Now" 
                                price="$45" 
                                unit="/hr"
                                img="https://images.unsplash.com/photo-1594913785162-e6786b42dea3?q=80&w=400&auto=format&fit=crop"
                            />
                        </ScrollView>
                    </View>

                    {/* iOS Style Floating Dock */}
                    <View style={styles.dockContainer}>
                        <View style={styles.dock}>
                            <TouchableOpacity><MaterialIcons name="dashboard" size={26} color="rgba(255,255,255,0.4)" /></TouchableOpacity>
                            <TouchableOpacity style={styles.dockActiveItem}>
                                <MaterialIcons name="explore" size={26} color={COLORS.primary} />
                                <View style={styles.activeDot} />
                            </TouchableOpacity>
                            
                            <TouchableOpacity style={styles.fabContainer}>
                                <View style={styles.fabRotate}>
                                    <Ionicons name="add" size={32} color={COLORS.bgDark} />
                                </View>
                            </TouchableOpacity>

                            <TouchableOpacity><MaterialIcons name="local-shipping" size={26} color="rgba(255,255,255,0.4)" /></TouchableOpacity>
                            <TouchableOpacity><MaterialIcons name="person" size={26} color="rgba(255,255,255,0.4)" /></TouchableOpacity>
                        </View>
                    </View>

                </ImageBackground>
            </View>
        </View>
    );
}

const OpportunityCard = ({ type, title, dist, price, unit, img }) => (
    <View style={styles.card}>
        <ImageBackground source={{ uri: img }} style={styles.cardImg} imageStyle={{ borderRadius: 12 }}>
            <View style={styles.cardTypeBadge}>
                <Text style={styles.cardTypeText}>{type}</Text>
            </View>
        </ImageBackground>
        <View>
            <Text style={styles.cardTitle}>{title}</Text>
            <View style={styles.cardLocation}>
                <Ionicons name="location-sharp" size={10} color="rgba(255,255,255,0.5)" />
                <Text style={styles.cardDist}>{dist}</Text>
            </View>
        </View>
        <View style={styles.cardFooter}>
            <Text style={styles.cardPrice}>{price} <Text style={styles.cardUnit}>{unit}</Text></Text>
            <TouchableOpacity style={styles.detailsBtn}><Text style={styles.detailsText}>Details</Text></TouchableOpacity>
        </View>
    </View>
);

const styles = StyleSheet.create({
    outerContainer: { flex: 1, backgroundColor: '#000', alignItems: 'center' },
    innerContainer: { flex: 1, backgroundColor: COLORS.bgDark, overflow: 'hidden' },
    mapBackground: { flex: 1, width: '100%' },
    gradientOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(16, 34, 28, 0.4)' },
    topControls: { paddingHorizontal: 20, paddingTop: 40, gap: 15 },
    searchBar: { height: 50, backgroundColor: COLORS.glass, borderRadius: 15, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
    searchInput: { flex: 1, color: '#FFF', fontSize: 14, fontFamily: 'Manrope-Medium', marginLeft: 10 },
    layerSelector: { backgroundColor: COLORS.glass, padding: 5, borderRadius: 15, flexDirection: 'row', gap: 5 },
    layerBtn: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 10 },
    layerBtnActive: { backgroundColor: COLORS.primary },
    layerText: { fontSize: 10, fontFamily: 'Manrope-Bold', color: 'rgba(255,255,255,0.7)' },
    layerTextActive: { fontSize: 10, fontFamily: 'Manrope-ExtraBold', color: COLORS.bgDark },
    mapContent: { flex: 1 },
    markerContainer: { position: 'absolute', alignItems: 'center' },
    organicMarker: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(43, 238, 173, 0.1)', borderWidth: 1.5, borderColor: 'rgba(43, 238, 173, 0.4)', justifyContent: 'center', alignItems: 'center' },
    markerStem: { width: 2, height: 15, backgroundColor: 'rgba(43, 238, 173, 0.4)' },
    markerLabel: { backgroundColor: COLORS.glass, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
    markerLabelText: { fontSize: 10, color: '#FFF', fontFamily: 'Manrope-Bold' },
    popUpContainer: { position: 'absolute', alignItems: 'center', width: 200 },
    glassPopUp: { backgroundColor: COLORS.glass, padding: 15, borderRadius: 20, width: '100%', marginBottom: 10, borderWidth: 1, borderColor: 'rgba(43, 238, 173, 0.2)' },
    popHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
    popBadge: { fontSize: 10, fontFamily: 'Manrope-ExtraBold', color: COLORS.primary, letterSpacing: 1 },
    popTitle: { fontSize: 18, fontFamily: 'Manrope-ExtraBold', color: '#FFF' },
    popSub: { fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 10 },
    progressBarBg: { height: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 3, overflow: 'hidden' },
    progressBarFill: { height: '100%', backgroundColor: COLORS.primary },
    popFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
    popReady: { fontSize: 12, color: COLORS.primary, fontFamily: 'Manrope-Bold' },
    popEst: { fontSize: 10, color: 'rgba(255,255,255,0.4)' },
    markerEco: { alignItems: 'center', justifyContent: 'center' },
    pingAnimation: { position: 'absolute', width: 60, height: 60, borderRadius: 30, backgroundColor: COLORS.primary, opacity: 0.2 },
    organicMarkerLarge: { width: 50, height: 50, borderRadius: 25, backgroundColor: 'rgba(43, 238, 173, 0.1)', borderWidth: 2, borderColor: COLORS.primary, justifyContent: 'center', alignItems: 'center' },
    sideControls: { position: 'absolute', right: 20, top: '40%', gap: 10 },
    controlBtn: { width: 45, height: 45, backgroundColor: COLORS.glass, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
    bottomSection: { marginBottom: 110 },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 25, alignItems: 'center', marginBottom: 15 },
    sectionTitle: { fontSize: 18, fontFamily: 'Manrope-ExtraBold', color: '#FFF' },
    viewAll: { fontSize: 12, color: COLORS.primary, fontFamily: 'Manrope-Bold' },
    carouselContainer: { paddingLeft: 25, paddingRight: 25, gap: 15 },
    card: { width: 260, backgroundColor: COLORS.glass, borderRadius: 24, padding: 12, gap: 10 },
    cardImg: { height: 110, padding: 10 },
    cardTypeBadge: { backgroundColor: 'rgba(16, 34, 28, 0.8)', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
    cardTypeText: { fontSize: 10, fontFamily: 'Manrope-ExtraBold', color: COLORS.primary },
    cardTitle: { fontSize: 15, fontFamily: 'Manrope-Bold', color: '#FFF' },
    cardLocation: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    cardDist: { fontSize: 11, color: 'rgba(255,255,255,0.5)' },
    cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    cardPrice: { fontSize: 16, fontFamily: 'Manrope-ExtraBold', color: COLORS.primary },
    cardUnit: { fontSize: 10, color: 'rgba(255,255,255,0.4)', fontFamily: 'Manrope-Regular' },
    detailsBtn: { backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 10 },
    detailsText: { fontSize: 12, color: '#FFF', fontFamily: 'Manrope-Bold' },
    dockContainer: { position: 'absolute', bottom: 25, width: '100%', alignItems: 'center' },
    dock: { width: '85%', height: 70, backgroundColor: COLORS.glass, borderRadius: 30, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingHorizontal: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
    dockActiveItem: { alignItems: 'center' },
    activeDot: { width: 4, height: 4, backgroundColor: COLORS.primary, borderRadius: 2, marginTop: 4 },
    fabContainer: { position: 'relative', top: -30, width: 60, height: 60, backgroundColor: COLORS.primary, borderRadius: 20, transform: [{ rotate: '45deg' }], justifyContent: 'center', alignItems: 'center', borderWidth: 4, borderColor: COLORS.bgDark },
    fabRotate: { transform: [{ rotate: '-45deg' }] }
});