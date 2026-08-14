import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-web';
import { styles} from "./Styles";
import {Header} from "./components/header/Header"
export default function App() {

  return (
    <SafeAreaProvider>
    <SafeAreaView style={style.safeContainer}>
    <View style={styles.container}>
      <Header />
      <Text>Meu App</Text>
      <StatusBar style="auto" />
    </View>
    </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#fff',
    },
    
  container: {
    flex: 1,
    backgroundColor: '#fff',
    },
    
    //alignItems: 'center',
    //justifyContent: 'center',

});
