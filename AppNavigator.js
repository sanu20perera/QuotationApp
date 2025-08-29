// import React from 'react';
// import { createStackNavigator } from '@react-navigation/stack';
// import HomeScreen from './src/screens/HomeScreen';
// import SubProductScreen from './src/screens/SubProductScreen';
// import ProductDetailsScreen from './src/screens/ProductDetailsScreen';
// import QuotationScreen from './src/screens/QuotationScreen';
// const Stack = createStackNavigator();

// const AppNavigator = () => {
//   return (
//     <Stack.Navigator initialRouteName="Home">
//       <Stack.Screen name="Home" component={HomeScreen} />
//       <Stack.Screen name="SubProduct" component={SubProductScreen} />
//       <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
//       <Stack.Screen name="QuotationScreen" component={QuotationScreen}/> 
//     </Stack.Navigator>
//   );
// };

// export default AppNavigator;


// AppNavigator.js (update)
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/HomeScreen';
import SubProductScreen from './src/screens/SubProductScreen';
import ProductDetailsScreen from './src/screens/ProductDetailsScreen';
import QuotationScreen from './src/screens/QuotationScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="SubProduct" component={SubProductScreen} />
      <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
      <Stack.Screen name="Quotation" component={QuotationScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;



// // AppNavigator.js
// import React from 'react';
// import { createStackNavigator } from '@react-navigation/stack';
// import { createDrawerNavigator } from '@react-navigation/drawer';
// import HomeScreen from './src/screens/HomeScreen';
// import SubProductScreen from './src/screens/SubProductScreen';
// import ProductDetailsScreen from './src/screens/ProductDetailsScreen';
// import QuotationScreen from './src/screens/QuotationScreen';
// import CustomDrawerContent from './src/components/CustomDrawerContent';

// const Stack = createStackNavigator();
// const Drawer = createDrawerNavigator();

// // Create a stack navigator for the main app content
// const MainStack = () => {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="Home" component={HomeScreen} />
//       <Stack.Screen name="SubProduct" component={SubProductScreen} />
//       <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
//       <Stack.Screen name="Quotation" component={QuotationScreen} />
//     </Stack.Navigator>
//   );
// };

// // Create the drawer navigator
// const AppNavigator = () => {
//   return (
//     <Drawer.Navigator
//       drawerContent={(props) => <CustomDrawerContent {...props} />}
//       screenOptions={{
//         drawerStyle: {
//           width: 280,
//         },
//         headerShown: false,
//       }}
//     >
//       <Drawer.Screen name="Main" component={MainStack} />
//       <Drawer.Screen name="Quotation" component={QuotationScreen} />
//     </Drawer.Navigator>
//   );
// };

// export default AppNavigator;
