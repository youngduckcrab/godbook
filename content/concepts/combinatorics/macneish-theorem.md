---
title: 맥니시의 정리
title_en: MacNeish's Theorem
aliases: [직교 배열의 곱, 라틴 방진의 곱, 직교하는 라틴 방진의 곱, MacNeish theorem, product of orthogonal arrays, direct product of Latin squares]
kind: theorem
field: combinatorics
msc: ["05B15"]
level: undergrad
summary: 위수 m과 위수 n의 직교 배열을 좌표마다 짝지으면 위수 mn의 직교 배열이 된다. 따라서 2 이상인 n을 서로 다른 소수의 거듭제곱의 곱으로 쓰면 가장 작은 거듭제곱에서 1을 뺀 개수만큼 위수 n인 서로 직교하는 라틴 방진이 있고, n이 홀수이거나 4의 배수이면 직교하는 두 방진이 있다.
requires: [set, cartesian-product, function, finite-set, sum-over-a-finite-set, strong-induction, prime-number, prime-power-divisors, prime-factorization-exists, euclids-lemma, divisibility, even-and-odd, latin-square, orthogonal-latin-squares, latin-squares-from-finite-fields]
proof: full
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "17.3절, Theorem 17.1 (MacNeish) 과 증명 p.177; 17.4절, Proposition 17.7 과 증명, Corollary 17.4 p.179; Lemma 17.2 와 증명 pp.180–181"
    checked: original
    note: "Theorem 17.1 은 같은 거리의 두 MDS 부호를 좌표마다 짝지은 것이 다시 MDS 부호라는 것이고, 거리가 좌표의 개수보다 하나 작은 경우가 (1)이다. 출처는 원소의 개수와 두 원소의 거리로 증명하고, 이 항목은 두 좌표의 값을 정하면 원소가 하나라는 것을 바로 확인한다. Proposition 17.7 이 (3)이고 Corollary 17.4 가 (4)이다. Lemma 17.2 의 증명은 약수가 모두 5 이상인 위수에 서로 직교하는 네 방진이 있다는 것을 Proposition 17.7 에서 얻어 쓴다. (5)이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "4.3 Latin Squares, 곱 A × B 의 정의 pp.80–81, Theorem 4.3.11, 4.3.12 와 증명 p.81, 위수 4k 의 구성 p.82"
    checked: original
    note: "출처는 작은 방진의 칸마다 다른 방진의 사본을 넣어 곱을 만들고, 두 방진씩 직교하면 곱도 직교한다는 것을 증명한다. (2)의 s = 2 인 경우이다. 위수 4k 는 2 의 거듭제곱과 홀수의 곱으로 나누고, 위수 4 와 8 의 직교하는 두 방진을 표로 적어 되풀이해 곱한다. 이 항목은 2 의 거듭제곱에서도 유한체의 방진을 쓴다. p.81 은 위수 4 와 3 인 방진의 곱을 위수 12 인 표로 적는다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "부록 A, Theorem A.0.1 뒤의 문단 p.A-8, N(n) 의 목록 p.A-9"
    checked: original
    note: "서로 직교하는 라틴 방진의 최대 개수를 N(n) 으로 쓰고, N(nm) 이 N(n) 과 N(m) 의 작은 쪽 이상이라고 적는다. (2)이다. 오일러가 홀수인 위수와 4 의 배수인 위수에서 직교하는 두 방진을 얻었다는 것도 적는다. (4)이다. 증명은 적지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
직교 배열과 그 좌표, 기호의 집합, "위수 $n$인 서로 직교하는 라틴 방진 $s$개가 있다"는 [[orthogonal-latin-squares|직교하는 라틴 방진과 직교 배열]]의 것이다. 거듭제곱 $p^e$은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이고 나누어떨어짐 $a \mid b$는 [[divisibility|나누어떨어짐]]의 것이다. 아래에서 $m$, $n$은 자연수이고 $s$는 $0$ 이상인 정수이다.

1. (배열의 곱) $r \ge 2$가 정수이고, $\mathcal{A}$가 기호의 집합이 $X_1, \dots, X_r$이고 위수가 $m$인 직교 배열이며 $\mathcal{B}$가 기호의 집합이 $Y_1, \dots, Y_r$이고 위수가 $n$인 직교 배열이라 하자. $\mathcal{A}$의 원소 $(a_1, \dots, a_r)$과 $\mathcal{B}$의 원소 $(b_1, \dots, b_r)$마다
   $$\bigl((a_1, b_1), \dots, (a_r, b_r)\bigr)$$
   을 모은 집합은 기호의 집합이 $X_1 \times Y_1, \dots, X_r \times Y_r$이고 위수가 $mn$인 직교 배열이다.
2. (방진의 개수) 위수 $m$인 서로 직교하는 라틴 방진 $s$개가 있고 위수 $n$인 서로 직교하는 라틴 방진 $s$개가 있으면, 위수 $mn$인 서로 직교하는 라틴 방진 $s$개가 있다.
3. (맥니시의 정리) 소수 $p$와 자연수 $e$가 $p^e \mid n$이고 $p^{e+1} \nmid n$이면 언제나 $p^e \ge s + 1$이라고 하자. 그러면 위수 $n$인 서로 직교하는 라틴 방진 $s$개가 있다.
4. (직교하는 쌍) $n$이 홀수이거나 $4 \mid n$이면, 위수 $n$인 직교하는 라틴 방진 두 개가 있다.
5. ($2$와 $3$으로 나누어떨어지지 않는 위수) $2 \nmid n$이고 $3 \nmid n$이면, 위수 $n$인 서로 직교하는 라틴 방진 네 개가 있다.
:::

:::english
Orthogonal arrays, their coordinates and symbol sets, and the phrase "there are $s$ mutually orthogonal Latin squares of order $n$" are as in the entry on orthogonal Latin squares and orthogonal arrays. Below, $m$ and $n$ are positive integers and $s$ is a nonnegative integer.

1. (Products of arrays) Let $r \ge 2$ be an integer, let $\mathcal{A}$ be an orthogonal array of order $m$ with symbol sets $X_1, \dots, X_r$, and let $\mathcal{B}$ be an orthogonal array of order $n$ with symbol sets $Y_1, \dots, Y_r$. The set of all
   $$\bigl((a_1, b_1), \dots, (a_r, b_r)\bigr),$$
   over the elements $(a_1, \dots, a_r)$ of $\mathcal{A}$ and $(b_1, \dots, b_r)$ of $\mathcal{B}$, is an orthogonal array of order $mn$ with symbol sets $X_1 \times Y_1, \dots, X_r \times Y_r$.
2. (Number of squares) If there are $s$ mutually orthogonal Latin squares of order $m$ and $s$ of order $n$, then there are $s$ mutually orthogonal Latin squares of order $mn$.
3. (MacNeish's theorem) Suppose that $p^e \ge s + 1$ whenever $p$ is a prime and $e$ a positive integer with $p^e \mid n$ and $p^{e+1} \nmid n$. Then there are $s$ mutually orthogonal Latin squares of order $n$.
4. (Orthogonal pairs) If $n$ is odd or $4 \mid n$, there are two orthogonal Latin squares of order $n$.
5. (Orders divisible by neither $2$ nor $3$) If $2 \nmid n$ and $3 \nmid n$, there are four mutually orthogonal Latin squares of order $n$.
:::

## 직관

위수 $3$의 방진과 위수 $4$의 방진이 있으면 위수 $12$의 방진을 만들 수 있습니다. 큰 표를 $3 \times 3$개의 구역으로 나누고 구역마다 $4 \times 4$ 방진을 하나씩 넣되, 구역의 자리에 따라 기호에 색을 입힙니다. 색은 위수 $3$의 방진이 정합니다. 그러면 큰 표의 기호는 (색, 작은 기호)의 짝이고, 행도 열도 짝입니다.

배열로 적으면 더 간단합니다. 좌표마다 두 배열의 값을 짝지어 적기만 하면 됩니다. 두 좌표의 짝을 정하면 첫 배열의 두 좌표와 둘째 배열의 두 좌표가 각각 정해지고, 각 배열에서 원소가 하나씩 정해집니다.

소수의 거듭제곱인 위수에는 유한체가 방진을 넉넉히 줍니다. $n$을 소수의 거듭제곱으로 나눈 다음 곱으로 이어 붙이면, 가장 작은 조각이 줄 수 있는 개수만큼은 $n$에서도 얻습니다. 예를 들어 $45 = 9 \cdot 5$에서는 $8$개와 $4$개 가운데 작은 $4$개를 얻습니다.

## 증명

:::idea
배열의 곱은 좌표마다 짝짓는 것이고, 두 좌표에 관한 조건이 두 배열로 나뉜다. (3)은 $n$에서 소수 하나의 거듭제곱을 떼어 내는 귀납법이다.
:::

:::hint
$n = p^e m$이고 $p \nmid m$일 때, $m$을 나누는 다른 소수의 거듭제곱이 $n$에서와 같은 조건을 만족하는지 확인하라.
:::

:::proof
**(1)의 증명.** 그 집합을 $\mathcal{C}$라 하자. $X_i \times Y_i$는 원소를 $mn$개 갖는다([[sum-over-a-finite-set|유한집합 위의 합]]의 (7)). $\mathcal{C}$의 원소는 $i$번째 항의 두 성분이 $a_i$, $b_i$이므로 $\mathcal{A}$의 원소와 $\mathcal{B}$의 원소를 하나씩으로 정한다. $1 \le i < j \le r$이고 $(a, b) \in X_i \times Y_i$, $(a', b') \in X_j \times Y_j$라 하자. $\mathcal{C}$의 원소의 $i$번째 항이 $(a, b)$이고 $j$번째 항이 $(a', b')$인 것은 정확히 $a_i = a$, $a_j = a'$이고 $b_i = b$, $b_j = b'$일 때이다. 그런 $\mathcal{A}$의 원소가 정확히 하나, 그런 $\mathcal{B}$의 원소가 정확히 하나이므로 그런 $\mathcal{C}$의 원소도 정확히 하나이다.

**(2)의 증명.** [[orthogonal-latin-squares|직교하는 라틴 방진과 직교 배열]]의 (4)에 의해 좌표가 $s + 2$개이고 위수가 $m$, $n$인 직교 배열이 하나씩 있다. (1)에 의해 좌표가 $s + 2$개이고 위수가 $mn$인 직교 배열이 있고, 직교하는 라틴 방진과 직교 배열의 (2)의 (ii)에 의해 서로 직교하는 라틴 방진 $s$개를 얻는다.

**(3)의 증명.** $s$를 고정하고 $n$에 관한 [[strong-induction|강한 귀납법]]을 쓴다. $n = 1$이면 직교하는 라틴 방진과 직교 배열의 (4)에 의해 모든 $s$에서 성립한다. $n \ge 2$이고 $n$보다 작은 자연수에서 (3)이 성립한다고 하자. $n$은 (3)의 가정을 만족한다고 한다.

[[prime-factorization-exists|소인수분해의 존재]]에 의해 $n$을 나누는 소수 $p$가 있다. 소수의 거듭제곱과 그 약수의 (5)에 의해 $n = p^e m$이고 $p \nmid m$인 정수 $e \ge 0$과 자연수 $m$이 있고, $p \mid n$이므로 $e \ge 1$이다. 같은 (5)에 의해 $p^e \mid n$이고 $p^{e+1} \nmid n$이므로 가정에서 $p^e \ge s + 1$이다. [[latin-squares-from-finite-fields|유한체에서 얻는 직교하는 라틴 방진]]의 (2)에 의해 위수 $p^e$인 서로 직교하는 라틴 방진 $s$개가 있다.

$m$도 (3)의 가정을 만족함을 보이자. $q$가 소수이고 $f$가 자연수이며 $q^f \mid m$이고 $q^{f+1} \nmid m$이라 하자. $q \mid m$이고 $p \nmid m$이므로 $q \ne p$이다. $q \mid p^e$이면 [[euclids-lemma|유클리드 보조정리]]의 2에 의해 $q \mid p$이고, $p$의 양의 약수는 $1$과 $p$뿐이므로 $q = p$가 되어 모순이다. 곧 $q \nmid p^e$이다. $m \mid n$이므로 $q^f \mid n$이다. $q^{f+1} \mid n = m \cdot p^e$이면 소수의 거듭제곱과 그 약수의 (4)에 의해 $q^{f+1} \mid m$이 되어 모순이므로 $q^{f+1} \nmid n$이다. $n$에 관한 가정에서 $q^f \ge s + 1$이다.

$p^e \ge 2$이므로 $m < n$이다. 귀납 가정에 의해 위수 $m$인 서로 직교하는 라틴 방진 $s$개가 있고, (2)에 의해 위수 $n = p^e m$인 것도 $s$개가 있다.

**(4)의 증명.** (3)을 $s = 2$로 쓴다. $p$가 소수이고 $e \ge 1$이며 $p^e \mid n$, $p^{e+1} \nmid n$이라 하자. $p \ge 3$이면 $p^e \ge p \ge 3$이다. $p = 2$이면 $2 \mid n$이므로 $n$은 홀수가 아니고 가정에 의해 $4 \mid n$이다. $2^{e+1} \nmid n$이므로 $e \ne 1$이고, $e \ge 2$이므로 $2^e \ge 4$이다. 두 경우 모두 $p^e \ge 3$이다.

**(5)의 증명.** (3)을 $s = 4$로 쓴다. $p$가 소수이고 $p^e \mid n$, $e \ge 1$이면 $p \mid n$이므로 $p \ne 2$, $p \ne 3$이다. $4 = 2 \cdot 2$는 소수가 아니므로 $p \ge 5$이고 $p^e \ge p \ge 5$이다.
:::

## 예시와 반례

:::example[위수 2의 방진의 곱]
$\mathbb{Z}_2$의 덧셈표 두 개를 곱하면, 행과 열과 기호가 $\{0, 1\} \times \{0, 1\}$의 원소인 위수 $4$의 라틴 방진을 얻습니다. $(a, b)$를 대괄호와 쉼표 없이 $ab$로 적으면 다음과 같습니다.
$$
\begin{matrix}
00 & 01 & 10 & 11 \\
01 & 00 & 11 & 10 \\
10 & 11 & 00 & 01 \\
11 & 10 & 01 & 00
\end{matrix}
$$
행과 열의 순서는 둘 다 $00, 01, 10, 11$입니다. 왼쪽 위의 $2 \times 2$ 구역과 오른쪽 아래의 구역에서는 기호의 첫 자리가 $0$이고, 다른 두 구역에서는 $1$입니다.
:::

:::example[위수 12와 15와 35]
$12 = 2^2 \cdot 3$이면 조건을 확인할 거듭제곱은 $4$와 $3$이고, (3)은 $s = 2$까지 줍니다. $15 = 3 \cdot 5$이면 $3$과 $5$이므로 역시 $s = 2$입니다. $35 = 5 \cdot 7$은 $2$로도 $3$으로도 나누어떨어지지 않으므로 (5)에 의해 네 개가 있습니다.
:::

:::counterexample[(4)의 조건에서 빠지는 위수]
$n = 2$는 홀수도 아니고 $4$의 배수도 아닙니다. 그리고 위수 $2$인 직교하는 라틴 방진 두 개는 없습니다. 그러므로 (4)의 조건을 그냥 없앨 수는 없습니다.

$n = 6 = 2 \cdot 3$도 (4)의 조건을 만족하지 않습니다. 이때 (3)의 조건을 만족하는 $s$는 $2 \ge s + 1$인 $0$과 $1$뿐이어서, 이 정리는 위수 $6$인 직교하는 두 방진에 관하여 아무것도 말하지 않습니다. (3)은 충분조건입니다.
:::

## 확인 질문

:::check[위수 $36$에서 (3)이 주는 $s$는 어디까지일까요?]
$36 = 2^2 \cdot 3^2$이므로 확인할 거듭제곱은 $4$와 $9$입니다. $4 \ge s + 1$이고 $9 \ge s + 1$이어야 하므로 $s \le 3$입니다. 위수 $4$의 방진 세 개와 위수 $9$의 방진 세 개를 짝지어 곱하면 됩니다.
:::

:::check[(3)의 조건에서 $p^{e+1} \nmid n$을 빼고 모든 $p^e \mid n$에 대하여 $p^e \ge s + 1$이라고 하면 무엇이 달라질까요?]
조건이 더 세져서 얻는 것이 줄어듭니다. $n = 4$이면 $2 \mid 4$이므로 $2 \ge s + 1$이어야 하고 $s \le 1$만 남습니다. 원래의 조건은 $n$에 들어 있는 가장 높은 거듭제곱 $4$만 보므로 $s = 3$까지 줍니다.
:::
