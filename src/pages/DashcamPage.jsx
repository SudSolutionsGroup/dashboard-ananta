import MasterLayout from "../masterLayout/MasterLayout";
import Breadcrumb from "../components/Breadcrumb";
import DashcamLayer from "../components/DashcamLayer";

const DashcamPage = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <Breadcrumb title='Ananta' />

        {/* BlankPageLayer */}
        <DashcamLayer />
      </MasterLayout>
    </>
  );
};

export default DashcamPage;
