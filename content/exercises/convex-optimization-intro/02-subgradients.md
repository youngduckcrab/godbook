---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[구간 위의 꺾인 함수와 기울기마다의 최소점]
$[0, 3]$에서 $f(x) = |x - 1| + \tfrac{1}{2}x^2$이라 하자.

1. $[0, 3]$의 모든 점 $p$에서 $\partial f(p)$를 구하라.
2. 실수 $z$마다 $[0, 3]$에서 $f(x) - zx$의 최소점을 모두 구하라. $f$의 최소점은 어디인가?
:::

:::solution
**1.** $K = [0, 3]$이라 하고 $\varphi : \mathbb{R} \to \mathbb{R}$를 $\varphi(x) = |x - 1| + \tfrac{1}{2}x^2$으로 정하자. $K$에서 값이 $0$인 함수의 $p$에서의 부분기울기 전체는 [[subgradient|부분기울기]]의 (7)의 (i)에 의해 $N_K(p)$이다. $f$는 $\varphi$와 이 함수의 합이고 $\varphi$의 정의역은 $\mathbb{R}$이므로, [[subgradient-sum-and-chain-rule|부분기울기의 계산 법칙]]의 (2)의 (ii)에 의해
$$
\begin{aligned}
&\partial f(p) = \{m + w : \\
&\quad m \in \partial\varphi(p),\ w \in N_K(p)\}
\end{aligned}
$$
이다. $|x - 1|$의 한쪽 미분계수는 $p < 1$에서 모두 $-1$, $p > 1$에서 모두 $1$이고, $p = 1$에서 왼쪽이 $-1$, 오른쪽이 $1$이다. $\tfrac{1}{2}x^2$의 미분계수 $p$를 더하고 [[directional-derivative-and-subgradients|한쪽 방향 미분계수와 부분기울기]]의 (5)를 쓰면, $\partial\varphi(p)$는 $p < 1$에서 $\{p - 1\}$, $p = 1$에서 $[0, 2]$, $p > 1$에서 $\{p + 1\}$이다. $N_K(p)$는 $0 < p < 3$에서 $\{0\}$이고 $p = 0$에서 $0$ 이하인 실수 전체, $p = 3$에서 $0$ 이상인 실수 전체이다. 따라서
$$
\begin{aligned}
&\partial f(p) \\
&= \begin{cases} \{m : m \le -1\} & (p = 0) \\ \{p - 1\} & (0 < p < 1) \\ [0, 2] & (p = 1) \\ \{p + 1\} & (1 < p < 3) \\ \{m : m \ge 4\} & (p = 3) \end{cases}
\end{aligned}
$$
이다.

**2.** 부분기울기의 (2)의 (i)에 의해 $p$가 $f(x) - zx$의 최소점인 것은 정확히 $z \in \partial f(p)$일 때이다. 1의 표를 $z$ 쪽에서 읽으면, 실수 $z$마다 그런 $p$가 정확히 하나씩 있고 그 $p$는
$$
\begin{cases} 0 & (z \le -1) \\ 1 + z & (-1 < z < 0) \\ 1 & (0 \le z \le 2) \\ z - 1 & (2 < z < 4) \\ 3 & (z \ge 4) \end{cases}
$$
이다. $z = 0$이면 $p = 1$이므로 $f$의 최소점은 $1$ 하나이고 최솟값은 $\tfrac{1}{2}$이다. 꺾인 점 $1$은 $0$부터 $2$까지의 모든 기울기에서 최소점으로 남는다.
:::

:::exercise[원뿔과 평면 가운데 높은 쪽]
$\mathbb{R}^2$에서 $f(x) = \max\{\lVert x \rVert,\ x_1 + 1\}$이라 하자.

1. $p = (0, 1)$에서 $\partial f(p)$와, 모든 $h \in \mathbb{R}^2$에서의 $f'(p; h)$를 구하라.
2. $p = (0, 1)$에서 가장 짧은 부분기울기와 가장 가파르게 내려가는 방향, 그 방향의 한쪽 방향 미분계수를 구하라.
3. $f$의 최소점이 $(-\tfrac{1}{2}, 0)$ 하나뿐임을 보이고 최솟값을 구하라.
:::

:::solution
"최댓값 (n)"은 [[subgradient-of-a-maximum|최댓값의 부분기울기]]의 번호이다. $f_1(x) = \lVert x \rVert$는 영벡터가 아닌 점에서 미분가능하고 그래디언트가 $\lVert x \rVert^{-1}x$이다([[subgradient-examples|부분기울기의 예]]의 (1)과 [[directional-derivative-and-subgradients|한쪽 방향 미분계수와 부분기울기]]의 (6)). $f_2(x) = x_1 + 1$의 그래디언트는 $e_1$이다.

**1.** $f_1(p) = f_2(p) = 1$이고 $p$에서의 그래디언트는 각각 $e_2$, $e_1$이다. 최댓값 (4)에 의해
$$
\begin{aligned}
&\partial f(p) = \operatorname{conv}\{e_1, e_2\} \\
&\quad = \{(t, 1 - t) : 0 \le t \le 1\}
\end{aligned}
$$
이고, 최댓값 (2)에 의해 $f'(p; h) = \max\{h_1, h_2\}$이다.

**2.** $\lVert (t, 1 - t) \rVert^2 = 2(t - \tfrac{1}{2})^2 + \tfrac{1}{2}$이므로 가장 짧은 부분기울기는 $g = (\tfrac{1}{2}, \tfrac{1}{2})$이고 $\lVert g \rVert = \tfrac{1}{\sqrt{2}}$이다. 한쪽 방향 미분계수와 부분기울기의 (7)에 의해 가장 가파르게 내려가는 방향은 $-\lVert g \rVert^{-1}g = -\tfrac{1}{\sqrt{2}}(1, 1)$이고, 그쪽의 한쪽 방향 미분계수는 $-\tfrac{1}{\sqrt{2}}$이다. 1의 식으로도 $\max\{-\tfrac{1}{\sqrt{2}}, -\tfrac{1}{\sqrt{2}}\} = -\tfrac{1}{\sqrt{2}}$이다.

**3.** $q = (-\tfrac{1}{2}, 0)$이면 $f_1(q) = f_2(q) = \tfrac{1}{2}$이고 그래디언트는 각각 $-e_1$, $e_1$이다. 두 벡터의 가운데 점이 영벡터이므로 최댓값 (4)에 의해 $q$는 최소점이고 최솟값은 $\tfrac{1}{2}$이다. $f(x) \le \tfrac{1}{2}$이면 $\lVert x \rVert \le \tfrac{1}{2}$이고 $x_1 \le -\tfrac{1}{2}$이다. 그러면 $\tfrac{1}{4} + x_2^2 \le x_1^2 + x_2^2 \le \tfrac{1}{4}$이므로 $x_2 = 0$이고 $x_1 = -\tfrac{1}{2}$이다. 다른 최소점은 없다.
:::

:::exercise[세 점까지의 거리에 무게를 준 합]
$a, b \in \mathbb{R}^n$은 영벡터가 아니고 $w$는 양수이다. $x \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
F(x) &= w\lVert x \rVert + \lVert x - a \rVert \\
&\quad + \lVert x - b \rVert
\end{aligned}
$$
라 하자.

1. $0_{\mathbb{R}^n}$이 $F$의 최소점인 것은 정확히
   $$
   \Bigl\lVert \frac{a}{\lVert a \rVert} + \frac{b}{\lVert b \rVert} \Bigr\rVert \le w
   $$
   일 때임을 보여라.
2. $\mathbb{R}^2$에서 $a = (3, 0)$, $b = (0, 4)$일 때 $w$의 범위를 구하라.
3. $w = 1$일 때 1의 조건이 $\langle a, b \rangle \le -\tfrac{1}{2}\lVert a \rVert\lVert b \rVert$와 같음을 보여라.
:::

:::solution
**1.** $u = \lVert a \rVert^{-1}a + \lVert b \rVert^{-1}b$라 하자. [[subgradient-examples|부분기울기의 예]]의 (1)에 의해 $\lVert x \rVert$의 $0_{\mathbb{R}^n}$에서의 부분기울기는 노름이 $1$ 이하인 벡터 전체이고, $\lVert x \rVert$의 $-a$에서의 부분기울기는 $-\lVert a \rVert^{-1}a$ 하나이다. [[subgradient-sum-and-chain-rule|부분기울기의 계산 법칙]]의 (3)의 (ii)를 단위행렬에 쓰면 $\lVert x - a \rVert$의 $0_{\mathbb{R}^n}$에서의 부분기울기도 $-\lVert a \rVert^{-1}a$ 하나이고, $b$에서도 같은 계산이 된다. 그 항목의 (1)과 (2)의 (iii)에 의해
$$
\partial F(0_{\mathbb{R}^n}) = \{wz - u : \lVert z \rVert \le 1\}
$$
이다. [[subgradient|부분기울기]]의 (2)의 (i)에 의해 $0_{\mathbb{R}^n}$이 최소점인 것은 정확히 $u = wz$이고 $\lVert z \rVert \le 1$인 $z$가 있을 때이다. $w > 0$이므로 $z$는 $w^{-1}u$뿐이고, 조건은 $\lVert u \rVert \le w$이다.

**2.** $u = (1, 0) + (0, 1) = (1, 1)$이므로 $w \ge \sqrt{2}$이다. $a$와 $b$까지의 거리 $3$과 $4$는 답에 나타나지 않는다.

**3.** [[norm-in-inner-product-space|노름]]의 (5)에 의해
$$
\lVert u \rVert^2 = 2 + \frac{2\langle a, b \rangle}{\lVert a \rVert\lVert b \rVert}
$$
이다. $\lVert u \rVert \le 1$은 $\lVert u \rVert^2 \le 1$과 같고, 이것을 정리하면 $\langle a, b \rangle \le -\tfrac{1}{2}\lVert a \rVert\lVert b \rVert$이다. 평면에서는 원점에서 $a$와 $b$를 바라본 두 방향이 $120^\circ$ 이상 벌어져 있다는 뜻이다.
:::

:::exercise[제곱하지 않은 최소제곱]
$A$는 $m \times n$ 행렬이고 $b \in \mathbb{R}^m$이다.

1. $p \in \mathbb{R}^n$이 $\lVert Ax - b \rVert$의 최소점인 것은 정확히 $A^T(Ap - b) = 0_{\mathbb{R}^n}$일 때임을 부분기울기로 보여라.
2. $b \ne 0_{\mathbb{R}^m}$이고 $\gamma > 0$이라 하자. $0_{\mathbb{R}^n}$이 $\Phi(x) = \lVert Ax - b \rVert + \gamma\lVert x \rVert$의 최소점인 것은 정확히 $\lVert A^Tb \rVert \le \gamma\lVert b \rVert$일 때임을 보여라.
3. $A = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$, $b = (1, 2)$, $\gamma = 1$일 때 $\Phi$의 최솟값을 구하라.
:::

:::solution
$h(x) = \lVert Ax - b \rVert$라 하자. [[subgradient-examples|부분기울기의 예]]의 (1)과 [[subgradient-sum-and-chain-rule|부분기울기의 계산 법칙]]의 (3)의 (ii)에 의해, $Ap \ne b$이면
$$
\partial h(p) = \Bigl\{\frac{A^T(Ap - b)}{\lVert Ap - b \rVert}\Bigr\}
$$
이다.

**1.** $Ap \ne b$이면, [[subgradient|부분기울기]]의 (2)의 (i)에 의해 $p$가 최소점인 것은 정확히 위의 벡터가 영벡터일 때, 곧 $A^T(Ap - b) = 0_{\mathbb{R}^n}$일 때이다. $Ap = b$이면 $h(p) = 0$이고 $h$의 값은 모두 $0$ 이상이므로 $p$는 최소점이고, $A^T(Ap - b) = 0_{\mathbb{R}^n}$도 참이다. 두 경우 모두 두 조건이 함께 참이거나 함께 거짓이다.

**2.** $b \ne 0_{\mathbb{R}^m}$이므로 $\partial h(0_{\mathbb{R}^n}) = \{-\lVert b \rVert^{-1}A^Tb\}$이다. 부분기울기의 계산 법칙의 (1)과 (2)의 (iii)에 의해
$$
\begin{aligned}
&\partial\Phi(0_{\mathbb{R}^n}) \\
&\quad = \{-\lVert b \rVert^{-1}A^Tb + \gamma z : \\
&\qquad \lVert z \rVert \le 1\}
\end{aligned}
$$
이다. 이 집합에 영벡터가 드는 것은 정확히 $\lVert z \rVert \le 1$인 $z = (\gamma\lVert b \rVert)^{-1}A^Tb$일 때, 곧 $\lVert A^Tb \rVert \le \gamma\lVert b \rVert$일 때이다.

**3.** $A^Tb = 3$이고 $\lVert b \rVert = \sqrt{5} < 3$이므로 2에 의해 $0$은 최소점이 아니다. $x = 1$에서 $Ax - b = (0, -1)$이고 노름이 $1$이므로 $\partial h(1) = \{-1\}$이다. $|x|$의 $1$에서의 부분기울기는 $1$ 하나이므로 $\partial\Phi(1) = \{-1 + 1\} = \{0\}$이다. 따라서 $1$은 최소점이고 최솟값은 $\Phi(1) = 1 + 1 = 2$이다. $\Phi(0) = \sqrt{5}$보다 작다.
:::

:::exercise[가장 큰 좌표를 가장 작게]
$x \in \mathbb{R}^n$에 대하여 $g(x) = \max\{x_1, \dots, x_n\}$이라 하고 $\mathbf{1} = (1, \dots, 1)$로 쓰자.

1. $C = \{x : \lVert x \rVert \le 1\}$에서 $g$의 최소점은 $-\tfrac{1}{\sqrt{n}}\mathbf{1}$ 하나뿐임을 보여라.
2. $c \in \mathbb{R}^n$이 영벡터가 아니고 $H = \{x : \langle c, x \rangle = 1\}$이라 하자. $H$에서 $g$의 최소점이 있는 것은 정확히 $c$의 성분이 모두 $0$ 이상이거나 모두 $0$ 이하일 때임을 보이고, 이때 최솟값을 구하라.
3. $c = (2, 1, 0)$일 때 $H$에서 $g$의 최소점을 모두 구하라.
:::

:::solution
[[subgradient-examples|부분기울기의 예]]의 (3)에 의해 $\partial g(p)$의 벡터는 모두 성분이 $0$ 이상이고 합이 $1$이다. $p$의 성분이 모두 같으면 $\partial g(p)$는 그런 벡터 전체이다. "판정 (n)"은 [[constrained-optimality-by-subgradients|볼록집합 위의 최소점의 판정]]의 번호이다.

**1.** $p = -\tfrac{1}{\sqrt{n}}\mathbf{1}$이라 하면 $\lVert p \rVert = 1$이고 $z = \tfrac{1}{n}\mathbf{1} \in \partial g(p)$이다. $\lVert z \rVert = \tfrac{1}{\sqrt{n}}$이고 $\langle z, p \rangle = -\tfrac{1}{\sqrt{n}}$이므로, $x \in C$이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
\langle z, x - p \rangle &\ge -\lVert z \rVert\lVert x \rVert + \tfrac{1}{\sqrt{n}} \\
&\ge 0
\end{aligned}
$$
이다. 판정 (1)에 의해 $p$는 최소점이고 최솟값은 $-\tfrac{1}{\sqrt{n}}$이다. $x \in C$이고 $g(x) = -\tfrac{1}{\sqrt{n}}$이라 하자. 모든 $i$에서 $x_i \le -\tfrac{1}{\sqrt{n}}$이므로 $x_i^2 \ge \tfrac{1}{n}$이고, 더하면 $\lVert x \rVert^2 \ge 1$이다. $\lVert x \rVert \le 1$이므로 모든 $i$에서 $x_i^2 = \tfrac{1}{n}$이고 $x = p$이다.

**2.** $p \in H$이면 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 (6)에 의해 $N_H(p) = \{\kappa c : \kappa \in \mathbb{R}\}$이다. $g$의 정의역이 $\mathbb{R}^n$이므로 판정 (2)에 의해, $p$가 $H$에서 $g$의 최소점인 것은 정확히 어떤 실수 $s$에서 $sc \in \partial g(p)$일 때이다.

최소점 $p$가 있으면 $sc$의 성분은 모두 $0$ 이상이고 합이 $1$이므로 $s \ne 0$이다. $s > 0$이면 $c$의 성분은 모두 $0$ 이상이고, $s < 0$이면 모두 $0$ 이하이다.

거꾸로 $c$의 성분이 모두 $0$ 이상이거나 모두 $0$ 이하라 하고 $S = c_1 + \cdots + c_n$이라 하자. $c$가 영벡터가 아니므로 $S \ne 0$이다. $p = S^{-1}\mathbf{1}$은 $\langle c, p \rangle = 1$이므로 $H$의 점이다. $S^{-1}c$는 성분이 모두 $0$ 이상이고 합이 $1$이므로 $\partial g(p)$의 원소이고, $p$는 최소점이다. 최솟값은 $g(p) = S^{-1}$이다.

**3.** 2에 의해 최솟값은 $\tfrac{1}{3}$이다. $x \in H$이고 $g(x) = \tfrac{1}{3}$이면 $x_1, x_2, x_3 \le \tfrac{1}{3}$이고
$$
1 = 2x_1 + x_2 \le \tfrac{2}{3} + \tfrac{1}{3} = 1
$$
이므로 $x_1 = x_2 = \tfrac{1}{3}$이다. 거꾸로 $x = (\tfrac{1}{3}, \tfrac{1}{3}, s)$이고 $s \le \tfrac{1}{3}$이면 $x \in H$이고 $g(x) = \tfrac{1}{3}$이다. 이것이 최소점 전체이다.
:::

:::exercise[두 점이 함께 갖는 부분기울기]
$K \subseteq \mathbb{R}^n$은 볼록집합이고 $f : K \to \mathbb{R}$는 볼록이다.

1. $p, q \in K$이고 $z \in \partial f(p)$이며 $z \in \partial f(q)$라 하자. $0 \le t \le 1$이고 $r = (1 - t)p + tq$이면 $f(r) = f(p) + \langle z, r - p \rangle$이고 $z \in \partial f(r)$임을 보여라.
2. $K$가 열린집합이라 하자. $f$가 순볼록인 것은 정확히, $p \ne q$인 모든 $p, q \in K$에서 $\partial f(p) \cap \partial f(q) = \emptyset$일 때임을 보여라.
:::

:::solution
**1.** $z \in \partial f(p)$이므로 $f(q) \ge f(p) + \langle z, q - p \rangle$이고, $z \in \partial f(q)$이므로 $f(p) \ge f(q) + \langle z, p - q \rangle$이다. 둘을 합치면 $f(q) = f(p) + \langle z, q - p \rangle$이다. $f$가 볼록이고 $r - p = t(q - p)$이므로
$$
\begin{aligned}
f(r) &\le (1 - t)f(p) + tf(q) \\
&= f(p) + \langle z, r - p \rangle
\end{aligned}
$$
이다. 반대쪽 부등식은 $z \in \partial f(p)$이므로 성립한다. 따라서 등식이 성립하고, 모든 $x \in K$에서
$$
\begin{aligned}
f(x) &\ge f(p) + \langle z, x - p \rangle \\
&= f(r) + \langle z, x - r \rangle
\end{aligned}
$$
이므로 $z \in \partial f(r)$이다.

**2.** $p \ne q$이고 $z \in \partial f(p) \cap \partial f(q)$라 하자. 1의 증명에 의해 $r = \tfrac{1}{2}p + \tfrac{1}{2}q$에서 $f(r) = \tfrac{1}{2}f(p) + \tfrac{1}{2}f(q)$이므로 $f$는 순볼록이 아니다.

거꾸로 $f$가 순볼록이 아니라 하자. $f$는 볼록이므로 $p \ne q$인 $p, q \in K$와 $0 < t < 1$인 $t$가 있어 $r = (1 - t)p + tq$에서 $f(r) = (1 - t)f(p) + tf(q)$이다. $K$가 열린집합이므로 [[existence-of-subgradients|부분기울기의 존재와 크기]]의 (1)에 의해 $z \in \partial f(r)$가 있다.
$$
\begin{aligned}
\alpha &= f(p) - f(r) - \langle z, p - r \rangle, \\
\beta &= f(q) - f(r) - \langle z, q - r \rangle
\end{aligned}
$$
는 $0$ 이상이다. $(1 - t)(p - r) + t(q - r)$가 영벡터이므로 $(1 - t)\alpha + t\beta = 0$이고, $1 - t$와 $t$가 양수이므로 $\alpha = \beta = 0$이다. 그러면 모든 $x \in K$에서
$$
\begin{aligned}
f(x) &\ge f(r) + \langle z, x - r \rangle \\
&= f(p) + \langle z, x - p \rangle
\end{aligned}
$$
이므로 $z \in \partial f(p)$이고, $p$ 대신 $q$를 넣은 같은 계산에서 $z \in \partial f(q)$이다. 따라서 $\partial f(p) \cap \partial f(q) \ne \emptyset$이다.
:::

:::exercise[미분가능한 점 둘레의 부분기울기]
$K \subseteq \mathbb{R}^n$은 공집합이 아닌 열린 볼록집합이고 $f : K \to \mathbb{R}$는 볼록이다.

1. $f$가 $p \in K$에서 미분가능하다고 하자. 모든 양수 $\varepsilon$마다 양수 $\delta$가 있어, $\lVert x - p \rVert < \delta$인 모든 $x \in K$와 모든 $z \in \partial f(x)$에서 $\lVert z - \operatorname{grad} f(p) \rVert \le \varepsilon$임을 보여라.
2. $f$가 $K$의 모든 점에서 미분가능하면 연속미분가능함을 보여라.
3. $f$가 $p$에서 미분가능하지 않으면, 1의 $\operatorname{grad} f(p)$를 어떤 벡터로 바꾸어도 결론이 거짓일 수 있음을 예로 보여라.
:::

:::solution
**1.** $a = \operatorname{grad} f(p)$라 하고 $x \in K$에 대하여 $F(x) = f(x) - f(p) - \langle a, x - p \rangle$라 하자. [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 (1)의 (i)과 $K$가 열린집합이라는 것에 의해, 양수 $\rho$가 있어 $\lVert y - p \rVert < 2\rho$이면 $y \in K$이고
$$
F(y) \le \tfrac{\varepsilon}{2}\lVert y - p \rVert
$$
이다. 또 $a \in \partial f(p)$이므로([[subgradient|부분기울기]]의 (3)의 (iii)) $F$의 값은 모두 $0$ 이상이다.

$\delta = \rho$로 두고 $\lVert x - p \rVert < \delta$, $z \in \partial f(x)$라 하자. $u = z - a$라 하고, $u \ne 0_{\mathbb{R}^n}$이라 하자($u$가 영벡터이면 보일 것이 없다). $y = x + \rho\lVert u \rVert^{-1}u$로 두면 $\lVert y - p \rVert < 2\rho$이므로 $y \in K$이다. $z \in \partial f(x)$라는 부등식에서 $\langle a, y - x \rangle$를 빼면
$$
\begin{aligned}
F(y) &\ge F(x) + \langle u, y - x \rangle \\
&\ge \rho\lVert u \rVert
\end{aligned}
$$
이다. 한편 $F(y) \le \tfrac{\varepsilon}{2} \cdot 2\rho = \varepsilon\rho$이다. 두 부등식에서 $\lVert u \rVert \le \varepsilon$이다.

**2.** 부분기울기의 (3)의 (iii)에 의해 모든 $x \in K$에서 $\partial f(x) = \{\operatorname{grad} f(x)\}$이다. 1에 의해 $x$를 $\operatorname{grad} f(x)$로 보내는 사상은 모든 점에서 연속이다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)에 의해 그 성분인 편도함수들이 연속이므로, [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $f$는 연속미분가능하다. 볼록이 아닌 함수에서는 미분가능하다는 것에서 이 결론이 나오지 않는다.

**3.** $\mathbb{R}$에서 $f(x) = |x|$이고 $p = 0$이라 하자. 부분기울기의 (7)의 (iii)에 의해 $x > 0$이면 $\partial f(x) = \{1\}$, $x < 0$이면 $\partial f(x) = \{-1\}$이다. 실수 $a$가 1의 결론을 $\varepsilon = \tfrac{1}{2}$로 만족하면 $|1 - a| \le \tfrac{1}{2}$이고 $|-1 - a| \le \tfrac{1}{2}$이어서 $2 \le 1$이 되므로, 그런 $a$는 없다.
:::
