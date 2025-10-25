
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Descriptions from './Components/descriptions.js';
import Home from './Components/home.js';
import { Ionicons } from '@expo/vector-icons';
import { ClimaProvider } from './Components/ClimaContext.js';


const Tab = createBottomTabNavigator();




export default function App() {

  
  return (
    <ClimaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerStyle: {
              backgroundColor: 'rgba(70, 140, 172, 1)',
            },
          headerTintColor: '#fff',
          headerTitleAlign: 'center',
          headerTitleStyle: { fontWeight: 'bold' },
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Inicio') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Descripcion') {
              iconName = focused ? 'list' : 'list-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: 'white',
          tabBarInactiveTintColor: 'lightgray',
          tabBarStyle: {
            backgroundColor: 'rgba(70, 140, 172, 1)',
            borderTopWidth: 0,
          },
        })}>
        <Tab.Screen name="Inicio" component={Home} icono="home" />
        <Tab.Screen name="Descripcion" component={Descriptions} icono="info" />
      </Tab.Navigator>
    </NavigationContainer>
    </ClimaProvider>
        
  );
}

