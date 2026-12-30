---
title: 켤레가 코호몰로지에 하는 일
title_en: Conjugation on Group Cohomology
aliases: [코호몰로지 위의 켤레 작용, 켤레가 유도하는 사상, 안쪽 자기동형의 코호몰로지, 몫군이 정규부분군의 코호몰로지에 작용하기, conjugation action on cohomology, inner automorphisms act trivially on cohomology]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 군의 원소 g 는 부분군 H 의 코호몰로지를 켤레 부분군 gHg⁻¹ 의 코호몰로지로 옮긴다. H 가 군 전체이면 이 사상은 항등함수이고, 따라서 부분군을 그 부분군의 원소로 켤레해도 코호몰로지류는 바뀌지 않는다. 정규부분군의 코호몰로지에는 몫군이 작용하고, 큰 군에서 제한한 류는 이 작용의 불변원이다.
requires: [group, subgroup, normal-subgroup, quotient-group, group-action-examples, g-module, cohomology-groups-of-a-group, low-degree-cocycles, induced-maps-in-group-cohomology, long-exact-sequence-in-group-cohomology, coinduced-module-of-functions, dimension-shifting, restriction-and-inflation]
proof: full
sources:
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/Functoriality.lean:49–59 (cochainsMap), 155–162 (map_id, map_comp)"
    checked: original
    note: "이 자리에서 쓴 것은 맞는 쌍이 유도하는 사상과 그 합성이다. 그것을 켤레와 원소의 작용으로 만든 맞는 쌍에 쓴 (1)–(3)과, 차원 이동으로 (5)를 보이는 증명은 이 항목에서 적었다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.2절, Proposition 2.6 p.17"
    checked: original
    note: "g_* 의 정의에 쓴 맞는 쌍의 조건이 출처의 Proposition 2.6 의 조건이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며 $H$가 $G$의 [[subgroup|부분군]], $A$가 [[g-module|G-가군]]이라 하자. $g \in G$에 대하여 $gHg^{-1}$은 [[group-action-examples|군의 작용의 예]]의 (4)의 것이고 $G$의 부분군이다. $H^n$과 $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것, 맞는 쌍과 $w_*$는 [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 것, 짧은 완전열과 들어올림 조건, 연결 준동형은 [[long-exact-sequence-in-group-cohomology|군 코호몰로지의 긴 완전열]]의 것, $\operatorname{res}$는 [[restriction-and-inflation|제한 사상과 팽창 사상]]의 것이다. $n$은 정수이다.

**켤레로 옮기기.** $g \in G$라 하자. $\varphi_g : gHg^{-1} \to H$를 $\varphi_g(x) = g^{-1}xg$로, $\theta_g : A \to A$를 $\theta_g(a) = ga$로 정하면 $(\varphi_g, \theta_g)$는 $(H, A)$에서 $(gHg^{-1}, A)$로의 맞는 쌍이다. 이것이 유도하는 사상을
$$
\begin{aligned}
&g_* = H^n(\varphi_g, \theta_g) : \\
&\quad H^n(H, A) \to H^n(gHg^{-1}, A)
\end{aligned}
$$
로 쓴다. $n \ge 0$이면 $g_*[f]$는 $(x_1, \dots, x_n)$에서의 값이 $g\,f(g^{-1}x_1g, \dots, g^{-1}x_ng)$인 함수의 류이다. 아래첨자 별표 앞의 글자가 군의 원소이면 이 뜻이고, $G$-준동형이면 계수를 바꾸는 사상이다.

다음이 성립한다. $g, k \in G$이다.

1. (합성) $e_*$는 $H^n(H, A)$의 항등함수이고, $H^n(H, A)$에서 $H^n(gkH(gk)^{-1}, A)$로의 사상으로서 $(gk)_* = g_* \circ k_*$이다. 따라서 $g_*$는 동형사상이고 그 역함수는 $(g^{-1})_*$이다.
2. (0차) $a \in A^H$이면 $ga \in A^{gHg^{-1}}$이고 $g_*[a] = [ga]$이다.
3. (자연성) $B$가 $G$-가군이고 $w : A \to B$가 $G$-준동형이면 $g_* \circ w_* = w_* \circ g_*$이다. $K$가 $K \subseteq H$인 $G$의 부분군이면
   $$
   \begin{aligned}
   &g_* \circ \operatorname{res}_K^H \\
   &\quad = \operatorname{res}_{gKg^{-1}}^{gHg^{-1}} \circ g_*
   \end{aligned}
   $$
   이다.
4. (연결 준동형) $0 \to A \to B \to C \to 0$이 $G$-가군의 짧은 완전열이고, $H$-가군의 짧은 완전열로서 $H$에 대하여 들어올림 조건을 만족한다고 하자. 그러면 $gHg^{-1}$에 대하여도 들어올림 조건을 만족한다. $H$와 $gHg^{-1}$에 대한 연결 준동형을 $\delta^n$, $\delta'^n$이라 하면 $g_* \circ \delta^n = \delta'^n \circ g_*$이다.
5. (자기 원소로 켤레하기) $H = G$이면 모든 $g \in G$에서 $g_* : H^n(G, A) \to H^n(G, A)$는 항등함수이다. 따라서 $H$가 $G$의 부분군이고 $h \in H$이면 $h_* : H^n(H, A) \to H^n(H, A)$는 항등함수이다.
6. (제한한 류) $g_* \circ \operatorname{res}_H^G = \operatorname{res}_{gHg^{-1}}^G$이다.
7. (정규부분군) $N$이 $G$의 [[normal-subgroup|정규부분군]]이면 $g_*$는 $H^n(N, A)$에서 자기 자신으로 가는 함수이다. $H^n(N, A)$는 $(gN)\xi = g_*(\xi)$인 작용으로 $G/N$-가군이고, 모든 $\zeta \in H^n(G, A)$에서
   $$
   \operatorname{res}_N^G(\zeta) \in H^n(N, A)^{G/N}
   $$
   이다. $A$가 자명한 $G$-가군이면 $n = 1$에서 이 작용은 준동형 $\psi : N \to A$를 $x$에서의 값이 $\psi(g^{-1}xg)$인 준동형으로 보낸다.
:::

:::english
Let $G$ be a group with identity $e$, $H$ a subgroup of $G$ and $A$ a $G$-module. For $g \in G$, $gHg^{-1}$ is that of (4) of the entry on examples of group actions, and it is a subgroup of $G$. $H^n$ and $[f]$ are those of the entry on cohomology groups, compatible pairs and $w_*$ those of the entry on induced maps, short exact sequences, the lifting condition and connecting homomorphisms those of the entry on the long exact sequence, and $\operatorname{res}$ is that of the entry on restriction and inflation. $n$ is an integer.

**Transport by conjugation.** Let $g \in G$. Define $\varphi_g : gHg^{-1} \to H$ by $\varphi_g(x) = g^{-1}xg$ and $\theta_g : A \to A$ by $\theta_g(a) = ga$. Then $(\varphi_g, \theta_g)$ is a compatible pair from $(H, A)$ to $(gHg^{-1}, A)$. We write
$$
\begin{aligned}
&g_* = H^n(\varphi_g, \theta_g) : \\
&\quad H^n(H, A) \to H^n(gHg^{-1}, A)
\end{aligned}
$$
for the map it induces. For $n \ge 0$, $g_*[f]$ is the class of the function whose value at $(x_1, \dots, x_n)$ is $g\,f(g^{-1}x_1g, \dots, g^{-1}x_ng)$. A letter in front of the lower star has this meaning when it is an element of the group, and means the change of coefficients when it is a $G$-homomorphism.

The following hold, where $g, k \in G$.

1. (Composition) $e_*$ is the identity of $H^n(H, A)$, and $(gk)_* = g_* \circ k_*$ as maps from $H^n(H, A)$ to $H^n(gkH(gk)^{-1}, A)$. Hence $g_*$ is an isomorphism with inverse $(g^{-1})_*$.
2. (Degree 0) If $a \in A^H$, then $ga \in A^{gHg^{-1}}$ and $g_*[a] = [ga]$.
3. (Naturality) If $B$ is a $G$-module and $w : A \to B$ a $G$-homomorphism, then $g_* \circ w_* = w_* \circ g_*$. If $K$ is a subgroup of $G$ with $K \subseteq H$, then
   $$
   \begin{aligned}
   &g_* \circ \operatorname{res}_K^H \\
   &\quad = \operatorname{res}_{gKg^{-1}}^{gHg^{-1}} \circ g_*.
   \end{aligned}
   $$
4. (Connecting homomorphisms) Let $0 \to A \to B \to C \to 0$ be a short exact sequence of $G$-modules which, as a sequence of $H$-modules, satisfies the lifting condition for $H$. Then it also satisfies the lifting condition for $gHg^{-1}$. If $\delta^n$ and $\delta'^n$ are the connecting homomorphisms for $H$ and $gHg^{-1}$, then $g_* \circ \delta^n = \delta'^n \circ g_*$.
5. (Conjugation by an element of the group itself) If $H = G$, then $g_* : H^n(G, A) \to H^n(G, A)$ is the identity for every $g \in G$. Hence if $H$ is a subgroup of $G$ and $h \in H$, then $h_* : H^n(H, A) \to H^n(H, A)$ is the identity.
6. (Restricted classes) $g_* \circ \operatorname{res}_H^G = \operatorname{res}_{gHg^{-1}}^G$.
7. (Normal subgroups) If $N$ is a normal subgroup of $G$, then $g_*$ maps $H^n(N, A)$ to itself. $H^n(N, A)$ is a $G/N$-module with action $(gN)\xi = g_*(\xi)$, and
   $$
   \operatorname{res}_N^G(\zeta) \in H^n(N, A)^{G/N}
   $$
   for every $\zeta \in H^n(G, A)$. If $A$ is a trivial $G$-module, then for $n = 1$ this action sends a homomorphism $\psi : N \to A$ to the homomorphism whose value at $x$ is $\psi(g^{-1}xg)$.
:::

## 직관

군의 원소를 모두 $g$로 켤레하고 가군의 원소를 모두 $g$로 옮기면, 군과 가군이 함께 이름만 바뀐 것과 같습니다. 그래서 $H$의 코사이클은 $gHg^{-1}$의 코사이클로 옮겨집니다. 들어가는 원소는 $g^{-1}$로 되돌려 $H$의 것으로 읽고, 나온 값은 $g$로 옮깁니다.

$g$가 $H$ 안에 있으면 $gHg^{-1} = H$이므로 같은 군의 코호몰로지에서 자기 자신으로 가는 사상을 얻습니다. 코사이클은 달라지지만 류는 달라지지 않는다는 것이 (5)입니다. $1$차에서는 바로 보입니다. $f$가 $G$의 $1$-코사이클이고 $f_g(x) = g\,f(g^{-1}xg)$라 하면
$$
\begin{aligned}
g\,f(g^{-1}xg) &= f(xg) - f(g) \\
&= f(x) + x\,f(g) - f(g)
\end{aligned}
$$
이므로 $f_g - f$는 $f(g)$가 주는 $1$-코경계입니다. 높은 차수에서는 같은 식을 쓰는 대신 차원 이동으로 $0$차까지 끌어내립니다. $0$차에서는 불변원 $a$에서 $ga = a$라는 말입니다.

정규부분군 $N$에서는 $G$의 모든 원소가 $H^n(N, A)$를 자기 자신으로 옮기는데, $N$의 원소는 아무 일도 하지 않으므로 $G/N$의 작용이 됩니다. $G$에서 제한해 온 류는 $G$ 전체의 사정을 알고 있어서 이 작용으로 움직이지 않습니다.

## 증명

:::idea
맞는 쌍의 합성 규칙으로 (1)–(4)를 얻는다. (5)는 차수에 대한 귀납법이다. $A$를 함수로 만든 쌍대유도 가군에 넣은 짧은 완전열에서 연결 준동형은 $0$차부터 전사이고, $g_*$와 바꿔 쓸 수 있다.
:::

:::hint
(5)의 귀납 단계에서는 $G$-가군 $A$, $M_G(A)$, $A^{\uparrow}$ 각각에서 $g$를 곱하는 함수를 쓴다. 이 세 함수는 짧은 완전열의 두 화살표와 바꿔 쓸 수 있다.
:::

:::hint
$\delta^n$이 전사이고 $g_*$가 $H^n(G, A^{\uparrow})$에서 항등함수이면, $H^{n+1}(G, A)$의 원소 $\delta^n(\zeta)$는 $g_*$로 어디에 가는가?
:::

:::proof
**맞는 쌍.** 군의 작용의 예의 (4)의 (iii)에 의해 $\varphi_g$는 준동형이고, $G$-가군의 (1)의 (i)에 의해 $\theta_g$는 $A$의 자기동형이다. $x \in gHg^{-1}$, $a \in A$에서
$$
\begin{aligned}
\theta_g(\varphi_g(x)a) &= g(g^{-1}xg)a \\
&= x(ga) = x\,\theta_g(a)
\end{aligned}
$$
이다.

**(1)** $\varphi_e = i_H$이고 $\theta_e = i_A$이다. $k_*$는 $\varphi_k : kHk^{-1} \to H$가, 그다음의 $g_*$는 $\varphi_g : gkHk^{-1}g^{-1} \to kHk^{-1}$이 준다. $\varphi_k(\varphi_g(x)) = k^{-1}g^{-1}xgk = \varphi_{gk}(x)$이고 $\theta_g \circ \theta_k = \theta_{gk}$이므로 유도 사상의 (2)에서 등식이 나온다. $k = g^{-1}$과, $g$와 $k$의 역할을 바꾼 것에서 끝 문장이 나온다.

**(2)** 유도 사상의 (1)의 $n = 0$인 경우이다.

**(3)** $w \circ \theta_g = \theta_g \circ w$이므로(왼쪽은 $A$에서, 오른쪽은 $B$에서 $g$를 곱한다) 두 합성은 모두 $H^n(\varphi_g, w \circ \theta_g)$이다. 둘째 등식의 양변은 모두 $gKg^{-1} \to H$, $x$를 $g^{-1}xg$로 보내는 준동형과 $\theta_g$가 주는 사상이다.

**(4)** $H$가 유한군이면 $gHg^{-1}$도 유한군이다. (나)와 (다)는 군을 말하지 않는다. $A$, $B$, $C$에서 $g$를 곱하는 세 함수는 두 $G$-준동형과 바꿔 쓸 수 있고, $\varphi_g$와 함께 각각 맞는 쌍이다. 긴 완전열의 (5)를 $\varphi = \varphi_g$에 쓴다.

**(5)** $H = G$이면 $gGg^{-1} = G$이다. $n < 0$이면 $H^n(G, A)$의 원소가 하나이다. $n \ge 0$에 대한 귀납법으로, 모든 $G$-가군 $A$와 모든 $g \in G$에서 $g_*$가 $H^n(G, A)$의 항등함수임을 보인다.

$n = 0$이면 $H^0(G, A)$의 원소는 $a \in A^G$의 류 $[a]$이고, (2)에 의해 $g_*[a] = [ga] = [a]$이다.

$n$에서 성립한다고 하자. [[dimension-shifting|차원 이동]]의 (1)에 의해 $0 \to A \to M_G(A) \to A^{\uparrow} \to 0$은 $G$에 대하여 (다)를 만족하는 $G$-가군의 짧은 완전열이다. 여기서 $M_G(A)$는 [[coinduced-module-of-functions|함수로 만든 쌍대유도 가군]]이다. 그 연결 준동형을 $\delta^n$이라 하면, 차원 이동의 (2)에 의해 $\delta^n : H^n(G, A^{\uparrow}) \to H^{n+1}(G, A)$는 $n = 0$이면 전사이고 $n \ge 1$이면 동형사상이다. 어느 경우에도 $\xi \in H^{n+1}(G, A)$에 대하여 $\xi = \delta^n(\zeta)$인 $\zeta$가 있다. (4)를 $H = G$에 쓰고 $G$-가군 $A^{\uparrow}$에 귀납 가정을 쓰면
$$
\begin{aligned}
g_*(\xi) &= g_*(\delta^n(\zeta)) \\
&= \delta^n(g_*(\zeta)) = \delta^n(\zeta) = \xi
\end{aligned}
$$
이다.

부분군 $H$와 $h \in H$에 대해서는, $A$를 $H$-가군으로 보고 방금 보인 것을 군 $H$에 쓴다.

**(6)** (3)을 $G$와 그 부분군 $H$에 쓰면 $g_* \circ \operatorname{res}_H^G = \operatorname{res}_{gHg^{-1}}^G \circ g_*$이고, 오른쪽의 $g_*$는 (5)에 의해 $H^n(G, A)$의 항등함수이다.

**(7)** $gNg^{-1} = N$이므로 $g_*$는 $H^n(N, A)$에서 자기 자신으로 가는 준동형이다. (5)에 의해 $x \in N$이면 $x_*$는 항등함수이므로, (1)에 의해 $g' = gx$이면 $g'_* = g_* \circ x_* = g_*$이다. 따라서 $g_*$는 $gN$으로 정해지고, (1)에 의해 이것은 $G/N$의 작용이며 각 $g_*$가 군 준동형이므로 $H^n(N, A)$는 $G/N$-가군이다. (6)을 $H = N$에 쓰면 $g_*(\operatorname{res}_N^G(\zeta)) = \operatorname{res}_N^G(\zeta)$이다. $A$가 자명하면 [[low-degree-cocycles|낮은 차수의 코사이클]]의 (4)에 의해 $H^1(N, A)$의 원소는 준동형 $\psi : N \to A$의 류이고, $g\,\psi(g^{-1}xg) = \psi(g^{-1}xg)$이다.
:::

## 예시와 반례

:::example[대칭군 S₃ 에서 원소가 셋인 부분군]
$S_3$의 원소 $\sigma = (1\ 2\ 3)$, $\tau = (1\ 2)$와 $N = \{e, \sigma, \sigma^2\}$을 봅시다. $\tau^{-1}\sigma\tau = \sigma^{-1}$입니다. $A$가 자명한 $S_3$-가군이면 (7)에 의해 $\tau_*$는 준동형 $\psi : N \to A$를 $-\psi$로 보냅니다. $S_3$ 전체에서 제한해 온 준동형 $\psi$는 $\psi = -\psi$, 곧 $2 \cdot \psi(\sigma) = 0$을 만족해야 하고, $3 \cdot \psi(\sigma) = 0$이기도 하므로 $\psi = 0$입니다.
:::

:::example[아벨군과 자명한 작용]
$G$가 아벨군이고 $A$가 자명한 $G$-가군이면, 모든 부분군 $H$에서 $\varphi_g$와 $\theta_g$가 항등함수이므로 $g_*$도 항등함수입니다. $G$가 아벨군이어도 $A$가 자명하지 않으면 $\theta_g$가 남습니다. $H = \{e\}$이고 $n = 0$이면 $H^0(H, A)$는 $A$이고 $g_*$는 $g$를 곱하는 함수입니다.
:::

:::counterexample[류는 같지만 코사이클은 달라진다]
$S_3$의 $\tau = (1\ 2)$, $\sigma = (1\ 2\ 3)$과, $\{1, 2, 3\}$에서 $\mathbb{Z}$로의 함수 전체의 군 $A$에 $(ga)(i) = a(g^{-1}(i))$로 $S_3$이 작용하는 것을 봅시다. $a$가 $1$에서 $1$, 나머지에서 $0$인 함수일 때 $f = d^0a$, 곧 $f(x) = xa - a$는 $1$-코사이클입니다. $\sigma f(\sigma^{-1}x\sigma) = x(\sigma a) - \sigma a$이고, $x = \tau$에서 이 값은 $1$에서 $1$, $2$에서 $-1$인 함수, $f(\tau)$는 $1$에서 $-1$, $2$에서 $1$인 함수입니다. 두 코사이클은 다르고, 둘 다 코경계이므로 류는 모두 $0$입니다.
:::

## 확인 질문

:::check[$H$가 $G$의 부분군이고 $gHg^{-1} = H$이면 $g_*$는 $H^n(H, A)$에서 항등함수인가?]
아닐 수 있습니다. (5)는 $g \in H$일 때의 말입니다. 위의 $S_3$의 예에서 $\tau N\tau^{-1} = N$이지만, $A = \mathbb{Z}_3$이면 $\tau_*$는 $H^1(N, \mathbb{Z}_3)$의 $0$이 아닌 원소를 $-1$배로 보내므로 항등함수가 아닙니다.
:::

:::check[$0$차에서 (6)은 무엇을 말하는가?]
$a \in A^G$를 $A^H$의 원소로 본 것에 $g$를 곱하면 $ga = a$이고, 이것을 $A^{gHg^{-1}}$의 원소로 본 것이라는 말입니다.
:::
