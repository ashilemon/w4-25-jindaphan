import AsyncStorage from "@react-native-async-storage/async-storage"
import { useEffect, useState } from "react"
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"

export default function Fruit(){
    const [fruit, setFruit] = useState("")
    const [allFruit,setAllFruit] = useState<string[]>([])
    // ['banana','cocount']
    
    useEffect(() => {
        loadfruit()
    },[])

    async function addFruit() {
        if (!fruit) return

        const newFruit = [...allFruit, fruit]
        setAllFruit(newFruit)
        await AsyncStorage.setItem('allFruit',JSON.stringify(newFruit))
        setFruit('')
    }

    async function loadfruit() {
        const data = await AsyncStorage.getItem('allFruit')
        setAllFruit(data ? JSON.parse(data) : [])
    }

    async function clearFruit(){
        await AsyncStorage.removeItem('allFruit')
        setAllFruit([])
    }
    
    async function removeFruit(index : number) {
    const newFruit = allFruit.filter((_,i) => i != index)   
    setAllFruit(newFruit)
    await AsyncStorage.setItem('allFruit', JSON.stringify(newFruit))   
    }

    return (
        <View style={styles.container}>
            <View style={{
                width:"80%",
                flexDirection:"row",
                marginTop :20,
                alignItems:"center"
            }}>

                <TextInput
                    style={styles.input}
                    placeholder="กรอกผลไม้"
                    value={fruit}
                    onChangeText={setFruit}
                />
                <TouchableOpacity style={{backgroundColor : "plum",
                    flex : 1,
                    padding:10,
                    margin:5}}
                    onPress={addFruit}
                    >

                        <Text style={{textAlign:'center'}}>เพิ่ม</Text>
                </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={clearFruit}>
                <Text>ล้างข้อมูล</Text>
            </TouchableOpacity>
            <FlatList
                data={allFruit}
                keyExtractor={(_,index) => index.toString()}
                renderItem={({item,index}) => (
                    <View style={{
                        backgroundColor: "pink",
                        margin :2,
                        padding :10,
                        width :"80%",
                        flexDirection : "row",
                        gap :10,
                        justifyContent: "space-between"
                    }}>
                        <Text>{index} - {item}</Text>
                        <TouchableOpacity style={{
                            backgroundColor: 'red',
                            padding:5
                        }} onPress={() => removeFruit(index)}>
                            <Text>ลบ</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />
        </View>
    )
}
const styles = StyleSheet.create({
  input : {
    width : "80%",
    borderWidth : 1
  },
  textTitle : {
    fontSize : 18,
    fontWeight : "700"
  },
  container : {
    flex : 1,
    justifyContent : "center",
    alignItems :"center",
    gap:10
  } 
 })
 