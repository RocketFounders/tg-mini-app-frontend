export const EnvUnsupported = () => {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      flexDirection: 'column'
    }}>
      <h1>Environment not supported</h1>
      <p>This application is only available in Telegram Mini Apps</p>
    </div>
  );
};