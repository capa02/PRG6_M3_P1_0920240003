import { registerRootComponent } from 'expo';
import App from './App';

// Baris ini sangat penting agar HP (Android/iOS) bisa mendeteksi aplikasi kamu
registerRootComponent(App);