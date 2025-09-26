import { useQuery } from "@tanstack/react-query";
import { router } from "expo-router";
import { Button } from "../../../components/Button";
import { httpClient } from "../../../services/httpClient";

import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAuth } from "../../../hooks/useAuth";
import { colors } from "../../../styles/colors";

type User = {
  id: String;
  email: String;
  name: String;
  calories: Number;
  proteins: Number;
  carbohydrates: Number;
  fats: Number;
  height: Number;
  weight: Number;
  birthDate: String;
  goal: String;
  activityLevel: String;
};

export default function Profile() {
  const { isLoading } = useAuth();

  const { data: user } = useQuery({
    queryKey: ["user"],

    staleTime: Infinity,

    queryFn: async () => {
      const { data } = await httpClient.get<User>("/me");

      return data;
    },
  });

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color={colors.lime[600]} />
      </View>
    );
  }

  // Objeto com os dados do usuário para exibição
  const userInfo = {
    Nome: user?.name,
    Email: user?.email,
    Peso: `${user?.weight} kg`,
    Altura: `${user?.height} cm`,
    "Data de Nascimento": user?.birthDate,
    Objetivo: user?.goal,
    "Nível de Atividade": user?.activityLevel,
  };

  return (
    <SafeAreaView className="flex-1 bg-black p-6">
      <ScrollView>
        <View className="mb-8">
          <Text className="text-3xl font-sans-semibold text-white">
            Perfil do Usuário
          </Text>
        </View>

        <View className="bg-gray-700 rounded-lg p-6 mb-8">
          <Text className="text-lg font-sans-medium text-white mb-4">
            Informações Pessoais
          </Text>
          {Object.entries(userInfo).map(([key, value]) => (
            <View
              key={key}
              className="flex-row justify-between py-2 border-b border-gray-600"
            >
              <Text className="text-gray-400 font-sans-regular">{key}:</Text>
              <Text className="text-white font-sans-medium">{value}</Text>
            </View>
          ))}
        </View>

        <View className="bg-lime-600 rounded-lg p-6">
          <Text className="text-lg font-sans-semibold text-black mb-4">
            Metas e Nutrientes Diários
          </Text>
          <View className="flex-row justify-between py-2">
            <Text className="text-black font-sans-regular">Calorias:</Text>
            <Text className="text-black font-sans-medium">
              {`${user?.calories} kcal`}
            </Text>
          </View>
          <View className="flex-row justify-between py-2">
            <Text className="text-black font-sans-regular">Proteínas:</Text>
            <Text className="text-black font-sans-medium">
              {`${user?.proteins} g`}
            </Text>
          </View>
          <View className="flex-row justify-between py-2">
            <Text className="text-black font-sans-regular">Carboidratos:</Text>
            <Text className="text-black font-sans-medium">
              {`${user?.carbohydrates} g`}
            </Text>
          </View>
          <View className="flex-row justify-between py-2">
            <Text className="text-black font-sans-regular">Gorduras:</Text>
            <Text className="text-black font-sans-medium">{`${user?.fats} g`}</Text>
          </View>
        </View>
      </ScrollView>

      <View className="mt-8">
        <Button
          className="w-full"
          onPress={() => console.log("Salvar alterações")}
        >
          Salvar
        </Button>
      </View>

      <View className="mt-4">
        <Button className="w-full" onPress={router.back} color="dark">
          Voltar
        </Button>
      </View>
    </SafeAreaView>
  );
}


