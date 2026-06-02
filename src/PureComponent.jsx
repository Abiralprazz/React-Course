let count = 0;

export default function PureComponent() {
    {/* impure component*/ }
    const Glass = () => {
        count = count + 1;
        return (
            <h1>You have {count} guest and you need {count} glass of juice </h1>

        )
    }

    {/* pure component */ }
    const Cup = ({ count2 }) => {
        return (
            <h1>You have {count2} guest and you need {count2} cup of Tea </h1>

        )
    }

    return (
        <div>
            <h1>Impure Component Example</h1>
            <Glass />
            <Glass />
            <Glass /> <br /><br /><br />

            <h1>Pure component example</h1>
            <Cup count2={1} />
            <Cup count2={2} />
            <Cup count2={3} />


        </div>
    )
}