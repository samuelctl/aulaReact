import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  Switch,
  StyleSheet,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import Slider from "@react-native-community/slider";

export default function App() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [sexo, setSexo] = useState("Masculino");
  const [limite, setLimite] = useState(0);
  const [estudante, setEstudante] = useState(false);
  const [dados, setDados] = useState(null);
  function abrirConta() {
    if (nome === "" || idade === "") {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }
    const dadosConta = {
      nome,
      idade,
      sexo,
      limite: limite.toFixed(2),
      estudante: estudante ? "Sim" : "Não",
    };
    setDados(dadosConta);
    Alert.alert(
      "Conta Criada!",
      `Nome ${nome}
      Idade ${idade}
      Sexo ${sexo}
      Limite: R$ ${limite}
      Estudante: ${estudante ? "SIm" : "Não"}`,
    );
  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Banco React Native</Text>

      <Text>Nome:</Text>
      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
        placeholder="Digite seu nome"
      />
      <Text>Idade:</Text>
      <TextInput
        style={styles.input}
        value={idade}
        onChangeText={setIdade}
        placeholder="Digite sua idade"
      />
      <Text>Sexo</Text>
      <Picker
        selectedValue={sexo}
        onValueChange={(itemValue) => setSexo(itemValue)}
      >
        <Picker.Item label="Masculino" value="Masculino" />
        <Picker.Item label="Feminino" value="Feminino" />
      </Picker>

      <Text>Limite:{limite.toFixed(2)} R$</Text>
      <Slider
        minimumValue={0}
        maximumValue={20000}
        value={limite}
        onValueChange={(value) => setLimite(value)}
      />
      <View style={styles.switchContainer}>
        <Text>Estudante:</Text>
        <Switch
          value={estudante}
          onValueChange={(value) => setEstudante(value)}
        />
      </View>
      <Button title="Abrir conta" onPress={abrirConta} />
      {dados && (
        <View style={styles.resultado}>
          <Text style={styles.resultadoTitulo}>Dados da Conta:</Text>
          <Text>Nome: {dados.nome}</Text>
          <Text>Idade: {dados.idade}</Text>
          <Text>Sexo: {dados.sexo}</Text>
          <Text>Limite: R$ {dados.limite}</Text>
          <Text>Estudante: {dados.estudante}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: 'blue',
  },
  input: {
    borderWidth: 1,
    marginBottom: 10,
    padding: 8,
    borderRadius: 5,
    color: 'gray',
  },
  switchContainer: {
    flexDirection: "row",
    alignItems: "center",   
    marginVertical: 10,
    justifyContent: "space-between",
    color: 'red',
  },
  resultado: {
    marginTop: 20,
    padding: 10,
    backgroundColor: "#24816a",
    borderRadius: 5,
  },
  resultadoTitulo: {
    fontWeight: "bold",
    marginBottom: 10,
    color: 'yellow',
  },
});