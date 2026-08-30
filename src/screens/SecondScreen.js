import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text, Button, Card } from 'react-native-paper';

export default function SecondScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Card style={styles.card}>
                <Card.Content>
                    <Text variant="headlineMedium" style={styles.title}>
                        Segunda Pantalla
                    </Text>
                    <Text variant="bodyLarge">
                        Este es el mensaje de la segunda interfaz.
                    </Text>
                </Card.Content>
                <Card.Actions>
                    <Button
                        mode="outlined"
                        onPress={() => navigation.goBack()}
                    >
                        Volver a Hola Mundo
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