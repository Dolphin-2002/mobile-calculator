import React from "react";
import { TouchableOpacity, Text, StyleSheet, Dimensions } from "react-native";

const screenWidth = Dimensions.get("window").width;
const buttonMargin = 5;
const buttonWidth = (screenWidth - (buttonMargin * 2 * 4) - 40) / 4; // 40 for container padding

export default function Button({ onPress, title, isBlue, isGray, isWide }) {
    const buttonStyles = [styles.button];
    if (isBlue) {
        buttonStyles.push(styles.buttonBlue);
    } else if (isGray) {
        buttonStyles.push(styles.buttonGray);
    }

    if (isWide) {
        buttonStyles.push(styles.buttonWide);
    }

    return (
        <TouchableOpacity onPress={onPress} style={buttonStyles}>
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#333333",
        width: buttonWidth,
        height: buttonWidth,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: buttonWidth / 2,
        margin: buttonMargin,
    },
    buttonWide: {
        width: (buttonWidth * 2) + (buttonMargin * 2),
        alignItems: "flex-start",
        paddingLeft: 30,
        borderRadius: buttonWidth,
    },
    buttonBlue: {
        backgroundColor: "#007AFF",
    },
    buttonGray: {
        backgroundColor: "#A6A6A6",
    },
    text: {
        color: "#fff",
        fontSize: 30,
    },
});
