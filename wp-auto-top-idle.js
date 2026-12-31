(function () {
    var bar = document.getElementById('wp-auto-top');
    if (!bar || !bar.classList) return;

    var timer, hovered = false, focused = false;

    function wake() {
        window.clearTimeout(timer);
        bar.classList.remove('wp-auto-top-idle');
        if (!hovered && !focused) {
            timer = window.setTimeout(function () {
                bar.classList.add('wp-auto-top-idle');
            }, 3000);
        }
    }

    window.addEventListener('scroll', wake, { passive: true });
    bar.addEventListener('touchstart', wake, { passive: true });
    bar.addEventListener(window.PointerEvent ? 'pointerenter' : 'mouseenter', function (event) {
        // A touch can synthesize mouseenter without a matching mouseleave.
        hovered = window.PointerEvent ? event.pointerType !== 'touch'
            : !(window.matchMedia && window.matchMedia('(hover: none)').matches);
        wake();
    });
    bar.addEventListener(window.PointerEvent ? 'pointerleave' : 'mouseleave', function () {
        hovered = false;
        wake();
    });
    bar.addEventListener('focusin', function () {
        focused = true;
        wake();
    });
    bar.addEventListener('focusout', function () {
        focused = false;
        wake();
    });
    bar.addEventListener('click', function (event) {
        // Pointer clicks can leave focus behind, especially after a tap.
        if (event.detail) focused = false;
        wake();
    }, true);

    // Make the existing controls reachable by keyboard and reuse their click handlers.
    function enableKeyboard(action, label) {
        var control = document.getElementById('wp-auto-top-' + action);
        if (!control) return;
        control.tabIndex = 0;
        control.setAttribute('role', 'button');
        control.setAttribute('aria-label', label);
        control.addEventListener('keydown', function (event) {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            if (!event.repeat) control.click();
        });
    }
    enableKeyboard('top', '返回顶部');
    enableKeyboard('comment', '查看评论');
    enableKeyboard('bottom', '前往底部');
    wake();
}());
