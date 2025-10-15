import React from "react";

const TabItem = props => {

    const { tabDetails, clickTabItem, isActive } = props
    const { tabId, displayText } = tabDetails

    const onClickTabItem = () => {
        clickTabItem(tabId)
    }

    const activeTabBtnClassName = isActive ? 'active-tab-btn' : ''

    return ( 
        <div>
            <button
                type="button"
                className={`btn btn-primary img-fluid ${activeTabBtnClassName}`}
                onClick={onClickTabItem}
            >
                {displayText}
            </button>
        </div>
    )
}

export default TabItem