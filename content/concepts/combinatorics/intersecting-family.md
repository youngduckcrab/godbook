---
title: 만나는 집합족
title_en: Intersecting Families
aliases: [교차하는 집합족, 두 집합마다 공통 원소가 있는 집합족, intersecting family, star family, pairwise intersecting sets]
kind: theorem
field: combinatorics
msc: ["05D05"]
level: undergrad
summary: 어느 두 원소의 교집합도 공집합이 아닌 집합족을 만나는 집합족이라 한다. 원소가 n 개인 집합(n ≥ 1)의 만나는 집합족은 부분집합 전체의 절반인 2ⁿ⁻¹ 개 이하의 집합을 갖고, 한 원소를 품는 부분집합 전체가 이 수에 닿는다. 모든 만나는 집합족은 꼭 2ⁿ⁻¹ 개를 갖는 만나는 집합족으로 넓힐 수 있다.
requires: [set, subset, set-operations, power-set, injective-surjective-bijective, even-and-odd, prime-number, well-ordering-principle, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, family-of-sets, binomial-coefficient, prime-power-divisors, sum-over-a-finite-set, number-of-functions, number-of-subsets-of-given-size]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "Extremal Set Theory, source/s_kitchensink_extremal-set-theory.ptx:8–17, 27–28"
    checked: original
    note: "8–17 의 예가 (2)와 (3)의 (i)이다. 위쪽 어림의 증명은 부분집합을 여집합과 짝짓고 짝마다 많아야 하나만 들 수 있다는 것이고, 이 항목은 같은 짝짓기를 두 집합족이 서로소라는 말로 적는다. 27 은 짝마다 어느 쪽이든 고를 수 있으므로 가장 큰 집합족이 많다고 적는다. 짝마다 하나씩 골랐다고 해서 늘 만나는 집합족이 되는 것은 아니다. 반례 '짝마다 하나씩 고른 집합족'이 그런 경우이고, (4)는 만나는 집합족에서 출발해 넓히는 꼴로 진술한다."
  - ref: frankl-katona-circle
    loc: "1 Introduction, 둘째 문단, p. 1; 3 Intersecting families 의 첫 문장, p. 6"
    checked: original
    note: "p. 1 은 어느 둘도 서로소가 아닌 부분집합의 개수가 2 의 n − 1 제곱 이하라는 것을 문제로 적는다((2)). p. 6 은 F = F′ 인 경우를 빼지 않고 모든 F, F′ 에서 교집합이 공집합이 아닌 것을 intersecting 이라 한다. 이 항목의 정의도 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$X$의 집합족은 [[family-of-sets|집합족의 합집합과 교집합]]의 것이고, 원소가 $k$개인 부분집합 전체의 집합 $\mathscr{P}_k(X)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]], 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다. 정수의 거듭제곱 $2^k$($2^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이고, 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

**만나는 집합족.** $X$가 집합이고 $\mathcal{F}$가 $X$의 집합족이라 하자. $\mathcal{F}$가 **만나는 집합족**(intersecting family)인 것은 정확히 모든 $F, G \in \mathcal{F}$에서 $F \cap G \ne \emptyset$일 때이다. $F = G$인 경우도 들어가므로 만나는 집합족은 $\emptyset$을 원소로 갖지 않는다.

다음이 성립한다. 아래에서 $X$는 원소를 $n$개 갖는 집합이고 $\mathcal{F}$는 $X$의 집합족이며, (2)–(4)에서 $n \ge 1$이다.

1. (기본 성질)
   - (i) 빈 집합족은 만나는 집합족이고, 만나는 집합족의 부분집합은 만나는 집합족이다. $X = \emptyset$이면 $X$의 만나는 집합족은 빈 집합족뿐이다.
   - (ii) $\mathcal{F}$가 만나는 집합족이고 $F \in \mathcal{F}$이면 $X - F \notin \mathcal{F}$이다.
   - (iii) $k$가 $2k > n$인 정수이면 $\mathscr{P}_k(X)$는 만나는 집합족이다.
2. (크기) $\mathcal{F}$가 만나는 집합족이면 $|\mathcal{F}| \le 2^{n - 1}$이다.
3. (한 원소를 품는 부분집합 전체) $x \in X$라 하자.
   - (i) $\{F \in \mathscr{P}(X) : x \in F\}$는 만나는 집합족이고 원소를 $2^{n - 1}$개 갖는다.
   - (ii) $k \ge 1$이 정수이면 $\{F \in \mathscr{P}_k(X) : x \in F\}$는 만나는 집합족이고 원소를 $C(n - 1, k - 1)$개 갖는다.
4. (넓히기) $\mathcal{F}$가 만나는 집합족이면, $X$의 만나는 집합족 $\mathcal{G}$로서 $\mathcal{F} \subseteq \mathcal{G}$이고 $|\mathcal{G}| = 2^{n - 1}$인 것이 있다. 따라서 $\mathcal{F}$가 자신보다 큰 만나는 집합족에 들지 않는 것은 정확히 $|\mathcal{F}| = 2^{n - 1}$일 때이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합·차·곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Families of subsets of $X$ are as in the entry on families of sets; the set $\mathscr{P}_k(X)$ of all subsets with $k$ elements is as in the entry on the number of subsets of a given size, and the binomial coefficient $C(n, k)$ as in the entry on binomial coefficients. Powers $2^k$ of integers ($2^0 = 1$) are as in the entry on divisors of prime powers, and the number of elements $|A|$ is as in the entry on its uniqueness.

**Intersecting families.** Let $X$ be a set and $\mathcal{F}$ a family of subsets of $X$. The family $\mathcal{F}$ is an **intersecting family** if and only if $F \cap G \ne \emptyset$ for all $F, G \in \mathcal{F}$. The case $F = G$ is included, so an intersecting family does not have $\emptyset$ as an element.

The following hold. Below, $X$ is a set with $n$ elements and $\mathcal{F}$ is a family of subsets of $X$, and in (2)–(4) we have $n \ge 1$.

1. (Basic properties)
   - (i) The empty family is an intersecting family, and a subset of an intersecting family is an intersecting family. If $X = \emptyset$, the only intersecting family of subsets of $X$ is the empty family.
   - (ii) If $\mathcal{F}$ is an intersecting family and $F \in \mathcal{F}$, then $X - F \notin \mathcal{F}$.
   - (iii) If $k$ is an integer with $2k > n$, then $\mathscr{P}_k(X)$ is an intersecting family.
2. (Size) If $\mathcal{F}$ is an intersecting family, then $|\mathcal{F}| \le 2^{n - 1}$.
3. (All subsets containing one element) Let $x \in X$.
   - (i) $\{F \in \mathscr{P}(X) : x \in F\}$ is an intersecting family with $2^{n - 1}$ elements.
   - (ii) If $k \ge 1$ is an integer, then $\{F \in \mathscr{P}_k(X) : x \in F\}$ is an intersecting family with $C(n - 1, k - 1)$ elements.
4. (Enlarging) If $\mathcal{F}$ is an intersecting family, there is an intersecting family $\mathcal{G}$ of subsets of $X$ with $\mathcal{F} \subseteq \mathcal{G}$ and $|\mathcal{G}| = 2^{n - 1}$. Hence $\mathcal{F}$ is not contained in any larger intersecting family if and only if $|\mathcal{F}| = 2^{n - 1}$.

In the proofs we use, for the arithmetic and order of integers, (Z1) of the entry on prime numbers and the arithmetic rules, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the well-ordering principle; that sums, differences and products of integers are integers is the fact accepted in the entry on even and odd numbers.
:::

## 직관

부분집합마다 여집합을 짝지으면 $2^n$개의 부분집합이 $2^{n - 1}$쌍으로 나뉩니다. 한 쌍의 두 집합은 만나지 않으므로 만나는 집합족은 쌍마다 많아야 하나를 가집니다. 그래서 크기는 $2^{n - 1}$ 이하입니다.

이 수에 닿는 가장 쉬운 방법은 원소 $x$를 하나 정하고 $x$를 품는 부분집합을 모두 모으는 것입니다. 하지만 다른 방법도 있습니다. $n$이 홀수이면 원소가 절반보다 많은 부분집합을 모두 모아도 됩니다. (4)는 만나는 집합족을 하나씩 넓혀 가면 도중에 막히지 않고 늘 $2^{n - 1}$개까지 간다고 말합니다. [[sperner-theorem|스퍼너 정리]]의 반사슬은 그렇지 않아서, 더 넓힐 수 없는데도 가장 크지 않은 것이 있습니다.

## 증명

:::idea
(2)는 $\mathcal{F}$와 그 여집합들의 집합족이 서로소이고 크기가 같다는 것이다. (4)는 $\mathcal{F}$를 품는 만나는 집합족 가운데 원소가 가장 많은 것을 잡고, 부분집합 $S$와 $X - S$ 가운데 하나가 반드시 들어 있음을 보인다.
:::

:::hint
(4)에서 $S$도 $X - S$도 들어 있지 않으면, $S$와 만나지 않는 원소 $G$와 $X - S$와 만나지 않는 원소 $H$가 있습니다. $G$와 $H$는 만날까요?
:::

:::proof
[[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 $|\mathscr{P}(X)| = 2^n$이고, $X$의 집합족은 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 모두 유한집합이다. $X$의 집합족 $\mathcal{A}$에 대하여 $\mathcal{A}' = \{X - F : F \in \mathcal{A}\}$으로 쓴다. $X - (X - F) = F$이므로 $F$를 $X - F$로 보내는 함수 $\mathcal{A} \to \mathcal{A}'$은 전단사이고 $|\mathcal{A}'| = |\mathcal{A}|$이다.

**(1)의 증명.** (i) 빈 집합족에는 확인할 $F$, $G$가 없다. 부분집합의 두 원소는 본래 집합족의 두 원소이다. $X = \emptyset$이면 부분집합은 $\emptyset$뿐이고 만나는 집합족은 $\emptyset$을 원소로 갖지 않는다. (ii) $F \cap (X - F) = \emptyset$이므로 둘이 함께 들 수 없다. (iii) $F, G \in \mathscr{P}_k(X)$이고 $F \cap G = \emptyset$이면 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)에 의해 $|F \cup G| = 2k > n$인데, $F \cup G \subseteq X$이므로 유한집합의 부분집합의 1에 어긋난다.

**(2)의 증명.** (1)의 (ii)에 의해 $\mathcal{F} \cap \mathcal{F}' = \emptyset$이다. $\mathcal{F} \cup \mathcal{F}' \subseteq \mathscr{P}(X)$이므로 유한집합 위의 합의 (5)의 (i)과 유한집합의 부분집합의 1에 의해 $2|\mathcal{F}| = |\mathcal{F}| + |\mathcal{F}'| \le 2^n = 2 \cdot 2^{n - 1}$이고, $|\mathcal{F}| \le 2^{n - 1}$이다.

**(3)의 증명.** 두 집합족의 어느 두 원소도 $x$를 함께 품으므로 만나는 집합족이다. $Y = X - \{x\}$는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 원소를 $n - 1$개 갖는다. $x$를 품는 $F \subseteq X$를 $F - \{x\}$로 보내는 함수는 $\mathscr{P}(Y)$로의 전단사이고, 그 역은 $T$를 $T \cup \{x\}$로 보낸다. $|F| = k$인 것은 정확히 $|F - \{x\}| = k - 1$일 때이다. 따라서 개수는 (i)에서 $|\mathscr{P}(Y)| = 2^{n - 1}$이고, (ii)에서 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $|\mathscr{P}_{k - 1}(Y)| = C(n - 1, k - 1)$이다.

**(4)의 증명.** $\mathcal{F}$를 품는 $X$의 만나는 집합족의 원소의 개수 전체의 집합은 $|\mathcal{F}|$를 원소로 갖고 (2)에 의해 위로 유계이므로, [[well-ordering-principle|정렬 원리]]의 4에 의해 최대 원소를 갖는다. 그 개수를 갖는 만나는 집합족 $\mathcal{G} \supseteq \mathcal{F}$를 하나 잡는다. $\mathcal{G}$에 새 원소를 더한 집합족은 $\mathcal{F}$를 품고 원소가 더 많으므로 만나는 집합족이 아니다. 이것으로 다음을 보인다.

(가) $S \subseteq X$, $S \ne \emptyset$이고 $S \notin \mathcal{G}$이면 $G \cap S = \emptyset$인 $G \in \mathcal{G}$가 있다. $\mathcal{G} \cup \{S\}$가 만나는 집합족이 아니므로 교집합이 $\emptyset$인 두 원소가 있는데, $\mathcal{G}$의 두 원소는 만나고 $S \cap S = S \ne \emptyset$이므로 그 둘은 $S$와 $\mathcal{G}$의 원소 하나이다.

(나) 모든 $S \subseteq X$에서 $S \in \mathcal{G}$이거나 $X - S \in \mathcal{G}$이다. 그렇지 않은 $S$가 있다고 하자. $S \ne \emptyset$이고 $X - S \ne \emptyset$이면 (가)에 의해 $G \cap S = \emptyset$, $H \cap (X - S) = \emptyset$인 $G, H \in \mathcal{G}$가 있고, $G \subseteq X - S$, $H \subseteq S$이므로 $G \cap H = \emptyset$이 되어 어긋난다. $S$와 $X - S$ 가운데 하나가 $\emptyset$이면 다른 하나는 $X$이고 $X \notin \mathcal{G}$이다. $n \ge 1$이므로 $X \ne \emptyset$이고, (가)에 의해 $G \cap X = \emptyset$, 곧 $G = \emptyset$인 $G \in \mathcal{G}$가 있는데 만나는 집합족은 $\emptyset$을 원소로 갖지 않으므로 어긋난다.

(나)에 의해 $\mathcal{G} \cup \mathcal{G}' = \mathscr{P}(X)$이고, (1)의 (ii)에 의해 두 집합족은 서로소이므로 $2|\mathcal{G}| = 2^n$, 곧 $|\mathcal{G}| = 2^{n - 1}$이다.

마지막 문장을 보이자. $|\mathcal{F}| = 2^{n - 1}$이면 (2)에 의해 $\mathcal{F}$보다 큰 만나는 집합족이 없다. 거꾸로 $\mathcal{F}$가 자신보다 큰 만나는 집합족에 들지 않으면 위의 $\mathcal{G}$는 $\mathcal{F}$와 같고 $|\mathcal{F}| = 2^{n - 1}$이다.
:::

## 예시와 반례

:::example[원소가 절반보다 많은 부분집합]
$X = \{1, 2, 3\}$이고
$$
\begin{aligned}
\mathcal{F} = \{&\{1, 2\}, \{1, 3\}, \\
&\{2, 3\}, \{1, 2, 3\}\}
\end{aligned}
$$
이라 합시다. 원소가 $2$개 이상인 두 부분집합은 크기의 합이 $4$ 이상이어서 $X$ 안에서 만납니다. $\mathcal{F}$의 원소는 $4 = 2^{3 - 1}$개이므로 (2)의 수에 닿습니다. 그런데 네 집합에 모두 드는 원소는 없습니다. 두 집합마다 공통 원소가 있다는 것과 모든 집합에 공통인 원소가 있다는 것은 다른 조건입니다.
:::

:::counterexample[짝마다 하나씩 고른 집합족]
부분집합과 여집합의 짝마다 하나씩 고른다고 늘 만나는 집합족이 되지는 않습니다. $X = \{1, 2, 3\}$에서 $\{1\}$, $\{2\}$, $\{3\}$, $\{1, 2, 3\}$은 네 짝에서 하나씩 고른 것이지만 $\{1\} \cap \{2\} = \emptyset$입니다.
:::

## 확인 질문

:::check[X = {1, 2} 의 만나는 집합족은 무엇인가?]
원소가 $2^{2 - 1} = 2$개 이하입니다. $\emptyset$은 들 수 없고 $\{1\}$과 $\{2\}$는 함께 들 수 없으므로, 빈 집합족, 원소가 하나인 $\{\{1\}\}$, $\{\{2\}\}$, $\{\{1, 2\}\}$, 그리고 $\{\{1\}, \{1, 2\}\}$, $\{\{2\}, \{1, 2\}\}$의 여섯입니다.
:::

:::check[원소가 하나뿐인 집합에서 (2)와 (4)는 무엇을 말하는가?]
$X = \{a\}$이면 $2^{1 - 1} = 1$이고, 만나는 집합족은 빈 집합족과 $\{\{a\}\}$입니다. 빈 집합족은 $\{\{a\}\}$로 넓힐 수 있고 $\{\{a\}\}$는 더 넓힐 수 없습니다.
:::
