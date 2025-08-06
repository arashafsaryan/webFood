import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/router";
import styles from "./CategoriesPage.module.css";
import Card from "../modules/Card";

const CategoriesPage = ({ allData }) => {
  const router = useRouter();
  const [query, setQuery] = useState({ difficulty: "", time: "" });
  useEffect(() => {
    // مقدار اولیه برای query وقتی از URL خوانده می‌شه
    if (router.query) {
      setQuery({
        difficulty: router.query.difficulty || "",
        time: router.query.time || "",
      });
    }
  }, [router.query]);

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setQuery((prev) => ({ ...prev, [name]: value }));
  };

  const searchHandler = () => {
    const newQuery = {};
    if (query.difficulty) newQuery.difficulty = query.difficulty;
    if (query.time) newQuery.time = query.time;

    router.push({
      pathname: "/categories",
      query: newQuery,
    });
  };

  // فیلتر کلاینتی داده‌ها بر اساس query
  const filteredData = useMemo(() => {
    let result = allData;

    if (router.query.difficulty) {
      result = result.filter((item) =>
        item.details.some(
          (detail) =>
            detail.Difficulty &&
            detail.Difficulty.toLowerCase() === router.query.difficulty
        )
      );
    }

    if (router.query.time) {
      result = result.filter((item) =>
        item.details.some((detail) => {
          const timeValue =
            detail["Preparation Time"] || detail["Cooking Time"];
          if (!timeValue) return false;

          const minutes = parseInt(timeValue);
          if (isNaN(minutes)) return false;

          if (router.query.time === "less") return minutes < 30;
          if (router.query.time === "more") return minutes >= 30;
          return true;
        })
      );
    }

    console.log(result);

    return result;
  }, [router.query, allData]);

  const noFilters = !router.query.difficulty && !router.query.time;

  return (
    <div className={styles.container}>
      <h2>Categories</h2>
      <div className={styles.subContainer}>
        <div className={styles.select}>
          <select
            value={query.difficulty}
            name="difficulty"
            onChange={changeHandler}
          >
            <option value="">Difficulty</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          <select value={query.time} name="time" onChange={changeHandler}>
            <option value="">Cooking Time</option>
            <option value="less">less than 30 min</option>
            <option value="more">more than 30 min</option>
          </select>

          <button onClick={searchHandler}>Search</button>
        </div>
      </div>

      {/* نمایش پیام‌ها یا داده‌ها */}
      <div className={styles.cards}>
        {noFilters ? (
          <img src="/images/search.png" alt="Category" />
        ) : filteredData.length === 0 ? (
          <p>نتیجه‌ای مطابق فیلتر شما یافت نشد.</p>
        ) : (
          filteredData.map((item) => <Card key={item.id} {...item} />)
        )}
      </div>
    </div>
  );
};

export default CategoriesPage;
