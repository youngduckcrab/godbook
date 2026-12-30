---
title: 쾨니그 정리
title_en: "König's Theorem on Cardinals"
aliases: [기수에 관한 쾨니그 정리, König's theorem, Koenig's theorem, 합과 곱의 부등식]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "자리마다 A_i 가 B_i 보다 작으면 A_i 를 모두 모은 것이 B_i 의 원소를 하나씩 적은 함수 전체보다 작다는 것을, B_i 가 한 정렬집합의 부분집합일 때 고르기 없이 증명한다. 무한 기수 κ 앞의 서수 전체 K 와 공종도만큼의 자리에서 K 로 가는 함수 전체를 비교하는 꼴도 얻는다."
requires: [well-ordered-set, cofinality-by-cofinal-functions, cofinality, order-type-in-a-hartogs-set, initial-ordinals, number-of-functions, comparing-cardinalities, well-order-gives-choice-function, section-of-a-surjection, cantor-bernstein-theorem, cantors-theorem, sizes-of-function-sets-between-infinite-sets]
sources:
  - ref: mathlib4-set-theory
    loc: "cantor, sum_lt_prod, SetTheory/Cardinal/Order.lean:324, 544–560; lt_power_cof_ord, SetTheory/Cardinal/Cofinality/Ordinal.lean:405"
    checked: original
    note: "출처는 기수의 부등식을 증명하므로 곱에서 합으로의 단사를 가정하고, 거기서 얻은 합에서 곱으로의 전사에서 자리마다 빠진 값을 모아 모순을 얻는다. 여기의 (1)은 이 뒷부분을 전사에 관한 정리로 따로 적은 것이다. 출처는 빠진 값을 선택으로 고르고, 여기서는 B_i 를 한 정렬집합의 부분집합으로 두어 빠진 값 가운데 가장 작은 것을 쓴다. lt_power_cof_ord 가 (4)의 마지막 문장에 대응한다. 예시 '칸토어 정리'는 출처의 cantor 와 같은 대상이다."
  - ref: afp-cofinality-delta-system
    loc: "konigs_theorem, Konig.thy:77–152"
    checked: original
    note: "출처는 무한 기수 κ, ν 에서 κ 의 공종도가 ν 이하이면 κ 가 κ 의 ν 제곱보다 작다는 꼴로 증명한다. κ 의 ν 제곱이 κ 이하라고 가정해 κ 에서 함수 전체로의 전사를 얻고, 빠진 값 가운데 가장 작은 것을 잡는다. (4)에 대응한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
정렬집합과 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]]의 것이고, 공종 함수는 [[cofinality-by-cofinal-functions|공종 함수와 공종도]], $\operatorname{cf}(\kappa)$는 [[cofinality|공종도]], $H(X)_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]], $X$의 무한 기수는 [[initial-ordinals|초기 서수와 기수]]의 것이다. $K^I$는 $I$에서 $K$로의 함수 전체의 집합이고([[number-of-functions|함수의 개수]]), 크기의 표기는 [[comparing-cardinalities|크기의 비교]]의 것이다.

$I$와 $Z$를 집합, $(W, \preceq)$를 정렬집합이라 하고, $A : I \to \mathscr{P}(Z)$와 $B : I \to \mathscr{P}(W)$를 함수라 하자. $i \in I$에서의 값을 $A_i$, $B_i$로 쓰고
$$
\begin{aligned}
\Sigma_A = \{&(i, a) \in I \times Z : a \in A_i\}, \\
\Pi_B = \{&b \in W^I : \\
&\text{모든 } i \in I \text{에서 } b(i) \in B_i\}
\end{aligned}
$$
라 하자. $\Sigma_A$는 $A_i$들을 겹치지 않게 모은 것이고 $\Pi_B$는 $B_i$의 원소를 하나씩 적은 함수 전체의 집합이다. $I$를 정렬할 수 있다고 가정하지 않는다. 다음이 성립한다.

1. (전사가 없다) 모든 $i \in I$에서 $A_i$에서 $B_i$로의 전사가 없으면, $\Sigma_A$에서 $\Pi_B$로의 전사가 없다.
2. (크기로 가정하기) $i \in I$이고 $A_i$를 정렬할 수 있으며 $|A_i| < |B_i|$이면 $A_i$에서 $B_i$로의 전사가 없다. 따라서 모든 $i \in I$에서 $A_i$를 정렬할 수 있고 $|A_i| < |B_i|$이면 $\Sigma_A$에서 $\Pi_B$로의 전사가 없다.
3. (쾨니그 정리) 함수 $e : I \to \mathscr{P}(Z \times W)$가 있어 모든 $i \in I$에서 $e(i)$가 $A_i$에서 $B_i$로의 단사이고 $|A_i| < |B_i|$라 하자. 그러면
   $$
   |\Sigma_A| < |\Pi_B|
   $$
   이다. 특히 $Z = W$이고 모든 $i \in I$에서 $A_i \subseteq B_i$, $|A_i| < |B_i|$이면 $|\Sigma_A| < |\Pi_B|$이다.
4. (공종 함수와 거듭제곱) $\kappa$가 $X$의 무한 기수이고 $K = H(X)_{\prec \kappa}$라 하자. $I$가 집합이고 공종 함수 $f : I \to K$가 있으면 $K$에서 $K^I$로의 전사가 없고 $|K| < |K^I|$이다. 특히 $G = H(X)_{\prec \operatorname{cf}(\kappa)}$이면 $|K| < |K^G|$이다.
:::

:::english
Well-ordered sets, cofinal functions, $\operatorname{cf}(\kappa)$, $H(X)_{\prec \alpha}$, infinite cardinals of $X$ and the notations for sizes are as in the earlier entries, and $K^I$ is the set of all functions from $I$ to $K$.

Let $I$ and $Z$ be sets, $(W, \preceq)$ a well-ordered set, and $A : I \to \mathscr{P}(Z)$ and $B : I \to \mathscr{P}(W)$ functions. Write $A_i$ and $B_i$ for the values at $i \in I$ and put
$$
\begin{aligned}
\Sigma_A = \{&(i, a) \in I \times Z : a \in A_i\}, \\
\Pi_B = \{&b \in W^I : \\
&b(i) \in B_i \text{ for all } i \in I\}.
\end{aligned}
$$
Thus $\Sigma_A$ collects the $A_i$ without overlap and $\Pi_B$ is the set of all functions recording one element of each $B_i$. We do not assume that $I$ is well-orderable. The following hold.

1. (No surjection) If for every $i \in I$ there is no surjection from $A_i$ to $B_i$, then there is no surjection from $\Sigma_A$ to $\Pi_B$.
2. (Hypothesis in terms of size) If $i \in I$, $A_i$ is well-orderable and $|A_i| < |B_i|$, then there is no surjection from $A_i$ to $B_i$. Hence if $A_i$ is well-orderable and $|A_i| < |B_i|$ for every $i \in I$, then there is no surjection from $\Sigma_A$ to $\Pi_B$.
3. (König's theorem) Suppose there is a function $e : I \to \mathscr{P}(Z \times W)$ such that for every $i \in I$ the value $e(i)$ is an injection from $A_i$ to $B_i$, and suppose $|A_i| < |B_i|$. Then
   $$
   |\Sigma_A| < |\Pi_B|.
   $$
   In particular, if $Z = W$ and $A_i \subseteq B_i$, $|A_i| < |B_i|$ for every $i \in I$, then $|\Sigma_A| < |\Pi_B|$.
4. (Cofinal functions and powers) Let $\kappa$ be an infinite cardinal of $X$ and $K = H(X)_{\prec \kappa}$. If $I$ is a set and there is a cofinal function $f : I \to K$, then there is no surjection from $K$ to $K^I$, and $|K| < |K^I|$. In particular $|K| < |K^G|$ for $G = H(X)_{\prec \operatorname{cf}(\kappa)}$.
:::

## 직관

칸토어의 대각선 논법을 떠올립시다. 목록이 주어지면 목록의 $i$번째 줄과 $i$번째 자리에서 어긋나는 것을 만들어 목록에 없는 것을 얻습니다. 쾨니그 정리는 한 자리에서 한 줄이 아니라 여러 줄을 한꺼번에 피합니다.

$\Sigma_A$로 번호를 매긴 함수들의 목록이 있다고 합시다. 자리 $i$는 번호가 $(i, a)$인 함수들을 맡습니다. 그 함수들이 $i$에서 갖는 값은 $A_i$로 번호가 매겨지므로 $B_i$를 다 채우지 못합니다. 남은 값 하나를 $i$에서의 값으로 적으면, 만들어진 함수는 번호가 $(i, a)$인 어느 것과도 $i$에서 다릅니다. 자리마다 제 몫을 피하므로 목록 전체를 피합니다.

남은 값을 자리마다 하나씩 정해야 합니다. $B_i$가 모두 한 정렬집합 $W$의 부분집합이므로 남은 값 가운데 가장 작은 것을 적으면 됩니다. 정렬을 가정한 것이 이 자리에 쓰입니다. 자리의 집합 $I$에는 아무 가정도 필요하지 않습니다.

(4)는 이것을 줄 $K$에 쓴 것입니다. $K$는 공종 함수가 가리키는 앞마디들의 합집합이고 앞마디는 $K$보다 작습니다. 그래서 끝에 다가갈 수 있을 만큼의 자리가 있으면 $K$로의 함수가 $K$의 원소보다 많습니다.

이름이 비슷한 정리가 있습니다. 그래프의 매칭과 덮개의 크기를 견주는 [[konig-matching-theorem|쾨니그의 정리]]는 이것과 다른 정리입니다.

## 증명

:::idea
전사 $g$가 있다고 하고, $i$마다 $g(i, a)$들의 $i$에서의 값이 빠뜨린 $B_i$의 가장 작은 원소를 $b(i)$로 정합니다. $b$는 $g$의 값이 아닙니다.
:::

:::hint
$b = g(i, a)$라면 $b(i)$는 어떤 집합에 들어 있어야 할까요?
:::

:::proof
**1의 증명.** $g : \Sigma_A \to \Pi_B$를 함수라 하고 전사가 아님을 보인다. $i \in I$마다 $a \in A_i$에 $g(i, a)(i)$를 대응시키는 함수를 $g_i : A_i \to B_i$라 하자. 가정에 의해 $g_i$는 전사가 아니므로 $B_i - g_i(A_i)$는 $W$의 공집합이 아닌 부분집합이다. 그 최소 원소를 $b(i)$라 하면 $b \in \Pi_B$이다. $(i, a) \in \Sigma_A$에서 $g(i, a) = b$라면 $b(i) = g(i, a)(i) = g_i(a) \in g_i(A_i)$가 되어 $b(i)$를 잡은 것에 어긋난다. 따라서 $b$는 $g$의 값이 아니다.

$i \in I$ 가운데 $B_i = \emptyset$인 것이 있으면 $\Pi_B = \emptyset$이다. 이때 가정에 의해 $A_i \ne \emptyset$이므로($A_i = \emptyset$이면 공집합에서 공집합으로의 전사가 있다) $\Sigma_A \ne \emptyset$이고, $\Sigma_A$에서 $\Pi_B$로의 함수가 없다. 위의 논증은 함수 $g$가 있을 때의 것이므로 이 경우와 어긋나지 않는다.

**2의 증명.** $A_i$에서 $B_i$로의 전사가 있다고 하자. $A_i$를 정렬할 수 있으므로 $A_i$에 선택함수가 있고([[well-order-gives-choice-function|정렬할 수 있는 집합의 선택함수]]의 (1)) [[section-of-a-surjection|전사의 오른쪽 역과 선택함수]]의 (1)에 의해 $|B_i| \le |A_i|$이다. $|A_i| \le |B_i|$이므로 [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]에 의해 $|A_i| = |B_i|$가 되어 $|A_i| < |B_i|$에 어긋난다. 둘째 문장은 (1)이다.

**3의 증명.** $i \in I$라 하자. $e(i)$는 $A_i$에서 정렬집합 $W$로의 단사이므로 $A_i$를 정렬할 수 있다([[well-ordered-set|정렬집합]]의 (5)의 (iv)). (2)에 의해 $\Sigma_A$에서 $\Pi_B$로의 전사가 없고, 특히 전단사가 없다. $\Sigma_A$에서 $\Pi_B$로의 단사를 만들면 된다.

$e(i)$의 상이 $B_i$이면 $e(i)$가 $A_i$에서 $B_i$로의 전단사가 되어 $|A_i| < |B_i|$에 어긋난다. 따라서 $B_i - e(i)(A_i)$는 공집합이 아니고, 그 최소 원소를 $c(i)$라 하자. $(i, a) \in \Sigma_A$에 대하여 $h(i, a) : I \to W$를 $i$에서의 값이 $e(i)(a)$이고 $k \ne i$인 $k \in I$에서의 값이 $c(k)$인 함수로 정하면 $h(i, a) \in \Pi_B$이다. $h(i, a) = h(k, d)$라 하자. $i \ne k$이면 $i$에서의 값을 비교하여 $e(i)(a) = c(i)$인데, $c(i)$는 $e(i)$의 상에 속하지 않으므로 모순이다. 따라서 $i = k$이고 $e(i)(a) = e(i)(d)$이며, $e(i)$가 단사이므로 $a = d$이다. 곧 $h : \Sigma_A \to \Pi_B$는 단사이다.

둘째 문장은 $a \in A_i$에 $a$를 대응시키는 함수를 $e(i)$로 둔 것이다.

**4의 증명.** $Z = W = K$라 하고 $i \in I$마다 $A_i = K_{\prec f(i)}$, $B_i = K$라 하자. 그러면 $\Pi_B = K^I$이다. $A_i = H(X)_{\prec f(i)}$이고 $f(i) \prec \kappa$이며 $\kappa$는 기수이므로 $|A_i| < |K|$이다. $A_i$는 정렬집합 $K$의 부분집합이므로 정렬할 수 있고, (2)에 의해 $\Sigma_A$에서 $K^I$로의 전사가 없다.

무한 기수는 극한 서수이므로([[initial-ordinals|초기 서수와 기수]]의 (6)) $K$에는 최대 원소가 없다. $x \in K$이면 $x \prec y$인 $y \in K$가 있고 $y \preceq f(i)$인 $i \in I$가 있으므로 $x \in A_i$이다. 따라서 $(i, a)$에 $a$를 대응시키는 함수 $\Sigma_A \to K$는 전사이다. $K$에서 $K^I$로의 전사가 있다면 둘을 합성하여 $\Sigma_A$에서 $K^I$로의 전사를 얻으므로 모순이다. 따라서 $K$에서 $K^I$로의 전사가 없고, 전단사도 없다.

$K \ne \emptyset$이고 $f$가 공종 함수이므로 $I \ne \emptyset$이다. 따라서 $x \in K$에 값이 늘 $x$인 상수함수를 대응시키는 함수 $K \to K^I$는 단사이다. 그러므로 $|K| < |K^I|$이다.

[[cofinality|공종도]]의 (3)에 의해 순서형이 $\operatorname{cf}(\kappa)$인 $K$의 공종 부분집합 $D$가 있고 $G$와 $D$는 순서동형이다. 순서동형사상 $G \to D$를 $K$로의 함수로 보면 상이 $D$이므로 공종 함수이다.
:::

## 예시와 반례

:::example[칸토어 정리]
$W = \{0, 1\}$에 $0 \prec 1$인 순서를 주고, $i \in I$마다 $A_i = \{0\}$, $B_i = \{0, 1\}$이라 합시다. $\Sigma_A = I \times \{0\}$은 $I$와 크기가 같고 $\Pi_B = \{0, 1\}^I$는 $\mathscr{P}(I)$와 크기가 같습니다. (3)은 $|I| < |\mathscr{P}(I)|$, 곧 [[cantors-theorem|칸토어 정리]]입니다. $I$는 아무 집합이어도 됩니다. 이때 (1)의 증명에서 만드는 $b$가 대각선 논법의 집합입니다.
:::

:::example[유한한 경우]
$I = \{1, 2\}$이고 $A_1$, $A_2$의 원소가 $2$개, $3$개, $B_1$, $B_2$의 원소가 $3$개, $4$개라 합시다. $\Sigma_A$의 원소는 $2 + 3 = 5$개이고 $\Pi_B$의 원소는 $3 \cdot 4 = 12$개입니다. 유한한 경우에는 "각각 더 작으면 합이 곱보다 작다"는 부등식입니다.
:::

:::counterexample[작거나 같다는 것만으로는]
가정 $|A_i| < |B_i|$를 $|A_i| \le |B_i|$로 바꾸면 결론이 성립하지 않습니다. $I = \mathbb{N}$이고 $i$마다 $A_i = B_i = \{1\}$이면 $\Sigma_A$는 가산 무한집합이지만 $\Pi_B$의 원소는 상수함수 하나입니다.
:::

:::counterexample[자리가 모자라면]
(4)에서 공종 함수가 있다는 가정을 빼면 성립하지 않습니다. $X = \mathbb{N}$, $\kappa = \omega$, $I = \{1\}$이면 $K^I$는 $K$와 크기가 같습니다. $\{1\}$에서 $K$로의 함수의 상은 원소가 하나여서 최대 원소가 없는 $K$에서 공종이 아닙니다.
:::

## 확인 질문

:::check[$I = \emptyset$이면 (3)은 무엇을 말하는가?]
$\Sigma_A = \emptyset$이고 $\Pi_B$는 정의역이 공집합인 함수 하나로 된 집합입니다. $0 < 1$입니다.
:::

:::check[(4)에서 $\kappa = \omega$로 두면 무엇이 나오는가?]
$\operatorname{cf}(\omega) = \omega$이므로 $|\mathbb{N}| < |\mathbb{N}^{\mathbb{N}}|$입니다. [[sizes-of-function-sets-between-infinite-sets|무한집합 사이의 함수 전체의 크기]]의 (6)에 의해 $|\mathbb{N}^{\mathbb{N}}| = |\mathbb{R}|$이므로, 실수 전체가 비가산이라는 것을 다시 얻습니다.
:::
