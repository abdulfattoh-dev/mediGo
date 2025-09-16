import { memo } from "react";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";
import avatar from "../../../../shared/assets/doctors/Avatar.png";
import specialty from "../../../../shared/assets/doctors/specialty.svg";
import schedule from "../../../../shared/assets/doctors/schedule.svg";
import calendar from "../../../../shared/assets/doctors/calendar.svg";
import document from "../../../../shared/assets/doctors/document.svg";

export const DoctorView = memo(({ doctors }: { doctors: any }) => {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col gap-4">
      {
        doctors?.map((doctor: any) => (
          <div
            key={doctor.id}
            className="shadow-md rounded-md h-[144px] flex items-center justify-between cursor-pointer"
            onClick={() => navigate(`/doctors/${doctor.id}`)}
          >
            <div className="h-full flex gap-5 justify-center">
              <div className="flex items-center pl-5">
                <img src={avatar} alt="" />
              </div>
              <div className="flex flex-col justify-center">
                <h1 className="font-semibold text-[18px]">Dr. Ratul Ahamed</h1>
                <div className="flex gap-3 text-[#475467] pt-1">
                  <div className="flex items-center gap-2">
                    <div>
                      <img src={specialty} alt="" />
                    </div>
                    <span>Heart Specialist</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div>
                      <img src={schedule} alt="" />
                    </div>
                    <span>9:30am - 01:00am BST</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div>
                      <img src={calendar} alt="" />
                    </div>
                    <span>Jun 24, 2021</span>
                  </div>
                </div>
                <div className="flex gap-2 pt-3 pl-1">
                  <div className="mt-[2px]">
                    <img src={document} alt="" />
                  </div>
                  <p className="font-normal text-[12px] text-[#667085] w-[444px]">
                    Infectious Diseases Hub aims to provide up-to-date, essential
                    research and on aspects of microbiology, virology, and
                    parasitology.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 px-5">
              <Button className="bg-[#1067FF]! text-white! h-[48px]! w-[218px]! rounded-md font-semibold! text-[16px]! flex! gap-4! items-center!">
                View Appointment {'>'}
              </Button>
              <Button className="h-[48px]! w-[218px]! rounded-md font-semibold! text-[16px]!">
                Description
              </Button>
            </div>
          </div>
        ))
      }
    </div>
  );
});
