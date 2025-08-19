import MasterLayout from "../masterLayout/MasterLayout";
import Breadcrumb from "../components/Breadcrumb";
import AnantaLayer from "../components/AnantaLayer";

const AnantaPage = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <Breadcrumb title='Ananta' />

        {/* BlankPageLayer */}
        <AnantaLayer />
      </MasterLayout>
    </>
  );
};

export default AnantaPage;
