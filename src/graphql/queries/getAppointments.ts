import gql from 'graphql-tag';

const GET_APPOINTMENTS = gql`
  query GetAppointments($doctorId: String) {
    appointments: listaSvihZakazanihPregleda(Doktor: $doctorId) {
      id
      appointmentDate: datum_zakazivanja
      patient: Pacijent
      nurse: Sestra
      doctor: Doktor
    }
  }
`;

export default GET_APPOINTMENTS;
