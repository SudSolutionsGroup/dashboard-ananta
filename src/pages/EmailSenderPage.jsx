import MasterLayout from "../masterLayout/MasterLayout";
import Breadcrumb from "../components/Breadcrumb";
import EmailSenderLayer from "../components/EmailSenderLayer";

const EmailSenderPage = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <Breadcrumb title='Email' />

        {/* BlankPageLayer */}
        <EmailSenderLayer />
      </MasterLayout>
    </>
  );
};

export default EmailSenderPage;
