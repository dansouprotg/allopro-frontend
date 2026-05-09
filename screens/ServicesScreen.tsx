import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import i18n from '../utils/i18n';

const ServicesScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const services = [
    { id: '1', name: 'Plumbing', icon: '🔧', color: '#FF3B30' },
    { id: '2', name: 'Electrical', icon: '⚡', color: '#FF9500' },
    { id: '3', name: 'Carpentry', icon: '🔨', color: '#FFCC00' },
    { id: '4', name: 'Painting', icon: '🎨', color: '#34C759' },
    { id: '5', name: 'Cleaning', icon: '🧹', color: '#007AFF' },
    { id: '6', name: 'Gardening', icon: '🌱', color: '#5856D6' },
    { id: '7', name: 'Moving', icon: '📦', color: '#AF52DE' },
    { id: '8', name: 'Repair', icon: '🔧', color: '#FF2D55' },
  ];

  const featuredServices = [
    {
      id: '1',
      title: 'Premier Plumbing and Services',
      vendor: 'By Random Roy',
      rating: 4.8,
      reviews: '4.8K',
      price: 75,
      image: 'https://via.placeholder.com/300x200/1a1a1a/FF3B30?text=Plumbing',
      services: [
        'Installation',
        'Maintenance',
        'Repairs',
        'Emergency Services',
        'Upgrades and Renovations',
        'Gas Line Work',
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />
      
      {/* Header with background image */}
      <View style={styles.header}>
        <Image 
          source={{ uri: 'https://via.placeholder.com/400x200/1a1a1a/FF3B30?text=Plumber+Working' }}
          style={styles.headerImage}
        />
        <View style={styles.headerOverlay}>
          <Text style={styles.headerTitle}>Ask for Recommendation</Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Section */}
        <View style={styles.searchSection}>
          <Text style={styles.searchTitle}>
            What {i18n.t('services')} are you looking for?
          </Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search services..."
            placeholderTextColor="#666"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Service Categories Grid */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <View style={styles.categoriesGrid}>
            {services.map((service) => (
              <TouchableOpacity key={service.id} style={styles.categoryCard}>
                <View style={[styles.categoryIcon, { backgroundColor: service.color }]}>
                  <Text style={styles.categoryIconText}>{service.icon}</Text>
                </View>
                <Text style={styles.categoryName}>{service.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Featured Services */}
        <View style={styles.featuredSection}>
          <Text style={styles.sectionTitle}>Featured Services</Text>
          {featuredServices.map((service) => (
            <View key={service.id} style={styles.featuredCard}>
              <Image source={{ uri: service.image }} style={styles.featuredImage} />
              <View style={styles.featuredContent}>
                <Text style={styles.featuredTitle}>{service.title}</Text>
                <Text style={styles.featuredVendor}>{service.vendor}</Text>
                <View style={styles.ratingRow}>
                  <Text style={styles.rating}>⭐ {service.rating}</Text>
                  <Text style={styles.reviews}>({service.reviews})</Text>
                </View>
                
                <View style={styles.packageSection}>
                  <Text style={styles.packageTitle}>Our Package</Text>
                  <Text style={styles.price}>${service.price}</Text>
                  {service.services.map((item, index) => (
                    <Text key={index} style={styles.serviceItem}>• {item}</Text>
                  ))}
                </View>

                <View style={styles.tabs}>
                  <TouchableOpacity style={styles.tab}>
                    <Text style={styles.activeTab}>Overview</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.tab}>
                    <Text style={styles.inactiveTab}>Details</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.tab}>
                    <Text style={styles.inactiveTab}>Review</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.actionButtons}>
                  <TouchableOpacity style={styles.messageButton}>
                    <Text style={styles.messageButtonText}>Message</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.bookButton}>
                    <Text style={styles.bookButtonText}>Book now</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  header: {
    height: 200,
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  headerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(18, 18, 18, 0.8)',
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  searchSection: {
    marginTop: 24,
    marginBottom: 32,
  },
  searchTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    marginBottom: 16,
    fontWeight: '500',
  },
  searchInput: {
    backgroundColor: '#1E1E1E',
    color: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  categoriesSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '48%',
    backgroundColor: '#1E1E1E',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryIconText: {
    fontSize: 20,
  },
  categoryName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  featuredSection: {
    marginBottom: 32,
  },
  featuredCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  featuredImage: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  featuredContent: {
    padding: 20,
  },
  featuredTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  featuredVendor: {
    color: '#9E9E9E',
    fontSize: 14,
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  rating: {
    color: '#FF9500',
    fontSize: 14,
    fontWeight: '500',
  },
  reviews: {
    color: '#9E9E9E',
    fontSize: 12,
    marginLeft: 4,
  },
  packageSection: {
    backgroundColor: '#2A2A2A',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  packageTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  price: {
    color: '#FF3B30',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  serviceItem: {
    color: '#CCCCCC',
    fontSize: 12,
    marginBottom: 4,
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  tab: {
    marginRight: 24,
  },
  activeTab: {
    color: '#FF3B30',
    fontSize: 16,
    fontWeight: '600',
  },
  inactiveTab: {
    color: '#9E9E9E',
    fontSize: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  messageButton: {
    flex: 1,
    backgroundColor: '#2A2A2A',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FF3B30',
  },
  messageButtonText: {
    color: '#FF3B30',
    fontSize: 16,
    fontWeight: '600',
  },
  bookButton: {
    flex: 1,
    backgroundColor: '#FF3B30',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ServicesScreen;
