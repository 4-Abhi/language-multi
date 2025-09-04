export const LargeForm = () => {
  const handleTranslateForm = (lang: string) => {
    const currentUrl = "https://livlong.com/";
    const googleUrl = `https://translate.google.com/translate?sl=auto&tl=${lang}&u=${encodeURIComponent(currentUrl)}`;
    window.open(googleUrl, "_blank");
  };

  return (
    <div>
      <h1>Contact Form</h1>

      <div style={{ marginBottom: "1rem" }}>
        <button onClick={() => handleTranslateForm("fr")}>
          Translate to French
        </button>
        <button onClick={() => handleTranslateForm("hi")}>
          Translate to Hindi
        </button>
        <button onClick={() => handleTranslateForm("es")}>
          Translate to Spanish
        </button>
      </div>

      <form>
        <label>
          Name:
          <input type='text' name='name' />
        </label>

        <br />

        <label>
          Email:
          <input type='email' name='email' />
        </label>

        <br />

        <label>
          Message:
          <textarea name='message' />
        </label>

        <br />

        <button type='submit'>Submit</button>
      </form>
    </div>
  );
};
