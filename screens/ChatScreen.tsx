import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Send,
  Clock,
  CheckCheck,
  Navigation
} from 'lucide-react-native';
import { COLORS, SIZES, SHADOWS, FONTS, GRADIENTS, RADII } from '../constants/theme';
import { useAuth } from '../store/authStore';
import { API_BASE_URL } from '../services/api';
import { GradientBox } from '../components/ui/GradientBox';
import { Avatar } from '../components/ui/Avatar';
import { AppChevronLeftIcon } from '../components/AppIcons';

const ChatScreen = ({ route, navigation }: any) => {
  const { user, token } = useAuth();
  const insets = useSafeAreaInsets();
  const { recipientName, recipientId, bookingId } = route.params;
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const flatListRef = useRef<FlatList>(null);

  const quickActions = [
    { label: '5 mins away', value: "I'm about 5 minutes away from your location." },
    { label: '10 mins away', value: "I'm about 10 minutes away." },
    { label: 'I have arrived', value: "I have arrived at your location. I'm outside." },
    { label: 'Running late', value: "Sorry, I'm running about 15 minutes late due to traffic." },
  ];

  useEffect(() => {
    fetchMessages();

    // Start 3-second polling to fetch new messages automatically
    const interval = setInterval(() => {
      fetchMessages(true); // silent fetch in background
    }, 3000);

    return () => clearInterval(interval);
  }, [recipientId]);

  const fetchMessages = async (silent = false) => {
    if (!silent) setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/messages/${recipientId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (data.messages) {
        setMessages(data.messages);
      }
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      if (!silent) setIsLoading(false);
    }
  };

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    
    // Optimistic UI update
    const tempId = Date.now().toString();
    const optimisticMessage = {
      id: tempId,
      text: text.trim(),
      senderId: user?.id,
      receiverId: recipientId,
      createdAt: new Date().toISOString(),
      status: 'sending',
    };

    setMessages(prev => [...prev, optimisticMessage]);
    setMessage('');

    try {
      const response = await fetch(`${API_BASE_URL}/api/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          receiverId: recipientId,
          text: text.trim(),
          bookingId: bookingId || null,
        }),
      });

      const data = await response.json();
      if (response.ok && data.message) {
        // Replace optimistic message with actual saved message from database
        setMessages(prev => prev.map(msg => msg.id === tempId ? data.message : msg));
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      // Mark optimistic message as failed
      setMessages(prev => prev.map(msg => msg.id === tempId ? { ...msg, status: 'failed' } : msg));
    }
  };

  const renderMessage = ({ item }: any) => {
    const isMe = item.senderId === user?.id;
    const timeString = new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
      <View style={[styles.messageWrapper, isMe ? styles.myMessageWrapper : styles.otherMessageWrapper]}>
        <View style={[styles.messageBubble, isMe ? styles.myBubble : styles.otherBubble]}>
          <Text style={[styles.messageText, isMe ? styles.myMessageText : styles.otherMessageText]}>
            {item.text}
          </Text>
          <View style={styles.messageFooter}>
            <Text style={[styles.messageTime, isMe ? styles.myTime : styles.otherTime]}>
              {timeString}
            </Text>
            {isMe && (
              <View style={styles.statusIcon}>
                {item.status === 'failed' ? (
                  <Text style={{ color: COLORS.error, fontSize: 11, fontWeight: '700' }}>!</Text>
                ) : item.status === 'sending' ? (
                  <ActivityIndicator size="small" color={COLORS.white} style={{ width: 12, height: 12 }} />
                ) : (
                  <CheckCheck size={12} color={COLORS.white} />
                )}
              </View>
            )}
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryNavy} />

      <GradientBox
        colors={GRADIENTS.header}
        style={[styles.headerGradient, { paddingTop: Math.max(insets.top + 10, 22) }]}
      >
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <AppChevronLeftIcon size={22} color={COLORS.white} />
          </TouchableOpacity>
          <View style={styles.userInfo}>
            <Avatar index={1} size={40} ring />
            <View style={{ marginLeft: 10, flex: 1 }}>
              <Text style={styles.userName} numberOfLines={1}>{recipientName}</Text>
              <Text style={styles.userStatus}>Allo Rapido Chat</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.actionBtn}>
            <Navigation size={18} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </GradientBox>

      <KeyboardAvoidingView 
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={COLORS.primary} />
          </View>
        ) : (
          <FlatList
            ref={flatListRef}
            data={messages}
            renderItem={renderMessage}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.messageList}
            onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
            onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
          />
        )}

        {/* Quick Actions (For Vendors Only) */}
        {user?.role === 'VENDOR' && (
          <View style={styles.quickActionsContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.quickActionsScroll}>
              {quickActions.map((action, index) => (
                <TouchableOpacity 
                  key={index} 
                  style={styles.quickActionBtn}
                  onPress={() => sendMessage(action.value)}
                >
                  <Clock size={14} color={COLORS.primary} />
                  <Text style={styles.quickActionText}>{action.label}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Input Area */}
        <View style={styles.inputArea}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            value={message}
            onChangeText={setMessage}
            multiline
          />
          <TouchableOpacity 
            style={[styles.sendBtn, !message.trim() && styles.sendBtnDisabled]}
            onPress={() => sendMessage(message)}
            disabled={!message.trim()}
          >
            <Send size={20} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundSecondary,
  },
  headerGradient: {
    paddingHorizontal: SIZES.spacing20,
    paddingBottom: SIZES.spacing16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.16)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },
  userName: {
    fontSize: SIZES.base,
    ...FONTS.bold,
    color: COLORS.white,
  },
  userStatus: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.8)',
    ...FONTS.medium,
  },
  actionBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.16)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyboardView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageList: {
    padding: SIZES.spacing20,
    paddingBottom: 20,
  },
  messageWrapper: {
    marginBottom: 16,
    width: '100%',
  },
  myMessageWrapper: {
    alignItems: 'flex-end',
  },
  otherMessageWrapper: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 13,
    borderRadius: RADII.lg,
  },
  myBubble: {
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    backgroundColor: COLORS.white,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  messageText: {
    fontSize: SIZES.md,
    lineHeight: 20,
  },
  myMessageText: {
    color: COLORS.white,
  },
  otherMessageText: {
    color: COLORS.textPrimary,
  },
  messageFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
    gap: 4,
  },
  messageTime: {
    fontSize: 10,
  },
  myTime: {
    color: 'rgba(255,255,255,0.7)',
  },
  otherTime: {
    color: COLORS.textMuted,
  },
  statusIcon: {
    marginLeft: 2,
  },
  quickActionsContainer: {
    backgroundColor: COLORS.white,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  quickActionsScroll: {
    paddingHorizontal: SIZES.spacing20,
    gap: 10,
  },
  quickActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryUltraLight,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
    borderWidth: 1,
    borderColor: COLORS.primarySoft,
  },
  quickActionText: {
    fontSize: SIZES.xs,
    color: COLORS.primary,
    ...FONTS.bold,
  },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: SIZES.spacing16,
    paddingVertical: 12,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingBottom: Platform.OS === 'ios' ? 30 : 12,
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.backgroundGray,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 10,
    fontSize: SIZES.md,
    maxHeight: 100,
    color: COLORS.textPrimary,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  sendBtnDisabled: {
    backgroundColor: COLORS.textMuted,
  },
});

export default ChatScreen;
