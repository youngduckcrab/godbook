---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[세 범함수의 최댓값에 눌린 연장]
$\mathbb{R}^2$에서
$$
\begin{aligned}
&p(x_1, x_2) \\
&\quad = \max\{2x_1,\ x_2,\ -x_1 - x_2\}
\end{aligned}
$$
로 두고, $M = \{(t, t) : t \in \mathbb{R}\}$ 위에서 $f(t, t) = t$라 하자.

1. $p$가 부분선형 범함수이고 반노름은 아님을 보여라. $p$의 값은 음수일 수 있는가?
2. $f$의 $\mathbb{R}^2$ 위의 $p$에 눌린 연장을 모두 구하라.
3. $M$ 위의 선형범함수 $f_\gamma(t, t) = \gamma t$가 $p$에 눌린 연장을 갖는 실수 $\gamma$를 모두 구하라.
:::

:::solution
**1.** $\ell_1(x) = 2x_1$, $\ell_2(x) = x_2$, $\ell_3(x) = -x_1 - x_2$라 하자. 각 $i$에서 $\ell_i(x + y) = \ell_i(x) + \ell_i(y) \le p(x) + p(y)$이므로 $p(x + y) \le p(x) + p(y)$이고, $t \ge 0$이면 $p(tx) = t\,p(x)$이다. 따라서 $p$는 [[sublinear-functional-and-seminorm|부분선형 범함수]]이다. $p(1, 0) = 2$이고 $p(-1, 0) = 1$이므로 반노름이 아니다.

$\ell_1(x) + 2\,\ell_2(x) + 2\,\ell_3(x) = 0$이므로 세 수가 모두 음수일 수는 없다. 곧 $p(x) \ge 0$이고, 값은 음수일 수 없다.

**2.** $p(t, t) = \max\{2t, t, -2t\} \ge t$이므로 $f$는 $M$에서 $p$에 눌린다. $v = (1, 0)$이라 하면 $\mathbb{R}^2 = M + \mathbb{R}v$이고 $v \notin M$이다. [[hahn-banach-for-sublinear-functionals|부분선형 범함수에 눌린 연장]]의 (1)의 두 수를 구한다.
$$
\begin{aligned}
&f(t, t) - p(t - 1, t) \\
&\quad = t - \max\{2t - 2,\ t,\ 1 - 2t\} \\
&\quad = \min\{2 - t,\ 0,\ 3t - 1\}
\end{aligned}
$$
은 $0$ 이하이고 $t = 1$에서 $0$이므로 $\alpha(v) = 0$이다. 또
$$
\begin{aligned}
&p(t + 1, t) - f(t, t) \\
&\quad = \max\{2t + 2,\ t,\ -2t - 1\} - t \\
&\quad = \max\{t + 2,\ 0,\ -3t - 1\}
\end{aligned}
$$
이다. $t \ge -\frac{3}{4}$이면 $t + 2 \ge \frac{5}{4}$이고, $t \le -\frac{3}{4}$이면 $-3t - 1 \ge \frac{5}{4}$이며, $t = -\frac{3}{4}$에서 값이 $\frac{5}{4}$이다. 따라서 $\beta(v) = \frac{5}{4}$이다.

같은 항목의 (1)에 의해 연장은 $0 \le s \le \frac{5}{4}$인 실수 $s$마다 $g(1, 0) = s$인 것이 하나씩 있다. $g(0, 1) = f(1, 1) - s = 1 - s$이므로
$$
g(x_1, x_2) = s x_1 + (1 - s) x_2
$$
이다.

**3.** $p$에 눌리는 $\mathbb{R}^2$ 위의 선형범함수는 영공간 위의 영사상의 $p$에 눌린 연장과 같은 말이다. $\mathbb{R}^2$은 가분이고([[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (8)의 (i)), 좌표의 절댓값의 최댓값을 노름으로 하면 $p(x) \le 2\,\lVert x \rVert$이므로 연장의 (6)에 의해 그 (5)를 쓸 수 있다. $u = (1, 1)$에서의 값 전체는
$$
[-p(-u),\ p(u)] = [-2, 2]
$$
이다. $f_\gamma$의 눌린 연장은 $u$에서 값이 $\gamma$인 눌린 선형범함수이므로, 구하는 $\gamma$는 정확히 $-2 \le \gamma \le 2$인 실수이다.
:::

:::exercise[이웃한 두 좌표가 같은 수열에서 정한 범함수]
$X = \mathrm{c}_0(\mathbb{N})$이고
$$
\begin{aligned}
&M = \{x \in X : \text{모든 } k \in \mathbb{N} \text{에서} \\
&\qquad\quad x(2k - 1) = x(2k)\}
\end{aligned}
$$
이라 하자. $M$ 위에서 $h(x) = \sum_{k \in \mathbb{N}} 2^{-k}\, x(2k)$로 둔다.

1. $\lVert h \rVert_{\mathrm{op}} = 1$임을 보여라.
2. $h$의 노름을 지키는 $X$ 위의 연장을 모두 구하라.
:::

:::solution
**1.** $|h(x)| \le \sum_{k} 2^{-k}\, \lVert x \rVert_{\ell^\infty} = \lVert x \rVert_{\ell^\infty}$이므로 $\lVert h \rVert_{\mathrm{op}} \le 1$이다. 자연수 $N$에 대하여 처음 $2N$개의 좌표가 $1$이고 나머지가 $0$인 수열은 $M$의 원소이고 노름이 $1$이며, $h$의 값은 $\sum_{k=1}^{N} 2^{-k} = 1 - 2^{-N}$이다. 따라서 $\lVert h \rVert_{\mathrm{op}} = 1$이다.

**2.** [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (4)에 의해 $X$ 위의 유계 범함수는 $y \in \ell^1(\mathbb{N})$으로 정해지는 $\psi_y(x) = \sum_n x(n)\,y(n)$이고 노름은 $\lVert y \rVert_{\ell^1}$이다.

$\psi_y$가 $h$의 연장인 조건을 구하자. $e_{2k-1} + e_{2k} \in M$에서의 값을 비교하면
$$
y(2k - 1) + y(2k) = 2^{-k}
$$
가 모든 $k$에서 성립해야 한다. 거꾸로 이 식이 성립하면, $x \in M$에서 절대합가능한 함수의 합을 두 개씩 묶어([[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수]]의 (3)의 (iii))
$$
\begin{aligned}
&\psi_y(x) \\
&\quad = \sum_{k} x(2k)\bigl(y(2k - 1) + y(2k)\bigr) \\
&\quad = h(x)
\end{aligned}
$$
이다.

이때 모든 $k$에서 $|y(2k - 1)| + |y(2k)| \ge 2^{-k}$이고
$$
\begin{aligned}
\lVert y \rVert_{\ell^1} &= \sum_{k} \bigl(|y(2k - 1)| + |y(2k)|\bigr) \\
&\ge \sum_{k} 2^{-k} = 1
\end{aligned}
$$
이다. 등호가 성립하는 것은 정확히 모든 $k$에서 $|y(2k - 1)| + |y(2k)| = 2^{-k}$일 때이다. 합이 $2^{-k}$인 두 수의 실수부의 합도 $2^{-k}$이므로, 이것은 두 수의 절댓값이 각각 실수부와 같다는 것, 곧 두 수가 $0$ 이상인 실수라는 것과 같은 말이다. 따라서 노름을 지키는 연장은 함수 $s : \mathbb{N} \to [0, 1]$마다 하나씩 있는
$$
\begin{aligned}
&F_s(x) = \sum_{k \in \mathbb{N}} 2^{-k} \bigl( s(k)\,x(2k - 1) \\
&\qquad\qquad + (1 - s(k))\,x(2k) \bigr)
\end{aligned}
$$
들이고, 서로 다른 $s$는 서로 다른 연장을 준다.
:::

:::exercise[무한히 많은 벡터에서 값을 미리 정하기]
$X$가 $\mathbb{K}$ 위의 정렬 가분 노름공간이고 $C \ge 0$이 실수라 하자. $I$는 집합이고 $s \in I$마다 $x_s \in X$와 $\gamma_s \in \mathbb{K}$가 주어져 있다.

1. 다음 둘이 서로 같은 말임을 보여라.
   - (a) $\lVert \varphi \rVert_{\mathrm{op}} \le C$이고 모든 $s \in I$에서 $\varphi(x_s) = \gamma_s$인 $\varphi \in X'$이 있다.
   - (b) 모든 유한집합 $F \subseteq I$와 함수 $a : F \to \mathbb{K}$에서
     $$
     \begin{aligned}
     &\Bigl| \sum_{s \in F} a(s)\,\gamma_s \Bigr| \\
     &\quad \le C\, \Bigl\lVert \sum_{s \in F} a(s)\,x_s \Bigr\rVert_X
     \end{aligned}
     $$
     이다.
2. $C([0, 1], \mathbb{R})$에서 정수 $n \ge 0$마다 $p_n(t) = t^n$이라 하자. 아래의 수열마다, 모든 $n \ge 0$에서 $\varphi(p_n) = \gamma_n$인 유계 범함수 $\varphi$가 있는지 판정하라.
   - (i) $\gamma_n = 2^{-n}$
   - (ii) $\gamma_n = n$
   - (iii) $n$이 짝수이면 $\gamma_n = 1$, 홀수이면 $\gamma_n = 0$
3. 2번에서 그런 $\varphi$는 있으면 하나뿐임을 보여라.
:::

:::solution
**1.** (a)이면 (b)의 왼쪽은 $\bigl|\varphi\bigl(\sum_{s \in F} a(s)\,x_s\bigr)\bigr|$이므로 (b)가 성립한다.

(b)가 성립한다고 하자. $M$을 $\sum_{s \in F} a(s)\,x_s$의 꼴인 벡터 전체의 집합이라 하자. 두 유한집합의 합집합으로 첨자를 넓히고 새 자리의 계수를 $0$으로 두면 그런 두 벡터의 합도 같은 꼴이므로 $M$은 $X$의 부분공간이다. $M$ 위에서
$$
f\Bigl(\sum_{s \in F} a(s)\,x_s\Bigr) = \sum_{s \in F} a(s)\,\gamma_s
$$
로 정하자. 한 벡터를 $F$, $a$와 $G$, $b$로 두 가지로 적었으면 $F \cup G$ 위에서 두 계수의 차에 (b)를 쓴다. 오른쪽이 $0$이므로 두 값이 같고, $f$는 잘 정해진다. $f$는 선형이고 (b)에 의해 모든 $m \in M$에서 $|f(m)| \le C\,\lVert m \rVert_X$이므로 $f \in M'$이고 $\lVert f \rVert_{\mathrm{op}} \le C$이다. [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]]의 (2)가 주는 연장이 (a)의 $\varphi$이다.

**2.** $C([0, 1], \mathbb{R})$는 가분이므로([[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (8)의 (ii)) 1번을 쓸 수 있다.

(i) 있다. $\varphi(g) = g\bigl(\frac{1}{2}\bigr)$은 노름이 $1$ 이하인 범함수이고 $\varphi(p_n) = 2^{-n}$이다.

(ii) 없다. 있으면 $n = |\varphi(p_n)| \le \lVert \varphi \rVert_{\mathrm{op}}\,\lVert p_n \rVert_\infty = \lVert \varphi \rVert_{\mathrm{op}}$가 모든 $n$에서 성립해야 한다.

(iii) 없다. 자연수 $n$에 대하여 $q_n(t) = (1 - t)^n$이라 하자. $\lVert q_n \rVert_\infty = 1$이고 [[binomial-theorem|이항정리]]의 (1)에 의해 $q_n$에서 $p_k$의 계수는 $(-1)^k\, C(n, k)$이다. $\varphi$가 있으면
$$
\begin{aligned}
\varphi(q_n) &= \sum_{\substack{0 \le k \le n \\ k \text{는 짝수}}} C(n, k) \\
&= \frac{(1 + 1)^n + (1 - 1)^n}{2} \\
&= 2^{n-1}
\end{aligned}
$$
이어야 한다. 그러면 모든 자연수 $n$에서 $2^{n-1} \le \lVert \varphi \rVert_{\mathrm{op}}$가 되어 모순이다.

**3.** $\varphi$와 $\psi$가 둘 다 그런 범함수이면 $\varphi - \psi$는 모든 $p_n$의 일차결합에서 $0$이다. [[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 (5)의 (ii)에 의해 그 일차결합 전체는 $C([0, 1], \mathbb{R})$에서 조밀하고 $\varphi - \psi$는 연속이므로 $\varphi = \psi$이다.
:::

:::exercise[수렴하는 수열의 극한을 양의 범함수로 넓히기]
스칼라는 $\mathbb{R}$이고 $\ell^\infty(\mathbb{N})$이 정렬 가분이라 하자. 모든 항이 $1$인 수열을 $\mathbf{1}$이라 하고, $x, y \in \ell^\infty(\mathbb{N})$에 대하여 모든 $n$에서 $x(n) \le y(n)$이면 $x \le y$로 쓴다. $M$은 $\mathbf{1} \in M$인 $\ell^\infty(\mathbb{N})$의 부분공간이고, 선형범함수 $f : M \to \mathbb{R}$는 $f(\mathbf{1}) = 1$이며 $0 \le m$인 모든 $m \in M$에서 $f(m) \ge 0$이다. $p(x) = \sup_n x(n)$으로 둔다.

1. $N$이 $\mathbf{1}$을 품는 $\ell^\infty(\mathbb{N})$의 부분공간이고 $L : N \to \mathbb{R}$가 선형이라 하자. $L(\mathbf{1}) = 1$이고 $0 \le x$인 모든 $x \in N$에서 $L(x) \ge 0$인 것은, 정확히 $N$에서 $L \le p$일 때임을 보여라.
2. $f$의 연장이면서 $0 \le x$인 모든 $x$에서 값이 $0$ 이상인 $\ell^\infty(\mathbb{N})$ 위의 선형범함수가 있음을 보여라. 이런 연장을 양의 연장이라 하자. $x \in \ell^\infty(\mathbb{N})$에서 양의 연장의 값 전체가 닫힌구간 $[\alpha, \beta]$이고
   $$
   \begin{aligned}
   \alpha &= \sup\{f(m) : \\
   &\qquad m \in M,\ m \le x\}, \\
   \beta &= \inf\{f(m) : \\
   &\qquad m \in M,\ x \le m\}
   \end{aligned}
   $$
   임을 보여라.
3. $M$이 수렴하는 실수열 전체이고 $f(m) = \lim_{n \to \infty} m(n)$일 때 $\alpha$와 $\beta$를 구하라. $x = (1, 0, 1, 0, \dots)$에서 양의 연장의 값과 바나흐 극한의 값을 비교하라.
:::

:::solution
**1.** $L(\mathbf{1}) = 1$이고 $0 \le x$에서 $L(x) \ge 0$이라 하자. $x \in N$이면 $p(x)\mathbf{1} - x \in N$이고 모든 항이 $0$ 이상이므로 $p(x) - L(x) \ge 0$이다.

거꾸로 $L \le p$라 하자. $0 \le x$이면 $L(-x) \le p(-x) \le 0$이므로 $L(x) \ge 0$이다. 또 $L(\mathbf{1}) \le p(\mathbf{1}) = 1$이고 $-L(\mathbf{1}) \le p(-\mathbf{1}) = -1$이므로 $L(\mathbf{1}) = 1$이다.

**2.** $p(x + y) \le p(x) + p(y)$이고 $t \ge 0$이면 $p(tx) = t\,p(x)$이므로 $p$는 부분선형이고, $p(x) \le \lVert x \rVert_{\ell^\infty}$이다. 1번에 의해 $M$에서 $f \le p$이고, $f$의 양의 연장은 정확히 $p$에 눌린 연장이다. $\ell^\infty(\mathbb{N})$이 정렬 가분이므로 [[hahn-banach-for-sublinear-functionals|부분선형 범함수에 눌린 연장]]의 (4)에 의해 양의 연장이 있고, (5)에 의해 $x$에서의 값 전체는 $[\alpha(x), \beta(x)]$이다. 여기서
$$
\begin{aligned}
\alpha(x) &= \sup_{m \in M} \bigl(f(m) - p(m - x)\bigr), \\
\beta(x) &= \inf_{m \in M} \bigl(p(m + x) - f(m)\bigr)
\end{aligned}
$$
이다.

$\beta(x) = \beta$를 보이자. $m \in M$이면 $m' = p(m + x)\mathbf{1} - m \in M$은 $x \le m'$이고 $f(m') = p(m + x) - f(m)$이므로 $\beta \le \beta(x)$이다. 거꾸로 $m' \in M$이고 $x \le m'$이면, $m = -m'$일 때 $p(m + x) \le 0$이므로
$$
\begin{aligned}
\beta(x) &\le p(x - m') + f(m') \\
&\le f(m')
\end{aligned}
$$
이다. 따라서 $\beta(x) \le \beta$이다.

$\alpha(x) = \alpha$도 본다. $m \in M$이면 $m' = m - p(m - x)\mathbf{1} \in M$은 $m' \le x$이고 $f(m') = f(m) - p(m - x)$이므로 $\alpha(x) \le \alpha$이다. 거꾸로 $m' \in M$이고 $m' \le x$이면 $p(m' - x) \le 0$이므로 $f(m') \le f(m') - p(m' - x) \le \alpha(x)$이다. 따라서 $\alpha \le \alpha(x)$이다.

**3.** 수렴하는 수열의 극한은 선형이고, 항이 모두 $0$ 이상이면 극한도 $0$ 이상이며 $f(\mathbf{1}) = 1$이므로 가정이 성립한다.

$m \in M$이고 $x \le m$이면 모든 자연수 $n$에서 $\sup_{k \ge n} x(k) \le \sup_{k \ge n} m(k)$이므로 $\limsup_{n \to \infty} x(n) \le f(m)$이다. 한편 $m(n) = \sup_{k \ge n} x(k)$는 $x \le m$이고 $\limsup_{n \to \infty} x(n)$으로 수렴한다([[limit-superior-and-inferior|상극한과 하극한]]의 (2), (4)). 따라서 $\beta = \limsup_{n \to \infty} x(n)$이다. 같은 논증을 하극한에 쓴다. $m \le x$이면 $f(m) \le \liminf_{n \to \infty} x(n)$이고, $m(n) = \inf_{k \ge n} x(k)$에서 등호가 성립하므로 $\alpha = \liminf_{n \to \infty} x(n)$이다.

$x = (1, 0, 1, 0, \dots)$이면 양의 연장의 값은 $[0, 1]$의 모든 수이다. [[banach-limit|바나흐 극한]]은 그 (4)의 (i)에 의해 수렴하는 수열에서 극한을 주므로 양의 연장이지만, (4)의 (iii)에 의해 이 $x$에서의 값은 $\frac{1}{2}$뿐이다. 이동에 변하지 않는다는 조건이 값을 하나로 좁힌다.
:::

:::exercise[볼록집합까지의 거리를 범함수로 재기]
$X$가 $\mathbb{K}$ 위의 정렬 가분 노름공간, $C$가 $X$의 공집합이 아닌 볼록집합이고 $x \in X$, $d = \operatorname{dist}(x, C) > 0$이라 하자.

1. $\varphi \in X'$이 $\lVert \varphi \rVert_{\mathrm{op}} \le 1$이고 $s = \sup\{\operatorname{Re} \varphi(c) : c \in C\}$가 실수이면 $\operatorname{Re} \varphi(x) - s \le d$임을 보여라.
2. $\lVert \varphi \rVert_{\mathrm{op}} = 1$이고 1번의 부등식이 등식이 되는 $\varphi \in X'$이 있음을 보여라.
3. 스칼라를 $\mathbb{R}$로 하고 $X = \ell^1(\mathbb{N})$,
   $$
   \begin{aligned}
   &C = \{y \in X : \\
   &\qquad \text{모든 } n \text{에서 } y(n) \ge 0, \\
   &\qquad \textstyle\sum_{n} y(n) = 1\},
   \end{aligned}
   $$
   $x(n) = (-1)^{n+1}\, 2^{-n}$일 때 $d$를 구하고, 거리를 이루는 $C$의 점과 2번의 $\varphi$를 하나씩 적어라.
:::

:::solution
**1.** $c \in C$이면
$$
\begin{aligned}
\operatorname{Re} \varphi(x) - s &\le \operatorname{Re} \varphi(x) - \operatorname{Re} \varphi(c) \\
&= \operatorname{Re} \varphi(x - c) \\
&\le \lVert x - c \rVert_X
\end{aligned}
$$
이다. $c$에 대한 하한을 취한다.

**2.** 열린 공 $A = B(x, d)$는 볼록집합인 열린집합이고 $A \cap C = \emptyset$이다. [[separation-of-convex-sets-in-a-normed-space|노름공간의 볼록집합의 분리]]의 (2)에 의해 모든 $a \in A$와 $c \in C$에서 $\operatorname{Re} \psi(a) < \gamma \le \operatorname{Re} \psi(c)$인 $\psi \in X'$과 실수 $\gamma$가 있다. 부등식이 엄격하므로 $\psi \ne o$이다. $\varphi = -\lVert \psi \rVert_{\mathrm{op}}^{-1}\,\psi$라 하면 $\lVert \varphi \rVert_{\mathrm{op}} = 1$이고, $\varphi$의 실수부는 $C$에서 위로 유계이며 그 상한 $s$는 모든 $a \in A$에서 $s \le \operatorname{Re} \varphi(a)$이다.

$0 < r < 1$인 실수 $r$을 잡자. $|\varphi(u)| > r$인 단위벡터 $u$가 있고([[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (3)), 절댓값이 $1$인 스칼라를 곱해 $\varphi(u) = |\varphi(u)|$라 해도 된다. $a = x - dr\,u$는 $A$의 점이므로
$$
\begin{aligned}
s &\le \operatorname{Re} \varphi(a) \\
&= \operatorname{Re} \varphi(x) - dr\,\varphi(u) \\
&\le \operatorname{Re} \varphi(x) - dr^2
\end{aligned}
$$
이다. $r$은 $1$보다 작은 아무 양수이므로 $\operatorname{Re} \varphi(x) - s \ge d$이다. 1번과 합치면 등식이다.

**3.** $C$는 볼록집합이다. $x$의 양수인 항의 합은 $\frac{1}{2} + \frac{1}{8} + \cdots = \frac{2}{3}$이고 음수인 항의 절댓값의 합은 $\frac{1}{4} + \frac{1}{16} + \cdots = \frac{1}{3}$이다.

$y_0$을 $x$의 음수인 항을 $0$으로 바꾸고 첫 항에 $\frac{1}{3}$을 더한 수열이라 하자. 항이 모두 $0$ 이상이고 합이 $\frac{2}{3} + \frac{1}{3} = 1$이므로 $y_0 \in C$이고
$$
\lVert x - y_0 \rVert_{\ell^1} = \frac{1}{3} + \frac{1}{3} = \frac{2}{3}
$$
이다. 한편 $\varphi(y) = -\sum_n y(n)$은 노름이 $1$인 범함수이고([[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (1)) $C$에서 값이 늘 $-1$이므로 $s = -1$이다. $\varphi(x) = -\bigl(\frac{2}{3} - \frac{1}{3}\bigr) = -\frac{1}{3}$이므로 $\varphi(x) - s = \frac{2}{3}$이다. 모든 $c \in C$에서 $\lVert x - c \rVert_{\ell^1} \ge \varphi(x) - \varphi(c) = \frac{2}{3}$이므로 $d = \frac{2}{3}$이고, $y_0$과 $\varphi$가 구하는 것이다.
:::

:::exercise[평균이 수렴해도 바나흐 극한이 갈리는 수열]
스칼라는 $\mathbb{R}$이다. $2^k \le n < 2^k + k$인 자연수 $k$가 있으면 $x(n) = 1$, 없으면 $x(n) = 0$이라 하자. 곧 $n = 2$, $n = 4, 5$, $n = 8, 9, 10$처럼 늘어나는 토막에서만 $1$이다. $p$는 [[banach-limit|바나흐 극한]]의 이동 평균의 범함수이다.

1. $\frac{1}{n}\bigl(x(1) + \dots + x(n)\bigr)$이 $0$으로 수렴함을 보여라.
2. $p(x)$와 $-p(-x)$를 구하라.
3. $\ell^\infty(\mathbb{N})$이 정렬 가분이면, 바나흐 극한 $L$의 값 $L(x)$가 될 수 있는 수를 모두 구하라.
4. $L$이 바나흐 극한이고 $(y(n))$이 실수 $s$로 수렴하며 $z \in \ell^\infty(\mathbb{N})$이면, 항마다의 곱 $yz$에서 $L(yz) = s\,L(z)$임을 보여라. 여기서는 정렬 가분을 가정하지 않는다.
:::

:::solution
**1.** $k \le 2^k$이므로 토막들은 서로 겹치지 않는다. $2^k \le n < 2^{k+1}$이면($k \ge 1$) $n$까지의 항 가운데 $1$인 것은 많아야 $1 + 2 + \dots + k = \frac{k(k + 1)}{2}$개이므로
$$
\begin{aligned}
0 &\le \frac{x(1) + \dots + x(n)}{n} \\
&\le \frac{k(k + 1)}{2^{k+1}}
\end{aligned}
$$
이다. $n$이 커지면 $k$도 커지고 오른쪽은 $0$으로 수렴한다.

**2.** 자연수 $n$을 정하자. 토막 $2^n \le j < 2^n + n$의 항 $n$개가 모두 $1$이므로 $A_{n, 2^n}(x) = 1$이다. 모든 이동 평균은 $1$ 이하이므로 $p_n(x) = 1$이고, $n$이 아무 자연수이므로 $p(x) = 1$이다.

또 $2^k - k \ge n$인 자연수 $k$가 있다. $2^k + k$부터 $2^{k+1} - 1$까지의 $2^k - k$개의 항은 모두 $0$이므로 $a = 2^k + k$에서 $A_{n, a}(-x) = 0$이다. $-x$의 이동 평균은 모두 $0$ 이하이므로 $p_n(-x) = 0$이고 $p(-x) = 0$이다. 곧 $-p(-x) = 0$이다.

**3.** 바나흐 극한의 (3)에 의해 값 전체는 $[-p(-x), p(x)] = [0, 1]$이다. 보통의 평균은 $0$으로 수렴하지만 바나흐 극한의 값은 $0$으로 정해지지 않는다. $p$는 어디서 시작하는 창이든 모두 보기 때문이다.

**4.** 수열 $yz - sz$의 $n$번째 항은 $(y(n) - s)\,z(n)$이고 $z$가 유계이므로 $0$으로 수렴한다. 바나흐 극한의 (4)의 (i)에 의해 $L(yz - sz) = 0$이고, $L$이 선형이므로 $L(yz) = s\,L(z)$이다.
:::

:::exercise[단위 공과 틈 없이 맞닿는 초평면]
$X = \ell^1(\mathbb{N})$이고 $w(n) = \frac{n}{n + 1}$, $\varphi(x) = \sum_{n} w(n)\,x(n)$이라 하자. $A = \{x \in X : \lVert x \rVert_{\ell^1} \le 1\}$, $H = \{x \in X : \varphi(x) = 1\}$로 둔다.

1. $\lVert \varphi \rVert_{\mathrm{op}} = 1$이고 모든 $a \in A$에서 $|\varphi(a)| < 1$임을 보여라. 따라서 $A$와 $H$는 서로소인 닫힌 볼록집합이다.
2. 모든 $a \in A$와 $h \in H$에서 $\operatorname{Re} \psi(a) \le \gamma_1 < \gamma_2 \le \operatorname{Re} \psi(h)$인 $\psi \in X'$과 실수 $\gamma_1$, $\gamma_2$는 없음을 보여라.
3. 자연수 $N$에 대하여 $A_N = \{a \in A : n > N \text{이면 } a(n) = 0\}$이라 하자. $A_N$과 $H$는 2번처럼 틈을 두고 가를 수 있음을 보이고, 2번과 달라지는 까닭을 말하라.
:::

:::solution
**1.** [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (1)에 의해 $\lVert \varphi \rVert_{\mathrm{op}} = \sup_n w(n) = 1$이다. $a = 0$이면 $\varphi(a) = 0$이다. $a \in A$이고 $a \ne 0$이면 $a(n) \ne 0$인 $n$에서 $w(n)\,|a(n)| < |a(n)|$이므로
$$
\begin{aligned}
|\varphi(a)| &\le \sum_{n} w(n)\,|a(n)| \\
&< \sum_{n} |a(n)| \le 1
\end{aligned}
$$
이다. 따라서 $A \cap H = \emptyset$이다. $A$는 닫힌 공이고, $H$는 연속인 $\varphi$에 대한 한 점 집합의 역상이므로 둘 다 닫힌집합이고, 둘 다 볼록집합이다.

**2.** 그런 $\psi$, $\gamma_1$, $\gamma_2$가 있다고 하자. 자연수 $n$마다 $e_n \in A$이고 $h_n = \bigl(1 + \frac{1}{n}\bigr)e_n$은 $\varphi(h_n) = \frac{n + 1}{n}\,w(n) = 1$이므로 $H$의 원소이다. 그러면
$$
\begin{aligned}
\gamma_2 - \gamma_1 &\le \operatorname{Re} \psi(h_n) - \operatorname{Re} \psi(e_n) \\
&\le \lVert \psi \rVert_{\mathrm{op}}\,\lVert h_n - e_n \rVert_{\ell^1} \\
&= \frac{1}{n}\,\lVert \psi \rVert_{\mathrm{op}}
\end{aligned}
$$
가 모든 $n$에서 성립하므로 $\gamma_2 \le \gamma_1$이 되어 모순이다.

**3.** $a \in A_N$이면 $w(1) < w(2) < \cdots$이므로 $|\varphi(a)| \le w(N)\,\lVert a \rVert_{\ell^1} \le \frac{N}{N + 1}$이다. 따라서 $\psi = \varphi$, $\gamma_1 = \frac{N}{N + 1}$, $\gamma_2 = 1$로 둘 수 있다.

$A_N$은 유한차원 부분공간의 유계인 닫힌집합이므로 콤팩트이고([[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (5)), [[separation-of-convex-sets-in-a-normed-space|노름공간의 볼록집합의 분리]]의 (3)이 이런 분리를 보장하는 경우이다. $X$는 가분이고 $A$는 유계인 닫힌 볼록집합이지만 콤팩트가 아니다. 유계라는 것만으로는 콤팩트를 대신하지 못하고, $N$이 커지면 틈 $\frac{1}{N + 1}$이 $0$으로 줄어든다.
:::
