'use client';

import { useState } from 'react';
import {
  Section,
  Button,
  AvatarWrapper,
  AvatarCircle,
  AvatarImg,
  AvatarOverlay,
  Row,
  Label,
  IconMailbox,
} from './styled';

const CONTACT_EMAIL = 'aanragil@gmail.com';
const MAIL_SUBJECT  = 'Project Inquiry';

type ProjectButtonProps = {
  fullWidth?: boolean;
};

export const ProjectButton = ({ fullWidth = false }: ProjectButtonProps) => {
  const [active, setActive] = useState(false);

  const handleClick = () => {
    setActive(true);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(MAIL_SUBJECT)}`;

    // Reset visual state setelah 2 detik
    setTimeout(() => setActive(false), 2000);
  };

  return (
    <Section $fullWidth={fullWidth}>
      <Button
        $status={!active}
        $fullWidth={fullWidth}
        type="button"
        onClick={handleClick}
        aria-label="Start a project - opens email client"
      >
        <AvatarWrapper>
          <AvatarCircle />
          <AvatarImg />
          <AvatarOverlay />
        </AvatarWrapper>
        <Row $fullWidth={fullWidth}>
          <Label $status={!active} $fullWidth={fullWidth}>
            {active ? 'Opening...' : 'Start a project'}
          </Label>
          <IconMailbox $status={!active} />
        </Row>
      </Button>
    </Section>
  );
};

export default ProjectButton;
