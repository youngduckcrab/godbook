---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-20
---

:::exercise[두 원소 사슬에서 세 원소 사슬로 가는 함자의 범주]
$\preceq_2$를 정수의 $\le$를 $\{0, 1\}$로, $\preceq_3$을 $\{0, 1, 2\}$로 제한한 부분순서라 하고, $\mathscr{F} = [\mathscr{C}_{\preceq_2}, \mathscr{C}_{\preceq_3}]$이라 하자. $\mathscr{F}$의 대상과 사상은 각각 몇 개인가? $\mathscr{F}$의 동형사상은 무엇인가? $\mathscr{F}$에서 어느 쪽으로도 사상이 없는 두 대상이 있는가?
:::

:::solution
[[examples-of-functors|함자의 예]]의 (6)에 의해 함자 $\mathscr{C}_{\preceq_2} \to \mathscr{C}_{\preceq_3}$은 순서를 지키는 함수 $f : \{0, 1\} \to \{0, 1, 2\}$와 하나씩 짝지어지고, $f$가 순서를 지키는 것은 정확히 $f(0) \le f(1)$일 때이다. 그런 $f$를 값의 쌍 $(f(0), f(1))$로 적으면
$$
\begin{gathered}
(0, 0),\ (0, 1),\ (0, 2), \\
(1, 1),\ (1, 2),\ (2, 2)
\end{gathered}
$$
의 $6$개이므로 $\mathscr{F}$의 대상은 $6$개이다.

[[functor-category|함자 범주]]의 (1)과 (5)에 의해 $\mathscr{F}(F_f, F_g)$는 원소가 많아야 하나이고, 원소가 있는 것은 정확히 $f(0) \le g(0)$이고 $f(1) \le g(1)$일 때이다. 그래서 $f$마다 위의 여섯 쌍 가운데 두 성분이 모두 $f$의 성분 이상인 $g$를 센다.

- $f = (0, 0)$: $6$개.
- $f = (0, 1)$: $g(1) \ge 1$인 $(0, 1), (0, 2), (1, 1), (1, 2), (2, 2)$의 $5$개.
- $f = (0, 2)$: $g(1) = 2$인 $(0, 2), (1, 2), (2, 2)$의 $3$개.
- $f = (1, 1)$: $g(0) \ge 1$인 $(1, 1), (1, 2), (2, 2)$의 $3$개.
- $f = (1, 2)$: $(1, 2), (2, 2)$의 $2$개.
- $f = (2, 2)$: $1$개.

사상은 $6 + 5 + 3 + 3 + 2 + 1 = 20$개이다.

$\mathscr{F}$의 사상 집합은 모두 원소가 많아야 하나이므로, [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (3)에 의해 $\mathscr{F}$는 대상 위의 준순서 $\preceq_{\mathscr{F}}$를 정하고 사상은 그 원소와 하나씩 짝지어진다. $\mathscr{F}(F_f, F_g)$의 원소 $\varphi$가 동형사상이면 역사상이 $\mathscr{F}(F_g, F_f)$에 있으므로 $g \le f$도 성분마다 성립하고, 정수의 $\le$가 반대칭적이므로 $f = g$이다. 그러면 [[examples-of-functors|함자의 예]]의 (6)에 의해 $F_f = F_g$이고, $\mathscr{F}(F_f, F_f)$의 하나뿐인 원소는 항등사상 $1_{F_f}$이다. 거꾸로 항등사상은 동형사상이다. 따라서 동형사상은 여섯 항등사상뿐이다.

$f = (0, 2)$와 $g = (1, 1)$에서는 $f(0) < g(0)$이고 $f(1) > g(1)$이므로 $\mathscr{F}(F_f, F_g)$와 $\mathscr{F}(F_g, F_f)$가 모두 공집합이다. 위의 동형사상에 대한 논법과 같이 $F_f \preceq_{\mathscr{F}} F_g$이고 $F_g \preceq_{\mathscr{F}} F_f$이면 $f = g$이므로 $\preceq_{\mathscr{F}}$는 부분순서이지만, 이 두 대상 때문에 전순서가 아니다.
:::

:::exercise[ℤ₂ 가 맞바꿈으로 작용하는 두 집합 사이의 자연 변환]
$\mathbb{Z}_2$의 덧셈으로 이루는 모노이드를 $M$이라 하고([[integers-modulo-n|법 n의 정수]]의 (2)–(4)), $\{0, 1, 2\} \subseteq \mathfrak{U}$라 하자. $g : \{0, 1, 2\} \to \{0, 1, 2\}$를 $0$과 $1$을 맞바꾸고 $2$를 고정하는 함수, $s : \{0, 1\} \to \{0, 1\}$을 $0$과 $1$을 맞바꾸는 함수라 하자. 함자 $F, G : \mathscr{C}_M \to \mathbf{Set}_{\mathfrak{U}}$를
$$
\begin{gathered}
F([0]) = \{0, 1, 2\},\quad \\
F([1]) = (\{0, 1, 2\}, \{0, 1, 2\}, g), \\
G([0]) = \{0, 1\},\quad \\
G([1]) = (\{0, 1\}, \{0, 1\}, s)
\end{gathered}
$$
이고 사상 $[0]$을 항등사상으로 보내는 것으로 정한다. 이 둘이 함자임을 확인하고, $\operatorname{Nat}(F, G)$와 $\operatorname{Nat}(G, F)$의 원소의 개수를 구하라.
:::

:::solution
$\mathscr{C}_M$의 대상은 $[0]$ 하나, 사상은 $[0]$과 $[1]$이고 합성은 덧셈이다([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]). [[functor|함자]]의 (F1)과 (F3)은 정의에서 바로 나온다. (F2)는 한쪽이 $[0]$인 쌍에서는 $[0]$의 상이 항등사상이므로 성립하고, 남은 쌍 $([1], [1])$에서는 $[1] + [1] = [0]$이므로 $g \circ g$와 $s \circ s$가 항등함수라는 것이다. $g(g(0)) = g(1) = 0$, $g(g(1)) = 1$, $g(g(2)) = 2$이고 $s$도 같으므로 $F$와 $G$는 함자이다.

[[natural-transformation|자연 변환]]의 정의에서 $\alpha \in \operatorname{Nat}(F, G)$는 대상 $[0]$에서의 성분 하나로 정해지고, (N1)에 의해 그것은 [[categories-of-structures|집합·군·위상공간의 범주]]의 (1)의 사상 $(\{0, 1, 2\}, \{0, 1\}, h)$이다. (N2)는 사상 $[0]$에서는 양쪽이 모두 성분 자신이라 저절로 성립하고, 사상 $[1]$에서는 $s \circ h = h \circ g$라는 조건이다.

**$\operatorname{Nat}(F, G)$.** $s \circ h = h \circ g$이면 $x = 2$에서 $s(h(2)) = h(g(2)) = h(2)$이다. 그런데 $s(0) = 1$, $s(1) = 0$이므로 $s$는 고정점이 없다. 따라서 그런 $h$는 없고 $\operatorname{Nat}(F, G) = \emptyset$이다.

**$\operatorname{Nat}(G, F)$.** 같은 방법으로 원소는 $g \circ h = h \circ s$인 $h : \{0, 1\} \to \{0, 1, 2\}$와 하나씩 짝지어진다. 이 조건은 $x = 0$에서 $g(h(0)) = h(1)$이고 $x = 1$에서 $g(h(1)) = h(0)$이다. 첫째 식으로 $h(1)$이 $h(0)$에서 정해지고, 그때 $g(h(1)) = g(g(h(0))) = h(0)$이므로 둘째 식은 저절로 성립한다. $h(0)$은 $0$, $1$, $2$ 가운데 아무것이나 되므로
$$
\begin{gathered}
(h(0), h(1)) = (0, 1),\ (1, 0),\ (2, 2)
\end{gathered}
$$
의 $3$개이다. $|\operatorname{Nat}(G, F)| = 3$이다.
:::

:::exercise[법 6 의 정수의 곱셈 모노이드에서 제곱 사상이 주는 함자]
$M = (\mathbb{Z}_6, \cdot)$를 곱셈 모노이드라 하고 $q : M \to M$을 $q([a]) = [a]^2 = [a][a]$로 정하자.

1. $q$가 모노이드 준동형임을 보여라.
2. [[examples-of-functors|함자의 예]]의 (5)의 함자 $F_{i}$, $F_q : \mathscr{C}_M \to \mathscr{C}_M$에 대하여 $\operatorname{Nat}(F_i, F_q)$와 $\operatorname{Nat}(F_q, F_i)$를 구하라. 여기서 $i$는 $M$ 위의 항등함수이다.
3. $F_i$와 $F_q$는 대상에서 같은 값을 갖지만 자연 동형이 아님을 보여라.
:::

:::solution
[[integers-modulo-n|법 n의 정수]]의 (2)–(4)에 의해 $M$은 항등원이 $[1]$인 모노이드이고 곱셈은 교환법칙을 만족한다.

**(1)** 교환법칙과 결합법칙에 의해 $q([a][b]) = [a][b][a][b] = [a][a][b][b] = q([a])q([b])$이고 $q([1]) = [1]$이다.

**(2)** $\mathscr{C}_M$의 대상은 $[1]$ 하나이므로 $\alpha \in \operatorname{Nat}(F_i, F_q)$는 성분 하나 $\alpha_{[1]} = [b] \in M$으로 정해지고, (N1)은 모든 $[b]$에서 성립한다([[natural-transformation|자연 변환]]). (N2)는 모든 $[a]$에서 $F_q([a]) \circ [b] = [b] \circ F_i([a])$, 곧 $[a]^2[b] = [b][a]$이다. 교환법칙에 의해 이것은 $[b]([a]^2 - [a]) = [0]$과 같다. $[a]^2 - [a]$를 $[0], \dots, [5]$에서 계산하면
$$
\begin{gathered}
[0],\ [0],\ [2],\ [6] = [0], \\
[12] = [0],\ [20] = [2]
\end{gathered}
$$
이므로 조건은 $[2][b] = [0]$이다. $[2][b]$는 $b = 0, 1, 2, 3, 4, 5$에서 $[0], [2], [4], [0], [2], [4]$이므로 $[b] = [0]$이나 $[3]$이다. 따라서 $\operatorname{Nat}(F_i, F_q)$는 성분이 $[0]$인 것과 $[3]$인 것의 두 원소를 갖는다. $\operatorname{Nat}(F_q, F_i)$의 조건은 $[a][b] = [b][a]^2$이고 교환법칙에 의해 같은 조건이므로, 이것도 성분이 $[0]$, $[3]$인 두 원소를 갖는다.

**(3)** 두 함자는 하나뿐인 대상 $[1]$을 $[1]$로 보낸다. 자연 동형 $\alpha : F_i \to F_q$가 있다면 [[natural-isomorphism|자연 동형]]의 (1)에 의해 $\alpha_{[1]}$은 $\mathscr{C}_M$의 동형사상이고, [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (6)에 의해 $M$의 가역원이다. 그러나 (2)에서 $\alpha_{[1]}$은 $[0]$이나 $[3]$이고, $[0][x] = [0]$, $[3][x] \in \{[0], [3]\}$이므로 둘 다 $[1]$을 곱으로 만들지 못해 가역원이 아니다. 따라서 $F_i$와 $F_q$는 자연 동형이 아니다. $q([2]) = [4] \ne [2]$이므로 두 함자는 서로 다르기도 하다.
:::

:::exercise[충실하고 충만한 함자를 왼쪽에 붙인 자연 변환]
$F, G : \mathscr{A} \to \mathscr{B}$와 $H : \mathscr{B} \to \mathscr{C}$가 함자이고 $H$가 충실하고 충만하다고 하자.

1. $\alpha$에 $H\alpha$를 대응시키는 함수 $\operatorname{Nat}(F, G) \to \operatorname{Nat}(H \circ F, H \circ G)$가 전단사임을 증명하라.
2. $\alpha \in \operatorname{Nat}(F, G)$가 자연 동형인 것은 정확히 $H\alpha$가 자연 동형일 때임을 증명하라.
:::

:::solution
$H\alpha$는 [[whiskering-and-interchange|위스커링과 교환 법칙]]의 것이고 $(H\alpha)_A = H(\alpha_A)$이다. 그 (1)에 의해 $H\alpha$는 $H \circ F$에서 $H \circ G$로의 자연 변환이므로 함수는 잘 정해져 있다.

**(1)** 단사: $H\alpha = H\alpha'$이면 모든 $A$에서 $H(\alpha_A) = H(\alpha'_A)$이고, $\alpha_A$와 $\alpha'_A$는 같은 사상 집합 $\mathscr{B}(F(A), G(A))$에 있으므로 $H$가 충실하다는 것에서 $\alpha_A = \alpha'_A$이다. 따라서 $\alpha = \alpha'$이다.

전사: $\beta \in \operatorname{Nat}(H \circ F, H \circ G)$라 하자. 대상 $A$마다 $\beta_A \in \mathscr{C}(H(F(A)), H(G(A)))$이고, $H$가 충만하고 충실하므로 $H(a) = \beta_A$인 $a \in \mathscr{B}(F(A), G(A))$가 정확히 하나 있다. 이 하나뿐인 $a$를 $A$에서의 값으로 하는 함수를 $\alpha : \operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$로 두면 (N1)이 성립한다. $f \in \mathscr{A}(A, A')$이면 [[functor|함자]]의 (F2)와 $\beta$의 (N2)에 의해
$$
\begin{aligned}
H(G(f) \circ \alpha_A) &= H(G(f)) \circ \beta_A \\
&= \beta_{A'} \circ H(F(f)) \\
&= H(\alpha_{A'} \circ F(f))
\end{aligned}
$$
이다. $G(f) \circ \alpha_A$와 $\alpha_{A'} \circ F(f)$는 둘 다 $\mathscr{B}(F(A), G(A'))$에 있으므로 $H$가 충실하다는 것에서 같다. 곧 $\alpha$는 (N2)를 만족하는 자연 변환이고 $H\alpha = \beta$이다.

**(2)** [[natural-isomorphism|자연 동형]]의 (1)에 의해 $\alpha$가 자연 동형인 것은 정확히 모든 $A$에서 $\alpha_A$가 동형사상일 때이고, $H\alpha$가 자연 동형인 것은 정확히 모든 $A$에서 $H(\alpha_A)$가 동형사상일 때이다. [[faithful-and-full-functor|충실한 함자와 충만한 함자]]의 (3)의 (i)에 의해 $H$가 충실하고 충만하므로 $\alpha_A$가 동형사상인 것은 정확히 $H(\alpha_A)$가 동형사상일 때이다. 두 조건은 같다.
:::

:::exercise[𝔘 = {0, 1, 2} 의 집합의 범주와 표준 집합 넷의 충만 부분범주]
$\mathfrak{U} = \{0, 1, 2\}$라 하고, $\mathbf{Set}_{\mathfrak{U}}$에서 $O = \{\emptyset, \{0\}, \{0, 1\}, \{0, 1, 2\}\}$가 정하는 충만 부분범주를 $\mathscr{S}$, 그 포함 함자를 $I : \mathscr{S} \to \mathbf{Set}_{\mathfrak{U}}$라 하자.

1. $I$의 본질적 전사의 증인 $(G_0, \varepsilon)$은 모두 몇 개인가?
2. $I$가 동치를 주는 함자임을 보여라.
3. $\mathscr{S}$와 $\mathbf{Set}_{\mathfrak{U}}$는 동형인 범주가 아님을 보여라.
:::

:::solution
충만 부분범주와 포함 함자는 [[subcategory|부분범주]]의 (3), (4)의 것이고, 본질적 전사의 증인은 [[equivalence-criterion|범주의 동치의 판정]]의 것이다. $O$의 원소는 크기가 $0, 1, 2, 3$인 것이 하나씩이다.

**(1)** $(G_0, \varepsilon)$이 증인이면 대상 $B$마다 $\varepsilon_B$는 $I(G_0(B)) = G_0(B)$에서 $B$로의 동형사상이다. [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (2)에 의해 그런 사상이 있으면 $|G_0(B)| = |B|$이고, 사상은 정확히 전단사 $G_0(B) \to B$에 정의역과 공역을 붙인 것이다. 그러므로 $G_0(B)$는 $O$에서 크기가 $|B|$인 하나뿐인 원소로 정해지고, $\varepsilon_B$는 전단사 $G_0(B) \to B$ 가운데 아무것이나 된다. 거꾸로 이렇게 정한 $(G_0, \varepsilon)$은 증인이다. [[number-of-injections|단사의 개수와 순열의 수]]의 (8)에 의해 $|B| = n$이면 $\varepsilon_B$를 고르는 방법은 $P(n, n)$가지이다.

$\mathbf{Set}_{\mathfrak{U}}$의 여덟 대상에서 이 수는 $\emptyset$에서 $1$, 원소가 하나인 셋에서 $1$씩, 원소가 둘인 셋에서 $2$씩, $\mathfrak{U}$에서 $6$이다. 증인은 대상마다 하나씩 $\varepsilon_B$를 정한 것이므로, 여덟 대상을 차례로 늘어놓고 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (4)를 쓰면 그 개수는
$$
1 \cdot 1 \cdot 1 \cdot 1 \cdot 2 \cdot 2 \cdot 2 \cdot 6 = 48
$$
이다.

**(2)** 부분범주의 (4)에 의해 $I$는 충실하고, $\mathscr{S}$가 충만 부분범주이므로 충만하다. (1)에 의해 $I$의 본질적 전사의 증인이 있다. 범주의 동치의 판정의 (3)에 의해 $I$는 동치를 주는 함자이다. 예를 들어 $G_0(B)$를 크기가 같은 $O$의 원소로, $\varepsilon_B$를 $G_0(B)$의 원소를 작은 것부터 $B$의 원소에 작은 것부터 보내는 전단사로 두면 하나의 증인이 된다.

**(3)** $\operatorname{Ob}\mathscr{S} = O$는 원소가 $4$개이고, 함수의 개수와 멱집합의 원소의 개수의 (5)의 (ii)에 의해 $\operatorname{Ob}\mathbf{Set}_{\mathfrak{U}} = \mathscr{P}(\mathfrak{U})$는 원소가 $2^3 = 8$개이다. [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]에 의해 두 집합 사이에는 전단사가 없다. [[isomorphism-of-categories|범주의 동형]]의 (2)에 의해 범주의 동형 $\mathscr{S} \to \mathbf{Set}_{\mathfrak{U}}$는 대상에서 전단사여야 하므로 없다.
:::

:::exercise[집합의 범주의 항등 함자에서 자기 자신으로의 자연 변환]
$\mathfrak{U}$가 집합이라 하자.

1. $\operatorname{Nat}(1_{\mathbf{Set}_{\mathfrak{U}}}, 1_{\mathbf{Set}_{\mathfrak{U}}})$의 원소는 $1_{1_{\mathbf{Set}_{\mathfrak{U}}}}$ 하나뿐임을 증명하라.
2. $\mathfrak{U} = \{0, 1\}$이면, 대상 $A$마다 $\alpha_A$가 $A$에서 $A$로의 동형사상인 함수 $\alpha : \operatorname{Ob}\mathbf{Set}_{\mathfrak{U}} \to \operatorname{Mor}\mathbf{Set}_{\mathfrak{U}}$는 몇 개인가? 그 가운데 자연 변환은 몇 개인가?
:::

:::solution
$\mathbf{Set}_{\mathfrak{U}}$의 사상은 [[categories-of-structures|집합·군·위상공간의 범주]]의 (1)의 세쌍이다. $\mathscr{E} = 1_{\mathbf{Set}_{\mathfrak{U}}}$라 하자.

**(1)** $\alpha \in \operatorname{Nat}(\mathscr{E}, \mathscr{E})$라 하자. (N1)에 의해 대상 $A$마다 $\alpha_A = (A, A, a_A)$인 함수 $a_A : A \to A$가 있다. $x \in A$이면 $\{x\} \subseteq A \subseteq \mathfrak{U}$이므로 $\{x\}$는 대상이고, 값이 $x$인 함수 $j : \{x\} \to A$로 사상 $(\{x\}, A, j)$가 있다. $\{x\}$에서 $\{x\}$로의 함수는 항등함수 하나뿐이므로 $a_{\{x\}}(x) = x$이다. 이 사상에서의 (N2)는
$$
\begin{aligned}
&(\{x\}, A, j) \circ (\{x\}, \{x\}, a_{\{x\}}) \\
&\quad = (A, A, a_A) \circ (\{x\}, A, j)
\end{aligned}
$$
이고, 셋째 성분을 $x$에서 계산하면 $j(a_{\{x\}}(x)) = x$와 $a_A(j(x)) = a_A(x)$이므로 $a_A(x) = x$이다. 모든 $x \in A$에서 그러므로 $a_A$는 항등함수이고 $\alpha_A = 1_A$이다. $A = \emptyset$이면 $a_A$는 빈 함수이고 역시 $\alpha_\emptyset = 1_\emptyset$이다. 따라서 $\alpha = 1_{\mathscr{E}}$이다. 거꾸로 [[natural-transformation|자연 변환]]의 (2)에 의해 $1_{\mathscr{E}}$는 자연 변환이다.

**(2)** 대상은 $\emptyset$, $\{0\}$, $\{1\}$, $\{0, 1\}$이다. [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (2)에 의해 $A$에서 $A$로의 동형사상은 전단사 $A \to A$에 $A$를 붙인 것이다. 앞의 세 대상에서는 항등함수 하나뿐이고, $\{0, 1\}$에서는 항등함수와 $0$, $1$을 맞바꾸는 함수 $t$의 둘이다. 그래서 그런 $\alpha$는 $1 \cdot 1 \cdot 1 \cdot 2 = 2$개이다. (1)에 의해 그 가운데 자연 변환은 $1_{\mathscr{E}}$ 하나뿐이다. $\alpha_{\{0, 1\}} = (\{0, 1\}, \{0, 1\}, t)$인 다른 하나는 성분이 모두 동형사상인데도, 사상 $(\{0\}, \{0, 1\}, j)$($j(0) = 0$)에서 $t(j(0)) = 1 \ne 0 = j(0)$이므로 자연성 네모가 성립하지 않는다.
:::
