import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import ListProducts from './components/listProducts';
import FormProducts from './components/formProducts';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <FormProducts />
      <ListProducts />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eaedf2',
  },
});
