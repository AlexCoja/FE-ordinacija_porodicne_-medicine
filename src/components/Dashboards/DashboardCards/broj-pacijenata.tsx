import {
  Card,
  CardContent,
  Box,
  Typography,
  styled,
  useTheme
} from '@mui/material';

import AssignmentTurnedInTwoToneIcon from '@mui/icons-material/AssignmentTurnedInTwoTone';
import { Chart } from '@/components/ThemeComponents/Chart';
import type { ApexOptions } from 'apexcharts';
import { useQuery } from '@apollo/client';
import DOHVATI_LISTU_DOKTORA from '@/graphql/queries/dohvatiListuDoktora';
import DOHVATI_LISTU_PACIJENATA from '@/graphql/queries/dohvatiListuPacijenata';

const IconWrapper = styled('div')(
  ({ theme }) => `
            color:  ${theme.colors.primary.light};
            display: flex;
            align-items: center;
            justify-content: flex-end;
            
            .MuiSvgIcon-fontSizeMedium {
              font-size: ${theme.typography.pxToRem(55)};
            }
      `
);

const CardWrapper = styled(Card)(
  () => `
              position: relative;
              min-height: 380px;
              padding: 0;
              overflow: hidden;
      `
);

const ChartWrapper = styled('div')(
  ({ theme }) => `
              position: absolute;
              bottom: ${theme.spacing(3)};
              left: 0;
              bottom: 0;
              right: 0;
              height: 200px;
      `
);

const TypographyWrapper = styled(Typography)(
  ({ theme }) => `
            font-size: ${theme.typography.pxToRem(45)};
      `
);

const BottomWrapper = styled(Box)(
  ({ theme }) => `
            position: absolute;
            bottom: ${theme.spacing(2)};
            left: 0;
            right: 0;
            padding: 0 ${theme.spacing(3)};
      `
);

function BrojPacijenata() {
  const theme = useTheme();

  const { data: listaPacijenata } = useQuery(DOHVATI_LISTU_PACIJENATA, {
    fetchPolicy: 'no-cache'
  });

  const chartOptions: ApexOptions = {
    chart: {
      background: 'transparent',
      toolbar: {
        show: false
      },
      sparkline: {
        enabled: true
      },
      zoom: {
        enabled: false
      }
    },
    colors: [theme.colors.secondary.main],
    dataLabels: {
      enabled: false
    },
    theme: {
      mode: theme.palette.mode
    },
    stroke: {
      show: true,
      colors: [theme.colors.secondary.main],
      curve: 'straight',
      width: 2
    },
    legend: {
      show: false
    },
    labels: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec'
    ],
    xaxis: {
      labels: {
        show: false
      },
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      }
    },
    yaxis: {
      show: false,
      min: 0
    },
    fill: {
      gradient: {
        shade: 'light',
        type: 'vertical',
        shadeIntensity: 0.3,
        inverseColors: false,
        opacityFrom: 0.6,
        opacityTo: 0,
        stops: [0, 100]
      }
    },
    grid: {
      padding: {
        right: 1,
        left: 1
      }
    },
    markers: {
      size: 0,
      hover: {
        size: 0
      }
    },
    tooltip: {
      fixed: {
        enabled: true,
        position: 'topRight',
        offsetX: -15,
        offsetY: -15
      },
      theme: theme.palette.mode === 'dark' ? 'light' : 'dark',
      onDatasetHover: {
        highlightDataSeries: false
      },
      x: {
        show: false
      },
      marker: {
        show: false
      }
    }
  };
  const chartData = [
    {
      name: 'Broj pacijenata u ambulanti',
      data: [121, 133, 33, 28, 40, 131, 126, 17, 10, 114, 225, 222]
    }
  ];

  return (
    <CardWrapper>
      <CardContent
        sx={{
          p: 3
        }}
      >
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          sx={{
            pb: 2
          }}
        >
          <Typography
            variant="h3"
            sx={{
              width: 400,
              lineHeight: 1.4
            }}
          >
            {'Ukupan broj pacijenata u ambulanti'}
          </Typography>
          <IconWrapper>
            <AssignmentTurnedInTwoToneIcon />
          </IconWrapper>
        </Box>
      </CardContent>
      <BottomWrapper
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          pt: 2
        }}
      >
        <TypographyWrapper variant="h1">
          {listaPacijenata?.listaSvihPacijenata.length}
        </TypographyWrapper>
      </BottomWrapper>
      <ChartWrapper>
        <Chart
          options={chartOptions}
          series={chartData}
          type="area"
          height={'100%'}
        />
      </ChartWrapper>
    </CardWrapper>
  );
}

export default BrojPacijenata;
