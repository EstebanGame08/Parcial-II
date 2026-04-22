import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';

export default function LandingPage() {
  const { width, height } = useWindowDimensions();
  const titleSize = width < 360 ? 24 : width < 400 ? 28 : 34;

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

      <View style={styles.logoRow}>
        <View style={styles.logoIcon}>
          <Text style={styles.logoEmoji}>🍽️</Text>
        </View>
        <Text style={[styles.titulo, { fontSize: titleSize }]}>
          Sabore<Text style={styles.tituloDest}>App</Text>
        </Text>
      </View>

      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80' }}
        style={[styles.heroImage, { width: width * 0.88, height: height * 0.27 }]}
        resizeMode="cover"
      />

      <Text style={[styles.slogan, { fontSize: width < 400 ? 18 : 21 }]}>
        Descubre los mejores{' '}
        <Text style={styles.sloganDest}>sabores</Text>
        {' '}cerca de ti
      </Text>

      <Text style={styles.descripcion}>
        Explora restaurantes, menús y opiniones reales en tu ciudad.
        Encuentra tu próxima comida favorita en segundos.
      </Text>

      <View style={styles.tagsRow}>
        {['🍕 Rápida', '🍜 Típica', '☕ Cafés'].map((tag) => (
          <View key={tag} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.boton, { width: width * 0.82 }]}
        onPress={() => Alert.alert('¡Bienvenido!', 'Explora los mejores restaurantes cerca de ti.')}
        activeOpacity={0.85}
      >
        <Text style={styles.botonTexto}>Comenzar</Text>
      </TouchableOpacity>

      <Text style={styles.linkSecundario}>¿Ya tienes cuenta? Inicia sesión</Text>

    </ScrollView>
  );
}

const NARANJA       = '#E8471D';
const NARANJA_CLARO = '#FFE8D6';
const CAFE_OSCURO   = '#2D1B0E';
const CREMA         = '#FFF8F0';

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    backgroundColor: CREMA,
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 20,
    gap: 20,
  },
  logoRow:        { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoIcon: {
    width: 46, height: 46,
    backgroundColor: NARANJA,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoEmoji:       { fontSize: 24 },
  titulo:          { fontWeight: '900', color: CAFE_OSCURO, letterSpacing: -0.5 },
  tituloDest:      { color: NARANJA },
  heroImage:       { borderRadius: 20 },
  slogan:          { fontWeight: '700', color: CAFE_OSCURO, textAlign: 'center', lineHeight: 30 },
  sloganDest:      { color: NARANJA },
  descripcion:     { textAlign: 'center', fontSize: 14, color: '#7A5C44', lineHeight: 22, paddingHorizontal: 8 },
  tagsRow:         { flexDirection: 'row', gap: 8, flexWrap: 'wrap', justifyContent: 'center' },
  tag:             { backgroundColor: NARANJA_CLARO, borderRadius: 20, paddingVertical: 6, paddingHorizontal: 14 },
  tagText:         { fontSize: 12, fontWeight: '700', color: '#C03A14' },
  boton: {
    backgroundColor: NARANJA,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: NARANJA,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },
  botonTexto:      { color: '#fff', fontSize: 15, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase' },
  linkSecundario:  { fontSize: 13, color: '#B07A5A', textDecorationLine: 'underline' },
});