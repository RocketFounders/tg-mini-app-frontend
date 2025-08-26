import { useLocation, useNavigate } from 'react-router-dom'
import {ReactNode, useEffect, useState} from 'react'
import { backButton } from '@telegram-apps/sdk-react'
import {Snackbar} from "@telegram-apps/telegram-ui";
import {SnackbarContext, SnackbarState} from "../hooks/useSnackbar.ts";

type SnackbarProps = {
  title: string
  description: string
  isOpen: boolean
}

const ClientsSnackbar = ({ title, description, isOpen }: SnackbarProps) => {
  return (
    <>
      { isOpen &&
        <Snackbar
          onClose={() => { }}
          description={description}
          style={{zIndex: 99, position: 'sticky', width: 'calc(100% - 20px)'}}
        >
          {title}
        </Snackbar>
      }
    </>
  )}

export const Layout = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleBackClick = () => {
      if (location.key !== 'default') {
        navigate(-1);
      }
    };

    if (location.key === 'default') {
      backButton.hide();
    } else {
      backButton.show();
      backButton.onClick(handleBackClick);
    }

    return () => {
      backButton.offClick(handleBackClick);
    };
  }, [navigate, location.pathname]);

  const [snackbar, setSnackbar] = useState<SnackbarState>({
    open: false,
    title: '',
    description: '',
  });

  const showSnackbar = (title: string, description: string) => {
    setSnackbar({ open: true, title, description });

    setTimeout(() => {
      setSnackbar((prev) => ({ ...prev, open: false }));
    }, 5000);
  };

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}
      <ClientsSnackbar
        isOpen={snackbar.open}
        title={snackbar.title}
        description={snackbar.description}
      />
    </SnackbarContext.Provider>
  );
};