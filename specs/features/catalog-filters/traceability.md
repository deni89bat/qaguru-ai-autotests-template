# Трассировка: фильтры и пагинация каталога

Требование -> кейс -> автотест. Автотесты - в `tests/api/test_catalog.py`. Общая картина покрытия по всем BS: `make trace`.

| BS | Кейс | Автотест |
|---|---|---|
| BS-8 | TD-CAT-01 | нет автотеста |
| BS-8 | TD-CAT-02 | test_limit_outside_range_rejected |
| BS-8 | TD-CAT-03 | нет автотеста |
| BS-8 | TD-CAT-04 | нет автотеста |
| BS-9 | TD-CAT-05 | test_price_filter_bounds_inclusive |
| BS-9, BS-10 | TD-CAT-06 | нет автотеста |
| BS-10 | TD-CAT-07 | test_in_stock_filter_excludes_zero_stock |
| BS-11 | TD-CAT-08 | нет автотеста |
| BS-11 | TD-CAT-09 | нет автотеста |
| BS-11 | TD-CAT-10 | нет автотеста |
| BS-10 | TD-CAT-11 | test_negative_invalid_in_stock_filter_rejected |

Автоматизированы четыре кейса, остальные - практика: попроси агента "напиши тест на TD-CAT-08", он возьмет скилл `create-test`.

Критерии приемки BS-10: AC-4 покрыт TD-CAT-07, AC-4.1 покрыт TD-CAT-11.
