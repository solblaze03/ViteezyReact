import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 11,
    fontFamily: 'Helvetica',
    lineHeight: 1.4,
    color: '#333',
  },
  section: {
    marginBottom: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0b3954',
    marginBottom: 10,
  },
  subheader: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0b3954',
    marginBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#0b3954',
    paddingBottom: 2,
  },
  text: {
    marginBottom: 4,
  },
  smallText: {
    fontSize: 9,
    color: '#666',
  },
  flexRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bulletPoint: {
    width: 6,
    fontSize: 12,
    marginRight: 6,
  },
  bulletTextRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
});
const CvPreview = ( { name } : { name: string } ) => (
 
  <Document>
    <Page size="A4" style={styles.page}>

      {/* Nombre y datos personales */}
      <View style={styles.section}>
        <Text style={styles.header}>{name}</Text>
        <View style={styles.flexRow}>
          <Text>juan.perez@email.com</Text>
          <Text>+34 612 345 678</Text>
          <Text>Valencia, España</Text>
        </View>
      </View>

      {/* Perfil profesional */}
      <View style={styles.section}>
        <Text style={styles.subheader}>Perfil Profesional</Text>
        <Text style={styles.text}>
          Ingeniero de software con 5 años de experiencia en desarrollo frontend y backend. Apasionado por la creación de aplicaciones web eficientes y usables, con capacidad para trabajar en equipo y adaptarme a nuevas tecnologías.
        </Text>
      </View>

      {/* Experiencia laboral */}
      <View style={styles.section}>
        <Text style={styles.subheader}>Experiencia Laboral</Text>

        <View style={styles.flexRow}>
          <Text style={{ fontWeight: 'bold' }}>Desarrollador Fullstack</Text>
          <Text style={styles.smallText}>Ene 2021 - Actualidad</Text>
        </View>
        <Text style={styles.text}>Tech Solutions, Valencia</Text>
        <View>
          <View style={styles.bulletTextRow}>
            <Text style={styles.bulletPoint}>•</Text>
            <Text>Desarrollo de aplicaciones web con React, Node.js y MongoDB.</Text>
          </View>
          <View style={styles.bulletTextRow}>
            <Text style={styles.bulletPoint}>•</Text>
            <Text>Implementación de APIs REST y optimización de rendimiento.</Text>
          </View>
          <View style={styles.bulletTextRow}>
            <Text style={styles.bulletPoint}>•</Text>
            <Text>Colaboración con equipos multidisciplinares en metodologías ágiles.</Text>
          </View>
        </View>

        <View style={{ marginTop: 12 }}>
          <View style={styles.flexRow}>
            <Text style={{ fontWeight: 'bold' }}>Desarrollador Frontend Junior</Text>
            <Text style={styles.smallText}>Jun 2018 - Dic 2020</Text>
          </View>
          <Text style={styles.text}>Web Creativa, Valencia</Text>
          <View>
            <View style={styles.bulletTextRow}>
              <Text style={styles.bulletPoint}>•</Text>
              <Text>Creación de interfaces responsivas con HTML, CSS y JavaScript.</Text>
            </View>
            <View style={styles.bulletTextRow}>
              <Text style={styles.bulletPoint}>•</Text>
              <Text>Soporte en mantenimiento y mejoras para aplicaciones existentes.</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Educación */}
      <View style={styles.section}>
        <Text style={styles.subheader}>Educación</Text>

        <View style={styles.flexRow}>
          <Text style={{ fontWeight: 'bold' }}>Grado en Ingeniería Informática</Text>
          <Text style={styles.smallText}>2014 - 2018</Text>
        </View>
        <Text style={styles.text}>Universidad Politécnica de Valencia</Text>
      </View>

      {/* Habilidades */}
      <View style={styles.section}>
        <Text style={styles.subheader}>Habilidades</Text>
        <Text>JavaScript, React, Node.js, HTML5, CSS3, MongoDB, SQL, Git, Agile, Docker</Text>
      </View>

    </Page>
  </Document>
 
);

export default CvPreview;