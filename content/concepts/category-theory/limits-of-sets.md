---
title: 집합의 극한
title_en: Limits of Sets
aliases: [집합의 범주의 극한, 집합의 도식의 극한, limits in Set]
kind: theorem
field: category-theory
msc: ["18A30"]
level: undergrad
summary: 집합의 범주로 가는 도식 D 의 극한은, 대상 i 마다 D(i) 의 원소 x(i) 를 하나씩 정하되 D 의 함수를 따라 서로 맞물리는 함수 x 전체의 집합 L_D 와 그 값을 읽는 사영으로 만들어진다. 아무 집합에서 오는 함수의 뿔이 L_D 를 거쳐 정확히 하나의 함수로 나뉘고, 𝔘 가 L_D 를 품으면 L_D 가 Set_𝔘 의 극한이다. 𝔘 가 공집합이 아니면 Set_𝔘 의 극한의 꼭짓점은 정확히 L_D 와 전단사로 짝지어지는 𝔘 의 부분집합이다.
requires: [function, injective-surjective-bijective, inverse-function, function-composition, number-of-functions, recursion-theorem, finite-set, subset-of-finite-set, preorder, small-categories-as-structures, category, functor, categories-of-structures, subcategory, initial-and-terminal-objects, products-in-categories-of-structures, cone-and-limit, equalizer, mathematical-induction, number-of-elements-is-unique]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: "5.1절 Limits: definition and examples, 소제목 The definition of limit, Examples 5.1.21(d), p.120, Example 5.1.22, pp.120–121, Example 5.1.23, Example 5.1.24, Definition 5.1.25 의 뒤 문단, p.121, Exercise 5.1.37, p.124"
    checked: original
    note: "출처 Example 5.1.22 는 Set 으로 가는 도식 D 의 극한이 식 (5.16) 의 집합 {(x_I)_{I∈I} : 모든 I 에서 x_I ∈ D(I), 모든 u : I → J 에서 (Du)(x_I) = x_J} 와 사영 p_J((x_I)) = x_J 라 하고, 그 집합을 Set(1, lim D) 에서 꼭짓점이 1 인 뿔의 집합을 거쳐 얻는다(lim D ≅ Set(1, lim D) ≅ 꼭짓점이 1 인 뿔의 집합 ≅ (5.16) 의 세 동형). 그것이 정말 극한이라는 것은 Exercise 5.1.37 로 남긴다. 이 항목의 L_D 는 (5.16) 의 족 (x_I) 을 함수 Ob I → 𝔘 로 적은 것이고, (1)이 그 연습문제를 증명한 것이다. 출처는 모든 집합의 범주 Set 에서 말하므로 'So in Set, all limits exist.' 라고 적는다. 이 강의는 𝔘 안의 범주를 쓰므로 (3)에 L_D ⊆ 𝔘 라는 가정을 두었고, (2), (4), (5), (6)은 그 가정이 없을 때를 다룬 것이다. (2)의 (ii)의 증명은 출처가 (5.16) 을 꼭짓점이 1 인 뿔로 읽은 것과 같은 길이다. 출처 Example 5.1.23, 5.1.24 는 같은 식이 군·환·벡터공간의 범주와 Top 의 극한을 준다고 적는다. 예시 '줄어드는 집합열의 교집합'은 출처 Examples 5.1.21(d) 의 사슬 · · · ⊆ X₂ ⊆ X₁ ⊆ X₀ 의 극한이 교집합이라는 것과 같은 대상이고, 이 항목은 번호를 1 부터 붙였다. 반례 '𝔘 가 작아 극한이 없는 도식'은 '집합·군·위상공간·가군의 범주에서의 곱' 항목의 (6)과 같은 도식이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 함자, 도식, 뿔, 극한, $\operatorname{Cn}(A, D)$는 [[category|범주]], [[functor|함자]], [[cone-and-limit|도식·뿔·극한]]의 것이고, $\mathbf{Set}_{\mathfrak{U}}$와 세쌍 $(S, T, f)$는 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이며, 함수의 집합 $B^A$는 [[number-of-functions|함수의 개수]]의 것이다. 아래에서 $\mathfrak{U}$는 집합, $\mathscr{I}$는 범주이고 $D : \mathscr{I} \to \mathbf{Set}_{\mathfrak{U}}$는 함자이다. $u \in \mathscr{I}(i, j)$이면 $D(u)$는 세쌍 $(D(i), D(j), d)$이고, 그 셋째 성분인 함수 $d$도 같은 이름 $D(u)$로 쓰며 그 값을 $D(u)(x)$로 쓴다. $\mathbf{Set}_{\mathfrak{U}}$의 다른 사상에도 같은 약속을 쓴다.

**집합 $L_D$.** 
$$
\begin{aligned}
L_D = \{\, &x \in \mathfrak{U}^{\operatorname{Ob}\mathscr{I}} : \\
&\text{모든 } i \text{에서 } x(i) \in D(i), \\
&\text{모든 } u \in \mathscr{I}(i, j) \text{에서} \\
&D(u)(x(i)) = x(j) \,\}
\end{aligned}
$$
로 두고, $j \in \operatorname{Ob}\mathscr{I}$마다 $\pi_j : L_D \to D(j)$를 $\pi_j(x) = x(j)$로 정한다.

**함수의 뿔.** $A$가 집합일 때, 함수 $g : \operatorname{Ob}\mathscr{I} \to \mathscr{P}(A \times \mathfrak{U})$로서 그 값 $g_i$가 모두 $A$에서 $D(i)$로의 함수이고 모든 $u \in \mathscr{I}(i, j)$에서 $D(u) \circ g_i = g_j$인 것을 $A$에서 $D$로의 **함수의 뿔**이라 한다.

다음이 성립한다.

1. (함수의 뿔은 $L_D$를 거쳐 나뉜다) $i$에서의 값이 $\pi_i$인 함수는 $L_D$에서 $D$로의 함수의 뿔이다. $A$가 집합이고 $g$가 $A$에서 $D$로의 함수의 뿔이면, 모든 $i$에서 $\pi_i \circ k = g_i$인 함수 $k : A \to L_D$가 정확히 하나 있고, 그것은 $a \in A$를 $i$에서의 값이 $g_i(a)$인 함수로 보내는 함수이다.
2. (극한의 판정) $(M, q)$가 $\mathbf{Set}_{\mathfrak{U}}$에서 $D$ 위의 뿔이라 하자. $y \in M$을 $i$에서의 값이 $q_i(y)$인 함수로 보내는 함수를 $\theta_q : M \to L_D$로 쓴다.
   - (i) $\theta_q$가 전단사이면 $(M, q)$는 $D$의 극한이다.
   - (ii) $\mathfrak{U} \ne \emptyset$이고 $(M, q)$가 $D$의 극한이면 $\theta_q$는 전단사이다.
3. ($\mathfrak{U}$가 $L_D$를 품으면) $L_D \subseteq \mathfrak{U}$이면, $i$에서의 값이 $(L_D, D(i), \pi_i)$인 함수를 $p$라 할 때 $(L_D, p)$는 $\mathbf{Set}_{\mathfrak{U}}$에서 $D$의 극한이다.
4. (극한이 있을 조건) $\mathfrak{U} \ne \emptyset$이라 하자. $D$가 $\mathbf{Set}_{\mathfrak{U}}$에서 극한을 갖는 것은 정확히 $\mathfrak{U}$의 부분집합 $M$과 전단사 $\varphi : M \to L_D$가 있을 때이다. 이때 $i$에서의 값이 $(M, D(i), \pi_i \circ \varphi)$인 함수를 $q$라 하면 $(M, q)$는 $D$의 극한이다.
5. ($\mathfrak{U}$를 넓히기) $\mathfrak{U} \subseteq \mathfrak{U}'$이고 $I : \mathbf{Set}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}'}$이 포함 함자라 하자. $\mathfrak{U}'$에서 만든 $L_{I \circ D}$는 $L_D$와 같은 집합이다. 따라서 $L_D \subseteq \mathfrak{U}'$이면 $(L_D, p)$는 $\mathbf{Set}_{\mathfrak{U}'}$에서 $I \circ D$의 극한이다. 특히 $\mathfrak{U}' = \mathfrak{U} \cup L_D$로 잡을 수 있다.
6. ($\mathfrak{U} = \emptyset$) $\mathfrak{U} = \emptyset$이면 모든 $D$는 극한 $(\emptyset, q)$($q_i = (\emptyset, \emptyset, \emptyset)$)를 갖는다. $\operatorname{Ob}\mathscr{I} = \emptyset$이면 $L_D = \{\emptyset\}$이므로 이 극한에서 $\theta_q$는 전단사가 아니고, (2)의 (ii)에서 $\mathfrak{U} \ne \emptyset$을 뺄 수 없다.
:::

:::english
Let $D : \mathscr{I} \to \mathbf{Set}_{\mathfrak{U}}$ be a functor, and write $D(u)$ also for the function part of the triple $D(u)$. Let $L_D$ be the set of functions $x : \operatorname{Ob}\mathscr{I} \to \mathfrak{U}$ with $x(i) \in D(i)$ for all $i$ and $D(u)(x(i)) = x(j)$ for all $u \in \mathscr{I}(i, j)$, and $\pi_j(x) = x(j)$. For a set $A$, a **cone of functions** from $A$ to $D$ is a function $g$ on $\operatorname{Ob}\mathscr{I}$ whose values $g_i : A \to D(i)$ are functions with $D(u) \circ g_i = g_j$.

1. ($L_D$ is universal) $(\pi_i)_i$ is a cone of functions from $L_D$, and for every cone of functions $g$ from a set $A$ there is exactly one $k : A \to L_D$ with $\pi_i \circ k = g_i$ for all $i$, namely $k(a) = (g_i(a))_i$.
2. (Recognizing limits) For a cone $(M, q)$ on $D$ in $\mathbf{Set}_{\mathfrak{U}}$, let $\theta_q(y) = (q_i(y))_i$. (i) If $\theta_q : M \to L_D$ is bijective, $(M, q)$ is a limit. (ii) If $\mathfrak{U} \ne \emptyset$ and $(M, q)$ is a limit, $\theta_q$ is bijective.
3. (When $\mathfrak{U}$ contains $L_D$) If $L_D \subseteq \mathfrak{U}$, then $(L_D, p)$ with $p_i = (L_D, D(i), \pi_i)$ is a limit of $D$ in $\mathbf{Set}_{\mathfrak{U}}$.
4. (Existence) If $\mathfrak{U} \ne \emptyset$, $D$ has a limit in $\mathbf{Set}_{\mathfrak{U}}$ exactly when there are $M \subseteq \mathfrak{U}$ and a bijection $\varphi : M \to L_D$; then $(M, q)$ with $q_i = (M, D(i), \pi_i \circ \varphi)$ is a limit.
5. (Enlarging $\mathfrak{U}$) For $\mathfrak{U} \subseteq \mathfrak{U}'$ with inclusion functor $I$, $L_{I \circ D} = L_D$; so if $L_D \subseteq \mathfrak{U}'$, $(L_D, p)$ is a limit of $I \circ D$ in $\mathbf{Set}_{\mathfrak{U}'}$, e.g. for $\mathfrak{U}' = \mathfrak{U} \cup L_D$.
6. ($\mathfrak{U} = \emptyset$) Every $D$ then has the limit $(\emptyset, q)$; if $\operatorname{Ob}\mathscr{I} = \emptyset$, $L_D = \{\emptyset\}$ and $\theta_q$ is not bijective, so the hypothesis $\mathfrak{U} \ne \emptyset$ in (2)(ii) cannot be dropped.
:::

## 직관

극한 $L$로 가는 사상은 뿔과 짝지어집니다. 원소 하나인 집합 $\{a\}$에서 나가는 함수는 원소 하나를 고르는 것과 같으므로, $L$의 원소는 꼭짓점이 $\{a\}$인 뿔, 곧 "대상 $i$마다 $D(i)$의 원소를 하나씩 정하되 $D$의 함수를 따라가면 서로 맞는 것"과 짝지어져야 합니다. 그런 것을 모두 모은 집합이 $L_D$입니다. (2)의 (ii)가 이 생각을 증명으로 만든 것이고, (1)은 이렇게 만든 $L_D$가 정말 모든 뿔을 받아 준다는 것입니다.

$L_D$의 원소는 $D(i)$들에서 하나씩 뽑은 "좌표"를 늘어놓은 것입니다. 모양이 이산 범주이면 좌표 사이에 조건이 없어 곱집합과 같은 것이 되고, 평행한 두 함수의 모양이면 조건이 방정식 $s(x) = t(x)$가 되어 동등자와 같은 것이 됩니다. 극한은 "곱을 만들고 조건으로 잘라 낸 것"입니다.

다만 $\mathbf{Set}_{\mathfrak{U}}$ 안에서는 $L_D$가 $\mathfrak{U}$에 들어 있어야 극한의 꼭짓점이 될 수 있습니다. $L_D$의 원소는 함수라서 $\mathfrak{U}$의 원소가 아닐 수 있기 때문입니다. 그래도 $\mathfrak{U}$가 공집합이 아니면 극한이 있는지는 $L_D$의 "크기"로 정해집니다((4)). $\mathfrak{U}$ 안에 $L_D$와 전단사로 짝지어지는 부분집합이 있으면 그것으로 극한을 만들 수 있고, 없으면 극한이 없습니다. $\mathfrak{U}$가 공집합이면 모든 도식에 극한이 있습니다((6)).

## 증명

:::idea
뿔이 주어지면 $L_D$로 가는 함수는 식 하나로 정해집니다. 무엇을 고를 필요가 없습니다. (2)의 (i)은 전단사로 $L_D$의 성질을 $M$으로 옮기는 것이고, (ii)는 원소 하나인 집합을 꼭짓점으로 하는 뿔을 쓰는 것입니다.
:::

:::proof
**(1)** $x \in L_D$이면 $\pi_i(x) = x(i) \in D(i)$이고, $u \in \mathscr{I}(i, j)$이면 $D(u)(\pi_i(x)) = D(u)(x(i)) = x(j) = \pi_j(x)$이므로 $D(u) \circ \pi_i = \pi_j$이다. 그래서 $i$에서의 값이 $\pi_i$인 함수(그 값은 $L_D \times \mathfrak{U}$의 부분집합이다)는 함수의 뿔이다.

$g$가 $A$에서 $D$로의 함수의 뿔이고 $a \in A$라 하자. [[recursion-theorem|재귀 정리]]의 (1)에 의해 $i$에서의 값이 $g_i(a)$인 함수 $x_a : \operatorname{Ob}\mathscr{I} \to \mathfrak{U}$가 있다($g_i(a) \in D(i) \subseteq \mathfrak{U}$). $u \in \mathscr{I}(i, j)$이면 $D(u)(x_a(i)) = (D(u) \circ g_i)(a) = g_j(a) = x_a(j)$이므로 $x_a \in L_D$이다. 다시 재귀 정리의 (1)에 의해 $k(a) = x_a$인 함수 $k : A \to L_D$가 있고, $\pi_i(k(a)) = x_a(i) = g_i(a)$이므로 $\pi_i \circ k = g_i$이다. $k' : A \to L_D$도 모든 $i$에서 $\pi_i \circ k' = g_i$이면, 모든 $a$와 $i$에서 $k'(a)(i) = g_i(a) = k(a)(i)$이므로 [[function|함수]]의 같음에 의해 $k'(a) = k(a)$이고, 같은 이유로 $k' = k$이다.

**(2)** 먼저 $\theta_q$가 $L_D$로 가는 함수라는 것을 본다. $q_i = (M, D(i), q_i)$이므로 $q_i(y) \in D(i)$이고, 뿔의 조건 (K2) $D(u) \circ q_i = q_j$는 $\mathbf{Set}_{\mathfrak{U}}$의 합성의 정의에 의해 함수의 등식 $D(u) \circ q_i = q_j$이다. 따라서 셋째 성분들이 $M$에서 $D$로의 함수의 뿔이고, (1)의 $k$가 $\theta_q$이다. 특히 모든 $i$에서 $\pi_i \circ \theta_q = q_i$이다.

(i) $(A, f)$가 $\mathbf{Set}_{\mathfrak{U}}$에서 $D$ 위의 뿔이고 $f_i = (A, D(i), g_i)$라 하자. 위와 같이 $g$는 $A$에서 $D$로의 함수의 뿔이므로 (1)에 의해 $\pi_i \circ k = g_i$인 함수 $k : A \to L_D$가 하나뿐이다. $h = \theta_q^{-1} \circ k$로 두면 $A, M \subseteq \mathfrak{U}$이므로 $(A, M, h)$는 사상이고, $q_i \circ h = \pi_i \circ \theta_q \circ \theta_q^{-1} \circ k = \pi_i \circ k = g_i$이므로 $q_i \circ (A, M, h) = f_i$이다. 사상 $(A, M, h')$도 모든 $i$에서 $q_i \circ h' = g_i$를 만족하면 $\pi_i \circ (\theta_q \circ h') = g_i$이므로 (1)의 유일성에 의해 $\theta_q \circ h' = k$이고, 왼쪽에 $\theta_q^{-1}$을 합성하면 $h' = h$이다.

(ii) $\mathfrak{U}$의 원소 $c$를 하나 잡고 $C = \{c\}$로 둔다. $C \subseteq \mathfrak{U}$이다. $x \in L_D$이면 $i$에서의 값이 $(C, D(i), \{(c, x(i))\})$인 함수는 $C$를 꼭짓점으로 하는 뿔이다. (K2)는 $D(u)(x(i)) = x(j)$와 같기 때문이다. 극한의 조건에 의해 $q_i \circ (C, M, \eta) = (C, D(i), \{(c, x(i))\})$인 사상 $(C, M, \eta)$가 있고, $y = \eta(c)$에서 $q_i(y) = x(i)$이므로 $\theta_q(y) = x$이다. 따라서 $\theta_q$는 전사이다. $y, y' \in M$이고 $\theta_q(y) = \theta_q(y')$이면 두 사상 $(C, M, \{(c, y)\})$와 $(C, M, \{(c, y')\})$는 모든 $q_i$와의 합성이 $(C, D(i), \{(c, q_i(y))\})$로 같으므로 [[cone-and-limit|도식·뿔·극한]]의 (3)의 (i)에 의해 같고, $y = y'$이다. 따라서 $\theta_q$는 단사이다.

**(3)** $L_D \subseteq \mathfrak{U}$이므로 $(L_D, D(i), \pi_i)$는 $\mathbf{Set}_{\mathfrak{U}}$의 사상이고, (1)에 의해 $(L_D, p)$는 뿔이다. 모든 $x \in L_D$에서 $\theta_p(x)$는 $i$에서의 값이 $x(i)$인 함수, 곧 $x$이므로 $\theta_p$는 항등함수이고 전단사이다. (2)의 (i)에 의해 $(L_D, p)$는 극한이다.

**(4)** 전단사 $\varphi : M \to L_D$가 있다고 하자. $\pi_i \circ \varphi$는 $M$에서 $D(i)$로의 함수이고 $D(u) \circ \pi_i \circ \varphi = \pi_j \circ \varphi$이므로 $(M, q)$는 뿔이다. $\theta_q(y)$는 $i$에서의 값이 $\pi_i(\varphi(y)) = \varphi(y)(i)$인 함수, 곧 $\varphi(y)$이므로 $\theta_q = \varphi$이고 (2)의 (i)에 의해 $(M, q)$는 극한이다. 거꾸로 $D$의 극한 $(M, q)$가 있으면 $M \subseteq \mathfrak{U}$이고, (2)의 (ii)에 의해 $\theta_q$가 전단사이다.

**(5)** [[subcategory|부분범주]]의 (8)의 (i)에 의해 $\mathbf{Set}_{\mathfrak{U}}$는 $\mathbf{Set}_{\mathfrak{U}'}$의 충만 부분범주이고, 포함 함자는 대상과 사상을 그대로 보낸다. 그래서 $(I \circ D)(i) = D(i)$이고 $(I \circ D)(u)$의 셋째 성분은 $D(u)$이다. $x \in \mathfrak{U}'^{\operatorname{Ob}\mathscr{I}}$가 $L_{I \circ D}$의 조건을 만족하면 $x(i) \in D(i) \subseteq \mathfrak{U}$이므로 $x$는 $\mathfrak{U}^{\operatorname{Ob}\mathscr{I}}$의 원소이고 $L_D$의 조건을 만족한다. 거꾸로 $\mathfrak{U}^{\operatorname{Ob}\mathscr{I}} \subseteq \mathfrak{U}'^{\operatorname{Ob}\mathscr{I}}$이다. 따라서 $L_{I \circ D} = L_D$이고, 나머지는 $\mathfrak{U}'$과 $I \circ D$에 (3)을 쓴 것이다.

**(6)** [[categories-of-structures|집합·군·위상공간의 범주]]의 (6)에 의해 $\mathbf{Set}_{\emptyset}$의 대상은 $\emptyset$ 하나, 사상은 $(\emptyset, \emptyset, \emptyset)$ 하나이다. 그래서 (K1), (K2)는 늘 성립해 $(\emptyset, q)$는 뿔이고, 꼭짓점은 $\emptyset$뿐이며 그 뿔에 대해 사상 $(\emptyset, \emptyset, \emptyset)$가 거쳐 나뉘는 하나뿐인 사상이다. $\operatorname{Ob}\mathscr{I} = \emptyset$이면 [[number-of-functions|함수의 개수]]의 (1)에 의해 $\emptyset^{\emptyset} = \{\emptyset\}$이고 $L_D$의 조건은 조건이 없으므로 $L_D = \{\emptyset\}$이다. $\theta_q$는 공집합에서 원소 하나인 집합으로 가므로 전사가 아니다.
:::

## 예시와 반례

:::example[줄어드는 집합열의 교집합]
$\mathbb{N}$은 양의 정수의 집합입니다. 정수의 $\le$는 반사적이고 추이적이므로 [[preorder|준순서]]의 (4)에 의해 $\{(m, n) \in \mathbb{N} \times \mathbb{N} : n \le m\}$, 곧 $\ge$를 $\mathbb{N}$으로 제한한 것은 $\mathbb{N}$ 위의 준순서이고, 이것이 정하는 범주를 $\mathscr{C}_{\ge}$라 합시다. 사상 $(m, n)$은 $m \ge n$일 때 $m$에서 $n$으로 갑니다.

$X_1 \subseteq \mathfrak{U}$이고 $\mathfrak{U}$의 부분집합의 열 $X_1 \supseteq X_2 \supseteq X_3 \supseteq \cdots$이 주어졌다고 합시다(모든 $n$에서 $X_{n+1} \subseteq X_n$). 그러면 $m$에 대한 귀납으로 $m \ge n$이면 $X_m \subseteq X_n$이고, $D(n) = X_n$, $D(m, n) = (X_m, X_n, \iota_{m, n})$($\iota_{m, n}$은 포함함수)로 정한 $D$는 함자 $\mathscr{C}_{\ge} \to \mathbf{Set}_{\mathfrak{U}}$입니다. 포함함수의 합성은 포함함수이고 $\iota_{n, n}$은 항등함수이기 때문입니다.

$x \in L_D$이면 $m \ge n$에서 $x(n) = \iota_{m, n}(x(m)) = x(m)$이므로 $x$는 상수함수이고, 그 값 $c$는 모든 $n$에서 $c \in X_n$입니다. 거꾸로 모든 $X_n$에 속하는 $c$마다 값이 $c$인 상수함수는 $L_D$의 원소입니다. 그래서 $X = \{c \in X_1 : \text{모든 } n \text{에서 } c \in X_n\}$에서 $c$를 값이 $c$인 상수함수로 보내는 함수는 $X$에서 $L_D$로의 전단사입니다. $X \subseteq \mathfrak{U}$이므로 (4)에 의해 $X$와 포함함수 $X \to X_n$들이 $\mathbf{Set}_{\mathfrak{U}}$에서 $D$의 극한입니다. 줄어드는 집합열의 극한은 교집합입니다.
:::

:::counterexample[𝔘 가 작아 극한이 없는 도식]
$\mathfrak{U} = \{0, 1\}$이고 $\mathscr{I}$가 $\{1, 2\}$ 위의 이산 범주이며 $D(1) = D(2) = \{0, 1\}$이라 합시다([[cone-and-limit|도식·뿔·극한]]의 (7)의 (i)). 이산 범주에는 항등사상뿐이므로 $L_D$는 $\{1, 2\}$에서 $\{0, 1\}$로의 함수 전체이고, [[number-of-functions|함수의 개수]]의 (3)에 의해 원소가 $2^2 = 4$개입니다. $\mathfrak{U}$의 부분집합은 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 원소가 둘 이하이므로 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 (2)에 의해 $L_D$와 전단사로 짝지어지는 것이 없고, (4)에 의해 $D$는 $\mathbf{Set}_{\mathfrak{U}}$에서 극한을 갖지 않습니다. 이것은 [[products-in-categories-of-structures|집합·군·위상공간·가군의 범주에서의 곱]]의 (6)과 같은 결론입니다. (5)에 의해 $\mathfrak{U}' = \{0, 1\} \cup L_D$로 넓히면 극한이 생깁니다.
:::

## 확인 질문

:::check[모양이 빈 범주이면 L_D 와 그 극한은 무엇인가?]
$\operatorname{Ob}\mathscr{I} = \emptyset$이면 $L_D = \{\emptyset\}$으로 원소가 하나입니다. $\mathfrak{U} \ne \emptyset$이면 (2)의 (ii)와 (4)에 의해 극한의 꼭짓점은 정확히 원소가 하나인 $\mathfrak{U}$의 부분집합이고, 이것은 [[cone-and-limit|도식·뿔·극한]]의 (7)의 (ii)(빈 모양의 극한은 끝 대상)와 [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (5)의 (ii)(원소 하나인 부분집합이 끝 대상)가 말하는 것과 같습니다. $\mathfrak{U} = \emptyset$이면 (6)에 의해 $\emptyset$이 꼭짓점입니다.
:::

:::check[평행한 두 함수의 모양이면 L_D 는 동등자의 집합과 어떻게 이어지는가?]
[[equalizer|동등자]]의 (3)의 도식 $D^{\mathsf{E}}_{s, t} : \mathsf{E} \to \mathbf{Set}_{\mathfrak{U}}$($s, t : X \to Y$)에 대하여 $x \in L_D$인 것은 정확히 $x(0) \in X$이고 $x(1) = s(x(0)) = t(x(0))$일 때입니다(항등사상에서는 조건이 저절로 성립합니다). 그래서 $x$를 $x(0)$으로 보내는 함수는 $L_D$에서 동등자의 (5)의 집합 $E = \{x \in X : s(x) = t(x)\}$로의 전단사이고, 그 역은 $e \in E$를 $0$에서 $e$, $1$에서 $s(e)$인 함수로 보냅니다. $E \subseteq \mathfrak{U}$이므로 이 역을 $\varphi$로 하여 (4)를 쓰면 극한 $(E, q)$를 얻고, $q_0$은 포함함수 $\iota$를, $q_1$은 $s \circ \iota$를 셋째 성분으로 갖습니다. 동등자의 (3)의 (ii)에 의해 이것은 동등자의 (5)의 (ii)의 동등자 $(E, (E, X, \iota))$에 해당합니다.
:::
