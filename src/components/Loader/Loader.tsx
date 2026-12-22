import css from "./Loader.module.css"

export default function Loader() {
    return (
        <div className={css.loader}>
            <div className={css.spinner}></div>
                <p className={css.title}>Loading tracks...
                </p>
                <p className={css.text}>Please wait while we fetch the best travel trucks for you</p>
        </div>
    )
}