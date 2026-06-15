import { useState, useEffect, useRef } from "react";
import { View, StyleSheet, Dimensions, Text } from "react-native";
import { Accelerometer } from "expo-sensors";

const BALL_SIZE = 50;
const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get("window");

const BOUNDS_X = SCREEN_W - BALL_SIZE;
const BOUNDS_Y = SCREEN_H - BALL_SIZE;

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export default function App() {
    const [pos, setPos] = useState({ x: SCREEN_W / 2, y: SCREEN_H / 2 });
    const posRef = useRef({ x: SCREEN_W / 2, y: SCREEN_H / 2 });

    useEffect(() => {
        Accelerometer.setUpdateInterval(16); // ~60fps

        const subscription = Accelerometer.addListener(({ x, y }) => {
            // x positivo = inclinado para a esquerda → bolinha vai para a direita
            // y positivo = inclinado para cima → bolinha vai para cima
            const SPEED = 8;

            const newX = clamp(posRef.current.x - x * SPEED, 0, BOUNDS_X);
            const newY = clamp(posRef.current.y + y * SPEED, 0, BOUNDS_Y);

            posRef.current = { x: newX, y: newY };
            setPos({ x: newX, y: newY });
        });

        return () => subscription.remove();
    }, []);

    return (
        <View style={styles.container}>
            {/* <Text style={styles.hint}>Incline o celular para mover a bolinha</Text> */}

            {/* Bolinha */}
            <View style={[styles.ball, { left: pos.x, top: pos.y }]} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0D0D1A",
    },
    hint: {
        position: "absolute",
        top: 60,
        alignSelf: "center",
        color: "#8888AA",
        fontSize: 13,
    },
    ball: {
        position: "absolute",
        width: BALL_SIZE,
        height: BALL_SIZE,
        borderRadius: BALL_SIZE / 2,
        backgroundColor: "#4A6CF7",
        shadowColor: "#4A6CF7",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.9,
        shadowRadius: 12,
        elevation: 10,
    },
});
