---
title: 군의 구조로 알아보는 평행이동
title_en: Translations from the Group Structure
aliases: [결정학적 군, 평행이동의 판정, 평행이동 부분군의 특징, crystallographic group, characterization of translations]
kind: theorem
field: group-theory
msc: ["20H15"]
level: undergrad
summary: "평행이동 벡터의 군이 격자인 강체 운동의 군에서는, 어떤 원소가 평행이동인지를 곱셈만 보고 알 수 있다. 어떤 자연수 k 가 있어 모든 원소의 k제곱과 교환하는 것이 정확히 평행이동이다. 따라서 이런 두 군 사이의 동형사상은 평행이동을 평행이동으로 보내고, 차원과 점군도 군의 구조로 정해진다."
requires: [linear-independence, independent-and-spanning-bounds, dimension, linear-map-determined-by-basis, matrix-vector-product, subgroup, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, order-divides-group-order, independence-and-basis-of-modules, lattice-in-rn, discrete-subgroup-has-basis, euclidean-group, discrete-group-of-isometries-of-rn, translation-lattice-and-point-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, p.152"
    checked: original
    note: "출처는 평행이동 전체가 격자를 이루는 E(2) 의 부분군을 다루고, 평행이동 부분군과 점군을 정하며, 앞의 것으로 나눈 몫군이 점군과 동형이라고 적는다. 여기서는 같은 조건을 모든 차원에서 쓴다. (3)과 (4)의 증명은 여기서 적은 것이다."
  - ref: martelli-geometric-topology
    loc: "4.4.4 Crystallographic groups, 첫머리의 정의, Proposition 4.4.9, Corollary 4.4.10, p.132"
    checked: original
    note: "출처는 몫공간이 콤팩트인 이산군을 결정학적 군(crystallographic group)이라 하고, 그런 군에 지표가 유한하고 ℤⁿ 과 동형인 평행이동 부분군이 있다고 적는다. (1)의 끝에서 P_G 가 유한군이라는 것에 해당하는 것이 Proposition 4.4.9 이다. 여기서는 평행이동 벡터의 군이 격자라는 것을 정의로 삼는다. 두 정의가 같은 군을 가리키는지는 이 항목에서 다루지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이다. $(A, b)$, $\operatorname{E}(n)$, $\operatorname{lin}$과 평행이동은 [[euclidean-group|유클리드 군]]의 것이다. 이산인 부분군은 [[discrete-group-of-isometries-of-rn|강체 운동의 이산군]]의 것이고, 평행이동 벡터의 군 $L_G$, 평행이동 부분군 $T_G$, 점군 $P_G$와 평행이동 계수는 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 것이다. 격자와 $\mathbb{Z}$-기저는 [[lattice-in-rn|ℝⁿ 의 격자]]의 것이다.

**결정학적 군.** $\operatorname{E}(n)$의 [[subgroup|부분군]] $G$가 **결정학적 군**(crystallographic group)인 것은 정확히 $L_G$가 $\mathbb{R}^n$의 격자일 때이다.

다음이 성립한다.

1. (**이산군으로 말하기**) $\operatorname{E}(n)$의 부분군 $G$에 대하여 다음은 서로 동치이다.
   - (i) $G$는 결정학적 군이다.
   - (ii) $G$는 이산이고 평행이동 계수가 $n$이다.
   - (iii) $G$는 이산이고, $L_G$의 원소로 된 길이 $n$인 [[linear-independence|일차독립]]인 열이 있다.

   이때 $P_G$는 유한군이다.
2. (**평행이동과 교환하는 원소**) $G \subseteq \operatorname{E}(n)$이 결정학적 군이고 $g \in G$라 하자. $g$가 $T_G$의 모든 원소와 교환하는 것은 정확히 $g \in T_G$일 때이다.
3. (**판정**) $G \subseteq \operatorname{E}(n)$이 결정학적 군이고 $g \in G$라 하자. $g \in T_G$인 것은 정확히, 자연수 $k$가 있어 모든 $h \in G$에 대하여
   $$
   gh^k = h^kg
   $$
   일 때이다. $g \in T_G$이면 $k = |P_G|$로 둘 수 있다.
4. (**동형사상**) $n'$도 자연수이고 $G \subseteq \operatorname{E}(n)$과 $G' \subseteq \operatorname{E}(n')$이 결정학적 군이며 $\Phi : G \to G'$이 [[group-isomorphism|동형사상]]이라 하자.
   - (i) $\Phi(T_G) = T_{G'}$이다.
   - (ii) $n = n'$이다. 모든 $b \in L_G$에서 $\Phi((I, b)) = (I, \sigma(b))$인 함수 $\sigma : L_G \to L_{G'}$이 정확히 하나 있고, $\sigma$는 덧셈군의 동형사상이다. $b_1, \dots, b_n$이 $L_G$의 $\mathbb{Z}$-기저이면 $\sigma(b_1), \dots, \sigma(b_n)$은 $L_{G'}$의 $\mathbb{Z}$-기저이다.
   - (iii) 모든 $g \in G$에서 $\operatorname{lin}(g)$를 $\operatorname{lin}(\Phi(g))$로 보내는 함수 $P_G \to P_{G'}$이 정확히 하나 있고, 이 함수는 동형사상이다. 따라서 $|P_G| = |P_{G'}|$이다.
:::

:::english
Let $n$ be a positive integer. $(A, b)$, $\operatorname{E}(n)$, $\operatorname{lin}$ and translations are as in "Euclidean Group". Discrete subgroups are as in "Discrete Groups of Rigid Motions", and the group of translation vectors $L_G$, the translation subgroup $T_G$, the point group $P_G$ and the translation rank are as in "Translation Lattice and Point Group". Lattices and $\mathbb{Z}$-bases are as in "Lattices in $\mathbb{R}^n$".

**Crystallographic groups.** A subgroup $G$ of $\operatorname{E}(n)$ is a **crystallographic group** exactly when $L_G$ is a lattice in $\mathbb{R}^n$.

The following hold.

1. (**In terms of discrete groups**) For a subgroup $G$ of $\operatorname{E}(n)$ the following are equivalent.
   - (i) $G$ is a crystallographic group.
   - (ii) $G$ is discrete with translation rank $n$.
   - (iii) $G$ is discrete, and there is a linearly independent sequence of length $n$ consisting of elements of $L_G$.

   In this case $P_G$ is finite.
2. (**Elements commuting with the translations**) Let $G \subseteq \operatorname{E}(n)$ be a crystallographic group and $g \in G$. Then $g$ commutes with every element of $T_G$ exactly when $g \in T_G$.
3. (**Criterion**) Let $G \subseteq \operatorname{E}(n)$ be a crystallographic group and $g \in G$. Then $g \in T_G$ exactly when there is a positive integer $k$ such that for all $h \in G$
   $$
   gh^k = h^kg.
   $$
   If $g \in T_G$, one can take $k = |P_G|$.
4. (**Isomorphisms**) Let $n'$ also be a positive integer, let $G \subseteq \operatorname{E}(n)$ and $G' \subseteq \operatorname{E}(n')$ be crystallographic groups, and let $\Phi : G \to G'$ be an isomorphism.
   - (i) $\Phi(T_G) = T_{G'}$.
   - (ii) $n = n'$. There is exactly one function $\sigma : L_G \to L_{G'}$ with $\Phi((I, b)) = (I, \sigma(b))$ for all $b \in L_G$, and $\sigma$ is an isomorphism of additive groups. If $b_1, \dots, b_n$ is a $\mathbb{Z}$-basis of $L_G$, then $\sigma(b_1), \dots, \sigma(b_n)$ is a $\mathbb{Z}$-basis of $L_{G'}$.
   - (iii) There is exactly one function $P_G \to P_{G'}$ sending $\operatorname{lin}(g)$ to $\operatorname{lin}(\Phi(g))$ for all $g \in G$, and this function is an isomorphism. Hence $|P_G| = |P_{G'}|$.
:::

## 직관

강체 운동의 군에서 평행이동을 찾기는 쉽습니다. 직교행렬 부분이 $I$인지 보면 됩니다. 그런데 행렬과 벡터를 모두 지우고, 어떤 두 원소를 곱하면 어떤 원소가 되는지만 적은 표를 받았다면 어떨까요? 그 표에서도 평행이동을 골라낼 수 있을까요?

이름을 지운 연락망에서 누가 누구와 통하는지만 보고 어떤 사람을 찾아내는 일과 비슷합니다. 여기서 "통한다"는 두 원소가 교환한다는 것입니다. 평행이동끼리는 교환하지만 평행이동과 회전은 대개 교환하지 않으므로, 모두와 교환하는 원소만 찾으면 평행이동의 일부만 나올 수 있습니다. 그래서 상대를 조금 봐줍니다. $h$ 대신 $h^k$와 교환하는지를 묻는 것입니다. 점군이 유한하므로 $k = |P_G|$로 두면 $h^k$는 모두 평행이동이 되고, 평행이동은 이것들과 모두 교환합니다.

거꾸로 평행이동이 아닌 원소 $g$는 이 시험을 통과하지 못합니다. $g$의 직교행렬 부분 $A$가 $I$가 아니면, 격자의 벡터 가운데 $A$가 움직이는 것이 있습니다. 그 벡터만큼의 평행이동은 몇 번을 되풀이해도 $g$와 교환하지 않습니다. 격자라는 조건은 여기에서 쓰입니다. $L_G$가 $\mathbb{R}^n$을 생성하지 않으면, $A$가 $L_G$의 벡터는 모두 그대로 두고 다른 벡터만 움직일 수 있습니다.

(3)의 조건에는 군의 곱셈만 나오고 행렬도 벡터도 나오지 않습니다. 그래서 동형사상은 이 조건을 그대로 옮기고, (4)가 따라 나옵니다.

## 증명

:::idea
$(A, a)$와 $(I, kb)$가 교환하는 것은 정확히 $Ab = b$일 때이다. $L_G$에는 $\mathbb{R}^n$의 기저가 있으므로 모든 $b \in L_G$에서 그러면 $A = I$이다. 거꾸로 $k = |P_G|$이면 $h^k$는 언제나 평행이동이다.
:::

:::hint[(3)]
$h$에 평행이동 $(I, b)$를 넣어 $gh^k$와 $h^kg$를 짝으로 적어 보아라.
:::

:::hint[(4)의 (i)]
(3)의 조건을 $\Phi$로 옮기면 어떤 문장이 되는가? $h$가 $G$를 모두 지날 때 $\Phi(h)$는 무엇을 지나는가?
:::

:::proof
**1의 증명.** (i)을 가정하자. $A \in P_G$이면 $AL_G = L_G$이므로([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (2)) $P_G$는 격자 $L_G$의 전체 점군에 포함되고, 따라서 유한군이다(같은 항목의 (4)의 (i)). 격자는 $\mathbb{R}^n$의 이산 부분군이므로([[discrete-subgroup-has-basis|이산 부분군의 기저]]의 (4)) $G$는 이산이다([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (7)). 격자의 $\mathbb{Z}$-기저의 길이는 $n$이므로([[lattice-in-rn|ℝⁿ 의 격자]]의 (1)의 (ii)) $G$의 평행이동 계수는 $n$이다. 곧 (ii)이고, $P_G$가 유한군이라는 것도 보였다.

(ii)를 가정하면 $L_G$에는 길이가 $n$이고 일차독립인 $\mathbb{Z}$-기저가 있으므로([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (1)) (iii)이다.

(iii)을 가정하자. $\dim \mathbb{R}^n = n$이므로([[dimension|차원]]의 (4)) $\mathbb{R}^n$의 길이 $n$인 일차독립인 열은 기저이다([[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 (3)). 따라서 $L_G$의 원소로 된 $\mathbb{R}^n$의 기저가 있다. $G$가 이산이므로 $L_G$는 $\mathbb{R}^n$의 이산 부분군이고([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (1)), [[discrete-subgroup-has-basis|이산 부분군의 기저]]의 (4)에 의해 $L_G$는 격자이다.

**보조 계산.** $g = (A, a) \in \operatorname{E}(n)$, $b \in \mathbb{R}^n$이고 $k$가 자연수라 하자. $(I, b)^k = (I, kb)$이므로([[euclidean-group|유클리드 군]]의 (7)) 같은 항목의 (1)에 의해
$$
\begin{aligned}
g(I, b)^k &= (A,\ kAb + a), \\
(I, b)^kg &= (A,\ a + kb)
\end{aligned}
$$
이다. $k \ne 0$이므로 두 원소가 같은 것은 정확히 $Ab = b$일 때이다. 이제 $G$가 결정학적 군이고 $g \in G$라 하자. 자연수 $k$가 있어 모든 $b \in L_G$에서 $g(I, b)^k = (I, b)^kg$이면, 모든 $b \in L_G$에서 $Ab = b$이다. 격자 $L_G$의 $\mathbb{Z}$-기저는 $\mathbb{R}^n$의 기저이므로([[lattice-in-rn|ℝⁿ 의 격자]]의 (1)의 (ii)) 선형사상 $T_A$와 항등함수는 이 기저에서 값이 같고, 따라서 $A = I$이다([[linear-map-determined-by-basis|기저 위의 값으로 정해지는 선형사상]]의 (1), [[matrix-vector-product|행렬과 벡터의 곱]]의 (3), (5)). 곧 $g \in T_G$이다.

**2의 증명.** $g$가 $T_G$의 모든 원소와 교환하면 $k = 1$로 둔 보조 계산에 의해 $g \in T_G$이다. 거꾸로 $T_G$는 덧셈군 $L_G$와 동형이므로 아벨군이고([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (1)), $T_G$의 원소는 $T_G$의 모든 원소와 교환한다.

**3의 증명.** 자연수 $k$가 있어 모든 $h \in G$에서 $gh^k = h^kg$라 하자. $b \in L_G$이면 $h = (I, b)$가 $G$의 원소이므로, 보조 계산에 의해 $g \in T_G$이다.

거꾸로 $g \in T_G$라 하자. (1)에 의해 $P_G$는 유한군이므로 $k = |P_G|$로 둔다. $h \in G$이면 $\operatorname{lin}(h) \in P_G$이고 $\operatorname{lin}$은 준동형이므로([[euclidean-group|유클리드 군]]의 (2))
$$
\operatorname{lin}(h^k) = \operatorname{lin}(h)^k = I
$$
이다([[group-homomorphism|군 준동형]]의 (3), [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)). 곧 $h^k \in T_G$이고, $T_G$는 아벨군이므로 $gh^k = h^kg$이다.

**4의 증명.** (i) $g \in T_G$라 하자. (3)에 의해 자연수 $k$가 있어 모든 $h \in G$에서 $gh^k = h^kg$이다. $\Phi$를 양변에 쓰면
$$
\Phi(g)\Phi(h)^k = \Phi(h)^k\Phi(g)
$$
이다. $\Phi$는 전사이므로 $G'$의 모든 원소는 $\Phi(h)$($h \in G$)의 꼴이다. 따라서 $\Phi(g)$는 $G'$에서 같은 $k$로 (3)의 조건을 만족하고, $G'$은 결정학적 군이므로 $\Phi(g) \in T_{G'}$이다. 곧 $\Phi(T_G) \subseteq T_{G'}$이다. $\Phi^{-1} : G' \to G$도 동형사상이므로([[group-isomorphism|군의 동형]]의 (1)) 같은 논증으로 $\Phi^{-1}(T_{G'}) \subseteq T_G$이고, $\Phi$를 쓰면 $T_{G'} \subseteq \Phi(T_G)$이다.

(ii) $b \in L_G$이면 (i)에 의해 $\Phi((I, b))$는 $T_{G'}$의 원소이므로 $(I, \sigma(b))$인 $\sigma(b) \in L_{G'}$이 정확히 하나 있다. $\sigma$는 $b$를 $(I, b)$로 보내는 동형사상 $L_G \to T_G$, $\Phi$의 제한인 동형사상 $T_G \to T_{G'}$, $(I, c)$를 $c$로 보내는 동형사상 $T_{G'} \to L_{G'}$을 차례로 합성한 것이므로 동형사상이다([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (1), [[group-isomorphism|군의 동형]]의 (1), (2), (3)의 (iv)). 덧셈군의 준동형은 정수배를 지키므로([[group-homomorphism|군 준동형]]의 (6)) $\sigma$는 $\mathbb{Z}$-가군의 동형사상이다. 따라서 $b_1, \dots, b_n$이 $L_G$의 $\mathbb{Z}$-기저이면 $\sigma(b_1), \dots, \sigma(b_n)$은 $L_{G'}$의 $\mathbb{Z}$-기저이다([[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (6)의 (iv)). $L_G$에는 길이 $n$인 $\mathbb{Z}$-기저가 있고, $\mathbb{R}^{n'}$의 격자 $L_{G'}$의 $\mathbb{Z}$-기저는 모두 길이가 $n'$이므로([[lattice-in-rn|ℝⁿ 의 격자]]의 (1)의 (ii)) $n = n'$이다.

(iii) $\operatorname{lin}$을 $G$로 제한한 준동형의 핵은 $T_G$이고 $G'$에서도 마찬가지로 $T_{G'}$이다. $g$, $h \in G$라 하자. $\operatorname{lin}(g) = \operatorname{lin}(h)$인 것은 정확히 $g^{-1}h \in T_G$일 때이고([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (2)), (i)과 $\Phi$의 단사성에 의해 이것은 정확히 $\Phi(g)^{-1}\Phi(h) \in T_{G'}$일 때, 곧 $\operatorname{lin}(\Phi(g)) = \operatorname{lin}(\Phi(h))$일 때이다. 따라서 $\operatorname{lin}(g)$를 $\operatorname{lin}(\Phi(g))$로 보내는 함수 $P_G \to P_{G'}$이 정해지고, 이것은 단사이다. $P_G$의 원소는 모두 $\operatorname{lin}(g)$의 꼴이므로 그런 함수는 하나뿐이다. $\Phi$가 전사이므로 이 함수도 전사이고, $\operatorname{lin}$과 $\Phi$가 준동형이므로 준동형이다. (1)에 의해 두 점군은 유한군이므로 원소의 개수가 같다([[group-isomorphism|군의 동형]]의 (3)의 (iii)).
:::

## 예시와 반례

:::example[반 바퀴 회전이 있는 군에서 k 의 값]
$\operatorname{E}(2)$에서
$$
\begin{aligned}
G = {}&\{(I, b) : b \in \mathbb{Z}^2\} \\
&\cup \{(-I, b) : b \in \mathbb{Z}^2\}
\end{aligned}
$$
라 합시다. 곱과 역원에 닫혀 있고 $L_G = \mathbb{Z}^2$이므로 결정학적 군이며 $|P_G| = 2$입니다. $g = (I, (1, 0))$은 평행이동이지만 $h = (-I, 0)$과 교환하지 않습니다. $gh = (-I, (1, 0))$이고 $hg = (-I, (-1, 0))$입니다. 그래서 $g$에는 $k = 1$을 쓸 수 없습니다. $k = 2$이면 됩니다. $(I, b)^2 = (I, 2b)$이고 $(-I, b)^2 = (I, 0)$이어서 제곱은 모두 평행이동입니다.
:::

:::example[한 방향의 평행이동과만 교환하는 미끄럼 반사]
$M = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이라 하고
$$
\begin{aligned}
G = {}&\{(I, (p, q)) : p, q \in \mathbb{Z}\} \\
&\cup \{(M, (p + \tfrac{1}{2}, q)) : p, q \in \mathbb{Z}\}
\end{aligned}
$$
라 합시다. $G$는 부분군이고 $L_G = \mathbb{Z}^2$이므로 결정학적 군입니다. 미끄럼 반사 $g = (M, (\tfrac{1}{2}, 0))$은 $(I, (1, 0))$과 교환합니다. 그러나 $h = (I, (0, 1))$이면 자연수 $k$마다
$$
\begin{aligned}
gh^k &= (M, (\tfrac{1}{2}, -k)), \\
h^kg &= (M, (\tfrac{1}{2}, k))
\end{aligned}
$$
이므로 어떤 $k$도 (3)의 조건을 만족하지 않습니다. $M$이 움직이는 둘째 방향으로도 평행이동이 있어서 $g$가 드러납니다.
:::

:::counterexample[미끄럼 반사 하나가 생성하는 군]
같은 $M$으로 $\gamma = (M, (\tfrac{1}{2}, 0))$이라 하고 $H = \{\gamma^j : j \in \mathbb{Z}\}$라 합시다. $j$가 짝수이면 $\gamma^j = (I, (\tfrac{j}{2}, 0))$이고 홀수이면 $\gamma^j = (M, (\tfrac{j}{2}, 0))$입니다. 따라서 $L_H = \{(m, 0) : m \in \mathbb{Z}\}$이고 $P_H = \{I, M\}$입니다. [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (7)에 의해 $H$는 이산이지만, $L_H$에는 $\mathbb{R}^2$의 기저가 없으므로 결정학적 군이 아닙니다.

$H$는 아벨군이므로 $\gamma$는 $k = 1$로 (3)의 조건을 만족합니다. 그런데 $\gamma$는 평행이동이 아닙니다. (4)의 결론도 깨집니다. $H' = \{(I, (\tfrac{j}{2}, 0)) : j \in \mathbb{Z}\}$라 하면 $\gamma^j$를 $(I, (\tfrac{j}{2}, 0))$으로 보내는 함수 $\Phi : H \to H'$은 동형사상입니다. $T_{H'} = H'$이지만 $\Phi(T_H)$는 $j$가 짝수인 것만 모은 부분군이고, 두 점군의 원소의 개수는 $2$와 $1$입니다.
:::

:::counterexample[한쪽만 결정학적 군일 때의 차원]
$\operatorname{E}(1)$에서 정수만큼의 평행이동 전체의 군 $K$를 봅시다. 정수 $j$마다 $x$에서의 값이 $x + j$인 함수를 모은 것입니다. $L_K$는 $\mathbb{R}^1$의 격자이므로 $K$는 결정학적 군입니다. $K$와 앞의 반례의 $H$는 $j$에 $\gamma^j$를 짝지으면 동형입니다. 그런데 $K$는 $\operatorname{E}(1)$의 부분군이고 $H$는 $\operatorname{E}(2)$의 부분군입니다. (4)의 (ii)에서 차원이 같다는 결론은 두 군이 모두 결정학적 군일 때의 것입니다.
:::

## 확인 질문

:::check[결정학적 군 $G$가 아벨군이면 점군은 무엇인가?]
$P_G = \{I\}$입니다. $G$의 모든 원소가 $T_G$의 모든 원소와 교환하므로 (2)에 의해 $G = T_G$입니다. 거꾸로 $P_G = \{I\}$이면 $G = T_G$이고, 이 군은 덧셈군 $L_G$와 동형이므로 아벨군입니다.
:::

:::check[$\operatorname{E}(1)$에서 항등함수와, $x$를 $-x$로 보내는 함수 $r$로 된 군에 (3)의 판정을 쓸 수 있는가?]
쓸 수 없습니다. 이 군은 아벨군이므로 $r$은 $k = 1$로 조건을 만족하지만 평행이동이 아닙니다. 이 군의 평행이동은 항등함수뿐이어서 평행이동 벡터의 군은 $\{0\}$이고, 이것은 $\mathbb{R}^1$의 격자가 아닙니다.
:::

:::check[$\operatorname{E}(2)$의 결정학적 군과 $\operatorname{E}(3)$의 결정학적 군이 동형일 수 있는가?]
없습니다. (4)의 (ii)에 의해 동형이면 두 차원이 같습니다.
:::
