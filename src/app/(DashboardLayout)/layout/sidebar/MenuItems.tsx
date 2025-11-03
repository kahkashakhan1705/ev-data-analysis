import {
  IconAperture,
  IconCopy,
  IconLayoutDashboard,
  IconLogin,
  IconMoodHappy,
  IconTypography,
  IconUserPlus,
} from "@tabler/icons-react";

import { uniqueId } from "lodash";

const Menuitems = [
  {
    navlabel: true,
    subheader: "Home",
  },

  {
    id: uniqueId(),
    title: "Overview",
    icon: IconLayoutDashboard,
    href: "/",
  },
  
 
  {
    id: uniqueId(),
    title: "Geography",
    icon: IconAperture,
    href: "/geography",
  },
  {
    id: uniqueId(),
    title: "Model",
    icon: IconCopy,
    href: "/model",
  },
  {
    id: uniqueId(),
    title: "Data View",
    icon: IconTypography,
    href: "/data",
  },
 
];

export default Menuitems;
