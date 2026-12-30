---
title: 차원 이동
title_en: Dimension Shifting
aliases: [차수 올리기와 내리기, 코호몰로지의 차원 이동, dimension shifting, dimension shift]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: G-가군 A 를 함수로 만든 쌍대유도 가군에 넣고 나눈 몫의 n차 코호몰로지는 A 의 (n+1)차 코호몰로지와 같다. 몫의 단면을 식으로 적을 수 있으므로 모든 군에서 성립하고, 연결 준동형의 역도 첫 변수를 떼어 내는 식으로 적힌다. 유한군에서는 쌍대유도 가군에서 A 로 가는 전사의 핵으로 차수를 반대 방향으로 옮긴다.
requires: [group, g-module, coinduced-module-of-functions, long-exact-sequence-in-group-cohomology, cohomology-groups-of-a-group, induced-maps-in-group-cohomology, schreier-transversal, invariants-and-norm-map, homomorphism-through-a-quotient]
proof: full
sources:
  - ref: class-field-theory-lean
    loc: "Functors/UpDown.lean:8–30 (머리말), 62–89 (up, upSES, shortExact_upSES), 109–128 (δ_up_zero_epi, δ_up_isIso, δUpIso, δUpNatIso), 134–151 (epi_δ_up_zero_res, isIso_δ_up_res, δUpResIso), 160–168 (δUpRes), 180–186 (exact_δUpRes), 198–222 (down, downSES, shortExact_downSES), 267–281 (isIso_δ_down, isIso_δ_down_res, δDownIso, δDownResIso)"
    checked: original
    note: "A↑ 는 출처의 up M, A↓ 는 출처의 down M 에 해당한다. (2)와 (5), (6)의 연결 준동형이 동형이라는 것이 출처에 있다. 다른 점은 다음과 같다. 출처는 A 를 상수함수로 넣고 이 항목은 a 를 x 에서의 값이 xa 인 함수로 넣는다. 출처의 down 은 유한 받침 함수의 가군에서 값을 더하는 사상의 핵이고, 이 항목은 유한군에서 M_G(A) 의 사상 p 의 핵으로 적는다. 이 항목은 단면 s 의 식과 (3)의 역의 식을 코사슬로 적는다. (4)는 A↑ 를 만드는 군까지 G′ 으로 바꾸는 꼴이다. 출처의 δUpRes 는 G 로 만든 up M 을 군 준동형으로 제한한 채 M 에 대한 자연성을 적는다. (5)는 왼쪽 대표계가 있다는 것을 가정으로 둔다. (6)의 H¹(G, A↓) 의 식은 긴 완전열에서 이끌어 낸 것이다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.2절, Proposition 2.6 의 증명 p.17, Proposition 2.8 의 증명 p.18"
    checked: original
    note: "출처는 유한군의 테이트 코호몰로지에서 유도 사상을 정할 때 증강 아이디얼 I_G 와의 텐서곱으로 만든 짧은 완전열로 차수를 옮긴다. 이 항목의 (6)과 같은 방향의 이동이고, 이 항목은 텐서곱을 쓰지 않는다. Proposition 2.8 의 증명은 0 → M → ℤ[G] ⊗ M → J_G ⊗ M → 0 에서 r차와 r − 1차를 잇고 r 에 대한 귀납법을 쓴다. (2)와 같은 방향의 이동이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 [[group|군]]이고 $A$가 [[g-module|G-가군]]이라 하자. 몫 $A/B$와 $G$-준동형은 그 항목의 것이다. $M_G(A)$, $\operatorname{ev}_A$, $\iota_A$, $p_A$, $M_\varphi(w)$는 [[coinduced-module-of-functions|함수로 만든 쌍대유도 가군]]의 것이고, $G$-가군의 짧은 완전열, 들어올림 조건과 그 (다), 연결 준동형 $\delta^n$은 [[long-exact-sequence-in-group-cohomology|군 코호몰로지의 긴 완전열]]의 것이다. $Z^n$, $H^n$, $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이고, 맞는 쌍과 $H^n(\varphi, w)$는 [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 것이다.

**몫 $A^{\uparrow}$.** $A^{\uparrow} = M_G(A)/\iota_A(A)$로 쓰고, 표준 준동형 $M_G(A) \to A^{\uparrow}$를 $\pi_A$로 쓴다. 군을 밝혀야 하면 $A^{\uparrow G}$로 쓴다.

**핵 $A^{\downarrow}$.** $G$가 유한군일 때 $A^{\downarrow} = \operatorname{Ker} p_A$로 쓴다.

다음이 성립한다.

1. (단면이 있는 짧은 완전열)
   $$
   0 \to A \xrightarrow{\ \iota_A\ } M_G(A) \xrightarrow{\ \pi_A\ } A^{\uparrow} \to 0
   $$
   은 $G$-가군의 짧은 완전열이다. 원소 $\xi \in A^{\uparrow}$마다 $\pi_A(f) = \xi$이고 $f(e) = 0$인 $f \in M_G(A)$가 정확히 하나 있고($e$는 $G$의 항등원), 그것을 $s_A(\xi)$로 쓰면 모든 $f \in M_G(A)$에서 $s_A(\pi_A(f)) = f - \iota_A(f(e))$이다. $s_A : A^{\uparrow} \to M_G(A)$는 군 준동형이다. 따라서 이 짧은 완전열은 $G$가 무엇이든 (다)를 만족한다. (2)–(4)의 $\delta^n$은 이 짧은 완전열의 연결 준동형이다.
2. (차원 이동) $n \ge 1$이면
   $$
   \delta^n : H^n(G, A^{\uparrow}) \to H^{n+1}(G, A)
   $$
   는 동형사상이다. $\delta^0 : H^0(G, A^{\uparrow}) \to H^1(G, A)$는 전사이고 그 핵은 $H^0(G, M_G(A))$의 $\pi_{A*}$에 의한 상이다.
3. (역의 식) $n \ge 0$이고 $f \in Z^{n+1}(G, A)$라 하자. $F \in C^n(G, M_G(A))$를
   $$
   \begin{aligned}
   &F(g_1, \dots, g_n)(x) \\
   &\quad = f(x, g_1, \dots, g_n)
   \end{aligned}
   $$
   로 정하면 $\pi_A \circ F \in Z^n(G, A^{\uparrow})$이고 $\delta^n[\pi_A \circ F] = [f]$이다. $n = 0$이면 $F$는 $M_G(A)$의 원소 $f$이다.
4. (자연성) $\varphi : G' \to G$가 군 준동형이고 $A'$이 $G'$-가군이며 $(\varphi, w)$가 $(G, A)$에서 $(G', A')$으로의 맞는 쌍이라 하자. 군 준동형 $w^{\uparrow} : A^{\uparrow} \to A'^{\uparrow}$로서 $w^{\uparrow} \circ \pi_A = \pi_{A'} \circ M_\varphi(w)$인 것이 정확히 하나 있다. 여기서 $A'^{\uparrow}$는 $G'$으로 만든 것이다. $(\varphi, w^{\uparrow})$는 맞는 쌍이고, $G'$과 $A'$에 대한 (1)의 연결 준동형을 $\delta'^n$이라 하면 모든 정수 $n$에서
   $$
   \begin{aligned}
   &H^{n+1}(\varphi, w) \circ \delta^n \\
   &\quad = \delta'^n \circ H^n(\varphi, w^{\uparrow})
   \end{aligned}
   $$
   이다.
5. (부분군에서) $H$가 $G$의 부분군이고 $H$의 [[schreier-transversal|왼쪽 대표계]]가 있다고 하자. (1)의 짧은 완전열을 $H$-가군의 짧은 완전열로 보면 $H$에 대하여 (다)를 만족한다. 그 연결 준동형을 $\delta_H^n$이라 하면, $n \ge 1$일 때 $\delta_H^n : H^n(H, A^{\uparrow}) \to H^{n+1}(H, A)$는 동형사상이고, $\delta_H^0$은 전사이며 그 핵은 $H^0(H, M_G(A))$의 $\pi_{A*}$에 의한 상이다. 여기서 $A^{\uparrow}$는 $G$로 만든 것이다. $H$의 지표가 유한하면 왼쪽 대표계가 있다.
6. (반대 방향) $G$가 유한군이라 하고, 포함 함수를 $j_A : A^{\downarrow} \to M_G(A)$라 하자.
   $$
   0 \to A^{\downarrow} \xrightarrow{\ j_A\ } M_G(A) \xrightarrow{\ p_A\ } A \to 0
   $$
   은 $G$-가군의 짧은 완전열이다. $H$가 $G$의 부분군이면, 이것을 $H$-가군의 짧은 완전열로 본 것의 연결 준동형은 $n \ge 1$일 때 동형사상 $H^n(H, A) \to H^{n+1}(H, A^{\downarrow})$이다. 또 $H^1(G, A^{\downarrow}) \cong A^G/\operatorname{Nm}_G(A)$이다. $\operatorname{Nm}_G$는 [[invariants-and-norm-map|불변원과 노름 사상]]의 것이다.
:::

:::english
Let $G$ be a group and let $A$ be a $G$-module. Quotients $A/B$ and $G$-homomorphisms are those of the entry on $G$-modules. $M_G(A)$, $\operatorname{ev}_A$, $\iota_A$, $p_A$ and $M_\varphi(w)$ are those of the entry on the coinduced module of functions; short exact sequences of $G$-modules, the lifting condition with its part (c), and the connecting homomorphisms $\delta^n$ are those of the entry on the long exact sequence. $Z^n$, $H^n$ and $[f]$ are those of the entry on cohomology groups, and compatible pairs and $H^n(\varphi, w)$ are those of the entry on induced maps.

**The quotient $A^{\uparrow}$.** Write $A^{\uparrow} = M_G(A)/\iota_A(A)$ and write $\pi_A$ for the canonical homomorphism $M_G(A) \to A^{\uparrow}$. If the group has to be shown, write $A^{\uparrow G}$.

**The kernel $A^{\downarrow}$.** If $G$ is a finite group, write $A^{\downarrow} = \operatorname{Ker} p_A$.

The following hold.

1. (A short exact sequence with a section)
   $$
   0 \to A \xrightarrow{\ \iota_A\ } M_G(A) \xrightarrow{\ \pi_A\ } A^{\uparrow} \to 0
   $$
   is a short exact sequence of $G$-modules. For each $\xi \in A^{\uparrow}$ there is exactly one $f \in M_G(A)$ with $\pi_A(f) = \xi$ and $f(e) = 0$ ($e$ is the identity element of $G$); writing $s_A(\xi)$ for it, we have $s_A(\pi_A(f)) = f - \iota_A(f(e))$ for all $f \in M_G(A)$. The function $s_A : A^{\uparrow} \to M_G(A)$ is a group homomorphism. Hence this short exact sequence satisfies (c), whatever $G$ is. In (2)–(4), $\delta^n$ denotes the connecting homomorphisms of this short exact sequence.
2. (Dimension shifting) If $n \ge 1$, then
   $$
   \delta^n : H^n(G, A^{\uparrow}) \to H^{n+1}(G, A)
   $$
   is an isomorphism. The map $\delta^0 : H^0(G, A^{\uparrow}) \to H^1(G, A)$ is surjective and its kernel is the image of $H^0(G, M_G(A))$ under $\pi_{A*}$.
3. (A formula for the inverse) Let $n \ge 0$ and $f \in Z^{n+1}(G, A)$. If $F \in C^n(G, M_G(A))$ is defined by
   $$
   \begin{aligned}
   &F(g_1, \dots, g_n)(x) \\
   &\quad = f(x, g_1, \dots, g_n),
   \end{aligned}
   $$
   then $\pi_A \circ F \in Z^n(G, A^{\uparrow})$ and $\delta^n[\pi_A \circ F] = [f]$. For $n = 0$, $F$ is the element $f$ of $M_G(A)$.
4. (Naturality) Let $\varphi : G' \to G$ be a group homomorphism, let $A'$ be a $G'$-module and let $(\varphi, w)$ be a compatible pair from $(G, A)$ to $(G', A')$. There is exactly one group homomorphism $w^{\uparrow} : A^{\uparrow} \to A'^{\uparrow}$ with $w^{\uparrow} \circ \pi_A = \pi_{A'} \circ M_\varphi(w)$, where $A'^{\uparrow}$ is formed with $G'$. The pair $(\varphi, w^{\uparrow})$ is compatible, and if $\delta'^n$ are the connecting homomorphisms of (1) for $G'$ and $A'$, then for all integers $n$
   $$
   \begin{aligned}
   &H^{n+1}(\varphi, w) \circ \delta^n \\
   &\quad = \delta'^n \circ H^n(\varphi, w^{\uparrow}).
   \end{aligned}
   $$
5. (For a subgroup) Let $H$ be a subgroup of $G$ that has a left transversal. Regarded as a short exact sequence of $H$-modules, the sequence in (1) satisfies (c) for $H$. Let $\delta_H^n$ be its connecting homomorphisms. Then $\delta_H^n : H^n(H, A^{\uparrow}) \to H^{n+1}(H, A)$ is an isomorphism for $n \ge 1$, and $\delta_H^0$ is surjective with kernel the image of $H^0(H, M_G(A))$ under $\pi_{A*}$. Here $A^{\uparrow}$ is formed with $G$. If the index of $H$ is finite, then $H$ has a left transversal.
6. (The opposite direction) Let $G$ be a finite group and let $j_A : A^{\downarrow} \to M_G(A)$ be the inclusion.
   $$
   0 \to A^{\downarrow} \xrightarrow{\ j_A\ } M_G(A) \xrightarrow{\ p_A\ } A \to 0
   $$
   is a short exact sequence of $G$-modules. If $H$ is a subgroup of $G$, then for $n \ge 1$ the connecting homomorphism of this sequence, regarded as a short exact sequence of $H$-modules, is an isomorphism $H^n(H, A) \to H^{n+1}(H, A^{\downarrow})$. Moreover $H^1(G, A^{\downarrow}) \cong A^G/\operatorname{Nm}_G(A)$. Here $\operatorname{Nm}_G$ is that of the entry on invariants and the norm map.
:::

## 직관

긴 완전열의 가운데 가군이 $1$차부터 사라지면, 양 옆의 가군의 코호몰로지는 연결 준동형을 통해 한 차수 어긋난 채로 같습니다. 함수로 만든 쌍대유도 가군 $M_G(A)$가 그런 가운데 가군이고, $A$는 언제나 그 안에 들어갑니다. 그래서 $A$의 $(n+1)$차 문제를 다른 가군 $A^{\uparrow}$의 $n$차 문제로 바꿀 수 있습니다. 차수를 하나 낮추는 대신 가군이 커집니다.

(3)은 이 이동이 실제로 하는 일을 보여 줍니다. $(n+1)$개의 변수를 받는 함수 $f$에서 첫 변수를 따로 떼어 "$G$ 위의 함수를 값으로 갖는, 변수가 $n$개인 함수"로 읽는 것입니다. 값의 자리를 $G$만큼 늘려 놓았기 때문에 변수 하나를 그 자리로 옮길 수 있습니다.

이 이동은 증명의 방법으로 쓰입니다. 모든 $G$-가군에 대한 진술을 $1$차에서 보인 다음, $A$의 $(n+1)$차를 $A^{\uparrow}$의 $n$차로 옮겨 차수에 대한 귀납법을 쓰는 것입니다. 이때 귀납 가정은 하나의 가군이 아니라 모든 $G$-가군에 대한 것이어야 합니다.

## 증명

:::idea
$M_G(A)$의 $1$차부터의 코호몰로지가 $\{0\}$이라는 것을 긴 완전열에 넣는다. 긴 완전열을 쓰려면 들어올림 조건이 필요한데, $A^{\uparrow}$의 원소마다 $e$에서의 값이 $0$인 대표가 하나뿐이므로 고르는 일 없이 단면이 정해진다.
:::

:::hint
$f$와 $f - \iota_A(a)$는 $A^{\uparrow}$에서 같은 원소를 준다. $e$에서의 값이 $0$이 되게 하려면 $a$는 무엇이어야 하는가?
:::

:::hint
(3)에서 $d^nF$의 $x$에서의 값을 $(d^{n+1}f)(x, g_1, \dots, g_{n+1})$과 비교한다.
:::

:::proof
**(1)** 함수로 만든 쌍대유도 가군의 (6)의 (i)에 의해 $\iota_A$는 단사인 $G$-준동형이다. G-가군의 (3)에 의해 $\iota_A(A)$는 $G$-부분가군이고 $\pi_A$는 핵이 $\iota_A(A)$인 전사 $G$-준동형이다. 따라서 $G$-가군의 짧은 완전열이다.

$\xi = \pi_A(f)$라 하자. $\iota_A(f(e))(e) = f(e)$이므로 $f - \iota_A(f(e))$는 $e$에서의 값이 $0$이고, $\pi_A$에 의한 값은 $\xi$이다. $f_1$, $f_2$가 $\pi_A(f_1) = \pi_A(f_2) = \xi$이고 $e$에서의 값이 $0$이면, $f_1 - f_2 = \iota_A(a)$인 $a \in A$가 있고 $a = \iota_A(a)(e) = 0$이므로 $f_1 = f_2$이다. 따라서 $s_A$가 정해지고 $s_A(\pi_A(f)) = f - \iota_A(f(e))$이다. $e$에서의 값이 $0$인 두 함수의 합은 $e$에서의 값이 $0$이므로 $s_A$는 준동형이다. $\pi_A \circ s_A$는 항등함수이므로 (다)가 성립한다.

**(2)** 함수로 만든 쌍대유도 가군의 (3)에 의해 $n \ge 1$이면 $H^n(G, M_G(A))$와 $H^{n+1}(G, M_G(A))$가 $\{0\}$이다. 따라서 군 코호몰로지의 긴 완전열의 (6)의 (ii)에 의해 $\delta^n$은 동형사상이다. $H^1(G, M_G(A)) = \{0\}$이므로 그 (6)의 (i)에 의해 $\delta^0$은 전사이고, 그 (3)에 의해 핵은 $\pi_{A*}$의 상이다.

**(3)** $g_1, \dots, g_{n+1}, x \in G$라 하자. $(g_1F(g_2, \dots, g_{n+1}))(x) = f(xg_1, g_2, \dots, g_{n+1})$이므로
$$
\begin{aligned}
&(d^nF)(g_1, \dots, g_{n+1})(x) \\
&\ = f(xg_1, g_2, \dots, g_{n+1}) \\
&\quad + \sum_{i=1}^{n} (-1)^i \\
&\qquad\quad f(x, \dots, g_ig_{i+1}, \dots) \\
&\quad + (-1)^{n+1} f(x, g_1, \dots, g_n)
\end{aligned}
$$
이다. $(d^{n+1}f)(x, g_1, \dots, g_{n+1})$을 정의대로 펼치면 첫 항이 $x f(g_1, \dots, g_{n+1})$이고, 나머지 항은 위의 오른쪽의 항들과 부호만 반대이다. $d^{n+1}f = 0$이므로
$$
\begin{aligned}
&(d^nF)(g_1, \dots, g_{n+1})(x) \\
&\quad = x\,f(g_1, \dots, g_{n+1}),
\end{aligned}
$$
곧 $d^nF = \iota_A \circ f$이다. $\pi_A$는 $G$-준동형이므로 군 코호몰로지의 유도 사상의 (1)과 (5)에 의해 $d^n(\pi_A \circ F) = \pi_A \circ d^nF = \pi_A \circ \iota_A \circ f = 0$이다. 따라서 $\pi_A \circ F \in Z^n(G, A^{\uparrow})$이고, 군 코호몰로지의 긴 완전열의 (2)를 $\pi_A \circ F$, 그 들어올림 $F$와 $k = f$에 쓰면 $\delta^n[\pi_A \circ F] = [f]$이다.

**(4)** 함수로 만든 쌍대유도 가군의 (6)의 (iii)에 의해 $M_\varphi(w) \circ \iota_A = \iota_{A'} \circ w$이므로 $M_\varphi(w)(\iota_A(A)) \subseteq \iota_{A'}(A')$이다. [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (4)에 의해 $w^{\uparrow} \circ \pi_A = \pi_{A'} \circ M_\varphi(w)$인 함수 $w^{\uparrow}$가 정확히 하나 있고 준동형이다. $(\varphi, M_\varphi(w))$가 맞는 쌍이므로 $g' \in G'$, $f \in M_G(A)$에서
$$
\begin{aligned}
&w^{\uparrow}(\varphi(g')\pi_A(f)) \\
&\quad = \pi_{A'}\bigl(M_\varphi(w)(\varphi(g')f)\bigr) \\
&\quad = g'\,\pi_{A'}\bigl(M_\varphi(w)(f)\bigr) \\
&\quad = g'\,w^{\uparrow}(\pi_A(f))
\end{aligned}
$$
이다. 곧 $(\varphi, w^{\uparrow})$는 맞는 쌍이다. (1)에 의해 두 짧은 완전열이 모두 (다)를 만족하므로 군 코호몰로지의 긴 완전열의 (5)를 $\alpha = w$, $\beta = M_\varphi(w)$, $\gamma = w^{\uparrow}$에 쓰면 주어진 등식이 된다.

**(5)** (1)에 의해 (다)가 성립하므로, 군 코호몰로지의 긴 완전열의 (7)을 포함 함수 $H \to G$에 쓰면 앞 문장이 나온다. $s_A$가 그대로 (다)의 함수이다. 함수로 만든 쌍대유도 가군의 (4)에 의해 $n \ge 1$이면 $H^n(H, M_G(A)) = \{0\}$이므로 (2)의 증명을 $H$에 그대로 쓸 수 있다. 마지막 문장은 [[schreier-transversal|슈라이어 대표계]]의 (1)의 (vi)이다.

**(6)** 함수로 만든 쌍대유도 가군의 (7)에 의해 $p_A$는 전사인 $G$-준동형이므로, G-가군의 (3)과 $A^{\downarrow} = \operatorname{Ker} p_A$에 의해 $G$-가군의 짧은 완전열이다. $H$를 $G$의 부분군이라 하자. $H$는 유한군이므로 이 열을 $H$-가군의 짧은 완전열로 본 것은 (가)를 만족한다. $G/H$는 유한집합이므로 $H$의 지표는 유한하고, 함수로 만든 쌍대유도 가군의 (4)에 의해 $n \ge 1$이면 $H^n(H, M_G(A)) = \{0\}$이다. 따라서 군 코호몰로지의 긴 완전열의 (6)의 (ii)에 의해 $n \ge 1$에서 연결 준동형은 동형사상이다.

$H = G$, $n = 0$에서 그 (6)의 (i)을 쓰면 $H^1(G, A^{\downarrow}) \cong H^0(G, A)/p_{A*}(H^0(G, M_G(A)))$이다. 군의 코호몰로지 군의 (2)의 동형사상으로 $H^0(G, A)$를 $A^G$로 옮기면 $p_{A*}$의 상은 $p_A(M_G(A)^G)$이다. 함수로 만든 쌍대유도 가군의 (2)에 의해 $M_G(A)$의 불변원은 상수함수이고, 그 (7)에 의해 값이 $a$뿐인 함수에서 $p_A$의 값은 $\operatorname{Nm}_G(a)$이다. 따라서 $p_A(M_G(A)^G) = \operatorname{Nm}_G(A)$이다.
:::

## 예시와 반례

:::example[원소가 둘인 군의 정수 계수 코호몰로지]
$G = \{e, \sigma\}$라 하고, 자명한 $G$-가군 $\mathbb{Z}$를 $\mathbb{Z}_+$, $\sigma a = -a$인 $G$-가군 $\mathbb{Z}$를 $\mathbb{Z}_-$로 씁시다. $M_G(\mathbb{Z})$의 원소를 $(f(e), f(\sigma)) = (a, b)$로 적으면 $\sigma(a, b) = (b, a)$입니다.

$A = \mathbb{Z}_+$이면 $\iota_A(a) = (a, a)$이고, $(a, b)$를 $b - a$로 보내는 함수가 $A^{\uparrow}$에서 $\mathbb{Z}_-$로의 $G$-동형사상을 줍니다. $A = \mathbb{Z}_-$이면 $\iota_A(a) = (a, -a)$이고, $(a, b)$를 $a + b$로 보내는 함수가 $A^{\uparrow}$에서 $\mathbb{Z}_+$로의 $G$-동형사상을 줍니다. 따라서 (2)에 의해 $n \ge 1$이면
$$
\begin{aligned}
H^{n+1}(G, \mathbb{Z}_+) &\cong H^n(G, \mathbb{Z}_-), \\
H^{n+1}(G, \mathbb{Z}_-) &\cong H^n(G, \mathbb{Z}_+)
\end{aligned}
$$
입니다. $H^1(G, \mathbb{Z}_+) = \{0\}$이고 $H^1(G, \mathbb{Z}_-) \cong \mathbb{Z}/2\mathbb{Z}$이므로, $H^n(G, \mathbb{Z}_+)$는 $n = 1, 2, 3, 4, \dots$에서 차례로 원소가 $1, 2, 1, 2, \dots$개입니다.
:::

:::example[핵으로 옮기기]
같은 $G$와 $A = \mathbb{Z}_+$에서 $p_A(a, b) = a + b$이므로 $A^{\downarrow} = \{(a, -a) : a \in \mathbb{Z}\}$이고, 이것은 $\mathbb{Z}_-$와 $G$-동형입니다. $\operatorname{Nm}_G(a) = 2a$이므로 (6)에 의해 $H^1(G, \mathbb{Z}_-) \cong \mathbb{Z}/2\mathbb{Z}$입니다.
:::

:::counterexample[0차에서는 단사가 아닐 수 있다]
(2)의 $\delta^0$은 동형사상이 아닐 수 있습니다. 앞의 $A = \mathbb{Z}_-$에서 $A^{\uparrow}$는 $\mathbb{Z}_+$와 $G$-동형이므로 $H^0(G, A^{\uparrow}) \cong \mathbb{Z}$는 무한집합이지만 $H^1(G, A)$는 원소가 둘입니다.
:::

:::counterexample[단면이 G-준동형인 것은 아니다]
(1)의 $s_A$는 군 준동형이지만 $G$-준동형이 아닐 수 있습니다. $A = \mathbb{Z}_+$에서 $s_A(\pi_A(a, b)) = (0, b - a)$입니다. $\sigma$를 작용하면 $(b - a, 0)$이고, $a \ne b$이면 $e$에서의 값이 $0$이 아니므로 $s_A$의 값이 아닙니다.
:::

## 확인 질문

:::check[모든 $G$-가군 $A$에서 $H^2(G, A) = \{0\}$이면, 모든 $G$-가군 $A$에서 $H^3(G, A)$는 무엇인가?]
$\{0\}$입니다. (2)에 의해 $H^3(G, A) \cong H^2(G, A^{\uparrow})$이고, $A^{\uparrow}$도 $G$-가군입니다. 하나의 $A$에서만 $H^2(G, A) = \{0\}$이라는 것으로는 이렇게 말할 수 없습니다.
:::

:::check[$G = \{e\}$이면 $A^{\uparrow}$는 무엇인가?]
원소가 하나인 가군입니다. $M_G(A)$의 원소는 $e$에서의 값 하나로 정해지므로 $\iota_A$가 전사입니다. (2)는 이때 $n \ge 1$에서 $H^{n+1}(\{e\}, A) = \{0\}$이라는 것입니다.
:::
