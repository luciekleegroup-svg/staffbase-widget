import React from "react"
import {screen, render} from "@testing-library/react"

import {WidgetWidget} from "./widget-widget";

describe("WidgetWidget", () => {
    it("should render the component", () => {
        render(<WidgetWidget contentLanguage="en_US" message="World"/>);

        expect(screen.getByText(/Hello World/)).toBeInTheDocument();
    })
})
