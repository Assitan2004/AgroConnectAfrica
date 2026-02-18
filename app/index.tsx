import { Redirect } from 'expo-router';

export default function Index() {
  // Testez d'abord la redirection automatique
  return <Redirect href="/(accueil)/bienvenue" />;
  
  // Si ça échoue encore, commentez la ligne du dessus et décommentez celle-ci :
  // return <View style={{flex:1, justifyContent:'center', alignItems:'center'}}><Link href="/(accueil)/bienvenue"><Text>Aller à Bienvenue</Text></Link></View>;
}