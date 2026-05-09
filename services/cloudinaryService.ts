import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from './api';

const AUTH_TOKEN_KEY = '@allo_pro_token';

export const uploadToCloudinary = async (uri: string): Promise<string> => {
  try {
    // 1. Get signature from backend
    const token = await AsyncStorage.getItem(AUTH_TOKEN_KEY);
    
    const response = await fetch(`${API_BASE_URL}/api/upload/signature`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    const { signature, timestamp, cloudName, apiKey, folder } = await response.json();

    // 2. Upload to Cloudinary
    const formData = new FormData();
    formData.append('file', {
      uri,
      type: 'image/jpeg',
      name: 'upload.jpg',
    } as any);
    formData.append('api_key', apiKey);
    formData.append('timestamp', timestamp.toString());
    formData.append('signature', signature);
    formData.append('folder', folder);

    const uploadResponse = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: 'POST',
      body: formData,
    });

    const uploadData = await uploadResponse.json();
    
    if (uploadData.secure_url) {
      return uploadData.secure_url;
    } else {
      throw new Error('Upload failed');
    }
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw error;
  }
};
