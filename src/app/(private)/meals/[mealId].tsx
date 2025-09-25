import { useQuery } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";

import { Button } from "../../../components/Button";
import { httpClient } from "../../../services/httpClient";

type Meal = {
  id: string;
  createdAt: string;
  icon: string;
  name: string;
  status: "uploading" | "processing" | "success" | "failed";
  foods: {
    name: string;
    quantity: string;
    calories: number;
    proteins: number;
    carbohydrates: number;
    fats: number;
  }[];
};

export default function MealDetails() {
  const { mealId, isFetching } = useLocalSearchParams();

  //Isso aqui faz a requisição e guarda em cache, cada informação guarda, e verifica se já tem no cache antes de fazer a requisição,
  // Guardando pelo tempo do scaletime
  const { data: meal } = useQuery({
    queryKey: ["meal", mealId],
    staleTime: 6 * 60000,
    queryFn: async () => {
      const { data } = await httpClient.get<{ meal: Meal }>(`/meals/${mealId}`);

      return data.meal;
    },

    refetchInterval: (query) => {
      if (query.state.data?.status === "success") {
        return false;
      }

      return 3000;
    },
  });

  if (isFetching || meal?.status !== "success") {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#000000" />
      </View>
    );
  }

  const totalNutrients = meal.foods.reduce(
    (acc, food) => {
      acc.calories += food.calories;
      acc.proteins += food.proteins;
      acc.carbohydrates += food.carbohydrates;
      acc.fats += food.fats;
      return acc;
    },
    { calories: 0, proteins: 0, carbohydrates: 0, fats: 0 }
  );

  return (
    <View className="flex-1 p-4 justify-center">

      <View className="mt-10"> 
        <Text className="text-3xl font-sans-medium text-center">
          {meal.name} {meal.icon}
        </Text>
        <Text className="text-xl font-sans-medium">Alimentos:</Text>
      </View>

      <ScrollView className="">
        <View className="mt-8">
          {meal.foods.map((food, index) => (
            <View key={index} className="bg-gray-100 p-4 rounded-lg mt-4">
              <Text className="text-lg font-sans-medium">{food.name}</Text>
              <Text className="text-gray-700">Quantidade: {food.quantity}</Text>
              <Text className="text-gray-700 mt-2">Nutrientes:</Text>
              <Text className="text-gray-700">- Calorias: {food.calories}</Text>
              <Text className="text-gray-700">
                - Proteínas: {food.proteins}
              </Text>
              <Text className="text-gray-700">
                - Carboidratos: {food.carbohydrates}
              </Text>
              <Text className="text-gray-700">- Gorduras: {food.fats}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View className="mt-8 p-4 bg-lime-100 rounded-lg">
        <Text className="text-xl font-sans-medium">Totais da Refeição:</Text>
        <Text className="text-gray-700 mt-2">
          - Calorias: {totalNutrients.calories} - Proteínas:{" "}
          {totalNutrients.proteins}
        </Text>
        <Text className="text-gray-700">
          - Carboidratos: {totalNutrients.carbohydrates} - Gorduras:{" "}
          {totalNutrients.fats}
        </Text>
      </View>

      <View className="mt-auto items-center">
        <Button onPress={router.back}>Voltar</Button>
      </View>
    </View>
  );
}
