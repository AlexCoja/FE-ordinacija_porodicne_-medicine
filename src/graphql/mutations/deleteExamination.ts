import gql from 'graphql-tag';

const DELETE_EXAMINATION = gql`
  mutation DeleteExamination($examinationId: String!) {
    deleteExamination: izbrisiPregled(id: $examinationId) {
      id
      patient: Pacijent
      doctor: Doktor
      diagnosis: Dijagnoza
      createdAt
    }
  }
`;

export default DELETE_EXAMINATION;
