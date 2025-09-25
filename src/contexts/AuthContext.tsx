import AsynctStorage from "@react-native-async-storage/async-storage";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createContext, useCallback, useEffect, useState } from "react";
import { httpClient } from "../services/httpClient";

type User = {
  email: string;
  name: string;
  id: string;
  calories: number;
  proteins: number;
  carbohydrates: number;
  fats: number;
};
type SignInParams = {
  email: string;
  password: string;
};
type SignUpParams = {
  goal: string;
  gender: string;
  birthDate: string;
  activityLevel: number;
  height: number;
  weight: number;
  account: {
    name: string;
    email: string;
    password: string;
  };
};
interface IAuthContextoValue {
  user: User | null; // Assuming user data is fetched and stored
  isLoggedIn: boolean;
  isLoading: boolean;
  signIn(params: SignInParams): Promise<void>;
  signUp(params: SignUpParams): Promise<void>;
  signOut(): Promise<void>;
}

export const AuthContext = createContext({} as IAuthContextoValue);

const TOKEN_APP = "@foodapi:token";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null); // Placeholder for user token or similar state
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadToken() {
      const data = await AsynctStorage.getItem(TOKEN_APP);
      setToken(data);
      setIsLoading(false);
    }
    loadToken();
  }, []);

  useEffect(() => {
    async function run() {
      if (!token) {
        httpClient.defaults.headers.common["Authorization"] = null;

        return;
      }
      httpClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      await AsynctStorage.setItem(TOKEN_APP, token);
    }
    run();
  }, [token]);

  const signOut = useCallback(async () => {
    setToken(null);
    await AsynctStorage.removeItem(TOKEN_APP);
  }, []);

  const { mutateAsync: signIn } = useMutation({
    mutationFn: async (params: SignInParams) => {
      const { data } = await httpClient.post("/signin", params);
      setToken(data.accessToken);
    },
  });

  const { mutateAsync: signUp } = useMutation({
    mutationFn: async (params: SignUpParams) => {
      const { data } = await httpClient.post("/signup", params);
      setToken(data.accessToken);
    },
  });

  const { data: user, isFetching } = useQuery({
    enabled: !!token,
    queryKey: ["user"],

    queryFn: async () => {
      const { data } = await httpClient.get<{user: User}>("/me");
      const { user } = data;

      return user;
    },
  });

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn: !!user,
        isLoading: isLoading || isFetching,
        user: user || null,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
