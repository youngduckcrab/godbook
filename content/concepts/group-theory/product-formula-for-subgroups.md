---
title: 두 부분군의 곱의 원소의 개수
title_en: Product Formula for Subgroups
aliases: [부분군의 곱 공식, HK의 원소의 개수, product formula for subgroups, order of HK]
kind: theorem
field: group-theory
msc: ["20D60"]
level: undergrad
summary: "군의 두 부분군 H, K가 유한집합이면, HK의 원소마다 그것을 hk로 쓰는 방법은 정확히 |H ∩ K|가지이고, 따라서 |HK| · |H ∩ K| = |H| · |K|이다. HK가 부분군이 아니어도 성립한다. |HK| = |H| · |K|인 것은 H ∩ K = {e}일 때이다."
requires: [set, subset, function, injective-surjective-bijective, cartesian-product, partition, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, partition-into-equal-blocks, number-of-elements-of-finite-vector-space, image-and-preimage, natural-numbers-are-infinite, prime-number, well-ordering-principle, group, group-basic-properties, subgroup, subgroup-examples, product-of-subsets-of-a-group, cyclic-subgroup, power-in-a-group, order-of-an-element, order-of-cyclic-subgroup, number-groups, integers-modulo-n, lagrange-theorem]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "15.2절 Examples and Applications, Lemma 15.18 과 그 증명 p.186, Example 15.19 p.186; 15.4 Exercises, 연습문제 5 의 힌트(책 끝 힌트, p.328); 11.4 Exercises, 연습문제 7 (p.139); 4.5 Exercises, 연습문제 3 (p.55)"
    checked: original
    note: "출처 Lemma 15.18(p.186)은 'H 와 K 가 군 G 의 유한 부분군이면 |HK| = (|H| · |K|)/|H ∩ K|' 이다. 이 항목은 정수의 나눗셈을 쓰지 않도록 (2)를 곱의 꼴로 적었다. 출처의 증명은 h₁k₁ = h₂k₂ 이면 a = h₁⁻¹h₂ = k₁k₂⁻¹ 이 H ∩ K 에 들고, 거꾸로 b ∈ H ∩ K 마다 (h₁b⁻¹, bk₁) 도 같은 곱을 준다는 것을 보인 뒤 'HK 의 원소는 H ∩ K 의 원소의 개수만큼 여러 번 hk 꼴로 쓰인다'로 끝낸다. 이 항목은 (1)에서 그 대응을 전단사 b ↦ (h₀b, b⁻¹k₀) 로 적고, (2)에서 같은 곱을 주는 쌍의 집합들이 H × K 의 분할을 이룬다는 것과 크기가 같은 조각으로 세기로 개수의 등식을 얻는다. 출처의 증명은 HK 가 부분군이라는 것을 쓰지 않고, 이 항목의 (2)도 그것을 가정하지 않는다. (3)의 둘째 문장(G 가 유한이면 |H| · |K| ≤ |G| · |H ∩ K|)은 출처 Example 15.19(p.186, 위수 48 인 군의 원소 16 개인 두 부분군에서 |H ∩ K| ≤ 4 이면 |HK| ≥ 64 가 되어 불가능)와 연습문제 15.4.5 의 힌트(p.328, 위수 96 인 군의 두 실로우 2-부분군에서 '|H ∩ K| ≥ 16; otherwise, HK would have (32 · 32)/8 = 128 elements')가 쓰는 꼴이다. 확인 질문 '원소가 $30$개인 군 $G$에 원소가 $6$개인 부분군 $H$와 $10$개인 부분군 $K$가 있으면 $|H \\cap K|$는 얼마인가?'은 출처 Example 15.19 와 같은 발상이다. 예시 '$\\mathbb{Z}_{12}$의 두 부분군 $\\langle [2] \\rangle$와 $\\langle [3] \\rangle$'은 출처 연습문제 11.4.7(p.139, ℤ₂₄ 의 H = ⟨4⟩, N = ⟨6⟩ 에 대해 HN 과 H ∩ N 을 구하라)과 같은 종류의 계산이고, 두 부분군의 원소를 늘어놓는 것은 출처 연습문제 4.5.3 (c)(p.55, ℤ₁₂ 의 부분군을 모두 나열하라)가 묻는 것의 일부이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(부분집합의 곱의 출처 주장 대조, HK 가 부분군이 아닐 때의 |HK| 식). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며 $H$와 $K$가 $G$의 [[subgroup|부분군]]이라 하자. $HK = \{hk : h \in H,\ k \in K\}$는 [[product-of-subsets-of-a-group|부분집합의 곱]]의 것이고, $H \times K$는 [[cartesian-product|곱집합]], 분할은 [[partition|분할]], 유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수]]의 것이다. [[subgroup-examples|부분군의 예]]의 (4)에 의해 $H \cap K$는 $G$의 부분군이다.

$y \in HK$에 대하여
$$F_y = \{(h, k) \in H \times K : hk = y\}$$
로 둔다. 곧 $F_y$는 $y$를 $H$의 원소와 $K$의 원소의 곱으로 쓰는 방법 전체이다.

1. (곱으로 쓰는 방법) $y \in HK$이고 $h_0 \in H$, $k_0 \in K$가 $y = h_0k_0$을 만족하면, 각 $b \in H \cap K$에 $(h_0b, b^{-1}k_0)$을 대응시키는 함수 $H \cap K \to F_y$는 [[injective-surjective-bijective|전단사]]이다. 또 $\{F_y : y \in HK\}$는 $H \times K$의 분할이다.
2. (원소의 개수) $H$와 $K$가 유한집합이면 $HK$와 $H \cap K$는 유한집합이고, 모든 $y \in HK$에서 $|F_y| = |H \cap K|$이며
   $$|HK| \cdot |H \cap K| = |H| \cdot |K|$$
   이다. $HK$가 $G$의 부분군인지는 가정하지 않는다.
3. (부등식과 등호) $H$와 $K$가 유한집합이면 $|HK| \le |H| \cdot |K|$이고, $|HK| = |H| \cdot |K|$인 것은 정확히 $H \cap K = \{e\}$일 때이다. $G$가 유한군이면 $|H| \cdot |K| \le |G| \cdot |H \cap K|$이다.

증명에서 정수의 부등식에 관하여 [[prime-number]]의 (Z3), [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙을 쓴다.
:::

:::english
Let $G$ be a group with identity $e$, and let $H$ and $K$ be subgroups of $G$. $HK = \{hk : h \in H,\ k \in K\}$ is as in the entry on products of subsets, and the Cartesian product $H \times K$, partitions, finite sets and the number of elements $|A|$ are as in the corresponding entries. By item (4) of the entry on examples of subgroups, $H \cap K$ is a subgroup of $G$.

For $y \in HK$ put
$$F_y = \{(h, k) \in H \times K : hk = y\}.$$
That is, $F_y$ is the set of all ways of writing $y$ as a product of an element of $H$ and an element of $K$.

1. (Ways of writing as a product) If $y \in HK$ and $h_0 \in H$, $k_0 \in K$ satisfy $y = h_0k_0$, then the function $H \cap K \to F_y$ assigning $(h_0b, b^{-1}k_0)$ to each $b \in H \cap K$ is a bijection. Moreover, $\{F_y : y \in HK\}$ is a partition of $H \times K$.
2. (Number of elements) If $H$ and $K$ are finite sets, then $HK$ and $H \cap K$ are finite sets, $|F_y| = |H \cap K|$ for every $y \in HK$, and
   $$|HK| \cdot |H \cap K| = |H| \cdot |K|.$$
   It is not assumed whether $HK$ is a subgroup of $G$.
3. (Inequality and equality) If $H$ and $K$ are finite sets, then $|HK| \le |H| \cdot |K|$, and $|HK| = |H| \cdot |K|$ exactly when $H \cap K = \{e\}$. If $G$ is a finite group, then $|H| \cdot |K| \le |G| \cdot |H \cap K|$.

The proof uses (Z3) of the entry on prime numbers and the arithmetic rules accepted in the statement of the well-ordering principle for inequalities of integers.
:::

## 직관

$H$와 $K$에서 하나씩 고르는 방법은 $|H| \cdot |K|$가지이고, 그 곱 $hk$를 모은 것이 $HK$입니다. 서로 다른 쌍이 같은 곱을 줄 수 있으므로 $|HK|$는 $|H| \cdot |K|$보다 작을 수 있습니다. (1)은 같은 곱을 주는 쌍이 정확히 $|H \cap K|$개씩이라고 말합니다. $h_0k_0$에서 공통 원소 $b$를 하나 끼워 $h_0b \cdot b^{-1}k_0$으로 고쳐 쓰면 곱은 그대로이고, 같은 곱을 주는 쌍은 모두 이렇게 얻어집니다.

비유로, 출발지에서 경유지를 거쳐 도착지로 가는 경로를 생각할 수 있습니다. 같은 도착지에 닿는 경로가 늘 같은 수만큼 있다면, 도착지의 수는 경로의 수를 그 수로 나눈 것입니다. 여기서 경로가 쌍 $(h, k)$, 도착지가 곱 $hk$, 같은 도착지에 닿는 경로의 수가 $|H \cap K|$입니다. 이 셈에는 $HK$가 부분군이라는 것이 쓰이지 않습니다.

$H \cap K = \{e\}$이면 쌍마다 곱이 다르고 $|HK| = |H| \cdot |K|$입니다. $H = K$이면 $HK = HH = H$이고 $|H \cap K| = |H|$이어서 (2)는 $|H| \cdot |H| = |H| \cdot |H|$가 됩니다.

## 증명

:::idea
$(h, k)$를 곱 $hk$로 보내는 함수의 값이 같은 쌍들을 모으면 $H \times K$의 분할이 되고, 조각마다 $H \cap K$와 전단사이다. 크기가 같은 조각으로 나눈 유한집합의 셈을 쓴다.
:::

:::hint
$(h, k) \in F_y$이면 $b = h_0^{-1}h$가 $H$에 들고, $h_0k_0 = hk$에서 $b = k_0k^{-1}$이기도 하므로 $K$에도 든다.
:::

:::hint
조각의 개수가 $|HK|$라는 것은, $y$에 $F_y$를 대응시키는 함수가 $HK$에서 조각 전체의 집합으로 가는 전단사라는 것으로 보인다.
:::

:::proof
아래에서 "기본 성질의 ($k$)"는 [[group-basic-properties|군의 기본 성질]]의 ($k$)이다. 각 $y \in HK$에 대하여 $F_y$는 $H \times K$의 원소 가운데 조건 "$hk = y$"를 만족하는 것을 모은 집합이므로 $H \times K$의 부분집합이다. 조각 전체의 집합 $\mathcal{F} = \{F_y : y \in HK\}$는 $\mathscr{P}(H \times K)$의 원소 가운데 "어떤 $y \in HK$에 대하여 $F_y$와 같다"는 조건을 만족하는 것을 모은 집합이다.

**(1)** *함수가 정해진다.* $b \in H \cap K$이면 [[subgroup|부분군]]의 정의와 (2)에 의해 $h_0b \in H$, $b^{-1} \in K$이고 $b^{-1}k_0 \in K$이다. 또 $(h_0b)(b^{-1}k_0) = h_0(bb^{-1})k_0 = h_0k_0 = y$이므로 $(h_0b, b^{-1}k_0) \in F_y$이다. 이 대응을 $\beta : H \cap K \to F_y$라 하자.

*단사.* $\beta(b) = \beta(c)$이면 첫째 성분이 같아 $h_0b = h_0c$이고, 기본 성질의 (7)의 왼쪽 소거에 의해 $b = c$이다.

*전사.* $(h, k) \in F_y$라 하자. $b = h_0^{-1}h$로 두면 $h_0^{-1}, h \in H$이므로 $b \in H$이다. $hk = y = h_0k_0$의 양변에 왼쪽에서 $h_0^{-1}$을, 오른쪽에서 $k^{-1}$을 곱하면 $h_0^{-1}h = k_0k^{-1}$이므로 $b = k_0k^{-1} \in K$이다. 따라서 $b \in H \cap K$이다. $h_0b = h_0h_0^{-1}h = h$이고, $b^{-1} = (k_0k^{-1})^{-1} = kk_0^{-1}$(기본 성질의 (5), (6))이므로 $b^{-1}k_0 = kk_0^{-1}k_0 = k$이다. 곧 $\beta(b) = (h, k)$이다.

*분할.* [[partition|분할]]의 세 조건을 확인한다. 첫째, $y \in HK$이면 $y = h_0k_0$인 $h_0 \in H$, $k_0 \in K$가 있고 $(h_0, k_0) \in F_y$이므로 $F_y$는 공집합이 아닌 $H \times K$의 부분집합이다. 둘째, $(h, k) \in H \times K$이면 $hk \in HK$이고 $(h, k) \in F_{hk}$이다. 셋째, $F_y \ne F_{y'}$이면 $y \ne y'$이고, $(h, k) \in F_y \cap F_{y'}$이라면 $y = hk = y'$이 되어 모순이므로 $F_y \cap F_{y'} = \emptyset$이다.

**(2)** [[number-of-elements-of-finite-vector-space|곱집합의 원소 개수]]의 (1)에 의해 $H \times K$는 유한집합이고 $|H \times K| = |H| \cdot |K|$이다. $H \cap K \subseteq H$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $H \cap K$는 유한집합이다. $m = |H \cap K|$라 하자. 부분군의 (1)에 의해 $e \in H \cap K$이므로 $H \cap K \ne \emptyset$이고, [[finite-set|유한집합]]의 (F2)에 의해 원소를 $0$개 갖는 집합은 $\emptyset$뿐이므로 $m \ne 0$이다. $m \ge 0$이므로 $m > 0$이고, [[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 진술에 의해 $m$은 자연수이다.

$y \in HK$이면 $y = h_0k_0$인 $h_0 \in H$, $k_0 \in K$가 있고, (1)의 전단사와 유한집합의 (F4)에 의해 $F_y$는 원소를 $m$개 갖는다. 곧 $|F_y| = m$이다. (1)에 의해 $\mathcal{F}$는 $H \times K$의 분할이고 모든 조각이 원소를 $m$개 가지므로, [[partition-into-equal-blocks|크기가 같은 조각으로 나눈 유한집합]]의 (2)와 (3)에 의해 $\mathcal{F}$는 유한집합이고 $|H| \cdot |K| = |\mathcal{F}| \cdot m$이다.

남은 것은 $HK$가 유한집합이고 $|HK| = |\mathcal{F}|$라는 것이다. 각 $y \in HK$에 $F_y$를 대응시키는 함수 $\Phi : HK \to \mathcal{F}$를 생각한다. $\mathcal{F}$의 정의에 의해 $\Phi$는 전사이다. $\Phi(y) = \Phi(y')$이면, (1)의 분할의 첫째 조건에 의해 $F_y$에 원소 $(h, k)$가 있고 $(h, k) \in F_{y'}$이므로 $y = hk = y'$이다. 따라서 $\Phi$는 전단사이다. 유한집합의 (F3)에 의해 $\Phi^{-1} : \mathcal{F} \to HK$는 전단사이고, (F4)에 의해 $HK$는 원소를 $|\mathcal{F}|$개 갖는다. 그러므로 $|HK| \cdot |H \cap K| = |\mathcal{F}| \cdot m = |H| \cdot |K|$이다. 이 증명은 $HK$가 부분군이라는 것을 쓰지 않았다.

**(3)** 각 $(h, k) \in H \times K$에 $hk$를 대응시키는 함수 $\mu : H \times K \to G$의 [[image-and-preimage|상]] $\mu(H \times K)$는 $HK$이다. [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 $|HK| \le |H \times K| = |H| \cdot |K|$이다. 같은 항목의 (2)에 의해 $|HK| = |H| \cdot |K|$인 것은 정확히 $\mu$가 $H \times K$ 위에서 단사일 때이다.

$H \cap K = \{e\}$라 하자. $\mu(h, k) = \mu(h', k')$이고 $y = hk$라 하면 $(h, k)$와 $(h', k')$은 둘 다 $F_y$에 들고, (1)의 전단사 $\{e\} = H \cap K \to F_y$에 의해 $F_y$는 원소가 하나뿐이므로 $(h, k) = (h', k')$이다. 따라서 $\mu$는 $H \times K$ 위에서 단사이다. 거꾸로 $H \cap K \ne \{e\}$라 하자. $e \in H \cap K$이므로 $b \ne e$인 $b \in H \cap K$가 있다. 그러면 $(b, b^{-1})$과 $(e, e)$는 $H \times K$의 서로 다른 두 원소이고 $\mu(b, b^{-1}) = e = \mu(e, e)$이므로 $\mu$는 $H \times K$ 위에서 단사가 아니다. 이것으로 등호 조건이 나온다.

$G$가 유한군이면 $HK \subseteq G$이므로 유한집합의 부분집합의 (1)에 의해 $|HK| \le |G|$이다. $m > 0$이므로 (Z3)에 의해 $|HK| \cdot m \le |G| \cdot m$이고, (2)에 의해 왼쪽은 $|H| \cdot |K|$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}_{12}$의 두 부분군 $\langle [2] \rangle$와 $\langle [3] \rangle$]
[[number-groups|수로 이루어진 군]]의 $(\mathbb{Z}_{12}, +)$에서 $H = \langle [2] \rangle$, $K = \langle [3] \rangle$이라 합시다. 덧셈 표기이므로 $HK$는 $H + K$입니다. [[power-in-a-group|군의 거듭제곱]]의 (7)에 의해 $k \cdot [2] = [2k]$이고, [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $[0], [1], \dots, [11]$은 서로 다르므로 $k = 1, \dots, 5$에서 $[2k] \ne [0]$이고 $6 \cdot [2] = [12] = [0]$입니다. 따라서 [[order-of-an-element|원소의 위수]]의 정의에 의해 $\operatorname{ord}([2]) = 6$이고, 같은 방법으로 $\operatorname{ord}([3]) = 4$입니다. [[order-of-cyclic-subgroup|순환 부분군의 원소의 개수]]의 (1)에 의해
$$\begin{aligned} H &= \{[0], [2], [4], [6], [8], [10]\}, \\ K &= \{[0], [3], [6], [9]\} \end{aligned}$$
이고 $|H| = 6$, $|K| = 4$이며, 법 n의 정수의 (1)에 의해 $H \cap K = \{[0], [6]\}$입니다. (2)에 의해 $|H + K| \cdot 2 = 6 \cdot 4 = 24$이므로 $|H + K| = 12$이고, $H + K \subseteq \mathbb{Z}_{12}$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $H + K = \mathbb{Z}_{12}$입니다.

(1)이 말하는 대로, 예컨대 $[3]$은 $[0] + [3]$과 $[6] + [9]$의 두 가지로 쓰입니다. 두 번째 쌍은 첫 쌍에 $b = [6] \in H \cap K$를 끼워 $([0] + [6], -[6] + [3])$으로 얻은 것입니다($-[6] = [6]$).
:::

:::counterexample[부분군이 아닌 부분집합 $\{0, 1\}$끼리의 합]
(2)는 $H$와 $K$가 부분군이라는 가정을 씁니다. $(\mathbb{Z}, +)$의 부분집합 $A = B = \{0, 1\}$은 $1 + 1 = 2 \notin A$이므로 부분군이 아닙니다. 이때 $A + B = \{0, 1, 2\}$이고 $A \cap B = \{0, 1\}$이어서 $|A + B| \cdot |A \cap B| = 3 \cdot 2 = 6$인데 $|A| \cdot |B| = 4$입니다. 실제로 $1$은 $0 + 1$과 $1 + 0$의 두 가지로, $0$과 $2$는 한 가지씩으로 쓰여, 곱으로 쓰는 방법의 수가 원소마다 다릅니다.
:::

## 확인 질문

:::check[원소가 $30$개인 군 $G$에 원소가 $6$개인 부분군 $H$와 $10$개인 부분군 $K$가 있으면 $|H \cap K|$는 얼마인가?]
$2$입니다. (3)에 의해 $6 \cdot 10 \le 30 \cdot |H \cap K|$이므로 $2 \le |H \cap K|$입니다. 한편 $H \cap K$는 $H$의 부분군이자 $K$의 부분군이므로([[subgroup|부분군]]의 (6)) [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|H \cap K|$는 $6$과 $10$을 모두 나눕니다. $6$과 $10$의 양의 공약수는 $1$과 $2$뿐이므로 $|H \cap K| = 2$입니다.
:::

:::check[$H$와 $K$가 유한집합인 부분군이고 $H \cap K = \{e\}$이면 $HK$는 원소를 몇 개 갖는가?]
$|H| \cdot |K|$개입니다. (2)에서 $|H \cap K| = 1$이므로 $|HK| = |H| \cdot |K|$이고, 이것은 (3)의 등호 조건과도 맞습니다. 이때 $HK$의 원소마다 그것을 $hk$로 쓰는 방법이 하나뿐입니다.
:::
