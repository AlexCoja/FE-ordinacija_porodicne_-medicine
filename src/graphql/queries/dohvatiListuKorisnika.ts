import gql from 'graphql-tag';

const DOHVATI_LISTU_KORISNIKA = gql`
  query ListaSvihKorisnika {
    listaSvihKorisnika {
      id
      ime
      prezime
      email
      lozinka
      ulogaID
      aktivan
    }
  }
`;

export default DOHVATI_LISTU_KORISNIKA;
