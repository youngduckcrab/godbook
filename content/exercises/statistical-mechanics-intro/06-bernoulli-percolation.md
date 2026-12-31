---
written_by: Claude
status: reviewed
added: 2026-12-31
---

:::exercise[꼭짓점이 넷인 사이클의 스며들기]
$V = \{a, b, c, d\}$이고 변이 $\{a, b\}$, $\{b, c\}$, $\{c, d\}$, $\{d, a\}$의 넷이다.

1. $P_p(a \leftrightarrow b)$와 $P_p(a \leftrightarrow c)$를 구하라.
2. $a \leftrightarrow b$와 $b \leftrightarrow c$가 함께 일어날 확률을 구하고, $p = \frac{1}{2}$에서 두 확률의 곱과 견주어라.
3. 사건 $a \leftrightarrow b$에 대하여 변마다 결정적일 확률을 구하고, 러소 공식이 (1)의 식을 미분한 것과 맞는지 확인하라.
:::

:::solution
**(1)** $a$에서 $b$로 가는 경로는 변 $\{a, b\}$ 하나로 된 것과 나머지 세 변으로 된 것 둘뿐이다. 두 경로는 변을 함께 쓰지 않으므로 [[bernoulli-percolation|베르누이 스며들기]]의 (2)에 의해
$$
\begin{aligned}
P_p(a \leftrightarrow b) &= 1 - (1 - p)(1 - p^3) \\
&= p + p^3 - p^4
\end{aligned}
$$
이다. $a$에서 $c$로 가는 경로는 변이 둘인 것 두 개이고 함께 쓰는 변이 없으므로 $P_p(a \leftrightarrow c) = 1 - (1 - p^2)^2 = 2p^2 - p^4$이다.

**(2)** 두 사건이 함께 일어나는 것은 $a, b, c$가 한 덩어리에 들 때이다. $\{a, b\}$와 $\{b, c\}$가 모두 열려 있으면 그렇고, 이 확률은 $p^2$이다. 둘 가운데 하나만 열려 있으면 $a$와 $c$가 다른 쪽으로 이어져야 하므로 나머지 두 변이 모두 열려 있어야 하고, 이 확률은 $2p(1 - p)p^2$이다. 둘 다 닫혀 있으면 $b$는 혼자이다. 따라서 확률은
$$
p^2 + 2p^3 - 2p^4
$$
이다. $p = \frac{1}{2}$이면 $\frac{1}{4} + \frac{1}{4} - \frac{1}{8} = \frac{3}{8} = \frac{96}{256}$이다. 두 사건은 대칭에 의해 확률이 같고 그 값은 $\frac{1}{2} + \frac{1}{8} - \frac{1}{16} = \frac{9}{16}$이므로 곱은 $\frac{81}{256}$이다. 함께 일어날 확률이 더 크다. 두 사건은 증가사건이므로 [[harris-inequality|해리스 부등식]]의 (1)이 말하는 대로이다.

**(3)** $\{a, b\}$가 결정적인 것은 나머지 세 변이 모두 열려 있지는 않을 때이므로 확률이 $1 - p^3$이다. 나머지 세 변 가운데 하나가 결정적인 것은 $\{a, b\}$가 닫혀 있고 다른 두 변이 열려 있을 때이므로 확률이 $p^2(1 - p)$이다. [[russo-formula|러소 공식]]의 (2)의 오른쪽은
$$
\begin{aligned}
&(1 - p^3) + 3p^2(1 - p) \\
&\quad = 1 + 3p^2 - 4p^3
\end{aligned}
$$
이고, $p + p^3 - p^4$의 도함수와 같다.
:::

:::exercise[폭이 정해진 띠에서는 스며들지 않는다]
$m$은 $0$ 이상인 정수이고 $T_m = \{x \in \mathbb{Z}^2 : 0 \le x(2) \le m\}$이다. 자연수 $N$에 대하여 $\mathcal{E}_N$을 "$0$이 $\{x \in T_m : |x(1)| \le N\}$ 안에서 $|x(1)| = N$인 점과 이어진다"는 사건이라 하자.

1. 다음을 증명하라.
   $$
   P_p(\mathcal{E}_N) \le 2\bigl(1 - (1 - p)^{m+1}\bigr)^N
   $$
2. $p < 1$이면 $0$이 $T_m$ 안에서 무한히 많은 점과 이어질 확률이 $0$임을 보여라.
3. $m$이 아무리 커도 (2)가 성립하는데, $p = \frac{3}{4}$이면 평면 격자의 $\theta_2(p)$는 양수이다. 두 사실이 어긋나지 않는 까닭을 (1)의 식으로 설명하라.
:::

:::solution
**(1)** $1 \le k \le N$인 $k$에 대하여 $F_k$를 $0 \le j \le m$인 $j$마다의 변 $\{(k - 1, j), (k, j)\}$ 전체의 집합이라 하자. $|F_k| = m + 1$이고 $F_1, \dots, F_N$은 서로소이다. $T_m$ 안에서 첫째 좌표가 $k - 1$ 이하인 점에서 $k$ 이상인 점으로 옮기는 변은 $F_k$의 것뿐이다. 따라서 $0$이 $T_m$ 안에서 첫째 좌표가 $N$인 점과 이어지면 $F_1, \dots, F_N$마다 열린 변이 있다. $F_k$에 열린 변이 있을 확률은 $1 - (1 - p)^{m+1}$이고, [[bernoulli-percolation|베르누이 스며들기]]의 (2)에 의해 $N$개의 $F_k$에 모두 열린 변이 있을 확률은 $\bigl(1 - (1 - p)^{m+1}\bigr)^N$이다. 첫째 좌표가 $-N$인 점과 이어지는 사건의 확률도 첫째 좌표의 부호를 바꾸면 그 (3)에 의해 같은 수 이하이다. $\mathcal{E}_N$은 두 사건의 합집합에 들므로 부등식이 성립한다.

**(2)** $|x(1)| \le N$인 $T_m$의 점은 유한 개이다. $0$이 $T_m$ 안에서 무한히 많은 점과 이어지면 $|x(1)| > N$인 점으로 가는 $T_m$ 안의 열린 경로가 있다. 한 걸음에 $|x(1)|$은 많아야 $1$만큼 바뀌므로 이 경로에는 $|x(1)|$이 처음으로 $N$이 되는 점이 있고, 거기까지를 보면 $\mathcal{E}_N$이 일어난다. 같은 까닭으로 $\mathcal{E}_{N+1} \subseteq \mathcal{E}_N$이다. 거꾸로 모든 $\mathcal{E}_N$이 일어나면 $0$은 $T_m$ 안에서 무한히 많은 점과 이어진다. 곧 문제의 사건은 줄어드는 사건 $\mathcal{E}_N$들의 교집합이고, [[events-with-determined-probability|확률이 정해지는 사건]]의 (3)의 (ii)에 의해 그 확률은 $\lim_{N \to \infty} P_p(\mathcal{E}_N)$이다. $p < 1$이면 $0 \le 1 - (1 - p)^{m+1} < 1$이므로 (1)에 의해 극한은 $0$이다.

**(3)** [[bounds-for-critical-probability|임계 확률의 범위]]의 (2)에 의해 $\theta_2\bigl(\frac{3}{4}\bigr) \ge \frac{40}{49}$이다. (1)의 밑은 $1 - 4^{-(m+1)}$이고, $m$을 고정하면 $1$보다 작지만 $m$을 키우면 $1$로 간다. 띠에서는 폭 $m$을 고정한 채 $N$만 키우므로 세로로 늘어선 $m + 1$개의 변이 모두 닫힌 자리가 언젠가 나타난다. 평면에서 원점을 가두려면 둘레가 함께 길어져야 하므로 이 논증을 쓸 수 없다. $m$을 $N$과 함께 키우면 (1)의 오른쪽이 $0$으로 간다고 말할 수 없다.
:::

:::exercise[점마다 셋으로 갈라지는 나무]
$b = 3$인 나무 $\mathsf{T}_{3,3}$ 위의 스며들기를 생각하고 $\theta(p) = \theta_{\mathsf{T}}(p)$로 쓴다.

1. $\frac{1}{3} \le p \le 1$이면
   $$
   \theta(p) = \frac{3p - \sqrt{4p - 3p^2}}{2p^2}
   $$
   임을 증명하라.
2. $\theta\bigl(\frac{1}{2}\bigr)$을 구하라.
3. $p$가 $\frac{1}{3}$로 오른쪽에서 갈 때 $\dfrac{\theta(p)}{p - \frac{1}{3}}$의 극한을 구하라.
:::

:::solution
**(1)** [[percolation-on-trees|나무 위의 스며들기]]의 (2)에 의해 $\theta(p)$는 $[0, 1]$에서 $s = 1 - (1 - ps)^3$을 만족하는 가장 큰 $s$이다. 오른쪽을 펼치면 $3ps - 3p^2s^2 + p^3s^3$이므로 $s \ne 0$인 해는
$$
p^3s^2 - 3p^2s + 3p - 1 = 0
$$
의 해이다. 판별식은
$$
9p^4 - 4p^3(3p - 1) = p^3(4 - 3p) > 0
$$
이고 $\sqrt{p^3(4 - 3p)} = p\sqrt{4p - 3p^2}$이므로 두 해는
$$
s_{\pm} = \frac{3p \pm \sqrt{4p - 3p^2}}{2p^2}
$$
이다. $p > 0$이고 $\frac{1}{3} \le p \le 1$이면 $4p - 3p^2 \ge p > 0$이므로
$$
s_+ > \frac{3p}{2p^2} = \frac{3}{2p} > 1
$$
이고, $s_+$는 $[0, 1]$에 들지 않는다.

$p > \frac{1}{3}$이면 (3)의 (iii)에 의해 $\theta(p) > 0$이므로 $\theta(p)$는 이차방정식의 $[0, 1]$에 드는 해이고, $s_-$일 수밖에 없다. $p = \frac{1}{3}$이면 (3)의 (ii)에 의해 $\theta(p) = 0$이고, $4p - 3p^2 = 1$이므로 식의 값도 $0$이다.

**(2)** $p = \frac{1}{2}$이면 $4p - 3p^2 = \frac{5}{4}$이므로
$$
\begin{aligned}
\theta\bigl(\tfrac{1}{2}\bigr) &= 2\Bigl(\frac{3}{2} - \frac{\sqrt{5}}{2}\Bigr) \\
&= 3 - \sqrt{5}
\end{aligned}
$$
이고 약 $0.764$이다.

**(3)** $9p^2 - (4p - 3p^2) = 4p(3p - 1) = 12p\bigl(p - \frac{1}{3}\bigr)$이므로 분자와 분모에 $3p + \sqrt{4p - 3p^2}$을 곱하면
$$
\frac{\theta(p)}{p - \frac{1}{3}} = \frac{6}{p\,\bigl(3p + \sqrt{4p - 3p^2}\bigr)}
$$
이다. $p$가 $\frac{1}{3}$로 가면 분모는 $\frac{1}{3}(1 + 1) = \frac{2}{3}$로 가므로 극한은 $9$이다.
:::

:::exercise[경로를 세 걸음씩 세어 얻는 하한]
평면 격자에서 $0$에서 시작하는 길이 $n$인 단사인 경로(모든 변이 격자의 변인 것)의 개수를 $c_n$이라 하자.

1. $\theta_{2,n}(p) \le c_n\,p^n$임을 보여라.
2. $0$ 이상인 모든 정수 $k$에서 $c_{3k+1} \le 4 \cdot 25^k$임을 증명하라.
3. $p_c(2) \ge 25^{-1/3}$임을 보이고, 이 수를 $\frac{1}{3}$과 견주어라.
:::

:::solution
**(1)** $0 \leftrightarrow S_n$이면 $0$에서 $S_n$의 점으로 가는 열린 경로가 있다. 한 걸음에 $\|x\|_\infty$는 많아야 $1$만큼 커지므로 이 경로의 길이는 $n$ 이상이고, 처음 $n$걸음은 길이 $n$인 열린 경로이다. 정해진 길이 $n$인 경로는 서로 다른 변 $n$개를 지나므로 [[bernoulli-percolation|베르누이 스며들기]]의 (1)에 의해 그 변이 모두 열려 있을 확률은 $p^n$이다. 합집합의 확률은 확률의 합 이하이므로 $\theta_{2,n}(p) \le c_np^n$이다.

**(2)** $k$에 대한 귀납법을 쓴다. 첫걸음은 네 방향이므로 $c_1 = 4$이다. 길이 $3k + 4$인 경로는 처음 $3k + 1$걸음으로 된 경로에 세 걸음을 이은 것이다. 처음의 경로를 고정하고 이을 수 있는 세 걸음을 세자. 마지막 걸음이 $u$에서 $u + f$로 간 것이라 하자($f$는 네 방향 $\pm e_1$, $\pm e_2$ 가운데 하나이다). 경로는 바로 앞의 점으로 돌아가지 않으므로 이어지는 걸음마다 방향이 많아야 세 가지이고, 세 걸음의 방법은 많아야 $27$가지이다.

$g$를 $f$와 수직인 두 방향 가운데 하나라 하자. 세 걸음의 방향이 차례로 $g$, $-f$, $-g$이면 바로 되돌아가는 걸음은 없지만, 끝나는 점이 $u + f + g - f - g = u$이다. $u$는 이미 지난 점이므로 이것은 경로가 아니다. $g$가 두 가지이므로 $27$가지 가운데 적어도 두 가지는 쓸 수 없다. 따라서 $c_{3k+4} \le 25\,c_{3k+1}$이고, 귀납하면 부등식을 얻는다.

**(3)** (1)과 (2)에 의해 $0$ 이상인 모든 정수 $k$에서
$$
\begin{aligned}
\theta_2(p) &\le \theta_{2,3k+1}(p) \\
&\le 4p\,(25p^3)^k
\end{aligned}
$$
이다. $p < 25^{-1/3}$이면 $25p^3 < 1$이므로 $k$를 키우면 오른쪽이 $0$으로 가고 $\theta_2(p) = 0$이다. [[percolation-probability-and-critical-point|스며들 확률과 임계점]]의 (3)의 정의에 의해 $p_c(2) \ge 25^{-1/3}$이다. $25 < 27$이므로 $25^{-1/3} > \frac{1}{3}$이고, 값은 약 $0.342$이다. [[bounds-for-critical-probability|임계 확률의 범위]]의 (1)이 주는 $\frac{1}{3}$보다 조금 크다. 네 변을 돌아 제자리로 오는 것만 뺐는데도 하한이 올라간다.
:::

:::exercise[증가사건의 확률은 얼마나 빨리 커질 수 있는가]
$F$는 바탕 그래프의 변의 유한집합이고 $|F| = N \ge 1$이며, $\mathcal{A}$는 $F$로 정해지는 공집합이 아닌 증가사건이다.

1. $0 < p \le p' \le 1$이면
   $$
   P_{p'}(\mathcal{A}) \le \Bigl(\frac{p'}{p}\Bigr)^N P_p(\mathcal{A})
   $$
   임을 증명하라.
2. $0 \le p \le p' < 1$이면
   $$
   \begin{aligned}
   &1 - P_{p'}(\mathcal{A}) \\
   &\quad \ge \Bigl(\frac{1 - p'}{1 - p}\Bigr)^N \bigl(1 - P_p(\mathcal{A})\bigr)
   \end{aligned}
   $$
   임을 증명하라.
3. $0 < p < p' < 1$인 어떤 $p$, $p'$에서 (1)의 등호가 성립하는 것은 정확히 $\mathcal{A}$가 "$F$의 변이 모두 열려 있다"일 때임을 보여라.
:::

:::solution
$D(p)$를 $P_p(\mathcal{A})$의 도함수라 하자.

**(1)** $p > 0$이면 [[russo-formula|러소 공식]]의 (3)에 의해
$$
\begin{aligned}
p\,D(p) &= \sum_{e \in F} P_p\bigl(\operatorname{Piv}_e(\mathcal{A}) \cap \mathcal{A}\bigr) \\
&\le N\,P_p(\mathcal{A})
\end{aligned}
$$
이다. $(0, 1]$에서 $g(p) = p^{-N}P_p(\mathcal{A})$로 두면
$$
\begin{aligned}
&g'(p) \\
&\ = p^{-N-1}\bigl(p\,D(p) - N\,P_p(\mathcal{A})\bigr) \le 0
\end{aligned}
$$
이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]에 의해 $g$는 단조감소이다. $g(p') \le g(p)$를 풀어 쓰면 된다.

**(2)** $p < 1$이면 같은 (3)에 의해
$$
\begin{aligned}
&(1 - p)\,D(p) \\
&\quad = \sum_{e \in F} P_p\bigl(\operatorname{Piv}_e(\mathcal{A}) - \mathcal{A}\bigr) \\
&\quad \le N\bigl(1 - P_p(\mathcal{A})\bigr)
\end{aligned}
$$
이다. $[0, 1)$에서 $k(p) = (1 - p)^{-N}\bigl(1 - P_p(\mathcal{A})\bigr)$로 두면 $(1 - p)^{N+1}k'(p)$는
$$
\begin{aligned}
&N\bigl(1 - P_p(\mathcal{A})\bigr) \\
&\quad - (1 - p)\,D(p) \ge 0
\end{aligned}
$$
이므로 $k$는 단조증가이다. $k(p) \le k(p')$이 구하는 부등식이다.

**(3)** $\mathcal{A}$가 "$F$의 변이 모두 열려 있다"이면 $P_p(\mathcal{A}) = p^N$이고 (1)은 늘 등호이다.

거꾸로 $p < p'$에서 등호가 성립한다고 하자. $g$는 단조감소이고 $g(p) = g(p')$이므로 $[p, p']$에서 상수이고, $p < r < p'$인 $r$에서 $g'(r) = 0$이다. 곧
$$
\begin{aligned}
&\sum_{e \in F} \bigl(P_r(\mathcal{A}) \\
&\qquad - P_r(\operatorname{Piv}_e(\mathcal{A}) \cap \mathcal{A})\bigr) = 0
\end{aligned}
$$
이다. 항이 모두 $0$ 이상이므로 모든 $e \in F$에서 $P_r(\mathcal{A} - \operatorname{Piv}_e(\mathcal{A})) = 0$이다. $0 < r < 1$이면 [[bernoulli-percolation|베르누이 스며들기]]의 (1)에 의해 $F$로 정해지는 공집합이 아닌 사건의 확률은 양수이므로, $\mathcal{A}$의 모든 배열에서 $F$의 모든 변이 결정적이다. $\mathcal{A}$에 $F$의 어떤 변 $e$가 닫힌 배열 $\omega$가 있으면 $\omega^{e-} = \omega \in \mathcal{A}$이므로 $e$는 $\omega$에서 결정적이 아니고, 이것은 모순이다. 따라서 $\mathcal{A}$의 배열에서는 $F$의 변이 모두 열려 있다. $\mathcal{A}$는 공집합이 아니고 $F$로 정해지므로 $\mathcal{A}$는 "$F$의 변이 모두 열려 있다"이다.
:::

:::exercise[상자가 무한 덩어리와 만날 확률]
$d \ge 2$이고 $0 < p < 1$이며 $\theta = \theta_d(p) > 0$이다. $\mathcal{D}_n$을 "$x \leftrightarrow \infty$인 $x \in \Lambda_n$이 있다"는 사건이라 하자.

1. $n$이 $\infty$로 갈 때 $P_p(\mathcal{D}_n)$이 $1$로 수렴함을 증명하라.
2. 모든 $n \ge 0$에서 $1 - P_p(\mathcal{D}_n) \ge (1 - \theta)^{|\Lambda_n|}$임을 증명하라.
3. 무한 덩어리가 있지만 그것이 $\Lambda_n$과 만나지 않을 확률이 양수임을, 유한 개의 변을 바꾸어 보는 방법으로 증명하라.
:::

:::solution
$x \in \mathbb{Z}^d$와 자연수 $m$에 대하여 $\mathcal{A}_{x,m} = \{x \leftrightarrow x + S_m\}$으로 쓴다. [[bernoulli-percolation|베르누이 스며들기]]의 (5)의 (ii)에 의해 이것은 $m$이 커지면 줄어들고 교집합이 $\{x \leftrightarrow \infty\}$이다.

**(1)** $\mathbb{Z}^d$의 원소를 $x_1, x_2, \dots$로 늘어놓자. $\mathcal{A}_{x,m}$은 유한 개의 변으로 정해지므로 [[events-with-determined-probability|확률이 정해지는 사건]]의 (4)의 (iv)에 의해 $\{x_j \leftrightarrow \infty\} = \bigcap_m \mathcal{A}_{x_j,m}$들의 급수 표현의 족이 정해진다. 무한 덩어리가 있다는 사건 $\mathcal{I}$는 이 사건들의 합집합이므로 (4)의 (i)과 [[zero-one-law-for-infinite-cluster|무한 덩어리의 0–1 법칙]]의 (3)에 의해
$$
\begin{aligned}
&\lim_{J \to \infty} P_p\Bigl(\bigcup_{j=1}^{J} \{x_j \leftrightarrow \infty\}\Bigr) \\
&\quad = P_p(\mathcal{I}) = 1
\end{aligned}
$$
이다. $\varepsilon > 0$이면 왼쪽의 확률이 $1 - \varepsilon$보다 큰 $J$가 있다. $x_1, \dots, x_J$를 모두 갖는 $\Lambda_{n_0}$을 잡으면 $n \ge n_0$에서 $P_p(\mathcal{D}_n) > 1 - \varepsilon$이다.

**(2)** $m$을 고정하자. $x \in \Lambda_n$에 대한 $\mathcal{A}_{x,m}$은 유한 개의 변으로 정해지는 증가사건이고 확률이 모두 $\theta_{d,m}(p)$이다. [[harris-inequality|해리스 부등식]]의 (4)에 의해
$$
\begin{aligned}
&\bigl(1 - \theta_{d,m}(p)\bigr)^{|\Lambda_n|} \\
&\quad \le 1 - P_p\Bigl(\bigcup_{x \in \Lambda_n} \mathcal{A}_{x,m}\Bigr)
\end{aligned}
$$
이다. $m$이 커지면 합집합은 줄어든다. 그 교집합은 $\mathcal{D}_n$이다. 실제로 어떤 배열이 모든 합집합에 들면, $\Lambda_n$이 유한집합이므로 한 점 $x \in \Lambda_n$이 있어 무한히 많은 $m$에서 $\mathcal{A}_{x,m}$이 일어나고, $\mathcal{A}_{x,m}$이 $m$에 대하여 줄어드므로 모든 $m$에서 일어난다. 거꾸로는 바로 나온다. $m$을 $\infty$로 보내면 확률이 정해지는 사건의 (3)의 (ii)에 의해 구하는 부등식을 얻는다.

**(3)** $B$를 적어도 한 끝이 $\Lambda_n$에 드는 변 전체의 유한집합이라 하고, $\mathcal{B}$를 $B$의 변이 모두 닫혀 있다는 사건이라 하자. 무한 덩어리의 0–1 법칙의 (2)와 (3)에 의해
$$
\begin{aligned}
P_p(\mathcal{I} \cap \mathcal{B}) &= P_p(\mathcal{I})\,P_p(\mathcal{B}) \\
&= (1 - p)^{|B|} > 0
\end{aligned}
$$
이다. $\mathcal{I} \cap \mathcal{B}$가 일어나면 무한 덩어리가 있고, $\Lambda_n$의 점은 저마다 혼자 덩어리를 이루므로 어느 무한 덩어리에도 들지 않는다. 따라서 $P_p(\mathcal{D}_n)$은 $1$로 수렴하지만 어느 $n$에서도 $1$은 아니다.
:::

:::exercise[확률이 p와 함께 커지지만 증가사건이 아닌 예]
변의 유한집합 $F$로 정해지는 사건 $\mathcal{A}$에 대하여, $\operatorname{Neg}_e(\mathcal{A})$를 $\omega^{e+} \notin \mathcal{A}$이고 $\omega^{e-} \in \mathcal{A}$인 배열 $\omega$ 전체의 집합이라 하고, $\omega^{e+} \in \mathcal{A}$이고 $\omega^{e-} \notin \mathcal{A}$인 배열 전체의 집합을 $\operatorname{Pos}_e(\mathcal{A})$라 하자.

1. 증가사건이 아니어도 $0 < p < 1$이면
   $$
   \begin{aligned}
   &\frac{d}{dp}P_p(\mathcal{A}) \\
   &= \sum_{e \in F} \bigl(P_p(\operatorname{Pos}_e(\mathcal{A})) \\
   &\qquad\quad - P_p(\operatorname{Neg}_e(\mathcal{A}))\bigr)
   \end{aligned}
   $$
   임을 증명하라.
2. $F$의 변이 $e_1, e_2, e_3$이고 $\mathcal{A}$가 $(\omega(e_1), \omega(e_2), \omega(e_3))$이 $(1, 0, 0)$, $(1, 0, 1)$, $(0, 1, 1)$, $(1, 1, 1)$ 가운데 하나라는 사건이라 하자. $P_p(\mathcal{A}) = p$이지만 $\mathcal{A}$는 증가사건이 아님을 보여라.
3. (2)의 사건에서 (1)의 양쪽을 확인하고, $\operatorname{Pos}$의 확률만 더하면 도함수가 되지 않음을 보여라.
:::

:::solution
**(1)** $f$를 $\mathcal{A}$의 지시함수라 하고 $X_e(\omega) = \omega(e)$로 둔다. $\{\omega : \omega^{e+} \in \mathcal{A}\}$와 $\{\omega : \omega^{e-} \in \mathcal{A}\}$는 $F - \{e\}$로 정해지는 사건이다. 그 확률을 $\alpha_e$, $\gamma_e$라 하자. $\mathcal{A}$이고 $e$가 열려 있다는 사건은 $\omega^{e+} \in \mathcal{A}$이고 $e$가 열려 있다는 사건과 같으므로 [[bernoulli-percolation|베르누이 스며들기]]의 (2)에 의해 확률이 $p\alpha_e$이고, 마찬가지로 $\mathcal{A}$이고 $e$가 닫혀 있을 확률은 $(1 - p)\gamma_e$이다. 따라서
$$
\begin{aligned}
&\operatorname{Cov}(f, X_e) \\
&\quad = p\alpha_e - p\bigl(p\alpha_e + (1 - p)\gamma_e\bigr) \\
&\quad = p(1 - p)(\alpha_e - \gamma_e)
\end{aligned}
$$
이다. 두 사건에 함께 드는 배열의 확률을 양쪽에서 빼면 $\alpha_e - \gamma_e = P_p(\operatorname{Pos}_e(\mathcal{A})) - P_p(\operatorname{Neg}_e(\mathcal{A}))$이다. [[russo-formula|러소 공식]]의 (4)에 넣으면 된다.

**(2)** 네 배열의 확률을 더하면
$$
\begin{aligned}
&p(1 - p)^2 + 2p^2(1 - p) + p^3 \\
&\quad = p\bigl((1 - p) + p\bigr)^2 = p
\end{aligned}
$$
이다. $(1, 0, 0)$은 $\mathcal{A}$에 들지만 $e_2$를 더 연 $(1, 1, 0)$은 들지 않으므로 $\mathcal{A}$는 증가사건이 아니다.

**(3)** 변마다 나머지 두 변의 값을 넣어 본다.

- $e_1$: $(\omega(e_2), \omega(e_3))$이 $(0, 0)$이나 $(0, 1)$이면 $e_1$을 열 때만 $\mathcal{A}$에 든다. $(1, 0)$이면 열어도 닫아도 들지 않고, $(1, 1)$이면 늘 든다. 따라서 $\operatorname{Pos}$의 확률은 $1 - p$, $\operatorname{Neg}$의 확률은 $0$이다.
- $e_2$: $(\omega(e_1), \omega(e_3))$이 $(0, 1)$이면 열 때만 들고, $(1, 0)$이면 닫을 때만 든다. $(0, 0)$이면 늘 들지 않고 $(1, 1)$이면 늘 든다. 두 확률은 모두 $p(1 - p)$이다.
- $e_3$: $(\omega(e_1), \omega(e_2))$가 $(0, 1)$이나 $(1, 1)$이면 열 때만 든다. $(0, 0)$이면 늘 들지 않고 $(1, 0)$이면 늘 든다. $\operatorname{Pos}$의 확률은 $p$, $\operatorname{Neg}$의 확률은 $0$이다.

(1)의 오른쪽은 $(1 - p) + 0 + p = 1$이고 $P_p(\mathcal{A}) = p$의 도함수와 같다. $\operatorname{Pos}$의 확률만 더하면 $1 + p(1 - p)$이고 $0 < p < 1$에서 $1$보다 크다. 러소 공식의 (2)에서 증가사건이라는 조건은 $\operatorname{Neg}_e(\mathcal{A})$를 공집합으로 만든다. 확률이 $p$와 함께 커진다는 것만으로는 모자란다.
:::
