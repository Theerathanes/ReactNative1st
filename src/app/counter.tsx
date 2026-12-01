import { useState } from 'react'
import { Pressable,StyleSheet, Text, View } from 'react-native'

export default function counter() {
    const [count, setCount] = useState(0);
    return(
        <View style={styles.container}>
            <Text style={styles.number}>{count}</Text>
            <View style={styles.row}>
                <Pressable style={styles.button} onPress={() => setCount(count - 67)}>
                    <Text style={styles.bottonText}>- ลด</Text>
                </Pressable>
                <Pressable style={styles.button} onPress={() => setCount(count + 67)}>
                    <Text style={styles.bottonText}>+ บวก</Text>
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container : {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    number : {
        fontSize: 72,
        fontWeight: "bold",
    },
    row : {
        flexDirection: "row",
        gap: 12,
        marginTop: 16,
    },
    button : {
        backgroundColor: "#2563eb",
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 10,
    },
    bottonText: {
        color: "#fff",
        fontSize: 18,
    },
})