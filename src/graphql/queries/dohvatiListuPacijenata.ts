import gql from 'graphql-tag';

const DOHVATI_LISTU_PACIJENATA = gql`
  query ListaSvihPacijenata {
    listaSvihPacijenata {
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

export default DOHVATI_LISTU_PACIJENATA;
