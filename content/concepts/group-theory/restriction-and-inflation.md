---
title: 제한 사상과 팽창 사상
title_en: Restriction and Inflation
aliases: [제한 사상, 팽창 사상, 코호몰로지의 제한, 코호몰로지의 팽창, restriction map, inflation map, restriction homomorphism, inflation homomorphism]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 코사이클을 부분군의 원소에만 제한하면 큰 군의 코호몰로지에서 부분군의 코호몰로지로 가는 제한 사상을 얻고, 몫군의 코사이클에 표준 준동형을 먼저 하면 몫군의 코호몰로지에서 큰 군의 코호몰로지로 가는 팽창 사상을 얻는다. 두 사상이 합성, 계수, 연결 준동형과 어떻게 어울리는지, 군의 확대에서는 무엇을 뜻하는지 적는다.
requires: [group, subgroup, normal-subgroup, quotient-group, canonical-homomorphism, g-module, invariants-and-norm-map, cohomology-groups-of-a-group, induced-maps-in-group-cohomology, long-exact-sequence-in-group-cohomology, extension-with-abelian-kernel, factor-set-of-an-extension, operations-on-extension-classes, low-degree-cocycles, second-cohomology-classifies-extensions]
proof: full
sources:
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.2절 Restriction, Inflation, Corestriction p.17"
    checked: original
    note: "출처는 맞는 쌍이 유도하는 사상으로 Res 와 Inf 를 정하고, 앞의 것은 코사이클을 부분군에 제한하는 것, 뒤의 것은 표준 사영과 합성하는 것이라고 적는다. 정의는 이 항목과 같다. 출처의 사상은 테이트 코호몰로지의 모든 차수에 있고, 이 항목은 보통의 코호몰로지만 다룬다. (1)–(6)은 앞 항목들의 진술을 이 두 경우에 읽은 것이다."
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/Functoriality.lean:363 (HInfRes)"
    checked: original
    note: "출처는 정규부분군 S 에 대하여 0 이 아닌 차수에서 팽창과 제한을 이어 붙인 열을 정의하고, 그 합성이 0 이라는 것을 정의 안에서 보인다. 이 항목의 (4)이다."
  - ref: class-field-theory-lean
    loc: "Functors/Restriction.lean:167 (rest_δ_naturality); Functors/Inflation.lean:132 (infl_δ_naturality)"
    checked: original
    note: "제한과 팽창이 긴 완전열의 연결 준동형과 바뀐다는 진술이고, 이 항목의 (5)이다. 팽창에서 불변원의 열도 짧은 완전열이라고 가정하는 것도 같다. 출처는 코사슬 복합체의 짧은 완전열 사이의 사상에서 이것을 얻는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며 $A$가 [[g-module|G-가군]]이라 하자. 부분군 위의 가군으로 보는 것은 그 항목의 것이다. 불변원의 군은 [[invariants-and-norm-map|불변원과 노름 사상]]의 것, $H^n$과 $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것, 맞는 쌍과 $H^n(\varphi, u)$, $w_*$, $\varphi^*$는 [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 것이다. $G$-가군의 짧은 완전열, 들어올림 조건, 연결 준동형은 [[long-exact-sequence-in-group-cohomology|군 코호몰로지의 긴 완전열]]의 것이다. $n$은 정수이다.

**제한 사상.** $H$가 $G$의 [[subgroup|부분군]]이고 $\kappa : H \to G$가 포함 함수라 하자. $(\kappa, i_A)$는 $(G, A)$에서 $(H, A)$로의 맞는 쌍이다. 이것이 유도하는
$$
\begin{aligned}
&\operatorname{res}_H^G = \kappa^* : \\
&\quad H^n(G, A) \to H^n(H, A)
\end{aligned}
$$
를 **제한 사상**(restriction map)이라 한다. $n \ge 0$이면 $\operatorname{res}_H^G[f]$는 $f$를 $H$의 원소로 된 길이 $n$인 열에만 제한한 함수의 류이다.

**팽창 사상.** $N$이 $G$의 [[normal-subgroup|정규부분군]]이고 $\pi : G \to G/N$이 [[canonical-homomorphism|표준 준동형]]이라 하자. 불변원과 노름 사상의 (6)에 의해 $A^N$은 $(gN)a = ga$인 작용으로 $G/N$-가군이다. $u : A^N \to A$가 포함 함수이면 $(\pi, u)$는 $(G/N, A^N)$에서 $(G, A)$로의 맞는 쌍이다. 이것이 유도하는
$$
\begin{aligned}
&\operatorname{inf}_{G/N}^G = H^n(\pi, u) : \\
&\quad H^n(G/N, A^N) \to H^n(G, A)
\end{aligned}
$$
를 **팽창 사상**(inflation map)이라 한다. $n \ge 0$이면 $\operatorname{inf}_{G/N}^G[f]$는 $(g_1, \dots, g_n)$에서의 값이 $f(g_1N, \dots, g_nN)$인 함수의 류이다. 기호 $\operatorname{inf}$는 하한과 관계가 없다. 두 기호에 차수 $n$은 적지 않는다.

다음이 성립한다.

1. (0차) $\operatorname{res}_H^G : H^0(G, A) \to H^0(H, A)$는 $a \in A^G$의 류 $[a]$를 $a \in A^H$의 류 $[a]$로 보낸다. $\operatorname{inf}_{G/N}^G : H^0(G/N, A^N) \to H^0(G, A)$는 $a \in (A^N)^{G/N} = A^G$의 류를 $a$의 류로 보내고, 동형사상이다.
2. (양 끝과 추이) $\operatorname{res}_G^G$는 항등함수이고, $n \ge 1$이면 $\operatorname{res}_{\{e\}}^G$는 영 준동형이다. $K$가 $K \subseteq H$인 $G$의 부분군이면 $\operatorname{res}_K^H \circ \operatorname{res}_H^G = \operatorname{res}_K^G$이다.
3. (계수의 자연성) $B$가 $G$-가군이고 $w : A \to B$가 $G$-준동형이라 하자. $\operatorname{res}_H^G \circ w_* = w_* \circ \operatorname{res}_H^G$이다. $w$를 $A^N$으로 제한하면 $G/N$-준동형 $w^N : A^N \to B^N$이고, $\operatorname{inf}_{G/N}^G \circ (w^N)_* = w_* \circ \operatorname{inf}_{G/N}^G$이다.
4. (팽창한 뒤의 제한) $n \ge 1$이면
   $$
   \begin{aligned}
   &\operatorname{res}_N^G \circ \operatorname{inf}_{G/N}^G = 0 : \\
   &\quad H^n(G/N, A^N) \to H^n(N, A)
   \end{aligned}
   $$
   이다.
5. (연결 준동형) $0 \to A \xrightarrow{u'} B \xrightarrow{v} C \to 0$이 $G$에 대하여 들어올림 조건을 만족하는 $G$-가군의 짧은 완전열이고 $\delta^n$이 그 연결 준동형이라 하자.
   - (i) 이 열은 $H$-가군의 짧은 완전열로서 $H$에 대하여 들어올림 조건을 만족한다. 그 연결 준동형을 $\delta_H^n$이라 하면 $\operatorname{res}_H^G \circ \delta^n = \delta_H^n \circ \operatorname{res}_H^G$이다.
   - (ii) $u'$과 $v$를 제한한 $0 \to A^N \to B^N \to C^N \to 0$이 $G/N$에 대하여 들어올림 조건을 만족하는 $G/N$-가군의 짧은 완전열이라 하자. 그 연결 준동형을 $\bar{\delta}^n$이라 하면 $\operatorname{inf}_{G/N}^G \circ \bar{\delta}^n = \delta^n \circ \operatorname{inf}_{G/N}^G$이다.
6. (확대로 읽기) $\pi$를 확대의 준동형과 구별하여 $\pi_N : G \to G/N$으로 쓰자. 확대와 단면은 [[extension-with-abelian-kernel|아벨군을 핵으로 갖는 확대]]의 것, 확대의 류는 [[factor-set-of-an-extension|확대의 인자계]]의 (4)의 것이고, 당긴 확대와 민 확대는 [[operations-on-extension-classes|확대의 류에 대한 연산]]의 것이다.
   - (i) $(E, j, \pi)$가 단면을 갖는 $G$의 $G$-가군 $A$에 의한 확대이면, $\operatorname{res}_H^G[E]$는 $H$의 $A$에 의한 확대 $\pi^{-1}(H) = \{x \in E : \pi(x) \in H\}$의 류이다.
   - (ii) $(E, j, \pi)$가 단면을 갖는 $G/N$의 $G/N$-가군 $A^N$에 의한 확대이면, $\operatorname{inf}_{G/N}^G[E]$는 $E$를 $\pi_N$을 따라 당긴 확대를 $u : A^N \to A$를 따라 민 확대의 류이다.
:::

:::english
Let $G$ be a group with identity $e$ and $A$ a $G$-module. Viewing $A$ as a module over a subgroup is as in the entry on $G$-modules. Groups of invariants are those of the entry on invariants and the norm map, $H^n$ and $[f]$ those of the entry on cohomology groups, and compatible pairs, $H^n(\varphi, u)$, $w_*$ and $\varphi^*$ those of the entry on induced maps. Short exact sequences of $G$-modules, the lifting condition and connecting homomorphisms are those of the entry on the long exact sequence. $n$ is an integer.

**Restriction.** Let $H$ be a subgroup of $G$ and $\kappa : H \to G$ the inclusion. Then $(\kappa, i_A)$ is a compatible pair from $(G, A)$ to $(H, A)$. The map it induces,
$$
\begin{aligned}
&\operatorname{res}_H^G = \kappa^* : \\
&\quad H^n(G, A) \to H^n(H, A),
\end{aligned}
$$
is called the **restriction map**. For $n \ge 0$, $\operatorname{res}_H^G[f]$ is the class of $f$ restricted to sequences of length $n$ of elements of $H$.

**Inflation.** Let $N$ be a normal subgroup of $G$ and $\pi : G \to G/N$ the canonical homomorphism. By (6) of the entry on invariants and the norm map, $A^N$ is a $G/N$-module with action $(gN)a = ga$. If $u : A^N \to A$ is the inclusion, $(\pi, u)$ is a compatible pair from $(G/N, A^N)$ to $(G, A)$. The map it induces,
$$
\begin{aligned}
&\operatorname{inf}_{G/N}^G = H^n(\pi, u) : \\
&\quad H^n(G/N, A^N) \to H^n(G, A),
\end{aligned}
$$
is called the **inflation map**. For $n \ge 0$, $\operatorname{inf}_{G/N}^G[f]$ is the class of the function whose value at $(g_1, \dots, g_n)$ is $f(g_1N, \dots, g_nN)$. The symbol $\operatorname{inf}$ has nothing to do with infima. The degree $n$ is not written in either symbol.

The following hold.

1. (Degree 0) $\operatorname{res}_H^G : H^0(G, A) \to H^0(H, A)$ sends the class $[a]$ of $a \in A^G$ to the class $[a]$ of $a \in A^H$. $\operatorname{inf}_{G/N}^G : H^0(G/N, A^N) \to H^0(G, A)$ sends the class of $a \in (A^N)^{G/N} = A^G$ to the class of $a$, and it is an isomorphism.
2. (Extreme cases and transitivity) $\operatorname{res}_G^G$ is the identity, and $\operatorname{res}_{\{e\}}^G$ is the zero homomorphism if $n \ge 1$. If $K$ is a subgroup of $G$ with $K \subseteq H$, then $\operatorname{res}_K^H \circ \operatorname{res}_H^G = \operatorname{res}_K^G$.
3. (Naturality in the coefficients) Let $B$ be a $G$-module and $w : A \to B$ a $G$-homomorphism. Then $\operatorname{res}_H^G \circ w_* = w_* \circ \operatorname{res}_H^G$. Restricting $w$ to $A^N$ gives a $G/N$-homomorphism $w^N : A^N \to B^N$, and $\operatorname{inf}_{G/N}^G \circ (w^N)_* = w_* \circ \operatorname{inf}_{G/N}^G$.
4. (Restriction after inflation) If $n \ge 1$, then
   $$
   \begin{aligned}
   &\operatorname{res}_N^G \circ \operatorname{inf}_{G/N}^G = 0 : \\
   &\quad H^n(G/N, A^N) \to H^n(N, A).
   \end{aligned}
   $$
5. (Connecting homomorphisms) Let $0 \to A \xrightarrow{u'} B \xrightarrow{v} C \to 0$ be a short exact sequence of $G$-modules satisfying the lifting condition for $G$, with connecting homomorphisms $\delta^n$.
   - (i) As a short exact sequence of $H$-modules it satisfies the lifting condition for $H$. If $\delta_H^n$ are its connecting homomorphisms, then $\operatorname{res}_H^G \circ \delta^n = \delta_H^n \circ \operatorname{res}_H^G$.
   - (ii) Suppose that the restrictions of $u'$ and $v$ give a short exact sequence $0 \to A^N \to B^N \to C^N \to 0$ of $G/N$-modules satisfying the lifting condition for $G/N$. If $\bar{\delta}^n$ are its connecting homomorphisms, then $\operatorname{inf}_{G/N}^G \circ \bar{\delta}^n = \delta^n \circ \operatorname{inf}_{G/N}^G$.
6. (In terms of extensions) To distinguish $\pi$ from the homomorphism of an extension, write $\pi_N : G \to G/N$. Extensions and sections are those of the entry on extensions with abelian kernel, the class of an extension is that of (4) of the entry on factor sets, and pullback and pushout extensions are those of the entry on operations on extension classes.
   - (i) If $(E, j, \pi)$ is an extension of $G$ by the $G$-module $A$ which has a section, then $\operatorname{res}_H^G[E]$ is the class of the extension $\pi^{-1}(H) = \{x \in E : \pi(x) \in H\}$ of $H$ by $A$.
   - (ii) If $(E, j, \pi)$ is an extension of $G/N$ by the $G/N$-module $A^N$ which has a section, then $\operatorname{inf}_{G/N}^G[E]$ is the class of the extension obtained by pulling $E$ back along $\pi_N$ and pushing the result out along $u : A^N \to A$.
:::

## 직관

코사이클은 군의 원소를 넣는 함수입니다. 부분군이 있으면 넣는 원소를 부분군의 것으로 줄일 수 있고, 몫군 위의 코사이클이 있으면 큰 군의 원소를 넣되 그 잉여류만 읽게 할 수 있습니다. 앞의 것이 제한이고 뒤의 것이 팽창입니다. 제한은 정보를 버리고, 팽창은 $N$ 안에서의 차이를 읽지 않는 코사이클을 만듭니다.

팽창에서 계수를 $A^N$으로 줄이는 까닭은 $G/N$이 $A$ 전체에는 작용하지 않기 때문입니다. $gN$이 $a$를 $ga$로 보낸다고 하려면 $N$의 원소가 $a$를 움직이지 않아야 합니다.

(4)는 두 사상이 서로를 지우는 모습입니다. $N$의 원소만 넣으면 잉여류는 모두 $N$이므로, 팽창한 코사이클을 $N$에 제한한 것은 원소가 하나인 군의 코사이클을 옮긴 것입니다. 원소가 하나인 군에는 $1$차부터 코호몰로지가 없습니다.

## 증명

:::idea
두 사상은 모두 맞는 쌍이 유도하는 사상이다. 맞는 쌍의 합성과 연결 준동형의 자연성을 그대로 읽는다.
:::

:::hint
(4)에서 합성 $N \to G \to G/N$은 원소가 하나인 군을 거친다.
:::

:::proof
**맞는 쌍.** $\kappa$에 대한 $\kappa^*A$가 $H$-가군으로 본 $A$이므로, 유도 사상의 (6)에 의해 $(\kappa, i_A)$는 맞는 쌍이고 $H^n(\kappa, i_A) = \kappa^*$이다. $g \in G$, $a \in A^N$에서 $u(\pi(g)a) = (gN)a = ga = g\,u(a)$이므로 $(\pi, u)$는 맞는 쌍이다. 코사슬에서의 식은 맞는 쌍이 코사슬에 하는 일의 정의이다.

**(1)** 유도 사상의 (1)에 의해 두 사상은 $[a]$를 $[a]$로 보낸다. 불변원과 노름 사상의 (6)에 의해 $(A^N)^{G/N} = A^G$이고, 군의 코호몰로지 군의 (2)에 의해 $a$를 $[a]$로 보내는 두 함수 $A^G \to H^0(G/N, A^N)$과 $A^G \to H^0(G, A)$가 동형사상이므로 $0$차의 팽창 사상은 동형사상이다.

**(2)** 유도 사상의 (2)에 의해 $\operatorname{res}_G^G$는 항등함수이고, 포함 함수 $K \to H$와 $H \to G$의 합성이 포함 함수 $K \to G$이므로 추이가 성립한다. $n \ge 1$이면 군의 코호몰로지 군의 (3)에 의해 $H^n(\{e\}, A) = \{0\}$이다.

**(3)** 앞의 등식은 유도 사상의 (6)이다. 불변원과 노름 사상의 (1)의 (ii)에 의해 $w(A^N) \subseteq B^N$이고, $w((gN)a) = w(ga) = g\,w(a) = (gN)w(a)$이므로 $w^N$은 $G/N$-준동형이다. $u_B : B^N \to B$를 포함 함수라 하면 $u_B \circ w^N = w \circ u$이므로 유도 사상의 (2)에 의해 두 합성은 모두 $H^n(\pi, w \circ u)$이다.

**(4)** $\kappa_N : N \to G$를 포함 함수라 하자. 합성은 $H^n(\pi \circ \kappa_N, u)$이다. $\pi \circ \kappa_N$은 $N$의 모든 원소를 $G/N$의 항등원으로 보내므로, 원소가 하나인 $G/N$의 부분군 $\{N\}$에 대하여 준동형 $\lambda : N \to \{N\}$과 포함 함수 $\mu : \{N\} \to G/N$의 합성이다. 유도 사상의 (2)에 의해 합성은 $H^n(\lambda, u) \circ H^n(\mu, i_{A^N})$이다. 여기서 $x \in N$, $a \in A^N$에서 $u(\lambda(x)a) = a = xa$이므로 $(\lambda, u)$는 맞는 쌍이다. 가운데 군 $H^n(\{N\}, A^N)$은 $n \ge 1$이면 $\{0\}$이다.

**(5)** (i) $G$에 대하여 (가)가 성립하면 $H$도 유한군이다. 어느 경우이든 긴 완전열의 (7)을 $\kappa$에 쓸 수 있고, 그것이 주어진 주장이다. (ii) $u_A$, $u_B$, $u_C$를 $A^N$, $B^N$, $C^N$에서 $A$, $B$, $C$로의 포함 함수라 하면 $(\pi, u_A)$, $(\pi, u_B)$, $(\pi, u_C)$는 맞는 쌍이고, 제한한 함수들이므로 두 네모가 가환이다. 두 열이 각각 들어올림 조건을 만족하므로 긴 완전열의 (5)를 쓴다.

**(6)** (i)은 확대의 류에 대한 연산의 (3)이다. (ii) 유도 사상의 (6)에 의해 $\operatorname{inf}_{G/N}^G = u_* \circ \pi_N^*$이다. 여기서 $u : \pi_N^*(A^N) \to A$는 $G$-준동형이다. 확대의 류에 대한 연산의 (2)에 의해 $\pi_N^*[E]$는 당긴 확대의 류이고 당긴 확대는 단면을 가지므로, 그 (4)에 의해 $u_*(\pi_N^*[E])$는 그것을 민 확대의 류이다.
:::

## 예시와 반례

:::example[자명한 계수의 1차 코호몰로지]
$A$가 자명한 $G$-가군이면 [[low-degree-cocycles|낮은 차수의 코사이클]]의 (4)에 의해 $H^1(G, A)$는 준동형 $G \to A$ 전체의 군으로 읽힙니다. 제한 사상은 준동형을 $H$에 제한하는 것이고, $A^N = A$이므로 팽창 사상은 준동형 $G/N \to A$에 표준 준동형을 먼저 하는 것입니다. (4)는 $G/N$을 거치는 준동형이 $N$의 모든 원소를 $0$으로 보낸다는 말입니다.
:::

:::example[원소가 넷인 순환군의 확대를 제한하기]
$\pi([x]) = [x]$로 정한 $1 \to \mathbb{Z}_2 \to \mathbb{Z}_8 \xrightarrow{\pi} \mathbb{Z}_4 \to 1$은 $j([x]) = [4x]$로 $\mathbb{Z}_4$의 자명한 가군 $\mathbb{Z}_2$에 의한 확대입니다. $H = \{[0], [2]\}$에서 $\pi^{-1}(H) = \{[0], [2], [4], [6]\}$은 $[2]$가 생성하는 순환군이므로, (6)의 (i)에 의해 $\operatorname{res}_H^{\mathbb{Z}_4}[\mathbb{Z}_8]$은 가운데 군이 원소가 넷인 순환군인 확대의 류입니다. 원소가 넷인 순환군에서 위수가 $2$인 원소는 하나뿐이고 그것은 핵에 있으므로 이 확대는 갈라지지 않습니다. 따라서 이 류는 $0$이 아닙니다([[second-cohomology-classifies-extensions|2차 코호몰로지와 확대의 분류]]의 (3)).
:::

:::counterexample[제한도 팽창도 단사가 아닐 수 있다]
$H = \{e\}$이면 $1$차부터 제한 사상은 영 준동형이므로, $H^n(G, A) \ne \{0\}$이면 단사가 아닙니다. 팽창 사상의 예는 다음과 같습니다. $G = \mathbb{Z}_4$, $N = \{[0], [2]\}$이고 $A = \mathbb{Z}_2$가 자명한 가군이라 합시다. $G$ 자신은 표준 준동형 $\pi_N : G \to G/N$으로 $G/N$의 $\mathbb{Z}_2$에 의한 확대이고, 갈라지지 않으므로 그 류는 $0$이 아닙니다. 이것을 $\pi_N$을 따라 당긴 확대는 $\{(x, y) \in G \times G : \pi_N(x) = \pi_N(y)\}$이고, $y$를 $(y, y)$로 보내는 준동형이 갈라짐입니다. 따라서 (6)의 (ii)에 의해 그 류의 팽창은 $0$입니다.
:::

## 확인 질문

:::check[$n = 0$이면 (4)의 합성은 $0$인가?]
일반적으로 아닙니다. (1)에 의해 합성은 $a \in A^G$의 류를 $a \in A^N$의 류로 보내는 단사입니다. 그래서 $A^G \ne \{0\}$이면 $0$이 아닙니다. (4)의 증명에서 $n \ge 1$은 원소가 하나인 군의 코호몰로지가 $\{0\}$이라는 데 쓰였습니다.
:::

:::check[$N = \{e\}$이면 팽창 사상은 어떤 사상인가? $N = G$이면?]
$N = \{e\}$이면 $\pi$는 동형사상이고 $A^N = A$이므로 유도 사상의 (4)에 의해 팽창 사상은 동형사상입니다. $N = G$이면 $G/N$은 원소가 하나인 군이므로 $n \ge 1$에서 정의역이 $\{0\}$입니다.
:::
