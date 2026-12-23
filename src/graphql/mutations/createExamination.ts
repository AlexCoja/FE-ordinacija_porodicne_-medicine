import gql from 'graphql-tag';

const CREATE_EXAMINATION = gql`
  mutation CreateExamination(
    $patientId: String!
    $doctorId: String!
    $diagnosisId: String!
  ) {
    createExamination: kreirajNoviPregledEntitet(
      PacijentId: $patientId
      DoktorId: $doctorId
      DijagnozaId: $diagnosisId
    ) {
      id
      patient: Pacijent
      doctor: Doktor
      diagnosis: Dijagnoza
      createdAt
    }
  }
`;

export default CREATE_EXAMINATION;
