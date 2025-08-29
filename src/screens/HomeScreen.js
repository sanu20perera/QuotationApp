// import React, { useState, useMemo } from 'react';
// import { 
//   View, 
//   Text, 
//   StyleSheet, 
//   TouchableOpacity, 
//   ScrollView, 
//   FlatList, 
//   Image, 
//   SafeAreaView,
//   Dimensions,
//   Animated,
//   Modal,
//   TouchableWithoutFeedback,
//   TextInput
// } from 'react-native';
// import { categories, products, subProducts } from '../../data/mockData';

// const { width, height } = Dimensions.get('window');

// const HomeScreen = ({ navigation }) => {
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [isDrawerOpen, setIsDrawerOpen] = useState(false);
//   const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
//   const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);
//   const [drawerAnimation] = useState(new Animated.Value(-width));
//   const [categorySearch, setCategorySearch] = useState('');
//   const [productSearch, setProductSearch] = useState('');
//   const [subProductSearch, setSubProductSearch] = useState('');

//   // Get available products for dropdown
//   const availableProducts = selectedCategory === "All" 
//     ? products 
//     : products.filter(product => product.category === selectedCategory);

//   // Get available sub-products based on selected product and search query
//   const availableSubProducts = useMemo(() => {
//     if (!selectedProduct) return [];
    
//     const subProductsList = subProducts[selectedProduct.name] || [];
    
//     if (!subProductSearch) return subProductsList;
    
//     return subProductsList.filter(item => 
//       item.name.toLowerCase().includes(subProductSearch.toLowerCase())
//     );
//   }, [selectedProduct, subProductSearch]);

//   // Filter categories for dropdown search
//   const filteredCategories = useMemo(() => {
//     if (!categorySearch) return categories;
    
//     return categories.filter(category => 
//       category.toLowerCase().includes(categorySearch.toLowerCase())
//     );
//   }, [categorySearch]);

//   // Filter products for dropdown search
//   const filteredAvailableProducts = useMemo(() => {
//     if (!productSearch) return availableProducts;
    
//     return availableProducts.filter(product => 
//       product.name.toLowerCase().includes(productSearch.toLowerCase())
//     );
//   }, [availableProducts, productSearch]);

//   const handleProductCardPress = (subProduct) => {
//     navigation.navigate('ProductDetails', { 
//       product: subProduct,
//       category: selectedCategory
//     });
//   };

//   const toggleDrawer = () => {
//     if (isDrawerOpen) {
//       Animated.timing(drawerAnimation, {
//         toValue: -width,
//         duration: 300,
//         useNativeDriver: true
//       }).start(() => setIsDrawerOpen(false));
//     } else {
//       setIsDrawerOpen(true);
//       Animated.timing(drawerAnimation, {
//         toValue: 0,
//         duration: 300,
//         useNativeDriver: true
//       }).start();
//     }
//   };

//   const handleCategorySelect = (category) => {
//     setSelectedCategory(category);
//     setSelectedProduct(null);
//     setSubProductSearch('');
//     setIsCategoryDropdownOpen(false);
//     toggleDrawer();
//   };

//   const renderDrawer = () => (
//     <Animated.View 
//       style={[
//         styles.drawerContainer,
//         {
//           transform: [{ translateX: drawerAnimation }]
//         }
//       ]}
//     >
//       <View style={styles.drawerHeader}>
//         <Text style={styles.drawerTitle}>My App</Text>
//         <TouchableOpacity onPress={toggleDrawer} style={styles.closeButton}>
//           <Text style={styles.closeButtonText}>✕</Text>
//         </TouchableOpacity>
//       </View>
      
//       <ScrollView style={styles.drawerContent}>
//         <TouchableOpacity 
//           style={styles.drawerItem}
//           onPress={() => handleCategorySelect("All")}
//         >
//         </TouchableOpacity>

//         <Text style={styles.drawerSectionTitle}>Categories</Text>
//         {categories.filter(cat => cat !== "All").map((category, index) => (
//           <TouchableOpacity 
//             key={index}
//             style={styles.drawerItem}
//             onPress={() => handleCategorySelect(category)}
//           >
//             <Text style={styles.drawerItemText}>{category}</Text>
//           </TouchableOpacity>
//         ))}

//         <View style={styles.drawerDivider} />

//         <TouchableOpacity style={styles.drawerItem}>
//           <Text style={styles.drawerItemText}>Favorites</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.drawerItem}>
//           <Text style={styles.drawerItemText}>Settings</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.drawerItem}>
//           <Text style={styles.drawerItemText}>Logout</Text>
//         </TouchableOpacity>
//       </ScrollView>
//     </Animated.View>
//   );

//   const renderDropdown = (items, selectedItem, setSelectedItem, isOpen, setIsOpen, placeholder, searchValue, setSearchValue) => (
//     <View style={styles.dropdownContainer}>
//       <TouchableOpacity 
//         style={styles.dropdownHeader}
//         onPress={() => setIsOpen(!isOpen)}
//       >
//         <Text style={selectedItem ? styles.dropdownHeaderText : styles.dropdownPlaceholder}>
//           {selectedItem ? (selectedItem.name || selectedItem) : placeholder}
//         </Text>
//         <Text style={styles.dropdownArrow}>
//           {isOpen ? "▲" : "▼"}
//         </Text>
//       </TouchableOpacity>

//       <Modal
//         visible={isOpen}
//         transparent={true}
//         animationType="fade"
//         onRequestClose={() => setIsOpen(false)}
//       >
//         <TouchableWithoutFeedback onPress={() => setIsOpen(false)}>
//           <View style={styles.modalOverlay}>
//             <View style={styles.dropdownList}>
//               {/* Search bar inside dropdown */}
//               <View style={styles.searchContainer}>
//                 <TextInput
//                   style={styles.searchInput}
//                   placeholder="Search..."
//                   value={searchValue}
//                   onChangeText={setSearchValue}
//                 />
//               </View>
              
//               <ScrollView>
//                 {items.map((item, index) => (
//                   <TouchableOpacity
//                     key={index}
//                     style={styles.dropdownItem}
//                     onPress={() => {
//                       setSelectedItem(item);
//                       setIsOpen(false);
//                       setSearchValue(''); // Clear search when item is selected
//                     }}
//                   >
//                     <Text style={styles.dropdownItemText}>
//                       {item.name || item}
//                     </Text>
//                   </TouchableOpacity>
//                 ))}
//               </ScrollView>
//             </View>
//           </View>
//         </TouchableWithoutFeedback>
//       </Modal>
//     </View>
//   );

//   const renderProductCard = ({ item }) => (
//     <TouchableOpacity 
//       style={styles.productCard}
//       onPress={() => handleProductCardPress(item)}
//     >
//       <Image 
//         source={typeof item.image === 'string' ? { uri: item.image } : item.image} 
//         style={styles.productImage} 
//       />
//       <View style={styles.productInfo}>
//         <Text style={styles.productName}>{item.name}</Text>
//         <Text style={styles.productPrice}>RS: {item.price}</Text>
//       </View>
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={toggleDrawer} style={styles.menuButton}>
//           <Text style={styles.menuButtonText}>☰</Text>
//         </TouchableOpacity>
//         <View style={styles.headerRight} />

//         <TouchableOpacity 
//           onPress={() => navigation.navigate('Quotation')}
//           style={styles.quotationButton}
//         >
//           <Text style={styles.quotationButtonText}>Quotations</Text>
//         </TouchableOpacity>

//       </View>

//       {/* Filter Section - Always Visible */}
//       <View style={styles.filterSection}>
        
//         {/* Category Dropdown */}
//         {renderDropdown(
//           filteredCategories,
//           selectedCategory,
//           (category) => {
//             setSelectedCategory(category);
//             setSelectedProduct(null);
//             setSubProductSearch('');
//           },
//           isCategoryDropdownOpen,
//           setIsCategoryDropdownOpen,
//           "Select Category",
//           categorySearch,
//           setCategorySearch
//         )}

//         {/* Product Dropdown (always visible but disabled if no category selected) */}
//         <View style={!selectedCategory || selectedCategory === "All" ? styles.disabledDropdown : null}>
//           {renderDropdown(
//             filteredAvailableProducts,
//             selectedProduct,
//             (product) => {
//               setSelectedProduct(product);
//               setSubProductSearch('');
//             },
//             isProductDropdownOpen,
//             setIsProductDropdownOpen,
//             selectedCategory && selectedCategory !== "All" ? "Select Product" : "Select a category first",
//             productSearch,
//             setProductSearch
//           )}
//         </View>

//         {/* Product Dropdown (disabled if no department or category selected) */}
//         {/* <View style={!selectedDepartment || !selectedCategory || selectedCategory === "All" ? styles.disabledDropdown : null}>
//           {renderDropdown(
//             filteredAvailableProducts,
//             selectedProduct,
//             (product) => {
//               setSelectedProduct(product);
//               setSubProductSearch('');
//             },
//             isProductDropdownOpen,
//             setIsProductDropdownOpen,
//             selectedDepartment && selectedCategory && selectedCategory !== "All" ? "Select Product" : selectedDepartment ? "Select a category first" : "Select a department first",
//             productSearch,
//             setProductSearch
//           )}
//         </View> */}
//       </View>

//       {/* Product List Section */}
//       {selectedProduct && (
//         <View style={styles.productListSection}>
//           {/* Search bar for sub-products */}
//           <View style={styles.searchBarContainer}>
//             <TextInput
//               style={styles.searchInput}
//               placeholder="Search products..."
//               value={subProductSearch}
//               onChangeText={setSubProductSearch}
//             />
//           </View>
          
//           {availableSubProducts.length > 0 ? (
//             <FlatList
//               data={availableSubProducts}
//               renderItem={renderProductCard}
//               keyExtractor={(item) => item.id.toString()}
//               numColumns={2}
//               contentContainerStyle={styles.productList}
//               showsVerticalScrollIndicator={false}
//             />
//           ) : (
//             <View style={styles.noProductsContainer}>
//               <Text style={styles.noProductsText}>
//                 {subProductSearch ? 'No products match your search' : 'No products available'}
//               </Text>
//             </View>
//           )}
//         </View>
//       )}

//       {/* Overlay when drawer is open */}
//       {isDrawerOpen && (
//         <TouchableOpacity 
//           style={styles.overlay}
//           onPress={toggleDrawer}
//           activeOpacity={1}
//         />
//       )}

//       {/* Navigation Drawer */}
//       {renderDrawer()}
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff'
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 20,
//     paddingVertical: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee'
//   },
//   menuButton: {
//     padding: 5
//   },
//   menuButtonText: {
//     fontSize: 28,
//     fontWeight: 'bold'
//   },
//   headerTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#333'
//   },
//   headerRight: {
//     width: 24
//   },
//   filterSection: {
//     padding: 20,
//     backgroundColor: '#f9f9f9',
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee'
//   },
//   filterTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 15,
//     color: '#333'
//   },
//   dropdownContainer: {
//     marginBottom: 15,
//     position: 'relative',
//     zIndex: 100
//   },
//   dropdownHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     backgroundColor: '#fff',
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 8,
//     padding: 15,
//     height: 50
//   },
//   dropdownHeaderText: {
//     fontSize: 17,
//     color: '#333',
//     flex: 1,
//   },
//   dropdownPlaceholder: {
//     fontSize: 16,
//     color: '#999'
//   },
//   dropdownArrow: {
//     fontSize: 16,
//     color: '#333'
//   },
//   disabledDropdown: {
//     opacity: 0.6
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     justifyContent: 'center',
//     alignItems: 'center'
//   },
//   dropdownList: {
//     backgroundColor: '#fff',
//     borderRadius: 8,
//     maxHeight: height * 0.6,
//     width: '80%',
//     elevation: 5,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.25,
//     shadowRadius: 3.84,
//   },
//   searchContainer: {
//     padding: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee'
//   },
//   searchInput: {
//     fontSize: 17,
//     color: '#333'
//   },
//   dropdownItem: {
//     padding: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee'
//   },
//   dropdownItemText: {
//     fontSize: 20,
//     color: '#333'
//   },
//   productListSection: {
//     flex: 1,
//     padding: 10
//   },
//   searchBarContainer: {
//     backgroundColor: '#fff',
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#ddd',
//     paddingHorizontal: 15,
//     paddingVertical: 10,
//     marginBottom: 15
//   },
//   productList: {
//     paddingBottom: 20
//   },
//   productCard: {
//     flex:'auto',
//     width: "40%",
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     margin: 24,
//     padding: 10,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 2
//   },
//   productImage: {
//     width: '100%',
//     height: 150,
//     borderRadius: 8,
//     marginBottom: 10,
//     resizeMode: 'cover'
//   },
//   productInfo: {
//     paddingHorizontal: 5
//   },
//   productName: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     marginBottom: 5,
//     color: '#333'
//   },
//   productPrice: {
//     fontSize: 16,
//     color: '#ff6600',
//     fontWeight: 'bold'
//   },
//   noProductsContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingVertical: 50
//   },
//   noProductsText: {
//     fontSize: 16,
//     color: '#999',
//     textAlign: 'center'
//   },
//   drawerContainer: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     width: width * 0.8,
//     height: '100%',
//     backgroundColor: '#fff',
//     zIndex: 1000,
//     elevation: 5,
//     shadowColor: '#000',
//     shadowOffset: { width: 2, height: 0 },
//     shadowOpacity: 0.25,
//     shadowRadius: 5,
//   },
//   drawerHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: '#ff6600',
//     paddingHorizontal: 20,
//     paddingVertical: 25,
//   },
//   drawerTitle: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     color: '#fff'
//   },
//   closeButton: {
//     padding: 5
//   },
//   closeButtonText: {
//     fontSize: 24,
//     color: '#fff',
//     fontWeight: 'bold'
//   },
//   drawerContent: {
//     flex: 1,
//     paddingVertical: 20
//   },
//   drawerItem: {
//     paddingHorizontal: 20,
//     paddingVertical: 15,
//   },
//   drawerItemText: {
//     fontSize: 16,
//     color: '#333'
//   },
//   drawerSectionTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginTop: 20,
//     marginBottom: 10,
//     paddingHorizontal: 20,
//     color: '#666'
//   },
//   drawerDivider: {
//     height: 1,
//     backgroundColor: '#eee',
//     marginVertical: 15,
//     marginHorizontal: 20
//   },
//   overlay: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     zIndex: 999
//   },
//   quotationButton: {
//     padding: 8,
//     backgroundColor: '#ff6600',
//     borderRadius: 5,
//   },
//   quotationButtonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: 'bold', 
//   },
// });

// export default HomeScreen;






import React, { useState, useMemo } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  FlatList, 
  Image, 
  SafeAreaView,
  Dimensions,
  Modal,
  TouchableWithoutFeedback,
  TextInput
} from 'react-native';
import { categories, products, subProducts } from '../../data/mockData';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);
  const [categorySearch, setCategorySearch] = useState('');
  const [productSearch, setProductSearch] = useState('');
  const [subProductSearch, setSubProductSearch] = useState('');

  // Get available products for dropdown
  const availableProducts = selectedCategory === "All" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  // Get available sub-products based on selected product and search query
  const availableSubProducts = useMemo(() => {
    if (!selectedProduct) return [];
    
    const subProductsList = subProducts[selectedProduct.name] || [];
    
    if (!subProductSearch) return subProductsList;
    
    return subProductsList.filter(item => 
      item.name.toLowerCase().includes(subProductSearch.toLowerCase())
    );
  }, [selectedProduct, subProductSearch]);

  // Filter categories for dropdown search
  const filteredCategories = useMemo(() => {
    if (!categorySearch) return categories;
    
    return categories.filter(category => 
      category.toLowerCase().includes(categorySearch.toLowerCase())
    );
  }, [categorySearch]);

  // Filter products for dropdown search
  const filteredAvailableProducts = useMemo(() => {
    if (!productSearch) return availableProducts;
    
    return availableProducts.filter(product => 
      product.name.toLowerCase().includes(productSearch.toLowerCase())
    );
  }, [availableProducts, productSearch]);

  const handleProductCardPress = (subProduct) => {
    navigation.navigate('ProductDetails', { 
      product: subProduct,
      category: selectedCategory
    });
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setSelectedProduct(null);
    setSubProductSearch('');
    setIsCategoryDropdownOpen(false);
  };

  const renderDropdown = (items, selectedItem, setSelectedItem, isOpen, setIsOpen, placeholder, searchValue, setSearchValue) => (
    <View style={styles.dropdownContainer}>
      <TouchableOpacity 
        style={styles.dropdownHeader}
        onPress={() => setIsOpen(!isOpen)}
      >
        <Text style={selectedItem ? styles.dropdownHeaderText : styles.dropdownPlaceholder}>
          {selectedItem ? (selectedItem.name || selectedItem) : placeholder}
        </Text>
        <Text style={styles.dropdownArrow}>
          {isOpen ? "▲" : "▼"}
        </Text>
      </TouchableOpacity>

      <Modal
        visible={isOpen}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <TouchableWithoutFeedback onPress={() => setIsOpen(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.dropdownList}>
              {/* Search bar inside dropdown */}
              <View style={styles.searchContainer}>
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search..."
                  value={searchValue}
                  onChangeText={setSearchValue}
                />
              </View>
              
              <ScrollView>
                {items.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setSelectedItem(item);
                      setIsOpen(false);
                      setSearchValue(''); // Clear search when item is selected
                    }}
                  >
                    <Text style={styles.dropdownItemText}>
                      {item.name || item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );

  const renderProductCard = ({ item }) => (
    <TouchableOpacity 
      style={styles.productCard}
      onPress={() => handleProductCardPress(item)}
    >
      <Image 
        source={typeof item.image === 'string' ? { uri: item.image } : item.image} 
        style={styles.productImage} 
      />
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>${item.price}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Filter Section - Always Visible */}
      <View style={styles.filterSection}>
        
        {/* Category Dropdown */}
        {renderDropdown(
          filteredCategories,
          selectedCategory,
          (category) => {
            setSelectedCategory(category);
            setSelectedProduct(null);
            setSubProductSearch('');
          },
          isCategoryDropdownOpen,
          setIsCategoryDropdownOpen,
          "Select Category",
          categorySearch,
          setCategorySearch
        )}

        {/* Product Dropdown (always visible but disabled if no category selected) */}
        <View style={!selectedCategory || selectedCategory === "All" ? styles.disabledDropdown : null}>
          {renderDropdown(
            filteredAvailableProducts,
            selectedProduct,
            (product) => {
              setSelectedProduct(product);
              setSubProductSearch('');
            },
            isProductDropdownOpen,
            setIsProductDropdownOpen,
            selectedCategory && selectedCategory !== "All" ? "Select Product" : "Select a category first",
            productSearch,
            setProductSearch
          )}
        </View>
      </View>

      

      {/* Product List Section */}
      {selectedProduct && (
        <View style={styles.productListSection}>
          {/* Search bar for sub-products */}
          <View style={styles.searchBarContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search products..."
              value={subProductSearch}
              onChangeText={setSubProductSearch}
            />
          </View>
          
          {availableSubProducts.length > 0 ? (
            <FlatList
              data={availableSubProducts}
              renderItem={renderProductCard}
              keyExtractor={(item) => item.id.toString()}
              numColumns={2}
              contentContainerStyle={styles.productList}
              showsVerticalScrollIndicator={false}
            />
          ) : (
            <View style={styles.noProductsContainer}>
              <Text style={styles.noProductsText}>
                {subProductSearch ? 'No products match your search' : 'No products available'}
              </Text>
            </View>
          )}
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  filterSection: {
    padding: 20,
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  filterTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333'
  },
  dropdownContainer: {
    marginBottom: 15,
    position: 'relative',
    zIndex: 100
  },
  dropdownHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    height: 50
  },
  dropdownHeaderText: {
    fontSize: 16,
    color: '#333'
  },
  dropdownPlaceholder: {
    fontSize: 16,
    color: '#999'
  },
  dropdownArrow: {
    fontSize: 16,
    color: '#333'
  },
  disabledDropdown: {
    opacity: 0.6
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  dropdownList: {
    backgroundColor: '#fff',
    borderRadius: 8,
    maxHeight: height * 0.6,
    width: '80%',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  searchContainer: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  searchInput: {
    fontSize: 16,
    color: '#333'
  },
  dropdownItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#333'
  },
  productListSection: {
    flex: 1,
    padding: 10
  },
  searchBarContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 15
  },
  productList: {
    paddingBottom: 20
  },
  productCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    margin: 8,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2
  },
  productImage: {
    width: 200,
    height: 150,
    borderRadius: 8,
    marginBottom: 10,
    resizeMode: 'cover'
  },
  productInfo: {
    paddingHorizontal: 5
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333'
  },
  productPrice: {
    fontSize: 16,
    color: '#ff6600',
    fontWeight: 'bold'
  },
  noProductsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50
  },
  noProductsText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center'
  }
});

export default HomeScreen;