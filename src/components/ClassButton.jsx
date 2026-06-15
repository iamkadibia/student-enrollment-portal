import React from "react";

class ClassButton extends React.Component {
  render() {
    const { title, onClick, className = "" } = this.props;

    // Class components use lifecycle + this.props
    return (
      <button className={className} onClick={onClick}>
        {title}
      </button>
    );
  }
}

export default ClassButton;

// One difference between function and class component

// ******FUNCTIONAL COMPONENT*****
// Functional component is a javascript function.
// It makes use of hook(useState and useEffect). You can distructure while
// declaring the function.

// *****CLASS COMPONENT******
// Class component is a Javascript class that uses this.useState and this.useEffect.
// Distructuring is done inside render
