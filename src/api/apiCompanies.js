
import supabaseClient from "@/utils/supabase";
import { supabaseUrl } from "@/utils/supabase";

export async function getCompanies(token) {
  const supabase = supabaseClient(token);

  const { data, error } = await supabase
    .from("companies") // MUST BE TABLE NAME, NOT STORAGE BUCKET NAME
    .select("*");

  if (error) {
    console.error("Error fetching companies:", error);
    return null;
  }

  return data;
}

export async function addNewCompany(token, _, companyData) {
  const supabase = supabaseClient(token);

  const random = Math.floor(Math.random() * 9000);
  const fileName = `logo-${random}-${companyData.name}`;

  // Upload to correct bucket
  const { error: storageError } = await supabase.storage
    .from("company_logo") // bucket name EXACT
    .upload(fileName, companyData.logo); // FIXED: .logo not .ogo

  if (storageError) {
    console.error("Error uploading company Logo:", storageError);
    return null;
  }


  // Generate public URL
  //const logo_url = `${supabaseUrl}/storage/v1/object/public/company_logo/${fileName}`;
  
   const { data: urlData } = supabase
    .storage
    .from("company_logo")
    .getPublicUrl(fileName);

  const logo_url = urlData.publicUrl;

  
  const { data, error } = await supabase
    .from("companies")
    .insert([
      {
        name: companyData.name,
        logo_url,
      },
    ])
    .select();

  if (error) {
    console.error("Error inserting company:", error);
    return null;
  }

  return data;
}


