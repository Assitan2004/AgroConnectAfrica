import { SpaceGrotesk_400Regular, SpaceGrotesk_700Bold, useFonts } from '@expo-google-fonts/space-grotesk';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur'; // Ajout pour l'effet de flou moderne
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    FlatList,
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
    useWindowDimensions,
    View,
} from 'react-native';

const MAX_WIDTH = 500;
const COLORS = {
    primary: '#10B981',
    background: '#FFFFFF',
    surface: '#F1F5F9', // Un gris un peu plus doux
    text: '#0F172A',
    textMuted: '#64748B', // Meilleure accessibilité
    border: '#E2E8F0',
    online: '#22C55E',
};

const MESSAGES_DATA = [
    { id: '1', name: 'Kofi Annan', role: 'Farmer', lastMessage: "Sounds good, I'll send the results tomorrow.", time: '11:30 AM', unreadCount: 2, online: true, avatar: 'https://i.pravatar.cc/150?u=kofi' },
    { id: '2', name: 'AgriSupply Co.', role: 'Supplier', lastMessage: 'Your order #8821 has been confirmed.', time: '10:42 AM', unreadCount: 0, online: false, avatar: 'https://i.pravatar.cc/150?u=agri' },
    { id: '3', name: 'Maize Traders', role: 'Association', lastMessage: 'You: Attached is the latest price list.', time: 'Hier', unreadCount: 0, online: false, avatar: 'https://i.pravatar.cc/150?u=maize' },
];

export default function UnifiedMessagesPage() {
    const router = useRouter();
    const [selectedChat, setSelectedChat] = useState<any>(null);
    const [search, setSearch] = useState('');
    const inputRef = useRef<TextInput>(null);
    const { width: SCREEN_WIDTH } = useWindowDimensions();
    const CONTAINER_WIDTH = Math.min(SCREEN_WIDTH, MAX_WIDTH);

    let [fontsLoaded] = useFonts({
        'Space-Reg': SpaceGrotesk_400Regular,
        'Space-Bold': SpaceGrotesk_700Bold,
    });

    useEffect(() => {
        if (selectedChat) {
            setTimeout(() => inputRef.current?.focus(), 300);
        }
    }, [selectedChat]);

    const font = (f: string) => fontsLoaded ? f : (Platform.OS === 'ios' ? 'System' : 'sans-serif');

    if (!fontsLoaded) return null;

    const renderChatItem = ({ item }: { item: typeof MESSAGES_DATA[0] }) => (
        <TouchableOpacity 
            style={styles.chatCard} 
            onPress={() => setSelectedChat(item)}
            activeOpacity={0.7}
        >
            <View style={styles.avatarContainer}>
                <Image source={{ uri: item.avatar }} style={styles.avatar} />
                {item.online && <View style={styles.onlineIndicator} />}
            </View>
            <View style={styles.chatInfo}>
                <View style={styles.chatHeaderRow}>
                    <View style={styles.nameContainer}>
                        <Text style={[styles.userName, { fontFamily: font('Space-Bold') }]} numberOfLines={1}>{item.name}</Text>
                        <Text style={[styles.userRole, { fontFamily: font('Space-Reg') }]}>{item.role}</Text>
                    </View>
                    <Text style={[styles.timeText, { fontFamily: font('Space-Reg') }]}>{item.time}</Text>
                </View>
                <View style={styles.messageRow}>
                    <Text 
                        style={[
                            styles.lastMessage, 
                            { fontFamily: font(item.unreadCount > 0 ? 'Space-Bold' : 'Space-Reg') },
                            item.unreadCount > 0 && styles.unreadText
                        ]} 
                        numberOfLines={1}
                    >
                        {item.lastMessage}
                    </Text>
                    {item.unreadCount > 0 && (
                        <View style={styles.badge}>
                            <Text style={[styles.badgeText, { fontFamily: font('Space-Bold') }]}>{item.unreadCount}</Text>
                        </View>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.outerContainer}>
            <StatusBar barStyle="dark-content" />
            <View style={[styles.innerContainer, { width: CONTAINER_WIDTH }]}>
                <SafeAreaView style={styles.flex}>
                    
                    {!selectedChat ? (
                        <View style={styles.flex}>
                            <View style={styles.mainHeader}>
                                <View>
                                    <Text style={[styles.mainTitle, { fontFamily: font('Space-Bold') }]}>Messages</Text>
                                    <Text style={[styles.subTitle, { fontFamily: font('Space-Reg') }]}>Vous avez {MESSAGES_DATA.length} discussions</Text>
                                </View>
                                <TouchableOpacity style={styles.headerIconBtn}>
                                    <Feather name="edit-3" size={20} color="white" />
                                </TouchableOpacity>
                            </View>

                            <View style={styles.searchWrapper}>
                                <View style={styles.searchBox}>
                                    <Feather name="search" size={18} color={COLORS.textMuted} />
                                    <TextInput 
                                        placeholder="Rechercher..." 
                                        style={[styles.searchInput, { fontFamily: font('Space-Reg') }]} 
                                        value={search} 
                                        onChangeText={setSearch} 
                                        placeholderTextColor={COLORS.textMuted}
                                    />
                                </View>
                            </View>

                            <FlatList
                                data={MESSAGES_DATA}
                                keyExtractor={(item) => item.id}
                                renderItem={renderChatItem}
                                contentContainerStyle={styles.listPadding}
                                showsVerticalScrollIndicator={false}
                                ItemSeparatorComponent={() => <View style={styles.separator} />}
                            />
                        </View>
                    ) : (
                        <View style={styles.flex}>
                            {/* Header de discussion style iOS */}
                            <BlurView intensity={80} tint="light" style={styles.chatHeaderPremium}>
                                <TouchableOpacity onPress={() => setSelectedChat(null)} style={styles.backBtn}>
                                    <Ionicons name="chevron-back" size={28} color={COLORS.text} />
                                </TouchableOpacity>
                                <View style={styles.headerProfile}>
                                    <Image source={{ uri: selectedChat.avatar }} style={styles.smallAvatar} />
                                    <View>
                                        <Text style={[styles.chatName, { fontFamily: font('Space-Bold') }]}>{selectedChat.name}</Text>
                                        <View style={styles.statusRow}>
                                            <View style={styles.statusDot} />
                                            <Text style={[styles.chatStatus, { fontFamily: font('Space-Reg') }]}>En ligne</Text>
                                        </View>
                                    </View>
                                </View>
                                <View style={styles.headerActions}>
                                    <TouchableOpacity style={styles.headerActionBtn}><Feather name="phone" size={20} color={COLORS.text} /></TouchableOpacity>
                                    <TouchableOpacity style={styles.headerActionBtn}><Feather name="video" size={20} color={COLORS.text} /></TouchableOpacity>
                                </View>
                            </BlurView>

                            <ScrollView style={styles.flex} contentContainerStyle={styles.chatScroll} showsVerticalScrollIndicator={false}>
                                <Text style={[styles.dateDivider, { fontFamily: font('Space-Reg') }]}>AUJOURD'HUI</Text>
                                
                                <View style={styles.receivedBubble}>
                                    <Text style={[styles.receivedText, { fontFamily: font('Space-Reg') }]}>{selectedChat.lastMessage}</Text>
                                    <Text style={styles.bubbleTime}>11:32 AM</Text>
                                </View>
                            </ScrollView>

                            <KeyboardAvoidingView 
                                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
                            >
                                <View style={styles.inputArea}>
                                    <TouchableOpacity style={styles.addMedia}><Feather name="plus" size={24} color={COLORS.primary} /></TouchableOpacity>
                                    <View style={styles.textInputWrapper}>
                                        <TextInput 
                                            ref={inputRef} 
                                            placeholder="Message..." 
                                            style={[styles.textInput, { fontFamily: font('Space-Reg') }]} 
                                            placeholderTextColor={COLORS.textMuted}
                                            multiline 
                                        />
                                    </View>
                                    <TouchableOpacity style={styles.sendBtn}>
                                        <Ionicons name="send" size={18} color="white" />
                                    </TouchableOpacity>
                                </View>
                            </KeyboardAvoidingView>
                        </View>
                    )}
                </SafeAreaView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    flex: { flex: 1 },
    outerContainer: { flex: 1, backgroundColor: '#F8FAFC', alignItems: 'center' },
    innerContainer: { flex: 1, backgroundColor: COLORS.background },
    
    // Header Principal
    mainHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 25, paddingTop: 20, marginBottom: 15 },
    mainTitle: { fontSize: 34, color: COLORS.text, letterSpacing: -1 },
    subTitle: { fontSize: 14, color: COLORS.textMuted, marginTop: -4 },
    headerIconBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', shadowColor: COLORS.primary, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
    
    // Search
    searchWrapper: { paddingHorizontal: 25, marginBottom: 20 },
    searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 18, paddingHorizontal: 15, height: 50 },
    searchInput: { flex: 1, marginLeft: 10, fontSize: 16, color: COLORS.text },
    
    // List
    listPadding: { paddingHorizontal: 20, paddingBottom: 40 },
    chatCard: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 10 },
    separator: { height: 1, backgroundColor: COLORS.border, marginLeft: 80, opacity: 0.5 },
    avatarContainer: { position: 'relative' },
    avatar: { width: 60, height: 60, borderRadius: 22, backgroundColor: COLORS.surface },
    onlineIndicator: { position: 'absolute', bottom: -2, right: -2, width: 16, height: 16, borderRadius: 8, backgroundColor: COLORS.online, borderWidth: 3, borderColor: 'white' },
    chatInfo: { flex: 1, marginLeft: 16 },
    chatHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
    nameContainer: { flex: 1 },
    userName: { fontSize: 17, color: COLORS.text },
    userRole: { fontSize: 12, color: COLORS.primary, textTransform: 'uppercase', letterSpacing: 0.5 },
    timeText: { fontSize: 12, color: COLORS.textMuted },
    messageRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    lastMessage: { fontSize: 14, color: COLORS.textMuted, flex: 1, marginRight: 10 },
    unreadText: { color: COLORS.text },
    badge: { backgroundColor: COLORS.primary, borderRadius: 10, minWidth: 20, height: 20, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 4 },
    badgeText: { color: 'white', fontSize: 11 },

    // Chat Interface
    chatHeaderPremium: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: COLORS.border },
    headerProfile: { flex: 1, flexDirection: 'row', alignItems: 'center' },
    backBtn: { marginRight: 4, padding: 4 },
    smallAvatar: { width: 40, height: 40, borderRadius: 14, marginRight: 12 },
    chatName: { fontSize: 16, color: COLORS.text },
    statusRow: { flexDirection: 'row', alignItems: 'center' },
    statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.online, marginRight: 4 },
    chatStatus: { fontSize: 11, color: COLORS.textMuted },
    headerActions: { flexDirection: 'row', gap: 8 },
    headerActionBtn: { width: 38, height: 38, borderRadius: 10, backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center' },

    chatScroll: { padding: 20 },
    dateDivider: { textAlign: 'center', color: COLORS.textMuted, fontSize: 10, fontWeight: 'bold', marginBottom: 20, letterSpacing: 1 },
    receivedBubble: { backgroundColor: COLORS.surface, padding: 14, borderRadius: 20, borderBottomLeftRadius: 4, maxWidth: '85%' },
    receivedText: { color: COLORS.text, fontSize: 15, lineHeight: 22 },
    bubbleTime: { fontSize: 10, color: COLORS.textMuted, textAlign: 'right', marginTop: 4 },

    inputArea: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingVertical: 12, borderTopWidth: 1, borderTopColor: COLORS.border, backgroundColor: 'white' },
    textInputWrapper: { flex: 1, backgroundColor: COLORS.surface, borderRadius: 22, paddingHorizontal: 16, marginHorizontal: 10 },
    textInput: { fontSize: 15, color: COLORS.text, maxHeight: 100, paddingVertical: 8 },
    addMedia: { padding: 4 },
    sendBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center' }
});