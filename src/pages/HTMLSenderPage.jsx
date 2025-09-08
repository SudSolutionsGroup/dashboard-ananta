import MasterLayout from "../masterLayout/MasterLayout";
import Breadcrumb from "../components/Breadcrumb";
import HTMLSenderLayer from "../components/HTMLSenderLayer";

const HTMLSenderPage = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <Breadcrumb title='Ananta' />

        {/* BlankPageLayer */}
        <HTMLSenderLayer />
      </MasterLayout>
    </>
  );
};

export default HTMLSenderPage;
