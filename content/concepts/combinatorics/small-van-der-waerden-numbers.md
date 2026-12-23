---
title: 작은 판데르바르던 수
title_en: Small Van der Waerden Numbers
aliases: ["W(2, 3) = 9", small van der Waerden numbers]
kind: proposition
field: combinatorics
msc: ["05D10", "11B25"]
level: undergrad
summary: 색이 하나이거나 길이가 1, 2 이면 판데르바르던 수를 식으로 적을 수 있다. 두 색과 길이 3 의 경우 W(2, 3) = 9 임을 1 부터 8 까지의 색칠 하나와 경우 나누기로 증명한다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, pigeonhole-principle, well-ordering-principle, prime-number, even-and-odd, combinatorial-line, van-der-waerden-theorem]
proof: full
sources:
  - ref: afp-ramsey-and-random-graphs
    loc: "thys/Van_der_Waerden/Van_der_Waerden.thy:192–214 (vdw_1_left), 216–238 (vdw_1_right), 240–286 (vdw_2_right)"
    checked: original
    note: "(1), (2), (3)의 위쪽 부등식에 해당하는 세 보조정리이다. 출처의 vdw k l n 에서 k 는 색의 개수, l 은 길이이다. vdw_1_left 는 색이 하나일 때 수 l 이, vdw_1_right 는 길이가 1 일 때 수 1 이, vdw_2_right 는 길이가 2 일 때 수 k + 1 이 성질을 가진다고 말하고, 마지막 것은 비둘기집 원리로 증명한다. 길이 1 에 대해서는 가장 작은 수가 1 임을 증명할 수 있다고 글로 적는다(216–218행). (1), (3)의 아래쪽 부등식은 이 사이트가 더했다. (4)는 이 파일의 보조정리에 없고 이 사이트가 증명했다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Arithmetic Combinatorics, source/s_kitchensink_arithmetic-combinatorics.ptx:6–14"
    checked: original
    note: "등차수열과 판데르바르던 정리의 진술의 근거로만 쓴다. 이 절에는 수의 값이 나오지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
등차수열과 그 항, 공차, 길이, "한 색"인 등차수열, 판데르바르던 수 $\operatorname{W}(r, k)$($r$은 색의 개수, $k$는 길이)는 [[van-der-waerden-theorem|판데르바르던 정리]]의 것이고, $r$-색칠은 [[combinatorial-line|조합적 직선]]의 것이다. $r$, $k$가 자연수라 하자. 다음이 성립한다.

1. (한 색) $\operatorname{W}(1, k) = k$이다.
2. (길이 $1$) $\operatorname{W}(r, 1) = 1$이다.
3. (길이 $2$) $\operatorname{W}(r, 2) = r + 1$이다.
4. (두 색, 길이 $3$) $\operatorname{W}(2, 3) = 9$이다. 곧 $\{1, \dots, 9\}$를 두 색으로 어떻게 칠해도 한 색인 길이 $3$의 등차수열이 있고, $\{1, \dots, 8\}$은 그런 등차수열이 없게 두 색으로 칠할 수 있다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L2), (L3)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Arithmetic progressions, their terms, common difference and length, "monochromatic" progressions and the van der Waerden number $\operatorname{W}(r, k)$ ($r$ is the number of colors, $k$ the length) are as in the entry on van der Waerden's theorem, and $r$-colorings are as in the entry on combinatorial lines. Let $r$, $k$ be natural numbers. The following hold.

1. (One color) $\operatorname{W}(1, k) = k$.
2. (Length $1$) $\operatorname{W}(r, 1) = 1$.
3. (Length $2$) $\operatorname{W}(r, 2) = r + 1$.
4. (Two colors, length $3$) $\operatorname{W}(2, 3) = 9$. That is, for every coloring of $\{1, \dots, 9\}$ with two colors there is a monochromatic arithmetic progression of length $3$, and $\{1, \dots, 8\}$ can be colored with two colors so that there is no such progression.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic and (Z5)–(Z7), (L2), (L3) from the entry on the well-ordering principle, and the accepted fact that sums and differences of integers are integers.
:::

## 직관

$\operatorname{W}(2, 3) = 9$라는 말은 두 문장으로 되어 있습니다. 하나는 "$8$까지는 피할 수 있다"이고, 이것은 색칠 하나를 보여 주면 끝납니다. 다른 하나는 "$9$까지는 피할 수 없다"이고, 이것은 $2^9 = 512$가지 색칠 모두에 대한 말입니다. 하나씩 볼 필요는 없습니다. 숫자 맞추기 퍼즐을 풀 때처럼, 한 칸의 색을 정하면 다른 칸의 색이 강제되고, 강제된 색이 다시 다른 색을 강제합니다. 가운데 수 $5$에서 시작하면 이 연쇄가 빨리 끝납니다. $5$는 $\{1, \dots, 9\}$의 길이 $3$인 등차수열 여럿의 가운데 항이기 때문입니다.

길이 $2$의 경우는 비둘기집 원리와 같은 말입니다. 서로 다른 두 수는 늘 길이 $2$인 등차수열을 이루므로, 한 색인 등차수열이 있다는 것은 색이 같은 두 수가 있다는 것뿐입니다.

## 증명

:::idea
위쪽 부등식은 (1), (2)에서는 바로 보이고, (3)에서는 비둘기집 원리로, (4)에서는 $5$의 색에서 시작해 색을 강제해 나가며 보인다. 아래쪽 부등식은 색칠을 하나씩 보여 준다.
:::

:::hint
(4)에서 $5$의 색을 $0$이라 하고, $4$와 $6$의 색으로 경우를 나누세요.
:::

:::hint
$x$를 $10 - x$로 보내면 $\{1, \dots, 9\}$의 등차수열은 다시 등차수열이 됩니다. 이것으로 $4$와 $6$의 색이 다른 두 경우를 하나로 줄일 수 있습니다.
:::

:::proof
[[van-der-waerden-theorem|판데르바르던 정리]]의 (2)에 의해, $\operatorname{W}(r, k) \le N$을 보이려면 $\{1, \dots, N\}$의 모든 $r$-색칠에 한 색인 길이 $k$의 등차수열이 있음을 보이면 되고, $\operatorname{W}(r, k) > N$을 보이려면 그런 등차수열이 없는 $r$-색칠을 하나 보이면 된다.

**(1)의 증명.** 색이 하나이면 모든 수의 색이 같으므로 $\{1, \dots, k\}$의 등차수열 $1, 2, \dots, k$가 한 색이다. 따라서 $\operatorname{W}(1, k) \le k$이다. 같은 정리의 (4)에 의해 $\operatorname{W}(1, k) \ge k$이다.

**(2)의 증명.** 길이 $1$인 등차수열은 항이 하나이므로 늘 한 색이다. $\{1\}$에 길이 $1$인 등차수열 $1$이 있으므로 $\operatorname{W}(r, 1) \le 1$이고, $\operatorname{W}(r, 1)$은 자연수이므로 $1$이다.

**(3)의 증명.** $c$가 $\{1, \dots, r+1\}$의 $r$-색칠이면 $r + 1 > r$이므로 [[pigeonhole-principle|비둘기집 원리]]의 2에 의해 $c(a) = c(b)$이고 $a < b$인 $a$, $b$가 있다. $a$, $b$는 공차가 $b - a \ge 1$이고 길이가 $2$인 한 색 등차수열이다. 따라서 $\operatorname{W}(r, 2) \le r + 1$이다. $x$를 $x$로 보내는 함수 $\{1, \dots, r\} \to \{1, \dots, r\}$은 단사인 $r$-색칠이므로 서로 다른 두 수의 색이 늘 다르고, 한 색인 길이 $2$의 등차수열이 없다. 따라서 $\operatorname{W}(r, 2) > r$이고, $\operatorname{W}(r, 2) \ge r + 1$이다.

**(4)의 증명.** *$\operatorname{W}(2, 3) > 8$.* $1, 2, 5, 6$을 색 $0$, $3, 4, 7, 8$을 색 $1$로 칠한다. 이 색칠에서 $x$와 $x + 4$($1 \le x \le 4$)의 색은 같고, $x$와 $x + 2$($1 \le x \le 6$)의 색은 다르다. $\{1, \dots, 8\}$에 있는 길이 $3$인 등차수열 $a, a + d, a + 2d$에서 $2d \le 7$이므로 $d$는 $1$, $2$, $3$ 가운데 하나이다. $d = 1$이면 $a$와 $a + 2$의 색이 다르다. $d = 2$이면 $a$와 $a + 2$의 색이 다르다. $d = 3$이면 $a + 6 \le 8$이므로 $a \le 2$이고, $a$와 $a + 4$의 색이 같으며 $a + 4$와 $a + 6$의 색이 다르므로 $a$와 $a + 6$의 색이 다르다. 따라서 한 색인 것이 없다.

*$\operatorname{W}(2, 3) \le 9$.* 두 색을 $0$, $1$이라 하고, 색칠 $c : \{1, \dots, 9\} \to \{0, 1\}$에 한 색인 길이 $3$의 등차수열이 없다고 하자. 두 색의 이름을 바꾸어도 가정은 그대로이므로 $c(5) = 0$이라 해도 된다. 등차수열의 두 항의 색이 같으면 나머지 항의 색은 그와 달라야 한다는 것을 거듭 쓴다.

*(가) $c(4) = c(6) = 0$인 경우.* $4, 5, 6$이 한 색이 되어 어긋난다.

*(나) $c(4) = c(6) = 1$인 경우.* $2, 4, 6$에서 $c(2) = 0$이고 $4, 6, 8$에서 $c(8) = 0$이다. 그러면 $2, 5, 8$이 한 색이 되어 어긋난다.

*(다) $c(4) = 0$, $c(6) = 1$인 경우.* 다음이 차례로 강제된다.

- $3, 4, 5$에서 $c(4) = c(5) = 0$이므로 $c(3) = 1$이다.
- $3, 6, 9$에서 $c(3) = c(6) = 1$이므로 $c(9) = 0$이다.
- $5, 7, 9$에서 $c(5) = c(9) = 0$이므로 $c(7) = 1$이다.
- $6, 7, 8$에서 $c(6) = c(7) = 1$이므로 $c(8) = 0$이다.
- $2, 5, 8$에서 $c(5) = c(8) = 0$이므로 $c(2) = 1$이다.
- $1, 5, 9$에서 $c(5) = c(9) = 0$이므로 $c(1) = 1$이다.

그러면 $c(1) = c(2) = c(3) = 1$이어서 $1, 2, 3$이 한 색이 되어 어긋난다.

*(라) $c(4) = 1$, $c(6) = 0$인 경우.* $c'(x) = c(10 - x)$로 두면 $c'$은 $\{1, \dots, 9\}$의 두 색칠이다. $a, a + d, a + 2d$가 $c'$에 대하여 한 색이면 $10 - a - 2d, 10 - a - d, 10 - a$가 $c$에 대하여 한 색인 등차수열이므로, $c'$에도 한 색인 길이 $3$의 등차수열이 없다. 그런데 $c'(5) = 0$, $c'(4) = c(6) = 0$, $c'(6) = c(4) = 1$이므로 (다)에 의해 어긋난다.

네 경우가 $c(4)$, $c(6)$의 모든 값을 다루므로 $\operatorname{W}(2, 3) \le 9$이다. $\operatorname{W}(2, 3) > 8$과 함께 $\operatorname{W}(2, 3) = 9$이다.
:::

## 예시와 반례

:::example[$8$까지의 다른 색칠]
$\{1, \dots, 8\}$의 색을 차례로 적을 때 증명의 색칠은 $0\,0\,1\,1\,0\,0\,1\,1$입니다. $0\,1\,0\,1\,1\,0\,1\,0$에도 한 색인 길이 $3$의 등차수열이 없습니다. 색 $0$인 수는 $1, 3, 6, 8$이고 색 $1$인 수는 $2, 4, 5, 7$입니다. $1, 3, 6, 8$에서 두 수를 골라 차를 보면 $3 - 1 = 2$, $6 - 1 = 5$, $8 - 1 = 7$, $6 - 3 = 3$, $8 - 3 = 5$, $8 - 6 = 2$입니다. 등차수열의 첫 항과 끝 항의 차는 짝수이므로 $1, 3$과 $6, 8$만 보면 되고, 가운데 수 $2$와 $7$은 색 $1$입니다. $2, 4, 5, 7$에서는 차가 짝수인 것이 $2, 4$와 $5, 7$이고 가운데 수 $3$과 $6$은 색 $0$입니다.
:::

:::counterexample[$9$를 더할 수 없는 $0\,0\,1\,1\,0\,0\,1\,1$]
증명의 색칠에 $9$의 색을 더해 봅시다. $9$를 색 $0$으로 칠하면 $1, 5, 9$가, 색 $1$로 칠하면 $7, 8, 9$가 한 색입니다. 이것은 이 색칠 하나를 늘릴 수 없다는 말일 뿐이고, $\operatorname{W}(2, 3) \le 9$의 증명이 되지는 않습니다. $\{1, \dots, 8\}$의 다른 색칠도 모두 늘릴 수 없다는 것까지 보여야 하고, 증명의 네 경우가 그 일을 합니다.
:::

## 확인 질문

:::check[$\{1, \dots, 9\}$에서 $5$가 가운데 항인 등차수열]
$\{1, \dots, 9\}$에 있는 길이 $3$인 등차수열 가운데 $5$가 가운데 항인 것은 몇 개입니까? $1$이 가운데 항인 것은 몇 개입니까?

$5$가 가운데 항이면 $5 - d$, $5$, $5 + d$이고 $1 \le d \le 4$이므로 $4$개입니다. $1$이 가운데 항이면 첫 항 $1 - d$가 $1$보다 작으므로 하나도 없습니다.
:::

:::check[$\operatorname{W}(3, 3)$에 관해 바로 말할 수 있는 것]
이 항목과 [[van-der-waerden-theorem|판데르바르던 정리]]의 (4)만으로 $\operatorname{W}(3, 3)$에 관해 무엇을 말할 수 있습니까? $\operatorname{W}(3, 3) > 9$임을 색칠 하나로 보이세요.

단조성에 의해 $\operatorname{W}(3, 3) \ge \operatorname{W}(2, 3) = 9$입니다. $\{1, \dots, 8\}$을 증명의 색칠로 칠하고 $9$를 셋째 색 $2$로 칠하면, 색 $2$인 수는 하나뿐이고 색 $0$, $1$인 수에는 한 색인 길이 $3$의 등차수열이 없습니다. 따라서 $\operatorname{W}(3, 3) > 9$입니다.
:::
