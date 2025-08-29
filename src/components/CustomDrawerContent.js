// src/components/CustomDrawerContent.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { categories} from '../../data/mockData';

const CustomDrawerContent = (props) => {
  const navigation = useNavigation();

  const handleCategorySelect = (category) => {
    navigation.navigate('Main', { 
      screen: 'Home',
      params: { selectedCategory: category }
    });
    props.navigation.closeDrawer();
  };

  const navigateToScreen = (screenName) => {
    navigation.navigate(screenName);
    props.navigation.closeDrawer();
  };

  return (
    <View style={styles.container}>
      {/* Drawer Header */}
      <View style={styles.drawerHeader}>
        <Text style={styles.drawerTitle}>My App</Text>
      </View>

      <ScrollView style={styles.drawerContent}>
        {/* Home Link */}
        <TouchableOpacity 
          style={styles.drawerItem}
          onPress={() => navigateToScreen('Main')}
        >
          <Text style={styles.drawerItemText}>Home</Text>
        </TouchableOpacity>

        {/* Categories Section */}
        <Text style={styles.drawerSectionTitle}>Categories</Text>
        {categories.map((category, index) => (
          <TouchableOpacity 
            key={index}
            style={styles.drawerItem}
            onPress={() => handleCategorySelect(category)}
          >
            <Text style={styles.drawerItemText}>{category}</Text>
          </TouchableOpacity>
        ))}

        <View style={styles.drawerDivider} />

        {/* Quotation Link */}
        <TouchableOpacity 
          style={styles.drawerItem}
          onPress={() => navigateToScreen('Quotation')}
        >
          <Text style={styles.drawerItemText}>My Quotations</Text>
        </TouchableOpacity>

        <View style={styles.drawerDivider} />

        {/* Other Links */}
        <TouchableOpacity style={styles.drawerItem}>
          <Text style={styles.drawerItemText}>Favorites</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.drawerItem}>
          <Text style={styles.drawerItemText}>Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.drawerItem}>
          <Text style={styles.drawerItemText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  drawerHeader: {
    backgroundColor: '#ff6600',
    paddingHorizontal: 20,
    paddingVertical: 25,
    marginBottom: 10,
  },
  drawerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff'
  },
  drawerContent: {
    flex: 1,
    paddingVertical: 10
  },
  drawerItem: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  drawerItemText: {
    fontSize: 16,
    color: '#333'
  },
  drawerSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
    paddingHorizontal: 20,
    color: '#666'
  },
  drawerDivider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 10,
    marginHorizontal: 20
  }
});

export default CustomDrawerContent;