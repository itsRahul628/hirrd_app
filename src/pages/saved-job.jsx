
import { useEffect } from "react";
import { getSavedJobs } from "@/api/apijobs";
import { useUser } from "@clerk/clerk-react";
import { BarLoader } from "react-spinners";
import useFetch from "@/hooks/use-fetch";
import JobCard from "@/components/ui/job-card";

const SaveJob = () => {
  const { isLoaded } = useUser();

  const {
    loading: loadingSavedJobs,
    data: SavedJobs,
    fn: fnSavedJobs,
  } = useFetch(getSavedJobs);

  useEffect(() => {
    if (isLoaded) fnSavedJobs();
  }, [isLoaded]);

  if (!isLoaded || loadingSavedJobs) {
    return <BarLoader className="mb-4" width={"100%"} color="#36d7b7" />;
  }

  return (
    <div>
      <h1 className="gradient-title font-extrabold text-6xl sm:text-7xl text-center pb-8 ">
        SaveJob
      </h1>

      {loadingSavedJobs === false && (
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 mx-9">
          {SavedJobs?.length ? (
            SavedJobs.map((saved) => (
              <JobCard key={saved.id} job={saved?.job} savedInit={true} 
              onJobSaved={fnSavedJobs}/>
            ))
          ) : (
            <div>No saved Jobs found</div>
          )}
        </div>
      )}
    </div>
  );
};

export default SaveJob;
