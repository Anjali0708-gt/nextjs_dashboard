import Form from "../measurement_component/Measurement_form";

export default async function AddMeasurement({ params }) {
  const { id } = await params;

  return <Form customer_id={id} />;
}