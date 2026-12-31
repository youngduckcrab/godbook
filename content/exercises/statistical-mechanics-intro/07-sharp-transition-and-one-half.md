---
written_by: Claude
status: reviewed
added: 2026-12-31
---

:::exercise[두 작은 집합으로 해 보는 유한집합 판정]
1. $d$가 자연수이고 $S = \{0\} \cup \{\pm e_1, \dots, \pm e_d\}$일 때 $\varphi_p(S) = 2d(2d - 1)p^2$임을 보이고, $p_c(d) \ge \dfrac{1}{\sqrt{2d(2d - 1)}}$임을 이끌어 내라.
2. $d = 2$이고 $T = \{0, e_1, e_2, e_1 + e_2\}$일 때
   $$
   \begin{aligned}
   \varphi_p(T) &= 2p\,(1 + 2p + 2p^2 \\
   &\qquad\quad + 2p^3 - 3p^4)
   \end{aligned}
   $$
   임을 보여라.
3. $d = 2$, $p = 0.285$에서 두 집합은 저마다 무엇을 알려 주는가? $\theta_{2,2k}(0.285)$의 상계를 하나 적어라.
:::

:::solution
**(1)** $0$의 이웃은 모두 $S$에 든다. $e = \pm e_i$의 이웃은 $2d$개이고, 그 가운데 $S$에 드는 것은 $0$뿐이다. 다른 이웃은 $\|\cdot\|_1$의 값이 $2$이기 때문이다. 따라서 $\partial^{\to}S$는 $2d$개의 $e$마다 $2d - 1$개의 순서쌍을 갖는다. $S$ 안의 변은 $\{0, e\}$ 꼴뿐이므로 $P_p(0 \overset{S}{\leftrightarrow} e) = p$이다. 그러므로
$$
\begin{aligned}
\varphi_p(S) &= p \cdot 2d(2d - 1) \cdot p \\
&= 2d(2d - 1)p^2
\end{aligned}
$$
이다. $p < \frac{1}{\sqrt{2d(2d - 1)}}$이고 $0 \le p \le 1$이면 $\varphi_p(S) < 1$이므로 [[finite-set-criterion-for-percolation|유한집합 판정]]의 $\tilde{p}_c(d)$의 정의에 의해 $p \le \tilde{p}_c(d)$이다. 따라서 $\tilde{p}_c(d) \ge \frac{1}{\sqrt{2d(2d - 1)}}$이고, [[percolation-mean-field-lower-bound|임계점 위의 하한과 두 임계점의 일치]]의 (3)에 의해 $\tilde{p}_c(d) = p_c(d)$이다.

**(2)** $T$의 네 점은 저마다 $T$ 밖의 이웃이 둘이다. $T$ 안의 변은 네 개이고 사이클을 이룬다. $0$과 이웃한 $e_1$은 변 하나 또는 나머지 세 변으로 이어지므로
$$
\begin{aligned}
P_p(0 \overset{T}{\leftrightarrow} e_1) &= 1 - (1 - p)(1 - p^3) \\
&= p + p^3 - p^4
\end{aligned}
$$
이고, $e_2$도 같다. 마주 보는 $e_1 + e_2$와는 변이 둘인 두 경로로 이어지므로 확률은 $1 - (1 - p^2)^2 = 2p^2 - p^4$이다. $0$이 $0$과 이어질 확률은 $1$이다. 합은
$$
\begin{aligned}
&1 + 2(p + p^3 - p^4) + 2p^2 - p^4 \\
&\quad = 1 + 2p + 2p^2 + 2p^3 - 3p^4
\end{aligned}
$$
이고, $2p$를 곱하면 된다.

**(3)** $\varphi_{0.285}(S) = 12 \cdot 0.081225 = 0.9747 < 1$이고, (2)의 식에서 $\varphi_{0.285}(T)$는 약 $1.0026$이다. $S$는 $0.285$가 임계 확률보다 작다는 것을 알려 준다. $T$의 값이 $1$ 이상이라는 것은 아무것도 알려 주지 않는다. 판정은 $\varphi_p$의 값이 $1$보다 작은 집합이 하나라도 있는지를 묻기 때문이다.

$S \subseteq \Lambda_1$이므로 [[exponential-decay-below-criticality|임계점 아래의 지수 감소]]의 (1)을 $L = 2$로 쓰면 모든 자연수 $k$에서
$$
\theta_{2,2k}(0.285) \le 0.9747^{\,k-1}
$$
이다.
:::

:::exercise[두 칸짜리 정사각형을 건너는 확률]
1. $q = 1 - p$이고 $\alpha = 1 - q^2$일 때, $P_p(\mathrm{LR}(2, 2))$가 다음 세 수의 합임을 보여라.
   $$
   \begin{gathered}
   q^2\bigl(1 - (1 - p^2)^3\bigr), \\
   2pq\bigl(1 - (1 - \alpha^2)(1 - p^2)\bigr), \\
   p^2(1 - q^3)^2
   \end{gathered}
   $$
2. $P_{1/2}(\mathrm{LR}(2, 2))$를 구하라.
3. $P_{1/2}(\mathrm{LR}(3, 1))$을 구하라. 이 사건을 직접 세지 않는다.
:::

:::solution
**(1)** 가로 건너기에서 첫째 좌표가 $0$인 마지막 점부터 그 뒤에 처음으로 $2$가 되는 점까지 남겨도 가로 건너기이다. 이 부분의 가운데 점들은 첫째 좌표가 $1$이므로, 세로 변으로는 $\mathrm{v}_{1,1}$과 $\mathrm{v}_{1,2}$만 쓴다. 따라서 $\mathrm{LR}(2, 2)$는 이 두 변과 여섯 개의 가로 변 $\mathrm{h}_{i,j}$($i = 1, 2$, $j = 0, 1, 2$)로 정해진다. 두 세로 변의 상태로 나누고 [[bernoulli-percolation|베르누이 스며들기]]의 (2)를 쓴다.

- 둘 다 닫혀 있으면(확률 $q^2$) 세 줄 가운데 하나에서 가로 변 둘이 모두 열려 있어야 한다. 그 확률은 $1 - (1 - p^2)^3$이다.
- 하나만 열려 있으면(확률 $2pq$) 이어진 두 줄의 가운데 점은 한 점처럼 쓰인다. 이 두 줄로 건너려면 왼쪽의 두 변 가운데 적어도 하나와 오른쪽의 두 변 가운데 적어도 하나가 열려 있으면 되고, 그 확률은 $\alpha^2$이다. 나머지 한 줄로 건널 확률은 $p^2$이다. 두 방법은 다른 변을 쓰므로 적어도 하나로 건널 확률은 $1 - (1 - \alpha^2)(1 - p^2)$이다.
- 둘 다 열려 있으면(확률 $p^2$) 왼쪽 세 변 가운데 적어도 하나와 오른쪽 세 변 가운데 적어도 하나가 열려 있으면 된다. 그 확률은 $(1 - q^3)^2$이다.

**(2)** $p = \frac{1}{2}$이면 $\alpha = \frac{3}{4}$이고 세 괄호의 값은 차례로 $1 - \frac{27}{64} = \frac{37}{64}$, $1 - \frac{7}{16} \cdot \frac{3}{4} = \frac{43}{64}$, $\frac{49}{64}$이다. 따라서
$$
\begin{aligned}
&P_{1/2}(\mathrm{LR}(2, 2)) \\
&\quad = \frac{1}{4} \cdot \frac{37 + 2 \cdot 43 + 49}{64} \\
&\quad = \frac{43}{64}
\end{aligned}
$$
이다.

**(3)** [[rectangle-crossing-duality|직사각형 건너기의 쌍대성]]의 (2)를 $a = b = 2$, $p = \frac{1}{2}$로 쓰면 $P_{1/2}(\mathrm{LR}(2, 2)) + P_{1/2}(\mathrm{LR}(3, 1)) = 1$이다. 따라서 $P_{1/2}(\mathrm{LR}(3, 1)) = \frac{21}{64}$이다. 두 수는 [[self-dual-crossing-probability|자기쌍대인 직사각형과 임계 확률의 상한]]의 (2)와 (1)이 말하는 대로 $\frac{1}{2}$의 양쪽에 있다. $\mathrm{LR}(3, 1)$의 확률은 $\mathrm{LR}(2, 1)$의 확률 $\frac{1}{2}$ 이하여야 하고, 실제로 그렇다.
:::

:::exercise[작은 직사각형에서 가장 왼쪽의 경로]
$R = R(2, 2)$이고 $q = 1 - p$이다. $\Gamma_0$은 $(0, 0)$, $(0, 1)$, $(1, 1)$, $(1, 2)$를 차례로 지나는 세로 경로이다. $\mathcal{G}$를 "$\mathrm{TB}(2, 2)$가 일어나고 $\mathcal{E}(\omega) = A_{\Gamma_0}$이다"라는 사건이라 하자.

1. $A_{\Gamma_0}$을 구하라.
2. $\mathcal{G}$는 $\mathrm{v}_{0,1}$, $\mathrm{h}_{1,1}$, $\mathrm{v}_{1,2}$가 열려 있고 $\mathrm{v}_{0,2}$가 닫혀 있다는 사건과 같음을 증명하라.
3. $\mathcal{G}$가 일어나고 $\Gamma_0$의 어떤 점이 $R$ 안에서 첫째 좌표가 $2$인 점과 이어질 확률을 구하라. $p = \frac{1}{2}$일 때의 값은 얼마인가?
:::

:::solution
**(1)** 칸은 $0 \le i \le 3$, $1 \le j \le 2$인 $(i, j)$이다. $A = \{(0, 1), (0, 2), (1, 2)\}$로 두면 $A$의 칸과 나머지 칸을 가르는 벽은 $(0, 1)$과 $(1, 1)$ 사이의 $\mathrm{v}_{0,1}$, $(1, 1)$과 $(1, 2)$ 사이의 $\mathrm{h}_{1,1}$, $(1, 2)$와 $(2, 2)$ 사이의 $\mathrm{v}_{1,2}$이다. 이것은 $E(\Gamma_0)$이고, $A$는 첫째 좌표가 $0$인 칸을 모두 갖고 $3$인 칸을 갖지 않는다. [[leftmost-open-crossing|가장 왼쪽의 열린 건너기]]의 (2)에 의해 $A_{\Gamma_0} = A$이다.

**(2)** $\mathcal{G}$가 일어난다고 하자. 가장 왼쪽의 열린 건너기의 (4)에 의해 $\mathcal{W}(\mathcal{E}(\omega)) = \mathcal{W}(A) = E(\Gamma_0)$의 변은 어떤 열린 세로 경로의 변이므로 모두 열려 있다. $\mathrm{v}_{0,2}$도 열려 있다면 $(0, 0)$, $(0, 1)$, $(0, 2)$를 지나는 $P$가 열린 세로 경로이다. $\mathcal{W}(\{(0, 1), (0, 2)\}) = \{\mathrm{v}_{0,1}, \mathrm{v}_{0,2}\} = E(P)$이므로 $A_P = \{(0, 1), (0, 2)\}$이고, 같은 (4)에 의해 $\mathcal{E}(\omega) \subseteq A_P$이다. 그런데 $(1, 2) \in \mathcal{E}(\omega)$이므로 모순이다. 따라서 $\mathrm{v}_{0,2}$는 닫혀 있다.

거꾸로 세 변이 열려 있고 $\mathrm{v}_{0,2}$가 닫혀 있다고 하자. $\Gamma_0$이 열린 세로 경로이므로 $\mathrm{TB}(2, 2)$가 일어나고, (4)에 의해 $\mathcal{E}(\omega) \subseteq A$이다. 한편 $(0, 1)$과 $(0, 2)$는 $\mathcal{L}(\omega)$에 들고, 닫힌 벽 $\mathrm{v}_{0,2}$를 지나 $(1, 2)$도 든다. $\mathcal{U}(\omega)$의 칸은 $\mathcal{L}(\omega)$에 들지 않으므로 $A \subseteq \mathcal{L}(\omega) \subseteq \mathcal{E}(\omega)$이다. 따라서 $\mathcal{E}(\omega) = A$이다.

**(3)** (2)에 의해 $P_p(\mathcal{G}) = p^3q$이다. $\mathcal{G}$가 일어났다고 하자. 첫째 좌표가 $2$인 점으로 들어가는 변은 $\mathrm{h}_{2,0}$, $\mathrm{h}_{2,1}$, $\mathrm{h}_{2,2}$이다. $(1, 1)$과 $(1, 2)$는 $\Gamma_0$의 점이므로 $\mathrm{h}_{2,1}$이나 $\mathrm{h}_{2,2}$가 열려 있으면 이어진다. 둘 다 닫혀 있으면 $\mathrm{h}_{2,0}$이 열려 있고 $(1, 0)$이 $\Gamma_0$과 이어져야 한다. $(1, 0)$에 붙은 나머지 변은 $\Gamma_0$의 점 $(0, 0)$, $(1, 1)$로 가는 $\mathrm{h}_{1,0}$과 $\mathrm{v}_{1,1}$이므로, 둘 가운데 적어도 하나가 열려 있으면 되고 그 확률은 $1 - q^2$이다. 이 다섯 변은 (2)의 네 변과 다르므로 [[bernoulli-percolation|베르누이 스며들기]]의 (2)에 의해 구하는 확률은
$$
p^3q\,\bigl(1 - q^2(1 - (1 - q^2)p)\bigr)
$$
이다. $p = \frac{1}{2}$이면 $\frac{1}{16}\bigl(1 - \frac{1}{4} \cdot \frac{5}{8}\bigr) = \frac{1}{16} \cdot \frac{27}{32} = \frac{27}{512}$이다. $\mathcal{G}$가 일어나는지 볼 때 $\Gamma_0$의 오른쪽 변을 하나도 보지 않았기 때문에 두 확률을 곱할 수 있었다.
:::

:::exercise[이어지는 점의 평균 개수]
$d$는 자연수이고 $0 \le p \le 1$이다. 상자마다의 합
$$
T_n(p) = \sum_{x \in \Lambda_n} P_p(0 \leftrightarrow x)
$$
을 생각하자. $\{T_n(p) : n \ge 0\}$이 위로 유계인 것은 정확히 $p < p_c(d)$일 때임을 증명하라.
:::

:::solution
**$p < p_c(d)$인 경우.** [[percolation-mean-field-lower-bound|임계점 위의 하한과 두 임계점의 일치]]의 (3)에 의해 모든 자연수 $n$에서 $\theta_{d,n}(p) \le \exp(-cn)$인 양수 $c$가 있다. $n \ge 1$이고 $x \in S_n$이라 하자. $x$는 $\Lambda_{n-1}$에 들지 않으므로 [[bernoulli-percolation|베르누이 스며들기]]의 (5)의 (i)에 의해 $0 \leftrightarrow x$이면 $0 \leftrightarrow S_n$이다. 따라서 $P_p(0 \leftrightarrow x) \le \theta_{d,n}(p) \le \exp(-cn)$이다. $|S_n| \le |\Lambda_n| = (2n + 1)^d$이므로
$$
\begin{aligned}
&\sum_{x \in S_n} P_p(0 \leftrightarrow x) \\
&\quad \le (2n + 1)^d\exp(-cn)
\end{aligned}
$$
이다. 오른쪽을 $a_n$이라 하면 $\frac{a_{n+1}}{a_n} = \bigl(\frac{2n + 3}{2n + 1}\bigr)^d\exp(-c)$는 $\exp(-c) < 1$로 수렴하므로, [[ratio-test-for-series|급수의 비 판정법]]의 (2)에 의해 $(a_n)$의 급수는 수렴한다. $\Lambda_n$은 $S_0, \dots, S_n$의 서로소인 합집합이고 $P_p(0 \leftrightarrow 0) = 1$이므로 모든 $n$에서 $T_n(p) \le 1 + \sum_{k=1}^{\infty} a_k$이다.

**$p \ge p_c(d)$인 경우.** $p_c = p_c(d)$라 하자. $\Lambda_m$ 안에서 $0$과 $x$가 이어진다는 사건은 유한 개의 변으로 정해지는 증가사건이다. [[percolation-probability-and-critical-point|스며들 확률과 임계점]]의 (1)에 의해 그 확률은 $p_c$에서보다 $p$에서 작지 않고, $m$을 $\infty$로 보내면 베르누이 스며들기의 (5)의 (iii)에 의해 $P_{p_c}(0 \leftrightarrow x) \le P_p(0 \leftrightarrow x)$이다. 따라서 임계점 위의 하한과 두 임계점의 일치의 (4)에 의해
$$
T_n(p) \ge T_n(p_c) \ge \frac{n + 1}{2d}
$$
이고, 이것은 위로 유계가 아니다.

임계 확률에서 $\theta_d$의 값이 무엇인지 몰라도 이 합이 유계가 아니라는 것은 안다. $d = 2$이면 [[harris-kesten-theorem|해리스–케스텐 정리]]에 의해 $\theta_2\bigl(\frac{1}{2}\bigr) = 0$인데도 $T_n\bigl(\frac{1}{2}\bigr) \ge \frac{n + 1}{4}$이다.
:::

:::exercise[건너는 확률이 가팔라진다]
$f_n(p) = P_p(\mathrm{LR}(n + 1, n))$이라 하자($n \ge 1$).

1. $n$이 $\infty$로 갈 때 $f_n(p)$는 $p < \frac{1}{2}$이면 $0$으로, $p > \frac{1}{2}$이면 $1$로 수렴함을 증명하라. $f_n\bigl(\frac{1}{2}\bigr)$은 얼마인가?
2. $0 < \varepsilon < \frac{1}{2}$이라 하자. 충분히 큰 모든 $n$에 대하여, $|p - \frac{1}{2}| < \varepsilon$이면서 $\mathrm{LR}(n + 1, n)$에 결정적인 변의 평균 개수가 $\frac{1}{4\varepsilon}$ 이상인 $p$가 있음을 증명하라.
:::

:::solution
**(1)** $p < \frac{1}{2}$이라 하자. $\mathrm{LR}(n + 1, n)$이 일어나면 $0 \le j \le n$인 어떤 $j$에 대하여 $x = (0, j)$가 첫째 좌표가 $n + 1$인 점과 이어진다. 그런 점은 $x + \Lambda_n$에 들지 않으므로 [[bernoulli-percolation|베르누이 스며들기]]의 (5)의 (i)에 의해 $x \leftrightarrow x + S_{n+1}$이고, 그 (3)에 의해 이 확률은 $\theta_{2,n+1}(p)$이다. [[harris-kesten-theorem|해리스–케스텐 정리]]의 (3)의 양수 $c$를 쓰면
$$
f_n(p) \le (n + 1)\exp(-c(n + 1))
$$
이고, 오른쪽은 $0$으로 수렴한다.

[[rectangle-crossing-duality|직사각형 건너기의 쌍대성]]의 (2)를 $a = n + 1$, $b = n$으로 쓰면
$$
f_n(p) + f_n(1 - p) = 1
$$
이다. $p > \frac{1}{2}$이면 $1 - p < \frac{1}{2}$이므로 $f_n(1 - p)$가 $0$으로 가고 $f_n(p)$는 $1$로 수렴한다. $p = \frac{1}{2}$을 넣으면 모든 $n$에서 $f_n\bigl(\frac{1}{2}\bigr) = \frac{1}{2}$이다.

**(2)** (1)에 의해 충분히 큰 모든 $n$에서 $f_n\bigl(\frac{1}{2} + \varepsilon\bigr) - f_n\bigl(\frac{1}{2} - \varepsilon\bigr) \ge \frac{1}{2}$이다. $f_n$은 베르누이 스며들기의 (1)에 의해 다항함수의 제한이므로 [[mean-value-theorem|평균값 정리]]를 쓸 수 있고,
$$
f_n'(p) \ge \frac{1}{2} \cdot \frac{1}{2\varepsilon} = \frac{1}{4\varepsilon}
$$
이며 $|p - \frac{1}{2}| < \varepsilon$인 $p$가 있다. $\mathrm{LR}(n + 1, n)$은 유한 개의 변으로 정해지는 증가사건이므로 [[russo-formula|러소 공식]]의 (2)에 의해 $f_n'(p)$는 변마다 결정적일 확률을 더한 것, 곧 결정적인 변의 평균 개수이다.

$\varepsilon$을 작게 잡으면 $\frac{1}{4\varepsilon}$은 얼마든지 크다. 그러므로 $\frac{1}{2}$의 어떤 근방을 잡아도, 그 근방에서 결정적인 변의 평균 개수의 상한은 $n$이 커질 때 유계로 남지 않는다.
:::

:::exercise[가늘고 긴 직사각형]
$a$는 자연수이고 $b$는 $0$ 이상인 정수이다.

1. $p > \frac{1}{2}$이라 하자. $p$만으로 정해지는 양수 $c$가 있어 $a \ge 1$, $b \ge 0$인 모든 $a$, $b$에서
   $$
   \begin{aligned}
   &P_p(\mathrm{LR}(a, b)) \\
   &\quad \ge 1 - a\exp(-c(b + 1))
   \end{aligned}
   $$
   임을 증명하라. $b + 1 \ge \frac{2}{c}\ln a$이면 건너지 못할 확률은 얼마 이하인가?
2. $p < \frac{1}{2}$이라 하자. 양수 $c$가 있어, $b + 1 \le \exp\bigl(\frac{ca}{2}\bigr)$이면 $P_p(\mathrm{LR}(a, b)) \le \exp\bigl(-\frac{ca}{2}\bigr)$임을 증명하라.
3. 길이가 $a$인 직사각형을 가로로 건너는 데 필요한 높이를 두 경우에 견주어 말하라.
:::

:::solution
먼저 $p' < \frac{1}{2}$이고 $c$가 [[harris-kesten-theorem|해리스–케스텐 정리]]의 (3)이 $p'$에 주는 양수이면, 자연수 $k$와 $0$ 이상인 정수 $l$에 대하여
$$
\begin{aligned}
&P_{p'}(\mathrm{LR}(k, l)) \\
&\quad \le (l + 1)\exp(-ck)
\end{aligned}
$$
임을 보인다. 이것을 처음 부등식이라 부르자. 가로 건너기가 있으면 $l + 1$개의 점 $(0, j)$ 가운데 하나가 첫째 좌표가 $k$인 점과 이어진다. 그런 점은 $(0, j) + \Lambda_{k-1}$에 들지 않으므로 [[bernoulli-percolation|베르누이 스며들기]]의 (5)의 (i)에 의해 $(0, j)$는 $(0, j) + S_k$와 이어지고, 그 (3)에 의해 확률은 $\theta_{2,k}(p') \le \exp(-ck)$이다. 확률을 더하면 처음 부등식이다.

**(1)** $p' = 1 - p < \frac{1}{2}$에 대한 $c$를 쓴다. [[rectangle-crossing-duality|직사각형 건너기의 쌍대성]]의 (2)와 $k = b + 1$, $l = a - 1$로 둔 처음 부등식에 의해
$$
\begin{aligned}
&P_p(\mathrm{LR}(a, b)) \\
&\quad = 1 - P_{1-p}(\mathrm{LR}(b + 1, a - 1)) \\
&\quad \ge 1 - a\exp(-c(b + 1))
\end{aligned}
$$
이다. $b + 1 \ge \frac{2}{c}\ln a$이면 $\exp(-c(b + 1)) \le a^{-2}$이므로 건너지 못할 확률은 $\frac{1}{a}$ 이하이다.

**(2)** $p' = p$에 대한 $c$를 쓰고 처음 부등식에서 $k = a$, $l = b$로 두면
$$
\begin{aligned}
P_p(\mathrm{LR}(a, b)) &\le (b + 1)\exp(-ca) \\
&\le \exp\bigl(-\tfrac{ca}{2}\bigr)
\end{aligned}
$$
이다.

**(3)** $p > \frac{1}{2}$이면 높이가 $\ln a$에 비례하는 만큼만 되어도 길이 $a$를 건널 확률이 $1$에 가깝다. $p < \frac{1}{2}$이면 높이를 $a$의 지수함수만큼 크게 해도 비례상수가 작으면 건널 확률이 $0$에 가깝다. 한편 $p = \frac{1}{2}$이면 [[crossing-long-rectangles|긴 직사각형을 건너는 확률]]의 (3)에 의해, 길이가 $3n$이고 높이가 $2n$인 직사각형을 건널 확률이 모든 자연수 $n$에서 $2^{-7}$ 이상이다. 임계 확률에서는 길이와 높이가 같은 비율로 커진다.
:::

:::exercise[변을 바꾸면 임계 확률도 바뀐다]
$k$는 자연수이다. 평면 격자의 변 $\{x, y\}$마다 그 변을 없애고, $x$와 $y$를 새 점 $k - 1$개를 지나는 길이 $k$인 경로로 잇는다. 새 점은 변마다 따로 둔다. 이렇게 얻은 바탕 그래프에서 변이 저마다 확률 $p$로 열릴 때 $0$이 무한 덩어리에 들 확률을 $\theta'(p)$라 하자.

1. $\theta'(p) = \theta_2(p^k)$임을 증명하라.
2. $\theta'(p) > 0$인 $p$를 모두 구하라.
3. 변 $\{x, y\}$마다 길이가 $2$인 경로를 하나가 아니라 둘씩 두면(새 점은 경로마다 따로 둔다) $0$이 무한 덩어리에 들 확률이 양수인 것은 언제인가?
:::

:::solution
새 그래프의 배열 $\omega$에 대하여, 평면 격자의 변 $e$를 바꾼 경로의 변 $k$개가 모두 열려 있으면 $\eta(e) = 1$, 아니면 $\eta(e) = 0$으로 두어 평면 격자의 배열 $\eta$를 정한다.

**(1)** $\mathcal{A}_n$을 $\eta$에서 $0$이 $\Lambda_n$ 안에서 $S_n$과 이어진다는 사건이라 하자. 평면 격자의 서로 다른 변을 바꾼 경로는 변을 함께 쓰지 않으므로, [[bernoulli-percolation|베르누이 스며들기]]의 (2)에 의해 변의 유한집합 $F$ 위에서 $\eta$가 정해진 값 $u$를 가질 확률은 $o(u)$를 $u$의 값이 $1$인 변의 개수라 할 때
$$
(p^k)^{o(u)}(1 - p^k)^{|F| - o(u)}
$$
이다. 그 (1)에 의해 이것은 변이 열릴 확률이 $p^k$인 평면 격자에서의 확률과 같다. 따라서 $\mathcal{A}_n$의 확률은 $\theta_{2,n}(p^k)$이다.

새 그래프에서 $0$의 덩어리가 무한집합인 것은 정확히 $\eta$에서 $0$의 덩어리가 무한집합일 때이다. 실제로 새 점은 이웃이 둘뿐이므로, $\omega$에서 $0$으로부터 $\mathbb{Z}^2$의 점으로 가는 열린 경로는 바꾼 경로들을 통째로 이어 간 것이다. 그러므로 $\omega$에서 $0$과 이어지는 $\mathbb{Z}^2$의 점의 집합은 $\eta$에서 $0$의 덩어리와 같다. 이것이 유한집합이면, $\omega$에서 $0$과 이어지는 새 점은 이 유한 개의 점에 붙은 변을 바꾼 경로 위에만 있으므로 역시 유한 개이다.

베르누이 스며들기의 (5)의 (ii)에 의해 $\eta$에서 $0$의 덩어리가 무한집합이라는 사건은 줄어드는 사건 $\mathcal{A}_n$들의 교집합이다. [[events-with-determined-probability|확률이 정해지는 사건]]의 (3)의 (ii)에 의해
$$
\begin{aligned}
\theta'(p) &= \lim_{n \to \infty} \theta_{2,n}(p^k) \\
&= \theta_2(p^k)
\end{aligned}
$$
이다.

**(2)** [[harris-kesten-theorem|해리스–케스텐 정리]]의 (1)과 (3)에 의해 $\theta_2(s) > 0$인 것은 정확히 $s > \frac{1}{2}$일 때이다. 따라서 $\theta'(p) > 0$인 것은 정확히 $p > 2^{-1/k}$일 때이다. $k = 1$이면 $\frac{1}{2}$이고 $k = 2$이면 $\frac{1}{\sqrt{2}}$이며, $k$가 커지면 이 값은 $1$로 간다.

**(3)** 이번에는 두 경로 가운데 적어도 하나의 변이 모두 열려 있을 때 $\eta(e) = 1$로 둔다. 그 확률은 $1 - (1 - p^2)^2$이다. 새 점의 이웃은 여전히 둘뿐이고 점마다 붙은 새 경로는 유한 개이므로 (1)의 논증이 그대로 통하고, 구하는 확률은 $\theta_2\bigl(1 - (1 - p^2)^2\bigr)$이다. 이것이 양수인 것은 정확히 $(1 - p^2)^2 < \frac{1}{2}$일 때, 곧
$$
p > \sqrt{1 - \frac{1}{\sqrt{2}}}
$$
일 때이다. 오른쪽은 약 $0.541$이다. 이 그래프들도 평면에 그릴 수 있지만 경계가 되는 확률은 $\frac{1}{2}$이 아니다. $\frac{1}{2}$이라는 값은 평면이라는 것만이 아니라 격자가 자신과 쌍대라는 데서 나온다.
:::
