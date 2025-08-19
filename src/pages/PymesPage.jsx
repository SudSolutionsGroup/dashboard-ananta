import MasterLayout from "../masterLayout/MasterLayout";
import Breadcrumb from "../components/Breadcrumb";
import PymesLayer from "../components/PymesLayer";

const PymesPage = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <Breadcrumb title='Ananta' />

        {/* BlankPageLayer */}
        <PymesLayer />
      </MasterLayout>
    </>
  );
};

export default PymesPage;
