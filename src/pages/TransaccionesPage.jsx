import MasterLayout from "../masterLayout/MasterLayout";
import Breadcrumb from "../components/Breadcrumb";
import TransaccionesLayer from "../components/TransaccionesLayer";

const TransaccionesPage = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <Breadcrumb title='Transacciones' />

        {/* BlankPageLayer */}
        <TransaccionesLayer />
      </MasterLayout>
    </>
  );
};

export default TransaccionesPage;
