import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { api } from "@/lib/axios";

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EsqueciSenha() {
  const [email, setEmail] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function enviarLink() {
    const emailLimpo = email.trim().toLowerCase();

    if (!EMAIL_VALIDO.test(emailLimpo)) {
      Alert.alert("E-mail inválido", "Digite um e-mail válido.");
      return;
    }

    try {
      setEnviando(true);

      // O back responde a mesma mensagem existindo ou não o e-mail
      const resposta = await api.post("/api/login/esqueci-senha", {
        email: emailLimpo,
      });

      Alert.alert(
        "Verifique seu e-mail",
        resposta.data?.mensagem ??
          "Se o e-mail estiver cadastrado, você receberá um link para redefinir a senha.",
        [{ text: "OK", onPress: () => router.back() }]
      );
    } catch (erro: any) {
      const status = erro.response?.status;
      const motivo = erro.response?.data?.error;

      if (status === 429) {
        Alert.alert("Muitas tentativas", "Aguarde alguns minutos e tente de novo.");
      } else if (status) {
        Alert.alert("Erro", motivo ?? "Não foi possível enviar o link agora.");
      } else {
        Alert.alert("Sem conexão", "Verifique sua internet e tente novamente.");
      }
    } finally {
      setEnviando(false);
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.cabecalho}>
        <TouchableOpacity
          onPress={() => router.back()}
          accessibilityLabel="Voltar"
          style={styles.botaoVoltar}
        >
          <Ionicons name="arrow-back" size={26} color="#173B2C" />
        </TouchableOpacity>
      </View>

      <View style={styles.conteudo}>
        <Ionicons name="lock-closed-outline" size={56} color="#C59B45" />

        <Text style={styles.titulo}>Esqueci minha senha</Text>

        <Text style={styles.texto}>
          Informe o e-mail da sua conta. Se ele estiver cadastrado, você receberá um
          link para criar uma nova senha. O link vale por 1 hora.
        </Text>

        <Text style={styles.rotulo}>E-mail</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="seuemail@exemplo.com"
          placeholderTextColor="#888888"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          style={styles.campo}
          editable={!enviando}
        />

        <TouchableOpacity
          style={[styles.botao, enviando && { opacity: 0.7 }]}
          onPress={enviarLink}
          disabled={enviando}
          activeOpacity={0.85}
        >
          {enviando ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.textoBotao}>Enviar link</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  cabecalho: {
    paddingTop: 56,
    paddingHorizontal: 20,
  },
  botaoVoltar: {
    width: 40,
    height: 40,
    justifyContent: "center",
  },
  conteudo: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 24,
    alignItems: "stretch",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "700",
    color: "#173B2C",
    marginTop: 16,
    textAlign: "center",
  },
  texto: {
    fontSize: 14,
    color: "#555555",
    lineHeight: 20,
    marginTop: 12,
    textAlign: "center",
  },
  rotulo: {
    fontSize: 14,
    fontWeight: "600",
    color: "#173B2C",
    marginTop: 28,
    marginBottom: 6,
  },
  campo: {
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#111111",
  },
  botao: {
    backgroundColor: "#1B5E3B",
    height: 50,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
  },
  textoBotao: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
