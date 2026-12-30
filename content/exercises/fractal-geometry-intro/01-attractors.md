---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[사이에 낀 집합까지의 거리]
$(X, d)$는 거리공간이고 $A$, $B$, $C$는 $X$의 공집합이 아닌 콤팩트 부분집합이다.

1. $A \subseteq B \subseteq C$이면 $\operatorname{hdist}(A, B) \le \operatorname{hdist}(A, C)$이고 $\operatorname{hdist}(B, C) \le \operatorname{hdist}(A, C)$임을 보여라.
2. $\mathbb{R}$에서 $A = \{0, 1, 3\}$, $B = [0, 1] \cup \{3\}$, $C = [0, 3]$일 때 세 거리 $\operatorname{hdist}(A, B)$, $\operatorname{hdist}(B, C)$, $\operatorname{hdist}(A, C)$를 구하라.
:::

:::solution
**1.** $r = \operatorname{hdist}(A, C)$로 두자. [[hausdorff-distance|하우스도르프 거리]]의 (1)에 의해 모든 $c \in C$에 대하여 $d(a, c) \le r$인 $a \in A$가 있다.

*$A$와 $B$.* $a \in A$이면 $a \in B$이고 $d(a, a) = 0 \le r$이다. $b \in B$이면 $b \in C$이므로 $d(a, b) \le r$인 $a \in A$가 있다. 따라서 (1)의 두 조건 (i), (ii)가 $A$, $B$, $r$에 대하여 성립하고 $\operatorname{hdist}(A, B) \le r$이다.

*$B$와 $C$.* $b \in B$이면 $b \in C$이고 $d(b, b) = 0 \le r$이다. $c \in C$이면 $d(a, c) \le r$인 $a \in A$가 있고 $a \in B$이다. 따라서 같은 이유로 $\operatorname{hdist}(B, C) \le r$이다.

**2.** $A \subseteq B \subseteq C$이다. 작은 집합의 점에서 큰 집합까지의 거리는 $0$이므로, 정의의 두 최댓값 가운데 큰 집합의 점에서 작은 집합까지의 거리의 최댓값만 보면 된다.

- $b \in [0, 1]$이면 $\operatorname{dist}(b, A) = \min\{b, 1 - b\} \le \frac12$이고 $b = \frac12$에서 등호이다. $b = 3$이면 $0$이다. 따라서 $\operatorname{hdist}(A, B) = \frac12$이다.
- $c \in [0, 1]$이면 $\operatorname{dist}(c, B) = 0$이고, $c \in [1, 3]$이면 $\operatorname{dist}(c, B) = \min\{c - 1, 3 - c\} \le 1$이며 $c = 2$에서 등호이다. 따라서 $\operatorname{hdist}(B, C) = 1$이다.
- $c \in [0, 1]$이면 $\operatorname{dist}(c, A) \le \frac12$이고, $c \in [1, 3]$이면 $\operatorname{dist}(c, A) = \min\{c - 1, 3 - c\} \le 1$이며 $c = 2$에서 등호이다. 따라서 $\operatorname{hdist}(A, C) = 1$이다.

1의 두 부등식 가운데 여기서는 앞의 것이 $\frac12 < 1$이고 뒤의 것이 등호이다.
:::

:::exercise[교집합을 취할 때의 하우스도르프 거리]
[[hausdorff-distance|하우스도르프 거리]]의 (3)에 의해 짝마다 가까운 집합들은 합집합도 가깝다. 교집합에서는 그렇지 않음을 보여라. 곧 $0 < \varepsilon < 1$인 모든 실수 $\varepsilon$에 대하여, $\mathbb{R}$의 공집합이 아닌 콤팩트 부분집합 $A_1$, $A_2$, $B_1$, $B_2$로서
$$
\begin{gathered}
\operatorname{hdist}(A_1, B_1) \le \varepsilon, \\
\operatorname{hdist}(A_2, B_2) \le \varepsilon, \\
A_1 \cap A_2 \ne \emptyset, \quad B_1 \cap B_2 \ne \emptyset, \\
\operatorname{hdist}(A_1 \cap A_2, B_1 \cap B_2) = 1
\end{gathered}
$$
인 것을 찾아라.
:::

:::solution
$A_1 = A_2 = B_1 = \{0, 1\}$, $B_2 = \{\varepsilon, 1\}$로 둔다. 유한집합이므로 모두 콤팩트이고 공집합이 아니다.

$A_1 = B_1$이므로 $\operatorname{hdist}(A_1, B_1) = 0$이다. $A_2$와 $B_2$에는 하우스도르프 거리의 (1)을 $r = \varepsilon$으로 쓴다. $0 \in A_2$에는 $\varepsilon \in B_2$를, $1 \in A_2$에는 $1 \in B_2$를 짝지으면 거리가 차례로 $\varepsilon$, $0$이다. $\varepsilon \in B_2$에는 $0 \in A_2$를, $1 \in B_2$에는 $1 \in A_2$를 짝지으면 거리가 역시 $\varepsilon$, $0$이다. 따라서 $\operatorname{hdist}(A_2, B_2) \le \varepsilon$이다.

$A_1 \cap A_2 = \{0, 1\}$이고, $\varepsilon$은 $0$도 $1$도 아니므로 $B_1 \cap B_2 = \{1\}$이다. $\{0, 1\}$의 점에서 $\{1\}$까지의 거리는 $1$과 $0$이고, $1$에서 $\{0, 1\}$까지의 거리는 $0$이다. 따라서 두 교집합 사이의 하우스도르프 거리는 $\max\{1, 0\} = 1$이다. $\varepsilon$을 아무리 작게 잡아도 이 값은 줄지 않는다.
:::

:::exercise[두 사상의 주소 계산]
$\mathbb{R}$ 위의 축소사상계 $f_1(t) = \dfrac{t}{4}$, $f_2(t) = \dfrac{t + 1}{2}$의 끌개를 $K$라 하자. 축소 상수는 $\frac14$, $\frac12$로 잡는다.

1. $f_{12}$와 $f_{21}$의 식을 구하고, 주소가 $121212\cdots$인 점과 $212121\cdots$인 점을 구하라.
2. $f_{1212}(0)$을 구하고, 이 값과 주소가 $121212\cdots$인 점 사이의 거리를 [[address-map|주소 사상]]의 (1)이 주는 한계와 견주어라.
3. $\frac13 \notin K$임을 보여라.
:::

:::solution
**1.** [[iterated-function-system|축소사상계와 허친슨 연산자]]의 정의에서 $f_{12} = f_1 \circ f_2$, $f_{21} = f_2 \circ f_1$이므로
$$
\begin{aligned}
f_{12}(t) &= \frac14 \cdot \frac{t + 1}{2} = \frac{t + 1}{8}, \\
f_{21}(t) &= \frac12\Bigl(\frac{t}{4} + 1\Bigr) = \frac{t + 4}{8}
\end{aligned}
$$
이다. 주소 사상의 (4)에 의해 $\operatorname{adr}(121212\cdots)$는 $f_{12}$의 고정점이다. $t = \frac{t + 1}{8}$을 풀면 $t = \frac17$이다. 같은 이유로 $\operatorname{adr}(212121\cdots)$는 $t = \frac{t + 4}{8}$의 해 $\frac47$이다.

주소 사상의 (2)로 검산할 수 있다. $121212\cdots$는 $212121\cdots$ 앞에 $1$을 붙인 열이므로 $\frac17 = f_1\bigl(\frac47\bigr)$이어야 하고, 실제로 $\frac14 \cdot \frac47 = \frac17$이다.

**2.** $f_{1212} = f_{12} \circ f_{12}$이고 $f_{12}(0) = \frac18$이므로
$$
f_{1212}(0) = \frac18\Bigl(\frac18 + 1\Bigr) = \frac{9}{64}
$$
이다. 거리는 $\frac17 - \frac{9}{64} = \frac{64 - 63}{448} = \frac{1}{448}$이다.

$a = 0$이면 $D_a = \max\{|0 - 0|, |0 - \frac12|\} = \frac12$이고 $c = \max\{\frac14, \frac12\} = \frac12$이다. 주소 사상의 (1)이 $n = 4$에서 주는 한계는
$$
\frac{c^4 D_a}{1 - c} = \frac{1}{16} \cdot \frac{1/2}{1/2} = \frac{1}{16}
$$
이다. $\frac{1}{448} \le \frac{1}{16}$이고 실제 거리가 훨씬 작다. 한계에는 두 축소 상수 가운데 큰 $\frac12$만 네 번 곱해지지만, 여기서는 $\frac14$이 두 번 쓰이기 때문이다.

**3.** $A = [0, 1]$로 두면 $f_1(A) = [0, \frac14]$, $f_2(A) = [\frac12, 1]$이므로 $\operatorname{Hut}_{\mathbf{f}}(A) = [0, \frac14] \cup [\frac12, 1] \subseteq A$이다. [[attractor-of-an-iterated-function-system|끌개의 존재와 유일성]]의 (4)에 의해 $K \subseteq \operatorname{Hut}_{\mathbf{f}}(A)$이다. $\frac14 < \frac13 < \frac12$이므로 $\frac13 \notin K$이다.
:::

:::exercise[대칭을 물려받는 끌개]
$\mathbf{f} = (f_1, \dots, f_N)$은 공집합이 아닌 완비 거리공간 $(X, d)$ 위의 축소사상계이고 $K$는 그 끌개이다. $g : X \to X$가 연속이고, 함수 $\sigma : \{1, \dots, N\} \to \{1, \dots, N\}$이 있어 모든 $i$에서
$$
g \circ f_i = f_{\sigma(i)} \circ g
$$
라 하자.

1. $\sigma$가 전사이면 $g(K) = K$임을 보여라.
2. $\mathbb{R}$ 위의 축소사상계 $f_1(t) = \dfrac{t}{4}$, $f_2(t) = \dfrac{t + 3}{4}$의 끌개가 $\frac12$에 대하여 대칭임을 보여라. 곧 $t \in K$인 것은 정확히 $1 - t \in K$일 때임을 보여라.
3. $\sigma$가 전사가 아니면 $g(K) = K$가 성립하지 않을 수 있음을 2의 축소사상계로 보여라.
:::

:::solution
**1.** $K$는 공집합이 아닌 콤팩트 집합이고 $g$는 연속이므로 $g(K)$도 공집합이 아닌 콤팩트 집합이다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)). $\sigma$가 전사이므로 $f_1(g(K)), \dots, f_N(g(K))$의 합집합은 $f_{\sigma(1)}(g(K)), \dots, f_{\sigma(N)}(g(K))$의 합집합과 같다. 따라서
$$
\begin{aligned}
\operatorname{Hut}_{\mathbf{f}}(g(K)) &= \bigcup_{i=1}^{N} f_{\sigma(i)}(g(K)) \\
&= \bigcup_{i=1}^{N} g(f_i(K)) \\
&= g\Bigl(\bigcup_{i=1}^{N} f_i(K)\Bigr) = g(K)
\end{aligned}
$$
이다. 마지막 등호는 $\operatorname{Hut}_{\mathbf{f}}(K) = K$이다. [[attractor-of-an-iterated-function-system|끌개의 존재와 유일성]]의 (1)의 유일성에 의해 $g(K) = K$이다.

**2.** $g(t) = 1 - t$로 두면 $g$는 연속이고
$$
\begin{aligned}
g(f_1(t)) &= 1 - \frac{t}{4} = \frac{(1 - t) + 3}{4} \\
&= f_2(g(t)), \\
g(f_2(t)) &= 1 - \frac{t + 3}{4} = \frac{1 - t}{4} \\
&= f_1(g(t))
\end{aligned}
$$
이다. $\sigma(1) = 2$, $\sigma(2) = 1$은 전사이므로 1에 의해 $g(K) = K$이다. 그러므로 $t \in K$이면 $1 - t = g(t) \in K$이고, $1 - t \in K$이면 $t = g(1 - t) \in K$이다.

**3.** 모든 $t$에서 $g(t) = 0$인 상수함수를 잡는다. $g$는 연속이고, $i = 1, 2$에서 $g(f_i(t)) = 0$이며 $f_1(g(t)) = f_1(0) = 0$이므로 $g \circ f_i = f_1 \circ g$이다. 곧 $\sigma(1) = \sigma(2) = 1$로 조건이 성립하고 $\sigma$는 전사가 아니다. $f_2$의 고정점은 $t = \frac{t + 3}{4}$의 해 $1$이고, 끌개의 존재와 유일성의 (6)에 의해 $1 \in K$이다. 그런데 $g(K) = \{0\}$이므로 $g(K) \ne K$이다.
:::

:::exercise[콤팩트 집합 안의 증가열]
$(X, d)$는 거리공간이고 $(K_n)$은 $X$의 공집합이 아닌 콤팩트 부분집합의 수열로서 모든 $n$에서 $K_n \subseteq K_{n+1}$이다.

1. $X$의 콤팩트 부분집합 $F$가 있어 모든 $n$에서 $K_n \subseteq F$라 하자. $L = \overline{\bigcup_{n=1}^{\infty} K_n}$은 공집합이 아닌 콤팩트 집합이고 $(K_n)$은 $\operatorname{hdist}$로 $L$에 수렴함을 보여라.
2. 그런 $F$가 없으면 $(K_n)$이 $\operatorname{hdist}$로 코시 수열조차 아닐 수 있음을 $\mathbb{R}$의 예로 보여라.
:::

:::solution
**1.** $V = \bigcup_{n=1}^{\infty} K_n$으로 두자. $F$는 [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 (1)에 의해 닫힌집합이고 $V \subseteq F$이므로 $L = \overline{V} \subseteq F$이다. $L$은 콤팩트 집합 $F$에 포함되는 닫힌집합이므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 콤팩트이고, $K_1 \subseteq L$이므로 공집합이 아니다.

$\varepsilon > 0$이라 하자. 자연수 $n$마다
$$
U_n = \{x \in X : \operatorname{dist}(x, K_n) < \varepsilon\}
$$
으로 둔다. $\operatorname{dist}(x, K_n)$은 $x$에 대하여 연속이므로([[distance-to-a-set|점과 집합 사이의 거리]]의 (3)) $U_n$은 열린집합이다. $K_n \subseteq K_{n+1}$이면 $\operatorname{dist}(x, K_{n+1}) \le \operatorname{dist}(x, K_n)$이므로 $U_n \subseteq U_{n+1}$이다.

$x \in L$이면 [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (1)에 의해 $d(x, y) < \varepsilon$인 $y \in V$가 있고, $y \in K_n$인 $n$에서 $x \in U_n$이다. 곧 $U_1, U_2, \dots$은 $L$을 덮는다. $L$은 콤팩트이므로 이 가운데 유한 개가 $L$을 덮고, $U_n$은 $n$이 커질 때 증가하므로 그 가운데 번호가 가장 큰 $U_M$ 하나가 $L$을 포함한다.

$n \ge M$이라 하자. $K_n$의 점은 $L$의 점이므로 자신과 짝지으면 거리가 $0$이다. $x \in L$이면 $x \in U_M \subseteq U_n$이므로 $\operatorname{dist}(x, K_n) < \varepsilon$이고, [[hausdorff-distance|하우스도르프 거리]]의 (1)의 첫 문장에 의해 $d(x, y) < \varepsilon$인 $y \in K_n$이 있다. 따라서 하우스도르프 거리의 (1)에 의해 모든 $n \ge M$에서 $\operatorname{hdist}(K_n, L) \le \varepsilon$이다. $\varepsilon$은 임의의 양수이므로 $(K_n)$은 $L$로 수렴한다.

**2.** $K_n = [0, n]$으로 두면 $K_n$은 공집합이 아닌 콤팩트 집합이고 증가한다. $K_n \subseteq K_{n+1}$이고, $x \in [n, n + 1]$에서 $\operatorname{dist}(x, K_n) = x - n$의 최댓값은 $x = n + 1$에서의 $1$이다. 따라서 모든 $n$에서 $\operatorname{hdist}(K_n, K_{n+1}) = 1$이고 $(K_n)$은 코시 수열이 아니다. 모든 $K_n$을 포함하는 집합은 유계가 아니므로 1의 $F$는 없다.
:::

:::exercise[사상을 조금 바꾼 끌개]
$\mathbf{f} = (f_1, \dots, f_N)$과 $\mathbf{g} = (g_1, \dots, g_N)$은 공집합이 아닌 완비 거리공간 $(X, d)$ 위의 축소사상계이고, 끌개는 차례로 $K$와 $L$이다. $c$는 $\mathbf{f}$의 축소 상수 가운데 가장 큰 수이다. $0$ 이상인 실수 $\varepsilon$이 있어 모든 $i$와 모든 $x \in L$에서 $d(f_i(x), g_i(x)) \le \varepsilon$이라 하자.

1. $\operatorname{hdist}(K, L) \le \dfrac{\varepsilon}{1 - c}$임을 보여라.
2. $s > 0$이고 $\mathbb{R}$에서 $f_1(t) = g_1(t) = \dfrac{t}{3}$, $f_2(t) = \dfrac{t + 2}{3}$, $g_2(t) = \dfrac{t + 2 + s}{3}$라 하자. 이때 1의 부등식에서 가장 작은 $\varepsilon$을 쓰면 등호가 성립함을 보여라.
:::

:::solution
**1.** $i$를 하나 잡자. $f_i(L)$의 점 $f_i(x)$($x \in L$)에는 $g_i(L)$의 점 $g_i(x)$를 짝짓고, 거꾸로 $g_i(L)$의 점 $g_i(x)$에는 $f_i(x)$를 짝지으면 거리는 $\varepsilon$ 이하이다. 두 상은 콤팩트 집합의 연속 상이므로 공집합이 아닌 콤팩트 집합이고, [[hausdorff-distance|하우스도르프 거리]]의 (1)에 의해 $\operatorname{hdist}(f_i(L), g_i(L)) \le \varepsilon$이다. $L = \operatorname{Hut}_{\mathbf{g}}(L)$이므로 하우스도르프 거리의 (3)에 의해
$$
\begin{aligned}
&\operatorname{hdist}\bigl(L, \operatorname{Hut}_{\mathbf{f}}(L)\bigr) \\
&\quad = \operatorname{hdist}\bigl(\operatorname{Hut}_{\mathbf{g}}(L), \operatorname{Hut}_{\mathbf{f}}(L)\bigr) \\
&\quad \le \max_{1 \le i \le N} \operatorname{hdist}(g_i(L), f_i(L)) \le \varepsilon
\end{aligned}
$$
이다. [[attractor-of-an-iterated-function-system|끌개의 존재와 유일성]]의 (3)을 $\mathbf{f}$와 $A = L$에 쓰면
$$
\begin{aligned}
\operatorname{hdist}(L, K) &\le \frac{\operatorname{hdist}\bigl(L, \operatorname{Hut}_{\mathbf{f}}(L)\bigr)}{1 - c} \\
&\le \frac{\varepsilon}{1 - c}
\end{aligned}
$$
이다.

**2.** 모든 $t$에서 $|f_1(t) - g_1(t)| = 0$이고 $|f_2(t) - g_2(t)| = \frac{s}{3}$이므로, 쓸 수 있는 가장 작은 $\varepsilon$은 $\frac{s}{3}$이다. $c = \frac13$이므로 1의 오른쪽은 $\frac{s}{3} \cdot \frac32 = \frac{s}{2}$이고, $\operatorname{hdist}(K, L) \le \frac{s}{2}$이다.

거꾸로 $g_2$의 고정점은 $t = \frac{t + 2 + s}{3}$의 해 $1 + \frac{s}{2}$이고, 끌개의 존재와 유일성의 (6)에 의해 $1 + \frac{s}{2} \in L$이다. 한편 $f_1([0, 1]) = [0, \frac13]$, $f_2([0, 1]) = [\frac23, 1]$이므로 $\operatorname{Hut}_{\mathbf{f}}([0, 1]) \subseteq [0, 1]$이고, 같은 항목의 (4)에 의해 $K \subseteq [0, 1]$이다. 그래서 $K$의 모든 점은 $1 + \frac{s}{2}$에서 $\frac{s}{2}$ 이상 떨어져 있고
$$
\operatorname{hdist}(K, L) \ge \operatorname{dist}\Bigl(1 + \frac{s}{2}, K\Bigr) \ge \frac{s}{2}
$$
이다. 따라서 $\operatorname{hdist}(K, L) = \frac{s}{2}$이고 등호가 성립한다.
:::

:::exercise[카오스 게임이 끌개에 다가가는 빠르기]
$\mathbf{f} = (f_1, \dots, f_N)$은 공집합이 아닌 완비 거리공간 $(X, d)$ 위의 축소사상계이고 $K$는 그 끌개, $c$는 축소 상수 가운데 가장 큰 수이다. $x \in \{1, \dots, N\}^{\mathbb{N}}$, $z_0 \in X$이고 $z_n = f_{x_n}(z_{n-1})$이며, $Z_m = \{z_n : n \ge m\}$이다.

1. 모든 $n \ge 0$에서 $\operatorname{dist}(z_n, K) \le c^n \operatorname{dist}(z_0, K)$임을 보여라. $x$에는 아무 조건도 없다.
2. $\mathbb{R}$에서 $f_1(t) = \dfrac{t}{2}$, $f_2(t) = \dfrac{t + 1}{2}$이고 $z_0 = 5$라 하자. $x$가 무엇이든 1이 $\operatorname{dist}(z_n, K) < \dfrac{1}{1000}$을 보장하는 가장 작은 $n$을 구하라.
3. [[chaos-game|카오스 게임]]의 (1)은 $x$에 모든 낱말이 나오면 $\bigcap_{m=0}^{\infty} \overline{Z_m} = K$라고 말한다. 이 등식이 성립하지만 $x$에 나오지 않는 낱말이 있는 예를 들어라.
:::

:::solution
**1.** $n \ge 1$이라 하자. [[hausdorff-distance|하우스도르프 거리]]의 (1)에 의해 $d(z_{n-1}, p) = \operatorname{dist}(z_{n-1}, K)$인 $p \in K$가 있다. $f_{x_n}(p) \in \operatorname{Hut}_{\mathbf{f}}(K) = K$이므로
$$
\begin{aligned}
&\operatorname{dist}(z_n, K) \\
&\quad \le d\bigl(f_{x_n}(z_{n-1}), f_{x_n}(p)\bigr) \\
&\quad \le c\, d(z_{n-1}, p) \\
&\quad = c \operatorname{dist}(z_{n-1}, K)
\end{aligned}
$$
이다. $n = 0$일 때 주장은 등호로 성립하고, 위의 부등식으로 $n - 1$에서 $n$으로 넘어가므로 귀납법에 의해 모든 $n \ge 0$에서 성립한다.

**2.** $f_1([0, 1]) \cup f_2([0, 1]) = [0, \frac12] \cup [\frac12, 1] = [0, 1]$이므로 [[attractor-of-an-iterated-function-system|끌개의 존재와 유일성]]의 (1)에 의해 $K = [0, 1]$이다. $\operatorname{dist}(5, K) = 4$이고 $c = \frac12$이므로 1의 한계는 $\frac{4}{2^n}$이다. $\frac{4}{2^n} < \frac{1}{1000}$인 것은 정확히 $2^n > 4000$일 때이다. $2^{11} = 2048$, $2^{12} = 4096$이므로 가장 작은 $n$은 $12$이다.

**3.** $\mathbb{R}$에서 $f_1(t) = f_2(t) = \frac{t}{2}$로 두고 $x = 111\cdots$로 둔다. $\operatorname{Hut}_{\mathbf{f}}(\{0\}) = \{0\}$이므로 $K = \{0\}$이고, 길이 $1$인 낱말 $2$는 $x$에 나오지 않는다.

$z_n = \frac{z_0}{2^n}$은 $0$으로 수렴하므로 모든 $m$에서 $0 \in \overline{Z_m}$이다. 거꾸로 $p \ne 0$이면 $|z_n| < \frac{|p|}{2}$가 모든 $n \ge m$에서 성립하는 $m$이 있다. 이때 $Z_m$의 모든 점은 $p$에서 $\frac{|p|}{2}$보다 멀리 있으므로 [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (1)에 의해 $p \notin \overline{Z_m}$이다. 따라서 $\bigcap_{m=0}^{\infty} \overline{Z_m} = \{0\} = K$이다.
:::
