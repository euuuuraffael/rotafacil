import React from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

const Stack = createStackNavigator();

// Tela de Boas-Vindas
function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚀 RotaFácil</Text>
      <Text style={styles.subtitle}>Conectando viajantes e entregas!</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Buscar Rotas")}
      >
        <Text style={styles.buttonText}>Quero Enviar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Publicar Viagem")}
      >
        <Text style={styles.buttonText}>Quero Levar</Text>
      </TouchableOpacity>
    </View>
  );
}

// Tela de Buscar Rotas
function BuscarRotasScreen({ navigation }) {
  const [origem, setOrigem] = React.useState("");
  const [destino, setDestino] = React.useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Buscar Rotas</Text>
      <TextInput
        style={styles.input}
        placeholder="Origem"
        value={origem}
        onChangeText={setOrigem}
      />
      <TextInput
        style={styles.input}
        placeholder="Destino"
        value={destino}
        onChangeText={setDestino}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Resultados", { origem, destino })}
      >
        <Text style={styles.buttonText}>Buscar</Text>
      </TouchableOpacity>
    </View>
  );
}

// Tela de Publicar Viagem
function PublicarViagemScreen({ navigation }) {
  const [origem, setOrigem] = React.useState("");
  const [destino, setDestino] = React.useState("");
  const [data, setData] = React.useState("");
  const [preco, setPreco] = React.useState("");

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Publicar Viagem</Text>
      <TextInput style={styles.input} placeholder="Origem" value={origem} onChangeText={setOrigem} />
      <TextInput style={styles.input} placeholder="Destino" value={destino} onChangeText={setDestino} />
      <TextInput style={styles.input} placeholder="Data e horário" value={data} onChangeText={setData} />
      <TextInput style={styles.input} placeholder="Preço sugerido" value={preco} onChangeText={setPreco} />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Resultados", { origem, destino, data, preco })}
      >
        <Text style={styles.buttonText}>Publicar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// Tela de Publicar Entrega
function PublicarEntregaScreen({ navigation }) {
  const [origem, setOrigem] = React.useState("");
  const [destino, setDestino] = React.useState("");
  const [tipo, setTipo] = React.useState("");
  const [valor, setValor] = React.useState("");

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Publicar Entrega</Text>
      <TextInput style={styles.input} placeholder="Origem" value={origem} onChangeText={setOrigem} />
      <TextInput style={styles.input} placeholder="Destino" value={destino} onChangeText={setDestino} />
      <TextInput style={styles.input} placeholder="Tipo de item" value={tipo} onChangeText={setTipo} />
      <TextInput style={styles.input} placeholder="Valor oferecido" value={valor} onChangeText={setValor} />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Resultados", { origem, destino, tipo, valor })}
      >
        <Text style={styles.buttonText}>Publicar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// Tela de Resultados
function ResultadosScreen({ navigation, route }) {
  const { origem, destino, data, preco, tipo, valor } = route.params || {};

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Resultados</Text>
      <Text style={styles.subtitle}>
        {origem && destino
          ? `${origem} → ${destino} ${data ? `• ${data}` : ""} ${preco ? `• R$${preco}` : ""} ${tipo ? `• ${tipo}` : ""} ${valor ? `• R$${valor}` : ""}`
          : "Nenhum resultado encontrado"}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Chat")}
      >
        <Text style={styles.buttonText}>Entrar em Contato</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// Tela de Chat
function ChatScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>💬 Chat</Text>
      <Text style={styles.subtitle}>Converse com o viajante aqui.</Text>
    </View>
  );
}

// Navegação principal
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Welcome">
        <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ title: "Bem-vindo" }} />
        <Stack.Screen name="Buscar Rotas" component={BuscarRotasScreen} />
        <Stack.Screen name="Publicar Viagem" component={PublicarViagemScreen} />
        <Stack.Screen name="Publicar Entrega" component={PublicarEntregaScreen} />
        <Stack.Screen name="Resultados" component={ResultadosScreen} />
        <Stack.Screen name="Chat" component={ChatScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Estilos
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1E90FF",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#333",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  button: {
    width: "100%",
    backgroundColor: "#FFA500",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});