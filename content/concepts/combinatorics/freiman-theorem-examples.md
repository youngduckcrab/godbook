---
title: 프라이만 정리의 예
title_en: Examples for Freiman's Theorem
aliases: [프라이만 정리의 역, 덧셈집합이 작은 집합의 예, converse of Freiman's theorem, examples of sets with small doubling]
kind: proposition
field: combinatorics
msc: ["11P70", "11B13", "11B25"]
level: undergrad
summary: 차원이 작고 크기가 원래 집합의 상수배 이하인 일반화 등차수열에 담긴 집합은 덧셈집합이 작다. 이 역방향에서 담는 등차수열의 차원의 하한이 나오고, 격자꼴의 집합은 차원 2 가 꼭 필요하다는 것을, 2의 거듭제곱의 집합은 배증 상수가 크면 상수도 커야 한다는 것을 보여 준다.
requires: [set, subset, finite-set, subset-of-finite-set, absolute-value, divisibility, power-of-a-real-number, finite-product-of-reals, sumset, ruzsa-calculus-examples, generalized-arithmetic-progression, freiman-theorem]
proof: full
sources:
  - ref: green-ruzsa-freiman-theorem
    loc: "1. Introduction, 프라이만 정리를 진술하기에 앞서 등차수열에 담긴 집합의 덧셈집합을 어림하는 대목, p. 1"
    checked: original
    note: "(1)은 출처가 정리의 동기로 적는 관찰이다. 출처는 겹침 없는 등차수열로 적고, 이 항목은 겹침이 있어도 되는 꼴로 증명한다. (2)–(4)는 이 사이트의 앞 항목의 계산에 (1)을 써서 얻는다."
  - ref: sanders-structure-of-set-addition
    loc: "1. Introduction, 식 (1.1), p. 3"
    checked: original
    note: "차원이 낮은 등차수열 꼴의 집합과 원소가 적은 집합의 합에 담기고 크기가 견줄 만하면 덧셈집합이 작다는 것을 적는다. (1)과 같은 발상이다."
  - ref: green-finite-field-models
    loc: "10. Freiman's Theorem, Theorem 10.1 뒤의 문단들, p. 20"
    checked: original
    note: "원소가 두 개인 체 위의 공간에서, 부분공간에 그것과 무관한 K 개의 점을 더하면 배증 상수가 K 이하인데 그것을 담는 부분공간의 잉여류의 크기는 거의 2^K 배가 된다고 적는다. 담는 집합의 상수가 배증 상수보다 작아질 수 없다는 (4)처럼 상수의 하한을 예로 보이는 대목이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
일반화 등차수열과 그 차원, 길이, 겹침 없다는 말은 [[generalized-arithmetic-progression|일반화 등차수열]]의 것이고, 배증 상수 $\frac{|A + A|}{|A|}$는 [[ruzsa-calculus-examples|루자의 계산의 예]]의 것이다.

1. (프라이만 정리의 역) $G$가 덧셈 표기로 쓰는 아벨군이고 $A$가 $G$의 공집합이 아닌 유한 부분집합이라 하자. $C$가 실수이고, $A$가 차원이 $d$이고 $|P| \le C|A|$인 일반화 등차수열 $P$에 포함되면
   $$
   |A + A| \le 2^d C |A|
   $$
   이다. $P$는 겹침이 있어도 된다. $P$의 길이의 곱이 $C|A|$ 이하이면 $|P| \le C|A|$이므로 이 결론이 성립한다.
2. (격자꼴) $m, n \ge 2$와 $M \ge 2m - 1$이 정수이고
   $$
   \begin{aligned}
   A = \{x + My : {}&0 \le x \le m - 1, \\
   &0 \le y \le n - 1\} \subseteq \mathbb{Z}
   \end{aligned}
   $$
   라 하자($x$, $y$는 정수).
   - (i) $A$는 시작점이 $0$, 공차가 $1, M$, 길이가 $m, n$이고 차원이 $2$인 겹침 없는 일반화 등차수열이고, $|A + A| < 4|A|$이다.
   - (ii) $\mathbb{Z}$의 차원이 $1$인 일반화 등차수열이 $A$를 포함하면 그 길이는 $M(n - 1) + m$ 이상이다. 따라서 $m$, $n$을 정해 두면, $M$이 커질 때 $A$를 담는 차원 $1$의 일반화 등차수열의 길이는 $|A| = mn$의 어떤 정해진 상수배로도 눌리지 않는다.
3. (두 구간) (2)에서 $n = 2$이면 $|A| = 2m$이고 $|A + A| = 3(2m - 1) < 3|A|$이다.
4. (상수의 하한) $A$와 $P$, $d$, $C$가 (1)과 같고 $A$의 배증 상수가 $K$이면 $2^d C \ge K$이다. 특히 $n$이 자연수이고 $A = \{2^i : 0 \le i \le n - 1\} \subseteq \mathbb{Z}$이면 $2^d C \ge \frac{n + 1}{2}$이다.
:::

:::english
Generalized arithmetic progressions, their dimension, lengths and properness are as in their own entry, and the doubling constant $\frac{|A + A|}{|A|}$ is as in the entry on examples for the Ruzsa calculus.

1. (Converse of Freiman's theorem) Let $G$ be an abelian group written additively and $A$ a nonempty finite subset of $G$. If $C$ is a real number and $A$ is contained in a generalized arithmetic progression $P$ of dimension $d$ with $|P| \le C|A|$, then
   $$
   |A + A| \le 2^d C |A|.
   $$
   The progression $P$ need not be proper. If the product of the lengths of $P$ is at most $C|A|$, then $|P| \le C|A|$, so the conclusion holds.
2. (Grids) Let $m, n \ge 2$ and $M \ge 2m - 1$ be integers and let
   $$
   \begin{aligned}
   A = \{x + My : {}&0 \le x \le m - 1, \\
   &0 \le y \le n - 1\} \subseteq \mathbb{Z},
   \end{aligned}
   $$
   where $x$, $y$ are integers.
   - (i) $A$ is the proper generalized arithmetic progression of dimension $2$ with base point $0$, steps $1, M$ and lengths $m, n$, and $|A + A| < 4|A|$.
   - (ii) If a generalized arithmetic progression of dimension $1$ in $\mathbb{Z}$ contains $A$, then its length is at least $M(n - 1) + m$. Hence, for fixed $m$ and $n$, as $M$ grows the length of a generalized arithmetic progression of dimension $1$ containing $A$ is not bounded by any fixed multiple of $|A| = mn$.
3. (Two intervals) If $n = 2$ in (2), then $|A| = 2m$ and $|A + A| = 3(2m - 1) < 3|A|$.
4. (Lower bound for the constants) If $A$, $P$, $d$, $C$ are as in (1) and $K$ is the doubling constant of $A$, then $2^d C \ge K$. In particular, if $n$ is a positive integer and $A = \{2^i : 0 \le i \le n - 1\} \subseteq \mathbb{Z}$, then $2^d C \ge \frac{n + 1}{2}$.
:::

## 직관

[[freiman-theorem|프라이만 정리]]는 덧셈집합이 작으면 일반화 등차수열에 담긴다는 어려운 방향입니다. (1)은 쉬운 방향입니다. 상자 $P$를 두 배로 늘린 것은 $P$ $2^d$개로 덮이고, $A + A$는 그 안에 있습니다. 두 방향을 합치면, 덧셈집합이 작다는 성질과 차원이 낮고 크기가 비슷한 일반화 등차수열에 담긴다는 성질은 상수를 바꾸는 것을 빼면 같은 말입니다.

(2)는 정리에 왜 여러 차원이 필요한지 보여 줍니다. 격자꼴의 집합은 두 방향의 걸음을 가지고 있고, 한 방향의 걸음으로 모두 밟으려면 빈 곳까지 밟아야 합니다. 빈 곳은 $M$과 함께 얼마든지 넓어집니다.

(4)는 상수가 $K$와 함께 커질 수밖에 없다는 것입니다. $2$의 거듭제곱처럼 덧셈의 우연한 일치가 거의 없는 집합은 일반화 등차수열에 넣더라도 차원이나 크기 가운데 하나를 크게 써야 합니다.

## 증명

:::idea
(1)은 $A + A \subseteq P + P$와 일반화 등차수열의 크기 어림입니다. (4)는 (1)을 거꾸로 읽은 것이고, (2)는 $0$과 $1$이 함께 들어 있다는 것이 공차를 정해 버린다는 데서 나옵니다.
:::

:::hint
$\mathbb{Z}$의 등차수열이 $0$과 $1$을 품으면 공차는 $1$의 약수입니다.
:::

:::proof
**(1)** $A + A \subseteq P + P$이고(덧셈집합의 (2)의 (i)), 일반화 등차수열의 (2)의 (iii)에 의해
$$
\begin{aligned}
|A + A| &\le |P + P| \\
&\le 2^d |P| \le 2^d C|A|
\end{aligned}
$$
이다. $|P|$가 길이의 곱 이하라는 것은 일반화 등차수열의 (1)이다.

**(2)** (i) $A$는 정의에 의해 진술의 자료로 적은 일반화 등차수열이다. 루자의 계산의 예의 (2)에 의해 $|A| = mn$이고 $|A + A| < 4|A|$이다. $|A|$가 길이의 곱과 같으므로 일반화 등차수열의 (1)에 의해 겹침 없다.

(ii) $P = \{x_0 + lv : 0 \le l < L\}$이 $A$를 포함한다고 하자. $m \ge 2$이므로 $0, 1 \in A$이고, $x_0 + lv = 0$, $x_0 + l'v = 1$인 $l$, $l'$이 있다. $(l' - l)v = 1$이므로 $v$는 $1$의 약수, 곧 $1$이거나 $-1$이다. 그러면 $P$는 연속한 정수 $L$개의 집합이다. $A$는 $0$과 $M(n - 1) + m - 1$을 원소로 가지므로 $L \ge M(n - 1) + m$이다. $n \ge 2$이므로 $m$과 $n$을 정해 두고 $M$을 크게 하면 이 하한은 어떤 정해진 수보다도 커진다.

**(3)** 루자의 계산의 예의 (2)에서 $n = 2$로 두면 $|A| = 2m$이고 $|A + A| = (2m - 1) \cdot 3 = 6m - 3 < 6m$이다.

**(4)** $K|A| = |A + A| \le 2^d C|A|$이고 $|A| > 0$이므로 $K \le 2^d C$이다. $A = \{2^i : 0 \le i \le n - 1\}$의 배증 상수는 루자의 계산의 예의 (3)에 의해 $\frac{n + 1}{2}$이다.
:::

## 예시와 반례

:::example[3 × 4 격자]
$m = 3$, $n = 4$, $M = 10$이면 $A = \{0, 1, 2, 10, 11, 12, 20, 21, 22, 30, 31, 32\}$입니다. $|A| = 12$이고 $|A + A| = 5 \cdot 7 = 35 < 48$입니다. 차원 $1$로 담으려면 길이가 $10 \cdot 3 + 3 = 33$ 이상이어야 합니다. $M = 1000$으로 바꾸면 $|A|$와 $|A + A|$는 그대로인데 이 길이는 $3003$이 됩니다.
:::

:::example[2의 거듭제곱에서 상수를 견주기]
$A = \{1, 2, 4, \dots, 2^{n-1}\}$을 담는 방법 두 가지를 봅시다. 공차를 $A$의 원소로 하고 길이를 모두 $2$로 하면 차원은 $n$이고, 원소는 $0$부터 $2^n - 1$까지의 정수 $2^n$개입니다. 이때 $C = \frac{2^n}{n}$입니다. 구간 $\{1, 2, \dots, 2^{n-1}\}$에 담으면 차원은 $1$이고 길이는 $2^{n-1}$입니다. 이때 $C = \frac{2^{n-1}}{n}$입니다. 두 방법 모두 $C$가 $n$과 함께 커집니다. (4)에 의해 어떤 방법으로도 차원과 $C$를 $n$에 상관없이 함께 묶어 둘 수는 없습니다.
:::

:::counterexample[담긴다는 것만으로는 덧셈집합이 작지 않다]
(1)에서 $|P| \le C|A|$라는 조건을 빼면, $C$에 해당하는 것이 $A$에 따라 달라지므로 덧셈집합의 크기를 $|A|$의 정해진 상수배로 누를 수 없습니다. $A = \{2^i : 0 \le i \le n - 1\}$은 언제나 차원 $1$인 일반화 등차수열 $\{1, 2, \dots, 2^{n-1}\}$에 담기지만, 배증 상수 $\frac{n + 1}{2}$은 $n$과 함께 얼마든지 커집니다.
:::

## 확인 질문

:::check[$A$가 부분군이면 (1)에서 어떤 말을 얻나요?]
$\mathbb{Z}$의 유한한 부분군은 $\{0\}$뿐이므로 정수에서는 새로운 것이 없습니다. $\mathbb{Z}_n$ 자신은 시작점 $[0]$, 공차 $[1]$, 길이 $n$인 차원 $1$의 겹침 없는 일반화 등차수열이고 $C = 1$입니다. (1)은 $|A + A| \le 2|A|$를 주지만 실제로는 $|A + A| = |A|$입니다. (1)의 어림은 언제나 정확한 것은 아닙니다.
:::

:::check[(1)과 프라이만 정리를 합치면 상수는 어떻게 바뀌나요?]
$|A + A| \le K|A|$에서 시작해 프라이만 정리를 쓰면 차원 $d(K)$와 $C = 2^{d(K)}K^4$을 얻습니다. 거기에 (1)을 쓰면 $|A + A| \le 4^{d(K)}K^4|A|$가 되어 처음의 $K$보다 훨씬 나쁩니다. 두 방향은 성질로서는 서로 역이지만 상수를 되돌려 주지는 않습니다.
:::
