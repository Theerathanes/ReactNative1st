
import { useState } from 'react'
import {
    StyleSheet,
    Text,
    TextInput,
    View
} from 'react-native'

// ฟังก์ชันคำนวณราคาสินค้ารวม
function calculateTotal(price: number, quantity: number): number {
    return price * quantity
}

export default function Calculator() {
    const [price, setPrice] = useState('')
    const [quantity, setQuantity] = useState('')

    // ตรวจสอบว่ากรอกข้อมูลครบหรือไม่
    const isValid = price.trim() !== '' && quantity.trim() !== ''

    // แปลงข้อความเป็นตัวเลข
    const priceNumber = Number(price)
    const quantityNumber = Number(quantity)

    // คำนวณราคาสินค้ารวม
    const total = isValid
        ? calculateTotal(priceNumber, quantityNumber)
        : 0

    // คำนวณ VAT 7%
    const vat = total * 0.07

    // ราคารวม VAT
    const totalWithVat = total + vat

    return (
        <View style={styles.container}>
            <Text style={styles.label}>
                ราคาสินค้า
            </Text>

            <TextInput
                style={styles.input}
                placeholder="กรอกราคาสินค้า"
                keyboardType="numeric"
                value={price}
                onChangeText={setPrice}
            />
            <Text style={styles.label}>จำนวนสินค้า</Text>

            <TextInput
                style={styles.input}
                placeholder="กรอกจำนวนสินค้า"
                keyboardType="numeric"
                value={quantity}
                onChangeText={setQuantity}
            />

            {!isValid ? (
                <Text style={styles.warning}>
                    กรุณากรอกราคาและจำนวน
                </Text>
            ) : (
                <View style={styles.result}>
                    <Text style={styles.resultTitle}>
                        ผลการคำนวณ
                    </Text>

                    <Text style={styles.text}>
                        ราคารวม: {total.toFixed(2)} บาท
                    </Text>

                    <Text style={styles.text}>
                        VAT 7%: {vat.toFixed(2)} บาท
                    </Text>

                    <Text style={styles.total}>
                        รวมทั้งหมด: {totalWithVat.toFixed(2)} บาท
                    </Text>
                </View>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        gap: 16,
        backgroundColor: '#ffffff'
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 10
    },
    label: {
        fontSize: 18,
        fontWeight: 'bold'
    },
    input: {
        borderWidth: 1,
        borderColor: '#cbd5e1',
        borderRadius: 10,
        padding: 12,
        fontSize: 18
    },
    warning: {
        fontSize: 16,
        color: 'red',
        marginTop: 10
    },
    result: {
        marginTop: 10,
        padding: 16,
        backgroundColor: '#f1f5f9',
        borderRadius: 10,
        gap: 12
    },
    resultTitle: {
        fontSize: 22,
        fontWeight: 'bold'
    },
    text: {
        fontSize: 18
    },
    total: {
        fontSize: 21,
        fontWeight: 'bold',
        color: '#2563eb'
    }
})
