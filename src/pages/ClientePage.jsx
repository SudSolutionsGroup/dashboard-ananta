import MasterLayout from "../masterLayout/MasterLayout";
import Breadcrumb from "../components/Breadcrumb";
import ClienteLayer from "../components/ClienteLayer";

const ClientePage = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <Breadcrumb title='Cliente' />

        {/* BlankPageLayer */}
        <ClienteLayer />
      </MasterLayout>
    </>
  );
};

export default ClientePage;
