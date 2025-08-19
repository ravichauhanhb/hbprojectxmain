import RegisterComp from "../../features/users/components/Register";
import useSystemTheme from "../../components/common/hooks/useSystemTheme";

function Register() {
  const { themeBgColor } = useSystemTheme();

  return (
    <div
      className={`min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 ${themeBgColor}`}
    >
      <RegisterComp />
    </div>
  );
}

export default Register;
