$(function() {
    let defaultPrototype = {
        constructor: rollingNotice,
        $el: null,
        $noticeList: null,
        timer: null,
        tooltip: null,

        moveFirstItemToEnd: function(sec) {
            const $firstNoticeItem = this.$noticeList.find('.noticeItem:first');
            $firstNoticeItem.stop(true, true).animate({'marginTop': '-20px'}, sec, () => {
                $firstNoticeItem.css('marginTop', '0px');
                $firstNoticeItem.appendTo(this.$noticeList);
            });
        },

        clickPrev: function() {
            if (this.$noticeList.children().length <= 1) return;
            this.stopRolling();
            const $lastNoticeItem = this.$noticeList.find('.noticeItem:last');
            $lastNoticeItem.css('marginTop', '-20px');
            $lastNoticeItem.prependTo(this.$noticeList);
            $lastNoticeItem.stop(true, true).animate({'marginTop': '0px'}, 100, () => {
                this.startRolling();
            });
        },

        clickNext: function() {
            if (this.$noticeList.children().length <= 1) return;
            this.stopRolling();
            this.moveFirstItemToEnd(100);
            this.startRolling();
        },

        startRolling: function() {
            if (this.$noticeList.children().length <= 1) return;
            if (this.timer) return;
            this.timer = setInterval(() => {
                this.moveFirstItemToEnd(300);
            }, 3000);
        },

        stopRolling: function() {
            clearInterval(this.timer);
            this.timer = null;
        },

        overItem: function(e) {
            this.stopRolling();
            const $noticeItem = $(e.currentTarget);
            const $crucial = $noticeItem.find('.crucial');
            const $content = $noticeItem.find('.link .content');
            const contentText = $content.text();
            const $clonedContent = $content.clone().addClass('cloneContent');
            $noticeItem.append($clonedContent);

            let crucialWidth = $crucial.length ? $crucial.width() : 0;
            const contentWidth = $clonedContent.width();
            const noticeItemWidth = $noticeItem.width();

            if (crucialWidth + contentWidth >= noticeItemWidth) {
                this.tooltip.setContent(contentText);
                this.tooltip.enable();
                this.tooltip.show();
            }
        },

        leaveItem: function() {
            this.startRolling();
            this.$el.find('.cloneContent').remove();
            this.tooltip.disable();
        },

        init: function() {
            this.$noticeList = this.$el.find('.notice__list');
            this.tooltip = tippy('.notice__list', {
                placement: 'bottom-start',
                trigger: 'mouseenter',
                theme: 'notice-theme',
                offset: [-6,3],
            });
            if (Array.isArray(this.tooltip)) this.tooltip = this.tooltip[0];
            this.tooltip.disable();

            this.startRolling();

            this.$el.on('click', '.prev', $.proxy(this.clickPrev, this));
            this.$el.on('click', '.next', $.proxy(this.clickNext, this));
            this.$el.on('mouseover', '.noticeItem', $.proxy(this.overItem, this));
            this.$el.on('mouseleave', '.noticeItem', $.proxy(this.leaveItem, this));
        },
    };

    function rollingNotice({ $el }) {
        this.$el = $el;
    }

    rollingNotice.prototype = defaultPrototype;

    const notice = new rollingNotice({ $el: $('.notice') });
    notice.init({ $el: $('.notice') });
});