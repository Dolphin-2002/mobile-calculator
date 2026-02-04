import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Button from './components/Button';
import { calculate } from './utils/calculatorLogic';

export default function App() {
    const [currentValue, setCurrentValue] = useState("0");
    const [previousValue, setPreviousValue] = useState(null);
    const [operator, setOperator] = useState(null);

    const handleTap = (type, value) => {
        if (type === "number") {
            if (currentValue === "0" || currentValue === "Error") {
                setCurrentValue(value);
            } else {
                setCurrentValue(`${currentValue}${value}`);
            }
        }

        if (type === "operator") {
            setOperator(value);
            setPreviousValue(currentValue);
            setCurrentValue("0");
        }

        if (type === "equal") {
            if (operator && previousValue) {
                const result = calculate(currentValue, previousValue, operator);
                setCurrentValue(result);
                setPreviousValue(null);
                setOperator(null);
            }
        }

        if (type === "clear") {
            setCurrentValue("0");
            setPreviousValue(null);
            setOperator(null);
        }

        if (type === "posneg") {
            setCurrentValue(`${parseFloat(currentValue) * -1}`);
        }

        if (type === "percentage") {
            setCurrentValue(`${parseFloat(currentValue) * 0.01}`);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar style="light" />
            <View style={styles.resultContainer}>
                <Text style={styles.resultText}>
                    {currentValue}
                </Text>
            </View>
            <View style={styles.buttonContainer}>
                <View style={styles.row}>
                    <Button title="C" isGray onPress={() => handleTap("clear")} />
                    <Button title="+/-" isGray onPress={() => handleTap("posneg")} />
                    <Button title="%" isGray onPress={() => handleTap("percentage")} />
                    <Button title="/" isBlue onPress={() => handleTap("operator", "/")} />
                </View>
                <View style={styles.row}>
                    <Button title="7" onPress={() => handleTap("number", "7")} />
                    <Button title="8" onPress={() => handleTap("number", "8")} />
                    <Button title="9" onPress={() => handleTap("number", "9")} />
                    <Button title="x" isBlue onPress={() => handleTap("operator", "*")} />
                </View>
                <View style={styles.row}>
                    <Button title="4" onPress={() => handleTap("number", "4")} />
                    <Button title="5" onPress={() => handleTap("number", "5")} />
                    <Button title="6" onPress={() => handleTap("number", "6")} />
                    <Button title="-" isBlue onPress={() => handleTap("operator", "-")} />
                </View>
                <View style={styles.row}>
                    <Button title="1" onPress={() => handleTap("number", "1")} />
                    <Button title="2" onPress={() => handleTap("number", "2")} />
                    <Button title="3" onPress={() => handleTap("number", "3")} />
                    <Button title="+" isBlue onPress={() => handleTap("operator", "+")} />
                </View>
                <View style={styles.row}>
                    <Button title="0" isWide onPress={() => handleTap("number", "0")} />
                    <Button title="." onPress={() => handleTap("number", ".")} />
                    <Button title="=" isBlue onPress={() => handleTap("equal")} />
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        justifyContent: 'flex-end',
    },
    resultContainer: {
        padding: 20,
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    resultText: {
        color: '#fff',
        fontSize: 80,
        textAlign: 'right',
        marginRight: 10,
    },
    buttonContainer: {
        paddingBottom: 20,
        paddingHorizontal: 10,
    },
    row: {
        flexDirection: 'row',
        marginBottom: 10,
        justifyContent: 'space-between',
    },
});
