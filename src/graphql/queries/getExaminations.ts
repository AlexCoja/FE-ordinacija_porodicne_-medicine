import gql from 'graphql-tag';

const GET_EXAMINATIONS = gql`
  query GetExaminations {
    examinations: listaSvihPregleda {
      id
      patient: Pacijent
      doctor: Doktor
      diagnosis: Dijagnoza
      createdAt
    }
  }
`;

export default GET_EXAMINATIONS;
