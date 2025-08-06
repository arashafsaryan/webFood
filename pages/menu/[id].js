import { useRouter } from "next/router";
import DetailsPage from "../../components/templates/DetailsPage";

const Details = ({ data }) => {
  const router = useRouter();
  console.log(data);

  if (router.isFallback) {
    return <h2>loading...</h2>;
  }
  return (
    <div>
      <DetailsPage {...data} />
    </div>
  );
};

export default Details;

export async function getStaticPaths() {
  const res = await fetch("https://api-webfood-ten.vercel.app/data");
  const json = await res.json();
  const data = json.slice(0, 10);

  const paths = data.map((food) => ({
    params: { id: food.id.toString() },
  }));
  return {
    paths,
    fallback: true,
  };
}
export async function getStaticProps(context) {
  const {
    params: { id },
  } = context;
  const res = await fetch(`https://api-webfood-ten.vercel.app/data/${id}`);
  const data = await res.json();

  if (!data.id) {
    return {
      notFound: true,
    };
  }
  return {
    props: { data },
  };
}
