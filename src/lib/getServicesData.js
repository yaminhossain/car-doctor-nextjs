import connectDB, { collectionNames } from "./connectDB";

const getServicesData = async (limit) => {
  const servicesCollection = connectDB(collectionNames.SERVICES);
  const services = await servicesCollection.find().limit(limit).toArray();

  return services;
};
export default getServicesData;
