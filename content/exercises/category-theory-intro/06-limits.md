---
written_by: Claude
status: reviewed
sources:
  - ref: leinster-basic-category-theory
    loc: "5.1절 Limits: definition and examples, Example 5.1.23, p.121 (bct.txt:5534–5541) — 문제 '군의 범주에서 동등자의 바탕 집합'과 같은 발상(Grp 의 극한은 바탕 집합에서 Set 의 극한과 같은 식으로 얻어진다)"
  - ref: leinster-basic-category-theory
    loc: "5.3절 Interactions between functors and limits, Example 5.3.4, p.137 (bct.txt:6297–6302)과 연습문제 5.3.11, p.140 (bct.txt:6408–6414) — 문제 '군의 범주에서 동등자의 바탕 집합'과 같은 발상(군의 망각 함자 Grp → Set 는 극한을 지킨다)"
added: 2026-12-20
---

:::exercise[나머지가 같은 쌍으로 이루어진 당김]
$X = \{1, 2, 3, 4, 5, 6\}$, $Y = \{1, 2, 3, 4\}$, $Z = \{0, 1, 2\}$로 두고, $s : X \to Z$의 값을 $x$를 $3$으로 나눈 나머지로, $t : Y \to Z$의 값을 $y^2$을 $3$으로 나눈 나머지로 정한다. $W = \{0, 1, 2, 3, 4, 5, 6\}$이고 $\mathfrak{U} = W \cup (W \times W)$라 하자. $\mathbf{Set}_{\mathfrak{U}}$에서 $(X, Z, s)$와 $(Y, Z, t)$의 당김을 하나 구하고, 그 대상의 원소의 개수를 구하라.
:::

:::solution
$s$의 값은 $x = 1, 2, 3, 4, 5, 6$에서 차례로 $1, 2, 0, 1, 2, 0$이고, $t$의 값은 $y^2 = 1, 4, 9, 16$이므로 $y = 1, 2, 3, 4$에서 차례로 $1, 1, 0, 1$이다.
$$
P = \{(x, y) \in X \times Y : s(x) = t(y)\}
$$
의 원소를 $s(x)$의 값으로 나누어 센다.

- $s(x) = 0$: $x \in \{3, 6\}$이고 $t(y) = 0$인 $y$는 $3$뿐이어서 $(3, 3)$, $(6, 3)$의 $2$개.
- $s(x) = 1$: $x \in \{1, 4\}$이고 $t(y) = 1$인 $y$는 $1, 2, 4$여서 $2 \cdot 3 = 6$개.
- $s(x) = 2$: $t$는 값 $2$를 갖지 않으므로 $0$개.

$P$는 원소가 $8$개이고
$$
\begin{gathered}
P = \{(1, 1), (1, 2), (1, 4), (3, 3), \\
(4, 1), (4, 2), (4, 4), (6, 3)\}
\end{gathered}
$$
이다. $X, Y, Z \subseteq W \subseteq \mathfrak{U}$이고 $P \subseteq W \times W \subseteq \mathfrak{U}$이므로, [[pullback|당김]]의 (5)의 (ii)에 의해 $q_1(x, y) = x$, $q_2(x, y) = y$로 정한 $(P, (P, X, q_1), (P, Y, q_2))$가 당김이다. 당김의 (2)에 의해 다른 당김의 대상도 $P$와 동형, 곧 [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (2)에 의해 $P$와 전단사로 짝지어지므로 원소가 $8$개이다.
:::

:::exercise[두 배로 묶은 쌍대동등자]
$X = \{1, 2, 3\}$, $Y = \{1, 2, \ldots, 8\}$이고 $s, t : X \to Y$를 $s(x) = x$, $t(x) = 2x$로 정한다. $\mathfrak{U} = Y \cup \mathscr{P}(Y)$라 하자. $\mathbf{Set}_{\mathfrak{U}}$에서 $(X, Y, s)$와 $(X, Y, t)$의 쌍대동등자를 하나 구하고, 그 대상의 원소의 개수를 구하라.
:::

:::solution
[[colimits-coequalizers-pushouts|쌍대극한·쌍대동등자·밂]]의 (5)의 $R$은 $\{(1, 2), (2, 4), (3, 6)\}$이다. $Y$를 다섯 조각
$$
\{1, 2, 4\}, \ \{3, 6\}, \ \{5\}, \ \{7\}, \ \{8\}
$$
으로 나누고 "같은 조각에 든다"는 관계를 $E$라 하자. $E$는 동치관계이고 $R \subseteq E$이므로 같은 항목의 (5)의 (i)에 의해 $\sim \subseteq E$이다. 거꾸로 $\sim$은 $R$을 품는 동치관계이므로 $1 \sim 2$, $2 \sim 4$, $3 \sim 6$이고, 대칭성과 추이성으로 $\{1, 2, 4\}$의 두 원소, $\{3, 6\}$의 두 원소는 서로 $\sim$ 관계에 있다. 반사성으로 한 원소짜리 조각도 그렇다. 따라서 $E \subseteq \sim$이고 $\sim = E$이다.

$Y/{\sim}$는 위 다섯 조각의 집합이고 원소가 $5$개이다. $Y \subseteq \mathfrak{U}$이고 $Y/{\sim} \subseteq \mathscr{P}(Y) \subseteq \mathfrak{U}$이므로 같은 항목의 (5)의 (iii)에 의해 $c(y) = [y]$인 $(Y/{\sim}, (Y, Y/{\sim}, c))$가 쌍대동등자이다. 같은 항목의 (3)의 (iii)에 의해 다른 쌍대동등자의 대상도 이것과 동형이므로 원소가 $5$개이다.
:::

:::exercise[시작 대상이 있는 모양의 극한]
$\mathscr{I}$가 시작 대상 $i_0$을 갖는 범주이고 $D : \mathscr{I} \to \mathscr{A}$가 도식이라 하자. $i \in \operatorname{Ob}\mathscr{I}$이면 $\mathscr{I}(i_0, i)$의 하나뿐인 원소를 $u_i$로 쓰고, $p_i = D(u_i)$로 둔다. $(D(i_0), p)$가 $D$의 극한임을 보여라.
:::

:::solution
[[initial-and-terminal-objects|시작 대상과 끝 대상]]의 정의에 의해 $u_i$는 잘 정해져 있고, $u_{i_0} = 1_{i_0}$이다. $D(u_i) \in \mathscr{A}(D(i_0), D(i))$이므로 [[cone-and-limit|도식·뿔·극한]]의 (K1)이 성립한다. $v \in \mathscr{I}(i, j)$이면 $v \circ u_i$와 $u_j$는 둘 다 $\mathscr{I}(i_0, j)$의 원소이므로 같고, [[functor|함자]]의 (F2)로
$$
D(v) \circ p_i = D(v \circ u_i) = D(u_j) = p_j
$$
이다. 그래서 (K2)도 성립하고 $(D(i_0), p)$는 뿔이다.

$(A, f)$가 $D$ 위의 뿔이라 하자. $h = f_{i_0} \in \mathscr{A}(A, D(i_0))$로 두면 $f$의 (K2)를 $u_i \in \mathscr{I}(i_0, i)$에 써서 $p_i \circ h = D(u_i) \circ f_{i_0} = f_i$이다. 거꾸로 $h' \in \mathscr{A}(A, D(i_0))$이 모든 $i$에서 $p_i \circ h' = f_i$를 만족하면, $i = i_0$에서 (F3)에 의해 $p_{i_0} = D(1_{i_0}) = 1_{D(i_0)}$이므로 $h' = f_{i_0} = h$이다. 따라서 $(D(i_0), p)$는 $D$의 극한이다.
:::

:::exercise[포함함수와 그 자신의 밂]
$\mathfrak{U}$가 $\{1, 2, 3, 4\}$를 포함하는 집합이고, $f : \{1, 2\} \to \{1, 2, 3\}$이 포함함수이며 $F = (\{1, 2\}, \{1, 2, 3\}, f)$라 하자. $Q = \{1, 2, 3, 4\}$이고 $q_1, q_2 : \{1, 2, 3\} \to Q$를
$$
\begin{gathered}
q_1(1) = 1, \ q_1(2) = 2, \ q_1(3) = 3, \\
q_2(1) = 1, \ q_2(2) = 2, \ q_2(3) = 4
\end{gathered}
$$
로 정한다. $Q_k = (\{1, 2, 3\}, Q, q_k)$로 둘 때 $(Q, Q_1, Q_2)$가 $\mathbf{Set}_{\mathfrak{U}}$에서 $F$와 $F$의 밂임을 보이고, 이것으로 $F$가 에피사상이 아님을 보여라.
:::

:::solution
$q_1 \circ f$와 $q_2 \circ f$는 둘 다 $1$을 $1$로, $2$를 $2$로 보내므로 $Q_1 \circ F = Q_2 \circ F$이다.

$A \subseteq \mathfrak{U}$이고 $g_1, g_2 : \{1, 2, 3\} \to A$가 $g_1 \circ f = g_2 \circ f$, 곧 $g_1(1) = g_2(1)$이고 $g_1(2) = g_2(2)$인 함수라 하자. $k : Q \to A$가 $k \circ q_1 = g_1$, $k \circ q_2 = g_2$를 만족하면 $1, 2, 3$에서 앞의 식을, $3$에서 뒤의 식을 보아
$$
\begin{gathered}
k(1) = g_1(1), \ k(2) = g_1(2), \\
k(3) = g_1(3), \ k(4) = g_2(3)
\end{gathered}
$$
이어야 한다. 그래서 그런 $k$는 많아야 하나이다. 거꾸로 이 식으로 $k$를 정하면 $k \circ q_1 = g_1$이고, $k(q_2(1)) = g_1(1) = g_2(1)$, $k(q_2(2)) = g_1(2) = g_2(2)$, $k(q_2(3)) = g_2(3)$이므로 $k \circ q_2 = g_2$이다. [[categories-of-structures|집합·군·위상공간의 범주]]의 $\mathbf{Set}_{\mathfrak{U}}$의 사상은 함수의 세쌍이고 합성은 함수의 합성이므로, 이것은 [[colimits-coequalizers-pushouts|쌍대극한·쌍대동등자·밂]]의 밂의 정의를 $s = t = F$에 대해 확인한 것이다.

$q_1(3) = 3 \ne 4 = q_2(3)$이므로 $Q_1 \ne Q_2$이고, [[monic-by-pullback|당김으로 보는 모노사상]]의 (4)의 (i)에 의해 $F$는 에피사상이 아니다. $\mathfrak{U}$는 서로 다른 두 원소를 가지므로 [[monomorphism-and-epimorphism|모노사상과 에피사상]]의 (8)에 의해 이것은 $f$가 전사가 아니라는 것과 맞는다.
:::

:::exercise[군의 범주에서 동등자의 바탕 집합]
$\mathfrak{U}$가 $\mathbb{Z} \subseteq \mathfrak{U}$인 집합이고 $U : \mathbf{Grp}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$가 망각 함자라 하자. $\mathbf{Grp}_{\mathfrak{U}}$에서 $(G, \ast)$에서 $(H, \star)$로의 두 사상 $\Phi = ((G, \ast), (H, \star), \varphi)$, $\Psi = ((G, \ast), (H, \star), \psi)$의 동등자 $(E, e)$가 있고 $e = (E, (G, \ast), \epsilon)$이라 하자. $E$의 바탕 집합을 $\beta(E)$로 쓸 때, 함수 $\epsilon : \beta(E) \to G$가 단사이고 그 상이 $\{g \in G : \varphi(g) = \psi(g)\}$임을 보여라.
:::

:::solution
[[equalizer|동등자]]의 (3)의 (ii)에 의해 $p_0 = e$, $p_1 = \Phi \circ e$로 둔 $(E, p)$는 도식 $D^{\mathsf{E}}_{\Phi, \Psi}$의 극한이다. [[examples-of-representable-functors|표현가능 함자의 예]]의 (3)에 의해 $U$는 표현가능하고, [[hom-functors-preserve-limits|사상 집합 함자는 극한을 지킨다]]의 (6)에 의해 $U$는 극한을 지킨다. 그래서 $(U(E), Up)$는 $U \circ D^{\mathsf{E}}_{\Phi, \Psi}$의 극한이다.

함자 $U \circ D^{\mathsf{E}}_{\Phi, \Psi} : \mathsf{E} \to \mathbf{Set}_{\mathfrak{U}}$는 $\sigma$, $\tau$를 $U(\Phi) = (G, H, \varphi)$, $U(\Psi) = (G, H, \psi)$로 보내므로, 동등자의 (3)의 마지막 문장에 의해 $D^{\mathsf{E}}_{U(\Phi), U(\Psi)}$와 같다. 동등자의 (3)의 (ii)를 다시 쓰면 $(U(E), U(e))$, 곧 $(\beta(E), (\beta(E), G, \epsilon))$는 $\mathbf{Set}_{\mathfrak{U}}$에서 $U(\Phi)$와 $U(\Psi)$의 동등자이다.

$E' = \{g \in G : \varphi(g) = \psi(g)\}$이고 $\iota : E' \to G$가 포함함수이면 동등자의 (5)의 (ii)에 의해 $(E', (E', G, \iota))$도 동등자이다. 동등자의 (2)에 의해 $(\beta(E), G, \epsilon) \circ u = (E', G, \iota)$인 동형사상 $u = (E', \beta(E), \mu)$가 있고, [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (2)에 의해 $\mu : E' \to \beta(E)$는 전단사이며 $\epsilon \circ \mu = \iota$이다. 따라서 $\epsilon = \iota \circ \mu^{-1}$은 단사인 두 함수의 합성이어서 단사이고, $\mu$가 전사이므로 $\epsilon$의 상은 $\iota$의 상 $E'$이다.
:::

:::exercise[모노사상을 모노사상으로 보내지 않는 함자]
$M = (\mathbb{Z}_{\geq 0}, +)$([[monoid|모노이드]]의 (2)의 (i))라 하고, $\mathscr{C}_M$의 하나뿐인 대상은 항등원 $0$이다. $\mathfrak{U}$가 $\{0, 1\}$을 포함하는 집합이고 $S = \{0, 1\}$이며, $c : S \to S$를 값이 모두 $0$인 상수함수라 하자. $F$를 대상 $0$을 $S$로, 사상 $0$을 $(S, S, i_S)$로, $n \ge 1$인 사상 $n$을 $(S, S, c)$로 보내는 순서쌍이라 하자.

1. $F$가 함자 $\mathscr{C}_M \to \mathbf{Set}_{\mathfrak{U}}$임을 보여라.
2. $\mathscr{C}_M$에서 사상 $1$은 모노사상이지만 $F(1)$은 모노사상이 아님을 보여라.
3. $F$가 지키지 않는 극한을 하나 들어라.
:::

:::solution
**1.** 모든 값은 $\mathbf{Set}_{\mathfrak{U}}(S, S)$의 원소이므로 [[functor|함자]]의 (F1)이 성립하고, $1_0 = 0$이므로 (F3)은 $F(0) = (S, S, i_S)$이다. (F2)는 $F(m + n) = F(m) \circ F(n)$이다. $m = n = 0$이면 양변이 $(S, S, i_S)$이다. 그렇지 않으면 $m + n \ge 1$이므로 왼변은 $(S, S, c)$이고, 오른변의 함수는 $c \circ i_S$, $i_S \circ c$, $c \circ c$ 가운데 하나인데 셋 모두 $c$이다.

**2.** [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 정의에서 $\mathscr{C}_M$의 합성은 덧셈이다. $a, b \in \mathbb{Z}_{\geq 0}$이고 $1 \circ a = 1 \circ b$, 곧 $1 + a = 1 + b$이면 $a = b$이므로 [[monomorphism-and-epimorphism|모노사상과 에피사상]]의 정의에 의해 $1$은 모노사상이다. $c(0) = c(1)$이어서 $c$는 단사가 아니므로 같은 항목의 (7)에 의해 $F(1) = (S, S, c)$는 모노사상이 아니다.

**3.** [[monic-by-pullback|당김으로 보는 모노사상]]의 (5)에 의해, $F$가 도식 $D^{\mathsf{P}}_{1, 1}$의 극한을 지키면 $F(1)$이 모노사상이어야 한다. 2에 의해 그렇지 않으므로 $F$는 $D^{\mathsf{P}}_{1, 1}$의 극한을 지키지 않는다. 이 도식의 극한은 실제로 있다. 같은 항목의 (1)에 의해 대상 $0$과 두 항등사상 $1_0 = 0$의 세쌍 $(0, 0, 0)$이 $1$과 $1$의 당김이고, [[pullback|당김]]의 (3)의 (ii)에 의해 $p_1 = p_2 = 0$, $p_3 = 1$인 $(0, p)$가 극한이다. 그러나 $F$가 보내 얻는 $(S, (S, S, i_S), (S, S, i_S))$는 $\mathbf{Set}_{\mathfrak{U}}$에서 $F(1)$과 $F(1)$의 당김이 아니다. 실제로 $g_1 = (\{0\}, S, a_0)$, $g_2 = (\{0\}, S, a_1)$($a_0$, $a_1$은 $0$을 $0$, $1$로 보내는 함수)은 $c \circ a_0 = c \circ a_1$이지만, $i_S \circ k = a_0$이고 $i_S \circ k = a_1$인 함수 $k$는 없다.
:::
