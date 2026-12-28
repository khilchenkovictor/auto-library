import './page-frame.scss';

function PageFrame({ title, action, children }) {
    return (
        <div className="container page-frame">
            <div className="content page-frame__content">
                <div className="page-frame__header">
                    <h1 className="page-frame__title">
                        {title}
                    </h1>
                    {action}
                </div>
                {children}
            </div>
        </div>
    );
}

export default PageFrame;
