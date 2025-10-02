import MobileStepper from '@mui/material/MobileStepper';
import { Box } from '@mui/material';
import { useEffect, useState } from 'react';

export const ProductBanner = ({ images = [] }) => {
  const [activeStep, setActiveStep] = useState(0);
  const maxSteps = images?.length ?? 0;

  // Auto-advance every 3s
  useEffect(() => {
    if (maxSteps <= 1) return;
    const id = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % maxSteps);
    }, 3000);
    return () => clearInterval(id);
  }, [maxSteps]);

  // Guard empty images
  if (!maxSteps) return null;

  return (
    <>
      <Box component="img" sx={{ width: '100%', height: '100%', objectFit: 'contain' }} src={images[activeStep]} alt={'Banner Image'} />
      <div style={{ alignSelf: 'center' }}>
        <MobileStepper steps={maxSteps} position="static" activeStep={activeStep} />
      </div>
    </>
  );
}