---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-20
---

:::exercise[두 글자 알파벳에서 정수의 곱셈으로 가는 준동형]
$X = \{a, b\}$($a \ne b$)이고 $M = (\mathbb{Z}, \cdot)$([[monoid|모노이드]]의 (2)의 (ii))이며, $w : X \to \mathbb{Z}$를 $w(a) = 2$, $w(b) = -1$로 정한다. $f$를 $f \circ \iota_X = w$인 하나뿐인 모노이드 준동형 $X^* \to M$이라 하자.

1. $s \in X^*$에서 $s$의 값이 $a$, $b$인 자리의 개수를 $n_a(s) = |\{k : s(k) = a\}|$, $n_b(s) = |\{k : s(k) = b\}|$로 쓰면 $f(s) = 2^{n_a(s)}(-1)^{n_b(s)}$임을 보여라.
2. 길이가 $4$이고 $f(s) = 4$인 $s \in X^*$는 몇 개인가?
:::

:::solution
**1.** [[free-monoid|자유 모노이드]]의 (2)에 의해 $f(\varepsilon) = 1$이고 $f(s \frown \langle x \rangle) = f(s) \cdot w(x)$이다(이 풀이에서 $\varepsilon$은 빈 기호열이다). 길이 $n$에 대한 귀납으로 보인다. $n = 0$이면 $s = \varepsilon$이고 $n_a(s) = n_b(s) = 0$이므로 양변이 $1$이다. 길이가 $n + 1$인 $t$는 [[string-of-symbols|기호열]]의 (4)의 (i)에 의해 길이 $n$인 $s$와 $x \in X$로 $t = s \frown \langle x \rangle$이다. $t$의 정의역은 $\{1, \ldots, n + 1\}$이고 $k \le n$에서 $t(k) = s(k)$, $t(n + 1) = x$이다. 그래서 $x = a$이면 $n_a(t) = n_a(s) + 1$, $n_b(t) = n_b(s)$이고
$$
\begin{aligned}
f(t) &= 2^{n_a(s)}(-1)^{n_b(s)} \cdot 2 \\
&= 2^{n_a(t)}(-1)^{n_b(t)}
\end{aligned}
$$
이다. $x = b$이면 $n_b$만 하나 늘고 곱하는 수가 $-1$이어서 같은 식이 성립한다.

**2.** 길이가 $4$이면 $n_a(s) + n_b(s) = 4$이고, $i = n_a(s)$에 따라 $f(s)$는 $i = 0, 1, 2, 3, 4$에서 차례로
$$
\begin{gathered}
(-1)^4 = 1, \ 2 \cdot (-1)^3 = -2, \\
4 \cdot (-1)^2 = 4, \ 8 \cdot (-1) = -8, \\
16
\end{gathered}
$$
이다. $f(s) = 4$인 것은 정확히 $n_a(s) = 2$일 때이다. 길이 $4$인 기호열은 $\{1, 2, 3, 4\}$에서 $X$로의 함수이므로 $s(k) = a$인 자리의 집합 $K$로 정해지고, 거꾸로 $K$마다 그런 $s$가 하나 있다. $\{1, 2, 3, 4\}$의 원소 둘인 부분집합은
$$
\begin{gathered}
\{1, 2\}, \{1, 3\}, \{1, 4\}, \\
\{2, 3\}, \{2, 4\}, \{3, 4\}
\end{gathered}
$$
의 여섯이므로 답은 $6$개이다. 예를 들어 $K = \{1, 3\}$이면 $s = \langle a, b, a, b \rangle$이고 $f(s) = 2 \cdot (-1) \cdot 2 \cdot (-1) = 4$이다.
:::

:::exercise[덧셈군 ℤ₂ 에서 법 12 의 곱셈 모노이드로]
$\mathbb{Z}_{12}$의 곱셈 모노이드를 $N = (\mathbb{Z}_{12}, \cdot)$라 하자([[ring-examples|환의 예]]의 (3), [[monoid|모노이드]]의 (2)의 (iv)). $G = (\mathbb{Z}_2, +)$([[number-groups|수로 이루어진 군]]의 (4))라 하자.

1. 모노이드 준동형 $G \to N$은 $[1]$을 $x \cdot x = [1]$인 $x \in \mathbb{Z}_{12}$로 보내는 것과 하나씩 짝지어짐을 보이고, 그 개수를 구하라.
2. $N$의 가역원 전체 $N^{\times}$를 구하고, 1의 준동형의 값이 모두 $N^{\times}$에 있음을 [[units-of-a-monoid|모노이드의 가역원 군: 망각의 오른쪽 수반]]의 (3)의 (ii)와 맞추어 보라.
3. $\mathfrak{U}$가 $\mathbb{Z}_{12} \subseteq \mathfrak{U}$인 집합일 때, 같은 항목의 쌍대단위의 성분 $\varepsilon_N$은 동형사상인가?
:::

:::solution
**1.** $\varphi : G \to N$이 모노이드 준동형이면 $\varphi([0]) = [1]$이고, $x = \varphi([1])$로 두면 $x \cdot x = \varphi([1] + [1]) = \varphi([0]) = [1]$이다. $\varphi$는 $x$로 정해진다. 거꾸로 $x \cdot x = [1]$이면 $\varphi([0]) = [1]$, $\varphi([1]) = x$로 정한 $\varphi$는 준동형이다. $[0]$이 낀 세 쌍에서는 $[1]$이 곱셈의 항등원이어서 성립하고, $([1], [1])$에서는 $\varphi([1] + [1]) = [1] = x \cdot x$이다.

$a = 0, 1, \ldots, 11$에서 $a^2$을 $12$로 나눈 나머지는 차례로
$$
\begin{gathered}
0, 1, 4, 9, 4, 1, \\
0, 1, 4, 9, 4, 1
\end{gathered}
$$
이므로 $x \cdot x = [1]$인 $x$는 $[1], [5], [7], [11]$이다. 준동형은 $4$개이다.

**2.** $[a] \in N^{\times}$이면 $[a][b] = [1]$인 $b$가 있어 $12 \mid ab - 1$이다. $2 \mid a$이거나 $3 \mid a$이면 그 수가 $ab$와 $ab - 1$을 둘 다 나누어 $1$을 나누므로 모순이다. 그래서 $N^{\times} \subseteq \{[1], [5], [7], [11]\}$이고, 1의 계산에서 이 넷은 각각 자기 자신이 역원이므로 $N^{\times} = \{[1], [5], [7], [11]\}$이다. 1의 준동형의 값 $[1]$과 $x$는 이 집합에 든다. 이것은 가역원 군 항목의 (3)의 (ii)가 말하는 대로, 군에서 $N$으로의 모노이드 준동형이 모두 $N^{\times}$를 거쳐 나뉜다는 것과 맞는다.

**3.** 아니다. [[number-groups|수로 이루어진 군]]의 (5)에 의해 $12 \ge 2$이므로 $(\mathbb{Z}_{12}, \cdot)$는 군이 아니고, 가역원 군 항목의 (3)의 (iii)에 의해 $\varepsilon_N$은 동형사상이 아니다. 실제로 $\varepsilon_N$의 함수는 원소가 $4$개인 $N^{\times}$에서 원소가 $12$개인 $\mathbb{Z}_{12}$로의 포함함수여서 전사가 아니다.
:::

:::exercise[자유 모노이드가 가환인 때]
$X$가 집합이라 하자. 자유 모노이드 $(X^*, \frown)$이 가환인 것, 곧 모든 $s, t \in X^*$에서 $s \frown t = t \frown s$인 것은 정확히 $X$의 원소가 많아야 하나일 때임을 보여라.
:::

:::solution
$X$에 서로 다른 두 원소 $a$, $b$가 있으면 [[string-of-symbols|기호열]]의 (3)의 (vi)에 의해 $\langle a \rangle \frown \langle b \rangle = \langle a, b \rangle$이고 $\langle b \rangle \frown \langle a \rangle = \langle b, a \rangle$이다. 같은 항목의 (2)에 의해 $a \ne b$이므로 둘은 다르고, $X^*$은 가환이 아니다.

$X = \emptyset$이면 길이 $n \ge 1$인 기호열은 $\{1, \ldots, n\}$에서 공집합으로의 함수여야 하는데 그런 함수는 없으므로 $X^* = \{\varepsilon\}$이고 가환이다. $X = \{a\}$이면 같은 항목의 (1)에 의해 기호열은 길이로 정해진다(모든 자리의 값이 $a$이다). (3)의 (i)에 의해 $s \frown t$와 $t \frown s$의 길이는 둘 다 $\operatorname{len}(s) + \operatorname{len}(t)$이므로 $s \frown t = t \frown s$이다.
:::

:::exercise[자유 가군 사이의 준동형이 전사인 때]
$R$가 단위원을 갖는 가환환이고 $h : X \to Y$가 함수라 하자. [[free-module-on-a-set|집합 위의 자유 가군]]의 (7)의 $R$-준동형 $h_\sharp : R^{(X)} \to R^{(Y)}$가 전사인 것은 정확히 $h$가 전사일 때임을 보여라.
:::

:::solution
먼저 $h_\sharp$의 값을 구한다. $w(x) = e_{h(x)}$로 정한 $w : X \to R^{(Y)}$에 같은 항목의 (4)를 쓰면 $T \circ \iota_X = w$인 $R$-준동형 $T$가 하나뿐이고, $h_\sharp$도 $h_\sharp(e_x) = e_{h(x)}$를 만족하므로 $h_\sharp = T$이다. 따라서 $g \in R^{(X)}$이면
$$
h_\sharp(g) = \sum_{x \in \operatorname{supp} g} g(x)\,e_{h(x)}
$$
이다.

*$h_\sharp$가 전사이면 $h$가 전사이다.* $y \in Y$라 하고 $h_\sharp(g) = e_y$인 $g$를 잡는다. $R^{Y}$의 덧셈과 스칼라배는 점마다 하므로 위 식의 양변을 $y$에서 계산하면
$$
1 = e_y(y) = \sum_{x \in \operatorname{supp} g} g(x)\,e_{h(x)}(y)
$$
이다. $h(x) = y$인 $x$가 없으면 오른쪽의 모든 항이 $g(x) \cdot 0 = 0$이어서 $1 = 0$이 되는데, $R$는 단위원을 갖는 환이므로 $0 \ne 1$이다. 따라서 $h(x) = y$인 $x$가 있다.

*$h$가 전사이면 $h_\sharp$가 전사이다.* 받침의 원소의 개수 $n$에 대한 귀납으로, 받침의 원소가 $n$개인 모든 $f \in R^{(Y)}$가 $h_\sharp$의 상에 든다는 것을 보인다. $n = 0$이면 $f = 0 = h_\sharp(0)$이다([[module-homomorphism|가군 준동형과 동형사상]]의 (1)). 받침의 원소가 $n + 1$개인 $f$가 있으면 $y \in \operatorname{supp} f$를 하나 잡고, $h$가 전사이므로 $h(x) = y$인 $x \in X$를 하나 잡는다. $f' = f - f(y)\,e_y$로 두면 $f'(y) = 0$이고 $z \ne y$에서 $f'(z) = f(z)$이므로 $\operatorname{supp} f' = \operatorname{supp} f - \{y\}$는 원소가 $n$개이다. 귀납 가정으로 $f' = h_\sharp(g')$인 $g'$이 있고, 가군 준동형의 (2)에 의해
$$
\begin{aligned}
h_\sharp(g' + f(y)\,e_x) &= f' + f(y)\,e_{h(x)} \\
&= f' + f(y)\,e_y = f
\end{aligned}
$$
이다. 따라서 $h_\sharp$는 전사이다.
:::

:::exercise[아벨군의 포함 함자의 오른쪽 수반]
$\mathfrak{U}$가 집합이고 $\mathbb{Z}$, $\mathbb{Z}_2$, 대칭군 $S_3$의 원소가 모두 $\mathfrak{U}$에 든다고 하자. $J : \mathbf{Ab}_{\mathfrak{U}} \to \mathbf{Grp}_{\mathfrak{U}}$를 [[abelianization-adjunction|아벨화: 아벨군의 범주는 군의 범주의 반사 부분범주]]의 (5)의 포함 함자라 하자.

1. 군 $H$에 대하여 군 준동형 $(\mathbb{Z}_2, +) \to H$는 $[1]$을 $x \ast x = e$인 $x \in H$로 보내는 것과 하나씩 짝지어짐을 보여라.
2. $J$가 오른쪽 수반 함자 $R$를 가진다고 하자. $R(S_3)$의 원소가 $6$개임을 보이고, 1과 [[lagrange-theorem|라그랑주 정리]]로 모순을 이끌어 $J$가 오른쪽 수반 함자를 갖지 않음을 보여라.
:::

:::solution
**1.** 모노이드의 경우(앞 문제 '덧셈군 ℤ₂ 에서 법 12 의 곱셈 모노이드로'의 1)와 같다. 준동형 $\varphi$는 [[group-homomorphism|군 준동형]]의 (1)에 의해 $\varphi([0]) = e$이고, $x = \varphi([1])$은 $x \ast x = \varphi([0]) = e$를 만족하며, $\varphi$는 $x$로 정해진다. 거꾸로 $x \ast x = e$이면 $[0]$을 $e$로, $[1]$을 $x$로 보내는 함수 $\varphi$는 네 쌍에서 $\varphi(u + v) = \varphi(u) \ast \varphi(v)$를 만족한다.

**2.** $\varphi$가 $J$와 $R$ 사이의 수반이라 하면 아벨군 $A$마다 전단사
$$
\begin{aligned}
\varphi_{A, S_3} :\ &\mathbf{Grp}_{\mathfrak{U}}(J(A), S_3) \\
&\to \mathbf{Ab}_{\mathfrak{U}}(A, R(S_3))
\end{aligned}
$$
가 있다. [[categories-of-structures|집합·군·위상공간의 범주]]의 (5)의 (ii)에 의해 아벨군 사이의 사상 집합은 $\mathbf{Ab}_{\mathfrak{U}}$와 $\mathbf{Grp}_{\mathfrak{U}}$에서 같다.

*$R(S_3)$의 원소의 개수.* $A = (\mathbb{Z}, +)$로 둔다. [[examples-of-representable-functors|표현가능 함자의 예]]의 (3)과 [[representable-functor|표현가능 함자]]의 (7)에 의해 군 $H$마다 사상 $((\mathbb{Z}, +), H, \psi)$를 $\psi(1)$로 보내는 함수는 $\mathbf{Grp}_{\mathfrak{U}}((\mathbb{Z}, +), H)$에서 $H$의 바탕 집합으로의 전단사이다. $H = S_3$과 $H = R(S_3)$에 이것을 쓰고 $\varphi_{\mathbb{Z}, S_3}$과 이으면 $S_3$과 $R(S_3)$의 바탕 집합 사이에 전단사가 있다. [[order-of-symmetric-group|대칭군의 원소의 개수]]에 의해 $|S_3| = 3! = 6$이므로 $R(S_3)$은 원소가 $6$개인 아벨군이다.

*원소의 제곱이 항등원인 원소.* $A = (\mathbb{Z}_2, +)$로 두면 1에 의해 $\varphi_{\mathbb{Z}_2, S_3}$의 정의역은 $\{\sigma \in S_3 : \sigma \circ \sigma = i\}$와, 공역은 $B = R(S_3)$에서의 $\{y \in B : y \ast y = e\}$와 전단사로 짝지어진다. $S_3$의 여섯 원소 가운데 $\sigma \circ \sigma = i$인 것은 항등함수와 두 원소를 맞바꾸고 하나를 고정하는 세 함수이고, 나머지 둘은 $c(1) = 2$, $c(2) = 3$, $c(3) = 1$인 $c$와 $c \circ c$인데, $c \circ c$는 $1$을 $3$으로 보내고 $(c \circ c) \circ (c \circ c) = c$는 $1$을 $2$로 보내므로 둘 다 제곱이 항등함수가 아니다. 그래서 $\{y \in B : y \ast y = e\}$는 원소가 $4$개이다.

한편 $B$가 아벨군이므로 $K = \{y \in B : y \ast y = e\}$는 $B$의 부분군이다. $e \in K$이고, $y, z \in K$이면 $(y \ast z) \ast (y \ast z) = (y \ast y) \ast (z \ast z) = e$이며, $y \ast y = e$에서 $y^{-1} = y \in K$이다. 라그랑주 정리의 (1)에 의해 $|K| = 4$는 $|B| = 6$을 나누어야 하는데 $4$는 $6$을 나누지 않는다. 이 모순으로 $J$는 오른쪽 수반 함자를 갖지 않는다.
:::
