import { useEffect, useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useMutation, useQuery } from '@apollo/client';

/* Hooks */
import { useSnackbar } from 'notistack';

/* Types */
import { AddAppointmentProps, PatientListType, NurseListType } from './types';
import GET_NURSES from '@/graphql/queries/getNurses';
import GET_PATIENTS from '@/graphql/queries/getPatients';
import CREATE_APPOINTMENT from '@/graphql/mutations/createAppointment';
import GET_DOCTORS from '@/graphql/queries/getDoctors';

/* Constants  */
import {
  BANNER_SUCCESS_MESSAGE,
  CHOOSE_DOCTOR_DROPDOWN_LABEL,
  CHOOSE_PATIENT_DROPDOWN_LABEL,
  CHOOSE_NURSE_DROPDOWN_LABEL,
  APPOINTMENT_DATE_VALIDATION,
  INPUT_PLACEHOLDER,
  MAIN_TITLE,
  EMPTY_LIST,
  SUBMIT_BUTTON_PLACEHOLDER,
  SUBTITLE
} from './constants';

/*  Styles  */
import NewAppointmentStyles, {
  ButtonStyleOverride,
  DialogWrapperStyleOverride,
  MainTitleStyleOverride,
  SubtitleStyleOverride
} from './styles';
import { FormControl, InputLabel, Select, Slide } from '@mui/material';
import { DoctorType } from '@/components/Dashboards/PerformExaminationContent/PerformExamination/PerformExaminationTable/CreateExamination/types';

export const AddAppointment = ({
  isOpen,
  setIsNewAppointment
}: AddAppointmentProps) => {
  const { enqueueSnackbar } = useSnackbar();

  const { data: doctorData } = useQuery(GET_DOCTORS, {
    fetchPolicy: 'no-cache'
  });

  const { data: patientData } = useQuery(GET_PATIENTS, {
    fetchPolicy: 'no-cache'
  });

  const { data: nurseData } = useQuery(GET_NURSES, {
    fetchPolicy: 'no-cache'
  });

  const [createAppointment] = useMutation(CREATE_APPOINTMENT, {
    onCompleted: () => {
      enqueueSnackbar(BANNER_SUCCESS_MESSAGE, {
        variant: 'success',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 3000,
        TransitionComponent: Slide
      });

      setOpen(false);
      setTimeout(() => {
        window.location.reload();
      }, 800);
    },
    onError: (error) => {
      enqueueSnackbar(error.message, {
        variant: 'error',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 3000,
        TransitionComponent: Slide
      });
    }
  });

  const [open, setOpen] = useState(false);
  const [patients, setPatients] = useState<PatientListType>([EMPTY_LIST]);
  const [nurses, setNurses] = useState<NurseListType>([EMPTY_LIST]);
  const [doctors, setDoctors] = useState<DoctorType[]>([EMPTY_LIST]);

  const [selectedPatient, setSelectedPatient] = useState('');
  const [selectedNurse, setSelectedNurse] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');

  const handleOnModalClose = () => {
    setOpen(false);
    setIsNewAppointment(false);
  };

  const handlePatientChange = (e) => {
    setSelectedPatient(e.target.value);
  };

  const handleNurseChange = (e) => {
    setSelectedNurse(e.target.value);
  };

  const handleDoctorChange = (e) => {
    setSelectedDoctor(e.target.value);
  };

  useEffect(() => {
    if (isOpen) {
      setOpen(true);
    }
  }, [isOpen]);

  useEffect(() => {
    if (patientData?.patients.length) {
      setPatients(patientData.patients);
    }
  }, [patientData]);

  useEffect(() => {
    if (nurseData?.nurses.length) {
      setNurses(nurseData.nurses);
    }
  }, [nurseData]);

  useEffect(() => {
    if (doctorData?.doctors.length) {
      setDoctors(doctorData.doctors);
    }
  }, [doctorData]);

  return (
    <NewAppointmentStyles.DialogWrapper
      open={open}
      maxWidth="sm"
      fullWidth
      keepMounted
      onClose={handleOnModalClose}
    >
      <NewAppointmentStyles.DialogInnerWrapper sx={DialogWrapperStyleOverride}>
        <NewAppointmentStyles.MainTitleWrapper>
          <NewAppointmentStyles.MainTitle
            variant="h2"
            sx={MainTitleStyleOverride}
          >
            {MAIN_TITLE}
          </NewAppointmentStyles.MainTitle>
          <NewAppointmentStyles.Subtitle
            variant="h5"
            color="text.secondary"
            fontWeight="normal"
            sx={SubtitleStyleOverride}
          >
            {SUBTITLE}
          </NewAppointmentStyles.Subtitle>
        </NewAppointmentStyles.MainTitleWrapper>

        <Formik
          initialValues={{
            date: ''
          }}
          validationSchema={Yup.object().shape({
            date: Yup.string().required(APPOINTMENT_DATE_VALIDATION)
          })}
          onSubmit={async (_values, { setSubmitting }) => {
            try {
              setSubmitting(true);
              createAppointment({
                variables: {
                  patientId: selectedPatient,
                  nurseId: selectedNurse,
                  doctor: selectedDoctor,
                  appointmentDate: _values.date
                }
              });
            } catch (err) {
              setSubmitting(false);
            }
          }}
        >
          {({
            handleBlur,
            handleChange,
            handleSubmit,
            values,
            touched,
            errors
          }) => (
            <form noValidate onSubmit={handleSubmit}>
              <FormControl fullWidth variant="outlined" sx={{ mt: 2 }}>
                <InputLabel htmlFor="select_doctor">
                  {CHOOSE_DOCTOR_DROPDOWN_LABEL}
                </InputLabel>
                <Select
                  native
                  label={CHOOSE_DOCTOR_DROPDOWN_LABEL}
                  inputProps={{
                    name: 'select_doctor'
                  }}
                  onChange={handleDoctorChange}
                >
                  <option aria-label="None" value="" />
                  {doctors.map((doctor) => {
                    return (
                      <option value={doctor.id} key={doctor.id}>
                        {`${doctor.firstName} ${doctor.lastName}`}
                      </option>
                    );
                  })}
                </Select>
              </FormControl>

              <FormControl fullWidth variant="outlined" sx={{ mt: 2 }}>
                <InputLabel htmlFor="select_nurse">
                  {CHOOSE_NURSE_DROPDOWN_LABEL}
                </InputLabel>
                <Select
                  native
                  label={CHOOSE_NURSE_DROPDOWN_LABEL}
                  inputProps={{
                    name: 'select_nurse'
                  }}
                  onChange={handleNurseChange}
                >
                  <option aria-label="None" value="" />
                  {nurses.map((nurse) => {
                    return (
                      <option value={nurse.id} key={nurse.id}>
                        {`${nurse.firstName} ${nurse.lastName}`}
                      </option>
                    );
                  })}
                </Select>
              </FormControl>

              <FormControl fullWidth variant="outlined" sx={{ mt: 2 }}>
                <InputLabel htmlFor="select_patient">
                  {CHOOSE_PATIENT_DROPDOWN_LABEL}
                </InputLabel>
                <Select
                  native
                  label={CHOOSE_PATIENT_DROPDOWN_LABEL}
                  inputProps={{
                    name: 'select_patient'
                  }}
                  onChange={handlePatientChange}
                >
                  <option aria-label="None" value="" />
                  {patients.map((patient) => {
                    return (
                      <option value={patient.id} key={patient.id}>
                        {`${patient.firstName} ${patient.lastName}`}
                      </option>
                    );
                  })}
                </Select>
              </FormControl>

              <NewAppointmentStyles.Input
                fullWidth
                label={INPUT_PLACEHOLDER}
                error={Boolean(touched.date && errors.date)}
                helperText={touched.date && errors.date}
                margin="normal"
                name="date"
                onBlur={handleBlur}
                onChange={handleChange}
                type="text"
                value={values.date}
                variant="outlined"
              />

              <NewAppointmentStyles.AddNewTransactionButton
                sx={ButtonStyleOverride}
                disabled={errors.date ? true : false}
                color="primary"
                type="submit"
                fullWidth
                size="large"
                variant="contained"
              >
                {SUBMIT_BUTTON_PLACEHOLDER}
              </NewAppointmentStyles.AddNewTransactionButton>
            </form>
          )}
        </Formik>
      </NewAppointmentStyles.DialogInnerWrapper>
    </NewAppointmentStyles.DialogWrapper>
  );
};
