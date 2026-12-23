---
title: 스퍼너 정리
title_en: Sperner's Theorem
aliases: [스페르너 정리, 슈페르너 정리, 반사슬의 최대 크기, 가운데 이항계수, Sperner's theorem, largest antichain of subsets, middle binomial coefficient]
kind: theorem
field: combinatorics
msc: ["05D05", "05A10"]
level: undergrad
summary: 원소가 n 개인 집합의 부분집합들을, 어느 것도 다른 것에 들어가지 않게 골라 모으면 많아야 C(n, m) 개이다. 여기서 m 은 n 을 2 로 나눈 몫이다. 이항계수 C(n, k) 가운데 C(n, m) 이 가장 크다는 것과 LYM 부등식으로 증명하고, 원소가 m 개인 부분집합 전체가 이 수에 닿는다.
requires: [set, subset, power-set, prime-number, well-ordering-principle, mathematical-induction, division-theorem, even-and-odd, number-of-elements-is-unique, order-properties-of-reals, family-of-sets, binomial-coefficient, central-binomial-coefficient-bounds, sum-over-a-finite-set, number-of-subsets-of-given-size, lym-inequality]
proof: full
sources:
  - ref: frankl-katona-circle
    loc: "1 Introduction, Theorem 1.6 과 그 앞의 문장, pp. 3–4"
    checked: original
    note: "Theorem 1.6 이 (2)의 부등식과 그 등호 경우이고, LYM 부등식(Theorem 1.4)과 가운데 이항계수가 가장 크다는 것에서 얻는다. 이 항목의 (2)도 같은 길이다. 이 항목은 등호 경우의 분류를 싣지 않는다. 가운데 이항계수가 가장 크다는 것은 출처가 증명 없이 말하고, 이 항목은 (1)에서 증명한다."
  - ref: keller-trotter-applied-combinatorics
    loc: "The Subset Lattice, source/s_posets_subset-lattice.ptx:18; 소절 Sperner's Theorem, Sperner's Theorem, source/s_posets_subset-lattice.ptx:30–72; Extremal Set Theory, source/s_kitchensink_extremal-set-theory.ptx:18–25; Partially Ordered Sets 장의 연습문제, source/s_posets_exercises.ptx:184–197"
    checked: original
    note: "s_posets_subset-lattice.ptx:30–38 은 부분집합들의 순서에서 가장 큰 antichain 의 크기가 가운데 이항계수라는 꼴로 진술하고, 증명은 가장 긴 사슬을 세어 LYM 부등식과 같은 부등식을 얻는 것이다. 18 은 가운데 이항계수가 가장 크다는 것을 순서의 성질로 적는다. s_kitchensink_extremal-set-theory.ptx:24 는 가장 큰 집합족이 하나나 둘뿐이라고 적는다. 연습문제는 요리 10 가지에서 고른 차림표들로 이 정리를 쓰고 답은 C(10, 5) = 252 이다. 확인 질문 '원소가 여섯인 집합의 부분집합 21 개를 고르면 그 가운데 하나가 다른 하나에 들어가는 두 집합이 있는가?'도 집합의 크기를 정해 이 정리를 쓰는 것이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.3 Binomial coefficients, Theorem 1.3.4, p. 19; 1.7 Sperner's Theorem, Example 1.7.4, p. 36; Theorem 1.7.6 과 증명, pp. 36–38; Exercises 1.7 의 1번, pp. 38–39"
    checked: original
    note: "Theorem 1.3.4 는 이항계수가 가운데까지 커진다는 것이고, 출처는 줄의 대칭과 함께 가운데 것이 가장 크다는 근거로 쓴다((1)). Theorem 1.7.6 은 가장 큰 anti-chain 이 가운데 크기의 부분집합 전체뿐이라는 꼴이다. 증명은 부분집합 전체를 가운데 크기를 지나는 사슬들로 나누는 것으로, 이 항목의 증명과 다르다. Exercises 1.7 의 1번은 n = 6 에서 더 키울 수 없지만 가장 크지는 않은 anti-chain 을 묻는다. 예시 '더 넓힐 수 없지만 가장 크지 않은 반사슬'이 n = 3 에서 같은 현상이고, 그 반사슬 {{1}, {2, 3}} 은 Example 1.7.4 가 anti-chain 의 예로 드는 것이다. 이 연습문제는 n = 6 에서 가장 큰 크기가 20 이라고 적으며, 확인 질문 '원소가 여섯인 집합의 부분집합 21 개를 고르면 그 가운데 하나가 다른 하나에 들어가는 두 집합이 있는가?'가 같은 수를 쓴다."
  - ref: mathlib4-ramsey-and-extremal
    loc: "IsAntichain.sperner, LYM.lean:235–248"
    checked: original
    note: "(2)의 부등식을 LYM 부등식과 가운데 이항계수가 가장 크다는 것(choose_le_middle)에서 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
반사슬은 [[lym-inequality|반사슬과 LYM 부등식]]의 것이고, $X$의 집합족은 [[family-of-sets|집합족의 합집합과 교집합]], 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]], 원소가 $k$개인 부분집합 전체의 집합 $\mathscr{P}_k(X)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

아래에서 $n$은 $0$ 이상인 정수이고 $m$은 $n$을 $2$로 나눈 몫([[division-theorem|나눗셈 정리]])이다. 곧 $m$은 $n = 2m$이거나 $n = 2m + 1$인 하나뿐인 정수이고 $m \ge 0$이다. 다음이 성립한다.

1. (가장 큰 이항계수) 모든 정수 $k$에서 $C(n, k) \le C(n, m)$이다.
2. (**스퍼너 정리**, Sperner's theorem) $X$가 원소를 $n$개 갖는 집합이고 $\mathcal{F}$가 $X$의 집합족으로서 반사슬이면 $|\mathcal{F}| \le C(n, m)$이다.
3. (수가 닿는 집합족) $X$가 원소를 $n$개 갖는 집합이면 $\mathscr{P}_m(X)$는 원소를 $C(n, m)$개 갖는 반사슬이다. $n = 2m + 1$이면 $\mathscr{P}_{m + 1}(X)$도 그렇다. 따라서 $X$의 집합족인 반사슬의 원소의 개수 가운데 가장 큰 것은 정확히 $C(n, m)$이다.

이 정리는 삼각형을 잘게 나누고 꼭짓점에 이름표를 붙이는 스퍼너 보조정리와 다른 정리이다. 증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합·차·곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Antichains are as in the entry on antichains and the LYM inequality; families of subsets of $X$ are as in the entry on families of sets, the binomial coefficient $C(n, k)$ as in the entry on binomial coefficients, and the set $\mathscr{P}_k(X)$ of all subsets with $k$ elements as in the entry on the number of subsets of a given size. The number of elements $|A|$ is as in the entry on its uniqueness.

Below, $n$ is an integer with $n \ge 0$ and $m$ is the quotient of $n$ on division by $2$ (division theorem). That is, $m$ is the unique integer with $n = 2m$ or $n = 2m + 1$, and $m \ge 0$. The following hold.

1. (The largest binomial coefficient) $C(n, k) \le C(n, m)$ for every integer $k$.
2. (**Sperner's theorem**) If $X$ is a set with $n$ elements and $\mathcal{F}$ is a family of subsets of $X$ that is an antichain, then $|\mathcal{F}| \le C(n, m)$.
3. (Families attaining the number) If $X$ is a set with $n$ elements, then $\mathscr{P}_m(X)$ is an antichain with $C(n, m)$ elements. If $n = 2m + 1$, so is $\mathscr{P}_{m + 1}(X)$. Hence the largest number of elements of a family of subsets of $X$ that is an antichain is exactly $C(n, m)$.

This theorem is different from Sperner's lemma, in which a triangle is subdivided and labels are attached to the vertices. In the proofs we use, for the arithmetic and order of integers, (Z1) of the entry on prime numbers and the arithmetic rules, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the well-ordering principle; that sums, differences and products of integers are integers is the fact accepted in the entry on even and odd numbers.
:::

## 직관

반사슬을 만드는 가장 쉬운 방법은 크기가 같은 부분집합을 모두 모으는 것입니다. 크기가 같은 서로 다른 두 집합은 하나가 다른 하나에 들어갈 수 없기 때문입니다. 이 방법으로 가장 많이 모으려면 이항계수가 가장 큰 크기, 곧 $n$의 절반쯤 되는 크기를 고르면 됩니다. 스퍼너 정리는 크기를 섞어도 이보다 더 많이 모을 수 없다고 말합니다.

LYM 부등식에서 집합 $F$에 매긴 값은 $C(n, |F|)^{-1}$이었습니다. 어떤 이항계수도 $C(n, m)$을 넘지 못하므로 값은 모두 $C(n, m)^{-1}$ 이상입니다. 그런 값들을 더해 $1$을 넘지 않으려면 집합이 $C(n, m)$개를 넘을 수 없습니다.

## 증명

:::idea
(1)은 이웃한 두 항의 등식 $(k + 1) C(n, k + 1) = (n - k) C(n, k)$로 $k < m$이면 다음 항이 작아지지 않는다는 것을 보이고, $k > m$은 대칭으로 옮긴다. (2)는 LYM 부등식의 각 항을 $C(n, m)^{-1}$로 어림한다.
:::

:::hint
$k \le m - 1$이면 $2k + 2 \le 2m \le n$이므로 $k + 1 < n - k$입니다.
:::

:::proof
**(1)의 증명.** $n = 0$이면 $m = 0$이고, $C(0, k)$는 $k = 0$일 때 $1$, 아니면 $0$이므로 성립한다. $n \ge 1$이라 하자.

먼저 $0 \le k \le m - 1$인 정수 $k$에서 $C(n, k) \le C(n, k + 1)$임을 보인다. $2k + 2 \le 2m \le n$이므로 $k + 1 \le n - k$이다. [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(n, k) \ge 0$이므로, [[central-binomial-coefficient-bounds|중심 이항계수의 어림]]의 (1)(그 항목의 $m$을 여기의 $n$으로 둔 것)에 의해
$$
\begin{aligned}
&(k + 1) \cdot C(n, k) \\
&\quad \le (n - k) \cdot C(n, k) \\
&\quad = (k + 1) \cdot C(n, k + 1)
\end{aligned}
$$
이다. $k + 1 > 0$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (iv)에 의해 $C(n, k) \le C(n, k + 1)$이다.

따라서 $0 \le j \le m$인 정수 $j$에 대하여 $C(n, m - j) \le C(n, m)$이다. $j = 0$이면 같고, $j \le m - 1$에서 참이면 $k = m - j - 1$에 앞의 부등식을 써서 $C(n, m - j - 1) \le C(n, m - j) \le C(n, m)$이다([[mathematical-induction]]). 곧 $0 \le k \le m$이면 $C(n, k) \le C(n, m)$이다.

$m + 1 \le k \le n$이라 하자. $n \le 2m + 1$이므로 $0 \le n - k \le m$이고, 이항계수의 (3)에 의해 $C(n, k) = C(n, n - k) \le C(n, m)$이다. $k < 0$이거나 $k > n$이면 이항계수의 (2)에 의해 $C(n, k) = 0$이고, $0 \le m \le n$이므로 $C(n, m)$은 자연수이다.

**(2)의 증명.** $M = C(n, m)$이라 하자. $F \in \mathcal{F}$이면 $0 \le |F| \le n$이고, 이항계수의 (2)와 (1)에 의해 $0 < C(n, |F|) \le M$이므로 실수의 순서의 성질의 (6)의 (ii)에 의해 $M^{-1} \le C(n, |F|)^{-1}$이다(두 수가 같으면 역수도 같다). [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii), (iv)와 [[lym-inequality|반사슬과 LYM 부등식]]의 (4)에 의해
$$
\begin{aligned}
|\mathcal{F}| \cdot M^{-1} &= \sum_{F \in \mathcal{F}} M^{-1} \\
&\le \sum_{F \in \mathcal{F}} C(n, |F|)^{-1} \le 1
\end{aligned}
$$
이다. 양변에 양수 $M$을 곱하면 $|\mathcal{F}| \le M$이다.

**(3)의 증명.** 반사슬과 LYM 부등식의 (1)의 (iv)에 의해 $\mathscr{P}_m(X)$는 반사슬이고, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 원소를 $C(n, m)$개 갖는다. $n = 2m + 1$이면 이항계수의 (3)에 의해 $C(n, m + 1) = C(n, n - m - 1) = C(n, m)$이므로 $\mathscr{P}_{m + 1}(X)$도 그렇다. (2)와 함께 마지막 문장을 얻는다.
:::

## 예시와 반례

:::example[원소 넷과 다섯인 집합]
$n = 4$이면 $m = 2$이고 $C(4, 2) = 6$이므로, $\{1, 2, 3, 4\}$의 부분집합들의 반사슬은 원소가 $6$개 이하입니다. $n = 5$이면 $m = 2$이고 $C(5, 2) = C(5, 3) = 10$이므로, 원소가 둘인 부분집합 전체와 원소가 셋인 부분집합 전체가 모두 원소를 $10$개 갖는 반사슬입니다.
:::

:::example[더 넓힐 수 없지만 가장 크지 않은 반사슬]
$X = \{1, 2, 3\}$에서 $\{\{1\}, \{2, 3\}\}$은 반사슬입니다. $X$의 다른 부분집합 $S$를 더해 봅시다. $1 \in S$이면 $\{1\} \subseteq S$이고, $1 \notin S$이면 $S \subseteq \{2, 3\}$입니다. 그래서 어떤 $S$를 더해도 반사슬이 아니게 됩니다. 그런데 이 반사슬의 원소는 $2$개이고 (2)의 수는 $C(3, 1) = 3$입니다. 집합을 하나씩 더해 가다 막혔다고 해서 가장 큰 반사슬을 얻은 것은 아닙니다.
:::

:::counterexample[서로 다른 부분집합이라는 조건만 둔 집합족]
반사슬이라는 가정을 "서로 다른 집합들"로 바꾸면 (2)는 성립하지 않습니다. $X = \{1, 2\}$의 부분집합 전체 $\{\emptyset, \{1\}, \{2\}, \{1, 2\}\}$는 원소가 $4$개이고 $C(2, 1) = 2$보다 큽니다.
:::

## 확인 질문

:::check[원소가 여섯인 집합의 부분집합 21 개를 고르면 그 가운데 하나가 다른 하나에 들어가는 두 집합이 있는가?]
있습니다. $n = 6$이면 $m = 3$이고 $C(6, 3) = 20$입니다. 그런 두 집합이 없으면 고른 부분집합들이 반사슬이므로 (2)에 의해 $20$개 이하여야 합니다.
:::

:::check[n 이 0 이나 1 일 때 (2)는 무엇을 말하는가?]
둘 다 $m = 0$이고 $C(n, 0) = 1$이므로 반사슬의 원소는 $1$개 이하입니다. $n = 1$이면 $X = \{a\}$의 부분집합은 $\emptyset$과 $\{a\}$뿐이고 $\emptyset \subseteq \{a\}$이므로, 실제로 둘을 함께 가질 수 없습니다.
:::
