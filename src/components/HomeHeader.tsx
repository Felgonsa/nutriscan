import { Link } from "expo-router";
import { LogOutIcon } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../hooks/useAuth";
import { colors } from "../styles/colors";

export function HomeHeader() {
  const { signOut, user} = useAuth();
  return (
    <View className="bg-lime-400 h-[100px]">
      <SafeAreaView className="px-4 flex-row items-center justify-between">
        <View>
          <Text className="text-gray-700 text-sm font-sans-regular">
            Olá, 👋
          </Text>
          <Text className="text-black-700 text-base font-sans-semibold">
            {user?.name}
          </Text>

          <Link href= './profile/user'> usuario</Link>
        </View>

        <TouchableOpacity
          className="size-12 items-center justify-center "
          onPress={signOut}
        >
          <LogOutIcon size={20} color={colors.black[700]} />
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
}
