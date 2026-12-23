# Family Medicine Practice: admin dashboard

A web app for running a family medicine practice. Staff sign in and manage doctors, nurses, patients, appointments and examinations in one place.

It works together with a separate GraphQL API: [ordinacija_porodicne_medicine_api](https://github.com/AlexCoja/ordinacija_porodicne_medicine_api). The Serbian name "ordinacija porodične medicine" means "family medicine practice".

![Dashboard with the number of appointments, doctors, nurses and patients](docs/dashboard.jpg)

![List of doctors](docs/doctors.jpg)

## What it does

- **Sign in**, with password recovery and password change
- **Dashboard** with totals and the list of scheduled appointments
- **Doctors, nurses and patients**: list, add and delete
- **Appointments**: schedule one with a doctor, a nurse and a patient, or delete it
- **Examinations**: keep a list of diagnoses, record an examination and see all completed ones
- **Users**: the superadmin adds and deletes users and gives them a role

What each role sees:

| | Superadmin | Doctor | Nurse |
| --- | --- | --- | --- |
| Doctors, nurses and patients | Yes | Yes | Yes |
| See scheduled appointments | Yes | Not yet, see below | Yes |
| Schedule and delete appointments | Yes | No | Yes |
| Record examinations | Yes | Yes | No |
| Manage users | Yes | No | No |

## Built with

- [Next.js](https://nextjs.org) 12, React 17 and TypeScript
- [MUI](https://mui.com) 5 for the interface, on top of the Tokyo White admin template by [BloomUI](https://bloomui.com)
- [Apollo Client](https://www.apollographql.com/docs/react) for GraphQL
- Formik and Yup for forms
- ApexCharts for charts

## Run it on your computer

You need **Node.js 16**, Yarn 1, and MySQL for the API. The newest Node.js versions do not work with this version of Next.js.

1. Start the [API](https://github.com/AlexCoja/ordinacija_porodicne_medicine_api) by following its README. It must run on `http://localhost:4000`.
2. Install and start this app:

   ```bash
   git clone https://github.com/AlexCoja/FE-ordinacija_porodicne_-medicine.git
   cd FE-ordinacija_porodicne_-medicine
   yarn install
   yarn dev
   ```

3. Open `http://localhost:3000`.

A new database has no users, so nobody can sign in yet. Add the roles `superadmin`, `doktor` and `sestra` to the roles table, then create the first user with the `kreirajNovogKorisnika` mutation in the Apollo playground at `http://localhost:4000`.

The API address is set in `src/graphql/ApolloProviderContext.tsx`.

## Project structure

```
pages/                    Routes: sign in, password pages and dashboard pages
src/components/
  AuthComponents/         Sign in, recover password, change password
  Dashboards/             One folder per section: doctors, nurses, patients,
                          appointments, examinations and users
src/graphql/              All queries and mutations
src/constants/roles.ts    User roles and their labels
src/contexts/             Sign-in state
src/content/              Pages from the template that this app does not use
```

## Serbian names in the API

The app is in English, but the API uses Serbian names. They are translated in one place, `src/graphql`, with GraphQL aliases:

```graphql
query GetDoctors {
  doctors: listaSvihDoktora {
    firstName: ime
    lastName: prezime
    dateOfBirth: datum_rodjenja
  }
}
```

The rest of the code only uses the English names. Two things still come from the API in Serbian: the role names, which are mapped in `src/constants/roles.ts`, and some error messages.

`JMBG` is the national ID number used in Bosnia and Herzegovina, Serbia and other countries of the region.

## Known limitations

- Do not use it with real patient data. Sign-in is only checked in the browser, and the API does not check who is asking for data.
- Doctors should see their own appointments, but the list does not load for them because the API filters by the wrong column.
- `yarn build` stops on type errors, most of them in unused template pages. `yarn dev` works.
- Records can be added and deleted, but not edited.
- The lines in the dashboard charts are sample data. The numbers next to them are real.

## Author

Aleksandar Ličanin · [aleksandarlicanin.com](https://www.aleksandarlicanin.com) · [LinkedIn](https://www.linkedin.com/in/aleksandar-li%C4%8Danin-3aaa21164/)
