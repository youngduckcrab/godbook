---
title: 동등자
title_en: Equalizer
aliases: [동등자, 평행 쌍, 평행한 두 사상, equalizer, parallel pair]
kind: definition
field: category-theory
msc: ["18A30"]
level: undergrad
summary: "같은 두 대상 사이의 두 사상 s, t 의 동등자는 대상 E 와 사상 e : E → X 로서 s ∘ e = t ∘ e 이고, s ∘ f = t ∘ f 인 사상 f 가 모두 e 를 거쳐 정확히 하나의 사상으로 나뉘는 것이다. 동등자는 평행 쌍 모양의 극한이고, 그 사상은 모노사상이다. 집합의 범주에서는 두 함수의 값이 같은 점 전체의 집합과 포함함수가 동등자이고, s = t 인 것은 정확히 동등자의 사상이 동형사상일 때이다."
requires: [function, inverse-function, topological-space, topology-examples, continuous-map, subspace-topology, subspace-and-continuity, group, subgroup, group-homomorphism, homomorphism-kernel-and-image, category, isomorphism-in-a-category, monomorphism-and-epimorphism, functor, categories-of-structures, cone-and-limit, isomorphisms-of-structures]
sources:
  - ref: leinster-basic-category-theory
    loc: "5.1절 Limits: definition and examples, 소제목 Equalizers, Definition 5.1.11, p.112, 그 뒤 문단, Example 5.1.12, Example 5.1.13, p.113, Example 5.1.14, Example 5.1.15, p.114. 소제목 The definition of limit, 식 (5.12), (5.14), p.117, Examples 5.1.21(b), pp.119–120. 5.2절 Colimits: definition and examples, Exercise 5.2.21, p.134, Exercise 5.2.25(a), p.135. 3.1절 Constructions with sets, 소제목 Equalizers, p.70. Introduction, Example 0.8, p.6. 5장 Limits 머리말, p.107"
    checked: original
    note: "정의는 출처 Definition 5.1.11(equalizer)의 것이다. 출처는 s ∘ f = t ∘ f 인 사상 f 를 fork 라 부르며, 이 항목은 그 이름을 두지 않았다. 출처는 동등자를 대상 E 와 사상 i 로 말하고 나뉘는 사상을 f̄ 로 쓴다. 출처 Definition 5.1.11 뒤 문단은 'Remarks 5.1.2 on products apply to equalizers too' 라 적으며, 이 항목의 (2)(동형사상 하나로 하나뿐이다)가 그 가운데 유일성이다. 출처 식 (5.14) 는 평행 쌍 모양의 범주 E 를 그림으로만 주고, 이 항목은 그 대상과 사상을 정수로 적어 범주 𝖤 로 정의했다. 출처 Examples 5.1.21(b) 는 모양 E 의 도식이 평행한 두 사상이고 그 위의 뿔이 fork 와 같으며 극한이 동등자라고 적는다. 이 항목의 (3)이 그것을 증명한다. 출처 Example 5.1.12 는 Set 에서 {x ∈ X : s(x) = t(x)} 와 포함함수가 동등자라 하고 'one can check that it is universal' 이라고만 적으며, 이 항목의 (5)가 그것을 𝔘 안의 범주에서 증명한다. 출처 3.1절의 소제목 Equalizers(p.70)도 같은 집합을 equalizer 라 부른다. 출처 Exercise 5.2.21 은 s = t 인 것이 동등자가 있고 동형사상인 것과 같음을 보이라 하며, 이 항목의 (4)가 그 동등자 쪽이다. 출처 Exercise 5.2.25(a) 는 split monic ⇒ regular monic ⇒ monic 을 보이라 하고(regular monic 은 어떤 두 사상의 동등자인 사상이다), 이 항목의 (1)이 그 가운데 동등자의 사상은 모노사상이라는 부분이다. 예시 '위상공간의 범주의 동등자'는 출처 Example 5.1.13 과 같은 내용이고 출처는 나뉘는 함수 f̄ 가 연속이라는 것이 부분공간 위상의 정의에서 나온다고 하고, 그 위상을 포함함수를 연속으로 하는 가장 작은 위상이라 적는다. 예시 '군의 핵'은 출처 Example 5.1.14 의 핵 ker θ, 포함함수 ι, 자명한 준동형 ε 와 같은 대상이고, 출처는 나뉘는 함수가 준동형이라는 것을 'left to the reader' 로 남긴다. 출처 Introduction 의 Example 0.8(p.6)도 같은 도식 ker(θ) → G ⇉ H(ι, θ, ε)를 들고, 5장 머리말(p.107)은 군의 핵을 군의 범주의 극한의 예로 든다. 출처 Example 5.1.15 는 벡터공간의 범주에서 s, t 의 동등자가 ker(t − s) 라 적는다. 출처 Example 5.1.12 의 둘째 문단은 동등자가 방정식 하나의 해 집합을 나타낸다고 하고(직관의 첫 문장이 이것이다), 곱과 동등자로 연립방정식의 해 집합을 나타낸다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합은 [[category|범주]]의 것이고, 동형사상과 역사상 $u^{-1}$은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이며, 모노사상은 [[monomorphism-and-epimorphism|모노사상과 에피사상]]의 것이다. 도식, 뿔, 극한, 사영은 [[cone-and-limit|도식·뿔·극한]]의 것이고, $\mathbf{Set}_{\mathfrak{U}}$와 세쌍 $(S, T, f)$는 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이다. 아래에서 $\mathscr{A}$는 범주이고, $X, Y \in \operatorname{Ob}\mathscr{A}$이며 $s, t \in \mathscr{A}(X, Y)$이다. 같은 사상 집합에 속하는 두 사상 $s$, $t$를 **평행한 두 사상**이라 한다.

**동등자.** 대상 $E$와 사상 $e \in \mathscr{A}(E, X)$의 순서쌍 $(E, e)$가 $s$와 $t$의 **동등자**(equalizer)인 것은 정확히 다음 두 조건이 성립할 때이다.

- $s \circ e = t \circ e$이다.
- 모든 대상 $A$와 $s \circ f = t \circ f$인 모든 $f \in \mathscr{A}(A, X)$에 대하여 $e \circ h = f$인 $h \in \mathscr{A}(A, E)$가 정확히 하나 있다.

이 $h$를 $f$가 $(E, e)$를 **거쳐 나뉘는 사상**이라 한다.

**평행 쌍 모양.** 범주 $\mathsf{E}$를 다음과 같이 정한다. $\operatorname{Ob}\mathsf{E} = \{0, 1\}$, $\operatorname{Mor}\mathsf{E} = \{2, 3, 4, 5\}$이고, $\operatorname{dom}$과 $\operatorname{cod}$는
$$
\begin{gathered}
\operatorname{dom} 2 = \operatorname{dom} 4 = \operatorname{dom} 5 = 0, \\
\operatorname{dom} 3 = 1, \quad \operatorname{cod} 2 = 0, \\
\operatorname{cod} 3 = \operatorname{cod} 4 = \operatorname{cod} 5 = 1
\end{gathered}
$$
이며, $1_0 = 2$, $1_1 = 3$이다. 합성할 수 있는 쌍은 $(2, 2)$, $(3, 3)$, $(3, 4)$, $(3, 5)$, $(4, 2)$, $(5, 2)$의 여섯이고 합성은 차례로 $2, 3, 4, 5, 4, 5$이다. $\sigma = 4$, $\tau = 5$로 쓴다. 곧 $\mathsf{E}$는 대상 $0$에서 $1$로 가는 항등사상이 아닌 사상이 $\sigma$, $\tau$ 둘뿐인 범주이다.

다음이 성립한다.

1. (모노사상) $(E, e)$가 $s$와 $t$의 동등자이면 $e$는 모노사상이다.
2. (유일성과 옮기기) $(E, e)$와 $(E', e')$이 둘 다 $s$와 $t$의 동등자이면 $e \circ u = e'$인 $u \in \mathscr{A}(E', E)$는 하나뿐이고 동형사상이다. $(E, e)$가 $s$와 $t$의 동등자이고 $u \in \mathscr{A}(E', E)$가 동형사상이면 $(E', e \circ u)$도 $s$와 $t$의 동등자이다.
3. (평행 쌍 모양의 극한) $\mathsf{E}$는 범주이다. $D^{\mathsf{E}}_{s, t}(0) = X$, $D^{\mathsf{E}}_{s, t}(1) = Y$, $D^{\mathsf{E}}_{s, t}(2) = 1_X$, $D^{\mathsf{E}}_{s, t}(3) = 1_Y$, $D^{\mathsf{E}}_{s, t}(\sigma) = s$, $D^{\mathsf{E}}_{s, t}(\tau) = t$로 정한 $D^{\mathsf{E}}_{s, t}$는 함자 $\mathsf{E} \to \mathscr{A}$이고, 모든 함자 $D : \mathsf{E} \to \mathscr{A}$는 $D = D^{\mathsf{E}}_{D(\sigma), D(\tau)}$이다.
   - (i) $(A, f)$가 $D^{\mathsf{E}}_{s, t}$ 위의 뿔인 것은 정확히 $s \circ f_0 = t \circ f_0$이고 $f_1 = s \circ f_0$일 때이다.
   - (ii) $(E, p)$가 $D^{\mathsf{E}}_{s, t}$의 극한인 것은 정확히 $(E, p_0)$이 $s$와 $t$의 동등자이고 $p_1 = s \circ p_0$일 때이다. 따라서 $s$와 $t$의 동등자가 있는 것은 정확히 $D^{\mathsf{E}}_{s, t}$의 극한이 있을 때이다.
4. (같은 두 사상) $s = t$이면 $(X, 1_X)$는 $s$와 $t$의 동등자이다. 거꾸로 $(E, e)$가 $s$와 $t$의 동등자이고 $e$가 동형사상이면 $s = t$이다.
5. (집합) $\mathfrak{U}$가 집합이고 $X, Y \subseteq \mathfrak{U}$이며 $s, t : X \to Y$가 함수라 하자.
   $$
   E = \{x \in X : s(x) = t(x)\}
   $$
   로 두고, $\iota : E \to X$를 포함함수, 곧 모든 $x \in E$에서 $\iota(x) = x$인 함수라 하자.
   - (i) $s \circ \iota = t \circ \iota$이다. $A$가 집합이고 $g : A \to X$가 $s \circ g = t \circ g$인 함수이면, $\iota \circ k = g$인 함수 $k : A \to E$가 정확히 하나 있고, 그것은 집합으로서 $g$와 같다.
   - (ii) $E \subseteq \mathfrak{U}$이고, $(E, (E, X, \iota))$는 $\mathbf{Set}_{\mathfrak{U}}$에서 $(X, Y, s)$와 $(X, Y, t)$의 동등자이다. 따라서 $\mathbf{Set}_{\mathfrak{U}}$의 평행한 두 사상에는 늘 동등자가 있다.
:::

:::english
Hom-sets, isomorphisms and monomorphisms are those of the items on categories, isomorphisms and monomorphisms; diagrams, cones and limits are those of the item on cones and limits; $\mathbf{Set}_{\mathfrak{U}}$ and triples are those of the item on categories of structures. Let $s, t \in \mathscr{A}(X, Y)$; two morphisms in the same hom-set are called **parallel**.

**Equalizers.** A pair $(E, e)$ with $e \in \mathscr{A}(E, X)$ is an **equalizer** of $s$ and $t$ if $s \circ e = t \circ e$ and, for every object $A$ and every $f \in \mathscr{A}(A, X)$ with $s \circ f = t \circ f$, there is exactly one $h \in \mathscr{A}(A, E)$ with $e \circ h = f$.

**The parallel-pair shape.** $\mathsf{E}$ has objects $0, 1$ and morphisms $2, 3, 4, 5$ with $1_0 = 2$, $1_1 = 3$, $\sigma = 4$ and $\tau = 5$ both from $0$ to $1$; the only composites are those with identities.

1. (Monic) If $(E, e)$ is an equalizer, $e$ is a monomorphism.
2. (Uniqueness and transport) If $(E, e)$ and $(E', e')$ are equalizers, there is exactly one $u$ with $e \circ u = e'$, and it is an isomorphism. If $(E, e)$ is an equalizer and $u \in \mathscr{A}(E', E)$ is an isomorphism, $(E', e \circ u)$ is an equalizer.
3. (Limits of parallel-pair shape) $\mathsf{E}$ is a category; $D^{\mathsf{E}}_{s, t}$ with $D^{\mathsf{E}}_{s, t}(\sigma) = s$, $D^{\mathsf{E}}_{s, t}(\tau) = t$ and identities sent to identities is a functor, and every functor $D : \mathsf{E} \to \mathscr{A}$ equals $D^{\mathsf{E}}_{D(\sigma), D(\tau)}$. (i) $(A, f)$ is a cone on $D^{\mathsf{E}}_{s, t}$ exactly when $s \circ f_0 = t \circ f_0$ and $f_1 = s \circ f_0$. (ii) $(E, p)$ is a limit of $D^{\mathsf{E}}_{s, t}$ exactly when $(E, p_0)$ is an equalizer of $s$ and $t$ and $p_1 = s \circ p_0$.
4. (Equal morphisms) If $s = t$, then $(X, 1_X)$ is an equalizer. Conversely, if an equalizer $(E, e)$ has $e$ an isomorphism, then $s = t$.
5. (Sets) For $X, Y \subseteq \mathfrak{U}$ and functions $s, t : X \to Y$, let $E = \{x \in X : s(x) = t(x)\}$ with inclusion $\iota$. (i) $s \circ \iota = t \circ \iota$, and for every set $A$ and function $g : A \to X$ with $s \circ g = t \circ g$ there is exactly one $k : A \to E$ with $\iota \circ k = g$, namely $g$ itself as a set. (ii) $E \subseteq \mathfrak{U}$ and $(E, (E, X, \iota))$ is an equalizer of $(X, Y, s)$ and $(X, Y, t)$ in $\mathbf{Set}_{\mathfrak{U}}$; so $\mathbf{Set}_{\mathfrak{U}}$ always has equalizers.
:::

## 직관

방정식 $s(x) = t(x)$의 해 집합을 범주의 말로 적은 것이 동등자입니다. 집합에서는 두 함수의 값이 같은 점을 모은 $E$와 그 포함함수가 동등자입니다((5)). 범주에는 원소가 없으므로 "해"를 사상으로 말합니다. $A$에서 $X$로의 사상 $f$가 $s \circ f = t \circ f$를 만족하면 $f$를 "$A$로 매개된 해의 묶음"으로 보고, 그런 해의 묶음이 모두 $E$를 거쳐 정확히 한 가지로 나뉘는 것이 동등자의 조건입니다.

동등자의 사상 $e$가 모노사상이라는 것((1))은 집합에서 포함함수가 단사인 것에 해당합니다. 해의 묶음이 $e$를 거쳐 나뉘는 방법이 하나뿐이라는 조건이 바로 "$e$를 왼쪽에 합성해 같으면 같다"를 줍니다.

동등자는 극한의 한 경우입니다. 평행한 두 사상은 모양 $\mathsf{E}$의 도식이고, 그 위의 뿔은 $X$로 가는 사상 $f_0$과 $Y$로 가는 사상 $f_1$인데 $f_1$은 $s \circ f_0$으로 정해지므로 결국 $s \circ f_0 = t \circ f_0$인 $f_0$ 하나와 같습니다((3)). 그래서 [[cone-and-limit|도식·뿔·극한]]의 유일성이 동등자에도 그대로 옮겨집니다.

:::remark[(1)–(4)의 증명]
(1) $x, x' \in \mathscr{A}(A, E)$이고 $e \circ x = e \circ x'$이라 하자. $f = e \circ x$로 두면 $s \circ f = (s \circ e) \circ x = (t \circ e) \circ x = t \circ f$이고, $x$와 $x'$은 둘 다 $e \circ h = f$를 만족하므로 하나뿐이라는 것에서 $x = x'$이다.

(3) $\mathsf{E}$가 범주라는 것: (C1), (C2)는 위의 표에서 바로 확인된다. 합성할 수 있는 쌍은 모두 한쪽이 항등사상이므로 (C4)가 합성의 정의와 같고, 합성할 수 있는 세 사상 $(h, g, f)$는 $g$가 항등사상이거나 $f$와 $h$가 항등사상이므로 (C3)의 양쪽이 모두 세 사상 가운데 항등사상이 아닌 것(없으면 그 항등사상)과 같다. $D^{\mathsf{E}}_{s, t}$가 함자라는 것: (F1)은 $s, t \in \mathscr{A}(X, Y)$에서, (F3)은 정의에서, (F2)는 합성할 수 있는 쌍의 한쪽이 항등사상이고 그것이 항등사상으로 가므로 항등법칙에서 나온다. 함자 $D$는 (F3)에 의해 $2$, $3$을 $1_{D(0)}$, $1_{D(1)}$로 보내고 (F1)에 의해 $D(\sigma), D(\tau) \in \mathscr{A}(D(0), D(1))$이므로, [[functor|함자]]의 (2)에 의해 $D = D^{\mathsf{E}}_{D(\sigma), D(\tau)}$이다.

(i) (K2)를 $\mathsf{E}$의 여섯 사상 가운데 항등사상이 아닌 두 사상에 쓰면 $s \circ f_0 = f_1$, $t \circ f_0 = f_1$이고, 항등사상에서는 늘 성립한다. 이 둘은 "$s \circ f_0 = t \circ f_0$이고 $f_1 = s \circ f_0$"과 같다.

(ii) $(E, p)$가 뿔이라 하자. (i)에 의해 꼭짓점이 $A$인 뿔 $(A, f)$와 $s \circ f_0 = t \circ f_0$인 $f_0 \in \mathscr{A}(A, X)$는 서로를 정하고, $p_0 \circ h = f_0$이면 $p_1 \circ h = s \circ p_0 \circ h = s \circ f_0 = f_1$이다. 따라서 "모든 $i$에서 $p_i \circ h = f_i$"는 "$p_0 \circ h = f_0$"과 같은 조건이고, 극한의 조건은 동등자의 조건과 같다.

(2) (3)의 (ii)에 의해 $(E, e)$와 $(E', e')$은 $p_1 = s \circ e$, $p_1' = s \circ e'$로 둔 $D^{\mathsf{E}}_{s, t}$의 극한을 준다. [[cone-and-limit|도식·뿔·극한]]의 (4)와 (5)를 쓰고 (3)의 (ii)로 돌아온다. $p_0 \circ u = p'_0$이면 $p_1 \circ u = s \circ e \circ u = s \circ e' = p'_1$이므로 (4)의 조건은 $e \circ u = e'$과 같다.

(4) $s = t$이면 $s \circ 1_X = t \circ 1_X$이고, $s \circ f = t \circ f$인 $f$에 대하여 $1_X \circ h = f$인 $h$는 $f$뿐이다. 거꾸로 $e$가 동형사상이면 $s = s \circ e \circ e^{-1} = t \circ e \circ e^{-1} = t$이다.
:::

:::remark[(5)의 증명]
(i) $x \in E$이면 $s(\iota(x)) = s(x) = t(x) = t(\iota(x))$이다. $s \circ g = t \circ g$이면 모든 $a \in A$에서 $s(g(a)) = t(g(a))$이므로 $g(a) \in E$이고, [[function|함수]]의 "공역은 선언하기 나름이다"에 의해 집합 $g$는 $A$에서 $E$로의 함수 $k$이기도 하며 $\iota \circ k = g$이다. $k' : A \to E$도 $\iota \circ k' = g$이면 모든 $a$에서 $k'(a) = \iota(k'(a)) = g(a) = k(a)$이므로 $k' = k$이다.

(ii) $E \subseteq X \subseteq \mathfrak{U}$이므로 $E$는 $\mathbf{Set}_{\mathfrak{U}}$의 대상이고 $(E, X, \iota)$는 사상이다. 합성은 $(X, Y, s) \circ (E, X, \iota) = (E, Y, s \circ \iota)$이므로 (i)에서 $s \circ (E, X, \iota) = t \circ (E, X, \iota)$이다. $\mathbf{Set}_{\mathfrak{U}}$의 사상 $(A, X, g)$가 $(X, Y, s) \circ (A, X, g) = (X, Y, t) \circ (A, X, g)$를 만족하면 $s \circ g = t \circ g$이다. $\mathbf{Set}_{\mathfrak{U}}$의 사상 $(A, E, k')$에 대하여 $(E, X, \iota) \circ (A, E, k') = (A, X, \iota \circ k')$이므로, 이것이 $(A, X, g)$와 같은 것은 정확히 $\iota \circ k' = g$일 때이다. (i)에 의해 그런 $k'$은 하나뿐이다.
:::

## 예시와 반례

:::example[위상공간의 범주의 동등자]
$(X, \mathcal{T}_X)$, $(Y, \mathcal{T}_Y)$가 $\mathbf{Top}_{\mathfrak{U}}$의 대상이고 $s, t : X \to Y$가 연속함수라 합시다. (5)의 집합 $E$에 [[subspace-topology|부분공간 위상]] $\mathcal{T}_X|_E$를 주면 $((E, \mathcal{T}_X|_E), \iota)$가 $\mathbf{Top}_{\mathfrak{U}}$에서 $s$와 $t$의 동등자입니다(사상을 세쌍으로 적는 것은 줄였습니다). [[subspace-and-continuity|부분공간 위상과 연속]]의 (1)의 (i)에 의해 $\iota$는 연속입니다. 연속함수 $g : A \to X$가 $s \circ g = t \circ g$를 만족하면 (5)의 (i)에 의해 $g$를 공역 $E$로 본 함수 $k$가 $\iota \circ k = g$인 하나뿐인 함수이고, 같은 항목의 (3)의 (i)에 의해 $k$는 연속입니다. 같은 집합 $E$에 다른 위상 $\mathcal{S}$를 주면 어긋날 수 있습니다. $\mathcal{S}$가 $\mathcal{T}_X|_E$를 품지 않으면 같은 항목의 (1)의 (ii)에 의해 $\iota$가 연속이 아니고, 품더라도 $k$가 연속이 아닐 수 있습니다. 예컨대 $X$가 원소 둘 이상인 집합이고 $X$에 [[topology-examples|위상의 예]]의 밀착위상을 주며 $Y = X$, $s = t = i_X$라 하면 $E = X$이고 $\mathcal{T}_X|_E$는 밀착위상입니다. $E$에 이산위상을 주면 $\iota$는 연속이지만, 연속함수 $g = i_X$가 거쳐 나뉘는 함수 $k = i_X$는 밀착위상에서 이산위상으로 가므로 연속이 아닙니다. 원소 하나의 집합 $\{x\}$는 이산위상에서 열려 있지만 그 역상 $\{x\}$는 밀착위상에서 열려 있지 않기 때문입니다.
:::

:::example[군의 핵]
$\mathbf{Grp}_{\mathfrak{U}}$에서 $\varphi : G \to H$가 군 준동형이고 $\varepsilon : G \to H$가 자명한 준동형([[group-homomorphism|군 준동형]]의 (4))이라 합시다. (5)의 집합은 $\{x \in G : \varphi(x) = e_H\} = \operatorname{Ker}\varphi$이고([[homomorphism-kernel-and-image|준동형의 핵과 상]]), 그 항목의 (1)에 의해 이것은 $G$의 부분군입니다. 포함함수 $\iota$는 준동형이고 $\varphi \circ \iota = \varepsilon \circ \iota$입니다. 준동형 $g : A \to G$가 $\varphi \circ g = \varepsilon \circ g$를 만족하면 (5)의 (i)의 $k$는 $g$와 같은 함수이므로 $k(ab) = g(ab) = g(a)g(b) = k(a)k(b)$이고, $k$도 준동형입니다. 따라서 핵과 그 포함함수는 $\varphi$와 $\varepsilon$의 동등자입니다. 군 준동형의 핵은 동등자의 한 경우입니다.
:::

:::counterexample[동등자가 없는 범주]
범주 $\mathsf{E}$ 안에서 $\sigma$와 $\tau$의 동등자를 찾아 봅시다. $(A, e)$가 동등자라면 $e \in \mathsf{E}(A, 0)$이므로 $A = 0$이고 $e = 1_0 = 2$입니다. 그런데 $\sigma \circ 2 = \sigma$와 $\tau \circ 2 = \tau$는 서로 다르므로 첫 조건이 어긋납니다. 실은 $\mathsf{E}$의 어떤 사상 $f$도 $\sigma \circ f = \tau \circ f$를 만족하지 않습니다($0$으로 가는 사상은 $2$뿐입니다). 그래서 $\sigma$와 $\tau$에는 동등자가 없고, 모양 $\mathsf{E}$의 항등 함자는 극한을 갖지 않습니다.
:::

## 확인 질문

:::check[𝔘 = ∅ 이면 Set_𝔘 의 동등자는 무엇인가?]
[[categories-of-structures|집합·군·위상공간의 범주]]의 (6)에 의해 $\mathbf{Set}_{\emptyset}$의 대상은 $\emptyset$ 하나, 사상은 $(\emptyset, \emptyset, \emptyset)$ 하나입니다. 평행한 두 사상은 이 사상과 그 자신뿐이고, (5)의 집합은 $E = \emptyset$이며, 동등자는 $(\emptyset, (\emptyset, \emptyset, \emptyset))$입니다. 이것은 $s = t$인 경우이므로 (4)의 $(X, 1_X)$와도 같습니다.
:::

:::check[동등자의 사상이 모노사상이면 동형사상인가?]
아닙니다. (1)에 의해 동등자의 사상은 늘 모노사상이지만, 동형사상인 것은 정확히 $s = t$일 때입니다. 한 방향은 (4)이고, 거꾸로 $s = t$이면 (4)의 동등자 $(X, 1_X)$와 (2)에 의해 $1_X \circ u = e$인 동형사상 $u$가 있어 $e = u$가 동형사상입니다. 예컨대 $\{0, 1\} \subseteq \mathfrak{U}$인 $\mathbf{Set}_{\mathfrak{U}}$에서 $X = Y = \{0, 1\}$이고 $s$가 항등함수, $t$가 늘 $0$인 함수이면 (5)의 $E = \{0\}$입니다. 포함함수 $\iota : \{0\} \to \{0, 1\}$은 전사가 아니므로 [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (2)에 의해 $(E, X, \iota)$는 동형사상이 아닙니다.
:::
