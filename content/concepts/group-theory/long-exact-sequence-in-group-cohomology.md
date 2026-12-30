---
title: 군 코호몰로지의 긴 완전열
title_en: The Long Exact Sequence in Group Cohomology
aliases: [코호몰로지의 긴 완전열, 군 코호몰로지의 연결 준동형, G-가군의 짧은 완전열, 들어올림 조건, 코사슬의 들어올림, long exact sequence in group cohomology, connecting homomorphism, short exact sequence of G-modules]
kind: theorem
field: group-theory
msc: ["20J06", "18G35"]
level: undergrad
summary: G-가군의 짧은 완전열에서 C 값 코사슬을 B 값 코사슬로 들어올릴 수 있으면, 세 가군의 코호몰로지 군이 연결 준동형으로 이어져 긴 완전열을 이룬다. 들어올리기는 G 가 유한군이거나 C 가 유한집합이거나 단면인 함수가 있을 때 할 수 있다. 연결 준동형은 들어올린 코사슬의 코경계로 계산하고, 군과 가군을 함께 바꾸는 사상과 어울린다.
requires: [group, g-module, group-cochain-complex, cohomology-groups-of-a-group, induced-maps-in-group-cohomology, invariants-and-norm-map, exact-sequence-of-modules, short-exact-sequence-of-chain-complexes, long-exact-homology-sequence, low-degree-exact-sequence, modules-vector-spaces-and-abelian-groups, image-of-finite-set, choice-function, number-of-functions, first-isomorphism-theorem]
proof: full
sources:
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/LongExactSequence.lean:46–55 (map_cochainsFunctor_shortExact), 74–86 (mapShortComplex₁_exact, mapShortComplex₂_exact, mapShortComplex₃_exact), 90–92 (δ), 96–104 (epi_δ_of_isZero, mono_δ_of_isZero, isIso_δ_of_isZero), 116–128 (δ_apply), 138–154 (δ₀_apply), 164–180 (δ₁_apply), 190–195 (δ_naturality)"
    checked: original
    note: "출처는 가환환 k 위의 표현의 짧은 완전열에서 코사슬 복합체의 짧은 완전열을 얻고 일반 이론으로 연결 준동형을 만든다. (1)의 (iii), (2), (3), (4), (6)의 (ii)가 여기에 있고, 연결 준동형의 식의 부호도 같다. 다른 점은 다음과 같다. 출처는 표현이 전사이면 코사슬에서도 전사라는 것을 조건 없이 쓰고, 이 항목은 원상을 고르는 자리를 들어올림 조건 (가), (나), (다)로 드러내어 가정으로 둔다. 출처의 δ_naturality 는 군을 바꾸지 않는 사상에 대한 것이고, (5)는 군 준동형까지 함께 바꾸는 꼴이다. 출처는 k-가군에 대하여, 이 항목은 아벨군에 대하여 적는다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.1절, Proposition 2.4 p.14"
    checked: original
    note: "출처는 사영 분해로 정의한 코호몰로지에서 연결 준동형이 코사이클의 들어올림에 d 를 한 것으로 주어진다고 적는다. (2)와 같은 모양의 식이다. 출처의 들어올림은 사영 가군에서 나가는 준동형의 것이고, 이 항목의 것은 함수의 것이다."
  - ref: class-field-theory-lean
    loc: "Functors/Restriction.lean:167–170 (rest_δ_naturality)"
    checked: original
    note: "군 준동형 φ : H → G 로 군을 바꾸는 사상이 연결 준동형과 교환된다는 것이다. (7)의 끝의 등식과 같은 진술이고, (5)에서 α, β, γ 가 항등함수인 경우이다. 출처는 들어올림에 관한 가정을 적지 않는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며 $A$, $B$, $C$가 [[g-module|G-가군]]이라 하자. $G$-준동형은 그 항목의 것이고, 코사슬 $C^n(G, A)$, 코경계 사상 $d^n$, 사슬 복합체 $C(G, A)$는 [[group-cochain-complex|군의 코사슬 복합체]]의 것이며, $Z^n(G, A)$, $H^n(G, A)$, $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이다. 맞는 쌍 $(\varphi, w)$와 $H^n(\varphi, w)$, $w_*$, $\varphi^*$는 [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 것이고, 불변원의 군 $C^G$는 [[invariants-and-norm-map|불변원과 노름 사상]]의 것이다. 완전하다는 것은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이고, 아벨군은 $\mathbb{Z}$-가군으로 본다.

**$G$-가군의 짧은 완전열.** $u : A \to B$와 $v : B \to C$가 $G$-준동형이고, $u$가 단사, $v$가 전사이며 $u(A) = \operatorname{Ker} v$이면
$$
0 \to A \xrightarrow{\ u\ } B \xrightarrow{\ v\ } C \to 0
$$
을 **$G$-가군의 짧은 완전열**(short exact sequence of $G$-modules)이라 한다. 이것은 $u$와 $v$가 $G$-준동형이고, 세 덧셈군을 $\mathbb{Z}$-가군으로 보았을 때 위의 열이 짧은 완전열이라는 것과 같다.

**들어올림 조건.** 이 짧은 완전열이 $G$에 대하여 **들어올림 조건**을 만족한다는 것은 다음 셋 가운데 적어도 하나가 성립한다는 뜻이다.

- (가) $G$가 유한군이다.
- (나) $C$가 유한집합이다.
- (다) 모든 $c \in C$에서 $v(s(c)) = c$인 함수 $s : C \to B$가 있다. $s$는 준동형이 아니어도 된다.

다음이 성립한다. $n$은 정수이다.

1. (코사슬의 들어올림)
   - (i) $n \ge 0$이고 $k \in C^n(G, B)$라 하자. $v \circ k = 0$인 것은 정확히 $k = u \circ k'$인 $k' \in C^n(G, A)$가 있을 때이고, 그런 $k'$은 하나뿐이다.
   - (ii) (나)가 성립하면 (다)가 성립한다. 들어올림 조건이 성립하고 $n \ge 0$이면, 모든 $f \in C^n(G, C)$에 대하여 $v \circ \tilde{f} = f$인 $\tilde{f} \in C^n(G, B)$가 있다.
   - (iii) 들어올림 조건이 성립하면
     $$
     \begin{gathered}
     0 \to C(G, A) \to C(G, B) \\
     \to C(G, C) \to 0
     \end{gathered}
     $$
     은 [[short-exact-sequence-of-chain-complexes|사슬 복합체의 짧은 완전열]]이다. 두 화살표는 맞는 쌍 $(i_G, u)$와 $(i_G, v)$가 주는 사슬 사상이다.

(2)–(7)에서는 위의 짧은 완전열이 $G$에 대하여 들어올림 조건을 만족한다고 하자.

2. (연결 준동형) 군 준동형 $\delta^n : H^n(G, C) \to H^{n+1}(G, A)$로서 다음을 만족하는 것이 정확히 하나 있다. $n \ge 0$이고 $f \in Z^n(G, C)$, $\tilde{f} \in C^n(G, B)$, $k \in C^{n+1}(G, A)$가 $v \circ \tilde{f} = f$, $u \circ k = d^n\tilde{f}$를 만족하면 $k \in Z^{n+1}(G, A)$이고
   $$
   \delta^n[f] = [k]
   $$
   이다. 모든 $f \in Z^n(G, C)$에 이런 $\tilde{f}$가 있고, $\tilde{f}$마다 이런 $k$가 정확히 하나 있다. $\delta^n$을 이 짧은 완전열의 $n$번째 **연결 준동형**(connecting homomorphism)이라 한다. $n < 0$이면 $\delta^n$은 값이 $0$뿐인 함수이다. $\delta^n$은 (1)의 (iii)의 짧은 완전열에 대한 [[long-exact-homology-sequence|호몰로지의 긴 완전열]]의 연결 준동형 $\delta_{-n}$이다.
3. (긴 완전열) 다음 열은 모든 자리에서 완전하다.
   $$
   \begin{gathered}
   \cdots \to H^n(G, A) \xrightarrow{u_*} H^n(G, B) \\
   \xrightarrow{v_*} H^n(G, C) \xrightarrow{\delta^n} H^{n+1}(G, A) \\
   \xrightarrow{u_*} H^{n+1}(G, B) \to \cdots
   \end{gathered}
   $$
   $H^{-1}(G, C)$는 원소가 하나이므로 $u_* : H^0(G, A) \to H^0(G, B)$는 단사이다.
4. (낮은 차수의 연결 준동형)
   - (i) $c \in C^G$, $b \in B$이고 $v(b) = c$라 하자. $g \in G$마다 $u(k(g)) = gb - b$인 $k(g) \in A$가 정확히 하나 있고, 함수 $k$는 $Z^1(G, A)$의 원소이며 $\delta^0[c] = [k]$이다. 곧 $\delta^0[c]$는 [[low-degree-exact-sequence|불변원과 1차 코호몰로지의 완전열]]의 (1)의 함수 $C^G \to H^1(G, A)$의 $c$에서의 값이다.
   - (ii) $f \in Z^1(G, C)$이고 $\tilde{f} : G \to B$가 $v \circ \tilde{f} = f$인 함수라 하자. $g, h \in G$마다
     $$
     \begin{aligned}
     u(k(g, h)) &= g\tilde{f}(h) - \tilde{f}(gh) \\
     &\quad + \tilde{f}(g)
     \end{aligned}
     $$
     인 $k(g, h) \in A$가 정확히 하나 있고, 함수 $k$는 $Z^2(G, A)$의 원소이며 $\delta^1[f] = [k]$이다.
5. (자연성) $\varphi : G' \to G$가 군 준동형이고 $0 \to A' \xrightarrow{u'} B' \xrightarrow{v'} C' \to 0$이 $G'$에 대하여 들어올림 조건을 만족하는 $G'$-가군의 짧은 완전열이며, 그 연결 준동형을 $\delta'^n$이라 하자. $\alpha : A \to A'$, $\beta : B \to B'$, $\gamma : C \to C'$이 군 준동형이고 $(\varphi, \alpha)$, $(\varphi, \beta)$, $(\varphi, \gamma)$가 맞는 쌍이며 $\beta \circ u = u' \circ \alpha$, $\gamma \circ v = v' \circ \beta$이면
   $$
   \begin{aligned}
   &H^{n+1}(\varphi, \alpha) \circ \delta^n \\
   &\quad = \delta'^n \circ H^n(\varphi, \gamma)
   \end{aligned}
   $$
   이다.
6. (원소가 하나인 자리)
   - (i) $H^{n+1}(G, B) = \{0\}$이면 $\delta^n$은 전사이고, $H^{n+1}(G, A)$는 몫군 $H^n(G, C)/v_*(H^n(G, B))$와 동형이다.
   - (ii) $H^n(G, B) = \{0\}$이고 $H^{n+1}(G, B) = \{0\}$이면 $\delta^n : H^n(G, C) \to H^{n+1}(G, A)$는 동형사상이다.
   - (iii) $H^n(G, A) = \{0\}$이고 $H^{n+1}(G, A) = \{0\}$이면 $v_* : H^n(G, B) \to H^n(G, C)$는 동형사상이다.
   - (iv) $H^{n-1}(G, C) = \{0\}$이고 $H^n(G, C) = \{0\}$이면 $u_* : H^n(G, A) \to H^n(G, B)$는 동형사상이다.
7. (군을 바꾸기) $\varphi : G' \to G$가 군 준동형이고, $G$에 대하여 (나)나 (다)가 성립하거나 $G'$이 유한군이라 하자. 그러면
   $$
   0 \to \varphi^*A \xrightarrow{\ u\ } \varphi^*B \xrightarrow{\ v\ } \varphi^*C \to 0
   $$
   은 $G'$에 대하여 들어올림 조건을 만족하는 $G'$-가군의 짧은 완전열이다. 그 연결 준동형을 $\delta'^n$이라 하면 $\varphi^* \circ \delta^n = \delta'^n \circ \varphi^*$이다. 특히 $G$가 유한군이고 $H$가 $G$의 부분군이면, 포함 함수 $H \to G$에 이것을 쓸 수 있다.
:::

:::english
Let $G$ be a group with identity element $e$ and let $A$, $B$, $C$ be $G$-modules. $G$-homomorphisms are those of the entry on $G$-modules; cochains $C^n(G, A)$, the coboundary maps $d^n$ and the chain complex $C(G, A)$ are those of the entry on the cochain complex of a group; $Z^n(G, A)$, $H^n(G, A)$ and $[f]$ are those of the entry on cohomology groups. Compatible pairs $(\varphi, w)$ and the maps $H^n(\varphi, w)$, $w_*$, $\varphi^*$ are those of the entry on induced maps, and the group of invariants $C^G$ is that of the entry on invariants. Exactness is that of the entry on exact sequences of modules, abelian groups being regarded as $\mathbb{Z}$-modules.

**Short exact sequences of $G$-modules.** If $u : A \to B$ and $v : B \to C$ are $G$-homomorphisms, $u$ is injective, $v$ is surjective and $u(A) = \operatorname{Ker} v$, then
$$
0 \to A \xrightarrow{\ u\ } B \xrightarrow{\ v\ } C \to 0
$$
is called a **short exact sequence of $G$-modules**. This is the same as saying that $u$ and $v$ are $G$-homomorphisms and that the sequence is a short exact sequence when the three additive groups are regarded as $\mathbb{Z}$-modules.

**The lifting condition.** The short exact sequence satisfies the **lifting condition** for $G$ if at least one of the following three holds.

- (a) $G$ is a finite group.
- (b) $C$ is a finite set.
- (c) There is a function $s : C \to B$ with $v(s(c)) = c$ for all $c \in C$. The function $s$ need not be a homomorphism.

The following hold. Here $n$ is an integer.

1. (Lifting cochains)
   - (i) Let $n \ge 0$ and $k \in C^n(G, B)$. Then $v \circ k = 0$ if and only if $k = u \circ k'$ for some $k' \in C^n(G, A)$, and such a $k'$ is unique.
   - (ii) If (b) holds, then (c) holds. If the lifting condition holds and $n \ge 0$, then for every $f \in C^n(G, C)$ there is an $\tilde{f} \in C^n(G, B)$ with $v \circ \tilde{f} = f$.
   - (iii) If the lifting condition holds, then
     $$
     \begin{gathered}
     0 \to C(G, A) \to C(G, B) \\
     \to C(G, C) \to 0
     \end{gathered}
     $$
     is a short exact sequence of chain complexes. The two arrows are the chain maps given by the compatible pairs $(i_G, u)$ and $(i_G, v)$.

In (2)–(7) assume that the short exact sequence above satisfies the lifting condition for $G$.

2. (The connecting homomorphism) There is exactly one group homomorphism $\delta^n : H^n(G, C) \to H^{n+1}(G, A)$ with the following property. If $n \ge 0$ and $f \in Z^n(G, C)$, $\tilde{f} \in C^n(G, B)$, $k \in C^{n+1}(G, A)$ satisfy $v \circ \tilde{f} = f$ and $u \circ k = d^n\tilde{f}$, then $k \in Z^{n+1}(G, A)$ and
   $$
   \delta^n[f] = [k].
   $$
   Every $f \in Z^n(G, C)$ has such an $\tilde{f}$, and for each $\tilde{f}$ there is exactly one such $k$. The map $\delta^n$ is called the $n$th **connecting homomorphism** of the short exact sequence. For $n < 0$ it is the function whose only value is $0$. The map $\delta^n$ is the connecting homomorphism $\delta_{-n}$ of the long exact homology sequence of the short exact sequence in (1)(iii).
3. (The long exact sequence) The following sequence is exact at every place.
   $$
   \begin{gathered}
   \cdots \to H^n(G, A) \xrightarrow{u_*} H^n(G, B) \\
   \xrightarrow{v_*} H^n(G, C) \xrightarrow{\delta^n} H^{n+1}(G, A) \\
   \xrightarrow{u_*} H^{n+1}(G, B) \to \cdots
   \end{gathered}
   $$
   Since $H^{-1}(G, C)$ has only one element, $u_* : H^0(G, A) \to H^0(G, B)$ is injective.
4. (The connecting homomorphism in low degrees)
   - (i) Let $c \in C^G$, $b \in B$ and $v(b) = c$. For each $g \in G$ there is exactly one $k(g) \in A$ with $u(k(g)) = gb - b$; the function $k$ is an element of $Z^1(G, A)$, and $\delta^0[c] = [k]$. Thus $\delta^0[c]$ is the value at $c$ of the function $C^G \to H^1(G, A)$ in (1) of the entry on the exact sequence of invariants and first cohomology.
   - (ii) Let $f \in Z^1(G, C)$ and let $\tilde{f} : G \to B$ be a function with $v \circ \tilde{f} = f$. For $g, h \in G$ there is exactly one $k(g, h) \in A$ with
     $$
     \begin{aligned}
     u(k(g, h)) &= g\tilde{f}(h) - \tilde{f}(gh) \\
     &\quad + \tilde{f}(g);
     \end{aligned}
     $$
     the function $k$ is an element of $Z^2(G, A)$, and $\delta^1[f] = [k]$.
5. (Naturality) Let $\varphi : G' \to G$ be a group homomorphism, let $0 \to A' \xrightarrow{u'} B' \xrightarrow{v'} C' \to 0$ be a short exact sequence of $G'$-modules satisfying the lifting condition for $G'$, and let $\delta'^n$ be its connecting homomorphisms. If $\alpha : A \to A'$, $\beta : B \to B'$, $\gamma : C \to C'$ are group homomorphisms such that $(\varphi, \alpha)$, $(\varphi, \beta)$, $(\varphi, \gamma)$ are compatible pairs, $\beta \circ u = u' \circ \alpha$ and $\gamma \circ v = v' \circ \beta$, then
   $$
   \begin{aligned}
   &H^{n+1}(\varphi, \alpha) \circ \delta^n \\
   &\quad = \delta'^n \circ H^n(\varphi, \gamma).
   \end{aligned}
   $$
6. (Places with one element)
   - (i) If $H^{n+1}(G, B) = \{0\}$, then $\delta^n$ is surjective, and $H^{n+1}(G, A)$ is isomorphic to the quotient group $H^n(G, C)/v_*(H^n(G, B))$.
   - (ii) If $H^n(G, B) = \{0\}$ and $H^{n+1}(G, B) = \{0\}$, then $\delta^n : H^n(G, C) \to H^{n+1}(G, A)$ is an isomorphism.
   - (iii) If $H^n(G, A) = \{0\}$ and $H^{n+1}(G, A) = \{0\}$, then $v_* : H^n(G, B) \to H^n(G, C)$ is an isomorphism.
   - (iv) If $H^{n-1}(G, C) = \{0\}$ and $H^n(G, C) = \{0\}$, then $u_* : H^n(G, A) \to H^n(G, B)$ is an isomorphism.
7. (Changing the group) Let $\varphi : G' \to G$ be a group homomorphism, and suppose that (b) or (c) holds, or that $G'$ is a finite group. Then
   $$
   0 \to \varphi^*A \xrightarrow{\ u\ } \varphi^*B \xrightarrow{\ v\ } \varphi^*C \to 0
   $$
   is a short exact sequence of $G'$-modules satisfying the lifting condition for $G'$. If $\delta'^n$ are its connecting homomorphisms, then $\varphi^* \circ \delta^n = \delta'^n \circ \varphi^*$. In particular, if $G$ is a finite group and $H$ is a subgroup of $G$, this applies to the inclusion $H \to G$.
:::

## 직관

세 가군이 짧은 완전열로 이어져 있으면 코호몰로지도 이어집니다. 다만 $v : B \to C$가 전사여도 $v_* : H^n(G, B) \to H^n(G, C)$가 전사라는 보장은 없습니다. $C$ 값 코사이클 $f$를 $B$ 값 함수 $\tilde{f}$로 들어올릴 수는 있어도, 들어올린 $\tilde{f}$가 코사이클이 되지 않을 수 있기 때문입니다. 얼마나 어긋나는지를 적은 것이 $d^n\tilde{f}$이고, 이것은 $v$로 보내면 $0$이 되므로 $A$에서 온 값만 갖습니다. 그 $A$ 값 $(n+1)$-코사이클의 코호몰로지류가 $\delta^n[f]$입니다.

들어올림 조건은 $\tilde{f}$를 정말로 만들 수 있게 하는 조건입니다. 값마다 $v$의 원상을 하나씩 골라야 하는데, 고를 집합이 유한개이거나 고르는 규칙 $s$가 이미 주어져 있으면 골라 놓은 함수가 있습니다. $s$가 준동형일 필요는 없습니다. $s$가 준동형이더라도 $G$의 작용과 어울리지 않으면 $s \circ f$는 코사이클이 아닐 수 있고, 그때 연결 준동형은 $0$이 아닌 값을 가질 수 있습니다.

## 증명

:::idea
코사슬은 함수이므로 $u$와 $v$를 뒤에 이어서 하면 차수마다 짧은 완전열이 된다. $v$와 이어서 하는 것이 전사라는 데에만 들어올림 조건을 쓴다. 나머지는 사슬 복합체의 긴 완전열을 차수의 부호를 바꾸어 읽은 것이다.
:::

:::hint
$f$의 값은 $C$의 원소이다. $f$의 값 $c$마다 $v(b) = c$인 $b$를 하나씩 고른 함수가 있으면 $\tilde{f}$를 얻는다. 원소마다가 아니라 값마다 고르면 된다. (가)와 (나)에서 골라야 하는 집합은 몇 개인가?
:::

:::hint
$C(G, A)$의 $p$차 가군은 $C^{-p}(G, A)$이고 경계 사상은 $d^{-p}$이다. [[long-exact-homology-sequence|긴 완전열과 연결 준동형]]의 연결 쌍의 조건을 $p = -n$에서 코사슬의 말로 적어 본다.
:::

:::proof
[[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)에 의해 아벨군은 $\mathbb{Z}$-가군이고 아벨군 사이의 군 준동형은 $\mathbb{Z}$-준동형이다. 따라서 가군의 완전열과 짧은 완전열의 (3)에 의해, $G$-준동형 $u$, $v$에 대하여 정의의 세 조건은 $\mathbb{Z}$-가군의 짧은 완전열이라는 것과 같다.

**(1)** (i) $k = u \circ k'$이면 $u(A) = \operatorname{Ker} v$이므로 $v \circ k = v \circ u \circ k' = 0$이다. 거꾸로 $v \circ k = 0$이면 모든 $x \in G^n$에서 $k(x) \in \operatorname{Ker} v = u(A)$이다. $u$가 단사이므로 $u(a) = k(x)$인 $a \in A$가 정확히 하나 있다. 그것을 $k'(x)$로 하는 함수 $k'$이 $k = u \circ k'$인 하나뿐인 함수이다.

(ii) $c \in C$에 대하여 $E_c = \{b \in B : v(b) = c\}$로 쓰자. $v$가 전사이므로 $E_c$는 공집합이 아니다.

(나)가 성립한다고 하자. $B$의 집합족 $\{E_c : c \in C\}$는 유한집합 $C$의 상이므로 [[image-of-finite-set|유한집합의 상]]의 1에 의해 유한집합이고 $\emptyset$을 원소로 갖지 않는다. [[choice-function|선택함수]]의 (5)에 의해 이 집합족의 선택함수가 있다. $c$를 $E_c$에서 고른 원소로 보내는 함수를 $s$라 하면 모든 $c \in C$에서 $v(s(c)) = c$이다. 곧 (다)가 성립한다.

이제 $f \in C^n(G, C)$라 하자. (다)가 성립하면 $\tilde{f} = s \circ f$가 $v \circ \tilde{f} = f$를 만족한다. (나)가 성립하면 (다)가 성립하므로 역시 $\tilde{f}$가 있다. (가)가 성립하면 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $G^n$은 유한집합이다. 유한집합의 상의 1에 의해 $f$의 값 전체의 집합과 집합족 $\{E_c : c \in f(G^n)\}$도 유한집합이므로, 선택함수의 (5)에 의해 이 집합족의 선택함수가 있다. $x \in G^n$을 $E_{f(x)}$에서 고른 원소로 보내는 함수를 $\tilde{f}$라 하면 $v \circ \tilde{f} = f$이다.

(iii) 군 코호몰로지의 유도 사상의 (5)에 의해 $(i_G, u)$와 $(i_G, v)$는 맞는 쌍이고, 그 (1)에 의해 이들이 주는 것은 사슬 사상이다. 그 사슬 사상의 $p$차 성분은 $n = -p \ge 0$이면 $k'$을 $u \circ k'$으로, $k$를 $v \circ k$로 보내는 함수이다. 이때 앞의 것은 $k = 0$에 대한 (i)의 유일성에 의해 단사이고, 그 상은 (i)에 의해 뒤의 것의 핵이며, 뒤의 것은 (ii)에 의해 전사이다. $n = -p < 0$이면 세 군이 모두 영가군이므로 세 조건이 성립한다. 사슬 복합체의 짧은 완전열의 (1)에 의해 이것은 사슬 복합체의 짧은 완전열이다.

**(2)** $p = -n$으로 두고 (1)의 (iii)의 짧은 완전열에 긴 완전열과 연결 준동형의 (1)을 쓴다. 군의 코호몰로지 군의 (1)의 (i)에 의해 $H_p(C(G, C)) = H^n(G, C)$이고 $H_{p-1}(C(G, A)) = H^{n+1}(G, A)$이므로, 연결 준동형 $\delta_p$는 군 준동형 $H^n(G, C) \to H^{n+1}(G, A)$이다. 이것을 $\delta^n$이라 하자. $\partial_p = d^n$이므로 $n \ge 0$일 때 $f \in Z^n(G, C)$의 연결 쌍은 $v \circ \tilde{f} = f$, $u \circ k = d^n\tilde{f}$인 순서쌍 $(\tilde{f}, k)$이다. 따라서 그 (i)에 의해 $\tilde{f}$가 있고, $\tilde{f}$마다 $k$가 정확히 하나 있으며 $k \in Z^{n+1}(G, A)$이다. 그 (iii)에 의해 $\delta^n[f] = [k]$이다.

$n \ge 0$이면 $H^n(G, C)$의 원소는 모두 $[f]$ 꼴이고 $f$마다 연결 쌍이 있으므로, 이 등식을 만족하는 함수는 하나뿐이다. $n < 0$이면 $H^n(G, C)$의 원소가 $0$ 하나이므로 $H^{n+1}(G, A)$로의 군 준동형은 값이 $0$인 것 하나뿐이다.

**(3)** 군 코호몰로지의 유도 사상의 (1)과 (5)에 의해 (1)의 (iii)의 두 사슬 사상이 $H_{-n}$에 유도하는 사상은 $u_*$와 $v_*$이다. 따라서 긴 완전열과 연결 준동형의 (2), (3), (4)를 $p = -n$에서 쓰면 차례로 $H^n(G, B)$, $H^n(G, C)$, $H^{n+1}(G, A)$에서 완전하다. $n$은 아무 정수이므로 모든 자리에서 완전하다. $H^{-1}(G, C)$는 군의 코호몰로지 군의 (1)의 (i)에 의해 영가군이므로, 가군의 완전열과 짧은 완전열의 (1)의 (i)에 의해 $u_* : H^0(G, A) \to H^0(G, B)$는 단사이다.

**(4)** (i) 군의 코호몰로지 군의 (2)에 의해 $C^G = Z^0(G, C)$이다. $0$-코사슬 $b$는 $v \circ b = c$를 만족하고, 군의 코사슬 복합체의 (4)에 의해 $(d^0b)(g) = gb - b$이다. 따라서 $n = 0$에서의 (2)가 (i)의 앞 문장이다. 불변원과 1차 코호몰로지의 완전열의 (1)의 함수는 $c$를 $u \circ k = d^0b$인 $k$의 코호몰로지류로 보내므로 뒤 문장이 성립한다.

(ii) 군의 코사슬 복합체의 (4)에 의해 $(d^1\tilde{f})(g, h) = g\tilde{f}(h) - \tilde{f}(gh) + \tilde{f}(g)$이므로 $n = 1$에서의 (2)이다.

**(5)** 두 사슬 복합체의 짧은 완전열 사이에서, 군 코호몰로지의 유도 사상의 (1)에 의해 맞는 쌍 $(\varphi, \alpha)$, $(\varphi, \beta)$, $(\varphi, \gamma)$가 주는 것은 사슬 사상이다. $n \ge 0$이고 $f \in C^n(G, A)$이면 $(g_1', \dots, g_n') \in G'^n$에서
$$
\begin{aligned}
&\beta\bigl(u(f(\varphi(g_1'), \dots, \varphi(g_n')))\bigr) \\
&\quad = u'\bigl(\alpha(f(\varphi(g_1'), \dots, \varphi(g_n')))\bigr)
\end{aligned}
$$
이므로 $\beta \circ u = u' \circ \alpha$에서 사슬 사상의 같은 등식이 나온다. $\gamma \circ v = v' \circ \beta$에서도 같은 방법으로 사슬 사상의 등식을 얻는다. $n < 0$에서는 모두 값이 $0$이다. 따라서 긴 완전열과 연결 준동형의 (5)를 $p = -n$에 쓰면 주어진 등식이 된다.

**(6)** (i) (3)에 의해 $H^n(G, C) \to H^{n+1}(G, A) \to H^{n+1}(G, B)$는 완전하고 $H^{n+1}(G, B)$가 영가군이므로, 가군의 완전열과 짧은 완전열의 (1)의 (ii)에 의해 $\delta^n$은 전사이다. (3)에 의해 $\operatorname{Ker} \delta^n = v_*(H^n(G, B))$이므로 [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $H^n(G, C)/v_*(H^n(G, B)) \cong H^{n+1}(G, A)$이다.

(ii), (iii), (iv) 긴 완전열과 연결 준동형의 (6)의 (i), (ii), (iii)을 $p = -n$에 쓴 것이다. $H_{p-1}$, $H_{p+1}$은 각각 $H^{n+1}$, $H^{n-1}$이다.

**(7)** G-가군의 (6)에 의해 $u$와 $v$는 $G'$-준동형이고, 단사, 전사와 $u(A) = \operatorname{Ker} v$는 군과 상관없는 조건이므로 $G'$-가군의 짧은 완전열이다. (나)와 (다)에는 군이 나오지 않으므로 $G$에 대하여 성립하면 $G'$에 대해서도 성립하고, $G'$이 유한군이면 (가)가 성립한다. 군 코호몰로지의 유도 사상의 (6)에 의해 $(\varphi, i_A)$, $(\varphi, i_B)$, $(\varphi, i_C)$는 맞는 쌍이고 이들이 주는 사상은 $\varphi^*$이므로, (5)를 $\alpha = i_A$, $\beta = i_B$, $\gamma = i_C$에 쓰면 된다. 유한군의 부분군은 유한군이다.
:::

## 예시와 반례

:::example[두 배 하기와 2-코사이클]
$G = \{e, \sigma\}$가 원소가 둘인 군이고 $\mathbb{Z}$와 $\mathbb{Z}_2$에 자명하게 작용한다고 합시다. $u(a) = 2a$, $v(a) = [a]$는 $G$-가군의 짧은 완전열 $0 \to \mathbb{Z} \to \mathbb{Z} \to \mathbb{Z}_2 \to 0$을 줍니다. $G$가 유한군이므로 (가)가 성립하고, $s([0]) = 0$, $s([1]) = 1$이므로 (다)도 성립합니다. $\mathbb{Z}_2$에서 $\mathbb{Z}$로의 준동형은 값이 $0$뿐이므로 $s$를 준동형으로 고를 수는 없습니다.

$f(e) = [0]$, $f(\sigma) = [1]$인 $1$-코사이클 $f$를 $\tilde{f}(e) = 0$, $\tilde{f}(\sigma) = 1$로 들어올립시다. (4)의 (ii)에 의해 $2k(g, h) = \tilde{f}(h) - \tilde{f}(gh) + \tilde{f}(g)$이므로 $k(\sigma, \sigma) = 1$이고 나머지 세 값은 $0$입니다. $G$에서 $\mathbb{Z}$로의 준동형은 값이 $0$뿐이라 $H^1(G, \mathbb{Z}) = \{0\}$이므로, (3)에 의해 $\delta^1$은 단사입니다. 그래서 $[k]$는 $H^2(G, \mathbb{Z})$의 $0$이 아닌 원소입니다.
:::

:::example[부호를 바꾸는 작용의 연결 준동형]
같은 $G$가 $\mathbb{Z}$에 $\sigma a = -a$로 작용한다고 합시다. $u(a) = 2a$, $v(a) = [a]$는 이번에도 $G$-준동형이고, $\mathbb{Z}_2$의 작용은 자명합니다. $c = [1]$에 $b = 1$을 고르면 $\sigma b - b = -2$이므로 (4)의 (i)의 $k$는 $k(e) = 0$, $k(\sigma) = -1$입니다. $1$-코경계의 $\sigma$에서의 값은 $\sigma a - a = -2a$ 꼴이므로 짝수입니다. 따라서 $\delta^0[c] = [k] \ne 0$입니다.
:::

:::counterexample[전사가 코호몰로지에서 전사가 아니다]
앞의 예에서 $v : \mathbb{Z} \to \mathbb{Z}_2$는 전사이지만 $v_* : H^0(G, \mathbb{Z}) \to H^0(G, \mathbb{Z}_2)$는 전사가 아닙니다. $\sigma a = -a = a$인 정수는 $0$뿐이라 왼쪽은 원소가 하나이고, 오른쪽은 $\mathbb{Z}_2$ 전체와 동형이라 원소가 둘입니다.
:::

:::counterexample[단사가 코호몰로지에서 단사가 아니다]
같은 예에서 $u : \mathbb{Z} \to \mathbb{Z}$는 단사이지만 $u_* : H^1(G, \mathbb{Z}) \to H^1(G, \mathbb{Z})$는 단사가 아닙니다. (3)에 의해 $u_*$의 핵은 $\delta^0$의 상이고, 앞의 예에서 $\delta^0[c] \ne 0$입니다. 왼쪽 끝의 $H^0$에서만 단사가 보장됩니다.
:::

## 확인 질문

:::check[$G$가 무한군일 때 $G$가 자명하게 작용하는 $0 \to \mathbb{Z} \to \mathbb{Q} \to \mathbb{Q}/\mathbb{Z} \to 0$은 들어올림 조건을 만족하는가?]
만족합니다. (가)와 (나)는 성립하지 않지만, $\mathbb{Q}/\mathbb{Z}$의 원소마다 $0 \le q < 1$인 대표 $q$가 정확히 하나 있으므로 그것을 값으로 하는 함수 $s$가 (다)를 만족합니다.
:::

:::check[$f \in Z^n(G, C)$를 코사이클 $\tilde{f} \in Z^n(G, B)$로 들어올릴 수 있으면 $\delta^n[f]$는 무엇인가?]
$0$입니다. $d^n\tilde{f} = 0$이므로 $u \circ k = 0$이고, $u$가 단사이므로 $k = 0$입니다. (3)에서 $[f] = v_*[\tilde{f}]$가 $\delta^n$의 핵에 속한다는 것과 같은 말입니다.
:::
