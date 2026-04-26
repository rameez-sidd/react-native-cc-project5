import { Image, ImageSourcePropType, Pressable, StyleSheet, Text, Vibration, View } from 'react-native'
import React, { PropsWithChildren, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import One from '../assets/1.png'
import Two from '../assets/2.png'
import Three from '../assets/3.png'
import Four from '../assets/4.png'
import Five from '../assets/5.png'
import Six from '../assets/6.png'
import ReactNativeHapticFeedback from "react-native-haptic-feedback";

// Optional configuration
const options = {
    enableVibrateFallback: true,
    ignoreAndroidSystemSettings: false,
};


type DiceProps = PropsWithChildren<{
    imageUrl: ImageSourcePropType,

}>

const Dice = ({ imageUrl }: DiceProps) => {
    return (
        <View>
            <Image style={styles.img} source={imageUrl} />
        </View>
    )
}

const App = () => {
    const [diceImage, setDiceImage] = useState<ImageSourcePropType>(One);

    const rollDice = () => {
        let random = Math.floor(Math.random() * 6) + 1;

        switch (random) {
            case 1:
                setDiceImage(One);
                break;
            case 2:
                setDiceImage(Two);
                break;
            case 3:
                setDiceImage(Three);
                break;
            case 4:
                setDiceImage(Four);
                break;
            case 5:
                setDiceImage(Five);
                break;
            case 6:
                setDiceImage(Six);
                break;

            default:
                setDiceImage(One);
                break;
        }
        

        // Trigger haptic feedback
        // ReactNativeHapticFeedback.trigger('impactHeavy', options);
        Vibration.vibrate(150);

    }

    return (
        <SafeAreaView style={styles.container}>
            <Dice imageUrl={diceImage} />
            <Pressable onPress={rollDice} style={({ pressed }) => [
                styles.btn, pressed ? styles.btnPressed : null
            ]}>
                <Text style={styles.btnText}>Roll the Dice</Text>
            </Pressable>
        </SafeAreaView>
    )
}

export default App

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    img: {
        width: 200,
        height: 200
    },
    btn: {
        marginTop: 15,
        backgroundColor: '#6800a8',
        padding: 12,
        borderRadius: 8,
        minWidth: 200,
        alignItems: 'center',
        justifyContent: 'center'
    },
    btnPressed: {
        backgroundColor: '#a30eff'
    },
    btnText: {
        fontWeight: '600',
        color: '#ffffff',
        textTransform: 'uppercase'
    }
})