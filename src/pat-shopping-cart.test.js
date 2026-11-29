import Pattern from "./pat-shopping-cart";
import events from "@patternslib/patternslib/src/core/events";
import registry from "@patternslib/patternslib/src/core/registry";
import utils from "@patternslib/patternslib/src/core/utils";

const init_all = async () => {
    const instances = [...document.querySelectorAll(".pat-shopping-cart")].map(
        (el) => new Pattern(el),
    );
    await Promise.all(instances.map((instance) => events.await_pattern_init(instance)));
    return instances;
};

describe("pat-shopping-cart", () => {
    afterEach(() => {
        document.body.innerHTML = "";
        window.localStorage.clear();
    });

    it("is initialized correctly", async () => {
        document.body.innerHTML = `
            <ul>
              <li
                class="pat-shopping-cart"
                data-pat-shopping-cart="id: 18cc5d165ca34709ad4fccbe496fa155"
              >
                1
              </li>
              <li
                class="pat-shopping-cart"
                data-pat-shopping-cart="id: 56097ab0afce4aa5846a80773228cc7e"
              >
                2
              </li>
              <li
                class="pat-shopping-cart"
                data-pat-shopping-cart="id: 76774c2217a44e2bb47971de51d02bfb"
              >
                3
              </li>
            </ul>
            <div
              class="pat-shopping-cart"
              data-pat-shopping-cart="action: /download-zip"
            >
              Download as zip
            </div>
            <div class="pat-shopping-cart" data-pat-shopping-cart="action: /send-email">
              Send as email
            </div>
            <div class="pat-shopping-cart" data-pat-shopping-cart="action: empty">
              Empty cart
            </div>
        `;

        await init_all();

        const items = document.querySelectorAll("li");
        const actions = document.querySelectorAll("div");

        expect(items[0].classList.contains("in-cart")).toBe(false);
        expect(items[1].classList.contains("in-cart")).toBe(false);
        expect(items[2].classList.contains("in-cart")).toBe(false);

        expect(actions[0].classList.contains("is-empty")).toBe(true);
        expect(actions[1].classList.contains("is-empty")).toBe(true);
        expect(actions[2].classList.contains("is-empty")).toBe(true);

        items[1].click();

        expect(items[0].classList.contains("in-cart")).toBe(false);
        expect(items[1].classList.contains("in-cart")).toBe(true);
        expect(items[2].classList.contains("in-cart")).toBe(false);

        expect(actions[0].classList.contains("has-items")).toBe(true);
        expect(actions[1].classList.contains("has-items")).toBe(true);
        expect(actions[2].classList.contains("has-items")).toBe(true);

        // Click again to remove the item from the cart.
        items[1].click();
        expect(items[1].classList.contains("in-cart")).toBe(false);
        expect(actions[0].classList.contains("is-empty")).toBe(true);
        expect(window.localStorage.getItem("pat-shopping-cart:cart")).toBe(null);
    });

    it("is initialized via the registry", async () => {
        document.body.innerHTML = `
            <a class="pat-shopping-cart" data-pat-shopping-cart="id: one">1</a>
        `;
        registry.scan(document.body);
        await utils.timeout(1);

        const item = document.querySelector("a");
        expect(item["pattern-shopping-cart"]).toBeInstanceOf(Pattern);

        item.click();
        expect(item.classList.contains("in-cart")).toBe(true);
    });

    it("restores the state from the storage", async () => {
        window.localStorage.setItem("pat-shopping-cart:cart", JSON.stringify(["two"]));
        document.body.innerHTML = `
            <a class="pat-shopping-cart" data-pat-shopping-cart="id: one">1</a>
            <a class="pat-shopping-cart" data-pat-shopping-cart="id: two">2</a>
            <button class="pat-shopping-cart" data-pat-shopping-cart="action: empty">
              Empty cart
            </button>
        `;
        await init_all();

        const items = document.querySelectorAll("a");
        const action = document.querySelector("button");

        expect(items[0].classList.contains("in-cart")).toBe(false);
        expect(items[1].classList.contains("in-cart")).toBe(true);
        expect(action.classList.contains("has-items")).toBe(true);
        expect(action.hasAttribute("disabled")).toBe(false);
    });

    it("empties the cart", async () => {
        document.body.innerHTML = `
            <a class="pat-shopping-cart" data-pat-shopping-cart="id: one">1</a>
            <a class="pat-shopping-cart" data-pat-shopping-cart="id: two">2</a>
            <a class="pat-shopping-cart" data-pat-shopping-cart="id: three">3</a>
            <button class="pat-shopping-cart" data-pat-shopping-cart="action: empty">
              Empty cart
            </button>
        `;
        await init_all();

        const items = document.querySelectorAll("a");
        const action = document.querySelector("button");

        items[0].click();
        items[1].click();
        items[2].click();
        expect(
            JSON.parse(window.localStorage.getItem("pat-shopping-cart:cart")),
        ).toEqual(["one", "two", "three"]);

        action.click();

        expect(window.localStorage.getItem("pat-shopping-cart:cart")).toBe(null);
        expect(document.querySelectorAll(".in-cart").length).toBe(0);
        expect(action.classList.contains("is-empty")).toBe(true);
        expect(action.classList.contains("has-items")).toBe(false);
    });

    it("follows the checked state of checkboxes", async () => {
        document.body.innerHTML = `
            <input type="checkbox" class="pat-shopping-cart" data-pat-shopping-cart="id: one" />
            <input type="checkbox" class="pat-shopping-cart" data-pat-shopping-cart="id: two" />
            <button class="pat-shopping-cart" data-pat-shopping-cart="action: empty">
              Empty cart
            </button>
        `;
        await init_all();

        const checkboxes = document.querySelectorAll("input");
        const action = document.querySelector("button");

        checkboxes[0].click();
        expect(checkboxes[0].checked).toBe(true);
        expect(checkboxes[0].classList.contains("in-cart")).toBe(true);
        expect(action.classList.contains("has-items")).toBe(true);

        checkboxes[1].click();
        expect(
            JSON.parse(window.localStorage.getItem("pat-shopping-cart:cart")),
        ).toEqual(["one", "two"]);

        checkboxes[1].click();
        expect(checkboxes[1].checked).toBe(false);
        expect(checkboxes[1].classList.contains("in-cart")).toBe(false);
        expect(
            JSON.parse(window.localStorage.getItem("pat-shopping-cart:cart")),
        ).toEqual(["one"]);

        checkboxes[1].click();

        // Emptying the cart unchecks the checkboxes and does not re-add them
        // to the cart.
        action.click();
        expect(checkboxes[0].checked).toBe(false);
        expect(checkboxes[1].checked).toBe(false);
        expect(checkboxes[0].classList.contains("in-cart")).toBe(false);
        expect(checkboxes[1].classList.contains("in-cart")).toBe(false);
        expect(action.classList.contains("is-empty")).toBe(true);
        expect(action.classList.contains("has-items")).toBe(false);
        expect(window.localStorage.getItem("pat-shopping-cart:cart")).toBe(null);
    });

    it("checks checkboxes which are in the cart on initialization", async () => {
        window.localStorage.setItem("pat-shopping-cart:cart", JSON.stringify(["one"]));
        document.body.innerHTML = `
            <input type="checkbox" class="pat-shopping-cart" data-pat-shopping-cart="id: one" />
        `;
        await init_all();

        const checkbox = document.querySelector("input");
        expect(checkbox.checked).toBe(true);
        expect(checkbox.classList.contains("in-cart")).toBe(true);
    });

    it("sets the checked class on the label of checkboxes in the cart", async () => {
        window.localStorage.setItem("pat-shopping-cart:cart", JSON.stringify(["one"]));
        document.body.innerHTML = `
            <div class="wrapper">
              <label class="unchecked">
                <input type="checkbox" class="pat-shopping-cart" data-pat-shopping-cart="id: one" />
              </label>
            </div>
        `;
        await init_all();

        const label = document.querySelector("label");
        expect(label.classList.contains("checked")).toBe(true);
        expect(label.classList.contains("unchecked")).toBe(false);
        // Only the label, not every ancestor.
        expect(document.querySelector(".wrapper").classList.contains("checked")).toBe(
            false,
        );
        expect(document.body.classList.contains("checked")).toBe(false);
    });

    it("disables the action buttons again after emptying the cart", async () => {
        document.body.innerHTML = `
            <a class="pat-shopping-cart" data-pat-shopping-cart="id: one">1</a>
            <button class="pat-shopping-cart" data-pat-shopping-cart="action: /download-zip">
              Download
            </button>
            <button class="pat-shopping-cart empty" data-pat-shopping-cart="action: empty">
              Empty cart
            </button>
        `;
        await init_all();

        const download = document.querySelector("button");
        expect(download.hasAttribute("disabled")).toBe(true);

        document.querySelector("a").click();
        expect(download.hasAttribute("disabled")).toBe(false);

        document.querySelector("button.empty").click();
        expect(download.hasAttribute("disabled")).toBe(true);
        expect(download.classList.contains("is-empty")).toBe(true);
    });

    it("does not remove other items when removing an item which is not in the cart", async () => {
        document.body.innerHTML = `
            <a class="pat-shopping-cart" data-pat-shopping-cart="id: one">1</a>
            <a class="pat-shopping-cart" data-pat-shopping-cart="id: two">2</a>
            <a class="pat-shopping-cart" data-pat-shopping-cart="id: three">3</a>
        `;
        const instances = await init_all();
        const items = document.querySelectorAll("a");

        items[0].click();
        items[1].click();
        instances[2].removeFromCart(instances[2].$el, { id: "three" });

        expect(
            JSON.parse(window.localStorage.getItem("pat-shopping-cart:cart")),
        ).toEqual(["one", "two"]);

        // Also with only one item in the cart, which must not be emptied.
        items[1].click();
        instances[2].removeFromCart(instances[2].$el, { id: "three" });
        expect(
            JSON.parse(window.localStorage.getItem("pat-shopping-cart:cart")),
        ).toEqual(["one"]);
    });

    it("processes the cart", async () => {
        document.body.innerHTML = `
            <a class="pat-shopping-cart" data-pat-shopping-cart="id: one">1</a>
            <a class="pat-shopping-cart" data-pat-shopping-cart="id: two">2</a>
            <button
              class="pat-shopping-cart"
              data-pat-shopping-cart="action: /download-zip; patterns: pat-inject"
              data-pat-shopping-cart-inject="target: #result"
            >
              Download
            </button>
        `;
        await init_all();

        let submitted_form = null;
        document.body.addEventListener("submit", (e) => {
            submitted_form = e.target;
        });

        const items = document.querySelectorAll("a");
        items[0].click();
        items[1].click();

        document.querySelector("button").click();

        expect(submitted_form).toBeTruthy();
        expect(submitted_form.getAttribute("action")).toBe("/download-zip");
        expect(submitted_form.getAttribute("method")).toBe("post");
        expect(submitted_form.classList.contains("pat-inject")).toBe(true);
        expect(submitted_form.getAttribute("data-pat-inject")).toBe("target: #result");
        expect(submitted_form.querySelector("input[name=shopping-cart]").value).toBe(
            "one,two",
        );

        // The cart was emptied.
        expect(window.localStorage.getItem("pat-shopping-cart:cart")).toBe(null);
        expect(document.querySelectorAll(".in-cart").length).toBe(0);
    });

    it("keeps the cart contents when processing with contents: keep", async () => {
        document.body.innerHTML = `
            <a class="pat-shopping-cart" data-pat-shopping-cart="id: one">1</a>
            <button
              class="pat-shopping-cart"
              data-pat-shopping-cart="action: /delete; contents: keep"
            >
              Delete
            </button>
        `;
        await init_all();

        document.body.addEventListener("submit", (e) => e.preventDefault());

        document.querySelector("a").click();
        document.querySelector("button").click();

        expect(
            JSON.parse(window.localStorage.getItem("pat-shopping-cart:cart")),
        ).toEqual(["one"]);
        expect(document.querySelector("a").classList.contains("in-cart")).toBe(true);
    });

    it("removes its event listeners on destroy", async () => {
        document.body.innerHTML = `
            <a class="pat-shopping-cart" data-pat-shopping-cart="id: one">1</a>
        `;
        const [instance] = await init_all();
        const item = document.querySelector("a");

        instance.destroy();
        expect(item["pattern-shopping-cart"]).toBeUndefined();

        item.click();
        expect(item.classList.contains("in-cart")).toBe(false);
        expect(window.localStorage.getItem("pat-shopping-cart:cart")).toBe(null);
    });
});
