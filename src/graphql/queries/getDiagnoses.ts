import gql from 'graphql-tag';

const GET_DIAGNOSES = gql`
  query GetDiagnoses {
    diagnoses: listaSvihDijagnoza {
      id
      diagnosisName: naziv_dijagnoze
      createdAt
    }
  }
`;

export default GET_DIAGNOSES;
