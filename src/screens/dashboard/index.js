//1º Passo - Importando os componentes do react native
import {View, TouchableOpacity,Image, Text, StyleSheet}from 'react-native';

//2º Passo - importando o arquivo do tema
import theme from '../../global/styles/theme';

//3º Passo - Criar a função que cosntrói a tela 

//Importar Icones:
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';

export default function Dashboard(){
    return(
        <View style={styles.Container}>
            <View style={styles.Header}>
                <View style={styles.UserWrapper}>

                    <View styçe={styles.UserInfo}>
                        <Image style={styles.Photo} source={{uri:'https://randomuser.me/api/portraits/lego/2.jpg'}}/>
                        <View>
                        <Text style={styles.UserGreeting}>Olá</Text>
                        <Text style={styles.Username}>Breno Luix</Text>
                        </View>
                    </View>

                    <TouchableOpacity>
                    <SimpleLineIcons name="power" size={24} />
                    </TouchableOpacity>

                </View>

            </View>

        </View>
    );
}

//4 º Passo - Criar os estilos
const styles= StyleSheet.create({
    Container:{
        flex:1,
        backgroundColor:theme.colors.background
    },
    Header:{
        width:'100%',
        height:'40%',
        backgroundColor: theme.colors.primary,
        flexDirection:'row',
        justifyContent:'center',
        alignItems:'flex-start'

    },
    UserWrapper:{
        width:'100%',
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        marginTop:70,
        paddingHorizontal:24
    },
    UserInfo:{},
    Photo:{
        width:40,
        height:40,
        borderRadius:10
    },

    User:{
        marginLeft:20
    },
    
    UserGreeting:{
        color: theme.colors.shape,
        fontSize:18
    },
    Username:{
        color: theme.colors.shape,
        fontSize:18,
        fontWeight:'bold'
    },

    Icon:{
        color:theme.colors.secondary
    }

})