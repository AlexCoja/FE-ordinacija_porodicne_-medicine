import gql from 'graphql-tag';

const CREATE_APPOINTMENT = gql`
  mutation CreateAppointment(
    $appointmentDate: String!
    $patientId: String!
    $nurseId: String!
    $doctor: String!
  ) {
    createAppointment: kreirajNoviTermin(
      datum_zakazivanja: $appointmentDate
      PacijentId: $patientId
      SestraId: $nurseId
      Doktor: $doctor
    ) {
      id
      appointmentDate: datum_zakazivanja
      patient: Pacijent
      nurse: Sestra
      doctor: Doktor
    }
  }
`;

export default CREATE_APPOINTMENT;
