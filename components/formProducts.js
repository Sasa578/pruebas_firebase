import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Keyboard } from 'react-native';

import appfirebase from '../services/firebase';
import { getFirestore, collection, addDoc } from 'firebase/firestore';

const db = getFirestore(appfirebase);

export default function FormProducts() {

    const initialData = {
        id: '',
        nombre: '',
        descripcion: '',
        precio: ''
    }

    const [data, setData] = useState(initialData);

    const handleData = (value, name) => {
        setData({ ...data, [name]: value })
    }

    const saveProduct = async () => {
        try {
            await addDoc(collection(db, 'products'), { ...data });
            setData(initialData);
            Keyboard.dismiss();
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <View style={styles.card}>
            <Text style={styles.title}>Nuevo Producto</Text>
            <TextInput 
                style={styles.input}
                placeholder='Ingrese el ID del producto'
                placeholderTextColor="#a0a0a0"
                value={data.id}
                onChangeText={(value) => handleData(value, 'id')}
            />
            <TextInput 
                style={styles.input}
                placeholder='Ingrese el nombre del producto'
                placeholderTextColor="#a0a0a0"
                value={data.nombre}
                onChangeText={(value) => handleData(value, 'nombre')}
            />
            <TextInput 
                style={styles.input}
                placeholder='Ingrese la descripción del producto'
                placeholderTextColor="#a0a0a0"
                value={data.descripcion}
                onChangeText={(value) => handleData(value, 'descripcion')}
            />
            <TextInput 
                style={styles.input}
                placeholder='Ingrese el precio del producto'
                placeholderTextColor="#a0a0a0"
                value={data.precio}
                onChangeText={(value) => handleData(value, 'precio')}
                keyboardType="numeric"
            />
            
            <TouchableOpacity style={styles.btn} onPress={saveProduct}>
                <Text style={styles.btnText}>GUARDAR</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 5,
        padding: 20,
        marginHorizontal: 15,
        marginTop: 50,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 14 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 10,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        color: '#333',
        marginBottom: 15,
    },
    input: {
        borderWidth: 1,
        borderColor: '#dde1e7',
        borderRadius: 5,
        padding: 12,
        marginBottom: 10,
        fontSize: 16,
        color: '#555',
        backgroundColor: '#f9f9f9',
    },
    btn: {
        backgroundColor: '#FFC324',
        borderRadius: 5,
        padding: 15,
        alignItems: 'center',
        marginTop: 5,
    },
    btnText: {
        color: '#333',
        fontWeight: 'bold',
        fontSize: 16,
    }
});