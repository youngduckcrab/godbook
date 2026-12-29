---
written_by: Claude
status: reviewed
sources:
  - ref: de-wolf-quantum-computing
    loc: "11장 Exercises, Exercise 4(a), p.94 — 문제 '홀짝을 절반의 물음으로 알아내기'의 1과 같은 결과(출처는 N 이 짝수일 때 N/2번의 물음으로 홀짝을 확률 1로 계산하는 양자 알고리즘을 만들게 한다)"
  - ref: de-wolf-quantum-computing
    loc: "3장 Exercises, Exercise 4, p.27 — 문제 '숨은 부분공간에서 고르게 나오는 결과'와 같은 발상(출처는 사이먼 문제의 s 를 부분공간 V 로 바꾸고, 회로의 결과 j 가 V 의 모든 원소와 직교함을 보이게 한다. 이 문제는 결과가 V^⊥ 에서 고르게 나온다는 것까지 구한다)"
  - ref: boyer-tight-bounds-quantum-searching
    loc: "Lemma 2, p.3 — 문제 '해의 개수를 모를 때 반복의 수를 고르게 뽑기'의 1, 2와 같은 결과(출처는 평균 성공 확률 1/2 − sin(4mθ)/(4m sin(2θ))와, m ≥ 1/sin(2θ)이면 그 값이 1/4 이상임을 보인다)"
added: 2026-12-29
---

:::exercise[세 비트 이차식을 도이치–조자 회로에 넣은 결과]
$f : \mathbb{Z}_2^3 \to \mathbb{Z}_2$가 $f(x) = x_1x_2 + x_3$이다. 도이치–조자 회로로 $y$를 얻을 때, 모든 $y \in \mathbb{Z}_2^3$의 확률을 구하여라. 이 결과로 $f = f_{s, b}$인 $s$, $b$가 없다는 것도 설명하여라.
:::

:::solution
[[deutsch-jozsa-algorithm|도이치–조자 알고리즘]]의 (1)의 (i)에 의해 $y$의 확률은 $u_f(y)^2$이고
$$
u_f(y) = \frac{1}{8} \sum_{x \in \mathbb{Z}_2^3} (-1)^{x_1x_2 + x_3 + x \cdot y}
$$
이다. $x_3$에 관한 합을 떼어 내면
$$
\begin{aligned}
u_f(y) = \frac{1}{8}\,&\Bigl(\sum_{x_1, x_2} (-1)^{x_1x_2 + x_1y_1 + x_2y_2}\Bigr) \\
&\cdot \bigl(1 + (-1)^{1 + y_3}\bigr)
\end{aligned}
$$
이다. 둘째 인자는 $y_3 = 1$이면 $2$, $y_3 = 0$이면 $0$이다. 첫째 인자에서 $x_2$에 관하여 먼저 더하면
$$
\sum_{x_1} (-1)^{x_1y_1}\bigl(1 + (-1)^{x_1 + y_2}\bigr)
$$
이고, $x_1 = y_2$인 항만 남아 $2(-1)^{y_1y_2}$이다. 따라서 $y_3 = 1$이면 $u_f(y) = \tfrac{1}{2}(-1)^{y_1y_2}$이고, $y_3 = 0$이면 $0$이다. 결과 $001$, $011$, $101$, $111$이 확률 $\tfrac{1}{4}$씩 나오고 나머지는 나오지 않는다.

$f = f_{s, b}$이면 [[bernstein-vazirani-algorithm|번스타인–바지라니 알고리즘]]의 (1)에 의해 한 결과 $s$가 확률 $1$로 나와야 한다. 여기서는 어떤 결과의 확률도 $1$이 아니므로 그런 $s$, $b$는 없다.
:::

:::exercise[몇 점에서 틀린 일차식의 계수 찾기]
$n$이 자연수, $s \in \mathbb{Z}_2^n$, $b \in \mathbb{Z}_2$이고, $f : \mathbb{Z}_2^n \to \mathbb{Z}_2$가 $f_{s, b}(x) = s \cdot x + b$와 정확히 $r$개의 점에서 다르다고 하자.

1. 도이치–조자 회로로 $y = s$를 얻을 확률이 $\bigl(1 - \tfrac{r}{2^{n-1}}\bigr)^2$임을 보여라.
2. 확률 $\tfrac{1}{4}$ 이상으로 $s$를 얻으려면 다른 점의 비율 $\tfrac{r}{2^n}$이 어떤 범위에 있어야 하는가?
3. $r = 2^n$이면 확률이 $1$이 되는 까닭을 설명하여라.
:::

:::solution
**1.** $E$를 $f$와 $f_{s, b}$가 다른 점의 집합이라 하자. $x \notin E$이면 $f(x) + x \cdot s = s \cdot x + b + x \cdot s = b$이고, $x \in E$이면 $f(x) + x \cdot s = b + 1$이다. [[deutsch-jozsa-algorithm|도이치–조자 알고리즘]]의 (1)의 (i)에 의해
$$
\begin{aligned}
u_f(s) &= \tfrac{1}{2^n}(-1)^b\bigl((2^n - r) - r\bigr) \\
&= (-1)^b\Bigl(1 - \frac{r}{2^{n-1}}\Bigr)
\end{aligned}
$$
이고, 확률은 그 제곱이다.

**2.** $\delta = r/2^n$으로 두면 확률은 $(1 - 2\delta)^2$이다. 이것이 $\tfrac{1}{4}$ 이상인 것은 정확히 $|1 - 2\delta| \ge \tfrac{1}{2}$일 때, 곧 $\delta \le \tfrac{1}{4}$이거나 $\delta \ge \tfrac{3}{4}$일 때이다.

**3.** $r = 2^n$이면 모든 점에서 다르므로 $f = f_{s, b} + 1 = f_{s, b+1}$이다. 상수항만 다른 일차식이고, [[bernstein-vazirani-algorithm|번스타인–바지라니 알고리즘]]의 (1)에 의해 이때도 $s$가 확률 $1$로 나온다. 1의 식에서도 $(1 - 2)^2 = 1$이다.
:::

:::exercise[홀짝을 절반의 물음으로 알아내기]
$k$가 자연수, $N = 2k$, $X = \{1, \dots, N\}$이고 $f : X \to \mathbb{Z}_2$는 아무 함수이다. $f$의 **홀짝**을 $\sum_{x \in X} f(x) \in \mathbb{Z}_2$라 하자.

1. $k$번 묻고 $f$의 홀짝을 확률 $1$로 내는 양자 알고리즘을 만들어라.
2. $T \le N - 1$번 묻는 확률적 고전 알고리즘이 모든 $f$에서 확률 $p$ 이상으로 홀짝을 맞히면 $p \le \tfrac{1}{2}$임을 보여라.
:::

:::solution
**1.** $1 \le j \le k$에 대하여
$$
\begin{aligned}
u_j &= \tfrac{1}{\sqrt{2}}(e_{2j-1} + e_{2j}), \\
w_j &= \tfrac{1}{\sqrt{2}}(e_{2j-1} - e_{2j})
\end{aligned}
$$
로 둔다. 위상 물음 $S_f$에 대하여 $c_j = f(2j - 1)$, $d_j = f(2j - 1) + f(2j)$라 하면 다음이 성립한다. $d_j = 0$이면 $S_fu_j = (-1)^{c_j}u_j$이고 $S_fw_j = (-1)^{c_j}w_j$이다. $d_j = 1$이면 $S_fu_j = (-1)^{c_j}w_j$이고 $S_fw_j = (-1)^{c_j}u_j$이다. 곧 $S_f$는 부호를 빼면 $d_j = 1$일 때만 $u_j$와 $w_j$를 맞바꾼다.

$P$를 $i \le N - 2$이면 $e_i$를 $e_{i+2}$로, $e_{N-1}$을 $e_1$로, $e_N$을 $e_2$로 보내는 유니터리 사상이라 하자. $j < k$이면 $Pu_j = u_{j+1}$, $Pw_j = w_{j+1}$이다. $h_1 = \mathsf{H}e_1$이라 하고, $u_1 \otimes h_1$에서 시작하여 한 번 물을 때마다 $O_f$를 쓰고, 마지막이 아닌 물음 뒤에는 $P \otimes \mathsf{I}$를 쓴다. [[quantum-query-algorithm|물음 알고리즘]]의 (2)의 (i)에 의해 $O_f(u \otimes h_1) = S_fu \otimes h_1$이므로 둘째 인자는 $h_1$ 그대로이다. $j$번째 물음 뒤의 첫째 인자는, $j$에 관한 귀납법으로 $d_1 + \dots + d_j = 0$이면 $u_j$이거나 $-u_j$이고, $1$이면 $w_j$이거나 $-w_j$이다. $k$번 물은 뒤
$$
d_1 + \dots + d_k = \sum_{x \in X} f(x)
$$
이므로, 사영 측정 $\bigl(\mathsf{I} - w_kw_k^* \otimes \mathsf{I},\ w_kw_k^* \otimes \mathsf{I}\bigr)$로 재어 앞의 것이면 $0$, 뒤의 것이면 $1$을 답한다. $u_k$와 $w_k$는 직교하는 단위벡터이므로 답은 확률 $1$로 홀짝이다.

**2.** $\mathcal{F}$를 $X$에서 $\mathbb{Z}_2$로의 함수 전체의 집합, $\nu$를 그 위의 균등 분포라 하자. 물음 알고리즘의 (5)에 의해, 홀짝을 맞히는 $f$의 비율이 $p$ 이상인 $T$번 묻는 결정적 고전 알고리즘 $D$가 있다. $N - 1 \ge T$이고 $N - 1 \le |X|$이므로 같은 항목의 (3)의 (iii)에 의해, $D$는 답의 열이 무엇이든 서로 다른 $N - 1$개의 점을 묻는다고 해도 된다.

$f \in \mathcal{F}$이면 $D$가 묻지 않는 점이 정확히 하나 있다. $f$를 이 점에서만 바꾼 함수를 $f'$이라 하자. (3)의 (i)에 의해 $f'$에 대한 답의 열은 $f$의 것과 같으므로, 묻는 점과 묻지 않는 점도 같고 $D(f') = D(f)$이며 $(f')' = f$이다. $f$와 $f'$의 홀짝은 다르므로 $D$는 둘 가운데 정확히 하나에서 맞힌다. $\mathcal{F}$가 이런 쌍 $\{f, f'\}$들로 나뉘므로 맞히는 비율은 정확히 $\tfrac{1}{2}$이고, $p \le \tfrac{1}{2}$이다.
:::

:::exercise[숨은 부분공간에서 고르게 나오는 결과]
$V$가 $\mathbb{Z}_2^n$의 부분공간이고, 함수 $f : \mathbb{Z}_2^n \to \mathbb{Z}_2^m$이 "$f(x) = f(y)$인 것은 정확히 $x + y \in V$일 때"를 만족한다고 하자. 사이먼 회로를 이 $f$로 한 번 돌린다.

1. 결과가 $y$일 확률이 $y \in V^\perp$이면 $\tfrac{|V|}{2^n}$이고 $y \notin V^\perp$이면 $0$임을 보여라.
2. $n = 4$, $V = \operatorname{span}(1100, 0111)$일 때 나올 수 있는 결과를 모두 구하여라.
3. 회로를 $k$번 되풀이하여 얻은 $y_1, \dots, y_k$가 $V^\perp$를 생성하지 못할 확률의 상한을 구하고, 생성하면 $V$를 어떻게 알아내는지 설명하여라.
:::

:::solution
**1.** $K = f(\mathbb{Z}_2^n)$이라 하고 $c \in K$마다 $f(z_c) = c$인 $z_c$를 하나씩 고르자($K$는 유한집합이다). 약속에 의해 $f(x) = c$인 $x$ 전체는 $\{z_c + v : v \in V\}$이고 원소가 $|V|$개이므로 $|K| = 2^n/|V|$이다. $O_f$를 쓴 뒤의 상태벡터는
$$
\begin{aligned}
&\tfrac{1}{\sqrt{2^n}} \sum_{x \in \mathbb{Z}_2^n} e_x \otimes e_{f(x)} \\
&\quad = \tfrac{1}{\sqrt{|K|}} \sum_{c \in K} g_c \otimes e_c
\end{aligned}
$$
이다. 여기서 $g_c = |V|^{-1/2}\sum_{v \in V} e_{v + z_c}$이다. [[hadamard-transform-on-qubits|n 큐비트의 아다마르 변환]]의 (4)의 (i)에 의해
$$
\mathsf{H}^{\otimes n}g_c = \tfrac{1}{\sqrt{|V^\perp|}} \sum_{y \in V^\perp} (-1)^{z_c \cdot y}e_y
$$
이다. $(e_c)_{c \in K}$는 정규직교 족이므로 [[partial-measurement-of-a-joint-register|일부 레지스터의 측정]]의 (4)의 (ii)에 의해 결과 $y$의 확률은 $\mathsf{H}^{\otimes n}g_c$를 잴 때의 확률의 $c$에 관한 평균이다. 그 확률은 $c$와 상관없이 $y \in V^\perp$이면 $1/|V^\perp|$, 아니면 $0$이다. [[dual-code|쌍대 부호]]의 (3)에 의해 $|V|\,|V^\perp| = 2^n$이므로 $1/|V^\perp| = |V|/2^n$이다.

**2.** 쌍대 부호의 (2)의 (i)에 의해 $y \in V^\perp$인 것은 정확히 $y_1 + y_2 = 0$이고 $y_2 + y_3 + y_4 = 0$일 때이다. $y_1 = y_2 = y_3 + y_4$이므로 $y_3$, $y_4$가 정하는 넷 $0000$, $1101$, $1110$, $0011$이고, 확률은 각각 $\tfrac{1}{4}$이다.

**3.** $d = \dim V^\perp$로 두면 1에 의해 $(y_1, \dots, y_k)$는 $(V^\perp)^k$에서 고르게 나온다. [[simon-algorithm|사이먼 알고리즘]]의 (3)에 의해 생성하지 못할 확률은 $(2^d - 1)/2^k$ 이하이다. 생성하면, 모든 $i$에서 $z \cdot y_i = 0$인 $z$ 전체는 쌍대 부호의 (2)의 (i)과 (4)에 의해 $(V^\perp)^\perp = V$이다($d = 0$이면 $y_i$가 모두 $0$이고, 이 집합은 $\mathbb{Z}_2^n = V$이다).
:::

:::exercise[한 번 물어 해가 있는지 확실하게 가르기]
$X$는 원소가 $N$개인 레지스터이고, $\mathbf{0}$은 값이 늘 $0$인 함수, $\delta_y$는 $y$에서만 $1$인 함수이다. 한 번 묻는 양자 알고리즘이 $f = \mathbf{0}$이면 확률 $1$로 $0$을, $f = \delta_y$이면 $y \in X$가 무엇이든 확률 $1$로 $1$을 낸다고 하자.

1. [[quantum-search-lower-bound|탐색의 물음 하한]]의 (3)은 $N$에 대하여 무엇을 말하는가?
2. $N \le 2$임을 보여라.
3. $N = 1$과 $N = 2$에서 그런 알고리즘을 만들어라.
:::

:::solution
**1.** $T = 1$, $\varepsilon = 0$을 넣으면 $1 \ge \tfrac{1}{2}\sqrt{N}$, 곧 $N \le 4$이다.

**2.** 물음 바로 앞의 상태벡터를 $\psi = U_0v_0$이라 하자. 이것은 $f$에 달려 있지 않다. $O = (O_{\delta_y})_{(1, 2)}$로 쓴다. $(O_{\mathbf{0}})_{(1, 2)} = \mathsf{I}$이므로 끝 상태벡터는 $v_{\mathbf{0}} = U_1\psi$, $v_{\delta_y} = U_1O\psi$이다. 결과 $0$과 $1$의 사영을 $P_0$, $P_1$이라 하자. 가정에서 $\lVert P_0v_{\mathbf{0}} \rVert = 1$이고 $\lVert P_1v_{\delta_y} \rVert = 1$이므로 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]]의 (5)의 (iv)에 의해 $P_0v_{\mathbf{0}} = v_{\mathbf{0}}$, $P_1v_{\delta_y} = v_{\delta_y}$이다. $P_0P_1 = o$이므로 두 벡터는 직교하고, $U_1$이 유니터리 사상이므로 $\psi$와 $O\psi$도 직교한다. [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 (5)에 의해 $\lVert O\psi - \psi \rVert^2 = 2$이다.

$\delta_y$와 $\mathbf{0}$이 다른 점은 $y$뿐이다. [[quantum-query-algorithm|물음 알고리즘]]의 (1)의 (iii)을 쓰고, $\Pi_y = e_ye_y^* \otimes \mathsf{I}$로 두면
$$
2 = \lVert O\psi - \psi \rVert^2 \le 4\lVert \Pi_y\psi \rVert^2
$$
이므로 $\lVert \Pi_y\psi \rVert^2 \ge \tfrac{1}{2}$이다. $\psi$에서 $X$를 재는 확률의 합은 $\sum_{y \in X} \lVert \Pi_y\psi \rVert^2 = 1$이므로 $\tfrac{N}{2} \le 1$이다.

**3.** $N = 1$이고 $X = \{y\}$이면 $\psi = e_y \otimes e_0$으로 둔다. 물음 뒤에 $\mathbf{0}$에서는 $e_y \otimes e_0$, $\delta_y$에서는 $e_y \otimes e_1$이므로 답 큐비트를 재면 된다.

$N = 2$이고 $X = \{1, 2\}$이면 $\psi = \tfrac{1}{\sqrt{2}}(e_1 + e_2) \otimes h_1$, $h_1 = \mathsf{H}e_1$로 둔다. 물음 알고리즘의 (2)의 (i)에 의해 $\mathbf{0}$에서는 그대로이고, $\delta_1$과 $\delta_2$에서는 첫째 인자가 $\tfrac{1}{\sqrt{2}}(-e_1 + e_2)$와 $\tfrac{1}{\sqrt{2}}(e_1 - e_2)$가 된다. 둘 다 $u = \tfrac{1}{\sqrt{2}}(e_1 + e_2)$와 직교한다. 첫째 레지스터를 $(uu^*, \mathsf{I} - uu^*)$로 재어 앞의 것이면 $0$, 뒤의 것이면 $1$을 답하면 된다.
:::

:::exercise[해가 여럿일 때의 하한]
$K$, $M$이 자연수이고 $X$는 원소가 $N = KM$개인 레지스터이다. $T$번 묻는 양자 알고리즘 $\mathcal{Q}$가, 해가 정확히 $M$개인 모든 $f : X \to \mathbb{Z}_2$에서 확률 $p$ 이상으로 $f$의 해를 낸다고 하자.
$$
T \ge \frac{Kp - 1}{2\sqrt{K}}
$$
임을 보여라. $p = \tfrac{1}{2}$일 때 이것을 그로버 알고리즘의 물음의 수와 견주어라.
:::

:::solution
$X' = \{1, \dots, K\}$라 하자. $X$와 $X' \times \{1, \dots, M\}$은 원소의 개수가 같으므로 그 사이의 전단사로 $X$를 $X' \times \{1, \dots, M\}$으로 보아도 된다. $g : X \to X'$을 첫째 성분을 주는 함수라 하자. $y \in X'$이면 $\delta_y \circ g$는 해가 정확히 $M$개이고, 그 해는 $g(x) = y$인 $x$들이다.

$\mathcal{Q}$를 $X'$ 위의 함수에 묻는 알고리즘으로 바꾼다. $\mathcal{Q}$의 작업 레지스터가 $W$이면 $\{1, \dots, M\} \times W$를 새 작업 레지스터로 삼고, 레지스터의 자리를 바꾸어 상태벡터, 유니터리 작용소, 측정을 그대로 옮긴다. $F : X' \to \mathbb{Z}_2$일 때
$$
\begin{aligned}
&O_{F \circ g}(e_{(y, l)} \otimes e_b) \\
&\quad = e_{(y, l)} \otimes e_{b + F(y)}
\end{aligned}
$$
이므로, $F \circ g$에 한 번 묻는 것은 자리를 바꾸면 $F$에 한 번 묻는 것이고 $l$은 건드리지 않는다. 따라서 $X'$ 위의 $F$에 $T$번 묻고, $F$에 대한 결과의 확률이 $\mathcal{Q}$의 $F \circ g$에 대한 것과 같은 양자 알고리즘이 있다. [[simon-algorithm|사이먼 알고리즘]]의 (2)의 (ii)로 결과가 $X$의 원소 $x$이면 $g(x)$로 바꾸고 다른 결과는 $1$로 바꾼 알고리즘을 $\mathcal{Q}'$이라 하자. $F = \delta_y$일 때 $\mathcal{Q}$가 확률 $p$ 이상으로 $g(x) = y$인 $x$를 내므로 $\mathcal{Q}'$은 확률 $p$ 이상으로 $y$를 낸다. $X'$의 원소는 $K$개이므로 [[quantum-search-lower-bound|탐색의 물음 하한]]의 (2)에 의해 $Kp \le 1 + 2T\sqrt{K}$이고, 이것이 구하는 식이다.

$p = \tfrac{1}{2}$이면 $T \ge \tfrac{1}{4}\sqrt{K} - \tfrac{1}{2\sqrt{K}}$이다. [[grover-search-success-probability|그로버 알고리즘]]의 (3)에 의해 $\tfrac{\pi}{4}\sqrt{N/M} = \tfrac{\pi}{4}\sqrt{K}$번 이하로 물어 확률 $\tfrac{1}{2}$ 이상으로 해를 찾을 수 있다. $K$가 크면 하한과 상한은 모두 $\sqrt{K} = \sqrt{N/M}$의 상수배쯤이다. 곧 해가 하나일 때의 $\sqrt{N}$이 $\sqrt{M}$으로 나누어진다.
:::

:::exercise[해의 개수를 모를 때 반복의 수를 고르게 뽑기]
$|X| = N$이고 $f$의 해가 $M$개이며 $1 \le M < N$이라 하자. $\theta$는 그로버 알고리즘의 각이다. 자연수 $K$를 정하고, $k \in \{0, 1, \dots, K - 1\}$을 균등 분포로 뽑아 반복이 $k$번인 그로버 알고리즘을 한다.

1. 성공 확률이 $\dfrac{1}{2} - \dfrac{\sin(4K\theta)}{4K\sin(2\theta)}$임을 보여라.
2. $K \ge \dfrac{1}{\sin(2\theta)}$이면 성공 확률이 $\tfrac{1}{4}$ 이상임을 보여라.
3. $M \le \tfrac{3}{4}N$이면, $M$을 몰라도 $K \ge \sqrt{N}$인 $K$ 하나로 성공 확률이 $\tfrac{1}{4}$ 이상이 됨을 보여라.
:::

:::solution
$1 \le M < N$이므로 $0 < \theta < \pi/2$이고 $\sin(2\theta) = 2\sin\theta\cos\theta > 0$이다.

**1.** [[grover-search-success-probability|그로버 알고리즘]]의 (2)에 의해 반복이 $k$번일 때의 성공 확률은 $(\sin((2k + 1)\theta))^2$이고, [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 이것은 $\tfrac{1}{2} - \tfrac{1}{2}\cos((4k + 2)\theta)$이다. 구하는 확률은 그 평균
$$
\frac{1}{2} - \frac{1}{2K}\sum_{k=0}^{K-1} \cos((4k + 2)\theta)
$$
이다. 덧셈정리의 (1)과 (2)에서 $\sin(\alpha + \beta) - \sin(\alpha - \beta) = 2\cos\alpha\sin\beta$이므로, $\alpha = (4k + 2)\theta$, $\beta = 2\theta$로 두면
$$
\begin{aligned}
&2\sin(2\theta)\cos((4k + 2)\theta) \\
&\quad = \sin(4(k + 1)\theta) - \sin(4k\theta)
\end{aligned}
$$
이다. $k = 0, \dots, K - 1$에서 더하면 [[telescoping-sum|망원 합]]의 (1)에 의해 오른쪽은 $\sin(4K\theta)$이다. $2\sin(2\theta)$로 나누어 넣으면 구하는 식이 된다.

**2.** $\sin(4K\theta) \le 1$이고 $K\sin(2\theta) \ge 1$이므로 빼는 항은 $\tfrac{1}{4}$ 이하이다.

**3.** $\sin\theta = \sqrt{M/N}$, $\cos\theta = \sqrt{1 - M/N} \ge \tfrac{1}{2}$이므로
$$
\begin{aligned}
\frac{1}{\sin(2\theta)} &\le \frac{1}{\sin\theta} = \sqrt{\frac{N}{M}} \\
&\le \sqrt{N} \le K
\end{aligned}
$$
이고 2를 쓸 수 있다. $K$는 $N$만으로 정했으므로 $M$을 알 필요가 없다. $M$이 $\tfrac{3}{4}N$보다 크면 이 어림은 쓰지 못하지만, 그때는 $X$의 점을 하나 고르게 뽑기만 해도 확률 $\tfrac{3}{4}$보다 크게 해가 나온다.
:::
