import styled from 'styled-components';

const fig = {
  blueDark: '#072C3D',
  cyan: '#60C9DA',
  cyanBorder: '#BBE4EC',
  textMuted: '#A7B1B9',
  textDark: '#03171F',
  white: '#FFFFFF',
    statusBlue: '#3A7A90',

};

export const PageWrapper = styled.div`
  font-family: 'Outfit', system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 32px 24px 56px;

  /* lock content to Figma grid width but keep responsive */
  > * {
    max-width: 1085px; /* Figma content width for the row */
    margin-inline: auto;
    width: 100%;
  }

  @media (max-width: 1200px) {
    padding: 24px 16px 40px;
  }
`;

/* Top bar: Back pill + Title (“Order Details”) */
export const TopBar = styled.header`
  display: flex;
  align-items: center;
  gap: 16px;
  /* Figma top = 120px */
  flex-wrap: wrap;
`;

export const BackPill = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 39px;
  padding: 9px 20px 10px;
  border: 1px solid ${fig.cyan};
  border-radius: 100px;
  background: transparent;
  color: ${fig.textDark};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 16px;
  line-height: 20px;
  cursor: pointer;
`;

export const PageTitle = styled.h1`
  margin: 0;
  color: ${fig.blueDark};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 30px;
  line-height: 120%;
`;

/* Summary strip (the 5 columns) */
export const SummaryRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  padding-bottom: 30px;
  border-bottom: 1px solid ${fig.cyanBorder};
`;

export const InfoCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 217px; /* Figma width for details page */
  min-width: 180px;
  flex: 1 1 0;
`;

export const Label = styled.span`
  color: ${fig.textMuted};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;
  line-height: 120%;
`;

export const Value = styled.span<{ muted?: boolean; danger?: boolean }>`
  color: ${({ danger }) => (danger ? '#684E4E' : fig.blueDark)};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;
  line-height: 120%;
`;

/* Main 2-column layout: left products + right summary card */
export const MainGrid = styled.main`
  display: grid;
  grid-template-columns: 1fr 322px; /* Right card = 322px in Figma */
  gap: 40px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled.div`
  background: ${fig.white};
  border-radius: 20px; /* Figma */
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    height: fit-content;
    min-height:300px;
  @media (max-width: 480px) {
    padding: 16px;
  }
`;

/* Products card */
export const CardTitle = styled.h3`
  margin: 0 0 16px 0;
  padding-bottom: 16px;
  border-bottom: 1px solid ${fig.cyanBorder};

  color: ${fig.blueDark};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;
  line-height: 120%;
`;

export const ProductList = styled.div`
  display: flex;
  flex-direction: column;
`;

/* Right summary card */
export const SummaryCardTitle = styled(CardTitle)``;

export const Divider = styled.hr`
  width: 100%;
  height: 0;
  border: none;
  border-top: 1px solid ${fig.cyanBorder};
  margin: 16px 0;
`;

export const PriceRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: ${fig.textMuted};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 14px;
  line-height: 120%;

  span:last-child {
    color: ${fig.blueDark};
  }
`;

export const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
  color: ${fig.blueDark};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;
  line-height: 120%;
`;

export const SmallNote = styled.p`
  margin: 12px 0 0 0;
  color: ${fig.textMuted};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 14px;
  line-height: 120%;
`;

/* Pills */
export const PrimaryPill = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 39px;
  padding: 9px 20px 10px;
  width:150px;
  border-radius: 100px;
  background: ${fig.cyan};
  border: 1px solid ${fig.cyan};
  color: ${fig.textDark};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 16px;
  line-height: 20px;
  cursor: pointer;
`;

export const SidebarActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 16px;
`;

/* Addresses grid (two white cards) */
export const AddressGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  margin-top:20px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const AddressText = styled.div`
  color: ${fig.blueDark};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 14px;
  line-height: 120%;
`;

const theme = {
    colors: {
        primary: '#007BFF',
        primaryDark: '#1F2937',
        text: '#374151',
        textGrey: '#6B7280',
        background: '#F9FAFB',
        white: '#FFFFFF',
        borderColor: '#E5E7EB',
        success: '#10B981',
        warning: '#F59E0B',
    },
    spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
    },
    shadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    borderRadius: '12px',
};


export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: ${theme.spacing.md};
  padding-bottom: ${theme.spacing.lg};
  border-bottom: 1px solid ${theme.colors.borderColor};

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start; // Align items to the start
    gap: ${theme.spacing.lg};
  }
`;

export const HeaderContent = styled.div`
    display: flex;
    align-items: center;
    gap: ${theme.spacing.md};
`;

export const HeaderTitle = styled.h1`
  font-size: 1.75rem;
  font-weight: 700;
  color: ${theme.colors.primaryDark};
  margin: 0;

  @media (max-width: 480px) {
    font-size: 1.5rem;
  }
`;

export const BackButton = styled.button`
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    border: 1px solid ${theme.colors.borderColor};
    background-color: ${theme.colors.white};
    color: ${theme.colors.text};
    font-weight: 600;
    font-size: 0.9rem;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
        border-color: ${theme.colors.primary};
        color: ${theme.colors.primary};
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    }
`;

export const ActionsContainer = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  
  @media (max-width: 768px) {
    width: 100%; // Take full width to align buttons
  }
`;

export const SecondaryActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: 8px;
  border: 1px solid ${theme.colors.borderColor};
  background-color: transparent;
  color: ${theme.colors.textGrey};
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${theme.colors.primaryDark};
    color: ${theme.colors.primaryDark};
  }
`;


export const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

export const RightColumn = styled.aside`
  position: sticky;
  top: ${theme.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
  
  @media (max-width: 1024px) {
    position: static;
  }
`;

export const AddressDetails = styled.div`
  line-height: 1.6;
  font-size: 0.9rem;
  color: ${theme.colors.text};
`;

export const PriceDetails = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.sm};
    margin-bottom: ${theme.spacing.md};
    padding-bottom:15px;
      border-bottom: 1px solid ${fig.cyanBorder};

`;

export const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: ${theme.spacing.lg};
  width: 100%;
  padding: ${theme.spacing.lg};
  background-color: ${theme.colors.white};
  border-radius: ${theme.borderRadius};
  box-shadow: ${theme.shadow};

  @media (max-width: 480px) {
    padding: ${theme.spacing.md};
  }
`;

export const SummaryItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

export const SummaryLabel = styled.span`
  font-size: 0.75rem;
  color: ${theme.colors.textGrey};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 500;
`;

export const SummaryValue = styled.span`
  font-size: 1.05rem;
  font-weight: 600;
  color: ${theme.colors.primaryDark};
  word-break: break-word;

  &.status {
    font-weight: bold;
  }
`;


export const PrimaryActionButton = styled.button`
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    border-radius: 8px;
    border: none;
    background-color: ${theme.colors.primary};
    color: ${theme.colors.white};
    font-weight: 600;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover:not(:disabled) {
        filter: brightness(1.1);
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 123, 255, 0.2);
    }
    
    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
`;

export const AdyenWrapper = styled.div`
    margin-top: ${theme.spacing.lg};
    padding-top: ${theme.spacing.lg};
    max-width: 350px;
        border-top: 1px solid ${theme.colors.borderColor};
`;

export const StatusMessage = styled.p`
    text-align: center;
    padding: ${theme.spacing.xl};
    font-size: 1.1rem;
    color: ${theme.colors.textGrey};
`;
/* Summary row for subscription (same measurements as order details) */
export const SubSummaryRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  padding-bottom: 30px;
  border-bottom: 1px solid ${fig.cyanBorder};
  max-width: 1085px;
  margin-inline: auto;
`;

export const SubInfoCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 217px;
  min-width: 180px;
  flex: 1 1 0;
`;

export const SubLabel = styled.span`
  color: ${fig.textMuted};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;
  line-height: 120%;
`;

export const SubValue = styled.span<{ status?: boolean }>`
  color: ${({ status }) => (status ? fig.statusBlue : fig.blueDark)};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;
  line-height: 120%;
`;

/* Outline cyan pill (Back / Pause / Skip / Change Payment) */
export const OutlinePillT = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 39px;
  width:240px;
  padding: 9px 20px 10px;
  border: 1px solid ${fig.cyan};
  border-radius: 100px;
  background: transparent;
  color: ${fig.statusBlue}; /* Figma uses #3A7A90 text for these */
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 16px;
  line-height: 20px;
  cursor: pointer;
`;

/* Filled cyan pill (if needed elsewhere) */
export const PrimaryPillT = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 39px;
  padding: 9px 20px 10px;
  border-radius: 100px;
  background: ${fig.cyan};
  border: 1px solid ${fig.cyan};
  color: ${fig.textDark};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 16px;
  line-height: 20px;
  cursor: pointer;
`;

/* Cyan underline link (Edit, Update, Edit Date) */
export const CyanLink = styled.button`
  background: none;
  border: none;
  padding: 0;
  color: ${fig.cyan};
  text-decoration: underline;
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 14px;
  line-height: 120%;
  cursor: pointer;
`;

/* Right card top actions row (Pause / Skip) */
export const RightActionsRow = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 16px;
  flex-wrap: wrap;
`;

/* Product tile container colors */
export const ProductTile = styled.div`
  display: grid;
  grid-template-columns: 150px 1fr auto;
  gap: 24px;
  align-items: start;
  padding: 16px 0;
  border-bottom: 1px solid ${fig.cyanBorder};
  &:last-child { border-bottom: none; }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ProductImageTile = styled.div`
  width: 150px;
  height: 150px;
  border-radius: 5px;
  background: #ECFAFA; /* Figma */
  display: flex;
  align-items: center;
  justify-content: center;

  img { width: 110px; height: 110px; object-fit: contain; }
`;

export const MetaMuted = styled.span`
  color: ${fig.textMuted};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 14px;
  line-height: 120%;
`;

export const MetaValue = styled.span`
  color: ${fig.blueDark};
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 14px;
  line-height: 120%;
`;