import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text, Button, Card } from 'react-native-paper';

export default function HomeScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Card style={styles.card}>
                <Card.Content>
                    <Text variant="headlineMedium" style={styles.title}>
                        ¡Hola Mundo!
                    </Text>
                    <Text variant="bodyMedium">
                        Bienvenido a la pantalla inicial configurada con React Native Paper.
                    </Text>
                </Card.Content>
                <Card.Actions>
                    <Button
                        mode="contained"
                        onPress={() => navigation.navigate('Second')}
                    >
                        Ir al mensaje
                    </Button>
                </Card.Actions>
            </Card>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 16,
        backgroundColor: '#f5f5f5',
    },
    card: {
        padding: 8,
    },
    title: {
        marginBottom: 8,
        fontWeight: 'bold',
    },
});