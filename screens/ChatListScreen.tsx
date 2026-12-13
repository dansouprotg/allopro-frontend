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
import { COLORS, FONTS, GRADIENTS, RADII, SHADOWS, SIZES } from '../constants/theme';
import { API_BASE_URL } from '../services/api';
import { RowListSkeleton } from '../components/SkeletonLoader';
import i18n from '../utils/i18n';
import { GradientBox } from '../components/ui/GradientBox';
import { Avatar } from '../components/ui/Avatar';
import { EmptyState } from '../components/ui/EmptyState';
import { AppChevronRightIcon } from '../components/AppIcons';

const ChatListScreen = ({ navigation }: any) => {
  const { token, user } = useAuth();
  const insets = useSafeAreaInsets();
  const [conversations, setConversations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchConversations();
  }, []);

  const fetchConversations = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/messages`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (data.conversations) {
        setConversations(data.conversations);
      }
    } catch (error) {
      console.error('Error fetching conversations:', error);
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
        activeOpacity={0.82}
      >
        <Avatar index={index} size={52} />
        <View style={styles.chatInfo}>
          <View style={styles.cardHeader}>
            <Text style={styles.name} numberOfLines={1}>
              {item.firstName} {item.lastName}
            </Text>
            {formattedTime ? <Text style={styles.time}>{formattedTime}</Text> : null}
          </View>
          <View style={styles.rolePill}>
            <Text style={styles.roleText}>
              {item.role === 'VENDOR' ? 'Artisan' : 'Client'}
            </Text>
          </View>
          <Text style={styles.lastMessage} numberOfLines={1}>
            {lastMsg.senderId === user?.id ? `You: ${lastMsg.text || ''}` : lastMsg.text || ''}
          </Text>
        </View>
        <AppChevronRightIcon size={18} color={COLORS.textMuted} />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryNavy} />

      <GradientBox
        colors={GRADIENTS.header}
        style={[styles.headerGradient, { paddingTop: Math.max(insets.top + 14, 26) }]}
      >
        <Text style={styles.headerTitle}>{i18n.t('tabs.messages')}</Text>
        <Text style={styles.headerSub}>Direct chat with your Allo Rapido pro</Text>
      </GradientBox>

      <View style={styles.sheet}>
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <RowListSkeleton count={5} />
          </View>
        ) : conversations.length > 0 ? (
          <FlatList
            data={conversations}
            renderItem={renderConversationItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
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
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerGradient: {
    paddingHorizontal: SIZES.spacing20,
    paddingBottom: 42,
  },
  headerTitle: {
    fontSize: 28,
    color: COLORS.white,
    ...FONTS.extraBold,
  },
  headerSub: {
    fontSize: SIZES.md,
    color: 'rgba(255,255,255,0.84)',
    marginTop: 4,
  },
  sheet: {
    flex: 1,
    marginTop: -24,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: RADII.sheet,
    borderTopRightRadius: RADII.sheet,
    paddingTop: SIZES.spacing16,
  },
  loadingContainer: {
    padding: SIZES.spacing20,
  },
  listContent: {
    paddingHorizontal: SIZES.spacing20,
    paddingTop: 4,
    paddingBottom: 114,
    gap: 12,
  },
  chatCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADII.xl,
    padding: SIZES.spacing12,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    gap: 12,
    ...SHADOWS.small,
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
    fontSize: SIZES.base,
    color: COLORS.textPrimary,
    ...FONTS.bold,
    flex: 1,
    marginRight: 8,
  },
  time: {
    fontSize: 11,
    color: COLORS.textMuted,
    ...FONTS.medium,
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
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  emptyWrap: {
    padding: SIZES.spacing20,
  },
});

export default ChatListScreen;
