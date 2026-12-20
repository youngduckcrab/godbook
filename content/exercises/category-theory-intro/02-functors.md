---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-20
---

:::exercise[세 원소 사슬에서 6 의 약수의 나누어떨어짐으로 가는 함자]
$\preceq$를 정수의 $\le$를 $\{0, 1, 2\}$로 제한한 부분순서라 하고, $\mid$를 나누어떨어짐을 $D = \{1, 2, 3, 6\}$으로 제한한 부분순서라 하자. 함자 $\mathscr{C}_{\preceq} \to \mathscr{C}_{\mid}$는 몇 개인가? 그 가운데 충실한 것과 충만한 것은 각각 몇 개인가?
:::

:::solution
[[examples-of-functors|함자의 예]]의 (6)에 의해 함자 $\mathscr{C}_{\preceq} \to \mathscr{C}_{\mid}$는 순서를 지키는 함수 $f : \{0, 1, 2\} \to D$와 하나씩 짝지어진다($F = F_f$, $f = F_{\mathrm{Ob}}$). $f$가 순서를 지키는 것은 정확히 $f(0) \mid f(1)$이고 $f(1) \mid f(2)$일 때이다. 이 둘이면 추이성에 의해 $f(0) \mid f(2)$이고, 나머지 쌍 $x \le x$는 반사성으로 저절로 성립한다.

가운데 값 $b = f(1)$로 나누어 센다. $D$에서 $b$의 약수의 개수와 $b$의 배수의 개수를 곱하면 된다.

- $b = 1$: 약수 $1$개, 배수 $4$개이므로 $4$개.
- $b = 2$: 약수 $1, 2$와 배수 $2, 6$이므로 $4$개.
- $b = 3$: 약수 $1, 3$과 배수 $3, 6$이므로 $4$개.
- $b = 6$: 약수 $4$개, 배수 $6$ 하나이므로 $4$개.

함자는 모두 $16$개이다.

[[faithful-and-full-functor|충실한 함자와 충만한 함자]]의 (6)의 (iv)에 의해 $F_f$는 모두 충실하므로 $16$개가 모두 충실하다. 같은 곳에 의해 $F_f$가 충만한 것은 정확히 $f(x) \mid f(y)$이면 $x \le y$일 때이다. $f(0) = f(1)$이면 $f(1) \mid f(0)$인데 $1 \le 0$이 아니므로 충만하지 않다. 같은 까닭으로 $f(1) = f(2)$이어도 충만하지 않다. 그러면 $f(0)$, $f(1)$, $f(2)$는 서로 다르고 $f(0) \mid f(1) \mid f(2)$이므로, $D$에서 이런 세 수는 $(1, 2, 6)$과 $(1, 3, 6)$뿐이다. 두 경우 모두 $f(x) \mid f(y)$인 $(x, y)$는 $x \le y$인 것뿐이다. 예를 들어 $(1, 2, 6)$에서 $2 \mid 1$, $6 \mid 1$, $6 \mid 2$는 거짓이다. 충만한 함자는 $2$개이다.
:::

:::exercise[덧셈군 ℤ₂ 의 범주에서 집합의 범주로 가는 함자의 개수]
$\mathbb{Z}_2$의 덧셈으로 이루는 모노이드를 $M$이라 하자([[integers-modulo-n|법 n의 정수]]의 (2)–(4)). $\mathfrak{U}$가 집합이라 하자.

1. 함자 $F : \mathscr{C}_M \to \mathbf{Set}_{\mathfrak{U}}$는 $\mathfrak{U}$의 부분집합 $A$와 $g \circ g = i_A$인 함수 $g : A \to A$의 쌍과 하나씩 짝지어짐을 보여라.
2. $\mathfrak{U} = \{0, 1, 2\}$이면 이런 함자는 몇 개인가?
:::

:::solution
**(1)** $M$의 항등원은 $[0]$이고 원소는 $[0]$, $[1]$ 둘이다(법 n의 정수의 (1), (4)). [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 정의에 의해 $\mathscr{C}_M$의 대상은 $[0]$ 하나, 사상은 $[0]$과 $[1]$이고, 합성은 덧셈이다.

함자 $F$가 있다고 하자. $A = F_{\mathrm{Ob}}([0]) \subseteq \mathfrak{U}$이고, [[functor|함자]]의 (F1)에 의해 $F([1])$은 $A$에서 $A$로의 사상이므로 [[categories-of-structures|집합·군·위상공간의 범주]]의 (1)에 의해 $F([1]) = (A, A, g)$인 함수 $g : A \to A$가 있다. (F3)에 의해 $F_{\mathrm{Mor}}([0]) = 1_A = (A, A, i_A)$이고, (F2)에 의해
$$
\begin{aligned}
(A, A, i_A) &= F_{\mathrm{Mor}}([0]) \\
&= F([1] + [1]) \\
&= F([1]) \circ F([1]) \\
&= (A, A, g \circ g)
\end{aligned}
$$
이므로 $g \circ g = i_A$이다. $F$에 $(A, g)$를 대응시키면 $F$의 두 성분은 $F_{\mathrm{Ob}}([0]) = A$, $F_{\mathrm{Mor}}([0]) = (A, A, i_A)$, $F_{\mathrm{Mor}}([1]) = (A, A, g)$로 $(A, g)$가 정하므로 이 대응은 단사이다.

거꾸로 $A \subseteq \mathfrak{U}$와 $g \circ g = i_A$인 $g$가 있으면, 대상 $[0]$을 $A$로, 사상 $[0]$을 $(A, A, i_A)$로, $[1]$을 $(A, A, g)$로 보내는 $F$를 정한다. (F1)과 (F3)은 정의에서 바로 나온다. (F2)는 네 쌍에서 확인한다. $[0] + x = x + [0] = x$이고 $(A, A, i_A)$는 $\mathbf{Set}_{\mathfrak{U}}$의 항등사상이므로 한쪽이 $[0]$인 세 쌍에서 성립하고, $[1] + [1] = [0]$에서는 위의 등식을 거꾸로 읽으면 된다. 따라서 대응은 전사이다.

**(2)** (1)에 의해 $\mathfrak{U}$의 부분집합 $A$마다 $g \circ g = i_A$인 $g : A \to A$를 세어 더한다. 그런 $g$는 $g$ 자신이 역함수이므로 전단사이고, $g(a) = b \ne a$이면 $g(b) = g(g(a)) = a$이다. 그래서 $g$는 원소들을 짝지어 맞바꾸고 나머지를 고정한다.

- $A = \emptyset$: 빈 함수 $1$개.
- $|A| = 1$: 항등함수 $1$개. 이런 $A$가 $3$개.
- $|A| = 2$: 항등함수와 두 원소를 맞바꾸는 함수의 $2$개. 이런 $A$가 $3$개.
- $A = \{0, 1, 2\}$: 원소가 셋이므로 짝지어 맞바꾸는 쌍은 많아야 하나이고, 항등함수와 한 쌍을 맞바꾸는 $3$개를 더해 $4$개.

함자는 $1 + 3 \cdot 1 + 3 \cdot 2 + 4 = 14$개이다.
:::

:::exercise[준순서의 범주로 가는 함자는 대상의 값이 정한다]
$\mathscr{A}$가 범주이고 $(S, \preceq)$가 준순서집합이라 하자.

1. $F, G : \mathscr{A} \to \mathscr{C}_{\preceq}$가 함자이고 $F_{\mathrm{Ob}} = G_{\mathrm{Ob}}$이면 $F = G$임을 증명하라.
2. 함수 $h : \operatorname{Ob}\mathscr{A} \to S$가 어떤 함자 $F$의 $F_{\mathrm{Ob}}$인 것은 정확히 $\mathscr{A}(X, Y) \ne \emptyset$인 모든 대상 $X$, $Y$에서 $h(X) \preceq h(Y)$일 때임을 증명하라.
3. $M$이 모노이드이면 함자 $\mathscr{C}_M \to \mathscr{C}_{\preceq}$는 $S$의 원소와 하나씩 짝지어짐을 보여라.
:::

:::solution
**(1)** $f \in \mathscr{A}(X, Y)$라 하자. [[functor|함자]]의 (F1)에 의해 $F(f)$와 $G(f)$는 둘 다 $\mathscr{C}_{\preceq}(F(X), F(Y))$에 속한다. [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (1)에 의해 이 집합은 원소가 많아야 하나이므로 $F(f) = G(f)$이다. 따라서 $F_{\mathrm{Mor}} = G_{\mathrm{Mor}}$이고 $F = G$이다.

**(2)** $h = F_{\mathrm{Ob}}$이고 $f \in \mathscr{A}(X, Y)$이면 $F(f) \in \mathscr{C}_{\preceq}(h(X), h(Y))$이므로 이 집합은 공집합이 아니고, 준순서와 모노이드가 정하는 범주의 (1)에 의해 $h(X) \preceq h(Y)$이다.

거꾸로 조건이 성립하면 $f \in \operatorname{Mor}\mathscr{A}$에서의 값이 $(h(\operatorname{dom} f), h(\operatorname{cod} f))$인 함수 $F_{\mathrm{Mor}}$를 정한다. 조건에 의해 이 순서쌍은 $\preceq$의 원소, 곧 $\mathscr{C}_{\preceq}$의 사상이다. $F = (h, F_{\mathrm{Mor}})$가 함자임을 보이자. (F1)은 $\mathscr{C}_{\preceq}$에서 $(x, y)$의 정의역이 $x$, 공역이 $y$라는 것에서 나온다. $(g, f)$가 합성할 수 있고 $f : X \to Y$, $g : Y \to Z$이면 [[category|범주]]의 (C2)에 의해 $g \circ f : X \to Z$이므로
$$
\begin{aligned}
&F(g \circ f) = (h(X), h(Z)) \\
&\quad = (h(Y), h(Z)) \circ (h(X), h(Y)) \\
&\quad = F(g) \circ F(f)
\end{aligned}
$$
이고 (F2)가 성립한다. (C1)에 의해 $F(1_X) = (h(X), h(X)) = 1_{h(X)}$이므로 (F3)이 성립한다.

**(3)** $\mathscr{C}_M$의 대상은 항등원 $e$ 하나이고 $\mathscr{C}_M(e, e) = M \ne \emptyset$이다(준순서와 모노이드가 정하는 범주의 (5)). 함수 $\{e\} \to S$는 값 $x = h(e)$ 하나로 정해지고, $x \preceq x$는 늘 참이므로 (2)의 조건은 모든 $x$에서 성립한다. (1)과 (2)에 의해 $F$에 $F(e)$를 대응시키는 함수는 함자 전체에서 $S$로의 전단사이다. $x$에 대응하는 함자는 $M$의 모든 원소를 $1_x = (x, x)$로 보낸다.
:::

:::exercise[모노이드의 곱셈이 함자가 되는 조건]
$(M, \ast)$가 모노이드이고 $e$가 그 항등원이라 하자. [[opposite-and-product-category|반대 범주와 곱 범주]]의 곱 범주 $\mathscr{C}_M \times \mathscr{C}_M$에서 $\mathscr{C}_M$으로, 대상 $(e, e)$를 $e$로, 사상 $(a, b)$를 $a \ast b$로 보내는 대응을 $F$라 하자.

1. $F$가 함자인 것은 정확히 $M$이 교환법칙을 만족할 때임을 증명하라.
2. $X = \{1, 2, 3\}$ 위의 대칭군 $S_X$에서 $F$가 함자가 아님을 보이는 사상의 쌍을 하나 들어라.
:::

:::solution
**(1)** [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 정의와 반대 범주와 곱 범주의 곱 범주의 정의에 의해, $\mathscr{C}_M \times \mathscr{C}_M$의 대상은 $(e, e)$ 하나이고, 사상은 $M \times M$의 원소이며, 모든 쌍이 합성할 수 있고 $(a, b) \circ (a', b') = (a \ast a', b \ast b')$이다. 항등사상은 $(e, e)$이다.

[[functor|함자]]의 (F1)은 대상이 하나씩이라 저절로 성립하고, (F3)은 $F(e, e) = e \ast e = e = 1_e$이므로 성립한다. (F2)는 모든 $a, a', b, b' \in M$에서
$$
(a \ast a') \ast (b \ast b') = (a \ast b) \ast (a' \ast b')
$$
라는 조건이다. $M$이 교환법칙을 만족하면 결합법칙과 함께 양쪽이 모두 $a \ast a' \ast b \ast b'$의 순서를 바꾼 것이므로 같다. 구체적으로 오른쪽은 $a \ast (b \ast a') \ast b' = a \ast (a' \ast b) \ast b'$이다. 거꾸로 이 조건이 모든 원소에서 성립하면 $a = b' = e$로 두어 $a' \ast b = b \ast a'$을 얻는다. 곧 $M$은 교환법칙을 만족한다.

**(2)** $\tau$를 $1$과 $2$를 맞바꾸고 $3$을 고정하는 치환, $\sigma$를 $2$와 $3$을 맞바꾸고 $1$을 고정하는 치환이라 하자. [[symmetric-group|대칭군]]의 (1)에 의해 곱은 합성이므로 $(\tau\sigma)(1) = \tau(\sigma(1)) = \tau(1) = 2$이고 $(\sigma\tau)(1) = \sigma(\tau(1)) = \sigma(2) = 3$이다. 사상 $(e, \sigma)$와 $(\tau, e)$에서
$$
\begin{gathered}
F((e, \sigma) \circ (\tau, e)) = F(\tau, \sigma) = \tau\sigma, \\
F(e, \sigma) \circ F(\tau, e) = \sigma\tau
\end{gathered}
$$
이고 $\tau\sigma \ne \sigma\tau$이므로 (F2)가 성립하지 않는다.
:::

:::exercise[6 의 약수의 나누어떨어짐이 정하는 범주의 자기 함자와 자기 동형]
$\mid$를 나누어떨어짐을 $D = \{1, 2, 3, 6\}$으로 제한한 부분순서라 하자. 함자 $\mathscr{C}_{\mid} \to \mathscr{C}_{\mid}$는 몇 개인가? 그 가운데 범주의 동형은 몇 개인가?
:::

:::solution
[[examples-of-functors|함자의 예]]의 (6)에 의해 함자 $\mathscr{C}_{\mid} \to \mathscr{C}_{\mid}$는 순서를 지키는 함수 $f : D \to D$와 하나씩 짝지어진다. $D$의 원소 사이의 나누어떨어짐은 $1 \mid x$, $x \mid 6$($x \in D$), $x \mid x$뿐이다($2 \nmid 3$, $3 \nmid 2$). 그래서 $f$가 순서를 지키는 것은 정확히 $f(1) \mid f(2) \mid f(6)$이고 $f(1) \mid f(3) \mid f(6)$일 때이다.

$a = f(1)$, $d = f(6)$으로 나누어 세면, $a \mid d$이고 $f(2)$, $f(3)$은 각각 $a \mid y \mid d$인 $y \in D$ 가운데 아무것이나 된다. 그런 $y$의 개수를 $c(a, d)$라 하면 $c(1, 1) = c(2, 2) = c(3, 3) = c(6, 6) = 1$, $c(1, 2) = c(1, 3) = c(2, 6) = c(3, 6) = 2$, $c(1, 6) = 4$이다. 함자의 개수는 $a \mid d$인 아홉 쌍 $(a, d)$마다 $c(a, d)^2$을 더한
$$
\begin{aligned}
&1 + 1 + 1 + 1 + 4 + 4 \\
&\quad + 4 + 4 + 16 = 36
\end{aligned}
$$
이다.

[[isomorphism-of-categories|범주의 동형]]의 (7)의 (ii)에 의해 $F_f$가 범주의 동형인 것은 정확히 $f$가 전단사이고 $f^{-1}$도 순서를 지킬 때이다. 그런 $f$에서 모든 $x$에 $f(1) \mid f(x)$이고 $f$가 전사이므로 $f(1)$은 $D$의 모든 원소를 나누고, 그런 원소는 $1$뿐이므로 $f(1) = 1$이다. 같은 까닭으로 $f(6)$은 $D$의 모든 원소의 배수이므로 $f(6) = 6$이다. 그러면 $f$는 $\{2, 3\}$을 자기 자신으로 보내는 전단사이고, 항등함수이거나 $2$와 $3$을 맞바꾸는 함수이다. 두 함수 모두 자기 자신이 역함수이고 위의 판정 $f(1) \mid f(2) \mid f(6)$, $f(1) \mid f(3) \mid f(6)$을 만족하므로 순서를 지킨다. 범주의 동형은 $2$개이다.
:::

:::exercise[한 점 범주에서 음이 아닌 정수의 덧셈 범주를 거쳐 돌아오는 두 함자]
$\mathscr{T}$를 원소가 하나인 모노이드 $(\{x\}, \ast)$([[monoid|모노이드]]의 (2)의 (v))가 정하는 범주 $\mathscr{C}_{\{x\}}$라 하고, $N = (\mathbb{Z}_{\ge 0}, +)$라 하자. 함자 $F : \mathscr{T} \to \mathscr{C}_N$과 $G : \mathscr{C}_N \to \mathscr{T}$로서 $G \circ F = 1_{\mathscr{T}}$이고, $F$는 충만하지 않고 $G$는 충실하지 않은 것을 만들어라. 이것이 [[faithful-and-full-functor|충실한 함자와 충만한 함자]]의 (2)의 (iii), (iv)에 대해 무엇을 보여 주는지 설명하라.
:::

:::solution
$\varphi : \{x\} \to \mathbb{Z}_{\ge 0}$을 $\varphi(x) = 0$으로, $\psi : \mathbb{Z}_{\ge 0} \to \{x\}$를 값이 늘 $x$인 함수로 두자. $\varphi(x \ast x) = 0 = 0 + 0$이고 $\varphi$는 항등원을 항등원으로 보내므로 모노이드 준동형이다. $\psi(m + n) = x = x \ast x$이고 $\psi(0) = x$이므로 $\psi$도 모노이드 준동형이다. [[examples-of-functors|함자의 예]]의 (5)에 의해 $F = F_\varphi$와 $G = F_\psi$는 함자이다.

$G \circ F$는 $\mathscr{T}$에서 $\mathscr{T}$로의 함자이고, [[functor|함자]]의 합성의 정의에 의해 그 사상 성분은 $\psi \circ \varphi$이다. $\psi(\varphi(x)) = x$이므로 사상 성분은 $\{x\}$ 위의 항등함수이고, 대상 성분도 $\{x\}$ 위의 함수이므로 항등함수이다. 따라서 $G \circ F = 1_{\mathscr{T}}$이다.

충실한 함자와 충만한 함자의 (6)의 (iii)에 의해 $F_\varphi$가 충만한 것은 정확히 $\varphi$가 전사일 때인데 $1 \notin \varphi(\{x\})$이므로 $F$는 충만하지 않다. $F_\psi$가 충실한 것은 정확히 $\psi$가 단사일 때인데 $\psi(0) = \psi(1)$이므로 $G$는 충실하지 않다.

(2)의 (i)에 의해 $G \circ F = 1_{\mathscr{T}}$는 충실하고 충만하다. (iii)은 이때 $F$가 충실하다고 말하고, 실제로 (6)의 (iii)에 의해 $\varphi$가 단사이므로 $F$는 충실하다. 그러나 이 예에서 $G$는 충실하지 않으므로, (iii)의 결론을 $G$로 바꿀 수는 없다. 또 $G \circ F$가 충만한데 $F$는 충만하지 않으므로, (iv)에서 "$G$가 충실하다"는 가정을 뺄 수 없다.
:::
