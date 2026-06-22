import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import styles from './HomeStyle';
import { BatLogo } from '../BatLogo/Batlogo';
import { BatButton } from '../../components/BatButton/BatButton';

export default function Home() {
    return (
        <View style={styles.container}>
            <BatLogo/>
            <BatButton/>
            <StatusBar style="light" />
        </View>
    )
}

