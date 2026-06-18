import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>📚 Biblioteca IFMA</Text>
      <Text style={styles.subtitulo}>
        Acervo de livros disponíveis para os estudantes
      </Text>

      <View style={styles.card}>
        <Image
          source={{
            uri: "https://m.media-amazon.com/images/I/81gepf1eMqL.jpg",
          }}
          style={styles.imagem}
        />
        <Text style={styles.livro}>Dom Casmurro</Text>
        <Text style={styles.autor}>Autor: Machado de Assis</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={{
            uri: "https://m.media-amazon.com/images/I/81iqZ2HHD-L.jpg",
          }}
          style={styles.imagem}
        />
        <Text style={styles.livro}>Harry Potter e a Pedra Filosofal</Text>
        <Text style={styles.autor}>Autor: J. K. Rowling</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={{
            uri: "https://m.media-amazon.com/images/I/81ibfYk4qmL.jpg",
          }}
          style={styles.imagem}
        />
        <Text style={styles.livro}>A Revolução dos Bichos</Text>
        <Text style={styles.autor}>Autor: George Orwell</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5E9",
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#006400",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
    alignItems: "center",
  },
  imagem: {
    width: 120,
    height: 180,
    borderRadius: 10,
    marginBottom: 10,
  },
  livro: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1B5E20",
  },
  autor: {
    fontSize: 15,
    color: "#555",
  },
  subtitulo: {
    fontSize: 16,
    color: "#444",
    marginBottom: 20,
  },
});
