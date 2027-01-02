---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[이웃한 두 좌표의 차를 주는 작용소]
$X = \mathrm{c}_0(\mathbb{N})$이고 $(Tx)(n) = x(n) - x(n + 1)$이라 하자. $X'$을 [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (4)로 $\ell^1(\mathbb{N})$과 같게 본다.

1. $T \in \mathscr{L}(X)$이고 $T$가 단사임을 보여라. $T'$을 $\ell^1(\mathbb{N})$의 수열로 적어라.
2. $\operatorname{Ran} T$가 $X$에서 조밀하지만 닫힌집합이 아님을 $T'$을 써서 보여라.
3. $\operatorname{Ran} T$가 급수가 수렴하는 $z \in X$ 전체임을 보이고, $\operatorname{Ran} T$의 원소가 아닌 $X$의 원소를 하나 적어라.
:::

:::solution
**1.** $|x(n) - x(n + 1)| \le 2\,\lVert x \rVert_{\ell^\infty}$이고 $x(n) - x(n + 1)$은 $0$으로 수렴하므로 $T \in \mathscr{L}(X)$이다. $Tx = 0$이면 $x$의 모든 항이 같고 $x(n)$이 $0$으로 수렴하므로 $x = 0$이다.

$y \in \ell^1(\mathbb{N})$에 대하여
$$
\begin{aligned}
&\sum_{n} \bigl(x(n) - x(n + 1)\bigr)\,y(n) \\
&\quad = x(1)\,y(1) \\
&\qquad + \sum_{n \ge 2} x(n)\bigl(y(n) - y(n - 1)\bigr)
\end{aligned}
$$
이다. 따라서 $(T'y)(1) = y(1)$이고 $n \ge 2$이면 $(T'y)(n) = y(n) - y(n - 1)$이다.

**2.** $T'y = 0$이면 $y(1) = 0$이고 차례로 모든 $y(n) = 0$이므로 $T'$은 단사이다. $X$는 가분이므로 [[adjoint-between-banach-spaces|노름공간 사이의 쌍대작용소]]의 (4)의 (ii)에 의해 $\operatorname{Ran} T$는 $X$에서 조밀하다.

자연수 $N$에 대하여 처음 $N$개의 항이 $\frac{1}{N}$이고 나머지가 $0$인 수열을 $y_N$이라 하자. $\lVert y_N \rVert_{\ell^1} = 1$이고 $T'y_N$은 첫째 항이 $\frac{1}{N}$, $N + 1$째 항이 $-\frac{1}{N}$이며 나머지는 $0$이므로 $\lVert T'y_N \rVert_{\ell^1} = \frac{2}{N}$이다. 따라서 $T'$은 아래에서 어림되지 않고, [[closed-range-theorem|닫힌 상 정리]]의 (3)의 (i)에 의해 $T$는 전사가 아니다. $\operatorname{Ran} T$가 닫힌집합이면 조밀하므로 $X$ 전체이어야 하는데 그렇지 않으므로, $\operatorname{Ran} T$는 닫힌집합이 아니다.

**3.** $z = Tx$이면 $\sum_{n=1}^{N} z(n) = x(1) - x(N + 1)$이고 이것은 $x(1)$로 수렴한다. 거꾸로 $z \in X$의 급수가 수렴하면 $x(n) = \sum_{k=n}^{\infty} z(k)$로 둔다. 수렴하는 급수의 꼬리의 합은 $0$으로 수렴하므로 $x \in X$이고 $x(n) - x(n + 1) = z(n)$이다.

$z(n) = \frac{1}{n}$이면 $z \in X$이지만 급수가 수렴하지 않으므로([[harmonic-series-diverges|조화급수의 발산]]) $z$는 $\operatorname{Ran} T$의 원소가 아니다.
:::

:::exercise[양 끝의 값이 같은 함수로 가는 사영]
$X = C([0, 1], \mathbb{R})$에 고른 노름을 주고 $M = \{f \in X : f(0) = f(1)\}$이라 하자.

1. 상이 $M$인 $X$의 유계 사영은, 정확히 $g(1) - g(0) = 1$인 $g \in X$로
   $$
   Pf = f - \bigl(f(1) - f(0)\bigr)\,g
   $$
   와 같이 적히는 사상임을 보여라.
2. 1번의 $P$에서 $\lVert P \rVert_{\mathrm{op}} = 1 + 2\,\lVert g \rVert_\infty$임을 보여라.
3. 상이 $M$인 유계 사영의 노름 가운데 가장 작은 값을 구하고, 그 값을 주는 $g$를 하나 적어라.
:::

:::solution
**1.** $\lambda(f) = f(1) - f(0)$이라 하면 $\lambda \in X'$이고 $M = \operatorname{Ker} \lambda$이다.

$g(1) - g(0) = 1$이면 $\lambda(Pf) = \lambda(f) - \lambda(f)\,\lambda(g) = 0$이므로 $Pf \in M$이고, $f \in M$이면 $Pf = f$이다. 따라서 $P$는 상이 $M$인 유계 사영이다.

거꾸로 $P$가 상이 $M$인 유계 사영이라 하자. $u(t) = t$라 하면 $\lambda(u) = 1$이고, $f \in X$에서 $f - \lambda(f)\,u \in M$이다. [[complemented-subspace|보완되는 부분공간]]의 (1)의 (i)에 의해 $P$는 $M$의 원소를 그대로 두므로 $P\bigl(f - \lambda(f)\,u\bigr) = f - \lambda(f)\,u$이다. 정리하면 $g = u - Pu$로 두어
$$
Pf = f - \lambda(f)\,g
$$
이다. $Pu \in M$이므로 $\lambda(g) = \lambda(u) = 1$이다.

**2.** $|\lambda(f)| \le 2\,\lVert f \rVert_\infty$이므로 $\lVert P \rVert_{\mathrm{op}} \le 1 + 2\,\lVert g \rVert_\infty$이다.

$0 < t < 1$인 $t$를 잡자. $f(0) = -1$, $f(1) = 1$이고 $f(t)$는 $g(t) \le 0$이면 $1$, $g(t) > 0$이면 $-1$이며 그 사이에서 일차함수인 연속함수 $f$는 $\lVert f \rVert_\infty = 1$이고 $\lambda(f) = 2$이다.
$$
\begin{aligned}
|(Pf)(t)| &= |f(t) - 2g(t)| \\
&= 1 + 2\,|g(t)|
\end{aligned}
$$
이므로 $\lVert P \rVert_{\mathrm{op}} \ge 1 + 2\,|g(t)|$이다. $g$가 연속이므로 $0 < t < 1$에서 $|g(t)|$의 상한은 $\lVert g \rVert_\infty$이다. 따라서 등식이 성립한다.

**3.** $1 = g(1) - g(0) \le 2\,\lVert g \rVert_\infty$이므로 $\lVert P \rVert_{\mathrm{op}} \ge 2$이다. $g(t) = t - \frac{1}{2}$이면 $g(1) - g(0) = 1$이고 $\lVert g \rVert_\infty = \frac{1}{2}$이므로 노름이 $2$이다. 가장 작은 값은 $2$이다. $M$은 몫이 $1$차원인 닫힌 부분공간인데도 노름이 $1$인 사영을 갖지 않는다.
:::

:::exercise[서로 짝을 이루는 두 선형사상]
$X$가 $\mathbb{K}$ 위의 노름공간이고 $Y$가 $\mathbb{K}$ 위의 정렬 가분인 바나흐 공간이라 하자. 선형사상 $T : X \to Y'$과 $S : Y \to X'$이 모든 $x \in X$와 $y \in Y$에서
$$
(Tx)(y) = (Sy)(x)
$$
를 만족한다.

1. $T$와 $S$가 유계 작용소이고 $\lVert T \rVert_{\mathrm{op}} = \lVert S \rVert_{\mathrm{op}}$임을 보여라.
2. $X = Y = \mathrm{c}_{00}(\mathbb{N})$에 $\ell^2$의 노름을 주고
   $$
   \begin{aligned}
   (Tx)(y) &= (Sy)(x) \\
   &= \sum_{n} n\,x(n)\,y(n)
   \end{aligned}
   $$
   으로 두면 $T$와 $S$가 위의 관계를 만족하지만 유계가 아님을 보여라. 1번의 어느 가정이 빠졌는가?
:::

:::solution
**1.** $\mathcal{A} = \{Tx : x \in X,\ \lVert x \rVert_X \le 1\}$은 $Y' = \mathscr{L}(Y, \mathbb{K})$의 부분집합이다. $y \in Y$를 정하면 $\lVert x \rVert_X \le 1$인 모든 $x$에서
$$
|(Tx)(y)| = |(Sy)(x)| \le \lVert Sy \rVert_{\mathrm{op}}
$$
이므로 $\mathcal{A}$는 점마다 유계이다. $Y$가 정렬 가분인 바나흐 공간이므로 [[three-principles-of-banach-spaces|세 원리의 정렬 가분 판]]의 (1)의 (i)에 의해 $\mathcal{A}$의 모든 원소의 노름이 $C$ 이하인 실수 $C$가 있다. 따라서 $T$는 유계 작용소이다.

$y \in Y$이고 $\lVert x \rVert_X \le 1$이면 $|(Sy)(x)| = |(Tx)(y)| \le \lVert T \rVert_{\mathrm{op}}\,\lVert y \rVert_Y$이므로 $S$는 유계 작용소이고 $\lVert S \rVert_{\mathrm{op}} \le \lVert T \rVert_{\mathrm{op}}$이다. 이제 두 사상의 자리를 바꾸어 같은 어림을 하면 $\lVert T \rVert_{\mathrm{op}} \le \lVert S \rVert_{\mathrm{op}}$이다.

**2.** $x \in \mathrm{c}_{00}(\mathbb{N})$을 정하면 $n\,x(n)$은 유한 개의 $n$ 밖에서 $0$이므로, $Tx$는 $\ell^2$의 수열과의 짝짓기이고 $Y'$의 원소이다. $S$도 같다. 그러나 $(Te_n)(e_n) = n$이고 $\lVert e_n \rVert_{\ell^2} = 1$이므로 $\lVert Te_n \rVert_{\mathrm{op}} \ge n$이다. 따라서 $T$는 유계가 아니고 $S = T$도 그렇다.

$\mathrm{c}_{00}(\mathbb{N})$은 가분이므로 정렬 가분이지만 바나흐 공간이 아니다. 빠진 가정은 $Y$가 바나흐 공간이라는 것이다.
:::

:::exercise[전사인 작용소를 얼마나 바꿀 수 있는가]
$X$와 $Y$가 $\mathbb{K}$ 위의 정렬 가분인 바나흐 공간이고 $T \in \mathscr{L}(X, Y)$라 하자. $c > 0$이 실수이고, 모든 $y \in Y$에 대하여 $Tx = y$이고 $\lVert x \rVert_X \le c\,\lVert y \rVert_Y$인 $x \in X$가 있다.

1. $S \in \mathscr{L}(X, Y)$이고 $\lVert S - T \rVert_{\mathrm{op}} < \frac{1}{c}$이면 $S$가 전사임을 보여라.
2. $X = Y = \mathrm{c}_0(\mathbb{N})$이고 $a \in \ell^\infty(\mathbb{N})$이라 하자. $\lVert a \rVert_{\ell^\infty} < 1$이면, 모든 $z \in \mathrm{c}_0(\mathbb{N})$에 대하여
   $$
   x(n + 1) + a(n)\,x(n) = z(n)
   $$
   이 모든 $n$에서 성립하는 $x \in \mathrm{c}_0(\mathbb{N})$이 있음을 보여라.
3. 1번의 조건을 $\lVert S - T \rVert_{\mathrm{op}} \le \frac{1}{c}$로 바꿀 수 없음을 2번의 꼴의 작용소로 보여라.
:::

:::solution
**1.** [[adjoint-between-banach-spaces|노름공간 사이의 쌍대작용소]]의 (5)에 의해 $T'$은 상수 $\frac{1}{c}$로 아래에서 어림된다. 같은 항목의 (1)에 의해 $S' - T' = (S - T)'$이고 그 노름은 $\lVert S - T \rVert_{\mathrm{op}}$ 이하이므로 $\frac{1}{c}$보다 작다. [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]]의 (5)에 의해 $S'$도 아래에서 어림된다. [[closed-range-theorem|닫힌 상 정리]]의 (3)의 (i)에 의해 $S$는 전사이다.

**2.** $(Tx)(n) = x(n + 1)$, $(Sx)(n) = x(n + 1) + a(n)\,x(n)$이라 하자. 둘 다 $\mathscr{L}(\mathrm{c}_0(\mathbb{N}))$의 원소이다. $y \in \mathrm{c}_0(\mathbb{N})$에 대하여 $x(1) = 0$, $x(n + 1) = y(n)$으로 두면 $Tx = y$이고 노름이 같으므로 $c = 1$로 둘 수 있다. $\lVert S - T \rVert_{\mathrm{op}} \le \lVert a \rVert_{\ell^\infty} < 1$이고 $\mathrm{c}_0(\mathbb{N})$은 가분 바나흐 공간이므로 1번에 의해 $S$는 전사이다.

**3.** 모든 $n$에서 $a(n) = -1$로 두면 $\lVert S - T \rVert_{\mathrm{op}} = 1 = \frac{1}{c}$이고 $(Sx)(n) = x(n + 1) - x(n)$이다. $z(n) = \frac{1}{n}$이 상에 든다면 $x(N + 1) = x(1) + \sum_{n=1}^{N} \frac{1}{n}$이 유계이어야 하는데 [[harmonic-series-diverges|조화급수의 발산]]과 어긋난다. 따라서 $S$는 전사가 아니다.
:::

:::exercise[합성이 가역일 때 생기는 사영]
$X$와 $Y$가 $\mathbb{K}$ 위의 노름공간이고 $T \in \mathscr{L}(X, Y)$, $S \in \mathscr{L}(Y, X)$라 하자. $A = ST$가 전단사이고 $A^{-1} \in \mathscr{L}(X)$이다.

1. $P = T A^{-1} S$가 $Y$의 유계 사영이고 $\operatorname{Ran} P = \operatorname{Ran} T$, $\operatorname{Ker} P = \operatorname{Ker} S$임을 보여라. 따라서 $\operatorname{Ran} T$는 닫힌집합이고 $\operatorname{Ker} S$는 그 닫힌 여공간이다.
2. $X = Y = \ell^1(\mathbb{N})$이고 $a, b \in \mathbb{K}$, $a + b \ne 0$이라 하자. 모든 $k \in \mathbb{N}$에서
   $$
   \begin{aligned}
   &(Tx)(2k - 1) = (Tx)(2k) \\
   &\quad = x(k), \\
   &(Sy)(k) \\
   &\quad = a\,y(2k - 1) + b\,y(2k)
   \end{aligned}
   $$
   일 때 1번의 $P$를 적고 $\lVert P \rVert_{\mathrm{op}}$를 구하라. $\lVert P \rVert_{\mathrm{op}} = 1$인 것은 언제인가?
:::

:::solution
**1.** $P \in \mathscr{L}(Y)$이고
$$
\begin{aligned}
P^2 &= T A^{-1} (S T) A^{-1} S \\
&= T A^{-1} S = P
\end{aligned}
$$
이므로 $P$는 유계 사영이다. $\operatorname{Ran} P \subseteq \operatorname{Ran} T$이고 $PT = T A^{-1} (ST) = T$이므로 $\operatorname{Ran} T \subseteq \operatorname{Ran} P$이다. $ST$가 단사이므로 $T$는 단사이고 $T A^{-1}$도 단사이다. 따라서 $Py = 0_Y$인 것은 정확히 $Sy = 0_X$일 때이다. 나머지는 [[complemented-subspace|보완되는 부분공간]]의 (1)의 (i)이다.

**2.** $(STx)(k) = (a + b)\,x(k)$이므로 $A = (a + b)\,i_X$이고 $A^{-1} = (a + b)^{-1}\,i_X$이다. 모든 $k$에서
$$
\begin{aligned}
&(Py)(2k - 1) = (Py)(2k) \\
&\quad = \frac{a\,y(2k - 1) + b\,y(2k)}{a + b}
\end{aligned}
$$
이다. $m = \max\{|a|, |b|\}$라 하면
$$
\begin{aligned}
&\lVert Py \rVert_{\ell^1} \\
&\quad \le \sum_{k} \frac{2m\bigl(|y(2k - 1)| + |y(2k)|\bigr)}{|a + b|} \\
&\quad = \frac{2m}{|a + b|}\,\lVert y \rVert_{\ell^1}
\end{aligned}
$$
이고, $|a| = m$이면 $y = e_1$에서, $|b| = m$이면 $y = e_2$에서 등호가 성립한다. 따라서
$$
\lVert P \rVert_{\mathrm{op}} = \frac{2\max\{|a|, |b|\}}{|a + b|}
$$
이다. $|a + b| \le |a| + |b| \le 2m$이므로 이 수는 $1$ 이상이다. $1$이면 두 부등식이 모두 등식이므로 $|a| = |b| = m$이고 $|a + b| = |a| + |b|$이다. $a$와 $b$의 절댓값이 같고 합의 절댓값이 절댓값의 합과 같으면 $a = b$이다. 거꾸로 $a = b$이면 $1$이다. 곧 짝마다 평균을 취하는 사영일 때만 노름이 $1$이다.
:::

:::exercise[범함수마다 절대수렴하는 급수]
$X$가 $\mathbb{K}$ 위의 정렬 가분인 바나흐 공간이고 $(x_n)$이 $X$의 수열이라 하자.

1. 다음 둘이 서로 같은 말임을 보여라.
   - (a) 모든 $\varphi \in X'$에서 $\sum_{n \in \mathbb{N}} |\varphi(x_n)| < \infty$이다.
   - (b) 모든 $n$에서 $Te_n = x_n$인 $T \in \mathscr{L}(\mathrm{c}_0(\mathbb{N}), X)$가 있다.
2. (a)가 성립하고 $a \in \mathrm{c}_0(\mathbb{N})$이면 $X$에서 $a(n)\,x_n$의 급수가 수렴함을 보여라.
3. (a)가 성립하지만 $x_n$의 급수가 $X$에서 수렴하지 않는 예를 들어라. $\ell^2(\mathbb{N})$의 $x_n = e_n$은 (a)를 만족하는가?
:::

:::solution
**1.** (b)이면 $\varphi \circ T \in \mathrm{c}_0(\mathbb{N})'$이므로 [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (4)에 의해 $n$번째 항이 $(\varphi \circ T)(e_n) = \varphi(x_n)$인 수열은 $\ell^1(\mathbb{N})$에 든다.

(a)라 하자. $\mathbb{N}$의 유한 부분집합 $F$와 모든 값의 절댓값이 $1$ 이하인 함수 $b : F \to \mathbb{K}$로 만든 벡터 $\sum_{n \in F} b(n)\,x_n$ 전체의 집합을 $E$라 하자. $\varphi \in X'$이면 $E$의 모든 원소에서 $\varphi$의 절댓값은 $\sum_{n \in \mathbb{N}} |\varphi(x_n)|$ 이하이다. [[weakly-bounded-sets-are-bounded|범함수마다 유계인 집합]]의 (1)에 의해 $E$의 모든 원소의 노름이 $C$ 이하인 실수 $C \ge 0$이 있다.

$x \in \mathrm{c}_{00}(\mathbb{N})$이고 $x \ne 0$이며 $F = \{n : x(n) \ne 0\}$이라 하자. $b(n) = \lVert x \rVert_{\ell^\infty}^{-1}\,x(n)$의 절댓값은 $1$ 이하이므로
$$
\Bigl\lVert \sum_{n \in F} x(n)\,x_n \Bigr\rVert_X \le C\,\lVert x \rVert_{\ell^\infty}
$$
이다. $x = 0$이면 양쪽이 $0$이다. $X$가 바나흐 공간이므로 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (5)의 (ii)가 (b)의 $T$를 준다.

**2.** 같은 항목의 (6)에 의해 $\mathrm{c}_0(\mathbb{N})$에서 $a(n)\,e_n$의 급수는 $a$로 수렴한다. 1번의 $T$는 유계 작용소이므로 $a(n)\,x_n = T(a(n)\,e_n)$의 급수는 $Ta$로 수렴한다([[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (7)).

**3.** $X = \mathrm{c}_0(\mathbb{N})$이고 $x_n = e_n$이면 $T$를 항등함수로 하여 (b)가 성립한다. 그러나 $N$째 부분합 $\sum_{n=1}^{N} e_n$에서 이웃한 두 부분합의 차의 노름이 늘 $1$이므로 급수는 수렴하지 않는다.

$\ell^2(\mathbb{N})$의 $x_n = e_n$은 (a)를 만족하지 않는다. $y(n) = \frac{1}{n}$은 $\ell^2(\mathbb{N})$의 원소이고 $\varphi_y(e_n) = \frac{1}{n}$의 합은 유한하지 않다.
:::

:::exercise[유계 수열의 공간에 넣을 수 있는 공간]
1. $X$가 $\mathbb{K}$ 위의 가분 노름공간이면, 모든 $x \in X$에서 $\lVert Ux \rVert_{\ell^\infty} = \lVert x \rVert_X$인 $U \in \mathscr{L}(X, \ell^\infty(\mathbb{N}))$이 있음을 보여라. 범함수를 고르는 규칙을 밝혀라.
2. 몫공간 $Q = \ell^\infty(\mathbb{N})/\mathrm{c}_0(\mathbb{N})$에서 $\ell^\infty(\mathbb{N})$으로 가는 단사인 유계 작용소가 없음을 보여라.
3. $Q$가 가분이 아님을 보여라.
:::

:::solution
**1.** $(d_n)$을 $X$에서 조밀한 수열이라 하자. $X$가 가분이므로 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]]의 (6)의 (ii)에 의해, $x \ne 0_X$마다 $\lVert \varphi \rVert_{\mathrm{op}} = 1$이고 $\varphi(x) = \lVert x \rVert_X$인 $\varphi \in X'$을 하나씩 주는 함수가 있다. 그런 함수를 하나 정하고, $d_n \ne 0_X$이면 그것이 $d_n$에 주는 범함수를 $\varphi_n$, $d_n = 0_X$이면 $\varphi_n = o$라 하자. 함수를 한 번 정했으므로 $n$마다 따로 고르지 않는다.

$(Ux)(n) = \varphi_n(x)$라 하면 $|\varphi_n(x)| \le \lVert x \rVert_X$이므로 $Ux \in \ell^\infty(\mathbb{N})$이고 $U$는 노름이 $1$ 이하인 선형사상이다. $x \in X$와 $\varepsilon > 0$에 대하여 $\lVert x - d_n \rVert_X < \varepsilon$인 $n$을 잡으면
$$
\begin{aligned}
|\varphi_n(x)| &\ge |\varphi_n(d_n)| - \lVert x - d_n \rVert_X \\
&> \lVert d_n \rVert_X - \varepsilon \\
&> \lVert x \rVert_X - 2\varepsilon
\end{aligned}
$$
이다. 따라서 $\lVert Ux \rVert_{\ell^\infty} = \lVert x \rVert_X$이다.

**2.** 그런 작용소 $V$가 있다고 하자. $\pi : \ell^\infty(\mathbb{N}) \to Q$가 몫사상이면 $R = V\pi$는 $\mathscr{L}(\ell^\infty(\mathbb{N}), \ell^\infty(\mathbb{N}))$의 원소이고, $V$가 단사이므로 $\operatorname{Ker} R = \operatorname{Ker} \pi = \mathrm{c}_0(\mathbb{N})$이다. 이것은 [[null-sequences-are-not-complemented|0 으로 가는 수열의 공간에 관한 정리]]의 (3)의 (i)과 어긋난다.

**3.** $Q$가 가분이면 1번의 $U$가 $Q$에서 $\ell^\infty(\mathbb{N})$으로 가는 단사인 유계 작용소이므로 2번과 어긋난다.
:::
