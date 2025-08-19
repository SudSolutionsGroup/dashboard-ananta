import MasterLayout from "../masterLayout/MasterLayout";
import Breadcrumb from "../components/Breadcrumb";
import GPSLayer from "../components/GPSLayer";

const GPSPage = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <Breadcrumb title='Ananta' />

        {/* BlankPageLayer */}
        <GPSLayer />
      </MasterLayout>
    </>
  );
};

export default GPSPage;
