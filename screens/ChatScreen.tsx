import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CheckCheck, Clock, Navigation, Send } from 'lucide-react-native';
import {
  COLORS,
  FONTS,
  RADII,
  SHADOWS,
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';
import { useAuth } from '../store/authStore';
import { API_BASE_URL } from '../services/api';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { Sheet } from '../components/ui/Sheet';
import { Avatar } from '../components/ui/Avatar';
import { EmptyState } from '../components/ui/EmptyState';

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
    {
      label: 'Running late',
      value: "Sorry, I'm running about 15 minutes late due to traffic.",
    },
  ];

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(() => {
      fetchMessages(true);
    }, 3000);
    return () => clearInterval(interval);
  }, [recipientId]);

  const fetchMessages = async (silent = false) => {
    if (!silent) setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/messages/${recipientId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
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

    const tempId = Date.now().toString();
    const optimisticMessage = {
      id: tempId,
      text: text.trim(),
      senderId: user?.id,
      receiverId: recipientId,
      createdAt: new Date().toISOString(),
      status: 'sending',
    };

    setMessages((prev) => [...prev, optimisticMessage]);
    setMessage('');

    try {
      const response = await fetch(`${API_BASE_URL}/api/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          receiverId: recipientId,
          text: text.trim(),
          bookingId: bookingId || null,
        }),
      });

      const data = await response.json();
      if (response.ok && data.message) {
        setMessages((prev) =>
          prev.map((msg) => (msg.id === tempId ? data.message : msg))
        );
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages((prev) =>
        prev.map((msg) => (msg.id === tempId ? { ...msg, status: 'failed' } : msg))
      );
    }
  };

  const renderMessage = ({ item }: any) => {
    const isMe = item.senderId === user?.id;
    const timeString = new Date(item.createdAt).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    return (
      <View
        style={[
          styles.messageWrapper,
          isMe ? styles.myMessageWrapper : styles.otherMessageWrapper,
        ]}
      >
        <View style={[styles.messageBubble, isMe ? styles.myBubble : styles.otherBubble]}>
          <Text
            style={[styles.messageText, isMe ? styles.myMessageText : styles.otherMessageText]}
          >
            {item.text}
          </Text>
          <View style={styles.messageFooter}>
            <Text style={[styles.messageTime, isMe ? styles.myTime : styles.otherTime]}>
              {timeString}
            </Text>
            {isMe ? (
              <View style={styles.statusIcon}>
                {item.status === 'failed' ? (
                  <Text style={{ color: COLORS.accentSoft, fontSize: 11, fontWeight: '700' }}>
                    !
                  </Text>
                ) : item.status === 'sending' ? (
                  <ActivityIndicator
                    size="small"
                    color={COLORS.white}
                    style={{ width: 12, height: 12 }}
                  />
                ) : (
                  <CheckCheck size={12} color={COLORS.white} />
                )}
              </View>
            ) : null}
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <ScreenHeader
        onBack={() => navigation.goBack()}
        leftSlot={
          <View style={styles.userRow}>
            <Avatar index={1} size={40} ring />
            <View style={{ flex: 1 }}>
              <Text style={styles.userName} numberOfLines={1}>
                {recipientName}
              </Text>
              <Text style={styles.userStatus}>Allo Rapido Chat</Text>
            </View>
          </View>
        }
        rightSlot={
          <TouchableOpacity style={styles.actionBtn} accessibilityLabel="Location info">
            <Navigation size={18} color={COLORS.white} />
          </TouchableOpacity>
        }
      />

      <Sheet noPadding style={styles.sheet}>
        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 24 : 0}
        >
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
          ) : messages.length > 0 ? (
            <FlatList
              ref={flatListRef}
              data={messages}
              renderItem={renderMessage}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.messageList}
              onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
              onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
            />
          ) : (
            <View style={styles.emptyWrap}>
              <EmptyState
                variant="messages"
                title="Start the conversation"
                subtitle={`Send a message to ${recipientName} to confirm arrival details.`}
              />
            </View>
          )}

          {user?.role === 'VENDOR' ? (
            <View style={styles.quickActionsContainer}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.quickActionsScroll}
              >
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
          ) : null}

          <View
            style={[
              styles.inputArea,
              { paddingBottom: Math.max(insets.bottom, 12) },
            ]}
          >
            <TextInput
              style={styles.input}
              placeholder="Type a message..."
              placeholderTextColor={COLORS.textMuted}
              value={message}
              onChangeText={setMessage}
              multiline
            />
            <TouchableOpacity
              style={[styles.sendBtn, !message.trim() && styles.sendBtnDisabled]}
              onPress={() => sendMessage(message)}
              disabled={!message.trim()}
              accessibilityLabel="Send message"
            >
              <Send size={19} color={COLORS.white} />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Sheet>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    maxWidth: 210,
  },
  userName: {
    ...TYPOGRAPHY.title,
    color: COLORS.white,
  },
  userStatus: {
    ...TYPOGRAPHY.caption,
    color: 'rgba(255,255,255,0.8)',
  },
  actionBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sheet: {
    flex: 1,
    overflow: 'hidden',
  },
  keyboardView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyWrap: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: SPACING.screenPadding,
  },
  messageList: {
    padding: SPACING.screenPadding,
    paddingBottom: 16,
  },
  messageWrapper: {
    marginBottom: 12,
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
    padding: 14,
    borderRadius: RADII.lg,
  },
  myBubble: {
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    backgroundColor: COLORS.backgroundSecondary,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    ...TYPOGRAPHY.body,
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
    gap: 4,
    marginTop: 4,
  },
  messageTime: {
    fontSize: 10.5,
  },
  myTime: {
    color: 'rgba(255,255,255,0.8)',
  },
  otherTime: {
    color: COLORS.textMuted,
  },
  statusIcon: {
    marginLeft: 2,
  },
  quickActionsContainer: {
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.white,
  },
  quickActionsScroll: {
    paddingHorizontal: SPACING.screenPadding,
    gap: 8,
  },
  quickActionBtn: {
    minHeight: 38,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.primarySoft,
  },
  quickActionText: {
    fontSize: 12.5,
    color: COLORS.primaryDeep,
    ...FONTS.bold,
  },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: SPACING.screenPadding,
    paddingTop: SPACING.sm,
    gap: 10,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  input: {
    flex: 1,
    minHeight: 46,
    maxHeight: 110,
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: RADII.input,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },
  sendBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.soft,
  },
  sendBtnDisabled: {
    backgroundColor: COLORS.textMuted,
  },
});

export default ChatScreen;
