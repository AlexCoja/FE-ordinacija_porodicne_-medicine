import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Formik } from 'formik';
import { useMutation, useQuery } from '@apollo/client';

/* Hooks */
import { useSnackbar } from 'notistack';

/* Types */
import {
  DoctorType,
  CreateExaminationProps,
  PatientListType,
  DiagnosisType
} from './types';
import GET_DOCTORS from '@/graphql/queries/getDoctors';
import GET_PATIENTS from '@/graphql/queries/getPatients';
import GET_DIAGNOSES from '@/graphql/queries/getDiagnoses';
import CREATE_EXAMINATION from '@/graphql/mutations/createExamination';

/* Constants  */
import {
  BANNER_SUCCESS_MESSAGE,
  CHOOSE_DIAGNOSIS_DROPDOWN_LABEL,
  CHOOSE_DOCTOR_DROPDOWN_LABEL,
  CHOOSE_PATIENT_DROPDOWN_LABEL,
  EMPTY_DIAGNOSIS,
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

export const CreateExamination = ({
  isOpen,
  setIsCreateExamination
}: CreateExaminationProps) => {
  const { enqueueSnackbar } = useSnackbar();
  const router = useRouter();

  const { data: patientData } = useQuery(GET_PATIENTS, {
    fetchPolicy: 'no-cache'
  });

  const { data: doctorData } = useQuery(GET_DOCTORS, {
    fetchPolicy: 'no-cache'
  });

  const { data: diagnosisData } = useQuery(GET_DIAGNOSES, {
    fetchPolicy: 'no-cache'
  });

  const [createExamination] = useMutation(CREATE_EXAMINATION, {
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
      router.push('/dashboard/completed-examinations');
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
  const [doctors, setDoctors] = useState<DoctorType[]>([EMPTY_LIST]);
  const [diagnoses, setDiagnoses] = useState<DiagnosisType>([EMPTY_DIAGNOSIS]);

  const [selectedPatient, setSelectedPatient] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDiagnosis, setSelectedDiagnosis] = useState('');

  const handleOnModalClose = () => {
    setOpen(false);
    setIsCreateExamination(false);
  };

  const handlePatientChange = (e) => {
    setSelectedPatient(e.target.value);
  };

  const handleDoctorChange = (e) => {
    setSelectedDoctor(e.target.value);
  };

  const handleDiagnosisChange = (e) => {
    setSelectedDiagnosis(e.target.value);
  };

  useEffect(() => {
    if (isOpen) {
      setOpen(true);
    }
  }, [isOpen]);

  useEffect(() => {
    if (patientData?.patients.length) {
      setPatients(patientData?.patients);
    }
  }, [patientData]);

  useEffect(() => {
    if (doctorData?.doctors.length) {
      setDoctors(doctorData?.doctors);
    }
  }, [doctorData]);

  useEffect(() => {
    if (diagnosisData?.diagnoses.length) {
      setDiagnoses(diagnosisData?.diagnoses);
    }
  }, [diagnosisData]);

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
          initialValues={{}}
          onSubmit={async (_values, { setSubmitting }) => {
            try {
              setSubmitting(true);
              createExamination({
                variables: {
                  patientId: selectedPatient,
                  doctorId: selectedDoctor,
                  diagnosisId: selectedDiagnosis
                }
              });
            } catch (err) {
              setSubmitting(false);
            }
          }}
        >
          {({ handleSubmit }) => (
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
                  {doctors.map((doctor: any) => {
                    return (
                      <option value={doctor.id} key={doctor.id}>
                        {`${doctor.firstName} ${doctor.lastName}`}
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

              <FormControl fullWidth variant="outlined" sx={{ mt: 2 }}>
                <InputLabel htmlFor="select_diagnosis">
                  {CHOOSE_DIAGNOSIS_DROPDOWN_LABEL}
                </InputLabel>
                <Select
                  native
                  label={CHOOSE_PATIENT_DROPDOWN_LABEL}
                  inputProps={{
                    name: 'select_diagnosis'
                  }}
                  onChange={handleDiagnosisChange}
                >
                  <option aria-label="None" value="" />
                  {diagnoses.map((diagnosis) => {
                    return (
                      <option value={diagnosis.id} key={diagnosis.id}>
                        {diagnosis.diagnosisName}
                      </option>
                    );
                  })}
                </Select>
              </FormControl>

              <NewAppointmentStyles.AddNewTransactionButton
                sx={ButtonStyleOverride}
                disabled={
                  selectedDiagnosis === '' ||
                  selectedDoctor === '' ||
                  selectedPatient === ''
                    ? true
                    : false
                }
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
