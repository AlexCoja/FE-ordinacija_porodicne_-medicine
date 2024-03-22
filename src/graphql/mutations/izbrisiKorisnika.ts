import gql from 'graphql-tag';

const IZBRISI_KORISNIKA = gql`
  mutation IzbrisiKorisnika($izbrisiKorisnikaId: String!) {
    izbrisiKorisnika(id: $izbrisiKorisnikaId) {
      id
    }
  }
`;

export default IZBRISI_KORISNIKA;
