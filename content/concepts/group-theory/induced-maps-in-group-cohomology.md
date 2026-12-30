---
title: 군 코호몰로지의 유도 사상
title_en: Induced Maps in Group Cohomology
aliases: [맞는 쌍, 군과 가군의 맞는 쌍, 코호몰로지의 유도 사상, 군 코호몰로지의 함자성, compatible pair, induced map on cohomology, functoriality of group cohomology]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 군 준동형 φ 가 G′ 에서 G 로, 아벨군의 준동형 u 가 G-가군 A 에서 G′-가군 A′ 으로 가고 작용과 맞으면, 코사슬에 φ 를 먼저 하고 u 를 나중에 하는 것이 코호몰로지 군 사이의 준동형을 준다. 이 준동형은 항등과 합성을 보존하고 u 에 대해 덧셈을 보존한다. 계수만 바꾸는 사상과 군만 바꾸는 사상이 그 특별한 경우이다.
requires: [group, g-module, group-cochain-complex, cohomology-groups-of-a-group, chain-map-and-induced-map, finite-sums-in-a-ring, group-isomorphism]
proof: full
sources:
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/Functoriality.lean:48–59 (cochainsMap), 61–76 (cochainsMap_id, cochainsMap_comp), 154–162 (map_id, map_comp), 170–179 (map_eq_zero), 181–196 (mapIso)"
    checked: original
    note: "출처의 cochainsMap 은 군 준동형 f : G → H 와 표현의 사상 φ : Res(f)(A) → B 에 대하여 x : Hⁿ → A 를 g 에서의 값이 φ(x(f ∘ g)) 인 함수로 보낸다. 이 항목의 (φ, u) 와 같고 글자가 다르다. (2)와 (4)에 해당하는 것이 map_id, map_comp, mapIso 이다. map_eq_zero 는 자명한 준동형이 0 이 아닌 차수에서 유도하는 사상이 0 이라는 것으로, 첫째 확인 질문의 내용이다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.2절 Restriction, Inflation, Corestriction, Proposition 2.6 과 그 뒤 p.17"
    checked: original
    note: "출처는 α : G′ → G 와 β : M → M′ 이 β(α(g′) · m) = g′ · β(m) 을 만족할 때 코사슬 ϕ 를 β ∘ ϕ ∘ αⁿ 으로 보내는 사상이 코경계 사상과 교환된다고 적고, 확인은 적지 않는다. (1)이 그 확인이다. 출처는 이 사상을 테이트 코호몰로지의 모든 차수로 넓히고 그것으로 제한과 팽창을 정하는데, 이 항목은 테이트 코호몰로지를 다루지 않는다."
  - ref: hatui-singla-projective-representations
    loc: "1.1절 1.1.1, 1.1.2소절 p.6"
    checked: original
    note: "출처는 2차 코호몰로지에서 제한 사상을 코사이클을 부분군의 원소에만 제한한 것으로, 팽창 사상을 β(g₁N, g₂N) 으로 정한다. 앞의 것은 예시 '부분군의 원소에만 제한하기'의 n = 2 인 경우와 같고, 뒤의 것은 (6)을 몫군으로의 표준 준동형에 쓴 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$, $G'$, $G''$이 [[group|군]]이고 $A$가 [[g-module|G-가군]], $A'$이 $G'$-가군, $A''$이 $G''$-가군이라 하자. $G$-준동형과 당긴 가군 $\varphi^*A$는 G-가군의 것이고, 코사슬 $C^n(G, A)$, $d^n$, 사슬 복합체 $C(G, A)$는 [[group-cochain-complex|군의 코사슬 복합체]]의 것이며, $H^n(G, A)$와 코호몰로지류 $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이다. 사슬 사상과 유도 사상은 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것이다.

**맞는 쌍.** $\varphi : G' \to G$와 $u : A \to A'$이 군 준동형이고 모든 $g' \in G'$, $a \in A$에서
$$
u(\varphi(g')\,a) = g'\,u(a)
$$
이면 $(\varphi, u)$를 $(G, A)$에서 $(G', A')$으로의 **맞는 쌍**(compatible pair)이라 한다. 두 화살표의 방향은 반대이다. $(\varphi, u)$가 맞는 쌍인 것은 정확히 $u : \varphi^*A \to A'$이 $G'$-준동형일 때이다.

**코사슬에 하는 일.** $(\varphi, u)$가 맞는 쌍이고 $n \ge 0$인 정수일 때, $f \in C^n(G, A)$에 대하여 $(\varphi, u)^nf \in C^n(G', A')$을 모든 $(g_1', \dots, g_n') \in G'^n$에서
$$
\begin{aligned}
&\bigl((\varphi, u)^nf\bigr)(g_1', \dots, g_n') \\
&\quad = u\bigl(f(\varphi(g_1'), \dots, \varphi(g_n'))\bigr)
\end{aligned}
$$
으로 정한다. $n < 0$이면 $(\varphi, u)^n$은 값이 $0$뿐인 함수이다.

다음이 성립한다. $(\varphi, u)$는 $(G, A)$에서 $(G', A')$으로의 맞는 쌍이고 $n$은 정수이다.

1. (유도 사상) $(\varphi, u)^n$은 군 준동형이고 $d^n_{G',A'} \circ (\varphi, u)^n = (\varphi, u)^{n+1} \circ d^n_{G,A}$이다. 곧 정수 $p$마다 $(\varphi, u)^{-p}$를 놓은 것은 사슬 사상 $C(G, A) \to C(G', A')$이다. 따라서 각 $f \in Z^n(G, A)$에서 $[f]$를 $[(\varphi, u)^nf]$로 보내는 군 준동형
   $$
   \begin{aligned}
   &H^n(\varphi, u) : \\
   &\quad H^n(G, A) \to H^n(G', A')
   \end{aligned}
   $$
   이 정확히 하나 있다. $n = 0$이면 $(\varphi, u)^0a = u(a)$이고, $u(A^G) \subseteq A'^{G'}$이며 $H^0(\varphi, u)$는 $[a]$를 $[u(a)]$로 보낸다.
2. (항등과 합성) $(i_G, i_A)$는 맞는 쌍이고 $H^n(i_G, i_A)$는 항등함수이다. $(\varphi', u')$이 $(G', A')$에서 $(G'', A'')$으로의 맞는 쌍이면 $(\varphi \circ \varphi', u' \circ u)$는 $(G, A)$에서 $(G'', A'')$으로의 맞는 쌍이고
   $$
   \begin{aligned}
   &H^n(\varphi \circ \varphi', u' \circ u) \\
   &\quad = H^n(\varphi', u') \circ H^n(\varphi, u)
   \end{aligned}
   $$
   이다.
3. ($u$에 대한 덧셈) $(\varphi, v)$도 $(G, A)$에서 $(G', A')$으로의 맞는 쌍이면 $(\varphi, u + v)$도 맞는 쌍이고 $H^n(\varphi, u + v) = H^n(\varphi, u) + H^n(\varphi, v)$이다. $q$가 정수이고 $qu$가 각 $a$를 $q \cdot u(a)$로 보내는 함수이면 $(\varphi, qu)$는 맞는 쌍이고 $H^n(\varphi, qu) = q\,H^n(\varphi, u)$이다.
4. (동형) $\varphi$와 $u$가 모두 전단사이면 $(\varphi^{-1}, u^{-1})$은 $(G', A')$에서 $(G, A)$로의 맞는 쌍이고, $H^n(\varphi, u)$는 동형사상이며 그 역함수는 $H^n(\varphi^{-1}, u^{-1})$이다.
5. (계수를 바꾸기) $B$가 $G$-가군이고 $w : A \to B$가 $G$-준동형이면 $(i_G, w)$는 맞는 쌍이다. $H^n(i_G, w) : H^n(G, A) \to H^n(G, B)$를 $w_*$로 쓴다. 곧 $w_*[f] = [w \circ f]$이다.
6. (군을 바꾸기) $\varphi : G' \to G$가 군 준동형이면 $(\varphi, i_A)$는 $(G, A)$에서 $(G', \varphi^*A)$로의 맞는 쌍이다. $H^n(\varphi, i_A) : H^n(G, A) \to H^n(G', \varphi^*A)$를 $\varphi^*$로 쓴다. $(\varphi, u)$가 맞는 쌍이면 $u : \varphi^*A \to A'$의 $u_*$에 대하여 $H^n(\varphi, u) = u_* \circ \varphi^*$이다. $w : A \to B$가 $G$-준동형이면 $\varphi^* \circ w_* = w_* \circ \varphi^*$이고, 오른쪽의 $w$는 $G'$-준동형 $\varphi^*A \to \varphi^*B$이다.
:::

:::english
Let $G$, $G'$, $G''$ be groups, $A$ a $G$-module, $A'$ a $G'$-module and $A''$ a $G''$-module. $G$-homomorphisms and pulled back modules $\varphi^*A$ are those of the entry on $G$-modules; the cochains $C^n(G, A)$, $d^n$ and the chain complex $C(G, A)$ are those of the entry on the cochain complex of a group; $H^n(G, A)$ and cohomology classes $[f]$ are those of the entry on cohomology groups. Chain maps and induced maps are those of the entry on chain maps.

**Compatible pairs.** If $\varphi : G' \to G$ and $u : A \to A'$ are group homomorphisms with
$$
u(\varphi(g')\,a) = g'\,u(a)
$$
for all $g' \in G'$, $a \in A$, then $(\varphi, u)$ is called a **compatible pair** from $(G, A)$ to $(G', A')$. The two arrows point in opposite directions. $(\varphi, u)$ is a compatible pair exactly when $u : \varphi^*A \to A'$ is a $G'$-homomorphism.

**Effect on cochains.** If $(\varphi, u)$ is a compatible pair, $n \ge 0$ is an integer and $f \in C^n(G, A)$, we define $(\varphi, u)^nf \in C^n(G', A')$ by
$$
\begin{aligned}
&\bigl((\varphi, u)^nf\bigr)(g_1', \dots, g_n') \\
&\quad = u\bigl(f(\varphi(g_1'), \dots, \varphi(g_n'))\bigr)
\end{aligned}
$$
for all $(g_1', \dots, g_n') \in G'^n$. For $n < 0$, $(\varphi, u)^n$ is the function whose only value is $0$.

The following hold, where $(\varphi, u)$ is a compatible pair from $(G, A)$ to $(G', A')$ and $n$ is an integer.

1. (Induced maps) $(\varphi, u)^n$ is a group homomorphism and $d^n_{G',A'} \circ (\varphi, u)^n = (\varphi, u)^{n+1} \circ d^n_{G,A}$. That is, placing $(\varphi, u)^{-p}$ at each integer $p$ gives a chain map $C(G, A) \to C(G', A')$. Hence there is exactly one group homomorphism
   $$
   \begin{aligned}
   &H^n(\varphi, u) : \\
   &\quad H^n(G, A) \to H^n(G', A')
   \end{aligned}
   $$
   sending $[f]$ to $[(\varphi, u)^nf]$ for each $f \in Z^n(G, A)$. For $n = 0$ we have $(\varphi, u)^0a = u(a)$ and $u(A^G) \subseteq A'^{G'}$, and $H^0(\varphi, u)$ sends $[a]$ to $[u(a)]$.
2. (Identity and composition) $(i_G, i_A)$ is a compatible pair and $H^n(i_G, i_A)$ is the identity map. If $(\varphi', u')$ is a compatible pair from $(G', A')$ to $(G'', A'')$, then $(\varphi \circ \varphi', u' \circ u)$ is a compatible pair from $(G, A)$ to $(G'', A'')$ and
   $$
   \begin{aligned}
   &H^n(\varphi \circ \varphi', u' \circ u) \\
   &\quad = H^n(\varphi', u') \circ H^n(\varphi, u).
   \end{aligned}
   $$
3. (Additivity in $u$) If $(\varphi, v)$ is also a compatible pair from $(G, A)$ to $(G', A')$, then so is $(\varphi, u + v)$, and $H^n(\varphi, u + v) = H^n(\varphi, u) + H^n(\varphi, v)$. If $q$ is an integer and $qu$ is the function sending each $a$ to $q \cdot u(a)$, then $(\varphi, qu)$ is a compatible pair and $H^n(\varphi, qu) = q\,H^n(\varphi, u)$.
4. (Isomorphisms) If $\varphi$ and $u$ are both bijective, then $(\varphi^{-1}, u^{-1})$ is a compatible pair from $(G', A')$ to $(G, A)$, and $H^n(\varphi, u)$ is an isomorphism with inverse $H^n(\varphi^{-1}, u^{-1})$.
5. (Changing coefficients) If $B$ is a $G$-module and $w : A \to B$ is a $G$-homomorphism, then $(i_G, w)$ is a compatible pair. We write $w_*$ for $H^n(i_G, w) : H^n(G, A) \to H^n(G, B)$. That is, $w_*[f] = [w \circ f]$.
6. (Changing the group) If $\varphi : G' \to G$ is a group homomorphism, then $(\varphi, i_A)$ is a compatible pair from $(G, A)$ to $(G', \varphi^*A)$. We write $\varphi^*$ for $H^n(\varphi, i_A) : H^n(G, A) \to H^n(G', \varphi^*A)$. If $(\varphi, u)$ is a compatible pair, then $H^n(\varphi, u) = u_* \circ \varphi^*$, where $u_*$ is that of $u : \varphi^*A \to A'$. If $w : A \to B$ is a $G$-homomorphism, then $\varphi^* \circ w_* = w_* \circ \varphi^*$, where $w$ on the right is the $G'$-homomorphism $\varphi^*A \to \varphi^*B$.
:::

## 직관

코사슬은 $G$의 원소의 열을 넣으면 $A$의 원소가 나오는 함수입니다. 함수를 바꾸는 자연스러운 방법은 넣기 전에 무엇을 하거나 나온 뒤에 무엇을 하는 것입니다. $G'$의 원소를 $\varphi$로 $G$에 옮겨서 넣고, 나온 값을 $u$로 $A'$에 옮기면 $G'$의 $A'$ 값 코사슬이 됩니다. 그래서 군 쪽 화살표는 $G'$에서 $G$로, 가군 쪽 화살표는 $A$에서 $A'$으로 갑니다.

이렇게 바꾼 것이 코경계 사상과 어울리려면 조건이 하나 필요합니다. $d^n$의 식에서 작용이 나오는 자리는 첫 항 $g_1f(g_2, \dots, g_{n+1})$뿐이고, 그 자리에서 필요한 것이 맞는 쌍의 등식입니다. 나머지 항에서는 $\varphi$가 곱을 보존한다는 것과 $u$가 덧셈을 보존한다는 것이면 됩니다.

(5)와 (6)은 한쪽만 바꾸는 경우이고, 일반의 경우는 군을 먼저 바꾼 다음 계수를 바꾸는 것으로 나뉩니다. 부분군 $H$의 포함 함수에 (6)을 쓰면 코사슬을 $H$의 원소에만 제한하는 일이 됩니다.

## 증명

:::idea
$(\varphi, u)^n$이 코경계 사상과 바꿔 쓸 수 있음을 항마다 확인한다. 그다음은 사슬 사상의 일반론을 번호만 바꾸어 읽는다.
:::

:::hint
$n \ge 0$일 때 $u\bigl(\varphi(g_1')\,f(\varphi(g_2'), \dots)\bigr)$에 맞는 쌍의 등식을 쓰고, 가운데 항에서는 $\varphi(g_i'g_{i+1}') = \varphi(g_i')\varphi(g_{i+1}')$을 쓴다.
:::

:::proof
**정의에서 말한 것.** $\varphi^*A$에서 $g'$이 $a$를 보내는 값은 $\varphi(g')a$이므로, $u$가 군 준동형일 때 맞는 쌍의 등식은 $u : \varphi^*A \to A'$이 $G'$-준동형이라는 조건과 같은 식이다.

**(1)** $n < 0$이면 $(\varphi, u)^n$은 영 준동형이고, $d^n$도 영 준동형이며 $(\varphi, u)^{n+1}(0) = 0$이므로 등식이 성립한다. $n \ge 0$이라 하자. $u$가 군 준동형이므로 $(\varphi, u)^n(f_1 + f_2) = (\varphi, u)^nf_1 + (\varphi, u)^nf_2$이다. $f \in C^n(G, A)$와 $(g_1', \dots, g_{n+1}') \in G'^{n+1}$에 대하여 $g_i = \varphi(g_i')$이라 하자. $\varphi(g_i'g_{i+1}') = g_ig_{i+1}$이고, 맞는 쌍의 등식에 의해 $g_1'\,u(b) = u(g_1b)$이므로
$$
\begin{aligned}
&\bigl(d^n_{G',A'}(\varphi, u)^nf\bigr) \\
&\quad (g_1', \dots, g_{n+1}') \\
&= g_1'\,u\bigl(f(g_2, \dots, g_{n+1})\bigr) \\
&\quad + \sum_{i=1}^{n} (-1)^i
  u\bigl(f(\dots, g_ig_{i+1}, \dots)\bigr) \\
&\quad + (-1)^{n+1} u\bigl(f(g_1, \dots, g_n)\bigr) \\
&= u\bigl((d^n_{G,A}f)(g_1, \dots, g_{n+1})\bigr)
\end{aligned}
$$
이다. 끝의 등호에서 $u$가 군 준동형이라는 것과 환의 유한 합의 (7)을 썼다([[finite-sums-in-a-ring|환의 유한 합]]). 끝의 값은 $(\varphi, u)^{n+1}(d^n_{G,A}f)$의 값이다.

$p = -n$으로 읽으면 이것이 사슬 사상의 조건이다. 사슬 사상과 유도 사상의 (2)를 $p = -n$에 쓰면 $H^n(\varphi, u)$를 얻는다. $n = 0$이면 $(\varphi, u)^0a$는 빈 열에서의 값이 $u(a)$인 $0$-코사슬이다. 군의 코호몰로지 군의 (2)에 의해 $Z^0(G, A) = A^G$이고 $Z^0(G', A') = A'^{G'}$이므로, 사슬 사상과 유도 사상의 (1)에 의해 $u(A^G) \subseteq A'^{G'}$이다.

**(2)** $i_A(i_G(g)a) = ga = g\,i_A(a)$이고 $(i_G, i_A)^nf = f$이다. $g'' \in G''$, $a \in A$이면
$$
\begin{aligned}
&u'\bigl(u(\varphi(\varphi'(g''))a)\bigr) \\
&\quad = u'\bigl(\varphi'(g'')\,u(a)\bigr) \\
&\quad = g''\,u'(u(a))
\end{aligned}
$$
이므로 $(\varphi \circ \varphi', u' \circ u)$는 맞는 쌍이다. 값을 견주면 $(\varphi \circ \varphi', u' \circ u)^n = (\varphi', u')^n \circ (\varphi, u)^n$이다. 사슬 사상과 유도 사상의 (3)에 의해 두 주장이 나온다.

**(3)** $A'$이 아벨군이므로 $u + v$와 $qu$는 군 준동형이고,
$$
\begin{aligned}
&u(\varphi(g')a) + v(\varphi(g')a) \\
&\quad = g'\bigl(u(a) + v(a)\bigr), \\
&q \cdot u(\varphi(g')a) = g'\bigl(q \cdot u(a)\bigr)
\end{aligned}
$$
이다($G$-가군의 (2)). 값을 견주면 $(\varphi, u + v)^n = (\varphi, u)^n + (\varphi, v)^n$이고 $(\varphi, qu)^n = q\,(\varphi, u)^n$이다. 사슬 사상과 유도 사상의 (4)의 (ii)를 $R = \mathbb{Z}$에 쓴다.

**(4)** [[group-isomorphism|군의 동형]]의 (1)에 의해 $\varphi^{-1}$과 $u^{-1}$은 군 준동형이다. $g \in G$, $a' \in A'$에 대하여 $g' = \varphi^{-1}(g)$, $a = u^{-1}(a')$이라 하면 $g'a' = g'\,u(a) = u(\varphi(g')a) = u(ga)$이므로 $u^{-1}(\varphi^{-1}(g)a') = g\,u^{-1}(a')$이다. 따라서 $(\varphi^{-1}, u^{-1})$은 맞는 쌍이다. (2)에 의해 $H^n(\varphi^{-1}, u^{-1}) \circ H^n(\varphi, u) = H^n(\varphi \circ \varphi^{-1}, u^{-1} \circ u) = H^n(i_G, i_A)$는 항등함수이고, $H^n(\varphi, u) \circ H^n(\varphi^{-1}, u^{-1}) = H^n(\varphi^{-1} \circ \varphi, u \circ u^{-1}) = H^n(i_{G'}, i_{A'})$도 항등함수이다.

**(5)** $w(i_G(g)a) = w(ga) = g\,w(a)$이고, $n \ge 0$일 때 $(i_G, w)^nf = w \circ f$이다.

**(6)** $i_A(\varphi(g')a) = \varphi(g')a$이고, 이것은 $\varphi^*A$에서 $g'$이 $a$를 보내는 값이다. $(\varphi, u)$가 맞는 쌍이면 $(\varphi, i_A)$와 $(i_{G'}, u)$에 (2)를 써서 $u_* \circ \varphi^* = H^n(\varphi \circ i_{G'}, u \circ i_A) = H^n(\varphi, u)$이다. $w : A \to B$가 $G$-준동형이면 $G$-가군의 (6)에 의해 $w : \varphi^*A \to \varphi^*B$는 $G'$-준동형이고, (2)에 의해 $\varphi^* \circ w_* = H^n(i_G \circ \varphi, i_B \circ w) = H^n(\varphi, w)$이며, 방금 보인 것에 의해 이것은 $w_* \circ \varphi^*$이다.
:::

## 예시와 반례

:::example[정수를 법 2 로 줄이기]
$G = \{e, \sigma\}$가 원소가 둘인 군이고 $\mathbb{Z}$에 $\sigma a = -a$로 작용한다고 합시다. 표준 준동형 $w : \mathbb{Z} \to \mathbb{Z}/2\mathbb{Z}$는 $G$-준동형이고, $\mathbb{Z}/2\mathbb{Z}$의 작용은 자명합니다. [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 예 '원소가 둘인 군과 정수'에서 본 대로 $H^1(G, \mathbb{Z})$의 $0$이 아닌 원소는 $f(e) = 0$, $f(\sigma) = 1$인 $f$의 류입니다. $w_*[f] = [w \circ f]$이고 $w \circ f$는 $\sigma$에서 값이 $1 + 2\mathbb{Z}$입니다. 작용이 자명한 $\mathbb{Z}/2\mathbb{Z}$에서는 $1$-코경계가 $0$뿐이므로 $w_*[f] \ne 0$이고, $w_* : H^1(G, \mathbb{Z}) \to H^1(G, \mathbb{Z}/2\mathbb{Z})$는 단사입니다.
:::

:::example[부분군의 원소에만 제한하기]
$H$가 $G$의 부분군이고 $\iota : H \to G$가 포함 함수이면, $A$를 $H$-가군으로 본 것이 $\iota^*A$이고 $\iota^* : H^n(G, A) \to H^n(H, A)$는 $[f]$를 $f$를 $H$의 원소의 열에만 제한한 것의 류로 보냅니다. $n = 0$이면 $A^G$의 원소를 $A^H$의 원소로 보는 포함입니다. $H = \{e\}$이고 $n \ge 1$이면 군의 코호몰로지 군의 (3)에 의해 $H^n(H, A) = \{0\}$이므로 $\iota^*$는 영 준동형입니다.
:::

:::counterexample[맞지 않는 두 준동형]
$G = \{e, \sigma\}$가 원소가 둘인 군이고, $A$는 자명한 $G$-가군 $\mathbb{Z}$, $A'$은 $\sigma a = -a$인 $G$-가군 $\mathbb{Z}$라 합시다. $\varphi = i_G$와 $u = i_{\mathbb{Z}}$는 군 준동형이지만 $u(\sigma \cdot 1) = 1$이고 $\sigma\,u(1) = -1$이므로 맞는 쌍이 아닙니다. (1)의 결론도 성립하지 않습니다. $1 \in A^G$이지만 $u(1) = 1$은 $A'^G = \{0\}$에 속하지 않습니다.
:::

:::counterexample[단사인 준동형이 유도하는 단사가 아닌 사상]
앞의 $G$와 $\sigma a = -a$인 $\mathbb{Z}$에서 $w(a) = 2a$인 $w : \mathbb{Z} \to \mathbb{Z}$는 단사인 $G$-준동형입니다. (3)에 의해 $w_*$는 $H^1(G, \mathbb{Z})$의 각 원소를 두 배로 보냅니다. $H^1(G, \mathbb{Z}) \cong \mathbb{Z}/2\mathbb{Z}$이므로 $w_* = 0$이고 단사가 아닙니다.
:::

## 확인 질문

:::check[$\varphi : G' \to G$가 모든 원소를 $e$로 보내면 $\varphi^*A$는 어떤 $G'$-가군이고, $n \ge 1$일 때 $\varphi^* : H^n(G, A) \to H^n(G', \varphi^*A)$는?]
$\varphi(g')a = ea = a$이므로 $\varphi^*A$는 자명한 $G'$-가군입니다. $\varphi$는 $G' \to \{e\} \to G$로 나뉘므로 (2)에 의해 $\varphi^*$는 $H^n(\{e\}, A) = \{0\}$을 거치고, 따라서 영 준동형입니다.
:::

:::check[$u : A \to A'$이 $G$-동형사상이면 $H^n(G, A)$와 $H^n(G, A')$은 어떤 관계인가?]
$\varphi = i_G$로 두고 (4)를 쓰면 $u_*$가 동형사상이고 역함수는 $(u^{-1})_*$입니다. 단순히 아벨군으로 $A \cong A'$인 것으로는 부족합니다. 같은 아벨군 $\mathbb{Z}$에 작용을 달리하면 코호몰로지 군이 달라집니다.
:::
