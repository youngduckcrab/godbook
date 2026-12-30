---
title: 순환군 코호몰로지의 주기성
title_en: Periodicity of the Cohomology of Finite Cyclic Groups
aliases: [순환군의 코호몰로지의 주기성, 유한 순환군의 코호몰로지, 유한 순환군의 2차 코호몰로지, 주기 2, periodicity theorem, cohomology of finite cyclic groups]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 유한 순환군의 코호몰로지는 1차부터 차수가 2만큼 커질 때마다 되풀이된다. 홀수 차수의 군은 1차와, 0보다 큰 짝수 차수의 군은 불변원을 노름 전체로 나눈 몫과 동형이다. 동형사상을 코사이클의 식으로 적고, 생성원을 바꾸면 정해진 정수배만큼 달라지는 것을 보인다.
requires: [cyclic-subgroup, g-module, invariants-and-norm-map, group-cochain-complex, cohomology-groups-of-a-group, induced-maps-in-group-cohomology, low-degree-cocycles, long-exact-sequence-in-group-cohomology, coinduced-module-of-functions, dimension-shifting, four-term-sequence-of-a-finite-cyclic-group, tate-groups-in-degrees-zero-and-minus-one, herbrand-quotient, first-isomorphism-theorem, cohomology-of-infinite-cyclic-groups, herbrand-quotient-of-finite-modules]
proof: full
sources:
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.4절, Proposition 2.15 p.22; 3.1절 p.24; Proposition 3.3 p.30"
    checked: original
    note: "출처는 모든 정수 차수의 테이트 코호몰로지 군에 대해 주기성을 적고, 네 항 완전열에서 차원 이동을 두 번 한다. 이 항목도 차원 이동을 두 번 하지만 0차와 −1차를 뺀 음의 차수는 다루지 않는다. P_σ 의 n = 0 인 경우는 출처가 Proposition 3.3 에서 국소체의 비분기 확대의 기본류를 나타내는 2-코사이클로 적은 것과 같은 꼴이고, (3)의 (i)의 역의 식은 p.24 에 곱 표기로 나오는 합과 같은 꼴이다."
  - ref: class-field-theory-lean
    loc: "FiniteCyclic/UpDown.lean:395 (periodicCohomologyAux), 405 (periodicCohomology), 426 (isZero_ofEven_odd); FiniteCyclic/ExplicitTate.lean:93 (tateH0LinearEquivH2)"
    checked: original
    note: "출처는 A↑ 와 A↓ 의 동형을 사이에 두고 차원 이동을 두 번 하며, 이 항목의 (2)와 같은 길이다. (5)의 (i)은 출처에서 짝수 차수 하나와 홀수 차수 하나가 0 이면 1차부터 모두 0 이라는 꼴로 적혀 있다."
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/FiniteCyclic.lean:79 (groupCohomologyIsoEven), 111 (groupCohomologyIsoOdd)"
    checked: original
    note: "(3)의 (ii)와 (iii)을 출처는 생성원으로 만든 분해에서 짝수 차수와 홀수 차수를 나누어 얻는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 유한군인 [[cyclic-subgroup|순환군]]이고 $\sigma$가 그 생성원이며 $m = |G|$라 하자. $G$의 원소는 $0 \le i \le m - 1$인 정수 $i$에 대한 $\sigma^i$로 한 번씩 적힌다. $A$가 [[g-module|G-가군]]이라 하자. 코사슬 $C^n(G, A)$와 $d^n$은 [[group-cochain-complex|군의 코사슬 복합체]]의 것, $Z^n(G, A)$, $H^n(G, A)$, $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것, $u_*$는 [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 것이다. $A^G$와 $\operatorname{Nm}_G$는 [[invariants-and-norm-map|불변원과 노름 사상]]의 것이고, $\hat{H}^0(G, A) = A^G/\operatorname{Nm}_G(A)$와 $\hat{H}^{-1}(G, A)$는 [[tate-groups-in-degrees-zero-and-minus-one|0차와 −1차의 테이트 코호몰로지 군]]의 것이다.

**차수를 둘 올리는 식.** $n \ge 0$이 정수이고 $f \in C^n(G, A)$일 때 $P_\sigma f \in C^{n+2}(G, A)$를, $0 \le i, l \le m - 1$인 정수 $i$, $l$과 $h_1, \dots, h_n \in G$에 대하여

- $i + l \ge m$이면 $(P_\sigma f)(\sigma^i, \sigma^l, h_1, \dots, h_n) = \sigma^{i+l}\,f(h_1, \dots, h_n)$,
- $i + l < m$이면 $(P_\sigma f)(\sigma^i, \sigma^l, h_1, \dots, h_n) = 0$

으로 정한다. $n = 0$이면 $f$는 $A$의 원소이고, $a \in A^G$이면 $P_\sigma a$는 $i + l \ge m$에서 $a$, $i + l < m$에서 $0$인 $2$-코사슬이다.

다음이 성립한다. $n \ge 0$은 정수이다.

1. (준동형) $f \in Z^n(G, A)$이면 $P_\sigma f \in Z^{n+2}(G, A)$이고, $[f]$를 $[P_\sigma f]$로 보내는 함수
   $$
   \Pi_\sigma^n : H^n(G, A) \to H^{n+2}(G, A)
   $$
   는 잘 정의되는 군 준동형이다. $A'$이 $G$-가군이고 $u : A \to A'$이 $G$-준동형이면 $u_* \circ \Pi_\sigma^n = \Pi_\sigma^n \circ u_*$이다.
2. (주기성) $n \ge 1$이면 $\Pi_\sigma^n$은 동형사상이다. 따라서 $n \ge 1$이면 $H^n(G, A) \cong H^{n+2}(G, A)$이다.
3. (모든 차수의 군)
   - (i) $\Pi_\sigma^0$은 전사이고, $a \in A^G$에 대하여 $\Pi_\sigma^0([a]) = 0$인 것은 정확히 $a \in \operatorname{Nm}_G(A)$일 때이다. 따라서 $a + \operatorname{Nm}_G(A)$를 $[P_\sigma a]$로 보내는 함수
     $$
     \Theta_\sigma : \hat{H}^0(G, A) \to H^2(G, A)
     $$
     는 동형사상이다. $f \in Z^2(G, A)$이면 $\sum_{x \in G} f(x, \sigma) \in A^G$이고
     $$
     \begin{aligned}
     &\Theta_\sigma^{-1}([f]) \\
     &\quad = \sum_{x \in G} f(x, \sigma) + \operatorname{Nm}_G(A)
     \end{aligned}
     $$
     이다.
   - (ii) $q \ge 2$가 짝수이면 $H^q(G, A) \cong \hat{H}^0(G, A)$이다.
   - (iii) $q \ge 1$이 홀수이면 $H^q(G, A) \cong \hat{H}^{-1}(G, A)$이다.
4. (생성원을 바꾸기) $k \ge 0$이 정수이고 $\sigma^k$도 $G$의 생성원이라 하자. 모든 $\xi \in H^n(G, A)$에서
   $$
   \Pi_\sigma^n(\xi) = k \cdot \Pi_{\sigma^k}^n(\xi)
   $$
   이고, 모든 $\zeta \in \hat{H}^0(G, A)$에서 $\Theta_\sigma(\zeta) = k \cdot \Theta_{\sigma^k}(\zeta)$이다.
5. (두 차수로 정해진다)
   - (i) $q \ge 2$인 짝수 $q$ 하나와 $r \ge 1$인 홀수 $r$ 하나에서 $H^q(G, A) = \{0\}$이고 $H^r(G, A) = \{0\}$이면, $1$ 이상인 모든 정수 $j$에서 $H^j(G, A) = \{0\}$이다.
   - (ii) [[herbrand-quotient|에르브랑 몫]] $h(A)$가 정해지는 것은 정확히 $H^1(G, A)$와 $H^2(G, A)$가 유한집합일 때이다. 그때 $1$ 이상인 모든 정수 $j$에서 $H^j(G, A)$는 유한집합이고, $q \ge 2$가 짝수이고 $r \ge 1$이 홀수이면 $h(A) = |H^q(G, A)|/|H^r(G, A)|$이다.
:::

:::english
Let $G$ be a finite cyclic group with generator $\sigma$ and let $m = |G|$. Each element of $G$ is written exactly once as $\sigma^i$ with an integer $i$, $0 \le i \le m - 1$. Let $A$ be a $G$-module. Cochains $C^n(G, A)$ and $d^n$ are those of the entry on the cochain complex; $Z^n(G, A)$, $H^n(G, A)$ and $[f]$ are those of the entry on cohomology groups; $u_*$ is that of the entry on induced maps. The notation $A^G$ and $\operatorname{Nm}_G$ is that of the entry on invariants and the norm map, and $\hat{H}^0(G, A) = A^G/\operatorname{Nm}_G(A)$ and $\hat{H}^{-1}(G, A)$ are those of the entry on Tate cohomology groups in degrees $0$ and $-1$.

**A formula raising the degree by two.** For an integer $n \ge 0$ and $f \in C^n(G, A)$ define $P_\sigma f \in C^{n+2}(G, A)$ as follows, for integers $i$, $l$ with $0 \le i, l \le m - 1$ and $h_1, \dots, h_n \in G$:

- if $i + l \ge m$, then $(P_\sigma f)(\sigma^i, \sigma^l, h_1, \dots, h_n) = \sigma^{i+l}\,f(h_1, \dots, h_n)$;
- if $i + l < m$, then $(P_\sigma f)(\sigma^i, \sigma^l, h_1, \dots, h_n) = 0$.

If $n = 0$, then $f$ is an element of $A$, and for $a \in A^G$ the $2$-cochain $P_\sigma a$ is $a$ where $i + l \ge m$ and $0$ where $i + l < m$.

The following hold. Here $n \ge 0$ is an integer.

1. (The homomorphism) If $f \in Z^n(G, A)$, then $P_\sigma f \in Z^{n+2}(G, A)$, and the function
   $$
   \Pi_\sigma^n : H^n(G, A) \to H^{n+2}(G, A)
   $$
   sending $[f]$ to $[P_\sigma f]$ is a well-defined group homomorphism. If $A'$ is a $G$-module and $u : A \to A'$ is a $G$-homomorphism, then $u_* \circ \Pi_\sigma^n = \Pi_\sigma^n \circ u_*$.
2. (Periodicity) If $n \ge 1$, then $\Pi_\sigma^n$ is an isomorphism. Hence $H^n(G, A) \cong H^{n+2}(G, A)$ for $n \ge 1$.
3. (The groups in all degrees)
   - (i) The map $\Pi_\sigma^0$ is surjective, and for $a \in A^G$ we have $\Pi_\sigma^0([a]) = 0$ if and only if $a \in \operatorname{Nm}_G(A)$. Hence the function
     $$
     \Theta_\sigma : \hat{H}^0(G, A) \to H^2(G, A)
     $$
     sending $a + \operatorname{Nm}_G(A)$ to $[P_\sigma a]$ is an isomorphism. If $f \in Z^2(G, A)$, then $\sum_{x \in G} f(x, \sigma) \in A^G$ and
     $$
     \begin{aligned}
     &\Theta_\sigma^{-1}([f]) \\
     &\quad = \sum_{x \in G} f(x, \sigma) + \operatorname{Nm}_G(A).
     \end{aligned}
     $$
   - (ii) If $q \ge 2$ is even, then $H^q(G, A) \cong \hat{H}^0(G, A)$.
   - (iii) If $q \ge 1$ is odd, then $H^q(G, A) \cong \hat{H}^{-1}(G, A)$.
4. (Changing the generator) Let $k \ge 0$ be an integer such that $\sigma^k$ is also a generator of $G$. For all $\xi \in H^n(G, A)$,
   $$
   \Pi_\sigma^n(\xi) = k \cdot \Pi_{\sigma^k}^n(\xi),
   $$
   and for all $\zeta \in \hat{H}^0(G, A)$ we have $\Theta_\sigma(\zeta) = k \cdot \Theta_{\sigma^k}(\zeta)$.
5. (Two degrees determine the rest)
   - (i) If $H^q(G, A) = \{0\}$ for one even $q \ge 2$ and $H^r(G, A) = \{0\}$ for one odd $r \ge 1$, then $H^j(G, A) = \{0\}$ for every integer $j \ge 1$.
   - (ii) The Herbrand quotient $h(A)$ is defined if and only if $H^1(G, A)$ and $H^2(G, A)$ are finite sets. In that case $H^j(G, A)$ is a finite set for every integer $j \ge 1$, and $h(A) = |H^q(G, A)|/|H^r(G, A)|$ for every even $q \ge 2$ and every odd $r \ge 1$.
:::

## 직관

코호몰로지 군은 차수가 커질수록 코사슬의 변수가 늘어나 직접 구하기 어려워집니다. 유한 순환군에서는 그럴 필요가 없습니다. 낮은 차수의 두 군이 끝없이 되풀이되기 때문입니다.

까닭은 네 항 완전열에 있습니다. 차원 이동에는 두 방향이 있었습니다. $A$를 $M_G(A)$에 넣고 나눈 몫 $A^{\uparrow}$는 차수를 하나 낮추어 주고, $M_G(A)$에서 $A$로 가는 전사의 핵 $A^{\downarrow}$는 차수를 하나 높여 줍니다. 보통의 유한군에서는 둘이 $G$-동형이라고 말할 수 없습니다. 그런데 순환군에서는 $A^{\uparrow}$와 $A^{\downarrow}$가 $G$-동형입니다. 그래서
$$
\begin{aligned}
H^n(G, A) &\cong H^{n+1}(G, A^{\downarrow}) \\
&\cong H^{n+1}(G, A^{\uparrow}) \\
&\cong H^{n+2}(G, A)
\end{aligned}
$$
가 됩니다.

식 $P_\sigma f$에 나오는 조건 $i + l \ge m$은 덧셈의 받아올림입니다. $0$부터 $m - 1$까지의 두 수를 $m$을 법으로 더할 때 한 바퀴를 넘어가면 $f$의 값을 적고, 넘어가지 않으면 $0$을 적습니다. 시계에서 몇 시간을 더할 때 열두 시를 지났는지를 표시하는 것과 같습니다.

받아올림은 $\sigma$를 "한 칸"으로 정했을 때의 말입니다. 다른 생성원을 한 칸으로 삼으면 한 바퀴를 세는 방식이 달라지고, 그 차이가 (4)의 $k$배입니다. 군들이 동형이라는 사실은 생성원과 상관없지만, 어떤 동형사상인지는 생성원에 달려 있습니다.

## 증명

:::idea
차원 이동의 두 짧은 완전열과 동형사상 $\bar{D}_\sigma : A^{\uparrow} \to A^{\downarrow}$를 이어 붙인다. $n$-코사이클 $f$를 $e$에만 값이 있는 함수로 들어올리면 세 준동형의 합성이 $[P_\sigma f]$로 계산된다.
:::

:::hint
$a \in A$에 대하여 $e$에서의 값이 $a$이고 다른 곳에서의 값이 $0$인 함수는 $p_A$로 $a$에 간다. 이것으로 $f$를 들어올린다.
:::

:::hint
$0$차에서는 $H^0(G, M_G(A))$가 $\{0\}$이 아닐 수 있다. 그 $p_{A*}$에 의한 상은 무엇인가?
:::

:::hint
$S_\sigma$는 $p_A$를 바꾸지 않는다. 연결 준동형의 자연성을 쓰면 $S_\sigma$가 $H^{n+1}(G, A^{\downarrow})$에 하는 일을 알 수 있다.
:::

:::proof
$M = M_G(A)$라 하고, $S_\sigma$, $D_\sigma$, $\bar{D}_\sigma : A^{\uparrow} \to A^{\downarrow}$는 [[four-term-sequence-of-a-finite-cyclic-group|유한 순환군의 네 항 완전열]]의 것이라 하자. $M$, $\iota_A$, $p_A$는 [[coinduced-module-of-functions|함수로 만든 쌍대유도 가군]]의 것이고, [[dimension-shifting|차원 이동]]의 (1)과 (6)의 두 짧은 완전열
$$
\begin{gathered}
0 \to A \xrightarrow{\iota_A} M \xrightarrow{\pi_A} A^{\uparrow} \to 0, \\
0 \to A^{\downarrow} \to M \xrightarrow{p_A} A \to 0
\end{gathered}
$$
의 [[long-exact-sequence-in-group-cohomology|군 코호몰로지의 긴 완전열]]의 연결 준동형을 차례로 $\alpha^n : H^n(G, A^{\uparrow}) \to H^{n+1}(G, A)$, $\beta^n : H^n(G, A) \to H^{n+1}(G, A^{\downarrow})$라 하자. $G$가 유한군이므로 들어올림 조건의 (가)가 성립한다. $\bar{D}_\sigma$는 $G$-동형사상이므로 군 코호몰로지의 유도 사상의 (4)에 의해 $(\bar{D}_\sigma)_*$는 동형사상이다. $n \ge 0$에 대하여
$$
\Pi^n = \alpha^{n+1} \circ (\bar{D}_\sigma)_*^{-1} \circ \beta^n
$$
이라 하자. $\Pi^n$은 $H^n(G, A)$에서 $H^{n+2}(G, A)$로의 군 준동형이다.

**(1)** $f \in Z^n(G, A)$라 하고 $\Pi^n([f]) = [P_\sigma f]$임을 보인다. $a \in A$에 대하여 $e$에서의 값이 $a$이고 다른 곳에서의 값이 $0$인 함수를 $\epsilon(a) \in M$이라 하면 $p_A(\epsilon(a)) = e^{-1}a = a$이다. $\tilde{f} = \epsilon \circ f \in C^n(G, M)$은 $p_A \circ \tilde{f} = f$를 만족하므로, $k = d^n\tilde{f}$는 값이 $A^{\downarrow}$에 속하는 $(n+1)$-코사이클이고 $\beta^n([f]) = [k]$이다. $g, h_1, \dots, h_n \in G$이고 $x \ne e$이면, $d^n$의 정의에서 첫 항을 뺀 나머지 항은 모두 $\tilde{f}$의 값의 정수배이므로 $x$에서의 값이 $0$이고
$$
\begin{aligned}
&k(g, h_1, \dots, h_n)(x) \\
&\quad = \bigl(g\,\tilde{f}(h_1, \dots, h_n)\bigr)(x) \\
&\quad = \epsilon(f(h_1, \dots, h_n))(xg)
\end{aligned}
$$
이다. 이것은 $xg = e$이면 $f(h_1, \dots, h_n)$이고 $xg \ne e$이면 $0$이다. 따라서 $g = \sigma^l$($0 \le l \le m - 1$)이고 $x = \sigma^j$($1 \le j \le m - 1$)이면 $j + l = m$일 때만 $f(h_1, \dots, h_n)$이고 아니면 $0$이다.

네 항 완전열의 (2)에 의해 $D_\sigma(F(g, h_1, \dots, h_n)) = k(g, h_1, \dots, h_n)$이고 $F(g, h_1, \dots, h_n)(e) = 0$인 $F \in C^{n+1}(G, M)$이 정확히 하나 있고, $0 \le i \le m - 1$이면
$$
\begin{aligned}
&F(\sigma^l, h_1, \dots, h_n)(\sigma^i) \\
&\quad = \sum_{j=1}^{i} \sigma^{i-j}\,k(\sigma^l, h_1, \dots, h_n)(\sigma^j)
\end{aligned}
$$
이다. $1 \le j \le i$이고 $j = m - l$인 $j$가 있는 것은 정확히 $i + l \ge m$일 때이다($l = 0$이면 $j = m > i$이므로 없다). 그때 이 합은 $\sigma^{i-(m-l)}f(h_1, \dots, h_n) = \sigma^{i+l}f(h_1, \dots, h_n)$이고, 아니면 $0$이다. 곧
$$
\begin{aligned}
&F(g, h_1, \dots, h_n)(x) \\
&\quad = (P_\sigma f)(x, g, h_1, \dots, h_n)
\end{aligned}
$$
이다.

$\bar{D}_\sigma \circ (\pi_A \circ F) = D_\sigma \circ F = k$이고 $k$는 코사이클이다. $\bar{D}_\sigma$는 단사인 $G$-준동형이므로 $\pi_A \circ F$는 $A^{\uparrow}$ 값의 코사이클이고 $(\bar{D}_\sigma)_*^{-1}([k]) = [\pi_A \circ F]$이다. 긴 완전열의 (2)에 의해 $\iota_A \circ K = d^{n+1}F$인 $K \in Z^{n+2}(G, A)$가 있고 $\alpha^{n+1}([\pi_A \circ F]) = [K]$이다. $x, g, h_1, \dots, h_n \in G$에 대하여 $K$의 값은 $d^{n+1}F$의 값의 $e$에서의 값이다. $F$의 값은 모두 $e$에서 $0$이므로 $d^{n+1}$의 정의에서 첫 항만 남고
$$
\begin{aligned}
&K(x, g, h_1, \dots, h_n) \\
&\quad = \bigl(x\,F(g, h_1, \dots, h_n)\bigr)(e) \\
&\quad = F(g, h_1, \dots, h_n)(x)
\end{aligned}
$$
이다. 따라서 $K = P_\sigma f$이다. 이로써 $P_\sigma f \in Z^{n+2}(G, A)$이고 $\Pi^n([f]) = [P_\sigma f]$이다. 곧 $\Pi_\sigma^n = \Pi^n$은 잘 정의되는 군 준동형이다. $u : A \to A'$이 $G$-준동형이면 $u(\sigma^{i+l}a) = \sigma^{i+l}u(a)$이므로 $u \circ P_\sigma f = P_\sigma(u \circ f)$이다.

**(2)** $n \ge 1$이면 차원 이동의 (6)을 $H = G$에 쓰면 $\beta^n$이, 그 (2)에 의해 $\alpha^{n+1}$이 동형사상이다.

**(3)** (i) 함수로 만든 쌍대유도 가군의 (3)에 의해 $H^1(G, M) = \{0\}$이므로 긴 완전열의 (6)의 (i)에 의해 $\beta^0$은 전사이다. $\alpha^1$과 $(\bar{D}_\sigma)_*$는 동형사상이므로 $\Pi_\sigma^0$은 전사이고, 그 핵은 $\beta^0$의 핵이다. 긴 완전열의 (3)에 의해 이것은 $p_{A*} : H^0(G, M) \to H^0(G, A)$의 상이다. 함수로 만든 쌍대유도 가군의 (2)와 (7)에 의해 $M$의 불변원은 상수함수이고 값이 $b$뿐인 함수의 $p_A$에 의한 값은 $\operatorname{Nm}_G(b)$이다. 따라서 $\Pi_\sigma^0([a]) = 0$인 것은 정확히 $a \in \operatorname{Nm}_G(A)$일 때이다. $a$를 $[a]$로 보내는 함수가 동형사상 $A^G \to H^0(G, A)$이므로, [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $\Theta_\sigma$는 동형사상이다.

$f \in Z^2(G, A)$라 하자. $\Theta_\sigma$가 전사이므로 $a \in A^G$와 $c \in C^1(G, A)$가 있어 $f = P_\sigma a + d^1c$이다. [[low-degree-cocycles|낮은 차수의 코사이클]]의 (2)에 의해 $(d^1c)(x, \sigma) = x\,c(\sigma) - c(x\sigma) + c(x)$이고, $x$가 $G$를 돌 때 $x\sigma$도 $G$를 한 번씩 돌므로
$$
\sum_{x \in G} (d^1c)(x, \sigma) = \operatorname{Nm}_G(c(\sigma))
$$
이다. $m \ge 2$이면 $\sigma = \sigma^1$이고 $0 \le i \le m - 1$에서 $i + 1 \ge m$인 것은 $i = m - 1$뿐이므로 $\sum_{x \in G} (P_\sigma a)(x, \sigma) = a$이다. 따라서 $\sum_{x \in G} f(x, \sigma) = a + \operatorname{Nm}_G(c(\sigma))$는 $A^G$의 원소이고 그 류는 $a + \operatorname{Nm}_G(A) = \Theta_\sigma^{-1}([f])$이다. $m = 1$이면 $A^G = A = \operatorname{Nm}_G(A)$이므로 $\hat{H}^0(G, A)$의 원소가 하나이고 주장은 분명하다.

(ii)와 (iii) (2)를 거듭 쓰면 $q \ge 2$가 짝수일 때 $H^q(G, A) \cong H^2(G, A)$이고 $q \ge 1$이 홀수일 때 $H^q(G, A) \cong H^1(G, A)$이다. 앞의 것은 (i)에 의해 $\hat{H}^0(G, A)$와, 뒤의 것은 0차와 −1차의 테이트 코호몰로지 군의 (4)에 의해 $\hat{H}^{-1}(G, A)$와 동형이다.

**(4)** 네 항 완전열의 (1)에 의해 $S_\sigma : M \to M$은 $p_A \circ S_\sigma = p_A$인 $G$-준동형이므로 $S_\sigma(A^{\downarrow}) \subseteq A^{\downarrow}$이다. $S_\sigma$를 제한한 $A^{\downarrow} \to A^{\downarrow}$를 $S$라 하자. 긴 완전열의 (5)를 $S$, $S_\sigma$, $i_A$에 쓰면 $S_* \circ \beta^n = \beta^n$이다. 함수로 만든 쌍대유도 가군의 (3)에 의해 $H^{n+1}(G, M) = \{0\}$이므로 $\beta^n$은 전사이고, 따라서 $S_*$는 $H^{n+1}(G, A^{\downarrow})$의 항등함수이다. 네 항 완전열의 (5)의 $T : A^{\downarrow} \to A^{\downarrow}$는 $j = 0, \dots, k - 1$에 대한 $S^j$의 합이므로 군 코호몰로지의 유도 사상의 (2)와 (3)에 의해 $T_*$는 $H^{n+1}(G, A^{\downarrow})$의 원소를 모두 $k$배한다.

$\xi \in H^n(G, A)$라 하고 $\zeta = (\bar{D}_{\sigma^k})_*^{-1}(\beta^n(\xi))$라 하자. $\bar{D}_{\sigma^k} = T \circ \bar{D}_\sigma$이므로
$$
\begin{aligned}
\beta^n(\xi) &= T_*\bigl((\bar{D}_\sigma)_*(\zeta)\bigr) \\
&= k \cdot (\bar{D}_\sigma)_*(\zeta) \\
&= (\bar{D}_\sigma)_*(k \cdot \zeta)
\end{aligned}
$$
이고, 따라서 $(\bar{D}_\sigma)_*^{-1}(\beta^n(\xi)) = k \cdot \zeta$이다. 양쪽에 $\alpha^{n+1}$을 쓰면 $\Pi_\sigma^n(\xi) = k \cdot \Pi_{\sigma^k}^n(\xi)$이다. $n = 0$의 경우가 $\Theta$에 대한 등식이다.

**(5)** (i) (3)의 (ii)와 (iii)에 의해 $\hat{H}^0(G, A)$와 $\hat{H}^{-1}(G, A)$가 $\{0\}$이고, 다시 (3)에 의해 모든 $j \ge 1$에서 $H^j(G, A) = \{0\}$이다.

(ii) $H^2(G, A) \cong \hat{H}^0(G, A)$이므로 첫 문장은 정의이다. 나머지는 (3)의 (ii)와, 홀수 $r$에서 $H^r(G, A) \cong H^1(G, A)$라는 것에서 나온다.
:::

## 예시와 반례

:::example[원소가 둘인 군의 2차]
$G = \{e, \sigma\}$이고 $a \in A^G$이면 $P_\sigma a$는 $(\sigma, \sigma)$에서 $a$이고 나머지 세 자리에서 $0$입니다. $\Theta_\sigma^{-1}([f]) = f(e, \sigma) + f(\sigma, \sigma) + \operatorname{Nm}_G(A)$입니다.

$G$가 $\mathbb{Z}$에 자명하게 작용하면 $\hat{H}^0(G, \mathbb{Z}) = \mathbb{Z}/2\mathbb{Z}$이므로 $H^2(G, \mathbb{Z})$의 원소는 $0$과 $[P_\sigma 1]$입니다. $P_\sigma 2$는 $c(e) = 0$, $c(\sigma) = 1$인 $c$로 $d^1c$와 같습니다. $(d^1c)(\sigma, \sigma) = 1 - 0 + 1 = 2$이고 나머지 자리의 값은 $0$이기 때문입니다.
:::

:::example[생성원을 바꾼 2-코사이클]
$G = \{e, \sigma, \sigma^2\}$이 $\mathbb{Z}_3$에 자명하게 작용하고 $a = [1]$이라 합시다. $P_\sigma a$는 $(\sigma, \sigma^2)$, $(\sigma^2, \sigma)$, $(\sigma^2, \sigma^2)$에서 $[1]$이고 나머지에서 $[0]$입니다. $\tau = \sigma^2$으로 만든 $P_\tau a$는 $(\tau, \tau^2)$, $(\tau^2, \tau)$, $(\tau^2, \tau^2)$, 곧 $(\sigma^2, \sigma)$, $(\sigma, \sigma^2)$, $(\sigma, \sigma)$에서 $[1]$입니다.

$P_\tau a$에 $\Theta_\sigma^{-1}$의 식을 쓰면 $\sum_{x \in G} (P_\tau a)(x, \sigma) = [1] + [1] = [2]$입니다. 따라서 $\Theta_\tau([1]) = 2 \cdot \Theta_\sigma([1])$이고, 양변을 $2$배하면 $2 \cdot \Theta_\tau([1]) = 4 \cdot \Theta_\sigma([1]) = \Theta_\sigma([1])$로 (4)와 맞습니다. $[1]$은 $\hat{H}^0(G, \mathbb{Z}_3)$에서의 류를 뜻합니다.
:::

:::counterexample[0차에서 2차로 가는 준동형]
$G$가 원소가 $m$개인 순환군이고 $\mathbb{Z}$에 자명하게 작용하면 $H^0(G, \mathbb{Z}) \cong \mathbb{Z}$이지만 $H^2(G, \mathbb{Z}) \cong \mathbb{Z}/m\mathbb{Z}$입니다. $\Pi_\sigma^0$은 전사이지만 단사가 아니므로 (2)의 $n \ge 1$이라는 조건은 뺄 수 없습니다.
:::

:::counterexample[무한 순환군]
$G$가 무한 순환군이고 $\mathbb{Z}$에 자명하게 작용하면 $H^1(G, \mathbb{Z})$는 준동형 $G \to \mathbb{Z}$의 군과 동형이므로 $\{0\}$이 아닙니다. 그러나 [[cohomology-of-infinite-cyclic-groups|무한 순환군의 코호몰로지]]의 (3)에 의해 $2$차부터는 모두 $\{0\}$이므로 $H^1(G, \mathbb{Z})$와 $H^3(G, \mathbb{Z})$는 동형이 아닙니다.
:::

## 확인 질문

:::check[$H^7(G, A)$의 원소가 $3$개이고 $H^4(G, A)$의 원소가 $6$개이면 $h(A)$는?]
$h(A) = 6/3 = 2$입니다. (5)의 (ii)에서 $q = 4$, $r = 7$로 두면 됩니다.
:::

:::check[$A$가 유한 가군이고 $H^1(G, A) = \{0\}$이면 $H^2(G, A)$는?]
$\{0\}$입니다. 유한 가군의 에르브랑 몫은 $1$이므로([[herbrand-quotient-of-finite-modules|유한 가군의 에르브랑 몫]]의 (1)) $|H^2(G, A)| = |H^1(G, A)| = 1$이고, (5)의 (i)에 의해 $1$차부터 모두 $\{0\}$입니다.
:::
