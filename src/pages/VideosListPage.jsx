import MasterLayout from "../masterLayout/MasterLayout";
import Breadcrumb from "../components/Breadcrumb";
import VideosListLayer from "../components/VideosListLayer";

const VideosListPage = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <Breadcrumb title='Users Grid' />

        {/* UsersListLayer */}
        <VideosListLayer />
      </MasterLayout>
    </>
  );
};

export default VideosListPage;
