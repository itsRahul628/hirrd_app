import supabaseClient, { supabaseUrl } from "@/utils/supabase";

export async function applyToJob(token, _, jobData) {
  const supabase =  supabaseClient(token); // ✅ added await

  const random = Math.floor(Math.random() * 9000);
  const fileName = `resume-${random}-${jobData.candidate_id}`;

  const { error: storageError } = await supabase.storage
    .from("resumes")
    .upload(fileName, jobData.resume);

  if (storageError) {
    console.error("Error uploading Resume:", storageError); // ✅ fix variable name
    return null;
  }

  const resume = `${supabaseUrl}/storage/v1/object/public/resumes/${fileName}`;

  const { data, error } = await supabase
    .from("application")
    .insert([{ ...jobData, resume }])
    .select();

  if (error) {
    console.error("Error submitting application:", error);
    return null;
  }

  return data;
}

export async function updateApplicationStatus(token, { application_id, status }) {
  const supabase =  supabaseClient(token); // ✅ added await

  const { data, error } = await supabase
    .from("application") // ✅ correct table
    .update({ status })
    .eq("id", application_id)
    .select();

  if (error || !data) {
    console.error("Error Updating Application Status:", error);
    throw error;
  }

  return data;
}

export async function getApplications(token, {user_id}) {
  const supabase =  supabaseClient(token); // ✅ added await

  const { data, error } = await supabase
    .from("application") // ✅ correct table
    .select("*, job:jobs(title, company:companies(name))")
    .eq("candidate_id", user_id)

  if (error) {
    console.error("Error Fetching Application:", error);
    throw error;
  }

  return data;
}


export async function addNewCompany(token, _, companyData) {
  const supabase = await useSupabaseWithToken(token);

  const random = Math.floor(Math.random() * 9000);
  const fileName = `logo-${random}-${companyData.name}`;

  const { error: storageError } = await supabase.storage
    .from("company_logo")
    .upload(fileName, companyData.logo);

  if (storageError) {
    console.error("Error uploading company Logo:", storageError);
    return null;
  }

  const { data: urlData } = supabase
    .storage
    .from("company_logo")
    .getPublicUrl(fileName);

  const logo_url = urlData.publicUrl;

  const { data, error } = await supabase
    .from("companies")
    .insert([{ name: companyData.name, logo_url }])
    .select();

  if (error) {
    console.error("Error inserting company:", error);
    return null;
  }

  return data;
}
