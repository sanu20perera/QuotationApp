// import React, { useState } from 'react';
// import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';

// const ProductDetailsScreen = ({ route }) => {
//   const { product } = route.params;
//   const [selectedColor, setSelectedColor] = useState(product.colors[0]);
//   const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

//   const productImage = product.colorImages[selectedColor] || product.image;
//   return (
//     <ScrollView style={styles.container}>
//       {/* <Image source={{ uri: product.image }} style={styles.productImage} />*/}
//       <Image source={productImage} style={styles.productImage} />
//       <View style={styles.detailsContainer}>
//         <Text style={styles.productName}>{product.name}</Text>
//         <Text style={styles.productPrice}>{product.price}</Text>
        
//         <Text style={styles.sectionTitle}>Description</Text>
//         <Text style={styles.description}>{product.description}</Text>
        
//         <TouchableOpacity style={styles.addToCartButton}>
//           <Text style={styles.addToCartText}>Add to Quotation</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff'
//   },
//   productImage: {
//     width: '100%',
//     height: '130%',
//   },
//   detailsContainer: {
//     padding: 20,
//   },
//   productName: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 5,
//   },
//   productPrice: {
//     fontSize: 20,
//     color: '#ff6600',
//     fontWeight: 'bold',
//     marginBottom: 20,
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     marginTop: 15,
//     marginBottom: 10,
//   },
//   description: {
//     fontSize: 16,
//     color: '#666',
//     lineHeight: 22,
//     marginBottom: 10,
//   },
//   addToCartButton: {
//     backgroundColor: '#ff6600',
//     padding: 15,
//     borderRadius: 8,
//     alignItems: 'center',
//     marginTop: 10,
//   },
//   addToCartText: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
// });

// export default ProductDetailsScreen;

// ProductDetailsScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
  TextInput
} from 'react-native';

const ProductDetailsScreen = ({ route, navigation }) => {
  const { product } = route.params;
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(0);

  const productImage = product.colorImages[selectedColor] || product.image;

  const addToQuotation = () => {
    if (quantity === 0) {
      Alert.alert(
        "Quantity Required",
        "Please select at least 1 item to add to quotation",
        [{ text: "OK" }]
      );
      return;
    }

    Alert.alert(
      "Added to Quotation",
      `${quantity} ${product.name}(s) has been added to your quotation`,
      [
        {
          text: "Continue Shopping",
          onPress: () => navigation.goBack(),
        },
        {
          text: "View Quotation",
          onPress: () => navigation.navigate('Quotation', {
            quotationItems: [{
              ...product,
              quantity: quantity,
              selectedColor: selectedColor,
              selectedSize: selectedSize
            }]
          }),
        }
      ]
    );
  };

  const handleQuantityChange = (text) => {
    // Allow empty input
    if (text === '') {
      setQuantity(0);
      return;
    }
    
    // Parse the input as integer
    const num = parseInt(text);
    
    // Only update if it's a valid non-negative number
    if (!isNaN(num) && num >= 0) {
      setQuantity(num);
    }
  };

  const decrementQuantity = () => {
    setQuantity(prev => Math.max(0, prev - 1));
  };

  const incrementQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={productImage} style={styles.productImage} />
      <View style={styles.detailsContainer}>
        <Text style={styles.productName}>{product.name}</Text>
        <Text style={styles.productPrice}>{product.price}</Text>

        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>{product.description}</Text>
        
        {/* Quantity selection */}
        <Text style={styles.sectionTitle}>Quantity</Text>
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={[styles.quantityButton, quantity === 0 && styles.disabledButton]}
            onPress={decrementQuantity}
            disabled={quantity === 0}
          >
            <Text style={styles.quantityButtonText}>-</Text>
          </TouchableOpacity>
          
          <TextInput
            style={styles.quantityInput}
            value={quantity.toString()}
            onChangeText={handleQuantityChange}
            keyboardType="numeric"
            textAlign="center"
          />
          
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={incrementQuantity}
          >
            <Text style={styles.quantityButtonText}>+</Text>
          </TouchableOpacity>
        </View>
        
        <Text style={styles.quantityNote}>
          {quantity === 0 
            ? "Please select at least 1 item" 
            : `You've selected ${quantity} item(s)`}
        </Text>
        
        <TouchableOpacity 
          style={[styles.addToCartButton, quantity === 0 && styles.disabledButton]} 
          onPress={addToQuotation}
          disabled={quantity === 0}
        >
          <Text style={styles.addToCartText}>
            {quantity === 0 ? "Select Quantity" : "Add to Quotation"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  productImage: {
    width: '100%',
    height: 300,
    resizeMode: 'cover'
  },
  detailsContainer: {
    padding: 20,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333'
  },
  productPrice: {
    fontSize: 20,
    color: '#ff6600',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 15,
    marginBottom: 10,
    color: '#444'
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
    marginBottom: 10,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
    justifyContent: 'center'
  },
  quantityButton: {
    backgroundColor: '#f0f0f0',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd'
  },
  quantityButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ff6600'
  },
  quantityInput: {
    width: 70,
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    marginHorizontal: 15,
    color: '#333'
  },
  quantityNote: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 20,
    fontStyle: 'italic'
  },
  addToCartButton: {
    backgroundColor: '#ff6600',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  disabledButton: {
    backgroundColor: '#ccc',
    opacity: 0.7
  },
  addToCartText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ProductDetailsScreen;