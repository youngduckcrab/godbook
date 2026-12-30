---
title: 불변원과 1차 코호몰로지의 완전열
title_en: The Exact Sequence of Invariants and First Cohomology
aliases: [불변원과 1차 코호몰로지의 완전열, 낮은 차수의 완전열, 0차 연결 준동형, exact sequence in low degrees, connecting homomorphism in degree zero]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: G-가군의 짧은 완전열에서 불변원의 군을 취하면 오른쪽 끝이 끊어질 수 있는데, 연결 준동형이 그것을 1차 코호몰로지 군으로 이어 여섯 군의 완전열을 준다. 군이 무한해도 성립한다.
requires: [group, g-module, invariants-and-norm-map, cohomology-groups-of-a-group, crossed-homomorphism, induced-maps-in-group-cohomology, exact-sequence-of-modules, first-isomorphism-theorem]
sources:
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/LongExactSequence.lean:74–86 (mapShortComplex₁_exact, mapShortComplex₂_exact, mapShortComplex₃_exact), 130–154 (mem_cocycles₁_of_comp_eq_d₀₁, δ₀_apply), 190–195 (δ_naturality)"
    checked: original
    note: "출처는 짧은 완전열 0 → X₁ → X₂ → X₃ → 0 에서 y 가 불변원 z 의 원상이고 f ∘ x = d(y) 이면 x 가 1-코사이클이고 연결 사상이 z 를 x 의 류로 보낸다는 것을 적는다. (1)과 같은 식이다. 앞의 세 보조정리는 긴 완전열의 완전성이고 (2)는 그 처음 부분이다. δ_naturality 는 (4)에서 군을 바꾸지 않는 경우이다. 출처는 이것을 코사슬 복합체의 긴 완전열에서 얻고, 이 항목은 0차와 1차만을 원소로 직접 다룬다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.1절 첫머리, 짧은 완전열과 그 뒤의 문단 p.11"
    checked: original
    note: "출처는 0 → A → B → C → 0 에서 불변원의 군과 H¹ 을 거쳐 H²(G, A) 로 이어지는 완전열을 적고, H¹(G, A) = 0 이면 불변원의 열이 완전하다고 말한다. 이 항목의 (2)와 (3)은 H¹(G, C) 까지이다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 [[group|군]]이고 $A$, $B$, $C$가 [[g-module|G-가군]]이며 $u : A \to B$와 $v : B \to C$가 $G$-준동형이라 하자. $u$가 단사이고 $v$가 전사이며 $u(A) = \operatorname{Ker} v$라 하자. $G$는 무한군이어도 된다. 불변원의 군은 [[invariants-and-norm-map|불변원과 노름 사상]]의 것이고, $Z^1(G, A)$, $H^1(G, A)$, $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것, $d^0b$는 [[crossed-homomorphism|교차 준동형]]의 것, $u_*$, $v_*$와 맞는 쌍은 [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 것이다. 완전하다는 말은 아벨군을 $\mathbb{Z}$-가군으로 본 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다.

다음이 성립한다.

1. (연결 준동형) $c \in C^G$이고 $b \in B$가 $v(b) = c$를 만족하면, $u \circ f = d^0b$인 함수 $f : G \to A$가 정확히 하나 있고 $f \in Z^1(G, A)$이다. $[f] \in H^1(G, A)$는 $c$로 정해지고 $b$에 상관없다. $c$를 이 $[f]$로 보내는 함수
   $$
   \delta^0 : C^G \to H^1(G, A)
   $$
   는 군 준동형이다.
2. (완전열) 다음은 완전열이다. 처음 두 화살표 $A^G \to B^G \to C^G$는 $u$와 $v$를 제한한 것이다.
   $$
   \begin{aligned}
   0 \to A^G &\to B^G \to C^G \\
   &\xrightarrow{\delta^0} H^1(G, A) \\
   &\xrightarrow{u_*} H^1(G, B) \\
   &\xrightarrow{v_*} H^1(G, C)
   \end{aligned}
   $$
3. (불변원의 원상) $c \in C^G$에 대하여 $v(b) = c$인 $b \in B^G$가 있는 것은 정확히 $\delta^0(c) = 0$일 때이다. $C^G/v(B^G) \cong \operatorname{Ker} u_*$이다. 특히 $H^1(G, A) = \{0\}$이면 $B^G \to C^G$는 전사이다.
4. (자연성) $G'$이 군이고 $A'$, $B'$, $C'$, $u' : A' \to B'$, $v' : B' \to C'$이 $G'$에 대하여 위와 같은 조건을 만족한다고 하자. $\varphi : G' \to G$가 군 준동형이고 $\alpha : A \to A'$, $\beta : B \to B'$, $\gamma : C \to C'$에 대하여 $(\varphi, \alpha)$, $(\varphi, \beta)$, $(\varphi, \gamma)$가 맞는 쌍이며 $\beta \circ u = u' \circ \alpha$, $\gamma \circ v = v' \circ \beta$이면, 모든 $c \in C^G$에서 $\gamma(c) \in C'^{G'}$이고
   $$
   \delta'^0(\gamma(c)) = H^1(\varphi, \alpha)(\delta^0(c))
   $$
   이다. 여기서 $\delta'^0$은 $u'$과 $v'$에 대한 (1)의 함수이다.
:::

:::english
Let $G$ be a group, let $A$, $B$, $C$ be $G$-modules and let $u : A \to B$ and $v : B \to C$ be $G$-homomorphisms. Suppose $u$ is injective, $v$ is surjective and $u(A) = \operatorname{Ker} v$. The group $G$ may be infinite. Groups of invariants are those of the entry on invariants and the norm map; $Z^1(G, A)$, $H^1(G, A)$, $[f]$ are those of the entry on cohomology groups, $d^0b$ is that of the entry on crossed homomorphisms, and $u_*$, $v_*$ and compatible pairs are those of the entry on induced maps. Exactness is that of the entry on exact sequences of modules, abelian groups being viewed as $\mathbb{Z}$-modules.

The following hold.

1. (The connecting homomorphism) If $c \in C^G$ and $b \in B$ satisfies $v(b) = c$, then there is exactly one function $f : G \to A$ with $u \circ f = d^0b$, and $f \in Z^1(G, A)$. The class $[f] \in H^1(G, A)$ is determined by $c$ and does not depend on $b$. The function
   $$
   \delta^0 : C^G \to H^1(G, A)
   $$
   sending $c$ to this $[f]$ is a group homomorphism.
2. (The exact sequence) The following is an exact sequence. The first two arrows $A^G \to B^G \to C^G$ are restrictions of $u$ and $v$.
   $$
   \begin{aligned}
   0 \to A^G &\to B^G \to C^G \\
   &\xrightarrow{\delta^0} H^1(G, A) \\
   &\xrightarrow{u_*} H^1(G, B) \\
   &\xrightarrow{v_*} H^1(G, C)
   \end{aligned}
   $$
3. (Lifting invariants) For $c \in C^G$ there is $b \in B^G$ with $v(b) = c$ exactly when $\delta^0(c) = 0$. We have $C^G/v(B^G) \cong \operatorname{Ker} u_*$. In particular, if $H^1(G, A) = \{0\}$, then $B^G \to C^G$ is surjective.
4. (Naturality) Let $G'$ be a group and let $A'$, $B'$, $C'$, $u' : A' \to B'$, $v' : B' \to C'$ satisfy the same conditions for $G'$. If $\varphi : G' \to G$ is a group homomorphism, $(\varphi, \alpha)$, $(\varphi, \beta)$, $(\varphi, \gamma)$ are compatible pairs for $\alpha : A \to A'$, $\beta : B \to B'$, $\gamma : C \to C'$, and $\beta \circ u = u' \circ \alpha$, $\gamma \circ v = v' \circ \beta$, then for all $c \in C^G$ we have $\gamma(c) \in C'^{G'}$ and
   $$
   \delta'^0(\gamma(c)) = H^1(\varphi, \alpha)(\delta^0(c)).
   $$
   Here $\delta'^0$ is the function of (1) for $u'$ and $v'$.
:::

## 직관

$c$가 $C$의 불변원일 때 $c$로 가는 $B$의 불변원이 있을까요? $v(b) = c$인 $b$는 있지만, $b$가 불변원이라는 보장은 없습니다. $gb$와 $b$는 둘 다 $c$로 가므로 $gb - b$는 $A$에서 온 원소입니다. $g$마다 이 어긋남을 적은 것이 교차 준동형 $f : G \to A$입니다.

$b$를 다른 것으로 바꾸면 $b + u(a)$ 꼴이고, 어긋남은 $ga - a$만큼 바뀝니다. 따라서 어긋남의 코호몰로지류는 $c$만으로 정해집니다. 이 류가 $0$이면 $a$를 알맞게 골라 어긋남을 없앨 수 있고, $0$이 아니면 어떻게 골라도 없앨 수 없습니다. 이것이 $\delta^0$입니다.

원상을 고르는 일은 $c$ 하나마다 $b$ 하나를 잡는 것으로 끝납니다. $G$의 원소마다 무엇을 고를 필요가 없으므로 $G$가 무한해도 됩니다.

## 증명

:::idea
원소를 하나 잡고 정의를 따라간다. 원상을 잡는 자리마다 $B$의 원소 하나만 잡고, 코사슬의 값은 $u$가 단사라는 것으로 하나씩 정해진다.
:::

:::hint
$H^1(G, B)$에서의 완전성은 $v \circ f = d^0c$일 때 $c$의 원상 $b$를 하나 잡고 $f - d^0b$를 본다.
:::

:::proof
**(1)** $g \in G$이면 $v(gb - b) = gc - c = 0$이므로 $gb - b \in \operatorname{Ker} v = u(A)$이다. $u$가 단사이므로 $u(f(g)) = gb - b$인 $f(g) \in A$가 정확히 하나 있다. 이것으로 $u \circ f = d^0b$인 함수 $f$가 하나로 정해진다. $d^0b$는 교차 준동형이므로 $g, h \in G$에서
$$
\begin{aligned}
u(f(gh)) &= u(f(g)) + g\,u(f(h)) \\
&= u\bigl(f(g) + g\,f(h)\bigr)
\end{aligned}
$$
이고, $u$가 단사이므로 $f \in Z^1(G, A)$이다.

$b_1 \in B$도 $v(b_1) = c$이고 $u \circ f_1 = d^0b_1$이라 하자. $b_1 - b \in \operatorname{Ker} v$이므로 $b_1 - b = u(a)$인 $a \in A$가 있고, $u \circ (f_1 - f) = d^0(u(a)) = u \circ d^0a$이다. 따라서 $f_1 - f = d^0a$이고 $[f_1] = [f]$이다. $v$가 전사이므로 $c \in C^G$마다 이런 $b$가 있고, 어느 $b$를 써도 같은 류가 나오므로 $c$에 정해진 원소 $\delta^0(c)$가 대응한다. $b$를 고르는 함수 $C^G \to B$를 정한 것이 아니다.

$c, c' \in C^G$이고 $b$, $b'$과 $f$, $f'$이 각각 위와 같으면 $v(b + b') = c + c'$이고 $u \circ (f + f') = d^0(b + b')$이다. 따라서 $\delta^0(c + c') = \delta^0(c) + \delta^0(c')$이다.

**(2)** 화살표는 모두 군 준동형이므로 $\mathbb{Z}$-준동형이다. $A^G$와 $B^G$에서의 완전성은 불변원과 노름 사상의 (5)이다.

*$C^G$에서.* $c \in C^G$, $v(b) = c$, $u \circ f = d^0b$라 하자. $c \in v(B^G)$이면 $b \in B^G$로 잡을 수 있고, 그때 $d^0b = 0$이므로 $f = 0$이고 $\delta^0(c) = 0$이다. 거꾸로 $\delta^0(c) = 0$이면 $f = d^0a$인 $a \in A$가 있고, $d^0b = u \circ d^0a = d^0(u(a))$이므로 $b - u(a) \in B^G$이며 $v(b - u(a)) = c$이다.

*$H^1(G, A)$에서.* $u_*(\delta^0(c)) = [u \circ f] = [d^0b] = 0$이다. 거꾸로 $f \in Z^1(G, A)$이고 $u_*[f] = 0$이면 $u \circ f = d^0b$인 $b \in B$가 있다. $c = v(b)$라 하면 $gc - c = v(gb - b) = v(u(f(g))) = 0$이므로 $c \in C^G$이고, $\delta^0(c) = [f]$이다.

*$H^1(G, B)$에서.* $v \circ u$는 영 준동형이므로 $v_* \circ u_* = 0$이다. 거꾸로 $f \in Z^1(G, B)$이고 $v_*[f] = 0$이면 $v \circ f = d^0c$인 $c \in C$가 있다. $v(b) = c$인 $b \in B$를 하나 잡고 $f_1 = f - d^0b$라 하자. $v \circ f_1 = d^0c - d^0(v(b)) = 0$이므로 $f_1$의 값은 모두 $u(A)$에 속하고, $u$가 단사이므로 $f_1 = u \circ k$인 함수 $k : G \to A$가 정확히 하나 있다. (1)에서처럼 $u$가 단사이고 $f_1$이 교차 준동형이라는 것에서 $k \in Z^1(G, A)$가 나온다. $u_*[k] = [f_1] = [f]$이다.

**(3)** 첫 문장은 (2)의 $C^G$에서의 완전성이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (1)을 $\delta^0$에 쓰면 $C^G/v(B^G) = C^G/\operatorname{Ker} \delta^0 \cong \delta^0(C^G) = \operatorname{Ker} u_*$이다. $H^1(G, A) = \{0\}$이면 $\operatorname{Ker} u_* = \{0\}$이므로 $v(B^G) = C^G$이다.

**(4)** 유도 사상의 (1)에 의해 $\gamma(c) \in C'^{G'}$이다. $v(b) = c$이고 $u \circ f = d^0b$라 하자. $v'(\beta(b)) = \gamma(v(b)) = \gamma(c)$이다. $g' \in G'$이면
$$
\begin{aligned}
u'\bigl(\alpha(f(\varphi(g')))\bigr) &= \beta\bigl(u(f(\varphi(g')))\bigr) \\
&= \beta\bigl(\varphi(g')b - b\bigr) \\
&= g'\beta(b) - \beta(b)
\end{aligned}
$$
이다. 곧 $u' \circ (\varphi, \alpha)^1f = d^0(\beta(b))$이다. 따라서 $\delta'^0(\gamma(c)) = [(\varphi, \alpha)^1f] = H^1(\varphi, \alpha)[f]$이다.
:::

## 예시와 반례

:::example[부호 작용에서 끊어진 자리]
$G = \{e, \sigma\}$가 $\mathbb{Z}$에 부호를 바꾸어 작용하고, $u(a) = 2a$, $v$는 표준 준동형 $\mathbb{Z} \to \mathbb{Z}/2\mathbb{Z}$라 합시다. $c = 1 + 2\mathbb{Z}$는 불변원이고 $b = 1$로 잡으면 $\sigma b - b = -2 = u(-1)$이므로 $f(\sigma) = -1$입니다. [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 예 '원소가 둘인 군과 정수'에 의해 $[f] \ne 0$입니다. 완전열은
$$
\begin{aligned}
0 \to 0 &\to 0 \to \mathbb{Z}/2\mathbb{Z} \\
&\to \mathbb{Z}/2\mathbb{Z} \to \mathbb{Z}/2\mathbb{Z} \\
&\to H^1(G, \mathbb{Z}/2\mathbb{Z})
\end{aligned}
$$
이고, $\delta^0$은 동형사상, $u_*$는 $2$를 곱하는 것이므로 $0$, $v_*$는 단사입니다.
:::

:::example[무한군에서 쓰기]
$G = (\mathbb{Z}, +)$가 $0 \to \mathbb{Z} \to \mathbb{R} \to \mathbb{R}/\mathbb{Z} \to 0$에 자명하게 작용한다고 합시다. 불변원은 모두 전체이고 $\mathbb{R} \to \mathbb{R}/\mathbb{Z}$는 전사이므로 $\delta^0 = 0$입니다. 따라서 $u_* : H^1(\mathbb{Z}, \mathbb{Z}) \to H^1(\mathbb{Z}, \mathbb{R})$는 단사입니다. 준동형 $\mathbb{Z} \to \mathbb{Z}$를 준동형 $\mathbb{Z} \to \mathbb{R}$로 보는 것이 단사라는 뜻입니다.
:::

:::counterexample[왼쪽이 단사여도 1차에서는 단사가 아니다]
$u$가 단사여도 $u_* : H^1(G, A) \to H^1(G, B)$는 단사가 아닐 수 있습니다. 첫째 예에서 $u(a) = 2a$는 단사이지만 $u_* = 0$이고 $H^1(G, \mathbb{Z})$는 원소가 둘입니다. $\operatorname{Ker} u_*$를 채우는 것이 $\delta^0$의 상입니다.
:::

:::counterexample[오른쪽 끝의 화살표가 전사가 아닌 경우]
완전열은 $H^1(G, C)$에서 끝나고, $v_*$가 전사라고 말하지 않습니다. $G = \{e, \sigma\}$가 $0 \to \mathbb{Z} \to \mathbb{Z} \to \mathbb{Z}/2\mathbb{Z} \to 0$($u(a) = 2a$)에 자명하게 작용하면 $H^1(G, \mathbb{Z}) = \{0\}$이지만 $H^1(G, \mathbb{Z}/2\mathbb{Z})$는 준동형 $G \to \mathbb{Z}/2\mathbb{Z}$의 군이고 원소가 둘입니다.
:::

## 확인 질문

:::check[$C^G = \{0\}$이면 완전열은 무엇을 말하는가?]
$A^G \to B^G$는 동형사상이고, $\delta^0$의 상이 $\{0\}$이므로 $u_* : H^1(G, A) \to H^1(G, B)$는 단사입니다.
:::

:::check[$b$의 값을 고르는 일은 (1)의 증명에서 몇 번 일어나는가?]
$c$ 하나에 한 번입니다. $f(g)$는 $u(f(g)) = gb - b$로 하나씩 정해지므로 고르는 것이 아닙니다. 또 $\delta^0(c)$는 어느 $b$를 써도 같으므로, 모든 $c$에 대해 한꺼번에 $b$를 골라 둘 필요도 없습니다.
:::
