import { BrowserRouter, Route, Routes } from "react-router-dom";
import BlankPagePage from "./pages/BlankPagePage";
import ClientePage from "./pages/ClientePage";
import AnantaPage from "./pages/AnantaPage";
import RouteScrollToTop from "./helper/RouteScrollToTop";
import EmailSenderPage from "./pages/EmailSenderPage";
import TransaccionesPage from "./pages/TransaccionesPage";
import TransaccionPage from "./pages/TransaccionPage";
import DashcamPage from "./pages/DashcamPage";
import GPSPage from "./pages/GPSPage";
import PymesPage from "./pages/PymesPage";
import SignInPage from "./pages/SignInPage";
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from "./components/PrivateRoute";
import AddUserPage from "./pages/AddUserPage";
import UsersListPage from "./pages/UsersListPage";
import VideosListPage from "./pages/VideosListPage";
import HTMLSenderPage from "./pages/HTMLSenderPage";


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <RouteScrollToTop />
        <Routes>
          <Route exact path='/sign-in' element={<SignInPage />} />
          
          {/* Rutas protegidas */}
          <Route path="/" element={
            <PrivateRoute>
              <BlankPagePage />
            </PrivateRoute>
          } />
          <Route path="/cliente/:id" element={
            <PrivateRoute>
              <ClientePage />
            </PrivateRoute>
          } />
          <Route path="/users-list" element={
            <PrivateRoute>
              <UsersListPage />
            </PrivateRoute>
          } />
          <Route path="/add-user" element={
            <PrivateRoute>
              <AddUserPage />
            </PrivateRoute>
          } />
          <Route path="/ananta" element={
            <PrivateRoute>
              <AnantaPage />
            </PrivateRoute>
          } />
          <Route path="/dashcam" element={
            <PrivateRoute>
              <DashcamPage />
            </PrivateRoute>
          } />
          <Route path="/gps" element={
            <PrivateRoute>
              <GPSPage />
            </PrivateRoute>
          } />
          <Route path="/pymes" element={
            <PrivateRoute>
              <PymesPage />
            </PrivateRoute>
          } />
          <Route path="/email" element={
            <PrivateRoute>
              <EmailSenderPage />
            </PrivateRoute>
          } />
          <Route path="/html-sender" element={
            <PrivateRoute>
              <HTMLSenderPage />
            </PrivateRoute>
          } />
          <Route path="/transacciones" element={
            <PrivateRoute>
              <TransaccionesPage />
            </PrivateRoute>
          } />
          <Route path="/videos-list" element={
            <PrivateRoute>
              <VideosListPage />
            </PrivateRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;