import React, { useState } from 'react';
import { Button, View, Text, Pressable } from 'react-native';
import * as Clipboard from 'expo-clipboard';

import { styles } from './BatButtonStyle';
import { BatTextInput } from '../BatTextInput/BatTextInput';
import geradorDeSenha from '../../services/passwordService';

export function BatButton() {
    const [pass, setPass] = useState('');

    function generatePass() {
        let geradorToken = geradorDeSenha();
        setPass(geradorToken);
    }

    const copiarTexto = async () => {
        await Clipboard.setStringAsync(pass);
    }

    return (
    <View style={styles.container}>
        <BatTextInput pass={pass} ></BatTextInput>
        <Pressable onPress={generatePass} style={ styles.press } >
            <Text style={styles.text} >GENERATE</Text>
        </Pressable>
        <Pressable onPress={ copiarTexto } style={ styles.press } >
            <Text style={styles.text} >⚡️ COPY</Text>
        </Pressable>
    </View>
    );
}