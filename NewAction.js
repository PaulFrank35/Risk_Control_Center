$(function () {



    $('#switch4').on('change', function () {
        if ($(this).is(':checked')) {
            $('.open_value_g3 input').prop('disabled', false); // 啟用輸入框
        } else {
            $('.open_value_g3 input').prop('disabled', true); // 停用輸入框
        }
    });

    // 頁面載入時也同步狀態
    if (!$('#switch4').is(':checked')) {
        $('.open_value_g3 input').prop('disabled', true);
    }



    $('#switch3').on('change', function () {
        if ($(this).is(':checked')) {
            $('.open_value_g2 input').prop('disabled', false); // 啟用輸入框
        } else {
            $('.open_value_g2 input').prop('disabled', true); // 停用輸入框
        }
    });

    // 頁面載入時也同步狀態
    if (!$('#switch3').is(':checked')) {
        $('.open_value_g2 input').prop('disabled', true);
    }



    $('#switch2').on('change', function () {
        if ($(this).is(':checked')) {
            $('.open_value_info input').prop('disabled', false); // 啟用輸入框
        } else {
            $('.open_value_info input').prop('disabled', true); // 停用輸入框
        }
    });

    // 頁面載入時也同步狀態
    if (!$('#switch2').is(':checked')) {
        $('.open_value_info input').prop('disabled', true);
    }



    $('#switch1').on('change', function () {
        if ($(this).is(':checked')) {
            $('.open_value input').prop('disabled', false); // 啟用輸入框
        } else {
            $('.open_value input').prop('disabled', true); // 停用輸入框
        }
    });

    // 頁面載入時也同步狀態
    if (!$('#switch1').is(':checked')) {
        $('.open_value input').prop('disabled', true);
    }

    $('.type5_btn').click(function () {
        $('.type5_table').show();
        $('.type0_table').hide();
        $('.type6_table').hide();
    });

    $('.type6_btn').click(function () {
        $('.type6_table').show();
        $('.type5_table').hide();
        $('.type0_table').hide();
    });

    $('.type0_btn').click(function () {
        $('.type6_table').hide();
        $('.type0_table').show();
        $('.type5_table').hide();
    });









    let selectedClass = '';
    let selectedTitle = '';
    let selectedPopoverClass = '';

    // 移除所有灰底
    function clearTableGray() {
        $('.group-table-am th, .group-table-am td, .group-table-pm th, .group-table-pm td')
            .removeClass('th-gray td-gray');
    }



    // 指定數字（span 內的文字），讓該欄位變灰
    function highlightTableByHour(hourText) {
        const h = parseInt(hourText, 10);
        let $table, colIndex;

        if (h < 12) {
            $table = $('.group-table-am');
            colIndex = h + 1; // 第1欄就是00
        } else {
            $table = $('.group-table-pm');
            colIndex = (h - 12) + 1; // 第1欄就是12
        }

        // 標題灰底
        $table.find(`thead th:nth-child(${colIndex})`).addClass('th-gray');

        // 內容灰底
        $table.find(`tbody tr`).each(function () {
            $(this).find(`td:nth-child(${colIndex})`).addClass('td-gray');
        });
    }









    // 灰底同步邏輯
    function syncTableHighlight() {
        clearTableGray();

        // 灰底只根據「無設置 TYPE」時點過的 span 來決定
        $('#change-type span').each(function () {
            if ($(this).data('gray') === true) {
                highlightTableByHour($(this).text().trim());
            }
        });
    }

    // 點擊 type button 記住類型資訊
    $('.type_btn').on('click', function () {
        $('.type_btn').removeClass('active');
        $(this).addClass('active');

        const btnText = $(this).text().trim();
        selectedTitle = btnText;

        if (btnText === 'TYPE-5') {
            selectedClass = 'bg-info';
            selectedPopoverClass = 'info-popover';
        } else if (btnText === 'TYPE-6') {
            selectedClass = 'bg-primary';
            selectedPopoverClass = 'primary-popover';
        } else {
            selectedClass = 'bg-dark';
            selectedPopoverClass = 'dark-popover';
        }
    });

    // 點擊每個時段 span 修改 class 和 popover
    $('#change-type span').on('click', function () {
        if (!selectedClass) return;

        // 移除舊的背景 class（bg-...）
        $(this).removeClass(function (index, className) {
            return (className.match(/(^|\s)bg-\S+/g) || []).join(' ');
        });

        // 加上新的 class
        $(this).addClass(selectedClass);

        // 更新 popover title 和內容
        const hour = $(this).text();
        const nextHour = (parseInt(hour) + 1).toString().padStart(2, '0');
        const content = `${hour}:00-${nextHour}:00`;

        $(this)
            .attr('data-bs-original-title', selectedTitle)
            .attr('data-bs-content', content)
            .attr('data-bs-custom-class', selectedPopoverClass);

        // 重新初始化 popover
        $(this).popover('dispose').popover();

        // 如果是「無設置 TYPE」，才記錄需要灰底
        if (selectedTitle === '無設置 TYPE') {
            $(this).data('gray', true);
        } else {
            $(this).removeData('gray'); // 其他類型就清掉
        }

        // 同步更新灰底
        syncTableHighlight();
    });

    // 預設初始化（頁面載入就檢查）
    $(document).ready(function () {
        // 預設有 bg-dark 的 span → 標記為灰底
        $('#change-type span.bg-dark').each(function () {
            $(this).data('gray', true);
        });

        // 初始同步
        syncTableHighlight();
    });


    // SAVE：同步 span 狀態到外部 <p>
    $('#save-btn').on('click', function () {
        let $display = $('#external-display');

        // 確保外部有 <p class="clock_24"> 包著
        $display.html('<p class="clock_24"></p>');

        $('#change-type span').each(function () {
            let $clone = $(this).clone();

            // 只移除舊的背景色
            $clone.removeClass(function (index, className) {
                return (className.match(/(^|\s)bg-(primary|info|secondary|dark)\b/g) || []).join(' ');
            });

            // 加上正確的背景色
            let bgClass = ($(this).attr('class').match(/(^|\s)bg-(primary|info|secondary|dark)\b/g) || []).join(' ');
            $clone.addClass(bgClass);

            // 放到 .clock_24 裡
            $display.find('.clock_24').append($clone);
        });

        // 重新初始化 popover
        $display.find('[data-bs-toggle="popover"]').popover();
    });


    $('.fire_btn .btn').on('click', function () {
        // 移除 active 並隱藏所有 icon
        $('.fire_btn .btn').removeClass('active');
        $('.fire_btn i').css('display', 'none');

        // 設定當前按鈕 active
        $(this).addClass('active');

        // 顯示當前按鈕內的 icon
        $(this).find('i').css('display', 'inline-block'); // 或 flex
    });


    $('.group_fire_btn').on('click', function () {
        const isAlreadyActive = $(this).hasClass('active');

        // 全部重置
        $('.group_fire_btn').removeClass('active')
            .find('.openfire').removeClass('d-none').end()
            .find('.closefire').addClass('d-none').end()
            .find('.needl').removeClass('d-none').end()
            .find('.fire').addClass('d-none').end()
            .parent().parent().removeClass('bg-open-fire').addClass('bg-primary bg-gradient');

        $('.group_fire_btn').each(function () {
            $(this).parent().siblings('h2').find('.fire').addClass('d-none');
            $(this).parent().siblings('h2').find('.uil-sliders-v-alt').removeClass('d-none');
        });

        // 如果原本不是 active，才啟用
        if (!isAlreadyActive) {

            $(this).parent().siblings('h2').find('.fire').removeClass('d-none');
            $(this).parent().siblings('h2').find('.uil-sliders-v-alt').addClass('d-none');
            $(this).addClass('active')
                .find('.openfire').addClass('d-none').end()
                .find('.closefire').removeClass('d-none').end()
                .find('.needl').addClass('d-none').end()
                .find('.fire').removeClass('d-none').end()
                .find('.mdi-fire').removeClass('d-none').end()
                .parent().parent().removeClass('bg-primary bg-gradient').addClass('bg-open-fire');
        }
    });



    $('#saveBtn').on('click', function () {
        const $td = $('#external-display').closest('td');

        // 先移除，避免連續 save 沒效果
        $td.removeClass('flash-highlight');

        // 小延遲再加回去，觸發動畫
        setTimeout(() => {
            $td.addClass('flash-highlight');
        }, 10);
    });




});
