// ChatApp/src/screens/Login.tsx

import React, { useState } from 'react';
import { Text, StyleSheet, View, Alert, ActivityIndicator } from 'react-native';
import { Button, TouchableRipple, useTheme } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { Divider, HorizontalPadding, Input } from '../components/shared';
import { Description } from '../components/typography';
import { height, width } from '../constants';
import Screen from '../containers/Screen';
import { goBack, navigate } from '../navigation/navigation-serivce';
import globalStyles from '../styles/global';
import { Icon } from '../themes';
import { BASE_URL } from '../constants/api';

const Login = (): JSX.Element => {
  const theme = useTheme();
  const styles = makeStyles(theme.colors);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Внимание', 'Пожалуйста, заполните email и пароль');
      return;
    }

    setIsLoading(true);
    try {
      // Endpoint сформирован на базе вашего backend/users/urls.py
      const response = await fetch(`${BASE_URL}/api/users/dj-rest-auth/login/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Успешная авторизация, сохраняем JWT токены
        if (data.access) {
          await AsyncStorage.setItem('access_token', data.access);
          await AsyncStorage.setItem('refresh_token', data.refresh);
        }
        navigate('AuthenticatedNavigation');
      } else {
        // Ошибка валидации со стороны Django
        Alert.alert('Ошибка авторизации', data.non_field_errors?.[0] || 'Проверьте введенные данные');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Ошибка сети', 'Не удалось подключиться к серверу');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Screen background={theme.colors.primary}>
      <HorizontalPadding spacing={25} flex={0}>
        <TouchableRipple style={[styles.header]} onPress={() => goBack()}>
          <Icon name="chevron-left" type="fontawesome" size={25} color={theme.colors.background} />
        </TouchableRipple>
      </HorizontalPadding>
      <View style={styles.top}>
        <HorizontalPadding spacing={15}>
          <Text style={styles.title}>Login</Text>
          <Input 
            label="Email" 
            placeholder="email" 
            value={email}
            onChangeText={setEmail}
          />
          <Input 
            label="Password" 
            placeholder="Password" 
            secure={true} 
            value={password}
            onChangeText={setPassword}
          />
          <Divider />
          <Button 
            disabled={isLoading} 
            onPress={handleLogin} 
            style={[styles.button, globalStyles.rcc]}
          >
            {isLoading ? <ActivityIndicator color={theme.colors.primary} /> : 'Save'}
          </Button>
          <TouchableRipple style={[styles.footer, globalStyles.rcc]} onPress={() => navigate('Register')}>
            <Description>Create An Account</Description>
          </TouchableRipple>
        </HorizontalPadding>
      </View>
    </Screen>
  );
};

const makeStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    flexDirection: 'column',
    alignItems: 'center',
    position: 'absolute',
    width,
  },
  header: {
    marginTop: height * 0.025,
    width: width * 0.05,
    alignSelf: 'flex-start',
  },
  top: {
    marginTop: height * 0.10,
  },
  title: {
    fontSize: 30,
    marginVertical: height * 0.02,
    color: colors.background,
    alignSelf: 'center',
  },
  button: {
    backgroundColor: colors.background,
    marginTop: height * 0.05,
    height: height * 0.065,
  },
  footer: {
    width: width * 0.40,
    marginTop: height * 0.025,
    alignSelf: 'center',
  }
});

export default Login;