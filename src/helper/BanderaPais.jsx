import { Icon } from "@iconify/react/dist/iconify.js";

// Bandera según el id de la tabla `paises` (la misma que usan la página y el servidor).
// Un id sin bandera (por ejemplo "Otro país") no pinta nada: el nombre se muestra aparte.
const BANDERAS = {
  1: "emojione-v1:flag-for-mexico",
  2: "emojione-v1:flag-for-colombia",
  3: "emojione-v1:flag-for-united-states",
  4: "emojione-v1:flag-for-guatemala",
  6: "emojione-v1:flag-for-el-salvador",
  7: "emojione-v1:flag-for-honduras",
  8: "emojione-v1:flag-for-nicaragua",
  9: "emojione-v1:flag-for-costa-rica",
  10: "emojione-v1:flag-for-panama",
  11: "emojione-v1:flag-for-dominican-republic",
};

const BanderaPais = ({ idPais, width = 24 }) => {
  const icono = BANDERAS[idPais];
  return icono ? <Icon icon={icono} width={width} /> : null;
};

export default BanderaPais;
