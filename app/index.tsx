
import { Text, View, StyleSheet } from 'react-native';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        [Aldrin L. Cabaobao] {"\n"}
        [IT2B]
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', 
    alignItems: 'center',    
    justifyContent: 'center', 
  },
  text: {
    color: '#fff',           
    fontSize: 30,            
    fontWeight: 'bold',      
    textAlign: 'center',
  },
});