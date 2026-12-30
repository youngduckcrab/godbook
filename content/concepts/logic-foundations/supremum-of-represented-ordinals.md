---
title: 대표가 주어진 서수들의 상한
title_en: "Suprema of Ordinals Given with Representatives"
aliases: [서수열의 상한, supremum of represented ordinals]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "정렬집합 I 로 번호 붙은 정렬들이 집합 X 의 부분집합 위에 함수로 주어져 있고 I × X 가 X 로 단사로 들어가면, 그 정렬들을 차례로 이어 붙인 정렬이 다시 X 에 들어가므로 순서형들이 X 의 서수 안에서 상한을 갖는다는 것을 선택 공리 없이 증명하고, 자연수로 번호 붙은 가산 정렬들의 경우를 따로 적는다."
requires: [well-orders-on-subsets, order-type-in-a-hartogs-set, successor-limit-and-supremum-of-ordinals, well-ordered-set, properties-of-cardinality-comparison, recursion-theorem, cardinality-of-products-and-function-sets, pairing-of-natural-numbers, finite-ordinals-and-omega]
sources:
  - ref: mathlib4-set-theory
    loc: "bddAbove_of_small, bddAbove_iff_small, SetTheory/Ordinal/Family.lean:33, 38"
    checked: original
    note: "출처는 우주에 견주어 작은 서수의 집합이 모두 위로 유계임을 보인다. 이 항목은 서수들이 한 집합 X 의 서수일 때 상계를 다시 X 의 서수 가운데서 찾는 것이고, 그 때문에 |I × X| ≤ |X| 와 대표의 함수 p 를 가정에 둔다."
  - ref: stacks-project-sets
    loc: "Cofinality 절(태그 000E), Proposition proposition-exist-ordinals-large-cofinality 와 그 증명, sets.tex:216–238"
    checked: original
    note: "출처의 증명은 크기가 κ 이하인 서수들을 κ 개 이하로 모은 합집합의 크기를 κ ⊗ κ 로 누른다(231–236). (1)에서 이어 붙인 줄을 I × X 안에 넣는 것과 같은 발상이고, 이 항목은 서수마다의 정렬을 함수 p 로 받아 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathcal{W}(X)$, $[p]$는 [[well-orders-on-subsets|부분집합 위의 정렬 전체]]의 것이고, $X$의 서수, $H(X)$의 순서, $\operatorname{ot}_X$는 [[order-type-in-a-hartogs-set|순서형과 서수]]의 것이다. 상한은 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 (3)의 것이다.

$(I, \preceq_I)$를 [[well-ordered-set|정렬집합]], $X$를 $|I \times X| \le |X|$인 집합이라 하자. 다음이 성립한다.

1. (대표가 주어진 서수들) $p : I \to \mathcal{W}(X)$가 함수이고 $p(i) = (S_i, R_i)$라 하자. $U_p = \{(i, x) \in I \times X : x \in S_i\}$ 위의 관계 $\preceq_p$를, $(i, x) \preceq_p (k, y)$인 것이 정확히 "$i \prec_I k$이거나, $i = k$이고 $(x, y) \in R_i$"일 때로 정한다. 그러면 $(U_p, \preceq_p)$는 정렬집합이고 $|U_p| \le |X|$이며, 모든 $i \in I$에서 $[p(i)] \preceq \operatorname{ot}_X(U_p)$이다. 따라서 $\{[p(i)] : i \in I\}$는 $H(X)$에서 위로 유계이고 상한을 갖는다.
2. (단사가 함께 주어진 서수들) $\alpha : I \to H(X)$가 함수이고, $e$가 $I$에서 $\mathscr{P}(H(X) \times X)$로의 함수로서 모든 $i \in I$에서 $e(i)$가 $H(X)_{\prec \alpha(i)}$에서 $X$로의 단사라 하자. 그러면 모든 $i \in I$에서 $[p(i)] = \alpha(i)$인 함수 $p : I \to \mathcal{W}(X)$가 있고, 따라서 $\{\alpha(i) : i \in I\}$는 $H(X)$에서 상한을 갖는다.
3. (엄격한 상계) (1)에서 $X$가 무한집합이면 모든 $i \in I$에서 $[p(i)] \prec \beta$인 $\beta \in H(X)$가 있다.
4. (자연수로 번호 붙은 경우) $X$가 $|\mathbb{N}| \le |X|$이고 $|X \times X| \le |X|$인 집합이면, 모든 함수 $p : \mathbb{N} \to \mathcal{W}(X)$에 대하여 $\{[p(n)] : n \in \mathbb{N}\}$은 $H(X)$에서 상한을 갖는다. 특히 모든 함수 $p : \mathbb{N} \to \mathcal{W}(\mathbb{N})$에 대하여 $\{[p(n)] : n \in \mathbb{N}\}$은 $H(\mathbb{N})$에서 상한을 갖는다.
:::

:::english
$\mathcal{W}(X)$ and $[p]$ are as in the entry on well-orders on subsets; the ordinals of $X$, the order of $H(X)$ and $\operatorname{ot}_X$ are as in the entry on order types and ordinals. Suprema are as in (3) of the entry on successors, limits and suprema.

Let $(I, \preceq_I)$ be a well-ordered set and $X$ a set with $|I \times X| \le |X|$. The following hold.

1. (Ordinals given with representatives) Let $p : I \to \mathcal{W}(X)$ be a function and write $p(i) = (S_i, R_i)$. On $U_p = \{(i, x) \in I \times X : x \in S_i\}$ define $\preceq_p$ by letting $(i, x) \preceq_p (k, y)$ exactly when "$i \prec_I k$, or $i = k$ and $(x, y) \in R_i$". Then $(U_p, \preceq_p)$ is a well-ordered set, $|U_p| \le |X|$, and $[p(i)] \preceq \operatorname{ot}_X(U_p)$ for all $i \in I$. Hence $\{[p(i)] : i \in I\}$ is bounded above in $H(X)$ and has a supremum.
2. (Ordinals given with injections) Let $\alpha : I \to H(X)$ be a function, and let $e$ be a function from $I$ to $\mathscr{P}(H(X) \times X)$ such that $e(i)$ is an injection from $H(X)_{\prec \alpha(i)}$ to $X$ for every $i \in I$. Then there is a function $p : I \to \mathcal{W}(X)$ with $[p(i)] = \alpha(i)$ for all $i \in I$, and hence $\{\alpha(i) : i \in I\}$ has a supremum in $H(X)$.
3. (Strict upper bounds) If in (1) the set $X$ is infinite, there is $\beta \in H(X)$ with $[p(i)] \prec \beta$ for all $i \in I$.
4. (Numbered by natural numbers) If $X$ is a set with $|\mathbb{N}| \le |X|$ and $|X \times X| \le |X|$, then for every function $p : \mathbb{N} \to \mathcal{W}(X)$ the set $\{[p(n)] : n \in \mathbb{N}\}$ has a supremum in $H(X)$. In particular, for every function $p : \mathbb{N} \to \mathcal{W}(\mathbb{N})$ the set $\{[p(n)] : n \in \mathbb{N}\}$ has a supremum in $H(\mathbb{N})$.
:::

## 직관

$H(X)$ 안의 서수들을 모두 덮는 서수가 $H(X)$ 안에 있는지는 따져 보아야 하는 일입니다. 서수마다 그 모양의 정렬이 실제로 하나씩 주어져 있으면, 그 정렬들을 차례로 이어 붙인 긴 줄 하나를 만들 수 있습니다. 긴 줄은 이어 붙인 정렬 하나하나보다 짧지 않습니다. 남은 물음은 긴 줄이 여전히 $X$에 들어가느냐이고, $|I \times X| \le |X|$라는 가정이 그것을 보장합니다. 줄의 원소는 "몇 번째 정렬의 어느 원소"라는 순서쌍이기 때문입니다.

주어진 것이 서수의 열이 아니라 정렬의 열이라는 데 주의해야 합니다. 서수 $\alpha$는 정렬 여럿을 묶은 동치류이고, 서수의 열만 있을 때 이 증명을 하려면 동치류마다 정렬을 하나씩 한꺼번에 골라야 합니다. 이 항목은 고른 결과 $p$가 함께 주어진 경우만 다루고, 서수의 열만 주어진 경우에 대해서는 아무것도 말하지 않습니다.

## 증명

:::idea
$U_p$의 공집합이 아닌 부분집합에서는 첫째 성분의 최소 원소를 먼저 찾고 그 줄 안에서 최소 원소를 찾습니다. $i$번째 정렬은 $x$를 $(i, x)$로 보내는 함수로 $U_p$에 순서를 지키며 들어갑니다.
:::

:::proof
**1의 증명.** $R_i$의 엄격한 부분을 $\prec_i$로 쓰고, $U_p$ 위의 관계 $\prec_p$를 "$i \prec_I k$이거나, $i = k$이고 $x \prec_i y$"일 때 $(i, x) \prec_p (k, y)$로 정하자. $(i, x) \preceq_p (k, y)$인 것은 정확히 $(i, x) \prec_p (k, y)$이거나 $(i, x) = (k, y)$일 때이다. [[well-ordered-set|정렬집합]]의 (2)의 두 조건을 확인한다.

(가) $(i, x) \ne (k, y)$라 하자. $i \ne k$이면 $\preceq_I$가 전순서이므로 $i \prec_I k$이거나 $k \prec_I i$이다. $i = k$이면 $x \ne y$이고 $R_i$가 전순서이므로 $x \prec_i y$이거나 $y \prec_i x$이다. 어느 경우에나 둘은 $\prec_p$로 비교된다.

(나) $E \subseteq U_p$가 공집합이 아니라 하자. $k = \min\{i \in I : (i, x) \in E \text{인 } x \in X \text{가 있다}\}$로 두면 $\{x \in S_k : (k, x) \in E\}$는 $S_k$의 공집합이 아닌 부분집합이므로 $R_k$에 대한 최소 원소 $m$을 갖는다. $(i, x) \in E$이고 $(i, x) \prec_p (k, m)$이면, $i \prec_I k$이어서 $k$의 최소성에 어긋나거나, $i = k$이고 $x \prec_k m$이어서 $m$의 최소성에 어긋난다. 따라서 그런 $(i, x)$는 없다.

그러므로 $\preceq_p$는 $U_p$ 위의 정렬 순서이다. $U_p \subseteq I \times X$이므로 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (3)과 (4)에 의해 $|U_p| \le |I \times X| \le |X|$이고 $\operatorname{ot}_X(U_p)$가 정해진다. $i \in I$이면 $x \in S_i$를 $(i, x)$로 보내는 함수는 $p(i) = (S_i, R_i)$에서 $U_p$로의 엄격하게 순서를 지키는 함수이므로, [[order-type-in-a-hartogs-set|순서형과 서수]]의 (1)과 (2)에 의해 $[p(i)] = \operatorname{ot}_X(p(i)) \preceq \operatorname{ot}_X(U_p)$이다. 따라서 $\{[p(i)] : i \in I\}$는 위로 유계이고, [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 (3)의 (i)에 의해 상한을 갖는다.

**2의 증명.** $i \in I$에 대하여 $D_i = H(X)_{\prec \alpha(i)}$, $S_i = e(i)(D_i)$라 하고
$$
\begin{aligned}
R_i = \{&(u, v) \in S_i \times S_i : \\
&e(i)^{-1}(u) \preceq e(i)^{-1}(v)\}
\end{aligned}
$$
로 두자. 여기서 $e(i)^{-1}$은 전단사 $e(i) : D_i \to S_i$의 역함수이다. [[well-orders-on-subsets|부분집합 위의 정렬 전체]]의 (2)에 의해 $(S_i, R_i) \in \mathcal{W}(X)$이고 이것은 $D_i$와 순서동형이다. $(S_i, R_i)$는 $\alpha(i)$와 $e(i)$로 쓴 식으로 정해지므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $p(i) = (S_i, R_i)$는 $I$에서 $\mathcal{W}(X)$로의 함수이다. 순서형과 서수의 (1)과 (3)에 의해 $[p(i)] = \operatorname{ot}_X(p(i)) = \operatorname{ot}_X(D_i) = \alpha(i)$이다. 나머지는 (1)이다.

**3의 증명.** $s = \operatorname{ot}_X(U_p)$라 하자. $X$가 무한집합이므로 다음 서수, 극한 서수, 상한의 (4)에 의해 $\beta = s + 1$이 있고, 모든 $i \in I$에서 $[p(i)] \preceq s \prec \beta$이다.

**4의 증명.** $I = \mathbb{N}$에 보통의 순서를 준다. $|\mathbb{N}| \le |X|$이므로 [[cardinality-of-products-and-function-sets|곱집합·함수 집합·멱집합의 크기]]의 (1)에 의해 $|\mathbb{N} \times X| \le |X \times X| \le |X|$이고, (1)을 쓸 수 있다. $X = \mathbb{N}$은 $|\mathbb{N}| \le |\mathbb{N}|$이고 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 (1)에 의해 $|\mathbb{N} \times \mathbb{N}| = |\mathbb{N}|$이므로 가정을 만족한다.
:::

## 예시와 반례

:::example[유한 서수들의 상한]
유한 서수 $n$과 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것입니다. 유한 서수 $n$과 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것입니다. 유한 서수 $n$과 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것입니다. 유한 서수 $n$과 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것입니다. 유한 서수 $n$과 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것입니다. $I = X = \mathbb{N}$이고 $p(n)$을 $\{1, \dots, n\}$에 보통의 순서를 준 것이라 합시다. $[p(n)] = n$이고 상한은 $\omega$입니다. (1)의 줄 $U_p$는 $(1,1)$, $(2,1), (2,2)$, $(3,1), (3,2), (3,3)$, …을 차례로 이은 것입니다. 이 줄에서는 어느 원소 앞에도 원소가 유한 개만 있고 전체는 무한하므로 $\operatorname{ot}_{\mathbb{N}}(U_p) = \omega$입니다. 이 경우에는 (1)이 준 상계가 상한과 같습니다.
:::

:::example[상계가 상한보다 큰 경우]
$I = \{1, 2\}$, $X = \mathbb{N}$이고 $p(1) = p(2)$가 $\{5\}$ 위의 정렬이라 합시다. $[p(1)] = [p(2)] = 1$이므로 상한은 $1$입니다. 그런데 $U_p = \{(1, 5), (2, 5)\}$이므로 $\operatorname{ot}_{\mathbb{N}}(U_p) = 2$입니다. (1)의 $\operatorname{ot}_X(U_p)$는 상한이 있다는 것을 보이려고 만든 상계이고, 상한 자신이라는 뜻은 아닙니다.
:::

:::counterexample[들어갈 자리가 모자라는 경우]
가정 $|I \times X| \le |X|$를 빼면 이어 붙인 줄이 $X$에 들어가지 않을 수 있습니다. $X = \{x\}$, $I = \{1, 2\}$이고 $p(1) = p(2)$가 $\{x\}$ 위의 정렬이라 합시다. $U_p = \{(1, x), (2, x)\}$는 원소가 둘이고 $X$는 원소가 하나이므로 $|U_p| \le |X|$가 성립하지 않고 $\operatorname{ot}_X(U_p)$도 정해지지 않습니다. 이 예에서 (3)의 결론도 성립하지 않습니다. $[p(1)]$이 $H(X)$의 최대 원소이므로 그보다 큰 $X$의 서수가 없습니다.
:::

## 확인 질문

:::check[함수 $\alpha : \mathbb{N} \to H(\mathbb{N})$만 주어졌을 때 (4)로 상한이 있다고 말할 수 있는가?]
이 항목만으로는 말할 수 없습니다. (4)는 $[p(n)] = \alpha(n)$인 함수 $p : \mathbb{N} \to \mathcal{W}(\mathbb{N})$이 있을 때의 정리입니다. $n$마다 $\alpha(n)$은 공집합이 아닌 동치류이므로 그 원소가 있지만, 모든 $n$에서 하나씩 정해 주는 함수가 있다는 것은 따로 보여야 합니다. $\alpha(n)$이 식으로 적은 정렬의 순서형으로 주어졌으면 그 정렬들이 $p$가 됩니다.
:::

:::check[(1)에서 $I = \emptyset$이면 상한은 무엇인가?]
$0$입니다. $I = \emptyset$이면 $I \times X = \emptyset$이라 가정이 성립하고, $U_p = \emptyset$이므로 $\operatorname{ot}_X(U_p) = 0$입니다. 서수의 집합도 공집합이고 $\sup \emptyset = 0$입니다.
:::
