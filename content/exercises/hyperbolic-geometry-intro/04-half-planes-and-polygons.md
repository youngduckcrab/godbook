---
written_by: Claude
status: reviewed
sources:
  - ref: martelli-geometric-topology
    loc: "2.4.3 Convex combinations, p.70"
  - ref: petrunin-euclidean-plane
    loc: "13 Geometry of the h-plane, A The angle of parallelism, 13.4 Exercise, p.105; 8 Triangle geometry, C Medians and centroid, 8.6 Theorem, p.60"
added: 2026-12-24
---

:::exercise[한 점에서 만나는 세 직선]
세 쌍곡 직선 $|z| = 5$, $\Bigl|z - \dfrac{25}{3}\Bigr| = \dfrac{20}{3}$, $\operatorname{Re} z = 3$을 차례로 $L_1$, $L_2$, $L_3$이라 하자.

1. 세 직선의 정규화된 계수 $n_1$, $n_2$, $n_3$을 하나씩 구하고, 세 직선이 모두 $P = 3 + 4i$를 지남을 확인하라.
2. 두 직선씩 이루는 각 가운데 $\dfrac{\pi}{2}$ 이하인 것을 구하라.
3. $z = 5i$에서 $L_2$와 $L_3$까지의 쌍곡 거리를 구하라.
4. $L_2$의 점 가운데 $5i$에서 가장 가까운 것이 $P$임을 보여라.
:::

:::solution
**(1)** 반지름이 $R$이고 중심이 $m$인 반원의 계수 $(1, -2m, m^2 - R^2)$은 $b^2 - 4ac = 4R^2$이므로 $2R$로 나누면 정규화된다. $\tfrac{625}{9} - \tfrac{400}{9} = 25$이므로
$$
\begin{aligned}
n_1 &= \Bigl(\frac{1}{10}, 0, -\frac{5}{2}\Bigr), \\
n_2 &= \Bigl(\frac{3}{40}, -\frac{5}{4}, \frac{15}{8}\Bigr), \\
n_3 &= (0, 1, -3)
\end{aligned}
$$
이다. $|P| = 5$, $\operatorname{Re} P = 3$이고 $\tfrac{3}{40} \cdot 25 - \tfrac{5}{4} \cdot 3 + \tfrac{15}{8} = 0$이므로 세 직선은 모두 $P$를 지난다.

**(2)** [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]]의 (7)의 식으로
$$
\begin{aligned}
\langle n_1, n_2 \rangle &= -2 \cdot \frac{1}{10} \cdot \frac{15}{8} \\
&\quad + 2 \cdot \frac{3}{40} \cdot \frac{5}{2} = 0, \\
\langle n_1, n_3 \rangle &= 2 \cdot \frac{1}{10} \cdot 3 = \frac{3}{5}, \\
\langle n_2, n_3 \rangle &= -\frac{5}{4} + 2 \cdot \frac{3}{40} \cdot 3 \\
&= -\frac{4}{5}
\end{aligned}
$$
이다. 같은 (7)의 (ii)에 의해 만나는 두 직선이 이루는 각 하나가 $\arccos(-\langle n, n' \rangle)$이고, [[hyperbolic-angle|쌍곡 각]]의 (8)에 의해 다른 하나는 $\pi$에서 이것을 뺀 $\arccos\langle n, n' \rangle$이다. 그러므로 $L_1$과 $L_2$는 수직이고, $L_1$과 $L_3$은 $\arccos\tfrac{3}{5}$, $L_2$와 $L_3$은 $\arccos\tfrac{4}{5}$이다. 뒤의 두 각의 합은 $\tfrac{\pi}{2}$이다.

**(3)** 쌍곡 직선의 두 쪽의 (5)에 의해 거리의 쌍곡사인은 $|f_n(z)|$이다.
$$
\begin{aligned}
f_{n_2}(5i) &= \frac{1}{5}\Bigl(\frac{3 \cdot 25}{40} + \frac{15}{8}\Bigr) = \frac{3}{4}, \\
f_{n_3}(5i) &= -\frac{3}{5}
\end{aligned}
$$
이므로 $\operatorname{dist}(5i, L_2) = \operatorname{arsinh}\tfrac{3}{4} = \ln 2$이고
$$
\begin{aligned}
\operatorname{dist}(5i, L_3) &= \operatorname{arsinh}\frac{3}{5} \\
&= \ln\frac{3 + \sqrt{34}}{5}
\end{aligned}
$$
이다.

**(4)** [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (1)에 의해 $\cosh d_{\mathfrak{H}}(5i, P) = 1 + \tfrac{9 + 1}{40} = \tfrac{5}{4}$이므로 $d_{\mathfrak{H}}(5i, P) = \ln 2$이다. $P \in L_2$이고 이 값은 (3)의 최솟값과 같다. 쌍곡 직선의 두 쪽의 (5)에 의해 최솟값을 주는 점은 하나뿐이므로 그것은 $P$이다.
:::

:::exercise[다섯째 점의 높이]
$t$가 $\dfrac{1}{2}$이 아닌 양의 실수이고
$$
\begin{gathered}
P_1 = \frac{i}{2}, \quad P_2 = 1 + i, \\
P_3 = 1 + 2i, \quad P_4 = ti, \\
P_5 = -1 + i
\end{gathered}
$$
라 하자.

1. 다섯 점의 $\operatorname{Kl}$에 의한 상을 구하라.
2. $P_1, \dots, P_5$가 볼록한 꼭짓점 열인 것은 정확히 $t > \sqrt{\dfrac{7}{2}}$일 때임을 보여라.
3. $\dfrac{1}{2} < t \le \sqrt{\dfrac{7}{2}}$이면 다섯 점의 쌍곡 볼록 껍질이 $P_4$를 뺀 네 점의 쌍곡 볼록 껍질과 같음을 보여라.
:::

:::solution
**(1)** $s = \dfrac{t^2 - 1}{t^2 + 1}$로 두면 상은 차례로
$$
\begin{gathered}
\Bigl(0, -\frac{3}{5}\Bigr), \quad \Bigl(\frac{2}{3}, \frac{1}{3}\Bigr), \\
\Bigl(\frac{1}{3}, \frac{2}{3}\Bigr), \quad (0, s), \\
\Bigl(-\frac{2}{3}, \frac{1}{3}\Bigr)
\end{gathered}
$$
이다. $-1 < s < 1$이고 $s$는 $t$와 함께 순증가한다. $t \ne \tfrac{1}{2}$이므로 $s \ne -\tfrac{3}{5}$이다.

**(2)** [[klein-model|클라인 모형]]의 (2)의 (iii)에 의해, 두 점이 쌍곡 직선의 같은 열린 쪽에 있는지는 상이 해당하는 유클리드 직선의 같은 쪽에 있는지로 알 수 있다. 이웃한 두 상을 지나는 다섯 유클리드 직선은 다음과 같다.
$$
\begin{aligned}
P_1P_2 &: x_2 = \tfrac{7}{5}x_1 - \tfrac{3}{5}, \\
P_2P_3 &: x_1 + x_2 = 1, \\
P_3P_4 &: x_2 = s + (2 - 3s)x_1, \\
P_4P_5 &: x_2 = s + \tfrac{3s - 1}{2}x_1, \\
P_5P_1 &: x_2 = -\tfrac{7}{5}x_1 - \tfrac{3}{5}
\end{aligned}
$$

$P_3P_4$에서, $P_5$가 직선의 아래쪽에 있는 것은 $\tfrac{1}{3} < s - \tfrac{2}{3}(2 - 3s)$, 곧 $s > \tfrac{5}{9}$일 때이다. $P_2$가 아래쪽에 있는 것은 $\tfrac{1}{3} < s + \tfrac{2}{3}(2 - 3s) = \tfrac{4}{3} - s$, 곧 $s < 1$일 때이므로 언제나 그렇다. 따라서 열이 볼록하면 $s > \tfrac{5}{9}$이다.

거꾸로 $s > \tfrac{5}{9}$라 하자. $P_3P_4$에서는 $P_1$도 $-\tfrac{3}{5} < s$이므로 아래쪽에 있어, 나머지 세 점이 모두 같은 쪽에 있다. $P_4P_5$에서 $P_1$, $P_2$, $P_3$이 아래쪽에 있는 것은 차례로
$$
\begin{gathered}
-\frac{3}{5} < s, \quad \frac{1}{3} < 2s - \frac{1}{3}, \\
\frac{2}{3} < \frac{9s - 1}{6}
\end{gathered}
$$
이고, 셋째가 $s > \tfrac{5}{9}$이므로 모두 성립한다. $P_1P_2$에서는 $P_3$, $P_4$, $P_5$가 위쪽에 있다. $P_3$에서는 $\tfrac{2}{3} > -\tfrac{2}{15}$, $P_4$에서는 $s > -\tfrac{3}{5}$, $P_5$에서는 $\tfrac{1}{3} > -\tfrac{23}{15}$이기 때문이다. $P_2P_3$에서는 나머지 세 점의 $x_1 + x_2$가 $-\tfrac{3}{5}$, $s$, $-\tfrac{1}{3}$으로 모두 $1$보다 작다. $P_5P_1$에서는 $P_2$, $P_3$, $P_4$가 위쪽에 있다. 직선의 값이 차례로 $-\tfrac{23}{15}$, $-\tfrac{16}{15}$, $-\tfrac{3}{5}$이기 때문이다. 그러므로 열은 볼록한 꼭짓점 열이다.

$s > \tfrac{5}{9}$는 $9(t^2 - 1) > 5(t^2 + 1)$, 곧 $t^2 > \tfrac{7}{2}$이다.

**(3)** $u = \sqrt{\tfrac{7}{2}}\,i$로 두면 $\operatorname{Kl}(u) = \bigl(0, \tfrac{5}{9}\bigr)$이고, 이것은
$$
\frac{2}{3}\Bigl(\frac{1}{3}, \frac{2}{3}\Bigr) + \frac{1}{3}\Bigl(-\frac{2}{3}, \frac{1}{3}\Bigr)
$$
이므로 클라인 모형의 (2)의 (iv)에 의해 $u \in [P_3, P_5]_{\mathfrak{H}}$이다. 네 점의 쌍곡 볼록 껍질을 $S$라 하면 $u \in S$이고, $P_1 \in S$이므로 $[P_1, u]_{\mathfrak{H}} \subseteq S$이다. $\tfrac{1}{2} < t \le \sqrt{\tfrac{7}{2}}$이면 $P_4 = ti$는 이 쌍곡 선분의 점이므로 $P_4 \in S$이다. $S$는 다섯 점을 모두 원소로 갖는 쌍곡 볼록집합이므로 다섯 점의 껍질을 포함하고, 거꾸로의 포함은 점이 더 많다는 데에서 나온다.
:::

:::exercise[실수부와 허수부로 정한 세 집합]
다음 세 집합이 쌍곡 볼록인지 판정하고 까닭을 밝혀라.

1. $S_1 = \{z \in \mathfrak{H} : |\operatorname{Re} z| \le \operatorname{Im} z\}$
2. $S_2 = \{z \in \mathfrak{H} : \operatorname{Im} z \ge 1\}$
3. $S_3 = \{z \in \mathfrak{H} : \operatorname{Re} z \ge \operatorname{Im} z\}$
:::

:::solution
$x = \operatorname{Kl}(z)$로 쓰자. [[klein-model|클라인 모형]]의 (1)에 의해
$$
\begin{gathered}
x_1 = \frac{2\operatorname{Re} z}{|z|^2 + 1}, \\
\sqrt{1 - \lVert x \rVert^2} = \frac{2\operatorname{Im} z}{|z|^2 + 1}
\end{gathered}
$$
이고, 역함수의 식에서 $\operatorname{Im} z = \dfrac{\sqrt{1 - \lVert x \rVert^2}}{1 - x_2}$이다. [[hyperbolically-convex-set|쌍곡 볼록집합]]의 (1)에 의해 상이 $\mathbb{R}^2$의 볼록집합인지 보면 된다. 열린 공 $B(0_{\mathbb{R}^2}, 1)$은 볼록하고 두 볼록집합의 교집합은 볼록하다.

**(1)** 쌍곡 볼록이다. $|\operatorname{Re} z| \le \operatorname{Im} z$는 $x_1^2 \le 1 - \lVert x \rVert^2$, 곧 $2x_1^2 + x_2^2 \le 1$과 같은 말이다. 이 부등식은 벡터 $(\sqrt{2}\,x_1, x_2)$의 노름이 $1$ 이하라는 말이고, $x$를 이 벡터로 보내는 함수는 선형이므로 노름의 삼각부등식에 의해 이런 $x$ 전체의 집합은 볼록하다. $\operatorname{Kl}(S_1)$은 이 집합과 열린 공의 교집합이다.

**(2)** 쌍곡 볼록이다. $\operatorname{Im} z \ge 1$은 $1 - x_1^2 - x_2^2 \ge (1 - x_2)^2$, 곧
$$
x_1^2 + 2\Bigl(x_2 - \frac{1}{2}\Bigr)^2 \le \frac{1}{2}
$$
과 같은 말이다. 이것은 $\bigl(x_1, \sqrt{2}\,(x_2 - \tfrac{1}{2})\bigr)$의 노름이 $\tfrac{1}{\sqrt{2}}$ 이하라는 말이므로, (1)과 같은 까닭으로 이런 $x$ 전체의 집합은 볼록하다.

**(3)** 쌍곡 볼록이 아니다. $z = 1 + i$와 $w = 4 + 4i$는 $S_3$의 점이다. [[hyperbolic-line|쌍곡 직선]]의 (3)이 주는 계수는 $(-3, 30, -24)$이므로 두 점을 지나는 쌍곡 직선은 $|z|^2 - 10\operatorname{Re} z + 8 = 0$이다. $u = \tfrac{8}{5} + \tfrac{2\sqrt{34}}{5}i$는 $|u|^2 = \tfrac{64 + 136}{25} = 8$이므로 이 직선의 점이다. 또
$$
\begin{aligned}
\cosh d_{\mathfrak{H}}(z, u) &= \frac{10 - \frac{16}{5}}{\frac{4}{5}\sqrt{34}} \\
&= \frac{\sqrt{34}}{4}, \\
\cosh d_{\mathfrak{H}}(w, u) &= \frac{40 - \frac{64}{5}}{\frac{16}{5}\sqrt{34}} \\
&= \frac{\sqrt{34}}{4}, \\
\cosh d_{\mathfrak{H}}(z, w) &= 1 + \frac{18}{8} = \frac{13}{4}
\end{aligned}
$$
이고 $2 \cdot \tfrac{34}{16} - 1 = \tfrac{13}{4}$이므로 $d_{\mathfrak{H}}(z, u) = d_{\mathfrak{H}}(u, w) = \tfrac{1}{2}d_{\mathfrak{H}}(z, w)$이다. 곧 $u$는 $z$와 $w$의 쌍곡 중점이고 $[z, w]_{\mathfrak{H}}$에 든다. 그러나 $\operatorname{Im} u = \tfrac{2\sqrt{34}}{5} > \tfrac{8}{5} = \operatorname{Re} u$이므로 $u \notin S_3$이다. $S_3$은 $\mathbb{R}^2$에서 보면 볼록하지만 쌍곡 볼록은 아니다.
:::

:::exercise[오각형의 이웃한 세 꼭짓점]
$P_1, \dots, P_5$가 볼록한 꼭짓점 열이고 그 다각형의 각의 결손을 $\delta$라 하자. 첨자는 법 $5$로 읽고, 쌍곡 삼각형 $P_{i-1}P_iP_{i+1}$의 각의 결손을 $e_i$로 쓴다.

1. 모든 $i$에서 $e_i + e_{i+2} < \delta$임을 보여라.
2. $e_1 + e_2 + e_3 + e_4 + e_5 < \dfrac{5\delta}{2}$임을 보여라.
3. $e_i < \dfrac{\delta}{2}$인 $i$가 적어도 셋 있음을 보여라.
4. 꼭짓점이 $4$개인 볼록한 꼭짓점 열에서 $e_1 + e_3$과 $e_2 + e_4$는 각의 결손 $\delta$와 어떤 관계인가?
:::

:::solution
**(1)** [[hyperbolic-polygon|쌍곡 볼록 다각형]]의 (4)의 (ii)에 의해 첨자를 돌려도 볼록한 꼭짓점 열이고 다각형은 같으므로 $i = 2$인 경우만 보이면 된다. 대각선 $[P_1, P_3]_{\mathfrak{H}}$로 자르면 쌍곡 볼록 다각형의 (6)의 (ii)에 의해 $P_1, P_2, P_3$과 $P_1, P_3, P_4, P_5$가 볼록한 꼭짓점 열이다. [[angles-of-a-hyperbolic-polygon|쌍곡 볼록 다각형의 각]]의 (4)의 (ii)에 의해 $\delta = e_2 + \delta'$이고, $\delta'$은 뒤의 열의 다각형의 각의 결손이다. 뒤의 열을 $P_3, P_4, P_5, P_1$로 돌리고 대각선 $[P_3, P_5]_{\mathfrak{H}}$로 자르면 같은 까닭으로 $\delta' = e_4 + \delta''$이고, $\delta''$은 쌍곡 삼각형 $P_3P_5P_1$의 각의 결손이다. $\delta'' > 0$이므로 $e_2 + e_4 < \delta$이다.

**(2)** (1)의 다섯 부등식을 모두 더하면 왼쪽에는 각 $e_i$가 두 번씩 나오므로 $2(e_1 + \dots + e_5) < 5\delta$이다.

**(3)** $e_i \ge \tfrac{\delta}{2}$인 첨자 $i$ 전체의 집합을 $I$라 하자. (1)에 의해 $i$와 $i + 2$가 함께 $I$에 들 수 없다. 첨자가 셋 이상 $I$에 든다고 하자. 다섯 첨자를
$$
1, \ 3, \ 5, \ 2, \ 4
$$
의 차례로 둥글게 늘어놓으면 이웃한 둘은 법 $5$로 $2$만큼 차이가 난다. 다섯 자리의 둥근 줄에서 서로 이웃하지 않는 자리는 많아야 둘이므로 모순이다. 따라서 $I$의 원소는 많아야 둘이고, 나머지 셋 이상의 첨자에서 $e_i < \tfrac{\delta}{2}$이다.

**(4)** 둘 다 $\delta$와 같다. 대각선 $[P_1, P_3]_{\mathfrak{H}}$로 자르면 두 조각은 쌍곡 삼각형 $P_1P_2P_3$과 $P_1P_3P_4$이고, 이것의 각의 결손은 $e_2$와 $e_4$이다. 대각선 $[P_2, P_4]_{\mathfrak{H}}$로 자르면 같은 까닭으로 $e_1 + e_3 = \delta$이다. 꼭짓점이 $5$개일 때 부등호가 생기는 것은 가운데에 삼각형 하나가 더 남기 때문이다.
:::

:::exercise[쌍곡 삼각형의 세 중선]
$PQR$가 쌍곡 삼각형이고 $x = \operatorname{Hb}(P)$, $y = \operatorname{Hb}(Q)$, $w = \operatorname{Hb}(R)$이라 하자.

1. $s$, $t$가 양의 실수이고 $v = sx + ty$이면 $\operatorname{lor}(v, v) < 0$임을 보여라. 또 $\operatorname{Hb}(Z) = \dfrac{v}{\sqrt{-\operatorname{lor}(v, v)}}$인 $Z \in \mathfrak{H}$가 정확히 하나 있고 $Z \in [P, Q]_{\mathfrak{H}}$임을 보여라.
2. (1)의 $Z$에서 $s\sinh d_{\mathfrak{H}}(P, Z) = t\sinh d_{\mathfrak{H}}(Z, Q)$임을 보이고, $s = t$이면 $Z$가 $P$와 $Q$의 쌍곡 중점임을 보여라.
3. 꼭짓점과 맞은편 변의 쌍곡 중점을 잇는 세 쌍곡 선분이 모두 지나는 점 $G$가 정확히 하나 있음을 보여라.
4. $M$이 $P$와 $Q$의 쌍곡 중점이고 $c = d_{\mathfrak{H}}(P, Q)$이면 다음이 성립함을 보여라.
   $$
   \begin{aligned}
   &\sinh d_{\mathfrak{H}}(R, G) \\
   &\quad = 2\cosh\frac{c}{2}\,\sinh d_{\mathfrak{H}}(G, M)
   \end{aligned}
   $$
:::

:::solution
**(1)** $c = d_{\mathfrak{H}}(P, Q)$라 하면 [[hyperboloid-model|쌍곡면 모형]]의 (2)에 의해 $\operatorname{lor}(x, y) = -\cosh c$이므로
$$
\begin{aligned}
&-\operatorname{lor}(v, v) \\
&\quad = s^2 + t^2 + 2st\cosh c > 0
\end{aligned}
$$
이다. 이 값의 양의 제곱근을 $k$라 하자. $\operatorname{lor}(v/k, v/k) = -1$이고 $v/k$의 셋째 좌표는 양수이므로 $v/k \in \mathcal{Q}$이다. 쌍곡면 모형의 (1)에 의해 $\operatorname{Hb}(Z) = v/k$인 $Z$가 정확히 하나 있다. 같은 항목의 (4)에 의해
$$
\operatorname{Kl}(Z) = \frac{sx_3\operatorname{Kl}(P) + ty_3\operatorname{Kl}(Q)}{sx_3 + ty_3}
$$
이고, $sx_3$과 $ty_3$은 양수이므로 이 점은 $\operatorname{Kl}(P)$와 $\operatorname{Kl}(Q)$를 잇는 유클리드 선분에 든다. [[klein-model|클라인 모형]]의 (2)의 (iv)와 $\operatorname{Kl}$이 단사라는 것에 의해 $Z \in [P, Q]_{\mathfrak{H}}$이다.

**(2)** 쌍곡면 모형의 (2)에 의해
$$
\begin{aligned}
\cosh d_{\mathfrak{H}}(P, Z) &= -\frac{\operatorname{lor}(x, v)}{k} \\
&= \frac{s + t\cosh c}{k}
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&k^2\bigl(\sinh d_{\mathfrak{H}}(P, Z)\bigr)^2 \\
&\quad = (s + t\cosh c)^2 - k^2 \\
&\quad = t^2(\sinh c)^2
\end{aligned}
$$
이고 $k\sinh d_{\mathfrak{H}}(P, Z) = t\sinh c$이다. $x$와 $y$, $s$와 $t$의 자리를 바꾸면 $k\sinh d_{\mathfrak{H}}(Z, Q) = s\sinh c$이다. 두 식에서 $s\sinh d_{\mathfrak{H}}(P, Z) = t\sinh d_{\mathfrak{H}}(Z, Q)$이다. $s = t$이면 $d_{\mathfrak{H}}(P, Z) = d_{\mathfrak{H}}(Z, Q)$이고, $Z \in [P, Q]_{\mathfrak{H}}$이므로 이 값은 $\tfrac{c}{2}$이다. 곧 $Z$는 쌍곡 중점이다.

**(3)** (1)을 되풀이해 쓰면 $x + y + w$도 양수로 나누어 $\mathcal{Q}$의 점으로 만들 수 있다. 실제로 $M$을 $P$와 $Q$의 쌍곡 중점이라 하면 (2)와 (1)에서 $s = t = 1$로 두어
$$
\begin{gathered}
x + y = k_0\operatorname{Hb}(M), \\
k_0 = \sqrt{2 + 2\cosh c} = 2\cosh\frac{c}{2}
\end{gathered}
$$
이고, $x + y + w = \operatorname{Hb}(R) + k_0\operatorname{Hb}(M)$이다. $R \ne M$이므로 (1)을 $R$, $M$에 쓸 수 있고, $x + y + w$를 양수로 나누어 얻는 $\mathcal{Q}$의 점은 $[R, M]_{\mathfrak{H}}$의 점 $G$의 $\operatorname{Hb}$에 의한 상이다. $x + y + w$는 세 꼭짓점에 대해 대칭이고, 양수로 나누어 $\mathcal{Q}$에 들게 하는 방법은 하나뿐이다. 그러므로 $G$는 나머지 두 선분에도 든다.

$R$와 $M$을 지나는 쌍곡 직선과, $P$와 $Q$, $R$의 쌍곡 중점 $N$을 지나는 쌍곡 직선이 같다고 하자. 그 직선은 $P$와 $M$을 원소로 가지므로 $P$와 $Q$를 지나는 직선이고, $R$도 원소로 갖는다. 이것은 $PQR$가 쌍곡 삼각형이라는 것과 어긋난다. 따라서 두 직선은 다르고 [[hyperbolic-line|쌍곡 직선]]의 (4)에 의해 많아야 한 점에서 만나므로, 세 선분이 모두 지나는 점은 $G$뿐이다.

**(4)** (3)에서 $x + y + w = 1 \cdot \operatorname{Hb}(R) + k_0\operatorname{Hb}(M)$이다. (2)를 $R$, $M$과 $s = 1$, $t = k_0$에 쓰면 $\sinh d_{\mathfrak{H}}(R, G) = k_0\sinh d_{\mathfrak{H}}(G, M)$이다. $k_0 > 2$이므로 $\sinh$의 값의 비는 언제나 $2$보다 크다.
:::

:::exercise[쌍곡면 모형의 선형사상과 대각합]
$f \in \operatorname{Isom}(\mathfrak{H})$에 대하여 $T_f$를 [[hyperboloid-model|쌍곡면 모형]]의 (5)의 선형사상이라 하고, $\mathbb{R}^3$의 표준기저에 관한 $T_f$의 행렬의 대각성분의 합을 $\tau(f)$로 쓴다.

1. $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(\mathbb{R})$이고 $f = h_A$이면 $\tau(f) = (\operatorname{tr} A)^2 - 1$임을 보여라.
2. $\det M = -1$이고 $f = \overline{h}_M$이면 $\tau(f) = (\operatorname{tr} M)^2 + 1$임을 보여라.
3. $f$가 $h_A$ 꼴이고 항등함수가 아니면 $\tau(f)$가 타원형, 포물형, 쌍곡형을 가림을 보여라.
4. $f$가 $h_A$ 꼴인지 모를 때에는 $\tau(f)$만으로 종류를 알 수 없음을 보여라.
:::

:::solution
**(1)** $e_1$, $e_2$, $e_3$을 표준기저라 하자. 쌍곡면 모형의 (6)에 의해 $\operatorname{S}(T_f(e_j)) = A\operatorname{S}(e_j)A^{\mathsf{T}}$이고
$$
\begin{gathered}
\operatorname{S}(e_1) = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \\
\operatorname{S}(e_2) = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \\
\operatorname{S}(e_3) = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}
\end{gathered}
$$
이다. $\operatorname{S}(x)$에서 $x_1$은 오른쪽 위의 성분, $x_2$는 두 대각성분의 차의 절반, $x_3$은 합의 절반이다. 그러므로 $T_f$의 행렬의 대각성분은 차례로
$$
\begin{gathered}
ad + bc, \\
\tfrac{1}{2}(a^2 - b^2 - c^2 + d^2), \\
\tfrac{1}{2}(a^2 + b^2 + c^2 + d^2)
\end{gathered}
$$
이다. 합은 $a^2 + d^2 + ad + bc$이고, $bc = ad - 1$이므로 $(a + d)^2 - 1$이다.

**(2)** $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이고 $J = \begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$이라 하자. $J^2 = I_2$이므로 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 (2)에 의해 $f = h_{MJ} \circ \operatorname{ref}_0$이고
$$
MJ = \begin{pmatrix} -a & b \\ -c & d \end{pmatrix}
$$
의 행렬식은 $1$이다. $\operatorname{ref}_0$은 $x$를 $(-x_1, x_2, x_3)$으로 보내는 선형사상이 된다(쌍곡면 모형의 (5)의 (iii)에서 $\nu = (1, 0, 0)$). $T_f$는 두 선형사상의 합성이므로, 그 행렬은 $h_{MJ}$의 행렬에서 첫째 열의 부호를 바꾼 것이다. (1)의 대각성분에서
$$
\begin{aligned}
\tau(f) &= -(-ad - bc) + a^2 + d^2 \\
&= (a + d)^2 - (ad - bc) \\
&= (\operatorname{tr} M)^2 + 1
\end{aligned}
$$
이다.

**(3)** (1)에 의해 $|\operatorname{tr} A| < 2$, $= 2$, $> 2$인 것은 차례로 $\tau(f) < 3$, $= 3$, $> 3$과 같은 말이다. 이것이 [[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]]의 정의이다.

**(4)** $A = \begin{pmatrix} \sqrt{6} & -1 \\ 1 & 0 \end{pmatrix}$과 $M = \begin{pmatrix} 2 & 1 \\ 1 & 0 \end{pmatrix}$을 보자. $\det A = 1$, $\det M = -1$이고 $\tau(h_A) = 6 - 1 = 5$, $\tau(\overline{h}_M) = 4 + 1 = 5$이다. 그러나 $h_A$는 쌍곡형이고, $\operatorname{tr} M \ne 0$이므로 [[orientation-reversing-isometries|켤레가 드는 등거리사상]]의 (2)에 의해 $\overline{h}_M$은 미끄럼 반사이다.
:::

:::exercise[수직인 두 직선과 셋째 직선]
$n_1$, $n_2$, $n_3$이 정규화된 계수이고, 쌍곡 직선 $L_1 = L_{n_1}$과 $L_2 = L_{n_2}$가 점 $P$에서 수직으로 만난다고 하자. $L_3 = L_{n_3}$이라 한다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\langle n_3, n_1 \rangle^2 + \langle n_3, n_2 \rangle^2 \\
   &\quad = 1 + f_{n_3}(P)^2
   \end{aligned}
   $$
2. $L_3$이 $L_1$과도 $L_2$와도 만나지 않으면 $\operatorname{dist}(P, L_3) \ge \ln(1 + \sqrt{2})$이고, 등호인 것은 정확히 $L_3$이 $L_1$, $L_2$와 저마다 이상점을 함께 가질 때임을 보여라.
3. $L_1$이 $|z| = 1$, $L_2$가 허수축이고 $L_3$이 $\Bigl|z - \dfrac{1}{2}\Bigr| = \dfrac{1}{2}$일 때와 $|z - 2| = 1$일 때에 (1)과 (2)를 확인하라.
:::

:::solution
**(1)** $p = \operatorname{Hb}(P)$, $\nu_j = \operatorname{N}(n_j)$라 하자. $P \in L_1 \cap L_2$이고 $L_1$과 $L_2$가 수직이므로, [[hyperboloid-model|쌍곡면 모형]]의 (3)의 (i)과 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]]의 (7)의 (ii)에 의해
$$
\begin{gathered}
\operatorname{lor}(\nu_1, \nu_1) = \operatorname{lor}(\nu_2, \nu_2) = 1, \\
\operatorname{lor}(p, p) = -1, \\
\operatorname{lor}(\nu_1, \nu_2) = 0, \\
\operatorname{lor}(p, \nu_1) = \operatorname{lor}(p, \nu_2) = 0
\end{gathered}
$$
이다. $s\nu_1 + t\nu_2 + rp$가 영벡터이면 $\nu_1$, $\nu_2$, $p$와의 $\operatorname{lor}$의 값을 차례로 셈하여 $s = t = r = 0$을 얻는다. 곧 세 벡터는 일차독립이고 $\mathbb{R}^3$의 기저이다. $\nu_3 = s\nu_1 + t\nu_2 + rp$로 쓰면
$$
\begin{gathered}
s = \operatorname{lor}(\nu_3, \nu_1) = \langle n_3, n_1 \rangle, \\
t = \operatorname{lor}(\nu_3, \nu_2) = \langle n_3, n_2 \rangle, \\
-r = \operatorname{lor}(p, \nu_3) = f_{n_3}(P)
\end{gathered}
$$
이고, $1 = \operatorname{lor}(\nu_3, \nu_3) = s^2 + t^2 - r^2$이다.

**(2)** $j$가 $1$이거나 $2$일 때 $L_3$은 $L_j$와 만나지 않으므로 $L_3 \ne L_j$이다. 정규화된 계수에서는 [[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]]의 (4)의 $D_1$, $D_2$가 $1$이고 $E$가 $\langle n_3, n_j \rangle$이므로, 그 (i)에 의해 $\langle n_3, n_j \rangle^2 \ge 1$이고, (ii)에 의해 등호인 것은 정확히 $L_3$과 $L_j$가 이상점을 함께 가질 때이다. (1)에 의해 $f_{n_3}(P)^2 \ge 1$이고, 쌍곡 직선의 두 쪽의 (5)에 의해
$$
\begin{aligned}
\operatorname{dist}(P, L_3) &= \operatorname{arsinh}|f_{n_3}(P)| \\
&\ge \operatorname{arsinh} 1 \\
&= \ln(1 + \sqrt{2})
\end{aligned}
$$
이다. 등호인 것은 정확히 두 제곱이 모두 $1$일 때이다.

**(3)** $n_1 = \bigl(\tfrac{1}{2}, 0, -\tfrac{1}{2}\bigr)$, $n_2 = (0, 1, 0)$이고 $P = i$이다. $\langle n_1, n_2 \rangle = 0$이므로 두 직선은 수직이다.

$L_3$이 $\bigl|z - \tfrac{1}{2}\bigr| = \tfrac{1}{2}$이면 $n_3 = (1, -1, 0)$이고 $\langle n_3, n_1 \rangle = 1$, $\langle n_3, n_2 \rangle = -1$, $f_{n_3}(i) = 1$이다. $1 + 1 = 1 + 1$이고, $L_3$은 이상점 $\jmath(1)$을 $L_1$과, $\jmath(0)$을 $L_2$와 함께 가지므로 거리는 $\ln(1 + \sqrt{2})$이다.

$L_3$이 $|z - 2| = 1$이면 $n_3 = \bigl(\tfrac{1}{2}, -2, \tfrac{3}{2}\bigr)$이고 $\langle n_3, n_1 \rangle = -1$, $\langle n_3, n_2 \rangle = -2$, $f_{n_3}(i) = 2$이다. $1 + 4 = 1 + 4$이고, 거리는 $\operatorname{arsinh} 2 = \ln(2 + \sqrt{5})$로 $\ln(1 + \sqrt{2})$보다 크다. $L_3$은 $L_1$과 이상점 $\jmath(1)$을 함께 갖지만 $L_2$와는 함께 갖는 이상점이 없다.
:::
