import styles from "./MenuPage.module.css";
import Card from "../modules/Card";
const MenuPage = ({ data }) => {
  console.log(data);

  return (
    <div className={styles.container}>
      <h2>menu</h2>
      <div className={styles.subContainer}>
        {data.map((food) => (
          <Card key={food.id} {...food} />
        ))}
      </div>
    </div>
  );
};

export default MenuPage;
