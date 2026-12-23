import gql from 'graphql-tag';

const DELETE_DIAGNOSIS = gql`
  mutation DeleteDiagnosis($diagnosisId: String!) {
    deleteDiagnosis: izbrisiDijagnozu(id: $diagnosisId) {
      id
      diagnosisName: naziv_dijagnoze
      createdAt
    }
  }
`;

export default DELETE_DIAGNOSIS;
