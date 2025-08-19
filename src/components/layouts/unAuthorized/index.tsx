import useSystemTheme from "../../common/hooks/useSystemTheme";

const UnAuthorizedLayout = ({ children }: { children: React.ReactNode }) => {
  const { themeBgColor } = useSystemTheme();

  return (
    <div className={`min-h-screen flex items-center justify-center font-sans ${themeBgColor}`}>
      {children}
    </div>
  );
};

export default UnAuthorizedLayout;
