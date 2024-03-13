import gql from 'graphql-tag';

const IZBRISI_PREGLED = gql`
  mutation IzbrisiPregled($izbrisiPregledId: String!) {
    izbrisiPregled(id: $izbrisiPregledId) {
      id
      Pacijent
      Doktor
      Dijagnoza
      createdAt
    }
  }
`;

export default IZBRISI_PREGLED;
