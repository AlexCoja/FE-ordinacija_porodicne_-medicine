import gql from 'graphql-tag';

const UPDATE_APPOINTMENT = gql`
  mutation UpdateAppointment(
    $appointmentId: String!
    $appointmentDate: String!
    $patientId: String
    $nurseId: String
  ) {
    updateAppointment: azurirajTermin(
      id: $appointmentId
      datum_zakazivanja: $appointmentDate
      PacijentId: $patientId
      SestraId: $nurseId
    ) {
      id
      appointmentDate: datum_zakazivanja
      patient: Pacijent
      nurse: Sestra
      doctor: Doktor
    }
  }
`;

export default UPDATE_APPOINTMENT;
