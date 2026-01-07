$(document).ready(function () {
    var o, e = ["泰國分分彩_OL", "泰國五分彩_OL", "印尼分分彩_OL", "印尼五分_OL", "日本分分彩_OL", "西貢分分彩_OL", "西貢五分彩_OL", "瑞典一分彩_OL", "瑞典二分彩_OL", "河內分分彩_OL", "河內五分彩_OL", "加拿大三十秒彩_OL", "意大利PK10 90秒_OL", "加拿大11選5_OL", "加拿大3D_OL"],
        e = ($("#the-basics").typeahead({
            hint: !0,
            highlight: !0,
            minLength: 1
        }, {
            name: "states",
            source: (o = e, function (e, a) {
                var t = [];
                substrRegex = new RegExp(e, "i"), $.each(o, function (e, a) {
                    substrRegex.test(a) && t.push(a)
                }), a(t)
            })
        }), new Bloodhound({
            datumTokenizer: Bloodhound.tokenizers.whitespace,
            queryTokenizer: Bloodhound.tokenizers.whitespace,
            local: e
        })),
        e = ($("#bloodhound").typeahead({
            hint: !0,
            highlight: !0,
            minLength: 1
        }, {
            name: "states",
            source: e
        }), new Bloodhound({
            datumTokenizer: Bloodhound.tokenizers.whitespace,
            queryTokenizer: Bloodhound.tokenizers.whitespace,
            prefetch: "https://raw.githubusercontent.com/twitter/typeahead.js/gh-pages/data/countries.json"
        })),
        e = ($("#prefetch").typeahead(null, {
            name: "countries",
            source: e
        }), new Bloodhound({
            datumTokenizer: Bloodhound.tokenizers.obj.whitespace("value"),
            queryTokenizer: Bloodhound.tokenizers.whitespace,
            prefetch: "https://raw.githubusercontent.com/twitter/typeahead.js/gh-pages/data/films/post_1960.json",
            remote: {
                url: "../plugins/typeahead/data/%QUERY.json",
                wildcard: "%QUERY"
            }
        })),
        t = ($("#remote").typeahead(null, {
            name: "best-pictures",
            display: "value",
            source: e
        }), new Bloodhound({
            datumTokenizer: Bloodhound.tokenizers.obj.whitespace("team"),
            queryTokenizer: Bloodhound.tokenizers.whitespace,
            identify: function (e) {
                return e.team
            },
            prefetch: "https://raw.githubusercontent.com/twitter/typeahead.js/gh-pages/data/nfl.json"
        }));




    $("#default-suggestions").typeahead({
        minLength: 0,
        highlight: !0
    }, {
        name: "nfl-teams",
        display: "team",
        source: function (e, a) {
            "" === e ? a(t.get("Detroit Lions", "Green Bay Packers", "Chicago Bears")) : t.search(e, a)
        }
    }), $("#custom-templates").typeahead(null, {
        name: "best-pictures",
        display: "value",
        source: e,
        templates: {
            empty: ['<div class="typeahead-empty-message">', "Unable to find any Best Picture winners that match the current query", "</div>"].join("\n"),
            suggestion: Handlebars.compile("<div><strong>{{value}}</strong> - {{year}}</div>")
        }
    });


    var e = new Bloodhound({
            datumTokenizer: Bloodhound.tokenizers.obj.whitespace("team"),
            queryTokenizer: Bloodhound.tokenizers.whitespace,
            prefetch: "https://raw.githubusercontent.com/twitter/typeahead.js/gh-pages/data/nba.json"
        }),
        a = new Bloodhound({
            datumTokenizer: Bloodhound.tokenizers.obj.whitespace("team"),
            queryTokenizer: Bloodhound.tokenizers.whitespace,
            prefetch: "https://raw.githubusercontent.com/twitter/typeahead.js/gh-pages/data/nhl.json"
        });





    $("#multiple-datasets").typeahead({
        highlight: !0
    }, {
        name: "nba-teams",
        display: "team",
        source: e,
        templates: {
            header: '<h5 class="league-name">NBA Teams</h5>'
        }
    }, {
        name: "nhl-teams",
        display: "team",
        source: a,
        templates: {
            header: '<h5 class="league-name">NHL Teams</h5>'
        }
    })
});
