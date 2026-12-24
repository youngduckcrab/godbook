---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[룩 그래프의 꼭짓점 넷과 여덟]
$G = K_4 \mathbin{\square} K_4$이고, 꼭짓점 집합 $S$ 안의 변의 개수를 $m_S$로 쓴다.

1. $\sigma(G) = 2$임을 보여라.
2. $|S| = 4$일 때 섞임 보조정리가 주는 $m_S$의 범위를 구하고, 양 끝의 값이 실제로 나오는 $S$를 하나씩 찾아라.
3. $|S| = 8$일 때도 같은 일을 하라.
:::

:::solution
**(1)** [[strongly-regular-graph-examples|강한 정칙 그래프의 예]]의 (3)에 의해 $G$는 꼭짓점이 $16$개인 $6$-정칙 그래프이고 고윳값은 $6$, $2$, $-2$이며 $6$은 한 번만 나온다. 그러므로 $\sigma(G) = \max(2, 2) = 2$이다.

**(2)** [[expander-mixing-lemma|섞임 보조정리]]의 (4)에서 $\frac{6 \cdot 16}{32} = 3$이고 오른쪽은 $\frac{2 \cdot 4}{2} \cdot \frac{3}{4} = 3$이므로 $0 \le m_S \le 6$이다. $S = \{(1, 1), (2, 2), (3, 3), (4, 4)\}$에서는 두 점의 첫째 성분도 둘째 성분도 같지 않으므로 $m_S = 0$이다. $S = \{1\} \times \{1, 2, 3, 4\}$에서는 모든 두 점이 인접하므로 $m_S = 6$이다.

**(3)** $\frac{6 \cdot 64}{32} = 12$이고 오른쪽은 $\frac{2 \cdot 8}{2} \cdot \frac{1}{2} = 4$이므로 $8 \le m_S \le 16$이다.

$S = \{1, 2\} \times \{1, 2, 3, 4\}$에서는 첫째 성분이 같은 쌍이 $2 \cdot 6 = 12$개, 둘째 성분이 같은 쌍이 $4$개이므로 $m_S = 16$이다.

아래쪽 끝은 첫째 성분이 같은 점도 둘째 성분이 같은 점도 둘씩인 집합에서 나온다. 곧
$$
\begin{aligned}
S = \{&(1, 1), (1, 2), (2, 2), (2, 3), \\
&(3, 3), (3, 4), (4, 4), (4, 1)\}
\end{aligned}
$$
에서는 첫째 성분이 같은 쌍이 $4$개, 둘째 성분이 같은 쌍이 $4$개이므로 $m_S = 8$이다.
:::

:::exercise[둘째부터의 고윳값의 크기를 아래에서 누르기]
$G$가 $d$-정칙 그래프이고 $d \ge 1$이며 꼭짓점이 $n$개라 하자.

1. $\sigma(G)^2 \ge \dfrac{d(n - d)}{n - 1}$임을 보여라.
2. 등호인 것은 정확히 $G$가 완전그래프이거나, $a = c$인 매개변수 $(n, d, a, c)$의 강한 정칙 그래프일 때임을 보여라.
3. 완전그래프가 아니면서 등호가 성립하는 그래프를 하나 들어라.
:::

:::solution
$d \ge 1$이므로 $n \ge 2$이다. $\mathrm{M} = \mathrm{M}_{a^G}$, $\sigma = \sigma(G)$, $\lambda_j = \lambda^\downarrow_j(G)$로 쓴다.

**(1)** [[expander-mixing-lemma|섞임 보조정리]]의 (1)의 (i)에 의해 $\lambda_1 = d$이고, $\sigma$의 정의에 의해 $j \ge 2$이면 $-\sigma \le \lambda_n \le \lambda_j \le \lambda_2 \le \sigma$이다. $G$의 변은 $\frac{nd}{2}$개이므로 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 (2)의 (ii)에 의해
$$
nd = d^2 + \sum_{j=2}^{n} \lambda_j^2 \le d^2 + (n - 1)\sigma^2
$$
이다. 정리하면 원하는 부등식이다.

**(2)** (1)에서 등호인 것은 정확히 $j \ge 2$인 모든 $j$에서 $\lambda_j^2 = \sigma^2$일 때이다. 이것을 조건 (가)라 하자.

(가)가 성립하면 $G$가 (2)의 두 꼴 가운데 하나임을 보이자. $U = \{f \in \mathbb{R}^V : \langle f, e_V \rangle = 0\}$이라 하면 [[ordered-eigenvalues|크기순 고윳값]]의 (6)의 (ii)에 의해 $\mathrm{M}|_U$의 크기순 고윳값은 $\lambda_2, \dots, \lambda_n$이고, $U$에는 그 고유벡터로 된 기저가 있다. 따라서 $U$ 위에서 $\mathrm{M}^2 = \sigma^2 i$이다. $\mathrm{M}^2 e_V = d^2 e_V$이므로, $f = \bar{f} e_V + (f - \bar{f} e_V)$로 나누면 모든 $f \in \mathbb{R}^V$에서
$$
\begin{gathered}
\mathrm{M}^2 f = \sigma^2 f + c\, \langle f, e_V \rangle e_V, \\
c = \frac{d^2 - \sigma^2}{n}
\end{gathered}
$$
이다. $G$가 완전그래프가 아니라고 하자. $x$에서의 $(\mathrm{M}^2 e_x)(x)$는 $x$의 차수이므로 $d = \sigma^2 + c$이고, 위의 식은
$$
\begin{aligned}
\mathrm{M}^2 = {} & d\, i + c\, \mathrm{M} \\
& + c\,(J - i - \mathrm{M})
\end{aligned}
$$
이다. 여기서 $Jf = \langle f, e_V \rangle e_V$이다. $d \ge 1$이라 $G$는 변이 없는 그래프도 아니므로 [[strongly-regular-graph|강한 정칙 그래프]]의 (3)에 의해 $G$는 매개변수 $(n, d, c, c)$인 강한 정칙 그래프이다.

거꾸로 $G$가 완전그래프이면 $d = n - 1$이고 [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (2)의 (i)에 의해 $j \ge 2$에서 $\lambda_j = -1$, $\sigma = 1$이므로 (가)가 성립한다. $G$가 매개변수 $(n, d, c, c)$인 강한 정칙 그래프이면 강한 정칙 그래프의 (3)에 의해 $\mathrm{M}^2 = (d - c)\, i + c J$이고, $U$ 위에서 $\mathrm{M}^2 = (d - c)\, i$이다. 그러므로 $\lambda_2^2 = \cdots = \lambda_n^2 = d - c$이고 (가)가 성립한다.

**(3)** 강한 정칙 그래프의 예의 (3)에 의해 $K_4 \mathbin{\square} K_4$의 매개변수는 $(16, 6, 2, 2)$이다. $\sigma^2 = 4$이고 $\frac{6 \cdot 10}{15} = 4$이다.
:::

:::exercise[고리를 더한 완전 이분 그래프 위의 걷기]
$V = \{1, \dots, 6\}$, $A = \{1, 2, 3\}$, $B = \{4, 5, 6\}$이라 하자. 회로망 $(V, c)$에서 $A$의 점과 $B$의 점 사이의 전도도는 $1$, $c(x, x) = 3$이고 나머지는 $0$이다.

1. $(V, c)$가 $6$-정칙 회로망이고 $\sigma(V, c) = 3$임을 보여라.
2. $k \ge 1$일 때 $p_k(1, 1)$, $p_k(1, 2)$, $p_k(1, 4)$를 구하라.
3. $\sum_{y \in V} \bigl|p_k(1, y) - \frac{1}{6}\bigr| \le \frac{1}{100}$이 되는 가장 작은 자연수 $k$를 구하고, [[convergence-rate-of-walks-from-eigenvalues|고윳값과 무작위 걷기의 빠르기]]의 (3)의 어림이 $\frac{1}{100}$ 이하가 되는 가장 작은 $k$와 견주어라.
:::

:::solution
**(1)** 모든 $x$에서 $c_x = 3 + 3 = 6$이다. $\mathrm{M}_c$는 $K_{3,3}$의 인접 사상에 $3i$를 더한 것이다. [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (3)의 (i)에 의해 $K_{3,3}$의 고윳값은 $3$, $0$이 네 번, $-3$이므로, [[ordered-eigenvalues|크기순 고윳값]]의 (4)의 (i)에 의해 $\mathrm{M}_c$의 고윳값은 $6$, $3$이 네 번, $0$이다. 따라서 $\sigma(V, c) = \max(3, 0) = 3$이다.

**(2)** $g = e_A - e_B$라 하면 $\mathrm{M}_c e_V = 6e_V$, $\mathrm{M}_c g = 3g - 3g = 0$이다. $A$ 위의 합과 $B$ 위의 합이 모두 $0$인 $f$에서는 $\mathrm{M}_c f = 3f$이다. $y \in V$에 대하여
$$
\begin{aligned}
e_y &= \tfrac{1}{6} e_V + \tfrac{g(y)}{6}\, g + f_y, \\
f_y &= e_y - \tfrac{1}{6} e_V - \tfrac{g(y)}{6}\, g
\end{aligned}
$$
로 쓰면 $f_y$는 $y$가 있는 쪽에서 $e_y - \frac{1}{3}$, 다른 쪽에서 $0$이므로 두 쪽의 합이 모두 $0$이다. 그러므로 $k \ge 1$이면 $\mathrm{M}_c^k e_y = 6^{k-1} e_V + 3^k f_y$이고, 고윳값과 무작위 걷기의 빠르기의 (1)에 의해
$$
p_k(x, y) = \frac{1}{6} + 2^{-k} f_y(x)
$$
이다. 따라서
$$
\begin{gathered}
p_k(1, 1) = \tfrac{1}{6} + \tfrac{2}{3} \cdot 2^{-k}, \\
p_k(1, 2) = \tfrac{1}{6} - \tfrac{1}{3} \cdot 2^{-k}, \\
p_k(1, 4) = \tfrac{1}{6}
\end{gathered}
$$
이다.

**(3)** 합은 $\bigl(\frac{2}{3} + \frac{1}{3} + \frac{1}{3}\bigr) 2^{-k} = \frac{4}{3} \cdot 2^{-k}$이다. 이것이 $\frac{1}{100}$ 이하인 것은 $2^k \ge \frac{400}{3}$, 곧 $k \ge 8$일 때이다($2^7 = 128$, $2^8 = 256$). 어림은 $\sqrt{5} \cdot 2^{-k}$이고, $\frac{1}{100}$ 이하인 것은 $2^k \ge 100\sqrt{5}$일 때이다. $128 < 100\sqrt{5} < 256$이므로 이것도 $k \ge 8$이다. 두 수가 모두 $8$이다.
:::

:::exercise[룩 그래프의 몇 줄에 머무는 걷기]
$m \ge 4$와 $1 \le l \le m$이 정수이고 $G = K_m \mathbin{\square} K_m$, $S = \{1, \dots, l\} \times \{1, \dots, m\}$이라 하자. $G$의 회로망 위의 무작위 걷기를 생각하고, 시각 $0$부터 $k$까지 모두 $S$에 있는 경로의 집합 $A_k(x)$와 수 $\rho$는 [[walks-staying-in-a-set|한 집합에 머무는 걷기]]의 것이라 하자.

1. $\rho = \dfrac{m + l - 2}{2(m - 1)}$임을 보여라.
2. $x \in S$이면 모든 정수 $k \ge 0$에서 $\mathrm{P}^x_k(A_k(x)) = \rho^k$임을 보여라.
3. 한 집합에 머무는 걷기의 (2)가 이 $S$에서 등식임을 보여라. $l = 1$일 때 $k = 10$에서의 값을 $m$으로 나타내어라.
:::

:::solution
**(1)** [[strongly-regular-graph-examples|강한 정칙 그래프의 예]]의 (3)에 의해 $G$는 $2(m - 1)$-정칙이고 $\sigma(G) = \max(m - 2, 2) = m - 2$이다. $\beta = \frac{lm}{m^2} = \frac{l}{m}$이므로
$$
\begin{aligned}
\rho &= \frac{l}{m} + \frac{m - 2}{2(m - 1)} \cdot \frac{m - l}{m} \\
&= \frac{2l(m - 1) + (m - 2)(m - l)}{2m(m - 1)} \\
&= \frac{m(m + l - 2)}{2m(m - 1)}
\end{aligned}
$$
이고, 이것이 원하는 식이다.

**(2)** $k$에 대한 귀납법을 쓴다. $k = 0$이면 양변이 $1$이다. $k$에서 성립한다고 하자. $x \in S$의 이웃은 첫째 성분이 같은 $m - 1$개와 둘째 성분이 같은 $m - 1$개이다. 앞의 것은 모두 $S$에 있고 뒤의 것은 $l - 1$개가 $S$에 있으므로, $S$에 있는 이웃은 $m + l - 2$개이다. $y \in S$인 이웃에서 $\operatorname{pre}_x \eta \in A_{k+1}(x)$인 것은 $\eta \in A_k(y)$일 때이고, $y \notin S$이면 그런 $\eta$가 없다. [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 (3)에 의해
$$
\begin{aligned}
&\mathrm{P}^x_{k+1}(A_{k+1}(x)) \\
&\quad = \frac{m + l - 2}{2(m - 1)} \cdot \rho^k = \rho^{k+1}
\end{aligned}
$$
이다.

**(3)** $x \notin S$이면 $A_k(x) = \emptyset$이므로 (2)에 의해
$$
\frac{1}{m^2} \sum_{x \in V} \mathrm{P}^x_k(A_k(x)) = \frac{lm}{m^2}\, \rho^k = \beta \rho^k
$$
이다. $l = 1$이면 $\rho = \frac{m - 1}{2(m - 1)} = \frac{1}{2}$이고, $k = 10$에서의 값은 $\frac{1}{1024m}$이다.
:::

:::exercise[둘째 고윳값이 작은 정칙 그래프의 크기]
$d \ge 2$가 정수이고 $G = (V, E)$가 $d$-정칙 그래프라 하자.

1. $\lambda^\downarrow_2(G) < 1$이면 $G$는 연결 그래프이고 $\operatorname{diam}(G) \le 3$이며 $|V| \le 1 + d + d^2 + d^3$임을 보여라.
2. $\lambda^\downarrow_2(G) < \sqrt{d - 1} + \dfrac{1}{2}$이고 $G$가 연결 그래프이면 $\operatorname{diam}(G) \le 5$임을 보여라.
3. (1)의 가정을 만족하는 사이클 그래프를 모두 찾아라.
:::

:::solution
**(1)** $G$가 연결 그래프가 아니면 [[convergence-rate-of-walks-from-eigenvalues|고윳값과 무작위 걷기의 빠르기]]의 (4)의 (i)에 의해 $\lambda^\downarrow_2(G) = d \ge 2$여서 가정에 어긋난다. 그러므로 $G$는 연결 그래프이다. $\operatorname{diam}(G) \ge 4$이면 [[alon-boppana-bound|알론–보파나 어림]]의 (2)의 (i)에서 $R = 0$으로 두어
$$
\begin{aligned}
\lambda^\downarrow_2(G) &\ge 2\sqrt{d - 1} - (2\sqrt{d - 1} - 1) \\
&= 1
\end{aligned}
$$
을 얻고 가정에 어긋난다. 따라서 $\operatorname{diam}(G) \le 3$이다. $|V| > 1 + d + d^2 + d^3$이면 알론–보파나 어림의 (2)의 (ii)에 의해 $\operatorname{diam}(G) \ge 4$가 되므로 이것도 일어나지 않는다.

**(2)** $\operatorname{diam}(G) \ge 6$이면 $R = 1$로 두어
$$
\begin{aligned}
\lambda^\downarrow_2(G) &\ge 2\sqrt{d - 1} - \frac{2\sqrt{d - 1} - 1}{2} \\
&= \sqrt{d - 1} + \frac{1}{2}
\end{aligned}
$$
을 얻고 가정에 어긋난다.

**(3)** [[spectra-of-cycles-and-paths|사이클 그래프와 경로 그래프의 스펙트럼]]의 (1)의 (ii)에 의해 꼭짓점이 $n$개이면 $\lambda^\downarrow_2 = 2\cos\frac{2\pi}{n}$이다. $n = 3$이면 $-1$, $n = 4$이면 $0$, $n = 5$이면 $\frac{\sqrt{5} - 1}{2}$로 모두 $1$보다 작다. $n \ge 6$이면 $\frac{2\pi}{n} \le \frac{\pi}{3}$이므로 $2\cos\frac{2\pi}{n} \ge 1$이다. 그러므로 $n = 3, 4, 5$일 때이다.
:::

:::exercise[확장 그래프족에서 만든 열]
그래프 $G_j = (V_j, E_j)$의 열 $(G_j)_{j \ge 1}$이 확장 그래프족이라 하자.

1. $G_j \mathbin{\square} K_2$의 열이 확장 그래프족임을 보여라.
2. $G_j \mathbin{\square} G_j$의 열이 확장 그래프족임을 보여라.
3. $x_j \in V_j$인 열 $(x_j)_{j \ge 1}$이 주어졌다고 하자. $G_j \mathbin{\square} K_2$에서 층을 잇는 변 가운데 $\{(x_j, 1), (x_j, 2)\}$만 남기고 나머지를 지운 그래프를 $H_j$라 하자. $H_j$의 열은 확장 그래프족이 아님을 보여라.
:::

:::solution
$D$, $\varepsilon$을 이 확장 그래프족의 상수라 하고 $\mu_j = \lambda^\uparrow_2(\mathrm{L}_{a^{G_j}})$라 하자. [[expander-family|확장 그래프족]]의 (1)의 (i)에 의해 $\varepsilon' = \frac{\varepsilon^2}{2D}$이면 모든 $j$에서 $\mu_j \ge \varepsilon' > 0$이다.

**(1)** 꼭짓점은 $2|V_j|$개이므로 크기가 유계가 아니다. [[cartesian-product-of-graphs|그래프의 데카르트 곱과 스펙트럼]]의 (1)에 의해 차수는 $D + 1$ 이하이다. $K_2$의 라플라스 고윳값은 $0$과 $2$이므로, 같은 항목의 (3)의 (iii)에 의해 곱의 라플라스 고윳값은 $G_j$의 것과 거기에 $2$를 더한 것을 늘어놓은 것이다. 둘째로 작은 것은 $\min\{\mu_j, 2\} \ge \min\{\varepsilon', 2\}$이다. 상수 $D + 1$로 확장 그래프족의 (1)의 (i)을 쓰면 변 확장 상수는 모두 $\frac{1}{2}\min\{\varepsilon', 2\}$ 이상이다.

**(2)** 꼭짓점은 $|V_j|^2$개이고 차수는 $2D$ 이하이다. 라플라스 고윳값은 $G_j$의 라플라스 고윳값 둘의 합을 늘어놓은 것이다. $0 + 0$을 뺀 나머지는 모두 $\mu_j$ 이상이고 $0 + \mu_j$가 있으므로, 둘째로 작은 것은 $\mu_j \ge \varepsilon'$이다. (1)과 같이 변 확장 상수는 모두 $\frac{\varepsilon'}{2}$ 이상이다.

**(3)** $S = V_j \times \{1\}$은 $H_j$의 꼭짓점의 절반이고, $S$를 떠나는 변은 하나뿐이다. 그러므로 $H_j$의 변 확장 상수는 $\frac{1}{|V_j|}$ 이하이다. $V_j$의 크기가 유계가 아니므로, 어떤 양수도 모든 $j$에서 이 수들의 하계가 되지 못한다. 따라서 확장 그래프족의 조건 (ii)가 성립하지 않는다.
:::

:::exercise[함수와 그 푸리에 변환이 0이 아닌 점의 개수]
$n$이 자연수이고 $Z = \mathbb{Z}_n \times \mathbb{Z}_n$, $f : Z \to \mathbb{C}$가 $0$이 아닌 함수라 하자. $f(P, Q) \ne 0$인 점 전체를 $S$, $\mathsf{DF}f(A, B) \ne 0$인 점 전체를 $T$라 하자.

1. 모든 $(A, B) \in Z$에서 다음을 보여라.
   $$
   \begin{aligned}
   &|\mathsf{DF}f(A, B)|^2 \\
   &\quad \le |S| \sum_{(P, Q) \in Z} |f(P, Q)|^2
   \end{aligned}
   $$
2. $|S| \cdot |T| \ge n^2$임을 보여라.
3. $f$가 $\{[0]\} \times \mathbb{Z}_n$ 위에서 $1$이고 나머지에서 $0$이면 (2)가 등식임을 보여라.
:::

:::solution
**(1)** [[finite-fourier-transform-on-zn-squared|법 n 의 정수의 순서쌍 위의 유한 푸리에 변환과 전단 사상]]의 (1)에 의해 $\operatorname{ex}_n$의 값의 절댓값은 $1$이다. 삼각부등식에 의해 $|\mathsf{DF}f(A, B)|$는 $S$에 걸친 $|f(P, Q)|$의 합 이하이다. $S$의 원소를 늘어놓고 $|f(P, Q)|$의 열과 모든 항이 $1$인 열에 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (4)를 쓰면, 이 합의 제곱은 $|S|$와 $S$에 걸친 $|f(P, Q)|^2$의 합의 곱 이하이다. $S$ 밖에서 $f$의 값은 $0$이므로 원하는 식이다. $f \ne 0$이라 $S \ne \emptyset$이다.

**(2)** $K = \sum_{(P, Q) \in Z} |f(P, Q)|^2$으로 두면 $K > 0$이다. $T$ 밖에서 $\mathsf{DF}f$의 값은 $0$이므로 같은 항목의 (3)과 (1)에 의해
$$
\begin{aligned}
n^2 K &= \sum_{(A, B) \in T} |\mathsf{DF}f(A, B)|^2 \\
&\le |T| \cdot |S| \cdot K
\end{aligned}
$$
이다. $K$로 나누면 된다.

**(3)** $|S| = n$이다. 정의에서
$$
\mathsf{DF}f(A, B) = \sum_{Q \in \mathbb{Z}_n} \overline{\operatorname{ex}_n(BQ)}
$$
이다. 같은 항목의 (2)의 켤레를 잡으면 이 값은 $B = [0]$일 때 $n$이고 $B \ne [0]$일 때 $0$이다. 그러므로 $T = \mathbb{Z}_n \times \{[0]\}$, $|T| = n$이고 $|S| \cdot |T| = n^2$이다.
:::
