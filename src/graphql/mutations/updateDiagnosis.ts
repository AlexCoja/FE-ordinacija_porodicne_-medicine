import gql from 'graphql-tag';

const UPDATE_DIAGNOSIS = gql`
  mutation UpdateDiagnosis($diagnosisId: String!, $diagnosisName: String!) {
    updateDiagnosis: azurirajDijagnozu(
      id: $diagnosisId
      naziv_dijagnoze: $diagnosisName
    ) {
      id
      diagnosisName: naziv_dijagnoze
    }
  }
`;

export default UPDATE_DIAGNOSIS;
