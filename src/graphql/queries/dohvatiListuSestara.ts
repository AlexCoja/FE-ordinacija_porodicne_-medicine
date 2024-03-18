import gql from 'graphql-tag';

const DOHVATI_LISTU_SESTARA = gql`
  query ListaSvihSestara {
    listaSvihSestara {
      id
      ime
      prezime
      jmbg
      datum_rodjenja
      broj_telefona
      createdAt
      aktivan
    }
  }
`;

export default DOHVATI_LISTU_SESTARA;
