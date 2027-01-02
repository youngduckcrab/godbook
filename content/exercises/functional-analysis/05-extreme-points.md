---
written_by: Claude
status: reviewed
added: 2027-01-02
---

:::exercise[포물선과 수평선 사이의 영역]
$\mathbb{R}^2$에서 $K = \{(x, y) : x^2 \le y \le 1\}$이라 하자.

1. $K$가 콤팩트 볼록집합임을 보이고 $\operatorname{ext} K$를 구하라.
2. $f(x, y) = x^2 + 2(1 - y)^2$으로 정한 함수 $f : K \to \mathbb{R}$의 최댓값과, 최댓값을 갖는 점을 모두 구하라.
:::

:::solution
**1.** $(a, b), (c, d) \in K$이고 $0 \le t \le 1$이라 하자. [[convex-function|볼록함수]]의 (5)의 (iii)을 $V = \mathbb{R}$에 쓰면 제곱은 볼록함수이므로
$$
\begin{aligned}
&\bigl((1 - t)a + tc\bigr)^2 \\
&\quad \le (1 - t)a^2 + tc^2 \\
&\quad \le (1 - t)b + td \le 1
\end{aligned}
$$
이다. 따라서 $K$는 볼록이다. $K$의 점에서는 $|x| \le 1$이고 $0 \le y \le 1$이므로 $K$는 유계이다. 또 $K$는 연속함수 $y - x^2$과 $1 - y$의 값이 모두 $0$ 이상인 점 전체이므로 닫힌집합이다. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 $K$는 콤팩트이다.

*포물선 위의 점은 극점이다.* $|s| \le 1$이고 $(s, s^2)$이 $K$의 두 점 $(a, b)$, $(c, d)$의 중점이라 하자. 그러면
$$
\begin{aligned}
s^2 &= \frac{b + d}{2} \ge \frac{a^2 + c^2}{2} \\
&= \Bigl(\frac{a + c}{2}\Bigr)^2 + \Bigl(\frac{a - c}{2}\Bigr)^2 \\
&= s^2 + \Bigl(\frac{a - c}{2}\Bigr)^2
\end{aligned}
$$
이므로 $a = c = s$이다. 이때 $b \ge s^2$, $d \ge s^2$이고 두 수의 평균이 $s^2$이므로 $b = d = s^2$이다. [[extreme-point|볼록집합의 극점]]의 (1)의 (b)에 의해 $(s, s^2)$은 극점이다.

*나머지 점은 극점이 아니다.* $(x, y) \in K$이고 $x^2 < y$라 하자. 그러면 $|x| < \sqrt{y}$이므로, $(x, y)$는 $K$의 서로 다른 두 점 $(-\sqrt{y}, y)$와 $(\sqrt{y}, y)$를 잇는 선분에서 끝점이 아닌 점이다. 따라서 극점이 아니다. 그러므로
$$
\operatorname{ext} K = \{(s, s^2) : -1 \le s \le 1\}
$$
이다.

**2.** $A(x, y) = (x, \sqrt{2}\,y)$는 단사인 선형사상이고 $v_0 = (0, -\sqrt{2})$로 두면 $f(x, y) = \lVert A(x, y) + v_0 \rVert^2$이다. 볼록함수의 (5)의 (iii)과 (2)의 (iii), (v)에 의해 $f$는 순볼록이고, 특히 볼록이다.

[[extreme-point-of-a-compact-convex-set|콤팩트 볼록집합의 극점의 존재]]를 두 좌표함수의 집합 $\Phi$와 $\mathbb{R}^2$의 보통 위상에 쓴다. 좌표함수는 점을 가르고 연속이며 $\Phi$는 유한집합이므로 (4)에 의해 가정이 모두 성립한다. $f$는 연속이므로 (2)에 의해 $f$의 최댓값은 극점에서 나온다. $u = s^2$이라 하면 $0 \le u \le 1$이고
$$
\begin{aligned}
f(s, s^2) &= u + 2(1 - u)^2 \\
&= 2 - u(3 - 2u)
\end{aligned}
$$
이다. $3 - 2u \ge 1$이므로 이 값은 $2$ 이하이고, $2$인 것은 정확히 $u = 0$일 때이다. 따라서 최댓값은 $2$이고, 극점 가운데 이 값을 주는 것은 $(0, 0)$ 하나이다.

극점이 아닌 $v \in K$에서는 $K$의 서로 다른 두 점 $y$, $z$가 있어 $v = \frac{1}{2}(y + z)$이다(볼록집합의 극점의 (1)의 (b)). $f$가 순볼록이므로 $f(v) < \frac{1}{2}f(y) + \frac{1}{2}f(z) \le 2$이다. 그러므로 최댓값을 갖는 점은 $(0, 0)$뿐이다.
:::

:::exercise[선형사상으로 옮긴 콤팩트 볼록집합의 극점]
1. $V$가 벡터공간(스칼라는 $\mathbb{R}$)이고 $\Phi$는 정렬할 수 있고 점을 가르는 $V$ 위의 선형범함수의 집합이며, $\mathcal{T}$는 $\mathcal{T}_{\Phi} \subseteq \mathcal{T}$인 $V$ 위의 위상이라 하자. $K \subseteq V$는 $\mathcal{T}$에서 콤팩트인 볼록집합이다. $W$는 하우스도르프 위상을 준 실벡터공간이고 $A : V \to W$는 $\mathcal{T}$에 대하여 연속인 선형사상이라 하자. $\operatorname{ext} A(K) \subseteq A(\operatorname{ext} K)$임을 보여라.
2. $v_1 = (1, 0)$, $v_2 = (0, 1)$, $v_3 = (1, 1)$이라 하고
   $$
   \begin{aligned}
   P = \{&t_1v_1 + t_2v_2 + t_3v_3 : \\
   &-1 \le t_1, t_2, t_3 \le 1\}
   \end{aligned}
   $$
   이라 하자. $\operatorname{ext} P$를 구하라. 이것을 써서 1의 포함 관계가 진부분집합 관계일 수 있음을 보여라.
:::

:::solution
**1.** $A(K)$는 볼록집합을 선형사상으로 옮긴 것이므로 볼록이다. $K = \emptyset$이면 양쪽이 모두 공집합이므로 $K \ne \emptyset$이라 하자. $e \in \operatorname{ext} A(K)$를 잡고 $E = \{x \in K : Ax = e\}$라 하자. $e \in A(K)$이므로 $E \ne \emptyset$이다.

*$E$는 닫힌집합이다.* $W$가 하우스도르프이므로 $\{e\}$는 닫힌집합이고, $A$가 연속이므로 $\{x \in V : Ax = e\}$는 $\mathcal{T}$에서 닫힌집합이다. [[extreme-point-of-a-compact-convex-set|콤팩트 볼록집합의 극점의 존재]]의 (3)에 의해 $K$도 $\mathcal{T}$에서 닫힌집합이다. $E$는 두 집합의 교집합이다.

*$E$는 $K$의 극집합이다.* $y, z \in K$이고 $0 < t < 1$이며 $(1 - t)y + tz \in E$라 하자. 그러면 $(1 - t)Ay + tAz = e$이고 $Ay, Az \in A(K)$이다. $e$가 $A(K)$의 극점이므로 $Ay = Az = e$이고, 따라서 $y, z \in E$이다.

같은 정리의 (1)에 의해 $E \cap \operatorname{ext} K$의 원소 $x$가 있다. $x \in \operatorname{ext} K$이고 $e = Ax$이므로 $e \in A(\operatorname{ext} K)$이다.

**2.** $Q = \{t \in \mathbb{R}^3 : \text{모든 } i \text{에서 } |t_i| \le 1\}$이라 하고 $A(t) = t_1v_1 + t_2v_2 + t_3v_3$이라 하자. $P = A(Q)$이다. $Q$는 볼록이고 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (1)에 의해 콤팩트이다. $Q$는 $\mathbb{R}$ 위의 $\ell^\infty(\{1, 2, 3\})$의 닫힌 단위 공이므로 [[extreme-points-of-unit-balls|단위 공의 극점]]의 (4)에 의해
$$
\begin{aligned}
\operatorname{ext} Q = \{t : \ &t_i = 1 \text{이거나 } t_i = -1 \\
&(i = 1, 2, 3)\}
\end{aligned}
$$
이다. 1을 $\mathbb{R}^3$의 세 좌표함수와 보통 위상에 쓰면 $\operatorname{ext} P \subseteq A(\operatorname{ext} Q)$이다. $A(t) = (t_1 + t_3, t_2 + t_3)$이므로 여덟 점의 상은 다음과 같다.

- $(1, 1, 1)$과 $(-1, -1, -1)$의 상은 $(2, 2)$와 $(-2, -2)$이다.
- $(1, -1, 1)$과 $(-1, 1, -1)$의 상은 $(2, 0)$과 $(-2, 0)$이다.
- $(-1, 1, 1)$과 $(1, -1, -1)$의 상은 $(0, 2)$와 $(0, -2)$이다.
- $(1, 1, -1)$과 $(-1, -1, 1)$의 상은 둘 다 $(0, 0)$이다.

$(0, 0)$은 $P$의 서로 다른 두 점 $(2, 2)$와 $(-2, -2)$의 중점이므로 극점이 아니다. 나머지 여섯 점이 극점임을 보이자.

여덟 점의 상 전체를 $S$라 하자. [[krein-milman-theorem-in-rn|ℝⁿ 의 크레인–밀만 정리]]의 (1)에 의해 $Q = \operatorname{conv}(\operatorname{ext} Q)$이고, [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 (4)에 의해 $P = \operatorname{conv} S$이다. [[extreme-point|볼록집합의 극점]]의 (5)의 (ii)에 의해, $a \in S$가 어떤 선형범함수를 $S$에서 가장 크게 하는 단 하나의 점이면 $a \in \operatorname{ext} P$이다.

- $x + y$의 값은 $(2, 2)$에서 $4$이고 $S$의 다른 점에서는 $2$ 이하이다.
- $2x - y$의 값은 $(2, 0)$에서 $4$이고 $S$의 다른 점에서는 $2$ 이하이다.
- $2y - x$의 값은 $(0, 2)$에서 $4$이고 $S$의 다른 점에서는 $2$ 이하이다.

부호를 바꾼 세 범함수는 같은 방법으로 $(-2, -2)$, $(-2, 0)$, $(0, -2)$가 극점임을 준다. 따라서
$$
\begin{aligned}
\operatorname{ext} P = \{&(2, 2), (2, 0), (0, 2), \\
&(-2, -2), (-2, 0), (0, -2)\}
\end{aligned}
$$
이다. $(0, 0) = A(1, 1, -1)$은 $A(\operatorname{ext} Q)$의 원소이지만 $\operatorname{ext} P$의 원소가 아니므로, $\operatorname{ext} A(Q)$는 $A(\operatorname{ext} Q)$의 진부분집합이다.
:::

:::exercise[유한군의 작용이 고정하는 점]
$V$가 벡터공간(스칼라는 $\mathbb{R}$)이고 $C \subseteq V$는 공집합이 아닌 볼록집합이라 하자. 사상 $g : C \to C$가 모든 $x, y \in C$와 $0 \le t \le 1$에서 $g\bigl((1 - t)x + ty\bigr) = (1 - t)g(x) + t\,g(y)$를 만족할 때 아핀이라 하자. $G$는 $C$에서 $C$로의 아핀인 전단사들로 이루어진 유한집합이고, 합성에 대하여 군이라 하자. $G$의 원소들이 서로 바꿀 수 있다고는 하지 않고, $C$에 위상도 주지 않는다.

1. 모든 $g \in G$에서 $g(c) = c$인 $c \in C$가 있음을 보여라.
2. $n$이 자연수이고 $C = \{x \in \mathbb{R}^n : x_i \ge 0,\ x_1 + \dots + x_n = 1\}$이며 $G$는 좌표의 순서를 바꾸는 $n!$개의 사상으로 이루어진다고 하자. 1의 점 $c$를 모두 구하라.
:::

:::solution
**1.** 먼저 아핀 사상 $g$가 유한 개의 점의 평균을 보존한다는 것을 보인다. $p_1, \dots, p_m \in C$라 하고 $1 \le k \le m$인 $k$마다 $a_k = \frac{1}{k}(p_1 + \dots + p_k)$라 하자. [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 (3)의 (iii)에 의해 $a_k \in C$이다. $k$에 대한 귀납법으로
$$
g(a_k) = \frac{1}{k}\bigl(g(p_1) + \dots + g(p_k)\bigr)
$$
임을 보인다. $k = 1$이면 양쪽이 $g(p_1)$이다. $k < m$이고 $k$에서 성립하면
$$
a_{k+1} = \frac{k}{k+1}\,a_k + \frac{1}{k+1}\,p_{k+1}
$$
이고 $g$가 아핀이므로
$$
\begin{aligned}
&g(a_{k+1}) \\
&\quad = \frac{k}{k+1}\,g(a_k) + \frac{1}{k+1}\,g(p_{k+1}) \\
&\quad = \frac{g(p_1) + \dots + g(p_{k+1})}{k+1}
\end{aligned}
$$
이다.

$C \ne \emptyset$이므로 $x_0 \in C$를 하나 잡는다. $G$는 군이므로 공집합이 아니다. $G$의 원소를 $h_1, \dots, h_m$으로 늘어놓고
$$
c = \frac{1}{m}\bigl(h_1(x_0) + \dots + h_m(x_0)\bigr)
$$
이라 하면 $c \in C$이다. $g \in G$라 하면 위에서 보인 것에 의해
$$
\begin{aligned}
g(c) = \frac{1}{m}\bigl(&(g \circ h_1)(x_0) + \cdots \\
&+ (g \circ h_m)(x_0)\bigr)
\end{aligned}
$$
이다. $G$가 군이므로 $h$를 $g \circ h$로 보내는 사상은 $G$에서 $G$로의 전단사이다. 따라서 오른쪽은 $c$의 합을 순서만 바꾼 것이고 $g(c) = c$이다.

**2.** $C$는 볼록이고, 좌표의 순서를 바꾸는 사상은 선형사상을 $C$로 제한한 것이므로 아핀이며 $C$를 $C$로 보내는 전단사이다. 이 사상들은 합성에 대하여 군을 이룬다. $c$가 모든 $g \in G$에서 고정된다고 하자. $i$번째와 $j$번째 좌표를 맞바꾸는 사상이 $c$를 고정하므로 $c_i = c_j$이다. 모든 $i$, $j$에서 그러하고 좌표의 합이 $1$이므로 $c = \bigl(\frac{1}{n}, \dots, \frac{1}{n}\bigr)$이다. 거꾸로 이 점은 좌표의 순서를 바꾸어도 그대로이다. 그러므로 고정되는 점은 이것 하나이다. $n \ge 3$이면 $G$의 원소들은 서로 바꿀 수 없으므로 이 결론은 [[markov-kakutani-theorem|마르코프–가쿠타니 고정점 정리]]를 $G$에 바로 써서 얻을 수 있는 것이 아니다.
:::

:::exercise[수렴하는 수열의 공간의 단위 공]
$C$는 수렴하는 실수열 $x = (x(n))$ 전체의 공간이고 노름은 $\lVert x \rVert = \sup_n |x(n)|$이라 하자. $B = \{x \in C : \lVert x \rVert \le 1\}$이라 한다.

1. $\operatorname{ext} B$의 원소는 값이 모두 $1$이거나 $-1$이고 어느 번호부터 값이 일정한 수열임을 보이고, 그런 수열은 모두 $\operatorname{ext} B$의 원소임을 보여라.
2. $B$가 $\operatorname{conv}(\operatorname{ext} B)$의 노름의 폐포임을 보여라.
3. $B \ne \operatorname{conv}(\operatorname{ext} B)$임을 보여라.
:::

:::solution
자연수 $m$마다 $m$번째 항만 $1$이고 나머지 항이 $0$인 수열을 $e_m$이라 하자. $e_m \in C$이다.

**1.** *필요조건.* $x \in \operatorname{ext} B$라 하자. $|x(m)| < 1$인 $m$이 있으면 $v = (1 - |x(m)|)\,e_m$은 $0$이 아니고 $x + v$와 $x - v$가 모두 $B$의 원소이다. 이것은 [[extreme-point|볼록집합의 극점]]의 (1)의 (c)에 어긋난다. 따라서 모든 $n$에서 $|x(n)| = 1$이다. $x$는 수렴하므로 번호 $N$이 있어 $n \ge N$이면 $|x(n) - x(N)| < 2$이다. 두 값이 모두 $1$이거나 $-1$이므로 $n \ge N$에서 $x(n) = x(N)$이다.

*충분조건.* $x$의 값이 모두 $1$이거나 $-1$이고 어느 번호부터 일정하다고 하자. $x$는 수렴하므로 $x \in B$이다. $v \in C$이고 $x + v, x - v \in B$라 하자. $x(n) = 1$이면 $1 + v(n) \le 1$이고 $1 - v(n) \le 1$이므로 $v(n) = 0$이다. $x(n) = -1$이면 $-1 + v(n) \ge -1$이고 $-1 - v(n) \ge -1$이므로 역시 $v(n) = 0$이다. 따라서 $v = 0$이고, 같은 판정에 의해 $x \in \operatorname{ext} B$이다.

**2.** $B$는 $\operatorname{ext} B$를 품는 볼록집합이고 닫힌집합이므로 $\operatorname{conv}(\operatorname{ext} B)$의 폐포를 포함한다. 거꾸로 $x \in B$이고 $\varepsilon > 0$이라 하자. $x$의 극한을 $l$이라 하면 $|l| \le 1$이고, $n > N$이면 $|x(n) - l| \le \varepsilon$인 자연수 $N$이 있다. $n \le N$이면 $y(n) = x(n)$, $n > N$이면 $y(n) = l$로 $y$를 정하면 $y \in B$이고 $\lVert x - y \rVert \le \varepsilon$이다.

$s \in \mathbb{R}^{N+1}$을 처음 $N$개의 항이 $s_1, \dots, s_N$이고 그 뒤의 항이 모두 $s_{N+1}$인 수열로 보내는 사상을 $J : \mathbb{R}^{N+1} \to C$라 하자. $J$는 선형이다. $Q = \{s \in \mathbb{R}^{N+1} : \text{모든 } i \text{에서 } |s_i| \le 1\}$은 볼록이고 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (1)에 의해 콤팩트이다. [[krein-milman-theorem-in-rn|ℝⁿ 의 크레인–밀만 정리]]의 (1)에 의해 $Q = \operatorname{conv}(\operatorname{ext} Q)$이고, [[extreme-points-of-unit-balls|단위 공의 극점]]의 (4)를 $\ell^\infty(\{1, \dots, N+1\})$에 쓰면 $\operatorname{ext} Q$의 원소는 좌표가 모두 $1$이거나 $-1$이다. 1에 의해 $J(\operatorname{ext} Q) \subseteq \operatorname{ext} B$이다.

$y = J(x(1), \dots, x(N), l)$이므로 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 (4)와 (2)의 (v)에 의해
$$
\begin{aligned}
y \in J(Q) &= \operatorname{conv} J(\operatorname{ext} Q) \\
&\subseteq \operatorname{conv}(\operatorname{ext} B)
\end{aligned}
$$
이다. $\varepsilon$은 아무 양의 실수이므로 $x$는 $\operatorname{conv}(\operatorname{ext} B)$의 폐포에 든다.

**3.** $\operatorname{conv}(\operatorname{ext} B)$의 원소는 $\operatorname{ext} B$의 원소 유한 개의 일차결합이다. 1에 의해 그 유한 개의 수열은 모두 어느 번호부터 일정하므로, 그 번호 가운데 가장 큰 것부터는 일차결합도 일정하다. $x(n) = \frac{1}{n}$인 수열은 $B$의 원소이지만 어느 번호부터도 일정하지 않다. 따라서 $x \notin \operatorname{conv}(\operatorname{ext} B)$이다.
:::

:::exercise[점에서의 값과 양의 범함수]
$Z$는 공집합이 아닌 가분 콤팩트 거리공간이고 거리는 $d$라 하자. $z \in Z$마다 $\delta_z(f) = f(z)$로 정한 범함수를 $\delta_z \in \mathsf{M}(Z)$라 하고 $D = \{\delta_z : z \in Z\}$라 한다.

1. $\mathsf{M}(Z)$가 $\operatorname{conv} D$의 약\*폐포임을 보여라.
2. $\operatorname{ext} \mathsf{M}(Z) = D$임을 보여라.
:::

:::solution
$X = C(Z, \mathbb{R})$라 하자. [[invariant-positive-functional|불변인 양의 범함수]]의 (2)와 (5)에 의해 $\mathsf{M}(Z)$는 $X'$의 약\*콤팩트 볼록집합이다. $\delta_z$는 양의 범함수이고 $\delta_z(\mathbf{1}) = 1$이므로 $D \subseteq \mathsf{M}(Z)$이다. $X'$의 약\*위상은 [[weak-and-weak-star-topology|약위상과 약\*위상]]의 (2)에 의해 하우스도르프이므로, [[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합은 닫혀 있다]]의 (2)에 의해 $\mathsf{M}(Z)$는 약\*닫힌집합이다.

**1.** $\mathsf{M}(Z)$는 $D$를 품는 약\*닫힌 볼록집합이므로 $\operatorname{conv} D$의 약\*폐포를 포함한다. 거꾸로 $L \in \mathsf{M}(Z)$라 하자. [[locally-convex-topology|반노름이 정하는 위상]]의 정의에 의해, $L$을 원소로 갖는 약\*열린집합은 유한 개의 $f \in X$에서의 값이 $L$과 $\varepsilon$보다 적게 다른 범함수 전체를 포함한다. 따라서 [[closure-by-neighborhoods|근방으로 본 폐포]]의 (1)에 의해, 자연수 $n$과 $f_1, \dots, f_n \in X$, $\varepsilon > 0$마다 모든 $i$에서 $|M(f_i) - L(f_i)| < \varepsilon$인 $M \in \operatorname{conv} D$가 있음을 보이면 된다(조건이 하나도 없는 근방에는 $D \ne \emptyset$이므로 $\operatorname{conv} D$의 원소가 있다). 사실은 등식 $M(f_i) = L(f_i)$가 성립하는 $M$이 있다.

$F(z) = (f_1(z), \dots, f_n(z))$로 $F : Z \to \mathbb{R}^n$을 정하자. $\lVert F(z) - F(w) \rVert \le \sum_{i=1}^{n} |f_i(z) - f_i(w)|$이므로 $F$는 연속이고, [[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (1)에 의해 $F(Z)$는 콤팩트이다. [[convex-hull-of-compact-set|콤팩트 집합의 볼록 껍질]]의 (1)에 의해 $P = \operatorname{conv} F(Z)$도 콤팩트이고, 따라서 닫힌집합이다. $p = (L(f_1), \dots, L(f_n))$이라 하자.

$p \notin P$라고 가정하자. [[separation-of-a-point-and-a-closed-convex-set|점과 닫힌 볼록집합의 분리]]의 (1)에 의해 $a \in \mathbb{R}^n$이 있어 모든 $q \in P$에서 $\langle a, q \rangle < \langle a, p \rangle$이다. $f = \sum_{i=1}^{n} a_i f_i$라 하면 모든 $z \in Z$에서
$$
f(z) = \langle a, F(z) \rangle < \langle a, p \rangle = L(f)
$$
이다. 그런데 불변인 양의 범함수의 (2)에 의해 $L(f) \le \max f(Z)$이므로 모순이다. 따라서 $p \in P$이다.

[[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 (3)의 (ii)를 쓰기 위해, $p$를 $F(Z)$의 유한 개의 점의 볼록 결합으로 쓰고 그 점마다 $F$가 그 점으로 보내는 $Z$의 점을 하나씩 잡자(유한 번 고른다). 그러면 $p = \sum_{j=1}^{m} t_j F(z_j)$인 $z_1, \dots, z_m \in Z$와 볼록 계수 $t_1, \dots, t_m$이 있다. $M = \sum_{j=1}^{m} t_j \delta_{z_j}$는 $\operatorname{conv} D$의 원소이고 모든 $i$에서 $M(f_i) = L(f_i)$이다.

**2.** *$\operatorname{ext} \mathsf{M}(Z) \subseteq D$.* $z$를 $\delta_z$로 보내는 사상 $Z \to X'$은, 모든 $f \in X$에서 $z$를 $\delta_z(f) = f(z)$로 보내는 함수가 연속이므로 반노름이 정하는 위상의 (5)의 (iii)에 의해 약\*위상에 대하여 연속이다. 따라서 그 상 $D$는 약\*콤팩트이고 약\*닫힌집합이다. 약\*위상을 준 $X'$은 하우스도르프 국소볼록공간이고 1에 의해 $\mathsf{M}(Z)$는 $\operatorname{conv} D$의 폐포이므로, [[milman-converse-theorem|밀만의 역정리]]의 (2)에 의해 $\operatorname{ext} \mathsf{M}(Z) \subseteq \overline{D} = D$이다.

*$D \subseteq \operatorname{ext} \mathsf{M}(Z)$.* $z \in Z$이고 $\delta_z = \frac{1}{2}(L_1 + L_2)$, $L_1, L_2 \in \mathsf{M}(Z)$라 하자. $f(w) = d(w, z)$로 정한 $f$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 (1)과 (3)에 의해 연속이고, 값은 $0$ 이상이며 $f(z) = 0$이다. $L_1(f) \ge 0$, $L_2(f) \ge 0$이고 둘의 합이 $2f(z) = 0$이므로 $L_1(f) = L_2(f) = 0$이다.

$g \in X$와 $\varepsilon > 0$을 잡자. $g$가 $z$에서 연속이므로 $\delta > 0$이 있어 $d(w, z) < \delta$이면 $|g(w) - g(z)| < \varepsilon$이다. $c = \frac{2}{\delta}\lVert g \rVert_\infty$로 두면 $d(w, z) \ge \delta$일 때 $|g(w) - g(z)| \le 2\lVert g \rVert_\infty \le c f(w)$이다. 따라서 모든 $w \in Z$에서
$$
\begin{aligned}
-\varepsilon - c f(w) &\le g(w) - g(z) \\
&\le \varepsilon + c f(w)
\end{aligned}
$$
이다. $k = 1, 2$에서 양의 범함수 $L_k$를 쓰고 $L_k(\mathbf{1}) = 1$, $L_k(f) = 0$을 넣으면 $|L_k(g) - g(z)| \le \varepsilon$이다. $\varepsilon$은 아무 양의 실수이므로 $L_k(g) = g(z)$이다. 곧 $L_1 = L_2 = \delta_z$이다. [[extreme-point|볼록집합의 극점]]의 (1)의 (b)에 의해 $\delta_z$는 극점이다.
:::

:::exercise[구간의 두 변환에 불변인 범함수]
$Z = [0, 1]$이라 하고, 연속 사상 $T : Z \to Z$에 대하여 모든 $f \in C(Z, \mathbb{R})$에서 $L(f \circ T) = L(f)$인 $L \in \mathsf{M}(Z)$ 전체의 집합을 $\mathsf{M}_T$라 하자. $z \in Z$에 대하여 $\delta_z(f) = f(z)$이다.

1. $T(z) = \frac{z}{2}$일 때 $\mathsf{M}_T = \{\delta_0\}$임을 보여라.
2. $T(z) = 1 - z$일 때
   $$
   \begin{aligned}
   \operatorname{ext} \mathsf{M}_T = \bigl\{&\tfrac{1}{2}(\delta_z + \delta_{1-z}) : \\
   &0 \le z \le \tfrac{1}{2}\bigr\}
   \end{aligned}
   $$
   임을 보여라. 문제 "점에서의 값과 양의 범함수"의 결과를 써도 된다.
:::

:::solution
**1.** $T(0) = 0$이므로 $\delta_0 \in \mathsf{M}_T$이다. 거꾸로 $L \in \mathsf{M}_T$이고 $f \in C(Z, \mathbb{R})$라 하자. $n$에 대한 귀납법으로 $L(f \circ T^n) = L(f)$이고, $(f \circ T^n)(z) = f(2^{-n}z)$이다. $\varepsilon > 0$이면 $f$가 $0$에서 연속이므로 어떤 $n$에서 $0 \le w \le 2^{-n}$인 모든 $w$가 $|f(w) - f(0)| \le \varepsilon$을 만족한다. 이 $n$에서 $\lVert f \circ T^n - f(0)\mathbf{1} \rVert_\infty \le \varepsilon$이다. [[invariant-positive-functional|불변인 양의 범함수]]의 (2)에 의해 $\lVert L \rVert_{\mathrm{op}} = 1$이므로
$$
\begin{aligned}
&|L(f) - f(0)| \\
&\quad = \bigl|L\bigl(f \circ T^n - f(0)\mathbf{1}\bigr)\bigr| \le \varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 아무 양의 실수이므로 $L(f) = f(0)$이다.

**2.** $Y = [0, \frac{1}{2}]$이라 하자. $f \in C(Z, \mathbb{R})$에 대하여 $Y$ 위의 연속함수 $Rf$를
$$
(Rf)(y) = \frac{1}{2}\bigl(f(y) + f(1 - y)\bigr)
$$
로 정하고, $g \in C(Y, \mathbb{R})$에 대하여 $Z$ 위의 연속함수 $Eg$를 $(Eg)(z) = g(\min\{z, 1 - z\})$로 정한다. $R$과 $E$는 선형이고, 값이 모두 $0$ 이상인 함수를 그런 함수로 보내며, $\mathbf{1}$을 $\mathbf{1}$로 보낸다. 또 $y \in Y$이면 $\min\{y, 1 - y\} = y$이므로
$$
\begin{aligned}
&R(Eg) = g, \\
&E(Rf) = \tfrac{1}{2}(f + f \circ T), \\
&R(f \circ T) = Rf
\end{aligned}
$$
이다.

$\sigma(M) = M \circ R$로 사상 $\sigma : C(Y, \mathbb{R})' \to C(Z, \mathbb{R})'$을 정하자. $\lVert Rf \rVert_\infty \le \lVert f \rVert_\infty$이므로 값은 유계 범함수이고 $\sigma$는 선형이다. 모든 $g$에서 $\sigma(M)(Eg) = M(g)$이므로 $\sigma$는 단사이다.

*$\sigma(\mathsf{M}(Y)) = \mathsf{M}_T$이다.* $M \in \mathsf{M}(Y)$이면 $\sigma(M) = M \circ R$은 양의 범함수이고 $\mathbf{1}$에서 $1$이며, $R(f \circ T) = Rf$이므로 $\mathsf{M}_T$의 원소이다. 거꾸로 $L \in \mathsf{M}_T$이면 $M = L \circ E$는 $\mathsf{M}(Y)$의 원소이고
$$
\begin{aligned}
\sigma(M)(f) &= L(E(Rf)) \\
&= \tfrac{1}{2}\bigl(L(f) + L(f \circ T)\bigr) \\
&= L(f)
\end{aligned}
$$
이다.

[[extreme-point|볼록집합의 극점]]의 (8)을 단사인 선형사상 $\sigma$와 볼록집합 $\mathsf{M}(Y)$에 쓰면 $\operatorname{ext} \mathsf{M}_T = \sigma(\operatorname{ext} \mathsf{M}(Y))$이다. $Y$는 가분 콤팩트 거리공간이므로 앞 문제의 2에 의해 $\operatorname{ext} \mathsf{M}(Y)$는 $z \in Y$에서의 값을 주는 범함수 전체이다. $z \in Y$에서의 값을 주는 범함수를 $\sigma$로 보내면 $f$에서의 값이 $(Rf)(z) = \frac{1}{2}(f(z) + f(1 - z))$인 범함수, 곧 $\frac{1}{2}(\delta_z + \delta_{1-z})$이다. $z = \frac{1}{2}$이면 이것은 $\delta_{1/2}$이다.
:::
