---
written_by: Claude
status: reviewed
sources:
  - ref: acosta-babb-exploring-convexity
    loc: "Theorem 14 (p.7) — 문제 '노름을 지키는 연장이 늘 하나일 조건'의 1번에서 (a)이면 (b)인 쪽과 같은 정리"
added: 2027-01-02
---

:::exercise[이웃한 두 좌표의 합이 0 인 수열로 나누기]
$X = \ell^1(\mathbb{N})$이고
$$
\begin{aligned}
&M = \{x \in X : \text{모든 } k \in \mathbb{N} \text{에서} \\
&\qquad\quad x(2k - 1) + x(2k) = 0\}
\end{aligned}
$$
이라 하자. $x \in X$에 대하여 $(Tx)(k) = x(2k - 1) + x(2k)$로 둔다.

1. $x + M$을 $Tx$로 보내는 사상이 $X/M$에서 $\ell^1(\mathbb{N})$으로의 노름을 보존하는 전단사 선형사상임을 보여라.
2. $X'$을 $\ell^\infty(\mathbb{N})$으로 볼 때 $\operatorname{Ann}_{X'}(M)$은 어떤 수열들인가?
3. $x(n) = \bigl(-\frac{1}{2}\bigr)^n$일 때 $\operatorname{dist}(x, M)$과, 그 거리를 이루는 $M$의 원소를 구하라. 또 $\lVert \varphi \rVert_{\mathrm{op}} \le 1$이고 $|\varphi(x)| = \operatorname{dist}(x, M)$인 $\varphi \in \operatorname{Ann}_{X'}(M)$을 하나 적어라.
:::

:::solution
**1.** $\sum_k |x(2k - 1) + x(2k)| \le \sum_n |x(n)|$이므로 $T \in \mathscr{L}(X, \ell^1(\mathbb{N}))$이고 $\lVert T \rVert_{\mathrm{op}} \le 1$이다. $\operatorname{Ker} T = M$이므로 $M$은 닫힌 부분공간이다. [[quotient-of-a-normed-space|노름공간의 몫]]의 (2)에 의해 $\widetilde{T}(x + M) = Tx$인 $\widetilde{T} \in \mathscr{L}(X/M, \ell^1(\mathbb{N}))$이 있고 $\lVert \widetilde{T} \rVert_{\mathrm{op}} \le 1$이므로 $\lVert Tx \rVert_{\ell^1} \le \lVert x + M \rVert_{X/M}$이다. $\operatorname{Ker} T = M$이므로 $\widetilde{T}$는 단사이다.

$z \in \ell^1(\mathbb{N})$에 대하여 $x_z(2k - 1) = z(k)$, $x_z(2k) = 0$으로 두면 $x_z \in X$이고 $Tx_z = z$, $\lVert x_z \rVert_{\ell^1} = \lVert z \rVert_{\ell^1}$이다. 따라서 $\widetilde{T}$는 전사이다. 또 $z = Tx$이면 $x - x_z \in M$이므로 $x_z$는 $x + M$의 대표이고
$$
\begin{aligned}
\lVert x + M \rVert_{X/M} &\le \lVert x_z \rVert_{\ell^1} \\
&= \lVert Tx \rVert_{\ell^1}
\end{aligned}
$$
이다. 두 부등식에서 $\widetilde{T}$는 노름을 보존한다.

**2.** $y \in \ell^\infty(\mathbb{N})$이 주는 범함수 $\varphi_y(x) = \sum_n x(n)\,y(n)$([[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (3))이 $M$에서 $0$이면, $e_{2k-1} - e_{2k} \in M$에서의 값이 $0$이므로 $y(2k - 1) = y(2k)$이다. 거꾸로 모든 $k$에서 $y(2k - 1) = y(2k)$이면 $x \in M$에서
$$
\begin{aligned}
&\varphi_y(x) \\
&\quad = \sum_{k} y(2k)\bigl(x(2k - 1) + x(2k)\bigr) \\
&\quad = 0
\end{aligned}
$$
이다. 따라서 [[annihilator-in-the-dual-space|소멸 부분공간]]은 모든 $k$에서 $y(2k - 1) = y(2k)$인 유계 수열 전체이다.

**3.** $(Tx)(k) = -2 \cdot 4^{-k} + 4^{-k} = -4^{-k}$이다. 1번에 의해
$$
\begin{aligned}
\operatorname{dist}(x, M) &= \lVert Tx \rVert_{\ell^1} \\
&= \sum_{k} 4^{-k} = \frac{1}{3}
\end{aligned}
$$
이다. 1번의 대표 $x_z$는 $x_z(2k - 1) = -4^{-k}$, $x_z(2k) = 0$이므로 $m = x - x_z$, 곧
$$
\begin{aligned}
m(2k - 1) &= -4^{-k}, \\
m(2k) &= 4^{-k}
\end{aligned}
$$
가 $M$의 원소이고 $\lVert x - m \rVert_{\ell^1} = \lVert x_z \rVert_{\ell^1} = \frac{1}{3}$이다.

$\varphi(x) = \sum_n x(n)$은 2번에 의해 $\operatorname{Ann}_{X'}(M)$의 원소이고 노름이 $1$이며, $\varphi(x) = \sum_k (Tx)(k) = -\frac{1}{3}$이다.
:::

:::exercise[제곱근을 일차함수로 어림하기]
$X = C([0, 1], \mathbb{R})$에 고른 노름을 주고 $M$을 $at + b$($a, b \in \mathbb{R}$) 꼴의 함수 전체라 하자. $f(t) = \sqrt{t}$이고 $g \in X$에 대하여
$$
\varphi(g) = \frac{1}{2}\,g\Bigl(\frac{1}{4}\Bigr) - \frac{3}{8}\,g(0) - \frac{1}{8}\,g(1)
$$
로 둔다.

1. $\varphi \in \operatorname{Ann}_{X'}(M)$이고 $\lVert \varphi \rVert_{\mathrm{op}} \le 1$임을 보여라.
2. $\operatorname{dist}(f, M)$을 구하라.
3. 그 거리를 이루는 $M$의 원소가 하나뿐임을 보여라.
:::

:::solution
**1.** $|\varphi(g)| \le \bigl(\frac{1}{2} + \frac{3}{8} + \frac{1}{8}\bigr)\lVert g \rVert_\infty = \lVert g \rVert_\infty$이므로 $\varphi \in X'$이고 노름은 $1$ 이하이다. 상수함수 $1$에서의 값은 $\frac{1}{2} - \frac{3}{8} - \frac{1}{8} = 0$이고 함수 $t$에서의 값은 $\frac{1}{8} - 0 - \frac{1}{8} = 0$이므로 $\varphi$는 $M$에서 $0$이다.

**2.** $\varphi(f) = \frac{1}{2} \cdot \frac{1}{2} - 0 - \frac{1}{8} = \frac{1}{8}$이다. $m \in M$이면
$$
\begin{aligned}
\frac{1}{8} &= \varphi(f) = \varphi(f - m) \\
&\le \lVert f - m \rVert_\infty
\end{aligned}
$$
이므로 $\operatorname{dist}(f, M) \ge \frac{1}{8}$이다.

$m_0(t) = t + \frac{1}{8}$이라 하자. $0 \le t \le 1$에서 $\sqrt{t} - t \ge 0$이고 $\frac{1}{4} - (\sqrt{t} - t) = \bigl(\sqrt{t} - \frac{1}{2}\bigr)^2 \ge 0$이므로 $0 \le \sqrt{t} - t \le \frac{1}{4}$이다. 곧 $|f(t) - m_0(t)| \le \frac{1}{8}$이다. 따라서 $\operatorname{dist}(f, M) = \frac{1}{8}$이다.

[[annihilator-in-the-dual-space|쌍대공간의 소멸 부분공간]]의 (4)의 (ii)가 있다고 말하는 최댓값을 이 $\varphi$가 이룬다.

**3.** $m \in M$이 $\lVert f - m \rVert_\infty = \frac{1}{8}$을 만족한다고 하고 $r = f - m$이라 하자. $|r(t)| \le \frac{1}{8}$이고
$$
\begin{aligned}
\frac{1}{8} &= \varphi(r) \\
&= \frac{1}{2}\,r\Bigl(\frac{1}{4}\Bigr) - \frac{3}{8}\,r(0) - \frac{1}{8}\,r(1)
\end{aligned}
$$
이다. 오른쪽의 세 항은 각각 $\frac{1}{2} \cdot \frac{1}{8}$, $\frac{3}{8} \cdot \frac{1}{8}$, $\frac{1}{8} \cdot \frac{1}{8}$ 이하이고 이 세 수의 합이 $\frac{1}{8}$이므로 세 곳 모두 등호이다. 특히 $r(0) = r(1) = -\frac{1}{8}$이므로 $m(0) = \frac{1}{8}$, $m(1) = \frac{9}{8}$이다. $M$의 원소는 두 점에서의 값으로 정해지므로 $m = m_0$이다.
:::

:::exercise[두 방정식을 만족하는 짧은 벡터]
스칼라는 $\mathbb{R}$이고 $X = \ell^1(\mathbb{N})$, $w(n) = \frac{n}{n + 1}$이라 하자.
$$
\begin{aligned}
\varphi_1(x) &= \sum_{n} x(n), \\
\varphi_2(x) &= \sum_{n} (-1)^n\,w(n)\,x(n)
\end{aligned}
$$
으로 둔다.

1. 모든 실수 $a_1$, $a_2$에서 $\lVert a_1 \varphi_1 + a_2 \varphi_2 \rVert_{\mathrm{op}} = |a_1| + |a_2|$임을 보여라.
2. 실수 $c_1$, $c_2$가 주어졌을 때 [[helly-lemma-for-functionals|헬리의 보조정리]]의 (1)의 (a)가 성립하는 가장 작은 $\gamma \ge 0$을 구하라.
3. $(c_1, c_2) = (1, 0)$이면 $\varphi_1(x) = c_1$, $\varphi_2(x) = c_2$, $\lVert x \rVert_{\ell^1} = \gamma$인 $x$가 있고, $(c_1, c_2) = (0, 1)$이면 그런 $x$가 없음을 보여라.
4. $(c_1, c_2) = (0, 1)$일 때, $\varepsilon > 0$마다 (b)의 $x$를 식으로 적어라.
:::

:::solution
**1.** $a_1 \varphi_1 + a_2 \varphi_2$는 $y(n) = a_1 + (-1)^n\,w(n)\,a_2$가 주는 범함수이므로 그 노름은 $\sup_n |y(n)|$이다([[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (1)). $0 < w(n) < 1$이므로 이 상한은 $|a_1| + |a_2|$ 이하이다. $w(n)$은 $1$로 수렴하므로 짝수 번째 항은 $a_1 + a_2$로, 홀수 번째 항은 $a_1 - a_2$로 수렴한다. 따라서 상한은 $\max\{|a_1 + a_2|,\ |a_1 - a_2|\} = |a_1| + |a_2|$ 이상이다.

**2.** 조건 (a)는 모든 $a_1$, $a_2$에서 $|a_1 c_1 + a_2 c_2| \le \gamma\,(|a_1| + |a_2|)$라는 것이다. $(a_1, a_2)$가 $(1, 0)$, $(0, 1)$일 때를 보면 $\gamma \ge \max\{|c_1|, |c_2|\}$이고, $\gamma = \max\{|c_1|, |c_2|\}$이면 부등식이 성립한다. 가장 작은 $\gamma$는 $\max\{|c_1|, |c_2|\}$이다.

**3.** 두 경우 모두 $\gamma = 1$이다. $x = \frac{4}{7}e_1 + \frac{3}{7}e_2$라 하면 $\lVert x \rVert_{\ell^1} = 1$, $\varphi_1(x) = 1$이고
$$
\varphi_2(x) = -\frac{1}{2} \cdot \frac{4}{7} + \frac{2}{3} \cdot \frac{3}{7} = 0
$$
이다.

$\varphi_2(x) = 1$이면 $x \ne 0$이므로 $x(n) \ne 0$인 $n$이 있고, 그 $n$에서 $w(n)\,|x(n)| < |x(n)|$이다. 따라서
$$
\begin{aligned}
1 = |\varphi_2(x)| &\le \sum_{n} w(n)\,|x(n)| \\
&< \lVert x \rVert_{\ell^1}
\end{aligned}
$$
이다. 노름이 $1$인 $x$는 없다.

**4.** 자연수 $k$에 대하여 $s_k = \bigl(w(2k) + w(2k - 1)\bigr)^{-1}$이고
$$
x_k = s_k\,(e_{2k} - e_{2k-1})
$$
이라 하자. $\varphi_1(x_k) = 0$이고 $\varphi_2(x_k) = s_k\bigl(w(2k) + w(2k - 1)\bigr) = 1$이며 $\lVert x_k \rVert_{\ell^1} = 2s_k$이다. $w(2k) > w(2k - 1) = 1 - \frac{1}{2k}$이므로
$$
2s_k < \frac{2k}{2k - 1} = 1 + \frac{1}{2k - 1}
$$
이다. $2k - 1 \ge \frac{1}{\varepsilon}$인 $k$를 잡으면 $\lVert x_k \rVert_{\ell^1} < 1 + \varepsilon$이다.
:::

:::exercise[초평면에 가장 가까운 점이 있는 때]
$X$가 $\mathbb{K}$ 위의 노름공간이고 $\varphi \in X'$, $\varphi \ne o$, $N = \operatorname{Ker} \varphi$이며 $x \in X - N$이라 하자.

1. $\lVert x - m \rVert_X = \operatorname{dist}(x, N)$인 $m \in N$이 있는 것은, 정확히 $|\varphi(u)| = \lVert \varphi \rVert_{\mathrm{op}}$인 단위벡터 $u \in X$가 있을 때임을 보여라.
2. $X = \ell^1(\mathbb{N})$이고 $y \in \ell^\infty(\mathbb{N})$, $y \ne 0$이며 $\varphi(z) = \sum_n z(n)\,y(n)$이라 하자. $x$에서 가장 가까운 $N$의 점이 있는 것은 정확히 $|y(n)| = \lVert y \rVert_{\ell^\infty}$인 $n$이 있을 때임을 보여라.
3. 2번에서 $y(n) = \frac{n}{n + 1}$이면 어떻게 되는가? 이 $N$은 [[uniformly-convex-space|고르게 볼록한 공간]]의 (3)의 어느 가정이 없을 때의 예인가?
:::

:::solution
**1.** $m \in N$이면 $|\varphi(x)| = |\varphi(x - m)| \le \lVert \varphi \rVert_{\mathrm{op}}\,\lVert x - m \rVert_X$이다. 한편 $\varphi(u) \ne 0$인 단위벡터 $u$마다
$$
m_u = x - \frac{\varphi(x)}{\varphi(u)}\,u
$$
는 $N$의 원소이고 $\lVert x - m_u \rVert_X = \frac{|\varphi(x)|}{|\varphi(u)|}$이다. $|\varphi(u)|$의 상한이 $\lVert \varphi \rVert_{\mathrm{op}}$이므로([[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (3)) $\operatorname{dist}(x, N) = \frac{|\varphi(x)|}{\lVert \varphi \rVert_{\mathrm{op}}}$이다.

$|\varphi(u)| = \lVert \varphi \rVert_{\mathrm{op}}$인 단위벡터 $u$가 있으면 $m_u$가 거리를 이룬다. 거꾸로 $m \in N$이 거리를 이루면, $x \ne m$이므로 $u = \lVert x - m \rVert_X^{-1}(x - m)$은 단위벡터이고
$$
\begin{aligned}
|\varphi(u)| &= \frac{|\varphi(x)|}{\operatorname{dist}(x, N)} \\
&= \lVert \varphi \rVert_{\mathrm{op}}
\end{aligned}
$$
이다.

**2.** $s = \lVert y \rVert_{\ell^\infty}$라 하면 $\lVert \varphi \rVert_{\mathrm{op}} = s$이다([[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (1)). $|y(n)| = s$인 $n$이 있으면 $|\varphi(e_n)| = s$이므로 1번에 의해 가장 가까운 점이 있다.

모든 $n$에서 $|y(n)| < s$라 하자. 단위벡터 $u$에는 $u(n) \ne 0$인 $n$이 있고 그 $n$에서 $|u(n)\,y(n)| < s\,|u(n)|$이므로
$$
\begin{aligned}
|\varphi(u)| &\le \sum_{n} |u(n)|\,|y(n)| \\
&< s \sum_{n} |u(n)| = s
\end{aligned}
$$
이다. 1번에 의해 가장 가까운 점이 없다.

**3.** 상한 $1$을 이루는 항이 없으므로, $N$ 밖의 어떤 점에도 $N$에서 가장 가까운 점이 없다. $N$은 공집합이 아닌 닫힌 볼록집합이고 $\ell^1(\mathbb{N})$은 바나흐 공간이다. 빠진 가정은 공간이 고르게 볼록하다는 것이다. 실제로 $\ell^1(\mathbb{N})$은 고르게 볼록하지 않다(고르게 볼록한 공간의 (5)).
:::

:::exercise[노름을 지키는 연장이 늘 하나일 조건]
$X$가 $\mathbb{K}$ 위의 노름공간이라 하자. 다음 두 조건을 생각한다.

- (a) $\lVert \varphi \rVert_{\mathrm{op}} \le 1$, $\lVert \psi \rVert_{\mathrm{op}} \le 1$이고 $\varphi \ne \psi$인 모든 $\varphi, \psi \in X'$에서 $\bigl\lVert \frac{1}{2}(\varphi + \psi) \bigr\rVert_{\mathrm{op}} < 1$이다.
- (b) $X$의 부분공간 $M$과 $f \in M'$마다, $F|_M = f$이고 $\lVert F \rVert_{\mathrm{op}} = \lVert f \rVert_{\mathrm{op}}$인 $F \in X'$은 많아야 하나이다.

1. (a)이면 (b)임을 보여라.
2. (b)이면 (a)임을 보여라. (a)를 어기는 $\varphi$, $\psi$가 있을 때 $M = \operatorname{Ker}(\varphi - \psi)$를 생각하라.
3. $1 < p \le 2$이면 $\ell^p(\mathbb{N})$의 부분공간 위의 모든 유계 범함수가 노름을 지키는 연장을 정확히 하나 가짐을 보여라.
:::

:::solution
**1.** $F$와 $G$가 $f$의 노름을 지키는 연장이고 $F \ne G$라 하자. $r = \lVert f \rVert_{\mathrm{op}}$라 하면 $r > 0$이다. $r = 0$이면 $F = G = o$이기 때문이다. $r^{-1}F$와 $r^{-1}G$에 (a)를 쓰면 $\bigl\lVert \frac{1}{2}(F + G) \bigr\rVert_{\mathrm{op}} < r$이다. 그런데 $\frac{1}{2}(F + G)$도 $M$에서 $f$와 같으므로 노름이 $r$ 이상이어서 모순이다.

**2.** 대우를 보인다. $\varphi \ne \psi$이고 두 노름이 $1$ 이하이며 $\bigl\lVert \frac{1}{2}(\varphi + \psi) \bigr\rVert_{\mathrm{op}} = 1$이라 하자. $\chi = \varphi - \psi$, $M = \operatorname{Ker} \chi$이고 $\chi(z) = 1$인 $z \in X$를 하나 정한다. $\varphi|_M = \psi|_M$이다.

$0 < \eta < \frac{1}{4}$인 실수 $\eta$를 잡자. 노름이 $1$이라는 것에서 $\bigl|\frac{1}{2}(\varphi + \psi)(u)\bigr| > 1 - \eta$이고 $\lVert u \rVert_X \le 1$인 $u$가 있고, 절댓값이 $1$인 스칼라를 곱해 $\frac{1}{2}(\varphi + \psi)(u)$가 양의 실수라 해도 된다. $\operatorname{Re} \varphi(u) \le 1$이고 $\operatorname{Re} \psi(u) \le 1$이므로 두 실수부는 모두 $1 - 2\eta$보다 크다. 두 값의 절댓값은 $1$ 이하이므로 허수부의 절댓값은
$$
\sqrt{1 - (1 - 2\eta)^2} \le 2\sqrt{\eta}
$$
이하이다($\mathbb{K} = \mathbb{R}$이면 $0$이다). 따라서
$$
|\chi(u)| \le 2\eta + 4\sqrt{\eta} \le 6\sqrt{\eta}
$$
이다. $m = u - \chi(u)\,z$라 하면 $\chi(m) = 0$이므로 $m \in M$이고
$$
\begin{aligned}
\lVert m \rVert_X &\le 1 + 6\sqrt{\eta}\,\lVert z \rVert_X, \\
|\varphi(m)| &\ge 1 - 2\eta - 6\sqrt{\eta}\,\lVert z \rVert_X
\end{aligned}
$$
이다. $|\varphi(m)| \le \lVert \varphi|_M \rVert_{\mathrm{op}}\,\lVert m \rVert_X$이고 $\eta$는 얼마든지 작을 수 있으므로 $\lVert \varphi|_M \rVert_{\mathrm{op}} \ge 1$이다.

한편 $\lVert \varphi|_M \rVert_{\mathrm{op}} \le \lVert \varphi \rVert_{\mathrm{op}} \le 1$이고 $\psi$에서도 같으므로, $f = \varphi|_M = \psi|_M$의 노름과 $\varphi$, $\psi$의 노름은 모두 $1$이다. $f$는 노름을 지키는 서로 다른 두 연장을 가지므로 (b)가 성립하지 않는다.

**3.** $q$를 $p$의 켤레 지수라 하면 $2 \le q < \infty$이다. [[uniformly-convex-space|고르게 볼록한 공간]]의 (2)의 (ii)와 (1)의 (ii)에 의해 $\ell^q(\mathbb{N})$의 서로 다른 두 점의 노름이 $1$ 이하이면 가운데 점의 노름은 $1$보다 작다. [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (3)에 의해 $\ell^p(\mathbb{N})'$은 $\ell^q(\mathbb{N})$과 노름을 보존하며 동형이므로 (a)가 성립한다. 1번에 의해 연장은 많아야 하나이고, $\ell^p(\mathbb{N})$은 가분이므로 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]]의 (2)와 (7)에 의해 하나는 있다.
:::

:::exercise[부분공간과 몫에서 전체의 반사성으로]
$X$가 $\mathbb{K}$ 위의 정렬 가분 노름공간이고 $M$이 $X$의 닫힌 부분공간이라 하자.

1. $M$과 $X/M$이 반사적이면 $X$가 반사적임을 보여라.
2. $M$이 $\mathrm{c}_0(\mathbb{N})$의 닫힌 부분공간이고 $\mathrm{c}_0(\mathbb{N})/M$이 유한차원이면 $M$은 반사적이지 않음을 보여라.
:::

:::solution
**1.** $\omega \in X''$이라 하자. $\pi_M : X \to X/M$은 몫사상이다. [[annihilator-in-the-dual-space|쌍대공간의 소멸 부분공간]]의 (2)에 의해 $g$를 $g \circ \pi_M$으로 보내는 사상은 $(X/M)'$에서 $\operatorname{Ann}_{X'}(M)$으로의 노름을 보존하는 전단사 선형사상이다. 따라서 $g$를 $\omega(g \circ \pi_M)$으로 보내는 함수는 $(X/M)''$의 원소이다. $X/M$이 반사적이므로 모든 $g \in (X/M)'$에서
$$
\omega(g \circ \pi_M) = g(\xi)
$$
인 $\xi \in X/M$이 있다. $\xi$의 대표 $x \in X$를 하나 잡으면 $g(\xi) = (g \circ \pi_M)(x)$이다. 곧 $\omega_1 = \omega - J_X x$는 $\operatorname{Ann}_{X'}(M)$에서 $0$이다.

소멸 부분공간은 $X'$의 닫힌 부분공간이므로, [[quotient-of-a-normed-space|노름공간의 몫]]의 (2)에 의해 $\omega_1$은 $X'/\operatorname{Ann}_{X'}(M)$ 위의 유계 범함수로 지나간다. 소멸 부분공간의 (3)의 (i)에 의해 $\varphi + \operatorname{Ann}_{X'}(M)$을 $\varphi|_M$으로 보내는 사상은 이 몫에서 $M'$으로의 노름을 보존하는 전단사 선형사상이다. 따라서 모든 $\varphi \in X'$에서 $\omega_1(\varphi) = \theta(\varphi|_M)$인 $\theta \in M''$이 있다. $M$이 반사적이므로 $\theta = J_M m$인 $m \in M$이 있고
$$
\omega_1(\varphi) = (\varphi|_M)(m) = \varphi(m)
$$
이다. 그러므로 $\omega = J_X(x + m)$이다.

곧 $J_X$는 전사이다. $X$가 정렬 가분이므로 [[bidual-and-reflexive-space|두 번 쌍대공간과 반사적인 노름공간]]의 (1)에 의해 $X$는 반사적이다.

**2.** 유한차원 공간은 반사적이므로(두 번 쌍대공간과 반사적인 노름공간의 (2)) $\mathrm{c}_0(\mathbb{N})/M$은 반사적이다. $\mathrm{c}_0(\mathbb{N})$은 가분이므로 정렬 가분이다. $M$이 반사적이면 1번에 의해 $\mathrm{c}_0(\mathbb{N})$이 반사적이어야 하는데, 이것은 [[reflexivity-examples|반사적인 공간과 그렇지 않은 공간]]의 (2)와 어긋난다.
:::

:::exercise[가장 가까운 점을 주는 사상]
$X$가 $\mathbb{K}$ 위의 고르게 볼록한 바나흐 공간이고 $C$가 $X$의 공집합이 아닌 닫힌 볼록집합이라 하자. $x \in X$에 $C$에서 가장 가까운 점을 대응시키는 사상을 $P : X \to C$라 한다.

1. $P$가 연속임을 보여라.
2. 스칼라가 $\mathbb{R}$이고 $X = \ell^4(\{1, 2, 3\})$, $C = \{(t, t, t) : t \in \mathbb{R}\}$일 때 $P(1, 0, 0)$을 구하고, $P$가 선형이 아님을 보여라.
:::

:::solution
[[uniformly-convex-space|고르게 볼록한 공간]]의 (3)에 의해 가장 가까운 점은 정확히 하나 있으므로 $P$가 정해진다.

**1.** $x \in X$를 정하고 $y = P(x)$, $d = \operatorname{dist}(x, C) = \lVert x - y \rVert_X$라 하자. $x' \in X$에 대하여 $s = \lVert x - x' \rVert_X$, $y' = P(x')$이라 하면, 점에서 집합까지의 거리는 $1$-립시츠이므로([[distance-to-a-set|점과 집합 사이의 거리]]의 (3))
$$
\begin{aligned}
\lVert x - y' \rVert_X &\le s + \operatorname{dist}(x', C) \\
&\le d + 2s
\end{aligned}
$$
이다.

$d = 0$이면 $y = x$이므로 $\lVert y' - y \rVert_X \le 2s$이고, $P$는 $x$에서 연속이다.

$d > 0$이라 하자. $\eta > 0$이 실수이고 $\varepsilon = \min\bigl\{2, \frac{\eta}{2d}\bigr\}$이라 하고, $\delta > 0$을 고른 볼록성의 정의가 $\varepsilon$에 주는 수라 하자. $R = d + 2s$라 할 때 $R \le 2d$이고 $(1 - \delta)R < d$일 만큼 $s$가 작으면 $\lVert y' - y \rVert_X < \eta$임을 보이면 된다. 그렇지 않다면 $\lVert y' - y \rVert_X \ge \eta \ge \varepsilon R$이고 $x - y$와 $x - y'$의 노름은 $R$ 이하이므로, 고르게 볼록한 공간의 (1)의 (iii)에 의해
$$
\begin{aligned}
\Bigl\lVert x - \frac{y + y'}{2} \Bigr\rVert_X &\le (1 - \delta)R \\
&< d
\end{aligned}
$$
이다. $C$는 볼록집합이므로 $\frac{1}{2}(y + y') \in C$이고, 이것은 $d$가 거리라는 것과 어긋난다.

**2.** $X$는 유한차원이므로 바나흐 공간이고 고르게 볼록하다(고르게 볼록한 공간의 (2)의 (ii)). $(1, 0, 0)$에서 $(t, t, t)$까지의 거리의 네제곱은 $g(t) = (1 - t)^4 + 2t^4$이고
$$
g'(t) = 8t^3 - 4(1 - t)^3
$$
은 증가하는 함수이다. $g'(t) = 0$인 것은 $1 - t = 2^{1/3}\,t$일 때이므로 $g$는 $t_0 = \dfrac{1}{1 + 2^{1/3}}$에서만 가장 작다. 곧 $P(1, 0, 0) = (t_0, t_0, t_0)$이다.

좌표를 바꾸어도 노름과 $C$가 그대로이므로 $P(0, 1, 0)$과 $P(0, 0, 1)$도 $(t_0, t_0, t_0)$이다. $P$가 선형이면 세 벡터의 합 $(1, 1, 1)$에서의 값이 $(3t_0, 3t_0, 3t_0)$이어야 한다. 그러나 $(1, 1, 1) \in C$이므로 $P(1, 1, 1) = (1, 1, 1)$이고, $2^{1/3} < 2$이므로 $3t_0 > 1$이다. 따라서 $P$는 선형이 아니다.
:::
