import gql from 'graphql-tag';

const DELETE_APPOINTMENT = gql`
  mutation DeleteAppointment($appointmentId: String!) {
    deleteAppointment: izbrisiZakazaniTermin(id: $appointmentId) {
      id
      appointmentDate: datum_zakazivanja
      patient: Pacijent
      nurse: Sestra
    }
  }
`;

export default DELETE_APPOINTMENT;
