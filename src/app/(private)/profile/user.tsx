import { useQuery } from "@tanstack/react-query";
import { router } from "expo-router";
import { View } from "lucide-react-native";
import { Text } from "react-native";
import { Button } from "../../../components/Button";
import { httpClient } from "../../../services/httpClient";

type User = {
  id: String;
  email: String;
  name: String;
  calories: Number;
  proteins: Number;
  carbohydrates: Number;
  fats: Number;
};

export default function Profile() {
  const { data: user } = useQuery({
    queryKey: ["user"],
    staleTime: Infinity,

    queryFn: async () => {
      const { data } = await httpClient.get<User>("/me");

      console.log(data);

      return data;
    },
  });

  return (
    <View className="text-center justify-center">
      <Text>user</Text>

      Json
      <Button onPress={router.back}>Voltar</Button>
    </View>
  );
}
