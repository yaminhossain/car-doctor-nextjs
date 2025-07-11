import Card from "@/components/Card/Card";
import getServicesData from "@/lib/getServicesData";

const ServicesPage = async () => {
  const data = await getServicesData(0);

  //rating style
  const ratingStyle = {
    display: "none",
  };
//   console.log("Services", data);
  return (
    <div>
      Services page
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((service) => (
          <Card
            key={service._id}
            title={service.title}
            price={service.price}
            image={service.img}
            ratingStyle={ratingStyle}
          ></Card>
        ))}
      </div>
    </div>
  );
};

export default ServicesPage;
