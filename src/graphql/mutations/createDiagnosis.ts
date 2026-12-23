import gql from 'graphql-tag';

const CREATE_DIAGNOSIS = gql`
  mutation CreateDiagnosis($diagnosisName: String!) {
    createDiagnosis: kreirajDijagnozu(naziv_dijagnoze: $diagnosisName) {
      id
      diagnosisName: naziv_dijagnoze
    }
  }
`;

export default CREATE_DIAGNOSIS;
