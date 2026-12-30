---
title: G-가군
title_en: Modules over a Group (G-Modules)
aliases: [G-가군, 군 위의 가군, 자명한 G-가군, G-부분가군, G-준동형, G-동형사상, 작용의 당김, G-module, trivial module, submodule of a G-module, homomorphism of G-modules, pullback of a module along a homomorphism]
kind: definition
field: group-theory
msc: ["20J06", "20C99"]
level: undergrad
summary: 군 G 가 아벨군 A 에 덧셈을 보존하며 작용할 때 A 를 G-가군이라 한다. 이것은 G 에서 A 의 자기동형군으로 가는 준동형과 같다. 부분가군, 몫, 준동형, 직합을 정하고, 준동형 G′ → G 를 따라 G-가군을 G′-가군으로 바꾼다. 아벨 정규부분군 위의 켤레 작용과 체 위의 자기동형의 작용이 예이다.
requires: [group, group-action, number-groups, subgroup, group-homomorphism, homomorphism-kernel-and-image, quotient-group, canonical-homomorphism, power-in-a-group, automorphism-group-of-a-group, sum-over-a-finite-set-in-an-abelian-group, modules-vector-spaces-and-abelian-groups, direct-sum-of-modules, group-algebra, normal-subgroup, automorphism-group-of-extension, field, group-action-examples, homomorphism-through-a-quotient, group-isomorphism, index-two-subgroup-is-normal, order-divides-group-order]
sources:
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2절 Cohomology, Definition 2.1 p.11"
    checked: original
    note: "출처는 군 G 위의 가군을 ℤ[G] 위의 가군으로 정의하고, 다시 말하면 g · (a + b) = g · a + g · b 와 gh · a = g · (h · a) 를 만족하는 작용 G × M → M 이라고 적는다. 이 항목은 ℤ[G] 를 쓰지 않고 뒤의 말을 정의로 삼으며, 항등원이 a 를 고정한다는 조건은 작용의 정의에 들어 있다. (1)–(8)의 증명은 군의 작용과 몫군에 관한 앞 강의의 사실만 쓴다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.4절, Proposition 2.11 뒤의 문단 p.20"
    checked: original
    note: "출처는 갈루아 확대 L/K 의 군 G 와 M = L 또는 M = L^× 인 경우의 H^r(G, M) 을 자주 살핀다고 적는다. (8)의 (ii)의 두 G-가군과 같은 것이다. (8)의 (ii)는 G 를 체의 자기동형군의 부분군으로 둔다."
  - ref: vendramin-blurbs
    loc: "The Schur–Zassenhaus theorem 의 자기동형으로 작용한다는 것의 정의와 그 예, schur_zassenhaus.tex:237–247"
    checked: original
    note: "출처는 군 Q 가 군 K 에 자기동형으로 작용하는 것을 정의하고, G 가 정규부분군 K 에 켤레로 작용하는 것을 예로 든다. (8)의 (i)은 정규부분군이 아벨군일 때 이 켤레 작용이 몫군의 작용으로 내려온 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이라 하자. 작용과 그 조건, $G$-불변, 제한한 작용은 [[group-action|군의 작용]]의 것이고, 덧셈 표기는 [[number-groups|수로 이루어진 군]]의 것이다. 부분군, 준동형, 핵과 상은 [[subgroup|부분군]], [[group-homomorphism|군 준동형]], [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 것이고, 덧셈 표기로 쓰는 아벨군의 몫군 $A/B$와 표준 준동형 $\pi_B$는 [[quotient-group|몫군]]의 (6)과 [[canonical-homomorphism|표준 준동형]]의 것이다. 정수배 $q \cdot a$는 [[power-in-a-group|군의 거듭제곱]]의 (4)의 것이다.

**$G$-가군.** $A$가 덧셈 표기로 쓰는 아벨군이고 $G$가 집합 $A$에 작용한다고 하자. 작용의 값을 가운뎃점 없이 $ga$로 쓴다. $A$가 이 작용으로 **$G$-가군**($G$-module)인 것은 정확히 모든 $g \in G$와 모든 $a, b \in A$에서
$$
g(a + b) = ga + gb
$$
일 때이다. 작용의 조건을 함께 적으면, $G$-가군에서는 모든 $g, h \in G$와 $a, b \in A$에서 $ea = a$, $(gh)a = g(ha)$, $g(a + b) = ga + gb$이다. 모든 $g \in G$, $a \in A$에서 $ga = a$인 $G$-가군을 **자명한**(trivial) $G$-가군이라 한다. 아벨군마다 이런 $G$-가군 구조가 정확히 하나 있다.

**부분가군과 준동형.** $A$, $A'$이 $G$-가군이라 하자. $A$의 부분군 $B$가 $A$의 **$G$-부분가군**($G$-submodule)인 것은 정확히 $B$가 $G$-불변일 때, 곧 모든 $g \in G$, $b \in B$에서 $gb \in B$일 때이다. 군 준동형 $u : A \to A'$이 **$G$-준동형**($G$-homomorphism)인 것은 정확히 모든 $g \in G$, $a \in A$에서 $u(ga) = g\,u(a)$일 때이다. 전단사인 $G$-준동형을 **$G$-동형사상**($G$-isomorphism)이라 한다.

**군을 바꾼 가군.** $A$가 $G$-가군이고 $\varphi : G' \to G$가 군 준동형이라 하자. 아벨군 $A$에 각 $g' \in G'$, $a \in A$에서의 값이 $\varphi(g')a$인 $G'$의 작용을 준 것을 $\varphi^*A$로 쓰고, $A$를 **$\varphi$를 따라 당긴**(pulled back along $\varphi$) $G'$-가군이라 한다. $H$가 $G$의 부분군이고 $\varphi$가 포함 함수 $H \to G$이면 $\varphi^*A$를 그대로 $A$로 쓰고 "$A$를 $H$-가군으로 본다"고 한다.

다음이 성립한다. 아래에서 $A$, $A'$, $A''$은 $G$-가군이다.

1. (작용과 준동형)
   - (i) 각 $g \in G$에 대하여 $a$를 $ga$로 보내는 함수 $\theta(g) : A \to A$는 $A$의 [[automorphism-group-of-a-group|자기동형]]이고, $\theta : G \to \operatorname{Aut}(A)$는 군 준동형이다.
   - (ii) 거꾸로 $A$가 덧셈 표기로 쓰는 아벨군이고 $\theta : G \to \operatorname{Aut}(A)$가 군 준동형이면, $ga = \theta(g)(a)$로 정한 작용으로 $A$는 $G$-가군이고, 이 $G$-가군이 (i)에서 정하는 준동형은 $\theta$이다.
2. (계산) $g \in G$, $a, b \in A$이고 $q$가 정수이면 $g0 = 0$, $g(-a) = -(ga)$, $g(a - b) = ga - gb$, $g(q \cdot a) = q \cdot (ga)$이다. $X$가 유한집합이고 $s : X \to A$가 함수이면 $g \sum_{x \in X} s(x) = \sum_{x \in X} g\,s(x)$이다. 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.
3. (부분가군과 몫)
   - (i) $B$가 $A$의 $G$-부분가군이면, $B$는 제한한 작용으로 $G$-가군이고 포함 함수 $B \to A$는 $G$-준동형이다.
   - (ii) $B$가 $A$의 $G$-부분가군이면, 몫군 $A/B$ 위의 $G$-가군 구조로서 모든 $g \in G$, $a \in A$에서 $g(a + B) = ga + B$인 것이 정확히 하나 있다. 이 구조로 $\pi_B : A \to A/B$는 $G$-준동형이다. 앞으로 $A/B$는 이 $G$-가군이다.
   - (iii) $u : A \to A'$이 $G$-준동형이면 $\operatorname{Ker} u$는 $A$의, $u(A)$는 $A'$의 $G$-부분가군이다. $B$가 $\operatorname{Ker} u$에 포함되는 $A$의 $G$-부분가군이면, 각 $a + B$를 $u(a)$로 보내는 함수 $A/B \to A'$이 있고 그것은 $G$-준동형이다.
4. (준동형의 계산) 항등함수 $i_A : A \to A$는 $G$-준동형이다. $u, v : A \to A'$과 $w : A' \to A''$이 $G$-준동형이면 $w \circ u$, 각 $a$를 $u(a) + v(a)$로 보내는 $u + v$, 각 $a$를 $-u(a)$로 보내는 $-u$도 $G$-준동형이다. $u$가 $G$-동형사상이면 역함수 $u^{-1} : A' \to A$도 $G$-동형사상이다.
5. (직합) $A$, $A'$을 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)에 의해 $\mathbb{Z}$-가군으로 본 [[direct-sum-of-modules|직합]] $A \oplus A'$은 $g(a, a') = (ga, ga')$으로 $G$-가군이다. 두 성분을 읽는 함수 $A \oplus A' \to A$, $A \oplus A' \to A'$과, $a$를 $(a, 0)$으로, $a'$을 $(0, a')$으로 보내는 함수는 $G$-준동형이다.
6. (군을 바꾸기) $\varphi : G' \to G$와 $\psi : G'' \to G'$이 군 준동형이라 하자. $\varphi^*A$는 $G'$-가군이고, $(i_G)^*A = A$, $(\varphi \circ \psi)^*A = \psi^*(\varphi^*A)$이다. $B$가 $A$의 $G$-부분가군이면 $B$는 $\varphi^*A$의 $G'$-부분가군이고, $u : A \to A'$이 $G$-준동형이면 같은 함수 $u : \varphi^*A \to \varphi^*A'$은 $G'$-준동형이다.
7. (군대수 위의 가군) $G$가 유한군이고 $k$가 체이며 $V$가 [[group-algebra|군대수]] $k[G]$ 위의 왼쪽 가군이라 하자. $V$의 덧셈군은 $k[G]$의 원소로 본 $g$를 곱하는 것으로 $G$-가군이다. $V$의 부분가군은 $G$-부분가군이고, 왼쪽 $k[G]$-가군의 준동형은 $G$-준동형이다.
8. (곱 표기로 쓰는 예) 아벨군 $A$를 곱 표기로 쓸 때는 작용의 값을 $g(a)$로 쓴다. 이때 $G$-가군의 조건은 $g(ab) = g(a)\,g(b)$이다.
   - (i) $E$가 군이고 $A$가 $E$의 [[normal-subgroup|정규부분군]]이며 아벨군이라 하자. 몫군 $E/A$의 $A$ 위의 작용으로서 모든 $x \in E$, $a \in A$에서 $(xA)(a) = xax^{-1}$인 것이 정확히 하나 있고, 이 작용으로 $A$는 $E/A$-가군이다.
   - (ii) $L$이 체이고 $G$가 $L$의 [[automorphism-group-of-extension|자기동형]]의 군 $\operatorname{Aut}(L)$의 부분군이면, $\sigma \in G$와 $a \in L$에서의 값이 $\sigma(a)$인 작용으로 $L$의 덧셈군은 $G$-가군이고, 이 작용을 제한한 작용으로 $L$의 [[field|가역원]]의 군 $L^{\times}$도 $G$-가군이다.
:::

:::english
Let $G$ be a group with identity $e$. Actions and their conditions, $G$-invariant subsets and restricted actions are those of the entry on group actions, and additive notation is that of the entry on number groups. Subgroups, homomorphisms, kernels and images are those of their own entries, and for an abelian group written additively the quotient group $A/B$ and the canonical homomorphism $\pi_B$ are those of the entries on quotient groups and canonical homomorphisms. The multiples $q \cdot a$ are those of the entry on powers in a group.

**$G$-modules.** Let $A$ be an abelian group written additively and let $G$ act on the set $A$. We write the values of the action as $ga$, without a dot. With this action $A$ is a **$G$-module** exactly when
$$
g(a + b) = ga + gb
$$
for all $g \in G$ and $a, b \in A$. Together with the conditions for an action, in a $G$-module we have $ea = a$, $(gh)a = g(ha)$ and $g(a + b) = ga + gb$ for all $g, h \in G$ and $a, b \in A$. A $G$-module with $ga = a$ for all $g \in G$, $a \in A$ is called **trivial**. Every abelian group has exactly one such $G$-module structure.

**Submodules and homomorphisms.** Let $A$, $A'$ be $G$-modules. A subgroup $B$ of $A$ is a **$G$-submodule** of $A$ exactly when $B$ is $G$-invariant, that is, $gb \in B$ for all $g \in G$, $b \in B$. A group homomorphism $u : A \to A'$ is a **$G$-homomorphism** exactly when $u(ga) = g\,u(a)$ for all $g \in G$, $a \in A$. A bijective $G$-homomorphism is called a **$G$-isomorphism**.

**Changing the group.** Let $A$ be a $G$-module and $\varphi : G' \to G$ a group homomorphism. The abelian group $A$ with the action of $G'$ whose value at $g' \in G'$, $a \in A$ is $\varphi(g')a$ is written $\varphi^*A$ and called the $G'$-module $A$ **pulled back along $\varphi$**. If $H$ is a subgroup of $G$ and $\varphi$ is the inclusion $H \to G$, we write simply $A$ for $\varphi^*A$ and say that we regard $A$ as an $H$-module.

The following hold, where $A$, $A'$, $A''$ are $G$-modules.

1. (Actions and homomorphisms)
   - (i) For each $g \in G$ the function $\theta(g) : A \to A$ sending $a$ to $ga$ is an automorphism of $A$, and $\theta : G \to \operatorname{Aut}(A)$ is a group homomorphism.
   - (ii) Conversely, if $A$ is an abelian group written additively and $\theta : G \to \operatorname{Aut}(A)$ is a group homomorphism, then $A$ is a $G$-module under the action $ga = \theta(g)(a)$, and the homomorphism that this $G$-module determines in (i) is $\theta$.
2. (Computation) If $g \in G$, $a, b \in A$ and $q$ is an integer, then $g0 = 0$, $g(-a) = -(ga)$, $g(a - b) = ga - gb$ and $g(q \cdot a) = q \cdot (ga)$. If $X$ is a finite set and $s : X \to A$ is a function, then $g \sum_{x \in X} s(x) = \sum_{x \in X} g\,s(x)$. The sums are those of the entry on sums over a finite set in an abelian group.
3. (Submodules and quotients)
   - (i) If $B$ is a $G$-submodule of $A$, then $B$ is a $G$-module under the restricted action, and the inclusion $B \to A$ is a $G$-homomorphism.
   - (ii) If $B$ is a $G$-submodule of $A$, there is exactly one $G$-module structure on the quotient group $A/B$ with $g(a + B) = ga + B$ for all $g \in G$, $a \in A$. With this structure $\pi_B : A \to A/B$ is a $G$-homomorphism. From now on $A/B$ is this $G$-module.
   - (iii) If $u : A \to A'$ is a $G$-homomorphism, then $\operatorname{Ker} u$ is a $G$-submodule of $A$ and $u(A)$ is a $G$-submodule of $A'$. If $B$ is a $G$-submodule of $A$ contained in $\operatorname{Ker} u$, there is a function $A/B \to A'$ sending each $a + B$ to $u(a)$, and it is a $G$-homomorphism.
4. (Computing with homomorphisms) The identity map $i_A : A \to A$ is a $G$-homomorphism. If $u, v : A \to A'$ and $w : A' \to A''$ are $G$-homomorphisms, then so are $w \circ u$, the map $u + v$ sending each $a$ to $u(a) + v(a)$, and the map $-u$ sending each $a$ to $-u(a)$. If $u$ is a $G$-isomorphism, then so is the inverse function $u^{-1} : A' \to A$.
5. (Direct sums) Regard $A$ and $A'$ as $\mathbb{Z}$-modules as in the entry on modules, vector spaces and abelian groups. The direct sum $A \oplus A'$ is a $G$-module under $g(a, a') = (ga, ga')$. The functions $A \oplus A' \to A$ and $A \oplus A' \to A'$ reading the two components, and the functions sending $a$ to $(a, 0)$ and $a'$ to $(0, a')$, are $G$-homomorphisms.
6. (Changing the group) Let $\varphi : G' \to G$ and $\psi : G'' \to G'$ be group homomorphisms. Then $\varphi^*A$ is a $G'$-module, $(i_G)^*A = A$ and $(\varphi \circ \psi)^*A = \psi^*(\varphi^*A)$. If $B$ is a $G$-submodule of $A$, then $B$ is a $G'$-submodule of $\varphi^*A$, and if $u : A \to A'$ is a $G$-homomorphism, then the same function $u : \varphi^*A \to \varphi^*A'$ is a $G'$-homomorphism.
7. (Modules over the group algebra) Let $G$ be a finite group, $k$ a field and $V$ a left module over the group algebra $k[G]$. The additive group of $V$ is a $G$-module under multiplication by $g$ regarded as an element of $k[G]$. Submodules of $V$ are $G$-submodules, and homomorphisms of left $k[G]$-modules are $G$-homomorphisms.
8. (Examples in multiplicative notation) When the abelian group $A$ is written multiplicatively, we write $g(a)$ for the values of the action. The condition for a $G$-module then reads $g(ab) = g(a)\,g(b)$.
   - (i) Let $E$ be a group and $A$ a normal subgroup of $E$ that is abelian. There is exactly one action of the quotient group $E/A$ on $A$ with $(xA)(a) = xax^{-1}$ for all $x \in E$, $a \in A$, and with this action $A$ is an $E/A$-module.
   - (ii) If $L$ is a field and $G$ is a subgroup of the group $\operatorname{Aut}(L)$ of automorphisms of $L$, then the additive group of $L$ is a $G$-module under the action whose value at $\sigma \in G$, $a \in L$ is $\sigma(a)$, and the group $L^{\times}$ of units of $L$ is a $G$-module under the restriction of this action.
:::

## 직관

군은 무언가를 움직이는 것으로 볼 때 이해하기 쉽습니다. 움직이는 대상이 그냥 집합이면 [[group-action|군의 작용]]이고, 대상이 아벨군이고 움직임이 덧셈까지 지키면 $G$-가군입니다. (1)은 이것을 한마디로 줄입니다. $G$-가군은 $G$의 원소마다 $A$의 자기동형을 하나씩, 곱이 합성이 되도록 정해 놓은 것입니다.

벡터공간 위의 표현과 비슷하지만 $A$에 스칼라가 없어도 됩니다. 그래서 $\mathbb{Z}$나 유한 아벨군, 체의 $0$이 아닌 원소가 곱셈으로 이루는 군도 $G$-가군이 될 수 있습니다. 뒤의 두 가지는 (8)에서 보듯 군과 체를 다루다 보면 저절로 나타납니다. 정규부분군 $A$가 아벨군이면 큰 군 $E$가 켤레로 $A$를 움직이는데, $A$ 자신의 원소는 아무것도 움직이지 않으므로 실제로 움직이는 것은 몫군 $E/A$입니다.

(6)의 $\varphi^*A$에서는 화살표의 방향을 눈여겨봅시다. $\varphi$는 $G'$에서 $G$로 가지만 가군은 $G$의 것에서 $G'$의 것으로 바뀝니다. $G'$의 원소를 먼저 $G$로 옮긴 다음 그것으로 움직이면 되기 때문입니다.

## 증명

:::idea
작용의 조건은 군의 작용의 일반론에서 이미 다루었으므로, 여기서는 $\theta(g)$가 덧셈을 보존한다는 것만 더한다. 몫과 (8)의 (i)은 몫군을 거치는 준동형으로 얻는다.
:::

:::hint
(8)의 (i)에서는 $E$에서 $\operatorname{Aut}(A)$로 가는 준동형을 먼저 만들고, $A$의 원소가 그 핵에 들어 있음을 본다.
:::

:::proof
**정의에서 말한 것.** $A$가 아벨군이면 모든 $g$, $a$를 $a$로 보내는 함수는 [[group-action-examples|군의 작용의 예]]의 (1)에 의해 작용이고 $g(a + b) = a + b = ga + gb$이다. 자명한 $G$-가군의 작용의 값은 $ga = a$로 정해져 있으므로 이런 구조는 하나뿐이다.

**(1)** (i) 군의 작용의 (1)에 의해 $\theta(g) : A \to A$는 전단사이고, $G$-가군의 조건은 $\theta(g)$가 군 준동형이라는 것이다. 곧 $\theta(g) \in \operatorname{Aut}(A)$이다. 군의 작용의 (2)에 의해 $\theta : G \to S_A$는 준동형이고, 군의 자기동형군의 (1)에 의해 $\operatorname{Aut}(A)$는 $S_A$의 부분군이므로, 군 준동형의 (5)의 (ii)에 의해 $\theta : G \to \operatorname{Aut}(A)$도 준동형이다.

(ii) $\operatorname{Aut}(A)$는 $S_A$의 부분군이므로 $\theta$는 $G$에서 $S_A$로의 준동형이기도 하다. 군의 작용의 (3)에 의해 $ga = \theta(g)(a)$는 작용이고 이 작용이 정하는 준동형은 $\theta$이다. 각 $\theta(g)$가 군 준동형이므로 $g(a + b) = ga + gb$이다.

**(2)** (1)에 의해 $\theta(g) : A \to A$는 군 준동형이다. 군 준동형의 (6)을 $\theta(g)$에 쓰면 처음 네 등식이 나오고, 아벨군 값의 유한집합 위의 합의 (5)의 (i)을 $\theta(g)$에 쓰면 마지막 등식이 나온다.

**(3)** (i) $B$는 $G$-불변이므로 군의 작용의 (5)에 의해 제한한 작용이 있다. $B$의 덧셈은 $A$의 덧셈을 제한한 것이므로 $g(b + b') = gb + gb'$이고, 포함 함수 $\iota$는 군 준동형이며 $\iota(gb) = gb = g\,\iota(b)$이다.

(ii) $g \in G$를 고정하면 $\theta(g)$는 $A$에서 $A$로의 군 준동형이고 $\theta(g)(B) \subseteq B$이다. [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (4)에 의해 모든 $a$에서 $a + B$를 $ga + B$로 보내는 함수 $A/B \to A/B$가 정확히 하나 있고 그것은 군 준동형이다. 그 값을 $g(a + B)$로 쓰면
$$
\begin{aligned}
e(a + B) &= ea + B = a + B, \\
(gh)(a + B) &= g(ha) + B \\
&= g\bigl(h(a + B)\bigr)
\end{aligned}
$$
이므로 이것은 $G$의 작용이고, 각 $g$에서 군 준동형이므로 $A/B$는 $G$-가군이다. 값이 모두 정해져 있으므로 이런 구조는 하나뿐이다. $\pi_B(ga) = ga + B = g\,\pi_B(a)$이므로 $\pi_B$는 $G$-준동형이다.

(iii) 준동형의 핵과 상의 (1), (4)에 의해 $\operatorname{Ker} u$와 $u(A)$는 부분군이다. $u(a) = 0$이면 (2)에 의해 $u(ga) = g\,u(a) = g0 = 0$이고, $a \in A$이면 $g\,u(a) = u(ga) \in u(A)$이다. 따라서 둘 다 $G$-부분가군이다. $B \subseteq \operatorname{Ker} u$이면 몫군을 거치는 준동형의 (1)에 의해 $a + B$를 $u(a)$로 보내는 군 준동형 $\psi : A/B \to A'$이 있고, $\psi(g(a + B)) = u(ga) = g\,u(a) = g\,\psi(a + B)$이다.

**(4)** $i_A(ga) = ga = g\,i_A(a)$이다. 군 준동형의 (4)에 의해 $w \circ u$는 군 준동형이고 $w(u(ga)) = w(g\,u(a)) = g\,w(u(a))$이다. $A'$이 아벨군이므로
$$
\begin{aligned}
&u(a + b) + v(a + b) \\
&\quad = \bigl(u(a) + v(a)\bigr) + \bigl(u(b) + v(b)\bigr), \\
&-u(a + b) = -u(a) + \bigl(-u(b)\bigr)
\end{aligned}
$$
이고, (2)에 의해 $u(ga) + v(ga) = g(u(a) + v(a))$, $-u(ga) = g(-u(a))$이다. $u$가 $G$-동형사상이면 [[group-isomorphism|군의 동형]]의 (1)에 의해 $u^{-1}$은 전단사인 군 준동형이다. $a' \in A'$에 대하여 $a = u^{-1}(a')$이라 하면 $u(ga) = g\,u(a) = ga'$이므로 $u^{-1}(ga') = ga = g\,u^{-1}(a')$이다.

**(5)** 직합의 덧셈은 성분마다 하므로, 작용의 두 조건과 $G$-가군의 조건은 두 성분에서 각각 $A$, $A'$의 조건이다. 가군의 유한 직합의 (4)에 의해 성분을 읽는 두 함수와 $a$, $a'$을 $(a, 0)$, $(0, a')$으로 보내는 두 함수는 군 준동형이고, $g(a, a') = (ga, ga')$과 $g0 = 0$에 의해 이들은 $G$의 작용과 바꿔 쓸 수 있다.

**(6)** $G'$의 항등원을 $e'$이라 하면 $\varphi(e')a = ea = a$이고, $g', h' \in G'$에 대하여 $\varphi(g'h')a = (\varphi(g')\varphi(h'))a = \varphi(g')(\varphi(h')a)$이며, $\varphi(g')(a + b) = \varphi(g')a + \varphi(g')b$이다. 따라서 $\varphi^*A$는 $G'$-가군이다. $i_G(g)a = ga$이므로 $(i_G)^*A = A$이다. $g'' \in G''$이 $(\varphi \circ \psi)^*A$와 $\psi^*(\varphi^*A)$에서 $a$를 보내는 값은 둘 다 $\varphi(\psi(g''))a$이다. $b \in B$이면 $\varphi(g')b \in B$이고, $u(\varphi(g')a) = \varphi(g')u(a)$이므로 나머지도 성립한다.

**(7)** 군대수의 (3)의 (i)에 의해 $gv = \rho(g)(v)$인 군 준동형 $\rho : G \to GL(V)$가 있다. $\rho(g)$는 전단사인 선형사상이므로 덧셈군 $V$의 자기동형이고, $GL(V)$의 곱은 합성이므로 $\rho$는 $G$에서 $\operatorname{Aut}(V)$로의 준동형이다. (1)의 (ii)에 의해 $V$는 $G$-가군이다. 부분가군은 부분군이고 $G$-불변이며, 준동형 $T$는 덧셈을 보존하고 $T(gv) = g\,T(v)$이다(군대수의 (3)의 (ii)).

**(8)** (i) $x \in E$에 대하여 군의 작용의 예의 (4)의 $c_x : E \to E$, $c_x(y) = xyx^{-1}$은 $E$의 자기동형이다. $A$가 정규부분군이므로 $a \in A$이면 $c_x(a) \in A$이고 $c_{x^{-1}}(a) \in A$이다. 따라서 $c_x$를 제한한 함수 $\gamma(x) : A \to A$는 역함수 $\gamma(x^{-1})$을 갖는 군 준동형, 곧 $\operatorname{Aut}(A)$의 원소이다. $c_x \circ c_y = c_{xy}$이므로 $\gamma : E \to \operatorname{Aut}(A)$는 군 준동형이다. $A$가 아벨군이므로 $x \in A$이면 모든 $a \in A$에서 $xax^{-1} = a$이고, 곧 $A \subseteq \operatorname{Ker} \gamma$이다. 몫군을 거치는 준동형의 (1)에 의해 모든 $x \in E$에서 $xA$를 $\gamma(x)$로 보내는 군 준동형 $E/A \to \operatorname{Aut}(A)$가 있고, (1)의 (ii)에 의해 $(xA)(a) = xax^{-1}$인 $E/A$-가군 구조가 생긴다. 값이 모두 정해져 있으므로 이런 작용은 하나뿐이다.

(ii) 확대의 자기동형군의 (5)의 (i)에 의해 $\sigma(a)$는 $G$의 $L$ 위의 작용의 값이다. $\sigma$는 환 동형사상이므로 $\sigma(a + b) = \sigma(a) + \sigma(b)$이고, $a \ne 0$이면 $\sigma(a) \ne 0$이며, $\sigma(ab) = \sigma(a)\sigma(b)$이다. 따라서 $L$의 덧셈군은 $G$-가군이고, $L^{\times} = L - \{0\}$은 $G$-불변이며 제한한 작용으로 $G$-가군이다.
:::

## 예시와 반례

:::example[부호를 바꾸는 작용]
$G = \{e, \sigma\}$가 원소가 둘인 군이라 합시다. $\sigma$는 $e$가 아니므로 $\sigma^2 = e$입니다($\sigma^2 = \sigma$이면 $\sigma = e$입니다). $A$가 어떤 아벨군이든 $a$를 $-a$로 보내는 함수는 [[automorphism-group-of-a-group|군의 자기동형군]]의 (8)에 의해 $A$의 자기동형이고, 두 번 하면 항등함수입니다. 그래서 $\theta(e) = i_A$, $\theta(\sigma)(a) = -a$는 준동형 $G \to \operatorname{Aut}(A)$이고, (1)의 (ii)에 의해 $\sigma a = -a$인 $G$-가군이 생깁니다. $A = \mathbb{Z}$이면 $G$의 두 원소가 수직선을 그대로 두거나 $0$을 중심으로 뒤집습니다. $A = \mathbb{Z}_2$이면 $-a = a$이므로 이 작용은 자명합니다.
:::

:::example[대칭군 S₃ 의 켤레 작용]
$E = S_3$이고 $r \in E$가 $r(1) = 2$, $r(2) = 3$, $r(3) = 1$인 치환이라 합시다. $A = \{e, r, r^2\}$은 $E$의 부분군이고 아벨군이며, 지표가 $6/3 = 2$이므로 [[index-two-subgroup-is-normal|지표가 2인 부분군]]으로서 정규부분군입니다. $1$과 $2$를 맞바꾸는 치환을 $t$라 하면 $trt^{-1} = r^2 = r^{-1}$입니다. $E/A = \{A, tA\}$이므로 (8)의 (i)의 작용에서 $A$는 아무것도 움직이지 않고 $tA$는 $a$를 $a^{-1}$로 보냅니다. $A$를 덧셈 표기로 쓰면 원소가 셋인 순환군에서 부호를 바꾸는 작용입니다.
:::

:::counterexample[아벨군이 아닌 정규부분군]
(8)의 (i)에서 $A$가 아벨군이라는 가정을 뺄 수 없습니다. $E = A = S_3$으로 둡시다. $A$는 $E$의 정규부분군이고 $E/A$는 원소가 하나입니다. $t$가 $1$과 $2$를 맞바꾸는 치환이고 $r$가 위의 치환이면 $eA = tA$이지만 $ere^{-1} = r$이고 $trt^{-1} = r^2 \ne r$입니다. 그래서 $(xA)(a) = xax^{-1}$로는 값이 정해지지 않습니다.
:::

:::counterexample[작용이지만 덧셈을 지키지 않는 것]
$(\mathbb{Z}, +)$가 집합 $\mathbb{Z}$에 $n \cdot a = n + a$로 작용하는 것은 군의 작용입니다. 그러나 $1 \cdot (0 + 0) = 1$이고 $1 \cdot 0 + 1 \cdot 0 = 2$이므로 이 작용으로 $\mathbb{Z}$는 $\mathbb{Z}$-집합일 뿐 $G$-가군($G = \mathbb{Z}$)이 아닙니다. (2)가 말하듯 $G$-가군에서는 모든 $g$가 $0$을 고정해야 합니다.
:::

## 확인 질문

:::check[$G = \{e\}$이면 $G$-가군은 무엇인가?]
아벨군과 같습니다. 작용의 조건에서 $ea = a$로 값이 모두 정해지고, 그 작용은 자명합니다. $G$-부분가군은 부분군이고 $G$-준동형은 군 준동형입니다.
:::

:::check[원소가 셋인 군 $G$에 대하여 $\mathbb{Z}$ 위의 $G$-가군 구조는 몇 가지인가?]
하나입니다. $g \in G$이고 $\theta(g)$가 $\mathbb{Z}$의 자기동형이면 $\theta(g)(1)$은 $\mathbb{Z}$의 생성원이므로 $1$이나 $-1$입니다. [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 $g^3 = e$이므로 $\theta(g)$를 세 번 이은 것은 항등함수입니다. $\theta(g)(1) = -1$이면 세 번 이은 것이 $1$을 $-1$로 보내므로 모순입니다. 따라서 모든 $\theta(g)$가 항등함수이고 작용은 자명합니다.
:::
