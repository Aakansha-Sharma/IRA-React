import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import ChatTab from '../screens/ChatTab';
import CheckInTab from '../screens/CheckInTab';
import HomeTab from '../screens/HomeTab';
import InsightsTab from '../screens/InsightsTab';
import AvatarSelectionScreen from '../screens/Onboarding/AvatarSelectionScreen';
import { theme } from '../styles/theme';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Main Tab Navigator
const MainTabs = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: theme.colors.textSecondary,
                tabBarStyle: {
                    backgroundColor: theme.colors.cardBackground,
                    borderTopWidth: 1,
                    borderTopColor: '#E0E0E0',
                    paddingBottom: 8,
                    paddingTop: 8,
                    height: 60,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '500',
                },
                headerStyle: {
                    backgroundColor: theme.colors.cardBackground,
                    elevation: 0,
                    shadowOpacity: 0,
                },
                headerTitleStyle: {
                    fontSize: theme.typography.headerSize,
                    fontWeight: 'bold',
                    color: theme.colors.textPrimary,
                },
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeTab}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Text style={{ fontSize: size, color }}>🏠</Text>
                    ),
                }}
            />
            <Tab.Screen
                name="CheckIn"
                component={CheckInTab}
                options={{
                    title: 'Check-In',
                    tabBarIcon: ({ color, size }) => (
                        <Text style={{ fontSize: size, color }}>✍️</Text>
                    ),
                }}
            />
            <Tab.Screen
                name="Chat"
                component={ChatTab}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Text style={{ fontSize: size, color }}>💬</Text>
                    ),
                }}
            />
            <Tab.Screen
                name="Insights"
                component={InsightsTab}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Text style={{ fontSize: size, color }}>📊</Text>
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

// Root Navigator (includes onboarding)
const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerShown: false,
                }}
            >
                <Stack.Screen name="Main" component={MainTabs} />
                <Stack.Screen name="AvatarSelection" component={AvatarSelectionScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
