---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[지수가 0일 때의 눈금 값]
$(X, d)$는 거리공간이고 $E \subseteq X$는 공집합이 아닌 완전유계 집합이며 $\delta > 0$이다.

1. $\mathscr{H}^0_\delta(E) = \operatorname{cvn}(E, \delta)$임을 보여라.
2. $H = \{0\} \cup \{1/m : m \in \mathbb{N}\}$일 때 $\mathscr{H}^0_{1/4}(H)$와 $\mathscr{H}^0(H)$를 구하라.
:::

:::solution
**1.** $s = 0$이면 [[hausdorff-measure|하우스도르프 측도]]의 지름값은 공집합에서 $0$, 공집합이 아닌 유계 집합에서 $1$이다. 그래서 덮개열의 지름값의 합은 공집합이 아닌 항의 개수이고, 그런 항이 무한히 많으면 $\infty$이다.

*$\le$.* $N = \operatorname{cvn}(E, \delta)$이면 $E$는 공집합이 아니고 지름이 $\delta$ 이하인 유계 집합 $N$개로 덮인다. 뒤를 공집합으로 채우면 합이 $N$인 $\delta$-덮개열이므로 $\mathscr{H}^0_\delta(E) \le N$이다.

*$\ge$.* $(U_i)$를 $E$의 $\delta$-덮개열이라 하자. 합이 $\infty$이면 $N$ 이상이다. 합이 유한하면 공집합이 아닌 항은 유한 개이고, 그 개수를 $N'$이라 하면 $E \ne \emptyset$이므로 $N' \ge 1$이다. $E$는 이 $N'$개의 집합으로 덮이고 지름이 모두 $\delta$ 이하이므로 [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 (1)의 (ii)에 의해 $N \le N'$이다. 모든 덮개열의 합이 $N$ 이상이므로 하한도 $N$ 이상이다.

**2.** $H \subseteq [0, 1]$은 유계이므로 완전유계이다([[totally-bounded|완전유계]]의 (5)). $[0, \frac14]$, $\{\frac13, \frac12\}$, $\{1\}$은 $H$를 덮고 지름이 차례로 $\frac14$, $\frac16$, $0$이므로 $\operatorname{cvn}(H, \frac14) \le 3$이다. $0$, $\frac12$, $1$은 $H$의 점이고 서로의 거리가 $\frac12$ 이상이므로 덮개 수 항목의 (1)의 (v)에 의해 $\operatorname{cvn}(H, \frac14) \ge 3$이다. 1에 의해 $\mathscr{H}^0_{1/4}(H) = 3$이다.

$H$는 무한집합이므로 하우스도르프 측도의 (5)에 의해 $\mathscr{H}^0(H) = \infty$이다.
:::

:::exercise[측도와 차원 계산]
다음을 구하라. $\mathbb{R}$에는 보통 거리를, $\mathbb{R}^2$에는 유클리드 거리를 준다.

1. $A = [0, 1] \cup [2, 4]$일 때 $\mathscr{H}^1(A)$와 $\mathscr{H}^1(\{1 - 2x : x \in A\})$
2. $[0, 3]$에 드는 무리수 전체의 집합 $B$의 $\mathscr{H}^1(B)$
3. $D = \{(x, y) : 0 \le x, y \le 1\} \cup \{(x, 0) : 1 \le x \le 5\}$일 때 $\dim_{\mathrm H} D$와 $\mathscr{H}^{3/2}(D)$, $\mathscr{H}^{3}(D)$
:::

:::solution
**1.** $[0, 1]$의 점과 $[2, 4]$의 점은 $1$ 이상 떨어져 있으므로 [[hausdorff-measure-of-unions|합집합의 하우스도르프 측도]]의 (4)의 (i)과 [[hausdorff-measure-and-volume|하우스도르프 측도: 길이·부피와의 비교]]의 (1)에 의해 $\mathscr{H}^1(A) = 1 + 2 = 3$이다. $x$를 $1 - 2x$로 보내는 함수는 모든 거리를 $2$배로 늘리므로 [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (4)에 의해 둘째 값은 $2^1 \cdot 3 = 6$이다.

**2.** $[0, 3]$에 드는 유리수 전체의 집합을 $C$라 하자. 유리수는 가산이므로([[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]) $C$는 가산이고, 합집합의 하우스도르프 측도의 (3)에 의해 $\mathscr{H}^1(C) = 0$이다. $[0, 3] = B \cup C$이므로 같은 항목의 (1)의 마지막 문장에 의해 $\mathscr{H}^1(B) = \mathscr{H}^1([0, 3]) = 3$이다.

**3.** $\mathbb{R}^2$의 모든 부분집합의 하우스도르프 차원은 $2$ 이하이다([[hausdorff-dimension|하우스도르프 차원]]의 (3)의 (ii)). $D$는 비퇴화 닫힌 상자를 포함하므로 비교 항목의 (3)의 (ii)와 하우스도르프 차원의 (3)의 (i)에 의해 $\dim_{\mathrm H} D \ge 2$이다. 따라서 $\dim_{\mathrm H} D = 2$이다. $\frac32 < 2 < 3$이므로 하우스도르프 차원의 (1)에 의해 $\mathscr{H}^{3/2}(D) = \infty$이고 $\mathscr{H}^3(D) = 0$이다.
:::

:::exercise[함수의 그래프의 길이와 차원]
함수 $f : [0, 1] \to \mathbb{R}$의 그래프를 $\Gamma = \{(t, f(t)) : 0 \le t \le 1\} \subseteq \mathbb{R}^2$라 하자.

1. $L \ge 0$이고 모든 $s, t \in [0, 1]$에서 $|f(s) - f(t)| \le L|s - t|$이면 $1 \le \mathscr{H}^1(\Gamma) \le \sqrt{1 + L^2}$이고 $\dim_{\mathrm H} \Gamma = 1$임을 보여라.
2. 모든 자연수 $j$에서 $f$를 $\bigl[\frac{1}{j+1}, 1\bigr]$로 제한한 함수가 립시츠 사상이면 $\dim_{\mathrm H} \Gamma = 1$임을 보여라. $[0, 1]$ 전체에서 립시츠일 필요는 없다.
3. $f(t) = \sqrt{t}$에 2를 쓸 수 있음을 보이고, 이 $f$가 $[0, 1]$에서는 립시츠 사상이 아님을 보여라.
:::

:::solution
**1.** $g(t) = (t, f(t))$로 두면 $\Gamma = g([0, 1])$이고
$$
\begin{aligned}
|s - t| &\le \lVert g(s) - g(t) \rVert \\
&= \sqrt{|s - t|^2 + |f(s) - f(t)|^2} \\
&\le \sqrt{1 + L^2}\,|s - t|
\end{aligned}
$$
이다. [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (3)을 지수 $1$, $c = 1$로 쓰면
$$
\begin{aligned}
\mathscr{H}^1([0, 1]) &\le \mathscr{H}^1(\Gamma) \\
&\le \sqrt{1 + L^2}\,\mathscr{H}^1([0, 1])
\end{aligned}
$$
이고 $\dim_{\mathrm H} \Gamma = \dim_{\mathrm H} [0, 1]$이다. [[hausdorff-measure-and-volume|하우스도르프 측도: 길이·부피와의 비교]]의 (1)에 의해 $\mathscr{H}^1([0, 1]) = 1$이고 $\dim_{\mathrm H} [0, 1] = 1$이므로 결론이 나온다.

**2.** $I_j = \bigl[\frac{1}{j+1}, 1\bigr]$, $\Gamma_j = g(I_j)$로 두자. $f$는 $I_j$에서 립시츠이므로 1의 부등식이 $I_j$에서 어떤 $L_j$로 성립하고, 같은 (3)에 의해 $\dim_{\mathrm H} \Gamma_j = \dim_{\mathrm H} I_j = 1$이다. 또 $g$는 $I_j$에서 립시츠이므로 연속이고([[lipschitz-map|거리공간 사이의 립시츠 사상]]), $I_j$는 콤팩트이므로 $\Gamma_j$는 콤팩트이다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)).

$0 < t \le 1$이면 $\frac{1}{j+1} \le t$인 자연수 $j$가 있으므로
$$
\Gamma = \{(0, f(0))\} \cup \bigcup_{j=1}^{\infty} \Gamma_j
$$
이다. [[hausdorff-dimension|하우스도르프 차원]]의 (4)의 (ii)에 의해 $\bigcup_{j=1}^{\infty} \Gamma_j$의 하우스도르프 차원은 $1$이고, 한 점 집합의 차원은 $0$이므로((5)) (4)의 (i)에 의해 $\dim_{\mathrm H} \Gamma = 1$이다.

**3.** $s, t \ge \frac{1}{j+1}$이고 $s \ne t$이면
$$
\begin{aligned}
|\sqrt{s} - \sqrt{t}| &= \frac{|s - t|}{\sqrt{s} + \sqrt{t}} \\
&\le \frac{\sqrt{j+1}}{2}\,|s - t|
\end{aligned}
$$
이므로 $f$는 $I_j$에서 립시츠 사상이고 2에 의해 $\dim_{\mathrm H} \Gamma = 1$이다. 한편 $[0, 1]$에서 모든 $t$에 대하여 $|\sqrt{t} - \sqrt{0}| \le L|t - 0|$인 $L$이 있다면, $0 < t \le 1$에서 $\frac{1}{\sqrt{t}} \le L$이어야 한다. $m$이 $L$보다 큰 자연수일 때 $t = \frac{1}{m^2}$을 넣으면 $m \le L$이 되어 모순이다. 따라서 $[0, 1]$에서는 립시츠 사상이 아니다.
:::

:::exercise[닮은 조각으로 나뉘는 집합의 방정식]
$E \subseteq \mathbb{R}^n$이고 $s \ge 0$이며 $0 < \mathscr{H}^s(E) < \infty$라 하자. $N$은 자연수이고, $r_1, \dots, r_N$은 양의 실수이며, $g_i : E \to \mathbb{R}^n$은 $E$의 모든 점 $x$, $y$에서 $\lVert g_i(x) - g_i(y) \rVert = r_i \lVert x - y \rVert$이고 $E = g_1(E) \cup \dots \cup g_N(E)$이다.

1. 실수 $\eta > 0$이 있어 $i \ne j$이면 $g_i(E)$의 점과 $g_j(E)$의 점이 언제나 $\eta$ 이상 떨어져 있다고 하자. $\sum_{i=1}^{N} r_i^s = 1$임을 보여라.
2. 1의 $N = 2$, $r_1 = r_2 = \frac14$이면 $\dim_{\mathrm H} E$는 얼마인가?
3. 조각들이 떨어져 있다는 가정이 없으면 1이 성립하지 않는 예를 $n = 1$에서 들어라.
:::

:::solution
**1.** [[hausdorff-measure-of-unions|합집합의 하우스도르프 측도]]의 (4)의 (ii)와 [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (4)에 의해
$$
\begin{aligned}
\mathscr{H}^s(E) &= \sum_{i=1}^{N} \mathscr{H}^s(g_i(E)) \\
&= \sum_{i=1}^{N} r_i^s\, \mathscr{H}^s(E) \\
&= \Bigl(\sum_{i=1}^{N} r_i^s\Bigr) \mathscr{H}^s(E)
\end{aligned}
$$
이다. $\mathscr{H}^s(E)$는 양의 실수이므로 양변을 나누면 $\sum_{i=1}^{N} r_i^s = 1$이다. 값이 $0$이나 $\infty$이면 나눌 수 없으므로 가정이 필요하다.

**2.** 1에 의해 $2 \cdot 4^{-s} = 1$이므로 $4^s = 2$이고 $s = \frac12$이다. $0 < \mathscr{H}^{1/2}(E) < \infty$이므로 [[hausdorff-dimension|하우스도르프 차원]]의 (2)의 (i)에 의해 $\dim_{\mathrm H} E = \frac12$이다. 이것은 그런 $E$에서 $s$가 가질 수 있는 값을 말할 뿐이고, 측도가 양의 실수라는 것은 가정에서 온다.

**3.** $E = \{te_1 : 0 \le t \le 1\} \subseteq \mathbb{R}^1$과 $s = 1$을 잡는다. [[hausdorff-measure-and-volume|하우스도르프 측도: 길이·부피와의 비교]]의 (1)과 립시츠·횔더 사상 항목의 (5)의 (iii)에 의해 $\mathscr{H}^1(E) = 1$이다. $te_1$을 각각 $\frac{t}{2}e_1$, $\bigl(\frac{t}{2} + \frac14\bigr)e_1$, $\bigl(\frac{t}{2} + \frac12\bigr)e_1$로 보내는 $g_1$, $g_2$, $g_3$은 모두 거리를 $\frac12$배로 줄이고, 상은 구간 $\bigl[0, \frac12\bigr]$, $\bigl[\frac14, \frac34\bigr]$, $\bigl[\frac12, 1\bigr]$에 해당하므로 합집합이 $E$이다. 그러나 $\sum_{i=1}^{3} r_i^1 = \frac32 \ne 1$이다. 조각이 겹쳐서 측도의 합이 $E$의 측도보다 크다.
:::

:::exercise[코흐 곡선을 위아래에서 누르기]
$K$는 [[koch-curve|코흐 곡선]]이고 $s = \dfrac{\ln 4}{\ln 3}$, $M = \operatorname{diam} K$라 하자.

1. $\mathscr{H}^s(K) \le M^s$임을 보여라.
2. $\mathscr{H}^1(K) \ge 1$임을 보여라.
3. 1과 2에서 $\dim_{\mathrm H} K$에 대하여 무엇을 알 수 있는가?
:::

:::solution
**1.** $0, 1 \in K$이므로 $M \ge 1 > 0$이다. $n$을 자연수라 하면 [[attractor-of-an-iterated-function-system|끌개의 존재와 유일성]]의 (5)에 의해 $K$는 길이 $n$인 낱말 $4^n$개의 조각 $f_u(K)$의 합집합이고, 네 사상의 닮음비가 모두 $\frac13$이므로 조각의 지름은 $3^{-n} M$ 이하이다.

$\delta > 0$이라 하고 $3^{-n} M \le \delta$인 $n$을 잡자. $4^n$개의 조각은 $K$의 $\delta$-덮개열을 이루고, [[hausdorff-measure|하우스도르프 측도]]의 (1)의 (iii)과 $3^s = 4$에 의해
$$
\begin{aligned}
\mathscr{H}^s_\delta(K) &\le 4^n (3^{-n} M)^s \\
&= 4^n \cdot 4^{-n} M^s = M^s
\end{aligned}
$$
이다. $\delta$는 임의의 양수이므로 $\mathscr{H}^s(K) \le M^s$이다.

**2.** 코흐 곡선의 (1)과 (4)에 의해 $\gamma : [0, 1] \to \mathbb{C}$는 연속이고 $\gamma([0, 1]) = K$이다. $[0, 1]$은 연결이므로([[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)) $K$는 연결이다([[continuous-image-of-connected|연결공간의 연속 상]]의 (1)). $\gamma(0) = 0$과 $\gamma(1) = 1$은 $K$의 점이고 거리가 $1$이므로 [[connected-sets-and-hausdorff-measure|연결집합의 1차원 측도]]의 (1)의 (i)에 의해 $\mathscr{H}^1(K) \ge 1$이다.

**3.** 1에서 $\mathscr{H}^s(K) < \infty$이므로 [[hausdorff-dimension|하우스도르프 차원]]의 (2)의 (ii)에 의해 $\dim_{\mathrm H} K \le s$이고, 2에서 $\mathscr{H}^1(K) > 0$이므로 (2)의 (iii)에 의해 $\dim_{\mathrm H} K \ge 1$이다. 곧
$$
1 \le \dim_{\mathrm H} K \le \frac{\ln 4}{\ln 3} = 1.2618\cdots
$$
이다. 이 두 어림만으로는 정확한 값이 정해지지 않는다. 1은 위에서만, 2는 연결이라는 것만 쓴 아래의 어림이다.
:::

:::exercise[콤팩트 감소열과 눈금 값]
$(X, d)$는 거리공간이고 $(K_n)$은 $X$의 공집합이 아닌 콤팩트 부분집합의 감소하는 수열이며 $K = \bigcap_{n=1}^{\infty} K_n$이다. $s \ge 0$이다.

1. 모든 실수 $\delta > 0$과 $\varepsilon > 0$에 대하여
   $$
   \mathscr{H}^s_{2\delta}(K_n) \le \mathscr{H}^s_\delta(K) + \varepsilon
   $$
   인 자연수 $n$이 있음을 보여라.
2. 1의 두 눈금 값을 모두 $\mathscr{H}^s$로 바꾸면 거짓이 되는 예를 $\mathbb{R}$에서 들어라.
3. $K_n$이 콤팩트라는 가정을 빼면 1이 거짓이 되는 예를 $\mathbb{R}$에서 들어라.
:::

:::solution
**1.** [[completeness-of-hausdorff-distance|하우스도르프 거리의 완비성]]의 (2)에 의해 $K$는 콤팩트이다. [[hausdorff-measure-of-compact-sets|콤팩트 집합: 유한 덮개와 가산 합집합]]의 (2)의 (ii)에 의해 $\mathscr{H}^s_\delta(K) < \infty$이므로, 지름값의 합이 $\mathscr{H}^s_\delta(K) + \frac{\varepsilon}{2}$보다 작은 $K$의 $\delta$-덮개열이 있다. 같은 (2)의 (i)에 의해 $K$의 열린 유한 $2\delta$-덮개 $V_1, \dots, V_N$이 있어
$$
\sum_{i=1}^{N} \operatorname{dm}_s(V_i) \le \mathscr{H}^s_\delta(K) + \varepsilon
$$
이다. $V = V_1 \cup \dots \cup V_N$은 $K$를 포함하는 열린집합이다.

*$K_n \subseteq V$인 $n$이 있다.* 없다고 하자. 그러면 모든 $K_n - V$는 공집합이 아니다. $X - V$는 닫힌집합이므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 $K_n - V = K_n \cap (X - V)$는 콤팩트이고, $n$에 대하여 감소한다. [[cantor-intersection-theorem|칸토어 교집합 정리]]의 (3)에 의해 모든 $K_n - V$에 드는 점이 있다. 그 점은 $K$에 들고 $V$에 들지 않으므로 $K \subseteq V$에 어긋난다.

이 $n$에서 $V_1, \dots, V_N$은 $K_n$의 $2\delta$-덮개열을 이루므로 $\mathscr{H}^s_{2\delta}(K_n) \le \sum_{i=1}^{N} \operatorname{dm}_s(V_i) \le \mathscr{H}^s_\delta(K) + \varepsilon$이다.

**2.** $s = 0$, $K_n = [0, \frac1n]$으로 두면 $K = \{0\}$이다. [[hausdorff-measure|하우스도르프 측도]]의 (5)에 의해 $\mathscr{H}^0(K) = 1$이고, $K_n$은 무한집합이므로 모든 $n$에서 $\mathscr{H}^0(K_n) = \infty$이다. $\varepsilon = 1$이면 $\mathscr{H}^0(K_n) \le \mathscr{H}^0(K) + \varepsilon$인 $n$이 없다.

**3.** $s = 0$, $K_n = (0, \frac1n)$으로 두면 공집합이 아닌 감소열이고 $K = \emptyset$이다. $\mathscr{H}^0_\delta(\emptyset) = 0$이다. $K_n \ne \emptyset$이므로 $K_n$의 $2\delta$-덮개열에는 공집합이 아닌 항이 있고 그 지름값이 $1$이다. 따라서 모든 $n$과 $\delta$에서 $\mathscr{H}^0_{2\delta}(K_n) \ge 1$이고, $\varepsilon = \frac12$이면 1의 $n$이 없다.
:::

:::exercise[두 집합의 합이 구간을 채우려면]
$E$, $F$는 $\mathbb{R}$의 공집합이 아닌 유계인 부분집합이고 $E + F = \{s + t : s \in E,\ t \in F\}$라 하자.

1. $\overline{\dim}_{\mathrm B} E + \overline{\dim}_{\mathrm B} F < 1$이면 $\mathscr{H}^1(E + F) = 0$이고 $E + F$는 완전 비연결임을 보여라.
2. 자연수 $k$에 대하여 $i! \le k < (i+1)!$인 자연수 $i$가 정확히 하나 있다. $i$가 홀수인 $k$를 홀수 토막의 자리, $i$가 짝수인 $k$를 짝수 토막의 자리라 하자. $A$는 짝수 토막의 자리에서 $d_k = 0$이고 홀수 토막의 자리에서 $d_k \in \{0, 1\}$인 수 $\sum_{k=1}^{\infty} d_k 2^{-k}$ 전체의 집합이고, $B$는 홀수와 짝수를 바꾸어 정한 집합이다. $\dim_{\mathrm H} A = \dim_{\mathrm H} B = 0$임을 보여라.
3. $A + B = [0, 1]$임을 보여라. 1의 위 상자 차원을 하우스도르프 차원으로 바꾸면 거짓이 됨을 설명하라.
:::

:::solution
**1.** $P = \{(s, t) : s \in E,\ t \in F\} \subseteq \mathbb{R}^2$로 두자. [[hausdorff-and-box-dimension|하우스도르프 차원과 상자 차원의 비교]]의 (2)의 (ii)와 [[box-dimension-of-products|곱의 상자 차원]]의 (4), (2)에 의해
$$
\begin{aligned}
\dim_{\mathrm H} P &\le \overline{\dim}_{\mathrm B} P \\
&\le \overline{\dim}_{\mathrm B} E + \overline{\dim}_{\mathrm B} F < 1
\end{aligned}
$$
이다. $(s, t)$를 $s + t$로 보내는 함수는 $P$를 $E + F$로 전사로 보내고
$$
\begin{aligned}
&|(s + t) - (s' + t')| \\
&\quad \le |s - s'| + |t - t'| \\
&\quad \le 2\,\lVert (s, t) - (s', t') \rVert
\end{aligned}
$$
이므로 [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (2)에 의해 $\dim_{\mathrm H}(E + F) \le \dim_{\mathrm H} P < 1$이다. [[hausdorff-dimension|하우스도르프 차원]]의 (1)에 의해 $\mathscr{H}^1(E + F) = 0$이고, [[connected-sets-and-hausdorff-measure|연결집합의 1차원 측도]]의 (2)에 의해 $E + F$는 완전 비연결이다.

**2.** $i$를 짝수인 자연수라 하고 $k = (i+1)! - 1$로 두자. $i!$부터 $k$까지의 자리는 모두 짝수 토막의 자리이므로, $A$의 원소를 쓸 때 $k$ 이하의 자리 가운데 자유로운 것은 $i!$보다 작은 자리에만 있고 많아야 $i! - 1$개이다. 따라서 $A$의 원소의 앞 $k$자리로 나올 수 있는 것은 많아야 $2^{i! - 1}$가지이다. 앞 $k$자리를 정하면 원소는 길이가 $\sum_{j=k+1}^{\infty} 2^{-j} = 2^{-k}$인 닫힌구간 하나에 들므로
$$
\operatorname{cvn}_k(A) \le 2^{i! - 1}
$$
이다. 그런데
$$
\begin{aligned}
(i + 1)(i! - 1) &= (i+1)! - (i + 1) \\
&\le (i+1)! - 1 = k
\end{aligned}
$$
이므로 $i! - 1 \le \frac{k}{i+1}$이고 $\operatorname{cvn}_k(A) \le 2^{k/(i+1)}$이다.

$t > 0$이라 하자. 자연수 $K$가 무엇이든 $\frac{1}{i+1} \le t$이고 $k = (i+1)! - 1 \ge K$인 짝수 $i$가 있고, 이 $k$에서 $\operatorname{cvn}_k(A) \le 2^{kt}$이다. [[box-dimension|상자 차원]]의 (1)의 (v)에 의해 $\underline{\dim}_{\mathrm B} A \le t$이다. $t$는 임의의 양수이므로 $\underline{\dim}_{\mathrm B} A = 0$이고, 비교 항목의 (2)의 (ii)에 의해 $\dim_{\mathrm H} A = 0$이다.

$B$에서는 $i$를 홀수로 잡는다. $i!$부터 $(i+1)! - 1$까지의 자리에서 $B$의 숫자는 모두 $0$이므로 위의 계산이 글자 그대로 성립하고 $\dim_{\mathrm H} B = 0$이다.

**3.** $A$와 $B$의 원소를 더하면 [[sum-of-a-series|급수의 합의 기호]]의 (3)에 의해 자리마다 숫자를 더한 급수가 된다. 자리마다 둘 가운데 하나는 $0$이므로 더한 숫자도 $0$이나 $1$이고, [[digit-sets-as-attractors|자릿수로 정한 집합]]의 (2)를 $b = 2$로 쓰면 합은 $[0, 1]$에 든다. 거꾸로 $y \in [0, 1]$이면 같은 (2)에 의해 $d_k \in \{0, 1\}$로 $y = \sum_{k=1}^{\infty} d_k 2^{-k}$이다. 홀수 토막의 자리만 남기고 나머지를 $0$으로 바꾼 수는 $A$의 원소, 짝수 토막의 자리만 남긴 수는 $B$의 원소이고 두 수의 합은 $y$이다. 따라서 $A + B = [0, 1]$이다.

$\dim_{\mathrm H} A + \dim_{\mathrm H} B = 0 < 1$이지만 $\mathscr{H}^1(A + B) = 1$이고 $A + B$는 연결이며 두 점을 갖는다. 그러므로 1의 가정에서 위 상자 차원을 하우스도르프 차원으로 바꿀 수 없다. 1에 의해 $\overline{\dim}_{\mathrm B} A + \overline{\dim}_{\mathrm B} B \ge 1$이다. 하우스도르프 차원과 아래 상자 차원은 성긴 눈금만 골라 보아도 되지만, 이 두 집합은 성긴 눈금이 서로 어긋나 있다.
:::
