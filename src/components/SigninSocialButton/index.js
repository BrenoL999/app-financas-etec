// 1º Passo - importar os componentes
import {TouchableOpacity, Image, Text, StyleSheet, View} from 'react-native';

// 2º passo - importar o arquivo de tema
import theme from '../../global/styles/theme';
import { Button } from 'react-native-web';

// 3º Passso - Criar uma funçao chamada SignInSocialButton
export default function SignInSocialButton(props){
    return(
        <TouchableOpacity style={styles.Button}>
            <View style={styles.ImageContainer}>
                <Image source={props.icone}/>
            </View>
            <Text style={styles.ButtonText}>{props.textoBotao}</Text>
        </TouchableOpacity>
    )

}

const styles = StyleSheet.create({
    Button:{
        backgroundColor: theme.colors.shape,
        borderRadius:5,
        height:56,
        flexDirection:'row',
        marginBottom:16,
        alignItems:'center'
    },
    ImageContainer:{
        backgroundColor: theme.colors.background,
        height:'100%',
        width:60,
        justifyContent:'center',
        alignItems:'center',
        padding:16,
        borderRightWidth:1,
        borderColor: '#b9b9b9'
    },

    ButtonText:{
        textAlign:'center',
        fontSize:18,
        marginLeft:20

    }


});