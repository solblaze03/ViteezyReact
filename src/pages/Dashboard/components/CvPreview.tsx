import {Document, Page, Text, View, StyleSheet} from '@react-pdf/renderer';
import type {FormField} from '../model/FormField';

const styles = StyleSheet.create({
    page: {
        padding: 40,
        fontSize: 11,
        fontFamily: 'Helvetica',
        lineHeight: 1.4,
        color: '#333',
        flexDirection: 'column',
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
        marginTop: '10px',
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






const CvPreview = ({name}: { name: FormField }) => {







    return (
        <Document>
            <Page size="A4" style={styles.page}>

                {/* Nombre y datos personales */}
                <View style={styles.section}>
                    <Text style={styles.header}>{name.name}</Text>
                    <View style={styles.flexRow}>
                        <Text>{name.email}</Text>
                        <Text>{name.phone}</Text>
                        <Text>{name.location}</Text>
                    </View>
                </View>

                {/* Perfil profesional */}
                <View style={styles.section}>
                    <Text style={styles.subheader}>Perfil Profesional</Text>
                    <Text style={styles.text}>
                        {name.aboutMe}
                    </Text>
                </View>



                {/* Experiencia laboral */}
                <View style={styles.section}>
                <Text style={styles.subheader}>Experiencia Laboral</Text>
                {name.experience.map(( experience ) => {
                    return (
                        <>
                            <View style={styles.flexRow}>
                                <Text style={{fontWeight: 'bold'}}>{experience.titleExperience}</Text>
                                <Text style={styles.smallText}>{experience.startDate} - {experience.endDate}</Text>
                            </View>
                            <View>
                                <Text style={styles.text}>{experience.company}</Text>
                            </View>
                            <View>
                                <Text>{experience.description}</Text>
                            </View>
                        </>
                    )
                })}

                </View>
                {/* Educación */}
                <View style={styles.section}>
                    <Text style={styles.subheader}>Educación</Text>

                    <View style={styles.flexRow}>
                        <Text style={{fontWeight: 'bold'}}>Grado en Ingeniería Informática</Text>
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
    )
};

export default CvPreview;