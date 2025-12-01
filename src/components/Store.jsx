import React from "react";
import { CardsView } from "./CardsView";
import { ListView } from "./ListView";
import { IconSwitch } from "./IconSwitch";
import { products } from "../products";

export class Store extends React.Component {
  constructor() {
    super();
    this.state = { view: "view_module" };

    this.products = products;
  }

  render() {
    return (
      <>
        <IconSwitch
          icon={this.state.view}
          onSwitch={(icon) => this.setState({ view: icon })}
        />
        {this.state.view === "view_module" ? (
          <CardsView products={this.products} />
        ) : (
          <ListView products={this.products} />
        )}
      </>
    );
  }
}
