import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { subProducts } from '../../data/mockData';

const SubProductScreen = ({ route, navigation }) => {
  const { productName, category } = route.params;
  const products = subProducts[productName] || [];

  const handleProductPress = (product) => {
    navigation.navigate('ProductDetails', { 
      product: product,
      category: category
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{productName}</Text>
      
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ marginTop: 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.productCard}
            onPress={() => handleProductPress(item)}
          >
            {/* <Image source={{ uri: item.image }} style={styles.productImage} /> */}
            <Image source={item.image} style={styles.productImage} />
            <View style={{ marginLeft: 10, flex: 1 }}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productPrice}>{item.price}</Text>
              <View style={styles.colorContainer}>
                {item.colors.slice(0, 3).map((color, index) => (
                  <View 
                    key={index} 
                    style={[styles.colorChip, { backgroundColor: color.toLowerCase() }]}
                  />
                ))}
                {item.colors.length > 3 && (
                  <Text style={styles.moreColors}>+{item.colors.length - 3} more</Text>
                )}
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff'
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 50,
    marginBottom: 10,
  },
  productCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },
  productPrice: {
    fontSize: 16,
    color: '#ff6600',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  colorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  colorChip: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 5,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  moreColors: {
    fontSize: 12,
    color: '#666',
    marginLeft: 5,
  },
});

export default SubProductScreen;