import React, { useState } from "react";
import { View, Text, Image, Button, Alert, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";

const artworks = [
  { title:"Мона Лиза", author:"Леонардо да Винчи", year:1503, imageUrl:"https://upload.wikimedia.org/wikipedia/commons/6/6a/Mona_Lisa.jpg", detailedInfo:"Одна из самых известных картин мира." },
  { title:"Крик", author:"Мунк", year:1893, imageUrl:"https://upload.wikimedia.org/wikipedia/commons/f/f4/The_Scream.jpg", detailedInfo:"Выражение тревоги." },
  { title:"Девушка с жемчужной", author:"Вермеер", year:1665, imageUrl:"https://upload.wikimedia.org/wikipedia/commons/d/d7/Meisje_met_de_parel.jpg", detailedInfo:"Знаменитый портрет." },
  { title:"Герника", author:"Пикассо", year:1937, imageUrl:"https://upload.wikimedia.org/wikipedia/en/7/74/PicassoGuernica.jpg", detailedInfo:"Антивоенная картина." },
];

export default function App() {
  const [i, setI] = useState(0);
  const item = artworks[i];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <TouchableOpacity onLongPress={()=>Alert.alert("Инфо", item.detailedInfo)}>
          <Image source={{uri:item.imageUrl}} style={styles.img} resizeMode="contain" />
        </TouchableOpacity>
        <Text style={styles.title}>{item.title}</Text>
        <Text>{item.author}, {item.year}</Text>

        <View style={styles.btns}>
          <Button title="Назад" onPress={()=>setI(i-1)} disabled={i===0} />
          <Button title="Вперед" onPress={()=>setI(i+1)} disabled={i===artworks.length-1} />
        </View>
        <Text style={{marginTop:10, fontStyle:"italic"}}>Длительное нажатие на картинку — детали</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:{flex:1, backgroundColor:"#f5f5f5"},
  container:{flex:1, justifyContent:"center", alignItems:"center"},
  img:{width:320, height:320, marginBottom:15},
  title:{fontSize:20, fontWeight:"bold", marginBottom:5},
  btns:{flexDirection:"row", width:"60%", justifyContent:"space-between", marginTop:15},
});

