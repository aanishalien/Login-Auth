import { supbase } from '@/supabaseClient';
import { Image } from 'expo-image';
import { useState } from 'react';
import { Alert, Platform, StyleSheet, TextInput } from 'react-native';
import { View,Text,Button } from 'react-native';



export default function HomeScreen() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false);

  async function signInWithEmail (){
    setLoading(true);
    const {error} = await supbase.auth.signInWithPassword({
      email: email,
      password: password
    })

    if(error) Alert.alert(error.message);
    setLoading(false)
  }

  async function signUpEmail(){
    setLoading(true);
    const {error} = await supbase.auth.signUp({
      email: email, 
      password: password,
    })
  }

  return (
    <View style={styles.conatiner}>
      <Text style={styles.header}>Login Auth</Text>
    

      <TextInput placeholder='Name' style={styles.TextInput} value={name} onChangeText={setName}/>
      <TextInput placeholder='Email' style={styles.TextInput} value={email} onChangeText={setEmail}/>
      <TextInput placeholder='Password' style={styles.TextInput} value={password} onChangeText={setPassword}/>

      <Button title='SignIn' onPress={signInWithEmail} disabled={loading}/>
      <Button title='SignUp' onPress={signUpEmail} disabled={loading}/>
    </View>
  );
}

const styles = StyleSheet.create({
  conatiner:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:"#fff"
  }, 
  header:{
    fontSize:14,
    marginBottom:10,
  },
  TextInput:{
    
  }
});
