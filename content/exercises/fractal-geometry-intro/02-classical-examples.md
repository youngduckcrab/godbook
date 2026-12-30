---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[돌리면서 줄이는 사상 하나]
$f : \mathbb{R}^2 \to \mathbb{R}^2$를 $f(x, y) = \Bigl(1 - \dfrac{y}{2}, \dfrac{x}{2}\Bigr)$로 정하자.

1. $f$가 닮음사상임을 보이고, [[similarity-of-rn|ℝⁿ 의 닮음사상과 자기닮음 집합]]의 (1)의 $r$, $Q$, $b$를 구하라.
2. $f$ 하나로 된 축소사상계의 자기닮음 집합을 구하라.
3. $B$가 $(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자일 때, $f$를 $n$번 적용한 $f^n(B)$의 넓이가 $\dfrac{1}{1000}$보다 작아지는 가장 작은 $n$을 구하라.
:::

:::solution
**1.** 점을 열벡터로 쓰면
$$
f\begin{pmatrix} x \\ y \end{pmatrix} = \frac12 \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} + \begin{pmatrix} 1 \\ 0 \end{pmatrix}
$$
이다. 가운데 행렬을 $Q$라 하면
$$
\begin{aligned}
Q^T Q &= \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} \\
&= \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}
\end{aligned}
$$
이므로 $Q$는 [[orthogonal-matrix|직교행렬]]이다. 닮음사상 항목의 (1)에 의해 $f$는 닮음비가 $r = \frac12$인 닮음사상이고 $b = f(0, 0) = (1, 0)$이다.

**2.** $f(x, y) = (x, y)$는 $x = 1 - \frac{y}{2}$, $y = \frac{x}{2}$이다. 둘째 식을 첫째 식에 넣으면 $x = 1 - \frac{x}{4}$이므로 $x = \frac45$, $y = \frac25$이다. $p = \bigl(\frac45, \frac25\bigr)$로 두면 $\{p\}$는 공집합이 아닌 콤팩트 집합이고 허친슨 연산자가 이것을 $\{f(p)\} = \{p\}$로 보낸다. [[attractor-of-an-iterated-function-system|끌개의 존재와 유일성]]의 (1)에 의해 자기닮음 집합은 $\{p\}$이다.

**3.** 닮음사상 항목의 (5)에 의해 $f^n$은 닮음비가 $2^{-n}$인 닮음사상이고, (3)에 의해
$$
\operatorname{vol}(f^n(B)) = (2^{-n})^2 \operatorname{vol}(B) = 4^{-n}
$$
이다. $4^4 = 256$, $4^5 = 1024$이므로 $4^{-n} < \frac{1}{1000}$인 가장 작은 $n$은 $5$이다.
:::

:::exercise[4진법 숫자 0과 3만 쓰는 수]
$b = 4$, $D = \{0, 3\}$일 때의 $K_D$를 $K$로 쓰자([[digit-sets-as-attractors|자릿수로 정한 집합]]).

1. $K \subseteq [0, \frac14] \cup [\frac34, 1]$임을 보여라. 또 실수 $t$에 대하여 $t \in K$인 것은 정확히 $4t \in K$이거나 $4t - 3 \in K$일 때임을 보여라.
2. $\frac15$, $\frac14$, $\frac12$, $\frac29$, $\frac45$ 가운데 $K$에 드는 것을 모두 골라라.
:::

:::solution
**1.** $K$는 $f_1(t) = \frac{t}{4}$, $f_2(t) = \frac{t + 3}{4}$의 끌개이다. 자릿수로 정한 집합의 (1)에 의해 $K \subseteq [0, 1]$이므로
$$
\begin{aligned}
K &= f_1(K) \cup f_2(K) \\
&\subseteq f_1([0, 1]) \cup f_2([0, 1]) \\
&= \Bigl[0, \frac14\Bigr] \cup \Bigl[\frac34, 1\Bigr]
\end{aligned}
$$
이다. 또 $t \in f_1(K)$인 것은 정확히 $4t \in K$일 때이고, $t \in f_2(K)$인 것은 정확히 $4t - 3 \in K$일 때이다. $K = f_1(K) \cup f_2(K)$이므로 둘째 주장이 나온다.

**2.** 드는 것은 $\frac15$, $\frac14$, $\frac45$이다.

- $\frac15$: 홀수 자리에 $0$, 짝수 자리에 $3$을 쓴 수는 [[address-map|주소 사상]]의 (4)에 의해 $f_1 \circ f_2$의 고정점이다. $f_1(f_2(t)) = \frac{t + 3}{16}$이므로 고정점은 $\frac{3}{15} = \frac15$이고, $\frac15 \in K$이다.
- $\frac45$: $4 \cdot \frac45 - 3 = \frac15 \in K$이므로 1에 의해 $\frac45 \in K$이다.
- $\frac14$: 모든 자리에 $3$을 쓴 수는 [[sum-of-a-series|급수의 합의 기호]]의 (6)에 의해 $\sum_{k=1}^{\infty} 3 \cdot 4^{-k} = 1$이므로 $1 \in K$이다. $4 \cdot \frac14 = 1$이므로 $\frac14 \in K$이다.
- $\frac12$: $\frac14 < \frac12 < \frac34$이므로 1에 의해 $\frac12 \notin K$이다.
- $\frac29$: $4 \cdot \frac29 = \frac89$이고 $4 \cdot \frac29 - 3 < 0$이므로, $\frac29 \in K$이면 $\frac89 \in K$이다. $4 \cdot \frac89 = \frac{32}{9} > 1$이고 $4 \cdot \frac89 - 3 = \frac59$이므로, $\frac89 \in K$이면 $\frac59 \in K$이다. 그러나 $\frac14 < \frac59 < \frac34$이므로 $\frac59 \notin K$이다. 따라서 $\frac29 \notin K$이다.
:::

:::exercise[두 자릿수 집합의 합]
$b = 4$로 두고 $A = K_{\{0, 1\}}$, $B = K_{\{0, 2\}}$라 하자([[digit-sets-as-attractors|자릿수로 정한 집합]]).

1. $B = \{2s : s \in A\}$임을 보여라.
2. $\{s + t : s \in A,\ t \in B\} = [0, 1]$임을 보여라.
3. 모든 자연수 $n$에 대하여, $A$와 $B$는 각각 길이가 $4^{-n}$인 닫힌구간 $2^n$개로 덮임을 보여라. 따라서 구간의 길이의 합을 얼마든지 작게 하여 덮을 수 있는 두 집합의 합이 길이 $1$인 구간이 될 수 있다.
:::

:::solution
**1.** 자릿수로 정한 집합의 (1)에 의해 $A$의 원소는 $p_k \in \{0, 1\}$인 $\sum_{k=1}^{\infty} p_k 4^{-k}$이고 $B$의 원소는 $q_k \in \{0, 2\}$인 $\sum_{k=1}^{\infty} q_k 4^{-k}$이다. $q_k \in \{0, 2\}$인 수열은 바로 $p_k \in \{0, 1\}$인 수열로 $q_k = 2p_k$라 쓴 것이고, [[sum-of-a-series|급수의 합의 기호]]의 (3)에 의해 $\sum_{k=1}^{\infty} 2p_k 4^{-k} = 2\sum_{k=1}^{\infty} p_k 4^{-k}$이다. 따라서 $B = \{2s : s \in A\}$이다.

**2.** $p \in \{0, 1\}$, $q \in \{0, 2\}$일 때 $p + q$는
$$
\begin{gathered}
0 = 0 + 0, \quad 1 = 1 + 0, \\
2 = 0 + 2, \quad 3 = 1 + 2
\end{gathered}
$$
로 $\{0, 1, 2, 3\}$의 모든 값을 한 번씩 갖는다.

$s = \sum_{k=1}^{\infty} p_k 4^{-k} \in A$, $t = \sum_{k=1}^{\infty} q_k 4^{-k} \in B$이면 급수의 합의 기호의 (3)에 의해 $s + t = \sum_{k=1}^{\infty} (p_k + q_k) 4^{-k}$이고 모든 $p_k + q_k$가 $\{0, 1, 2, 3\}$에 든다. 자릿수로 정한 집합의 (2)에 의해 $s + t \in [0, 1]$이다.

거꾸로 $y \in [0, 1]$이면 같은 (2)에 의해 $e_k \in \{0, 1, 2, 3\}$으로 $y = \sum_{k=1}^{\infty} e_k 4^{-k}$이다. 자리 $k$마다 $e_k = p_k + q_k$인 하나뿐인 $p_k \in \{0, 1\}$, $q_k \in \{0, 2\}$를 잡으면 $y = \sum_{k=1}^{\infty} p_k 4^{-k} + \sum_{k=1}^{\infty} q_k 4^{-k}$이고 두 수는 차례로 $A$, $B$의 원소이다.

**3.** $A$를 정하는 두 사상을 $\mathbf{f}$라 하자. $A \subseteq [0, 1]$이고 [[attractor-of-an-iterated-function-system|끌개의 존재와 유일성]]의 (5)에 의해
$$
A = \bigcup_{u} f_u(A) \subseteq \bigcup_{u} f_u([0, 1])
$$
이다. 여기서 $u$는 길이 $n$인 낱말 $2^n$개를 지난다. $f_u$는 $\frac{t + \delta}{4}$ 꼴의 사상 $n$개의 합성이므로 $f_u([0, 1])$은 길이가 $4^{-n}$인 닫힌구간이다. $B$에도 같은 논의가 그대로 통한다. 길이의 합은 $2^n \cdot 4^{-n} = 2^{-n}$이고 $n$을 키우면 얼마든지 작아진다.
:::

:::exercise[시에르핀스키 삼각형의 점과 단면]
$K$는 꼭짓점이 $v_1$, $v_2$, $v_3$인 [[sierpinski-triangle|시에르핀스키 삼각형]]이다. 점 $y$를 무게중심좌표 $(\lambda_1, \lambda_2, \lambda_3)$으로 나타낸다.

1. 세 좌표가 모두 $\frac12$보다 작은 점은 $K$에 들지 않음을 보여라.
2. 무게중심좌표가 $\bigl(\frac58, \frac14, \frac18\bigr)$, $\bigl(\frac{8}{15}, \frac{4}{15}, \frac15\bigr)$, $\bigl(\frac25, \frac25, \frac15\bigr)$인 점이 $K$에 드는지 판정하라.
3. $\lambda_3(y) = \frac13$인 $y \in K$ 전체에서 $\lambda_1(y)$의 값의 집합은 $\{2s : s \in K_{\{0, 1\}}\}$임을 보여라. 여기서 $K_{\{0, 1\}}$은 $b = 4$일 때의 [[digit-sets-as-attractors|자릿수로 정한 집합]]이다.
:::

:::solution
시에르핀스키 삼각형의 (5)의 세 수열을 $(a_k)$, $(b_k)$, $(c_k)$로 쓴다. 자리마다 셋 가운데 정확히 하나가 $1$이다.

**1.** $y \in K$이면 $a_1$, $b_1$, $c_1$ 가운데 하나가 $1$이다. 그 수열이 주는 좌표는 첫 항이 $\frac12$이고 나머지 항이 $0$ 이상이므로 $\frac12$ 이상이다. 따라서 세 좌표가 모두 $\frac12$보다 작은 점은 $K$에 들지 않는다.

**2.** *첫째 점은 든다.* 다음 세 수열을 잡으면 자리마다 합이 $1$이다.

| $k$ | $1$ | $2$ | $3$ | $4$ 이상 |
|---|---|---|---|---|
| $a_k$ | $1$ | $0$ | $0$ | $1$ |
| $b_k$ | $0$ | $1$ | $0$ | $0$ |
| $c_k$ | $0$ | $0$ | $1$ | $0$ |

$\sum_{k=4}^{\infty} 2^{-k} = \frac18$이므로 세 합은 $\frac12 + \frac18 = \frac58$, $\frac14$, $\frac18$이다.

*둘째 점은 든다.* 자리를 넷씩 묶어 되풀이하면서, 넷 가운데 첫째 자리에서는 $a$가, 둘째 자리에서는 $b$가, 셋째와 넷째 자리에서는 $c$가 $1$이게 한다. 한 묶음이 주는 값은 $\frac12$, $\frac14$, $\frac18 + \frac1{16} = \frac{3}{16}$이고 다음 묶음의 값은 앞 묶음의 $\frac{1}{16}$배이다. $\sum_{j=0}^{\infty} 16^{-j} = \frac{16}{15}$이므로 세 합은 $\frac12 \cdot \frac{16}{15} = \frac{8}{15}$, $\frac14 \cdot \frac{16}{15} = \frac{4}{15}$, $\frac{3}{16} \cdot \frac{16}{15} = \frac15$이다.

*셋째 점은 들지 않는다.* $\frac25$와 $\frac15$는 모두 $\frac12$보다 작으므로 1에 의한다.

**3.** 먼저 $\frac13$을 $c_k \in \{0, 1\}$인 $\sum_{k=1}^{\infty} c_k 2^{-k}$로 쓰는 방법은 홀수 자리가 $0$, 짝수 자리가 $1$인 것 하나뿐이다. 실제로 이 수열의 합은 $\sum_{j=1}^{\infty} 4^{-j} = \frac13$이고, 이 수열은 어느 자리부터 모두 $0$이거나 모두 $1$이 되지 않으므로 자릿수로 정한 집합의 (5)를 $b = 2$로 쓰면 합이 같은 다른 수열이 없다.

*왼쪽이 오른쪽에 포함된다.* $y \in K$이고 $\lambda_3(y) = \frac13$이면 $c_k$는 위의 수열이다. 짝수 자리에서는 $a_k = b_k = 0$이고 홀수 자리에서는 $a_k + b_k = 1$이다. $\alpha_j = a_{2j-1}$로 두고 두 자리씩 묶으면([[grouping-terms-of-a-series|항을 묶은 급수]]의 (2))
$$
\begin{aligned}
\lambda_1(y) &= \sum_{j=1}^{\infty} \alpha_j 2^{-(2j-1)} \\
&= 2 \sum_{j=1}^{\infty} \alpha_j 4^{-j}
\end{aligned}
$$
이고 $\sum_{j=1}^{\infty} \alpha_j 4^{-j} \in K_{\{0, 1\}}$이다.

*오른쪽이 왼쪽에 포함된다.* $s = \sum_{j=1}^{\infty} \alpha_j 4^{-j}$, $\alpha_j \in \{0, 1\}$이라 하자. $a_{2j-1} = \alpha_j$, $b_{2j-1} = 1 - \alpha_j$, $c_{2j-1} = 0$, $a_{2j} = b_{2j} = 0$, $c_{2j} = 1$로 두면 자리마다 합이 $1$이다. 세 수열의 합을 차례로 $\lambda_1$, $\lambda_2$, $\lambda_3$이라 하면 $\lambda_1 + \lambda_2 + \lambda_3 = \sum_{k=1}^{\infty} 2^{-k} = 1$이므로 이것을 무게중심좌표로 하는 점 $y$가 있고, 시에르핀스키 삼각형의 (5)에 의해 $y \in K$이다. $\lambda_3(y) = \frac13$이고 위와 같은 계산으로 $\lambda_1(y) = 2s$이다.
:::

:::exercise[코흐 곡선의 거울 대칭]
[[koch-curve|코흐 곡선]]의 기호 $\omega$, $f_1, \dots, f_4$, $K$, $\pi$, $\gamma$를 쓰고, $g(z) = 1 - \overline{z}$로 두자.

1. $i = 1, 2, 3, 4$에서 $g \circ f_i = f_{5-i} \circ g$임을 보여라.
2. $x \in \{1, 2, 3, 4\}^{\mathbb{N}}$에 대하여 $k$번째 글자가 $5 - x_k$인 열을 $x'$으로 쓰면 $\operatorname{adr}(x') = g(\operatorname{adr}(x))$임을 보여라. 이것으로 모든 $t \in [0, 1]$에서 $\gamma(1 - t) = 1 - \overline{\gamma(t)}$이고 $g(K) = K$임을 보여라.
3. $\gamma\bigl(\frac13\bigr)$과 $\gamma\bigl(\frac23\bigr)$을 구하라.
:::

:::solution
**1.** $\omega + \overline{\omega} = 1$을 쓴다.
$$
\begin{aligned}
g(f_1(z)) &= 1 - \frac{\overline{z}}{3} = \frac{2 + (1 - \overline{z})}{3} \\
&= f_4(g(z)), \\
g(f_2(z)) &= 1 - \frac{1 + \overline{\omega}\,\overline{z}}{3} \\
&= \frac{2 - \overline{\omega}\,\overline{z}}{3}, \\
f_3(g(z)) &= \frac{1 + \omega + \overline{\omega} - \overline{\omega}\,\overline{z}}{3} \\
&= \frac{2 - \overline{\omega}\,\overline{z}}{3}
\end{aligned}
$$
이므로 $i = 1, 2$에서 성립한다. $g(g(z)) = 1 - \overline{1 - \overline{z}} = z$이므로, $g \circ f_1 = f_4 \circ g$의 양쪽에 왼쪽과 오른쪽에서 $g$를 합성하면 $f_1 \circ g = g \circ f_4$이고, 같은 방법으로 $f_2 \circ g = g \circ f_3$이다. 이것이 $i = 4, 3$의 경우이다.

**2.** 1을 되풀이하면 모든 $n$에서
$$
g\bigl(f_{x_1 \cdots x_n}(0)\bigr) = f_{x'_1 \cdots x'_n}(g(0))
$$
이다. $n \to \infty$로 보내자. [[address-map|주소 사상]]의 (1)에 의해 $f_{x_1 \cdots x_n}(0)$은 $\operatorname{adr}(x)$로 수렴하고, 출발점이 $g(0) = 1$이어도 $f_{x'_1 \cdots x'_n}(1)$은 $\operatorname{adr}(x')$으로 수렴한다. [[complex-plane-as-metric-space|복소평면의 거리]]의 (5)에 의해 $|g(z) - g(w)| = |z - w|$이므로 왼쪽은 $g(\operatorname{adr}(x))$로 수렴한다. 따라서 $\operatorname{adr}(x') = g(\operatorname{adr}(x))$이다.

$t \in [0, 1]$이라 하자. 코흐 곡선의 (1)에 의해 $\pi(x) = t$인 $x$가 있다. $\sum_{k=1}^{\infty} 3 \cdot 4^{-k} = 1$이므로
$$
\begin{aligned}
\pi(x') &= \sum_{k=1}^{\infty} (4 - x_k) 4^{-k} \\
&= \sum_{k=1}^{\infty} 3 \cdot 4^{-k} \\
&\qquad - \sum_{k=1}^{\infty} (x_k - 1) 4^{-k} \\
&= 1 - t
\end{aligned}
$$
이고, 다시 (1)에 의해 $\gamma(1 - t) = \operatorname{adr}(x') = g(\operatorname{adr}(x)) = 1 - \overline{\gamma(t)}$이다. $t$가 $[0, 1]$ 전체를 지나면 $1 - t$도 그러하고 $K = \gamma([0, 1])$이므로 $g(K) = K$이다.

**3.** $\sum_{k=1}^{\infty} 4^{-k} = \frac13$이므로 $\frac13 = \pi(222\cdots)$이고 $\gamma\bigl(\frac13\bigr) = \operatorname{adr}(222\cdots)$이다. 주소 사상의 (4)에 의해 이것은 $f_2$의 고정점이다. $3z = 1 + \omega z$에서
$$
\begin{aligned}
z &= \frac{1}{3 - \omega} = \frac{2}{5 - \sqrt3\, i} \\
&= \frac{2(5 + \sqrt3\, i)}{25 + 3} = \frac{5 + \sqrt3\, i}{14}
\end{aligned}
$$
이다. 2에 의해
$$
\gamma\Bigl(\frac23\Bigr) = 1 - \frac{5 - \sqrt3\, i}{14} = \frac{9 + \sqrt3\, i}{14}
$$
이다. 두 점은 높이가 같고 실수부가 $\frac12$에 대하여 대칭이다.
:::

:::exercise[사상을 뺀 부분계의 끌개]
$\mathbf{f} = (f_1, \dots, f_N)$은 공집합이 아닌 완비 거리공간 $X$ 위의 축소사상계로서 모든 $f_i$가 단사이고, $K$는 그 끌개이다. $S = \{1, \dots, N\}$이고 $S'$은 $S$의 공집합이 아닌 부분집합으로 $S' \ne S$이다. $i \in S'$인 $f_i$들만으로 된 축소사상계의 끌개를 $K'$이라 하자.

1. $K' \subseteq K$이고, $\mathbf{f}$가 강한 분리 조건을 만족하면 $K$에서 $K'$의 내부가 공집합임을 보여라.
2. 강한 분리 조건이 없으면 $K' = K$일 수 있음을 예로 보여라.
:::

:::solution
**1.** 주소 사상의 정의([[address-map|주소 사상]]의 (1))에서 $x \in S'^{\mathbb{N}}$의 주소의 점은 $f_{x_1 \cdots x_n}(a)$의 극한이고, 이것은 작은 축소사상계로 계산해도 같은 극한이다. 따라서 [[attractor-of-an-iterated-function-system|끌개의 존재와 유일성]]의 (1)에 의해
$$
K' = \operatorname{adr}(S'^{\mathbb{N}}) \subseteq \operatorname{adr}(S^{\mathbb{N}}) = K
$$
이다.

$\mathbf{f}$가 강한 분리 조건을 만족한다고 하고, $K$에서 $K'$의 내부에 점 $p$가 있다고 가정하자. [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (2)에 의해 실수 $r > 0$이 있어 $d(p, q) < r$인 모든 $q \in K$가 $K'$에 든다. $p \in K'$이므로 $p = \operatorname{adr}(x)$인 $x \in S'^{\mathbb{N}}$이 있다.

$c < 1$이므로 $c^n \operatorname{diam} K < r$인 자연수 $n$이 있다. $u = x_1 \cdots x_n$으로 두면 끌개의 존재와 유일성의 (5)에 의해 $p \in f_u(K)$이고 $\operatorname{diam} f_u(K) \le c^n \operatorname{diam} K < r$이다. 그래서 $f_u(K) \subseteq K'$이다.

$j \in S - S'$을 하나 잡고 $y = ujjj\cdots$로 두자. $\operatorname{adr}(y) \in f_u(K) \subseteq K' = \operatorname{adr}(S'^{\mathbb{N}})$이므로 $\operatorname{adr}(y) = \operatorname{adr}(w)$인 $w \in S'^{\mathbb{N}}$이 있다. $y$에는 글자 $j$가 있고 $w$에는 없으므로 $y \ne w$이다. 이것은 $\operatorname{adr}$가 단사라는 [[strongly-separated-attractors|강한 분리와 열의 공간]]의 (1)에 어긋난다. 따라서 내부는 공집합이다.

**2.** $\mathbb{R}$에서 $f_1(t) = \frac{t}{2}$, $f_2(t) = \frac{t + 1}{2}$, $f_3(t) = \frac{t}{2} + \frac14$로 두고 $S' = \{1, 2\}$로 잡는다. 셋 다 단사이고
$$
\begin{gathered}
f_1([0, 1]) = \Bigl[0, \frac12\Bigr], \\
f_2([0, 1]) = \Bigl[\frac12, 1\Bigr], \\
f_3([0, 1]) = \Bigl[\frac14, \frac34\Bigr] \subseteq [0, 1]
\end{gathered}
$$
이다. 앞의 두 상의 합집합은 $[0, 1]$이다. 그러므로 $[0, 1]$은 두 축소사상계의 허친슨 연산자 모두에 대하여 자신으로 가고, 끌개의 유일성에 의해 $K' = K = [0, 1]$이다. $K$에서 $K'$의 내부는 $[0, 1]$ 전체이다.
:::

:::exercise[카오스 게임이 끌개를 채우려면]
$\mathbf{f} = (f_1, \dots, f_N)$은 공집합이 아닌 완비 거리공간 $X$ 위의 축소사상계로서 모든 $f_i$가 단사이고 강한 분리 조건을 만족하며, $K$는 그 끌개이다. $z_0 \in K$, $x \in \{1, \dots, N\}^{\mathbb{N}}$이고 $z_n = f_{x_n}(z_{n-1})$, $Z_m = \{z_n : n \ge m\}$이다. $\bigcap_{m=0}^{\infty} \overline{Z_m} = K$이면 $x$에 모든 낱말이 나옴을 보여라.

이것은 이 가정 아래에서 [[chaos-game|카오스 게임]]의 (1)의 (ii)의 역이다.
:::

:::solution
빈 낱말은 언제나 나온다. $u = u_1 \cdots u_l$을 길이 $l \ge 1$인 낱말이라 하고, 거꾸로 쓴 낱말을 $v = u_l u_{l-1} \cdots u_1$이라 하자.

*점 $z_n$이 드는 조각.* $f_i(K) \subseteq K$이고 $z_0 \in K$이므로 모든 $z_n$은 $K$에 든다. $n \ge l$이면
$$
\begin{aligned}
z_n &= f_{x_n}\bigl(f_{x_{n-1}}(\cdots f_{x_{n-l+1}}(z_{n-l}) \cdots)\bigr) \\
&\in f_{x_n x_{n-1} \cdots x_{n-l+1}}(K)
\end{aligned}
$$
이다. 나중에 적용한 사상이 낱말의 앞에 놓인다.

*$z_n \in f_v(K)$인 $n \ge l$이 있다.* [[strongly-separated-attractors|강한 분리와 열의 공간]]의 (1)의 (ii)에 의해 $f_v(K)$는 $K$에서 열린집합이고, 공집합이 아니다. 점 $p \in f_v(K)$를 하나 잡으면 실수 $r > 0$이 있어 $d(p, q) < r$인 모든 $q \in K$가 $f_v(K)$에 든다. $p \in K$이므로 가정에 의해 $p \in \overline{Z_l}$이다. [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (1)에 의해 $d(p, z_n) < r$인 $n \ge l$이 있고, $z_n \in K$이므로 $z_n \in f_v(K)$이다.

*마무리.* 이 $n$에서 $z_n$은 $f_v(K)$와 $f_{x_n x_{n-1} \cdots x_{n-l+1}}(K)$에 함께 든다. 두 낱말은 길이가 $l$로 같으므로, 서로 다르면 강한 분리와 열의 공간의 (1)의 (ii)에 의해 두 조각이 서로소여야 한다. 따라서 두 낱말은 같다. 곧
$$
x_n x_{n-1} \cdots x_{n-l+1} = u_l u_{l-1} \cdots u_1
$$
이고, 뒤에서부터 읽으면 $x_{n-l+1} \cdots x_n = u_1 \cdots u_l$이다. $k = n - l \ge 0$으로 두면 $x_{k+1} \cdots x_{k+l} = u$이므로 $u$가 $x$에 나온다.
:::
