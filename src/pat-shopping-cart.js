import $ from "jquery";
import { BasePattern } from "@patternslib/patternslib/src/core/basepattern";
import events from "@patternslib/patternslib/src/core/events";
import Parser from "@patternslib/patternslib/src/core/parser";
import registry from "@patternslib/patternslib/src/core/registry";
import store from "@patternslib/patternslib/src/core/store";

const parser = new Parser("shopping-cart");
parser.add_argument("action");
parser.add_argument("id");
parser.add_argument("contents");
parser.add_argument("patterns");

class Pattern extends BasePattern {
    static name = "shopping-cart";
    static trigger = ".pat-shopping-cart";
    static parser = parser;

    storage = store.local("pat-shopping-cart");

    init() {
        const $el = (this.$el = $(this.el));
        const options = this.options;
        if ($el.attr("type") == "checkbox") {
            events.add_event_listener(
                this.el,
                "change",
                "pat-shopping-cart--change",
                () => {
                    if ("id" in options) {
                        // Follow the checked state of the checkbox.
                        const is_added = this.isAddedToCart(options);
                        if (this.el.checked && !is_added) {
                            this.addToCart($el, options);
                        } else if (!this.el.checked && is_added) {
                            this.removeFromCart($el, options);
                        }
                    }
                },
            );
        } else {
            events.add_event_listener(
                this.el,
                "click",
                "pat-shopping-cart--click",
                () => {
                    if ("action" in options) {
                        if (options.action == "empty") {
                            this.emptyCart();
                        } else this.processCart($el, options);
                    } else if ("id" in options) {
                        if (this.isAddedToCart(options)) {
                            this.removeFromCart($el, options);
                        } else this.addToCart($el, options);
                    }
                },
            );
        }

        if ("action" in options) {
            if (this.cartIsEmpty()) {
                $el.addClass("is-empty");
                $el.attr("disabled", "disabled");
            } else {
                $el.addClass("has-items");
            }
        }
        if ("id" in options && this.isAddedToCart(options)) {
            $el.addClass("in-cart");
            if ($el.attr("type") == "checkbox") {
                $el.attr("checked", "checked");
                $el.closest("label").removeClass("unchecked").addClass("checked");
            }
        }
        if ("contents" in options && options.contents.toLowerCase() == "keep") {
            options.keep = true;
        } else options.keep = false;
        if (!("patterns" in options)) options.patterns = "";
    }

    destroy() {
        events.remove_event_listener(this.el, "pat-shopping-cart--*");
        super.destroy();
    }

    addToCart($el, options) {
        var cart = this.storage.get("cart");
        if (cart === null) {
            this.storage.set("cart", [options.id]);
            $(".pat-shopping-cart.is-empty").each(function () {
                $(this).removeClass("is-empty").addClass("has-items");
                $(this).removeAttr("disabled");
            });
        } else {
            cart.push(options.id);
            this.storage.set("cart", cart);
        }
        $el.addClass("in-cart");
    }

    removeFromCart($el, options) {
        const cart = this.storage.get("cart");
        $el.removeClass("in-cart");
        const index = cart?.indexOf(options.id) ?? -1;
        if (index === -1) {
            // Not in the cart.
            return;
        }
        if (cart.length === 1) {
            this.emptyCart();
        } else {
            cart.splice(index, 1);
            this.storage.set("cart", cart);
        }
    }

    isAddedToCart(options) {
        var cart = this.storage.get("cart");
        if (cart === null) {
            return false;
        } else if (cart.indexOf(options.id) > -1) {
            return true;
        } else return false;
    }

    emptyCart() {
        $(".pat-shopping-cart.has-items").each(function () {
            $(this).removeClass("has-items");
            $(this).addClass("is-empty");
            $(this).attr("disabled", "disabled");
        });
        var cartItems = $(".pat-shopping-cart.in-cart");
        for (var i = 0; i < cartItems.length; i++) {
            var item = $(cartItems[i]);
            var opts = parser.parse(item, item.data());
            this.removeFromCart(item, opts);
            if (item.attr("type") == "checkbox") {
                item.prop("checked", false);
                item[0].dispatchEvent(events.change_event());
            }
        }

        this.storage.remove("cart");
    }

    cartIsEmpty() {
        return this.storage.get("cart") === null;
    }

    processCart($el, options) {
        var cart = this.storage.get("cart");
        var patternsList = options.patterns.split(" ");
        var patternsDataStr = "";

        if (!options.keep) this.emptyCart();

        for (var i = 0; i < patternsList.length; i++) {
            var patternDataId =
                "pat-shopping-cart-" + patternsList[i].replace("pat-", "");
            var patternData = $el.data(patternDataId);
            patternsDataStr += "data-" + patternsList[i] + "=" + '"' + patternData + '"';
        }

        const $form = $(`<form
            action="${options.action}"
            class="${options.patterns}"
            ${patternsDataStr}
            method="post">
          <input name="shopping-cart" type="hidden" value="${cart}" />
        </form>`);

        registry.scan($form);
        $("body").append($form);
        $form[0].dispatchEvent(events.submit_event());
    }
}

registry.register(Pattern);
export default Pattern;
export { Pattern };
