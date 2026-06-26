import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";



export default function TesteTemperatura(){
  const [temperatura, setTemperatura] = useState<number>(0);

  const styles = StyleSheet.create({
    default:{
      padding: 16,
      backgroundColor: 'blue',
    }
  });

  return(
    <View style = {styles.default}>
      <Text style={{color: temperatura>50 ? 'red': 'green'}}>Temperatura atual: {temperatura}</Text>
      <Text>Digite o novo registro</Text>
      <TextInput
        placeholder="49"
        keyboardType="phone-pad"//lembrar disso
        onChangeText={(text) => setTemperatura(Number(text))}//recebe text passa para number e põe no set
        value={temperatura.toString()}//passa number para string
      />
    </View>
  );
}