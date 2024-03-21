import type { FC } from 'react';
import { useState } from 'react';

import { Divider, Box } from '@mui/material';

import ResultsActionBar from './ResultsActionBar';

interface MailboxResultsProps {
  tag: string;
  toggleSidebar?: () => void;
}

export const MailboxResults: FC<MailboxResultsProps> = (props) => {
  console.log('🚀 ~ props:', props);
  const [selectedMails, setSelectedMails] = useState<string[]>([]);

  const handleDeselectAllMails = (): void => {
    setSelectedMails([]);
  };

  return (
    <Box>
      <ResultsActionBar
        onDeselectAll={handleDeselectAllMails}
        onSelectAll={() => {}}
        selectedMails={selectedMails.length}
        mails={12}
      />
      <Divider />
    </Box>
  );
};
