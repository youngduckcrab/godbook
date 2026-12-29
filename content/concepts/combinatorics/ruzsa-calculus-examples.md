---
title: 루자의 계산의 예
title_en: Examples for the Ruzsa Calculus
aliases: [배증이 작은 집합의 예, 배증이 큰 집합의 예, examples of sets with small doubling]
kind: proposition
field: combinatorics
msc: ["11B13", "11B30", "11P70"]
level: undergrad
summary: 등차수열, 두 방향으로 늘어놓은 격자꼴의 집합, 2 의 거듭제곱의 집합, 부분군에 한 점을 보탠 집합에서 덧셈집합과 차의 집합의 크기를 정확히 계산한다. 꼬임이 유계인 군의 프라이만 정리의 상수가 배증 상수의 지수함수만큼 커야 하는 예도 든다.
requires: [sumset, iterated-sumset, finite-set, group, subgroup, finite-direct-product, subgroup-generated-by-a-subset, plunnecke-ruzsa-inequality, freiman-theorem-for-bounded-torsion, mathematical-induction, double-counting, image-of-finite-set, prime-power-divisors, left-coset, disjoint-union-count, binomial-coefficient, finite-sums-in-a-ring, power-in-a-group, finite-products-in-a-commutative-ring]
proof: full
sources:
  - ref: sanders-structure-of-set-addition
    loc: "1. Introduction, p. 2; 4. Ruzsa's covering lemma, Proposition 4.3 뒤의 문단, p. 11"
    checked: original
    note: "2쪽은 정수의 유한한 등차수열의 배증이 2 − 1/|A| 라고 적고, (1)에서 k = 2, l = 0 인 경우가 이것이다. 11쪽은 A 를 독립인 원소 2K + 1 개로 잡아 생성하는 부분군의 크기의 아래 어림을 적으며, (5)는 0 을 보태 같은 발상을 계산한 것이다."
  - ref: petridis-plunnecke-estimates
    loc: "1 Introduction, p. 2"
    checked: original
    note: "아벨군이 아닌 군에서 부분군 H 에 한 점을 보탠 집합 H ∪ {x} 가 여러 겹 곱집합의 어림의 반례가 될 수 있다고 적는다. (4)는 같은 꼴의 집합을 아벨군에서 계산한 것이다."
  - ref: green-ruzsa-freiman-theorem
    loc: "1. Introduction, p. 1"
    checked: original
    note: "d 차원 등차수열과, 나타내는 합이 모두 다르다는 뜻의 proper 를 정의하고, proper 인 d 차원 등차수열에 든 집합 A 의 |A + A| 를 2^d 과 그 등차수열의 크기로 누른다. (2)는 2 차원의 경우를 직접 셈한 것이다."
  - ref: green-finite-field-models
    loc: "10. Freiman's Theorem, p. 20"
    checked: original
    note: "원소가 두 개인 체 위의 벡터공간에서 부분공간 H 에 독립인 점 K 개를 보탠 집합은 |A + A| ≤ K|A| 이지만 그것을 담는 가장 작은 부분공간의 잉여류의 크기는 2^K|A| 쯤이라고 적는다. (5)에서 r = 2 인 경우와 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
덧셈집합은 [[sumset|덧셈집합]]의 것이고 $A^{+k,-l}$은 [[iterated-sumset|여러 겹 덧셈집합]]의 것이다. 공집합이 아닌 [[finite-set|유한집합]] $A$에 대하여 $|A + A| / |A|$를 $A$의 **배증 상수**(doubling constant)라 한다.

1. (등차수열) $n$이 자연수이고 $A = \{1, 2, \dots, n\} \subseteq \mathbb{Z}$이면, $0$ 이상인 모든 정수 $k$, $l$에서 $|A^{+k,-l}| = (k + l)(n - 1) + 1$이다. 특히 $|A + A| = |A + (-A)| = 2n - 1$이고 배증 상수는 $2 - \frac{1}{n}$이다.
2. (격자꼴) $m$, $n$이 자연수이고 $M$이 $M \ge 2m - 1$인 정수라 하자. 정수의 집합
   $$
   \begin{aligned}
   A = \{x + My : {}&0 \le x \le m - 1, \\
   &0 \le y \le n - 1\}
   \end{aligned}
   $$
   ($x$, $y$는 정수)에서 $|A| = mn$이고 $|A + A| = (2m - 1)(2n - 1) < 4|A|$이다.
3. ($2$의 거듭제곱) $n$이 자연수이고 $A = \{2^i : 0 \le i \le n - 1\} \subseteq \mathbb{Z}$이면 $|A| = n$이고
   $$
   \begin{aligned}
   |A + A| &= \frac{n(n + 1)}{2}, \\
   |A + (-A)| &= n^2 - n + 1
   \end{aligned}
   $$
   이다. 배증 상수는 $\frac{n + 1}{2}$이다.
4. (부분군과 한 점) $G$가 덧셈 표기로 쓰는 [[group|아벨군]], $H$가 $G$의 유한한 [[subgroup|부분군]], $h = |H|$이고 $x \in G$가 $H$에 속하지 않는다고 하자. $A = H \cup \{x\}$이면 $|A| = h + 1$이고 다음이 성립한다.
   - (i) $x + x \in H$이면 $|A + A| = |A + (-A)| = 2h$이다.
   - (ii) $x + x \notin H$이면 $|A + A| = 2h + 1$이고 $|A + (-A)| = 3h$이다.
5. (생성하는 부분군이 큰 예) $r \ge 2$와 $m \ge 1$이 정수이고 $G$가 $\mathbb{Z}_r$ $m$개의 [[finite-direct-product|직곱]]이라 하자. $1 \le i \le m$에서 $e_i \in G$를 $i$번째 성분이 $[1]$이고 다른 성분이 모두 $[0]$인 원소라 하고 $A = \{0, e_1, \dots, e_m\}$으로 둔다. 그러면 $G$의 모든 원소 $g$에서 $r \cdot g = 0$이고 $|A| = m + 1$이며, $K = \frac{m + 2}{2}$로 두면
   $$
   \begin{gathered}
   |A + A| \le K|A|, \\
   |\langle A \rangle| = r^m = r^{2K - 2}
   \end{gathered}
   $$
   이다. $\langle A \rangle$는 $A$가 [[subgroup-generated-by-a-subset|생성하는 부분군]]이고 $2K - 2 = m$은 정수이다.
:::

:::english
Sumsets are as in the entry on sumsets and $A^{+k,-l}$ is as in the entry on iterated sumsets. For a nonempty finite set $A$ the number $|A + A| / |A|$ is called the **doubling constant** of $A$.

1. (Arithmetic progressions) If $n$ is a natural number and $A = \{1, 2, \dots, n\} \subseteq \mathbb{Z}$, then $|A^{+k,-l}| = (k + l)(n - 1) + 1$ for all integers $k, l \ge 0$. In particular $|A + A| = |A + (-A)| = 2n - 1$ and the doubling constant is $2 - \frac{1}{n}$.
2. (Grid shape) Let $m$, $n$ be natural numbers and $M$ an integer with $M \ge 2m - 1$. For the set of integers
   $$
   \begin{aligned}
   A = \{x + My : {}&0 \le x \le m - 1, \\
   &0 \le y \le n - 1\}
   \end{aligned}
   $$
   ($x$, $y$ integers) we have $|A| = mn$ and $|A + A| = (2m - 1)(2n - 1) < 4|A|$.
3. (Powers of $2$) If $n$ is a natural number and $A = \{2^i : 0 \le i \le n - 1\} \subseteq \mathbb{Z}$, then $|A| = n$ and
   $$
   \begin{aligned}
   |A + A| &= \frac{n(n + 1)}{2}, \\
   |A + (-A)| &= n^2 - n + 1.
   \end{aligned}
   $$
   The doubling constant is $\frac{n + 1}{2}$.
4. (A subgroup and one more point) Let $G$ be an abelian group written additively, $H$ a finite subgroup of $G$, $h = |H|$, and $x \in G$ an element not in $H$. If $A = H \cup \{x\}$, then $|A| = h + 1$ and the following hold.
   - (i) If $x + x \in H$, then $|A + A| = |A + (-A)| = 2h$.
   - (ii) If $x + x \notin H$, then $|A + A| = 2h + 1$ and $|A + (-A)| = 3h$.
5. (An example with a large generated subgroup) Let $r \ge 2$ and $m \ge 1$ be integers and let $G$ be the direct product of $m$ copies of $\mathbb{Z}_r$. For $1 \le i \le m$ let $e_i \in G$ be the element whose $i$-th component is $[1]$ and whose other components are all $[0]$, and put $A = \{0, e_1, \dots, e_m\}$. Then $r \cdot g = 0$ for every element $g$ of $G$, $|A| = m + 1$, and with $K = \frac{m + 2}{2}$ we have
   $$
   \begin{gathered}
   |A + A| \le K|A|, \\
   |\langle A \rangle| = r^m = r^{2K - 2}.
   \end{gathered}
   $$
   Here $\langle A \rangle$ is the subgroup generated by $A$, and $2K - 2 = m$ is an integer.
:::

## 직관

배증 상수는 집합이 얼마나 가지런한지를 재는 수입니다. 등차수열에서는 $2$보다 작고, 두 방향으로 늘어놓은 격자꼴에서는 $4$보다 작습니다. 두 어림 모두 원소가 아무리 많아도 그대로입니다. 반대로 $2$의 거듭제곱처럼 합이 겹치지 않는 집합에서는 배증 상수가 원소의 개수와 함께 커집니다.

(1)은 [[plunnecke-ruzsa-inequality|플뤼네케–루자 부등식]]과 견주어 볼 만합니다. $n \ge 2$일 때 부등식이 주는 어림은 $k + l$이 커지면 거듭제곱으로 늘지만, 등차수열에서 실제 크기는 $k + l$에 비례해 늘어납니다. 부등식은 배증 상수만 아는 모든 집합에 통하는 대신 특별한 집합에서는 느슨합니다.

(4)의 (ii)는 합과 차의 크기가 다를 수 있음을 보여 줍니다. 부분군에서 벗어난 점 하나가 합에서는 잉여류 하나와 점 하나를 더 만들고, 차에서는 잉여류 둘을 더 만듭니다. (5)는 [[freiman-theorem-for-bounded-torsion|꼬임이 유계인 군의 프라이만 정리]]의 어림에 $r$의 거듭제곱이 있는 것이 증명 탓만은 아니라는 것을 보여 줍니다. $A$의 원소는 $m + 1$개뿐인데 생성하는 부분군의 크기는 $r^m$입니다.

## 증명

:::idea
(1), (2)는 덧셈집합을 식으로 적어 원소를 셉니다. (3)은 합과 차가 어느 두 $2$의 거듭제곱 사이에 있는지를 보고, (4)는 $H$의 잉여류로 나눕니다.
:::

:::hint
(3)에서 $i \le j$이면 $2^j < 2^i + 2^j \le 2^{j+1}$입니다.
:::

:::hint
(4)에서 $A + A = H \cup (x + H) \cup \{x + x\}$입니다. 세 집합이 언제 만나나요?
:::

:::proof
**(1)** $0$ 이상인 정수 $a$에 대하여 $I_a = \{0, 1, \dots, a\}$라 하면 $|I_a| = a + 1$이다. $0$ 이상인 정수 $a$, $b$에 대하여 $I_a + I_b = I_{a+b}$이다. $\subseteq$는 분명하고, $s \in I_{a+b}$이면 $s \le a$일 때 $s = s + 0$, $s > a$일 때 $s = a + (s - a)$로 쓰면 되기 때문이다. 따라서 $k$에 대한 [[mathematical-induction|수학적 귀납법]]과 여러 겹 덧셈집합의 (1)에 의해 $(I_{n-1})^{+k} = I_{k(n-1)}$이다. 또 $-I_b = (-b) + I_b$이다. 그러므로
$$
\begin{aligned}
(I_{n-1})^{+k,-l} &= I_{k(n-1)} + \bigl(-I_{l(n-1)}\bigr) \\
&= -l(n - 1) + I_{(k+l)(n-1)}
\end{aligned}
$$
이고 원소가 $(k + l)(n - 1) + 1$개이다(덧셈집합의 (3)의 (iii)). $A = 1 + I_{n-1}$이므로 여러 겹 덧셈집합의 (3)의 (i)에 의해 $|A^{+k,-l}|$도 같다. 뒤의 문장은 $(k, l) = (2, 0), (1, 1)$인 경우이다.

**(2)** 정수 $x$, $x'$이 $0$ 이상 $2m - 2$ 이하이고 정수 $y$, $y'$이 $x + My = x' + My'$을 만족하면 $x = x'$이고 $y = y'$이다. $y = y'$이면 $x = x'$이다. $y \ne y'$이라 하고 $y < y'$이라 해도 된다. 그러면 $x - x' = M(y' - y) \ge M \ge 2m - 1$인데 $x - x' \le 2m - 2$이므로 모순이다. 이 사실을 (가)라 하자.

$0 \le x \le m - 1$이면 $x \le 2m - 2$이므로 (가)와 [[double-counting|두 가지로 세기]]의 (4), [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $|A| = mn$이다. $(x + My) + (x' + My') = (x + x') + M(y + y')$이고 (1)의 증명에서 $I_{m-1} + I_{m-1} = I_{2m-2}$, $I_{n-1} + I_{n-1} = I_{2n-2}$이므로
$$
\begin{aligned}
A + A = \{u + Mv : {}&u \in I_{2m-2}, \\
&v \in I_{2n-2}\}
\end{aligned}
$$
이다. (가)에 의해 $|A + A| = (2m - 1)(2n - 1)$이다. $4mn - (2m - 1)(2n - 1) = 2m + 2n - 1 > 0$이다.

**(3)** 거듭제곱의 성질은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)과 (2)를 소수 $2$에 쓴다. $i < j$이면 $2^i < 2^j$이므로 $|A| = n$이다.

$0 \le i, j \le n - 1$인 정수의 쌍 $(i, j)$는 $n^2$개이다. $i = j$인 것은 $n$개이고, 성분을 바꾸는 전단사에 의해 $i < j$인 것과 $i > j$인 것은 개수가 같다. 그 수를 $t$라 하면 $n^2 = n + 2t$이므로 $t = \frac{n^2 - n}{2}$이고, $i \le j$인 쌍은 $n + t = \frac{n(n + 1)}{2}$개이다.

$A + A$의 원소는 모두 $i \le j$인 쌍에 대한 $2^i + 2^j$이다. 그런 쌍 $(i, j)$에서 $0 < 2^i \le 2^j$이므로 $2^j < 2^i + 2^j \le 2^{j+1}$이다. $i' \le j'$이고 $2^i + 2^j = 2^{i'} + 2^{j'}$이라 하자. $j < j'$이면 $2^i + 2^j \le 2^{j+1} \le 2^{j'} < 2^{i'} + 2^{j'}$이 되어 모순이고, $j' < j$일 때도 두 쌍의 자리를 바꾸면 같은 모순이 나온다. 따라서 $j = j'$이고 $2^i = 2^{i'}$, 곧 $i = i'$이다. 서로 다른 쌍의 합이 다르므로 $|A + A| = \frac{n(n + 1)}{2}$이다.

$A + (-A)$의 원소는 $0$과, $i < j$인 쌍에 대한 $2^j - 2^i$와 $-(2^j - 2^i)$이다. $i < j$이면 $2^i \le 2^{j-1}$이고 $2^j = 2 \cdot 2^{j-1}$이므로 $2^{j-1} \le 2^j - 2^i < 2^j$이다. $i' < j'$이고 $2^j - 2^i = 2^{j'} - 2^{i'}$이라 하자. $j < j'$이면 $2^j - 2^i < 2^j \le 2^{j'-1} \le 2^{j'} - 2^{i'}$이 되어 모순이고, $j' < j$일 때도 자리를 바꾸면 같다. 따라서 $j = j'$, $i = i'$이다. 그러므로 $A + (-A)$의 양수인 원소는 $t$개, 음수인 원소도 $t$개이고, $|A + (-A)| = 2t + 1 = n^2 - n + 1$이다.

**(4)** $x \notin H$이므로 $|A| = h + 1$이다. 덧셈집합의 (2)의 (ii)와 (8)의 (i)에 의해
$$
\begin{aligned}
A + A &= H \cup (x + H) \cup \{x + x\}, \\
A + (-A) &= H \cup (x + H) \\
&\qquad \cup \bigl((-x) + H\bigr)
\end{aligned}
$$
이다. 둘째 식에서 $x + (-x) = 0 \in H$이다. 잉여류 $H$, $x + H$, $(-x) + H$의 크기는 모두 $h$이고([[left-coset|잉여류]]의 (6)), 두 잉여류는 같거나 서로소이다(잉여류의 (4)). $x \notin H$이므로 $x + H \ne H$이고, $-x \notin H$이므로 $(-x) + H \ne H$이다. 잉여류의 (3)에 의해 $x + H = (-x) + H$인 것은 정확히 $x + x \in H$일 때이다. 또 $x + x \in x + H$이면 $x \in H$가 되므로 $x + x \notin x + H$이다.

[[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해, $x + x \in H$이면 $A + A = H \cup (x + H) = A + (-A)$의 원소는 $2h$개이다. $x + x \notin H$이면 $A + A$는 서로소인 세 집합의 합집합이어서 원소가 $2h + 1$개이고, $A + (-A)$는 서로소인 세 잉여류의 합집합이어서 원소가 $3h$개이다.

**(5)** 직곱의 (1)과 군의 거듭제곱의 (7)에 의해 $g \in G$와 정수 $q$에서 $q \cdot g$의 $i$번째 성분은 $g$의 $i$번째 성분의 $q$배이고, $\mathbb{Z}_r$에서 $r \cdot [a] = [ra] = [0]$이다. 따라서 $r \cdot g = 0$이다. $r \ge 2$이므로 $[1] \ne [0]$이고, $0, e_1, \dots, e_m$은 서로 다르다. 곧 $|A| = m + 1$이다.

여러 겹 덧셈집합의 (6)에 의해 $|A + A| \le C(m + 2, 2)$이다. [[binomial-coefficient|이항계수]]의 (4)와 (2)에 의해 $2 \cdot C(m + 2, 2) = (m + 2) \cdot C(m + 1, 1) = (m + 2)(m + 1)$이므로 $|A + A| \le \frac{m + 2}{2}(m + 1) = K|A|$이다.

$g \in G$의 $i$번째 성분이 $[a_i]$($0 \le a_i \le r - 1$)라 하고, $i$번째 항이 $a_i \cdot e_i$인 길이 $m$인 열의 합을 $g'$이라 하자. 각 $j$에서 $j$번째 성분을 대응시키는 함수 $G \to \mathbb{Z}_r$는 준동형이므로, [[finite-sums-in-a-ring|환의 유한 합]]의 (7)과 (6)의 (v)에 의해 $g'$의 $j$번째 성분은 $a_j \cdot [1] = [a_j]$이다. 따라서 $g = g'$이다. $e_i \in A$이므로 $a_i \cdot e_i \in \langle A \rangle$이고([[power-in-a-group|군의 거듭제곱]]의 (5)), 환의 유한 합의 (8)에 의해 $g \in \langle A \rangle$이다. 곧 $\langle A \rangle = G$이다. 직곱의 (5)에 의해 $|G|$는 모든 항이 $|\mathbb{Z}_r| = r$인 길이 $m$인 정수의 열의 곱, 곧 $r^m$이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 거듭제곱의 정의와 (10)의 (i)).
:::

## 예시와 반례

:::example[열 개의 수로 견주기]
원소가 $10$개인 정수의 집합 셋을 견줍니다. $\{1, 2, \dots, 10\}$의 덧셈집합은 (1)에 의해 원소가 $19$개입니다. $m = 2$, $n = 5$, $M = 10$인 격자꼴 $\{0, 1, 10, 11, \dots, 40, 41\}$의 덧셈집합은 (2)에 의해 $3 \cdot 9 = 27$개입니다. $\{1, 2, 4, \dots, 512\}$의 덧셈집합은 (3)에 의해 $55$개이고, 이것은 여러 겹 덧셈집합의 (6)이 허락하는 가장 큰 값 $C(11, 2) = 55$입니다.
:::

:::example[플뤼네케–루자 부등식과 실제 크기]
$A = \{1, 2, \dots, 10\}$이면 $K = \frac{19}{10}$입니다. (1)에 의해 $|A^{+2,-2}| = 4 \cdot 9 + 1 = 37$이고, 플뤼네케–루자 부등식의 어림은 $K^4 \cdot 10 = 130.321$입니다.
:::

:::counterexample[격자꼴의 간격이 좁을 때]
(2)에서 $M \ge 2m - 1$이라는 조건이 없으면 개수가 달라질 수 있습니다. $m = 3$, $n = 2$, $M = 3$이면 $A = \{0, 1, 2, 3, 4, 5\}$는 원소가 $6$개이지만 $A + A = \{0, 1, \dots, 10\}$은 원소가 $11$개로 $(2m - 1)(2n - 1) = 15$보다 적습니다. $2 + 3 \cdot 0$과 $2 + 3 \cdot 0$의 합 $4 + 3 \cdot 0$이 $1 + 3 \cdot 1$과 같은 수가 되어 겹치기 때문입니다.
:::

## 확인 질문

:::check[(4)의 (ii)에서 $H$의 원소가 $100$개이면 $A + A$와 $A + (-A)$의 크기는 $|A|$의 몇 배쯤인가요?]
$|A| = 101$, $|A + A| = 201$, $|A + (-A)| = 300$입니다. 각각 $2$배보다 조금 작고 $3$배보다 조금 작습니다.
:::

:::check[(5)에서 $r = 2$, $m = 38$로 두면, 꼬임이 유계인 군의 프라이만 정리의 (2)의 (ii)에서 $r$의 지수 $\lfloor K^4 \rfloor$를 $K$로 바꿀 수 없다는 것을 어떻게 알 수 있나요?]
$K = 20$이고 $|A| = 39$이며 $|\langle A \rangle| = 2^{38}$입니다. 지수를 $K$로 바꾼 식은 $K^2 \cdot 2^{20} \cdot |A| = 400 \cdot 39 \cdot 2^{20} = 15600 \cdot 2^{20}$이고, $15600 < 2^{14}$이므로 $2^{34}$보다 작습니다. 따라서 바꾼 부등식은 이 $A$에서 성립하지 않습니다.
:::
