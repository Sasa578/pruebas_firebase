import React, { useEffect, useState, useRef } from 'react';
import { View, Text, FlatList, StyleSheet, Animated, Dimensions, TouchableOpacity } from 'react-native';

import appfirebase from '../services/firebase';
import { getFirestore, collection, onSnapshot } from 'firebase/firestore';

const db = getFirestore(appfirebase);
const { width } = Dimensions.get('window');

const ProductCard = ({ item }) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const flipAnim = useRef(new Animated.Value(0)).current;

    const flipCard = () => {
        Animated.timing(flipAnim, {
            toValue: isFlipped ? 0 : 1,
            duration: 400,
            useNativeDriver: true,
        }).start(() => setIsFlipped(!isFlipped));
    };

    const frontInterpolate = flipAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '180deg']
    });

    const backInterpolate = flipAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['180deg', '360deg']
    });

    const frontOpacity = flipAnim.interpolate({
        inputRange: [0, 0.5, 0.5, 1],
        outputRange: [1, 1, 0, 0]
    });

    const backOpacity = flipAnim.interpolate({
        inputRange: [0, 0.5, 0.5, 1],
        outputRange: [0, 0, 1, 1]
    });

    const frontAnimatedStyle = {
        transform: [{ rotateY: frontInterpolate }],
        opacity: frontOpacity
    };
    
    const backAnimatedStyle = {
        transform: [{ rotateY: backInterpolate }],
        opacity: backOpacity
    };

    return (
        <View style={styles.cardContainer}>
            {/* Cara Delantera */}
            <Animated.View style={[styles.cardSide, styles.cardFront, frontAnimatedStyle]}>
                <View style={styles.imgPlaceholder}>
                    <Text style={styles.imgText}>PRODUCTO</Text>
                </View>
                <View style={styles.info}>
                    <Text style={styles.cardTitle}>{item.nombre}</Text>
                    <Text style={styles.cardDesc} numberOfLines={2}>{item.descripcion}</Text>
                </View>
                <TouchableOpacity style={styles.flipBtn} onPress={flipCard}>
                    <Text style={styles.flipBtnText}>VER DETALLES</Text>
                </TouchableOpacity>
            </Animated.View>

            {/* Cara Trasera */}
            <Animated.View style={[styles.cardSide, styles.cardBack, backAnimatedStyle]}>
                <View style={styles.infoBack}>
                    <Text style={styles.cardTitle}>En detalle</Text>
                    <Text style={styles.detailText}><Text style={styles.bold}>ID:</Text> {item.id}</Text>
                    <Text style={styles.detailText}><Text style={styles.bold}>Precio:</Text> ${item.precio}</Text>
                    <Text style={styles.fullDesc}>{item.descripcion}</Text>
                </View>
                <TouchableOpacity style={styles.btn} onPress={flipCard}>
                    <Text style={styles.btnText}>VOLVER</Text>
                </TouchableOpacity>
            </Animated.View>
        </View>
    );
};

export default function ListProducts() {
    const [list, setlist] = useState([]);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'products'), (querySnapshot) => {
            const datos = [];
            querySnapshot.forEach((dat) => {
                const { nombre, descripcion, precio, id } = dat.data();
                datos.push({
                    docId: dat.id,
                    id: id || dat.id,
                    nombre,
                    descripcion,
                    precio
                });
            });
            setlist(datos);
        }, (error) => {
            console.log(error);
        });

        return () => unsubscribe();
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.sectionTitle}>Nuestros Productos</Text>
            <FlatList
                data={list}
                keyExtractor={(item) => item.docId}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContainer}
                renderItem={({ item }) => <ProductCard item={item} />}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No hay productos</Text>
                    </View>
                }
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        alignItems: 'center',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        alignSelf: 'flex-start',
        marginLeft: 20,
        marginBottom: 5,
        textTransform: 'uppercase',
    },
    listContainer: {
        paddingBottom: 40,
        alignItems: 'center',
        width: width,
    },
    cardContainer: {
        width: 300,
        height: 400,
        marginVertical: 15,
        perspective: 1000,
    },
    cardSide: {
        backfaceVisibility: 'hidden',
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: '#fff',
        borderRadius: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 14 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 10,
    },
    cardFront: {
        zIndex: 2,
    },
    cardBack: {
        zIndex: 1,
    },
    imgPlaceholder: {
        backgroundColor: '#dde1e7',
        width: '100%',
        height: 200,
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    imgText: {
        color: '#a0a0a0',
        fontSize: 24,
        fontWeight: 'bold',
    },
    info: {
        padding: 16,
        flex: 1,
    },
    infoBack: {
        padding: 20,
        flex: 1,
    },
    cardTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        textTransform: 'uppercase',
        marginBottom: 10,
    },
    cardDesc: {
        fontSize: 14,
        color: '#555',
        lineHeight: 20,
    },
    fullDesc: {
        fontSize: 15,
        color: '#555',
        lineHeight: 22,
        marginTop: 15,
    },
    detailText: {
        fontSize: 16,
        color: '#555',
        marginBottom: 5,
    },
    bold: {
        fontWeight: 'bold',
        color: '#333',
    },
    flipBtn: {
        position: 'absolute',
        bottom: 16,
        left: 16,
        right: 16,
        height: 45,
        backgroundColor: '#f0f0f0',
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    flipBtnText: {
        color: '#333',
        fontWeight: 'bold',
        fontSize: 14,
    },
    btn: {
        position: 'absolute',
        bottom: 16,
        left: 16,
        right: 16,
        height: 50,
        backgroundColor: '#FFC324',
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    btnText: {
        color: '#333',
        fontWeight: 'bold',
        fontSize: 16,
        textTransform: 'uppercase',
    },
    emptyContainer: {
        marginTop: 40,
    },
    emptyText: {
        color: '#555',
        fontSize: 18,
    }
});
