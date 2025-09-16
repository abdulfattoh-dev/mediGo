import { memo } from "react";
import { NavLink } from "react-router-dom";
import logo from "../../shared/assets/sidebar/Logo.svg";
import dashboard from "../../shared/assets/sidebar/dashboard.svg";
import doctors from "../../shared/assets/sidebar/doctors.svg";
import patients from "../../shared/assets/sidebar/patients.svg";
import settings from "../../shared/assets/sidebar/settings.svg";
import logout from "../../shared/assets/sidebar/logout.svg";

const Sidebar = () => {
  return (
    <div className="w-[276px] h-[901px] shadow-lg rounded-[10px] sticky top-0 left-0 pt-10 px-5">
      <div className="flex justify-center">
        <img src={logo} alt="" />
      </div>
      <ul className="mt-9 text-gray-500 flex flex-col gap-2">
        <li>
          <NavLink
            className={({ isActive }) =>
              `flex gap-3 items-center py-2 px-3 mb-2 rounded-md ${isActive ? "font-semibold text-blue-600 bg-gradient-to-r from-[#dfe2f9] to-[#f3f3fc]" : ""
              }`
            }
            to={"/"}
          >
            <div>
              <img src={dashboard} alt="" />
            </div>
            <span>Dashboard</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) =>
              `flex gap-3 items-center py-2 px-3 mb-2 rounded-md ${isActive ? "font-semibold text-blue-600 bg-gradient-to-r from-[#dfe2f9] to-[#f3f3fc]" : ""
              }`
            }
            to={"/doctors"}
          >
            <div>
              <img src={doctors} alt="" />
            </div>
            <span>Doctors</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) =>
              `flex gap-3 items-center py-2 px-3 mb-2 rounded-md ${isActive ? "font-semibold text-blue-600 bg-gradient-to-r from-[#dfe2f9] to-[#f3f3fc]" : ""
              }`
            }
            to={"/applications"}
          >
            <div>
              <img src={doctors} alt="" />
            </div>
            <span>Applications</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) =>
              `flex gap-3 items-center py-2 px-3 mb-2 rounded-md ${isActive ? "font-semibold text-blue-600 bg-gradient-to-r from-[#dfe2f9] to-[#f3f3fc]" : ""
              }`
            }
            to={"/patients"}
          >
            <div>
              <img src={patients} alt="" />
            </div>
            <span>Patients</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) =>
              `flex gap-3 items-center py-2 px-3 mb-2 rounded-md ${isActive ? "font-semibold text-blue-600 bg-gradient-to-r from-[#dfe2f9] to-[#f3f3fc]" : ""
              }`
            }
            to={"/admins"}
          >
            <div>
              <img src={patients} alt="" />
            </div>
            <span>Admins</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) =>
              `flex gap-3 items-center py-2 px-3 mb-2 rounded-md ${isActive ? "font-semibold text-blue-600 bg-gradient-to-r from-[#dfe2f9] to-[#f3f3fc]" : ""
              }`
            }
            to={"/settings"}
          >
            <div>
              <img src={settings} alt="" />
            </div>
            <span>Settings</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) =>
              `flex gap-3 items-center py-2 px-3 mb-2 rounded-md ${isActive ? "font-semibold text-blue-600 bg-gradient-to-r from-[#dfe2f9] to-[#f3f3fc]" : ""
              }`
            }
            to={"/logout"}
          >
            <div>
              <img src={logout} alt="" />
            </div>
            <span>Log out</span>
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default memo(Sidebar);
