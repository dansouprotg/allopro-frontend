import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MessageSquareOff, User, MessageCircle } from 'lucide-react-native';
import { useAuth } from '../store/authStore';
import { COLORS, SIZES, SHADOWS, FONTS } from '../constants/theme';
import { API_BASE_URL } from '../services/api';
import { RowListSkeleton } from '../components/SkeletonLoader';
import i18n from '../utils/i18n';

const ChatListScreen = ({ navigation }: any) => {
  const { token, user } = useAuth();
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
          'Authorization': `Bearer ${token}`,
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

  const renderConversationItem = ({ item }: { item: any }) => {
    const lastMsg = item.lastMessage || {};
    const formattedTime = new Date(lastMsg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
      <TouchableOpacity
        style={styles.chatCard}
        onPress={() =>
          navigation.navigate('Chat', {
            recipientName: `${item.firstName} ${item.lastName}`,
            recipientId: item.id,
          })
        }
        activeOpacity={0.8}
      >
        <View style={styles.avatar}>
          <User size={24} color={COLORS.primary} />
        </View>
        <View style={styles.chatInfo}>
          <View style={styles.cardHeader}>
            <Text style={styles.name}>
              {item.firstName} {item.lastName}
            </Text>
            <Text style={styles.time}>{formattedTime}</Text>
          </View>
          <Text style={styles.roleBadge}>{item.role === 'VENDOR' ? 'Artisan' : 'Client'}</Text>
          <Text style={styles.lastMessage} numberOfLines={1}>
            {lastMsg.senderId === user?.id ? `You: ${lastMsg.text}` : lastMsg.text}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{i18n.t('tabs.messages')}</Text>
      </View>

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
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconContainer}>
            <MessageSquareOff size={64} color={COLORS.primaryLight} />
          </View>
          <Text style={styles.emptyTitle}>No Messages Yet</Text>
          <Text style={styles.emptySubtitle}>
            {user?.role === 'VENDOR' 
              ? 'When a client contacts you or confirms a booking, your chat conversations will appear here.'
              : 'When you contact an artisan or confirm a booking, your chat conversations will appear here.'}
          </Text>
          {user?.role !== 'VENDOR' && (
            <TouchableOpacity
              style={styles.exploreBtn}
              onPress={() => navigation.navigate('Home')}
            >
              <MessageCircle size={18} color={COLORS.white} />
              <Text style={styles.exploreText}>Find Artisans</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundSecondary,
  },
  header: {
    paddingHorizontal: SIZES.spacing20,
    paddingTop: SIZES.spacing16,
    paddingBottom: SIZES.spacing8,
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: SIZES.xxl,
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  loadingContainer: {
    padding: SIZES.spacing20,
  },
  listContent: {
    padding: SIZES.spacing20,
  },
  chatCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.spacing16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primaryUltraLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.spacing12,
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
    fontSize: SIZES.md,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  time: {
    fontSize: 10,
    color: COLORS.textMuted,
    ...FONTS.medium,
  },
  roleBadge: {
    fontSize: 10,
    color: COLORS.primary,
    ...FONTS.semiBold,
    marginTop: 2,
    textTransform: 'uppercase',
  },
  lastMessage: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SIZES.spacing40,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: SIZES.radiusFull,
    backgroundColor: COLORS.primaryUltraLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.spacing24,
  },
  emptyTitle: {
    fontSize: SIZES.xl,
    color: COLORS.textPrimary,
    ...FONTS.bold,
    marginBottom: SIZES.spacing8,
  },
  emptySubtitle: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SIZES.spacing24,
  },
  exploreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: SIZES.spacing12,
    paddingHorizontal: SIZES.spacing24,
    borderRadius: SIZES.radiusFull,
    gap: 8,
    ...SHADOWS.medium,
  },
  exploreText: {
    color: COLORS.white,
    fontSize: SIZES.md,
    ...FONTS.semiBold,
  },
});

export default ChatListScreen;
