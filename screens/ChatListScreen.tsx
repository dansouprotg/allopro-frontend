import React, { useEffect, useState } from 'react';
import {
  FlatList,
  RefreshControl,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../store/authStore';
import {
  COLORS,
  FONTS,
  RADII,
  SHADOWS,
  SPACING,
  TYPOGRAPHY,
  getTabBarBottomPadding,
} from '../constants/theme';
import { API_BASE_URL } from '../services/api';
import { RowListSkeleton } from '../components/SkeletonLoader';
import i18n from '../utils/i18n';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { Sheet } from '../components/ui/Sheet';
import { Avatar } from '../components/ui/Avatar';
import { EmptyState } from '../components/ui/EmptyState';
import { AppChevronRightIcon } from '../components/AppIcons';

const ChatListScreen = ({ navigation }: any) => {
  const { token, user } = useAuth();
  const insets = useSafeAreaInsets();
  const [conversations, setConversations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchConversations();
  }, []);

  const fetchConversations = async () => {
    setHasError(false);
    try {
      const response = await fetch(`${API_BASE_URL}/api/messages`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) throw new Error('Failed to load messages');
      const data = await response.json();
      if (data.conversations) {
        setConversations(data.conversations);
      }
    } catch (error) {
      console.error('Error fetching conversations:', error);
      setHasError(true);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchConversations();
  };

  const renderConversationItem = ({ item, index }: { item: any; index: number }) => {
    const lastMsg = item.lastMessage || {};
    const hasUnread =
      Boolean(lastMsg.senderId) && lastMsg.senderId !== user?.id && lastMsg.read === false;
    const formattedTime = lastMsg.createdAt
      ? new Date(lastMsg.createdAt).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        })
      : '';

    return (
      <TouchableOpacity
        style={styles.chatCard}
        onPress={() =>
          navigation.navigate('Chat', {
            recipientName: `${item.firstName} ${item.lastName}`,
            recipientId: item.id,
          })
        }
        activeOpacity={0.86}
      >
        <View style={styles.avatarWrap}>
          <Avatar index={index} size={52} />
          {hasUnread ? <View style={styles.unreadDot} /> : null}
        </View>
        <View style={styles.chatInfo}>
          <View style={styles.cardHeader}>
            <Text style={styles.name} numberOfLines={1}>
              {item.firstName} {item.lastName}
            </Text>
            {formattedTime ? <Text style={styles.time}>{formattedTime}</Text> : null}
          </View>
          <View style={styles.rolePill}>
            <Text style={styles.roleText}>{item.role === 'VENDOR' ? 'Artisan' : 'Client'}</Text>
          </View>
          <Text
            style={[styles.lastMessage, hasUnread && styles.unreadMsg]}
            numberOfLines={1}
          >
            {lastMsg.senderId === user?.id ? `You: ${lastMsg.text || ''}` : lastMsg.text || ''}
          </Text>
        </View>
        <AppChevronRightIcon size={18} color={COLORS.textMuted} />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <ScreenHeader
        title={i18n.t('tabs.messages')}
        subtitle="Direct chat with your Allo Rapido pro"
        badgeText={conversations.length > 0 ? `${conversations.length} active` : undefined}
      />

      <Sheet noPadding style={styles.sheet}>
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <RowListSkeleton count={5} />
          </View>
        ) : hasError && conversations.length === 0 ? (
          <View style={styles.emptyWrap}>
            <EmptyState
              variant="error"
              title={i18n.t('common.error')}
              subtitle={i18n.t('errors.networkError')}
              ctaLabel={i18n.t('common.retry')}
              onCtaPress={fetchConversations}
            />
          </View>
        ) : conversations.length > 0 ? (
          <FlatList
            data={conversations}
            renderItem={renderConversationItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={[
              styles.listContent,
              { paddingBottom: getTabBarBottomPadding(insets.bottom) },
            ]}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={[COLORS.primary]}
              />
            }
          />
        ) : (
          <View style={styles.emptyWrap}>
            <EmptyState
              variant="messages"
              title="No Messages Yet"
              subtitle={
                user?.role === 'VENDOR'
                  ? 'When a client contacts you or confirms a booking, your chat conversations will appear here.'
                  : 'When you contact an artisan or confirm a booking, your chat conversations will appear here.'
              }
              ctaLabel={user?.role === 'VENDOR' ? undefined : 'Find Artisans'}
              onCtaPress={
                user?.role === 'VENDOR' ? undefined : () => navigation.navigate('Services')
              }
            />
          </View>
        )}
      </Sheet>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  sheet: {
    flex: 1,
    paddingTop: SPACING.xl,
  },
  loadingContainer: {
    paddingHorizontal: SPACING.screenPadding,
  },
  listContent: {
    paddingHorizontal: SPACING.screenPadding,
    gap: 12,
  },
  chatCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADII.card,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    gap: 12,
    ...SHADOWS.soft,
  },
  avatarWrap: {
    position: 'relative',
  },
  unreadDot: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: COLORS.accent,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  chatInfo: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    ...TYPOGRAPHY.title,
    color: COLORS.textPrimary,
    flex: 1,
    marginRight: 8,
  },
  time: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  rolePill: {
    alignSelf: 'flex-start',
    marginTop: 3,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.primarySoft,
  },
  roleText: {
    fontSize: 10,
    color: COLORS.primaryDeep,
    ...FONTS.bold,
  },
  lastMessage: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  unreadMsg: {
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  emptyWrap: {
    paddingHorizontal: SPACING.screenPadding,
  },
});

export default ChatListScreen;
