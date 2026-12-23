import gql from 'graphql-tag';

const UPDATE_EXAMINATION = gql`
  mutation UpdateExamination(
    $examinationId: String!
    $patientId: String
    $doctorId: String
    $diagnosisId: String
  ) {
    updateExamination: azurirajPregledEntitet(
      id: $examinationId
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

export default UPDATE_EXAMINATION;
