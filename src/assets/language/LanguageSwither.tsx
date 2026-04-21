import { useTranslation } from "react-i18next";
import { language } from "../../utils/language";

const LanguageSwither = () => {
  const { i18n } = useTranslation();

  const currentLanguage = i18n.language || "ru";

  const changeLanguage = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedLanguage = event.target.value;

    if (selectedLanguage) {
      i18n.changeLanguage(selectedLanguage);
      localStorage.setItem("language", selectedLanguage);
      console.log(selectedLanguage);
    } else {
      console.log("errror langwitch not over");
    }
  };

  return (
    <>
      <div className="">
        <select
          name="status"
          id="language-selelct"
          value={currentLanguage}
          onChange={changeLanguage}
        >
          {language.map(({ title, key }) => (
            <option key={key} value={key}>
              {title}
            </option>
          ))}
        </select>
      </div>
    </>
  );
};

export default LanguageSwither;
