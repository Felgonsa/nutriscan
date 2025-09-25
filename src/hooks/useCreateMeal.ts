import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as FileSystem from 'expo-file-system';
import * as ImageManipulator from 'expo-image-manipulator';
import { httpClient } from '../services/httpClient';

type CreateMealResponse = {
    uploadURL: string;
    mealId: string;
}

type CreateMealParams = {
    fileType: 'audio/m4a' | 'image/jpeg',
    onSuccess(mealId:string): void

}


const compressImage = async (uri: string) => {
  const result = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: 800 } }], // reduz largura (mantém proporção)
    { compress: 0.7, format: ImageManipulator.SaveFormat.JPEG }
  );
  return result.uri; // nova URI comprimida
};


export function useCreateMeal({fileType, onSuccess}:CreateMealParams) {

    const queryClient = useQueryClient();

    const { mutateAsync, isPending } = useMutation({
        mutationFn: async (uri: string) => {
            const { data  } = await httpClient.post<CreateMealResponse>('/meals', {
                fileType: fileType,
            });

            let uploadUri = uri;

            if (fileType === 'image/jpeg') {
              uploadUri = await compressImage(uri);
            }


            await FileSystem.uploadAsync(data.uploadURL, uploadUri, {
                httpMethod: 'PUT',
                uploadType: FileSystem.FileSystemUploadType.BINARY_CONTENT,

            });

            

            return { mealId: data.mealId }


        },
        // A será chamado quando a mutação for bem sucedida
        // Ela tem o sucesso visual, mesmo quando a função está sendo enviada

        onSuccess: (data) => {
            onSuccess(data.mealId);
          queryClient.refetchQueries({queryKey: ['meals']});  
        },


    });
    return {
        createMeal: mutateAsync,
        isLoading: isPending,
    }


}