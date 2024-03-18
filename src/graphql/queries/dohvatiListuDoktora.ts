import gql from 'graphql-tag';

const DOHVATI_LISTU_DOKTORA = gql`
  query ListaSvihDoktora {
    listaSvihDoktora {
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

export default DOHVATI_LISTU_DOKTORA;
