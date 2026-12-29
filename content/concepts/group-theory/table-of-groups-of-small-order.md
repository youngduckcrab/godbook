---
title: 원소가 31개 이하인 군의 표
title_en: Table of Groups with at Most 31 Elements
aliases: [작은 군의 표, 원소가 15개 이하인 군의 분류, table of groups of small order, number of groups of order n]
kind: corollary
field: group-theory
msc: ["20D05", "20D20"]
level: undergrad
summary: 이 단원과 앞 강의의 분류를 모아, 원소가 31개 이하이고 16개도 24개도 아닌 군을 동형인 것끼리 묶은 목록과 가짓수를 표로 적는다. 그 범위에서 모든 군이 아벨군이 되는 원소의 개수도 가려낸다.
requires: [prime-number, group, group-isomorphism, number-groups, external-direct-product, finite-direct-product, dihedral-group, alternating-group, semidirect-product, semidirect-product-examples, congruence-modulo-n, groups-of-small-order, order-divides-group-order, classification-of-cyclic-groups, groups-of-order-2p, groups-of-order-pq, nonabelian-groups-of-order-pq, groups-of-order-p-squared-classification, groups-of-order-12, groups-of-order-4p, groups-of-order-2p-squared, groups-of-order-p-cubed, groups-of-order-30]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "15.5절 A Project, Table 15.21 (p.189); 15.4절 Exercises, 연습문제 20 (p.187); 9.4절 Exercises, 연습문제 11 (p.122); 15.2절 Examples and Applications, Example 15.11 (p.184)"
    checked: original
    note: "출처의 표는 60 이하의 n 마다 원소가 n개인 군의 가짓수를 적으면서 일부는 물음표로 비워 두고, 채우는 일을 과제로 남긴다. 31 이하에서 수가 적힌 칸은 12, 15, 16, 17, 20, 22, 23, 25, 26, 27, 29, 30, 31이고, 16을 뺀 칸의 수는 (2)와 같다. 16의 칸은 14, 24의 칸은 물음표이다. 연습문제 20은 원소의 개수가 홀수이고 아벨군이 아닌 군 가운데 가장 작은 것을 묻는다(확인 질문 '원소의 개수가 홀수이고 아벨군이 아닌 군 가운데 원소가 가장 적은 것은 무엇인가?'). 9.4절의 연습문제 11 은 원소가 8개인 서로 동형이 아닌 군 다섯을 찾는 문제이고 (2)에서 8 의 가짓수가 그 다섯이다. Example 15.11 은 원소가 15개인 군이 순환군이라는 것으로, 반례 '원소의 개수와 가짓수'가 드는 15 와 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$이 $1 \le n \le 31$인 정수이고 $n \ne 16$, $n \ne 24$라 하자. $\mathbb{Z}_n$은 [[number-groups|덧셈군]], 직곱은 [[external-direct-product|두 군의 직곱]]과 [[finite-direct-product|여러 군의 직곱]], $D_n$은 [[dihedral-group|이면체군]], $A_4$는 [[alternating-group|교대군]], $\mathbb{Z}_n \rtimes_r \mathbb{Z}_m$은 [[semidirect-product-examples|반직곱의 예]]의 (1)의 군, $(\mathbb{Z}_3 \times \mathbb{Z}_3) \rtimes_{-1} \mathbb{Z}_2$는 [[groups-of-order-2p-squared|원소가 2p²개인 군]]의 (2)의 [[semidirect-product|반직곱]], $\operatorname{UT}_3(\mathbb{Z}_3)$은 [[groups-of-order-p-cubed|위수 p³인 군]]의 (1)의 군이다.

1. (목록) $n \le 11$이면 원소가 $n$개인 [[group|군]]은 [[groups-of-small-order|위수가 작은 군의 분류]]의 (2)의 표에서 $n$의 줄에 있는 군 가운데 정확히 하나와 [[group-isomorphism|동형]]이다. $n \ge 12$이면 아래 표에서 $n$의 줄에 있는 군 가운데 정확히 하나와 동형이고, 한 줄에 있는 서로 다른 군은 동형이 아니다.

   | $n$ | 군 |
   |---|---|
   | $12$ | $\mathbb{Z}_{12}$, $\mathbb{Z}_2 \times \mathbb{Z}_6$, $D_6$, $A_4$, $\mathbb{Z}_3 \rtimes_{-1} \mathbb{Z}_4$ |
   | $13$, $15$, $17$, $19$, $23$, $29$, $31$ | $\mathbb{Z}_n$ |
   | $14$ | $\mathbb{Z}_{14}$, $D_7$ |
   | $18$ | $\mathbb{Z}_{18}$, $\mathbb{Z}_3 \times \mathbb{Z}_6$, $D_9$, $\mathbb{Z}_3 \times D_3$, $(\mathbb{Z}_3 \times \mathbb{Z}_3) \rtimes_{-1} \mathbb{Z}_2$ |
   | $20$ | $\mathbb{Z}_{20}$, $\mathbb{Z}_2 \times \mathbb{Z}_{10}$, $D_{10}$, $\mathbb{Z}_5 \rtimes_{-1} \mathbb{Z}_4$, $\mathbb{Z}_5 \rtimes_2 \mathbb{Z}_4$ |
   | $21$ | $\mathbb{Z}_{21}$, $\mathbb{Z}_7 \rtimes_2 \mathbb{Z}_3$ |
   | $22$ | $\mathbb{Z}_{22}$, $D_{11}$ |
   | $25$ | $\mathbb{Z}_{25}$, $\mathbb{Z}_5 \times \mathbb{Z}_5$ |
   | $26$ | $\mathbb{Z}_{26}$, $D_{13}$ |
   | $27$ | $\mathbb{Z}_{27}$, $\mathbb{Z}_3 \times \mathbb{Z}_9$, $\mathbb{Z}_3 \times \mathbb{Z}_3 \times \mathbb{Z}_3$, $\operatorname{UT}_3(\mathbb{Z}_3)$, $\mathbb{Z}_9 \rtimes_4 \mathbb{Z}_3$ |
   | $28$ | $\mathbb{Z}_{28}$, $\mathbb{Z}_2 \times \mathbb{Z}_{14}$, $D_{14}$, $\mathbb{Z}_7 \rtimes_{-1} \mathbb{Z}_4$ |
   | $30$ | $\mathbb{Z}_{30}$, $\mathbb{Z}_5 \times D_3$, $\mathbb{Z}_3 \times D_5$, $D_{15}$ |

2. (가짓수) 따라서 원소가 $n$개인 군을 동형인 것끼리 묶은 가짓수는 다음과 같다.

   | 가짓수 | $n$ |
   |---|---|
   | $1$ | $1$, $2$, $3$, $5$, $7$, $11$, $13$, $15$, $17$, $19$, $23$, $29$, $31$ |
   | $2$ | $4$, $6$, $9$, $10$, $14$, $21$, $22$, $25$, $26$ |
   | $4$ | $28$, $30$ |
   | $5$ | $8$, $12$, $18$, $20$, $27$ |

3. (모두 아벨군인 경우) 원소가 $n$개인 군이 모두 아벨군인 것은 정확히 $n$이 $1$, $2$, $3$, $4$, $5$, $7$, $9$, $11$, $13$, $15$, $17$, $19$, $23$, $25$, $29$, $31$ 가운데 하나일 때이다.

$n = 16$과 $n = 24$의 분류는 이 강의에서 다루지 않는다.
:::

:::english
Let $n$ be an integer with $1 \le n \le 31$, $n \ne 16$ and $n \ne 24$. The additive groups $\mathbb{Z}_n$, direct products, dihedral groups $D_n$, the alternating group $A_4$ and the groups $\mathbb{Z}_n \rtimes_r \mathbb{Z}_m$ of (1) of the examples of semidirect products are those of the corresponding entries. $(\mathbb{Z}_3 \times \mathbb{Z}_3) \rtimes_{-1} \mathbb{Z}_2$ is the semidirect product of (2) of the entry on groups with $2p^2$ elements, and $\operatorname{UT}_3(\mathbb{Z}_3)$ is the group of (1) of the entry on groups of order $p^3$.

1. (The list) If $n \le 11$, every group with $n$ elements is isomorphic to exactly one of the groups in the row of $n$ in the table in (2) of the classification of groups of small order. If $n \ge 12$, it is isomorphic to exactly one of the groups in the row of $n$ below, and different groups in one row are not isomorphic.

   | $n$ | groups |
   |---|---|
   | $12$ | $\mathbb{Z}_{12}$, $\mathbb{Z}_2 \times \mathbb{Z}_6$, $D_6$, $A_4$, $\mathbb{Z}_3 \rtimes_{-1} \mathbb{Z}_4$ |
   | $13$, $15$, $17$, $19$, $23$, $29$, $31$ | $\mathbb{Z}_n$ |
   | $14$ | $\mathbb{Z}_{14}$, $D_7$ |
   | $18$ | $\mathbb{Z}_{18}$, $\mathbb{Z}_3 \times \mathbb{Z}_6$, $D_9$, $\mathbb{Z}_3 \times D_3$, $(\mathbb{Z}_3 \times \mathbb{Z}_3) \rtimes_{-1} \mathbb{Z}_2$ |
   | $20$ | $\mathbb{Z}_{20}$, $\mathbb{Z}_2 \times \mathbb{Z}_{10}$, $D_{10}$, $\mathbb{Z}_5 \rtimes_{-1} \mathbb{Z}_4$, $\mathbb{Z}_5 \rtimes_2 \mathbb{Z}_4$ |
   | $21$ | $\mathbb{Z}_{21}$, $\mathbb{Z}_7 \rtimes_2 \mathbb{Z}_3$ |
   | $22$ | $\mathbb{Z}_{22}$, $D_{11}$ |
   | $25$ | $\mathbb{Z}_{25}$, $\mathbb{Z}_5 \times \mathbb{Z}_5$ |
   | $26$ | $\mathbb{Z}_{26}$, $D_{13}$ |
   | $27$ | $\mathbb{Z}_{27}$, $\mathbb{Z}_3 \times \mathbb{Z}_9$, $\mathbb{Z}_3 \times \mathbb{Z}_3 \times \mathbb{Z}_3$, $\operatorname{UT}_3(\mathbb{Z}_3)$, $\mathbb{Z}_9 \rtimes_4 \mathbb{Z}_3$ |
   | $28$ | $\mathbb{Z}_{28}$, $\mathbb{Z}_2 \times \mathbb{Z}_{14}$, $D_{14}$, $\mathbb{Z}_7 \rtimes_{-1} \mathbb{Z}_4$ |
   | $30$ | $\mathbb{Z}_{30}$, $\mathbb{Z}_5 \times D_3$, $\mathbb{Z}_3 \times D_5$, $D_{15}$ |

2. (The numbers) Hence the number of groups with $n$ elements up to isomorphism is as follows.

   | number | $n$ |
   |---|---|
   | $1$ | $1$, $2$, $3$, $5$, $7$, $11$, $13$, $15$, $17$, $19$, $23$, $29$, $31$ |
   | $2$ | $4$, $6$, $9$, $10$, $14$, $21$, $22$, $25$, $26$ |
   | $4$ | $28$, $30$ |
   | $5$ | $8$, $12$, $18$, $20$, $27$ |

3. (When all groups are abelian) All groups with $n$ elements are abelian if and only if $n$ is one of $1$, $2$, $3$, $4$, $5$, $7$, $9$, $11$, $13$, $15$, $17$, $19$, $23$, $25$, $29$, $31$.

The classifications for $n = 16$ and $n = 24$ are not treated in this course.
:::

## 직관

가짓수는 $n$의 크기보다 $n$이 어떻게 인수분해되는지에 달려 있습니다. 소수이면 언제나 한 가지이고, $29$나 $31$도 마찬가지입니다. 반면에 $8$과 $27$은 세제곱수라 다섯 가지씩입니다. $15$와 $21$은 둘 다 서로 다른 두 홀수 소수의 곱이지만 $15$는 한 가지, $21$은 두 가지입니다. $3$이 $7 - 1$은 나누고 $5 - 1$은 나누지 않기 때문입니다.

표에서 비워 둔 $16 = 2^4$과 $24 = 2^3 \cdot 3$은 이 단원에서 분류한 꼴 어디에도 들지 않습니다.

## 증명

:::idea
$n$을 소인수분해의 꼴에 따라 나누고, 꼴마다 이미 증명한 분류를 하나씩 쓴다.
:::

:::hint
$12$부터 $31$까지의 수를 소수, $2p$, $pq$, $p^2$, $p^3$, $4p$, $2p^2$ 꼴로 나누어 보라. 남는 수는 무엇인가?
:::

:::proof
**(1)** $n \le 11$이면 위수가 작은 군의 분류의 (3)과 (4)이다. $n \ge 12$이면 다음과 같다.

- $n = 13, 17, 19, 23, 29, 31$은 [[prime-number|소수]]이므로 원소가 $n$개인 군은 순환군이고([[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)) $\mathbb{Z}_n$과 동형이다([[classification-of-cyclic-groups|순환군의 분류]]의 (2)).
- $n = 14, 22, 26$은 홀수인 소수 $7$, $11$, $13$의 두 배이므로 [[groups-of-order-2p|위수 2p인 군]]의 (3)이다.
- $n = 15 = 3 \cdot 5$이면 $3 \nmid 4$이므로 [[groups-of-order-pq|위수 pq인 군]]의 (4)이다.
- $n = 21 = 3 \cdot 7$이면 $3 \mid 6$이고 $2^3 = 8 \equiv 1$, $2 \not\equiv 1 \pmod 7$이므로([[congruence-modulo-n|합동]]) [[nonabelian-groups-of-order-pq|위수 pq인 아벨군이 아닌 군]]의 (3)과 (4)에서 $r = 2$로 둔다.
- $n = 25 = 5^2$이면 [[groups-of-order-p-squared-classification|위수 p²인 군의 분류]]의 (1)이다.
- $n = 27 = 3^3$이면 위수 $p^3$인 군의 (6)이고 $1 + p = 4$이다.
- $n = 12$이면 [[groups-of-order-12|원소가 12개인 군]]의 (3)과 (4)이다.
- $n = 20 = 4 \cdot 5$이면 $5 \equiv 1 \pmod 4$이고 $2^2 \equiv -1 \pmod 5$이므로 [[groups-of-order-4p|원소가 4p개인 군]]의 (3)과 (4)에서 $i = 2$로 둔다. $n = 28 = 4 \cdot 7$이면 $7 \equiv 3 \pmod 4$이므로 같은 항목의 네 군이다.
- $n = 18 = 2 \cdot 3^2$이면 원소가 $2p^2$개인 군의 (4)와 (5)이다.
- $n = 30$이면 [[groups-of-order-30|원소가 30개인 군]]의 (3)과 (4)이다.

$16$과 $24$를 뺀 $12$부터 $31$까지의 수가 모두 나왔다.

**(2)** $n \le 11$은 위수가 작은 군의 분류의 (5)이고, $n \ge 12$는 (1)의 표의 줄마다 군을 센 것이다.

**(3)** $n \le 11$은 위수가 작은 군의 분류의 (6)이다. $n \ge 12$이면 (1)의 표에서 $13$, $15$, $17$, $19$, $23$, $25$, $29$, $31$의 줄에는 순환군과 순환군의 직곱만 있고, $12$, $14$, $18$, $20$, $21$, $22$, $26$, $27$, $28$, $30$의 줄에는 이면체군이나 $\operatorname{UT}_3(\mathbb{Z}_3)$이나 $\mathbb{Z}_7 \rtimes_2 \mathbb{Z}_3$이 있다. 뒤의 군들은 아벨군이 아니다(이면체군의 (7), 위수 $p^3$인 군의 (1)의 (iii), 위수 $pq$인 아벨군이 아닌 군의 (3)).
:::

## 예시와 반례

:::example[원소가 $15$개 이하인 군의 개수]
(2)의 표에서 $n = 1$부터 $15$까지의 가짓수는 차례로 $1, 1, 1, 2, 1, 2, 1, 5, 2, 2, 1, 5, 1, 2, 1$입니다. 모두 더하면 $28$이므로 원소가 $15$개 이하인 군은 동형인 것끼리 묶어 스물여덟 가지입니다. 그 가운데 아벨군이 아닌 것은 $D_3$, $D_4$, $Q_8$, $D_5$, $D_6$, $A_4$, $\mathbb{Z}_3 \rtimes_{-1} \mathbb{Z}_4$, $D_7$의 여덟입니다.
:::

:::counterexample[원소의 개수와 가짓수]
$n$이 크다고 가짓수가 많은 것은 아닙니다. 원소가 $8$개인 군은 다섯 가지이고 원소가 $29$개인 군은 한 가지입니다. $n$이 소수일 때만 한 가지인 것도 아닙니다. $15$는 소수가 아니지만 원소가 $15$개인 군은 한 가지입니다.
:::

## 확인 질문

:::check[원소의 개수가 홀수이고 아벨군이 아닌 군 가운데 원소가 가장 적은 것은 무엇인가?]
$\mathbb{Z}_7 \rtimes_2 \mathbb{Z}_3$입니다. (3)에 의해 $1$부터 $19$까지의 홀수 $n$에서는 원소가 $n$개인 군이 모두 아벨군이고, $21$에서는 아벨군이 아닌 군이 있습니다. (1)의 표에서 그런 군은 이것 하나입니다.
:::

:::check[원소가 $31$개 이하이고 $16$개도 $24$개도 아닌 군 가운데, 원소의 개수가 같고 위수마다 원소의 개수도 같지만 동형이 아닌 두 군이 있는가?]
있습니다. $n = 27$에서 $\mathbb{Z}_3 \times \mathbb{Z}_3 \times \mathbb{Z}_3$과 $\operatorname{UT}_3(\mathbb{Z}_3)$은 둘 다 항등원 하나와 위수가 $3$인 원소 $26$개로 이루어져 있습니다. 하나는 아벨군이고 하나는 아니므로 동형이 아닙니다.
:::
