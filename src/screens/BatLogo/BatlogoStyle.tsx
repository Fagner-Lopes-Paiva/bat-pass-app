import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: '#FFFFFF',
        borderWidth: 2,
        marginBottom: 60,
        paddingTop: 20,
        backgroundColor: '#4D4D4D',
    },
    title: {
        fontWeight: 'bold',
        fontSize: 30,
        color: '#E5BF3C',
        textAlign: 'center',
    },
    logo: {
        resizeMode: 'contain',
        height: 180,
    }
});