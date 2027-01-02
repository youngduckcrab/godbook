---
written_by: Claude
status: reviewed
added: 2027-01-02
---

:::exercise[항이 둘인 적분핵]
$X = C([-1, 1], \mathbb{K})$에 고른 노름을 주고, $f \in X$와 $x \in [-1, 1]$에 대하여
$$
(Tf)(x) = \int_{-1}^{1} (1 + xt^2)\,f(t)\,dt
$$
라 하자.

1. $\operatorname{Sp}(T)$와, $0$이 아닌 고윳값마다 그 고유공간을 구하라.
2. $g \in X$라 하자. 모든 $x \in [-1, 1]$에서 $2f(x) - (Tf)(x) = g(x)$인 $f \in X$가 있을 조건을 $g$의 적분으로 나타내라.
3. $g(x) = x$일 때 2의 방정식의 해를 모두 구하라.
:::

:::solution
[[fredholm-alternative-in-a-banach-space|바나흐 공간의 프레드홀름 양자택일]]의 (4)의 (i)을 $k(x, t) = 1 + xt^2$에 쓰면 $T$는 콤팩트 작용소이다. $x$에서의 값이 $1$인 함수와 $x$인 함수를 $u_0$, $u_1$이라 하자. 정의에 의해
$$
\begin{aligned}
Tf = &\Bigl(\int_{-1}^{1} f(t)\,dt\Bigr) u_0 \\
&+ \Bigl(\int_{-1}^{1} t^2 f(t)\,dt\Bigr) u_1
\end{aligned}
$$
이다. 특히 $Tu_0 = 2u_0 + \frac{2}{3}u_1$이고 $Tu_1 = 0$이다.

**1.** $\lambda \ne 0$이 고윳값이고 $f \ne 0$이 고유벡터라 하자. $f = \lambda^{-1}Tf$이므로 $f = \alpha u_0 + \beta u_1$의 꼴이다. $Tf = 2\alpha u_0 + \frac{2}{3}\alpha u_1$이고 $u_0$, $u_1$은 일차독립이므로 $Tf = \lambda f$는
$$
\lambda\alpha = 2\alpha, \qquad \lambda\beta = \tfrac{2}{3}\alpha
$$
와 같은 말이다. $\alpha = 0$이면 $\beta = 0$이 되어 $f \ne 0$에 어긋난다. 따라서 $\alpha \ne 0$이고 $\lambda = 2$, $\beta = \frac{1}{3}\alpha$이다. 거꾸로 $u_0 + \frac{1}{3}u_1$은 $2$에 대한 고유벡터이다. 그러므로 $0$이 아닌 고윳값은 $2$뿐이고, 그 고유공간은 $1 + \frac{x}{3}$의 상수배 전체이다.

$X$는 무한차원이고 [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (8)의 (ii)에 의해 가분이며 바나흐 공간이다. [[spectrum-of-a-compact-operator|콤팩트 작용소의 스펙트럼]]의 (3)과 (6)에 의해 $\operatorname{Sp}(T)$는 $\{0\}$과 고윳값 전체의 합집합이다. 따라서 $\operatorname{Sp}(T) = \{0, 2\}$이다.

**2.** 프레드홀름 양자택일의 (4)의 (iii)을 $\lambda = 2$에 쓴다. $E$는 모든 $t$에서
$$
\begin{aligned}
2h(t) &= \int_{-1}^{1} (1 + xt^2)\,h(x)\,dx \\
&= \int_{-1}^{1} h(x)\,dx \\
&\quad + t^2 \int_{-1}^{1} x\,h(x)\,dx
\end{aligned}
$$
인 $h \in X$ 전체이다. 이런 $h$는 $h(t) = a + bt^2$의 꼴이고, 이 꼴의 함수에서는 $\int_{-1}^{1} h(x)\,dx = 2a + \frac{2}{3}b$, $\int_{-1}^{1} x\,h(x)\,dx = 0$이다. 그러므로 위의 등식은 모든 $t$에서 $2a + 2bt^2 = 2a + \frac{2}{3}b$인 것과 같고, 이것은 $b = 0$과 같은 말이다. 곧 $E$는 상수함수 전체이다. 따라서 해가 있는 것은 정확히
$$
\int_{-1}^{1} g(x)\,dx = 0
$$
일 때이다.

**3.** $\int_{-1}^{1} x\,dx = 0$이므로 해가 있다. $f$가 해이면 $f = \frac{1}{2}(u_1 + Tf)$이므로 $f = \alpha u_0 + \beta u_1$의 꼴이다. 이때
$$
2f - Tf = \bigl(2\beta - \tfrac{2}{3}\alpha\bigr)u_1
$$
이므로 $f$가 해인 것은 정확히 $\beta = \frac{1}{2} + \frac{\alpha}{3}$일 때이다. 해는 모든 $\alpha \in \mathbb{K}$에 대한
$$
f(x) = \frac{x}{2} + \alpha\Bigl(1 + \frac{x}{3}\Bigr)
$$
이다. 서로 다른 두 해의 차는 1의 고유공간의 원소이다.
:::

:::exercise[다항식의 근이 되는 콤팩트 작용소]
$X$는 $\mathbb{K}$ 위의 노름공간이고 $K : X \to X$는 콤팩트 작용소라 하자. 다항식 $p(t) = c_0 + c_1t + \dots + c_dt^d$에 대하여 $p(K) = c_0i_X + c_1K + \dots + c_dK^d$이다.

1. $K^2 = K$이면 $K$가 유한 계수 작용소임을 보여라.
2. $c_0 \ne 0$이고 $p(K) = o$이면 $X$가 유한차원임을 보여라.
3. $m \ge 0$이 정수이고 $q$는 $q(0) \ne 0$인 다항식이며 $q(K)K^m = o$이면 $K^m$이 유한 계수 작용소임을 보여라.
4. $K^2 = o$이지만 유한 계수 작용소가 아닌 콤팩트 작용소 $K : \ell^2(\mathbb{N}) \to \ell^2(\mathbb{N})$을 찾아라.
:::

:::solution
**1.** $y \in \operatorname{Ran} K$이면 $y = Kx$인 $x$가 있어 $Ky = K^2x = Kx = y$이다. 거꾸로 $Ky = y$이면 $y \in \operatorname{Ran} K$이다. 따라서 $\operatorname{Ran} K = \operatorname{Ker}(i_X - K)$이고, [[compact-operator|콤팩트 작용소]]의 (8)에 의해 유한차원이다. 콤팩트 작용소의 (2)에 의해 $K$는 유계 작용소이므로 유한 계수 작용소이다.

**2.** $d = 0$이면 $c_0i_X = o$이고 $c_0 \ne 0$이므로 $X = \{0_X\}$이다. $d \ge 1$이면
$$
\begin{aligned}
i_X = -c_0^{-1}\bigl(&c_1i_X + c_2K \\
&+ \dots + c_dK^{d-1}\bigr)K
\end{aligned}
$$
이다. 괄호 안은 $\mathscr{L}(X)$의 원소이므로 콤팩트 작용소의 (3)에 의해 $i_X$는 콤팩트 작용소이다. 콤팩트 작용소의 (7)에 의해 $X$는 유한차원이다.

**3.** $M = \operatorname{Ran} K^m$이라 하자. $K K^m = K^m K$이므로 $K$는 $M$을 $M$ 안으로 보낸다. 콤팩트 작용소의 (4)에 의해 제한 $K|_M : M \to M$은 콤팩트 작용소이다. $y \in M$이면 $y = K^mx$인 $x \in X$가 있어
$$
q(K|_M)\,y = q(K)K^mx = 0_X
$$
이므로 $q(K|_M) = o$이다. $q(0) \ne 0$이므로 2를 $M$과 $K|_M$에 쓰면 $M$은 유한차원이다. $m = 0$이면 $M = X$이고 이것은 2 자신이다.

**4.** 모든 자연수 $n$에서 $a(2n - 1) = 2^{-n}$, $a(2n) = 0$이라 하자. $a \in \mathrm{c}_0(\mathbb{N})$이므로 콤팩트 작용소의 (9)에 의해 $\mathsf{M}_a$는 콤팩트이고, (3)에 의해 $K = \mathsf{S}_{+}\mathsf{M}_a$도 콤팩트이다. [[operators-on-sequence-spaces|수열공간의 곱셈 작용소와 밀기 작용소]]의 (1)의 (i)과 (6)의 (i)에 의해
$$
Ke_{2n-1} = 2^{-n}e_{2n}, \qquad Ke_{2n} = 0
$$
이다. 모든 $k$에서 $K^2e_k = 0$이므로 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (5)의 (i)에 의해 $K^2 = o$이다. $\operatorname{Ran} K$는 일차독립인 벡터 $e_2, e_4, e_6, \dots$를 모두 원소로 가지므로 무한차원이다. 3에서 $K$ 자신이 아니라 $K^m$에 대해서만 말할 수 있는 까닭이 이것이다.
:::

:::exercise[0 으로 가는 수열의 공간으로 가는 콤팩트 작용소]
1. $S \subseteq \mathrm{c}_0(\mathbb{N})$이라 하자. $S$가 완전유계인 것은 정확히, 모든 $x \in S$와 모든 $n$에서 $|x(n)| \le b(n)$인 $b \in \mathrm{c}_0(\mathbb{N})$이 있을 때임을 보여라. 여기서 $b(n)$은 $0$ 이상인 실수이다.
2. $X$가 $\mathbb{K}$ 위의 노름공간이고 $T \in \mathscr{L}(X, \mathrm{c}_0(\mathbb{N}))$이라 하자. $\varphi_n(x) = (Tx)(n)$으로 정한 $\varphi_n$은 $X'$의 원소이다. $T$가 콤팩트 작용소인 것은 정확히 $\lVert \varphi_n \rVert_{\mathrm{op}}$가 $0$으로 수렴할 때임을 보여라.
3. $s \ge \frac{1}{2}$이 실수이고 $x \in \ell^2(\mathbb{N})$에 대하여
   $$
   (T_sx)(n) = \frac{x(1) + \dots + x(n)}{n^s}
   $$
   이라 하자. $T_s \in \mathscr{L}(\ell^2(\mathbb{N}), \mathrm{c}_0(\mathbb{N}))$임을 보이고, $T_s$가 콤팩트 작용소인 $s$를 모두 구하라.
:::

:::solution
**1.** *그런 $b$가 있다.* $S$가 완전유계라 하자. $S = \emptyset$이면 $b = 0$으로 둔다. $S \ne \emptyset$이면 [[totally-bounded|완전유계]]의 (1)에 의해 $S$는 유계이므로 $b(n) = \sup\{|x(n)| : x \in S\}$는 실수이다. $\varepsilon > 0$이라 하자. $\mathrm{c}_0(\mathbb{N})$의 유한 부분집합 $F$가 있어 모든 $x \in S$마다 $\lVert x - y \rVert_{\ell^\infty} < \varepsilon$인 $y \in F$가 있다. $F$는 유한집합이므로, 모든 $y \in F$와 $n > N$에서 $|y(n)| < \varepsilon$인 $N$이 있다. 따라서 $x \in S$이고 $n > N$이면 $|x(n)| < 2\varepsilon$이고 $b(n) \le 2\varepsilon$이다. 곧 $b \in \mathrm{c}_0(\mathbb{N})$이다.

*거꾸로.* 그런 $b$가 있다고 하고 $\varepsilon > 0$이라 하자. $n > N$이면 $b(n) < \varepsilon$인 자연수 $N$이 있다. $x \in S$에 대하여 $n \le N$에서 $x(n)$이고 나머지에서 $0$인 수열을 $Px$라 하면 $\lVert x - Px \rVert_{\ell^\infty} \le \varepsilon$이다. $P(S) = \{Px : x \in S\}$는 유한차원 부분공간 $\operatorname{span}_{\mathbb{K}}\{e_1, \dots, e_N\}$의 유계인 부분집합이므로 이 부분공간의 어떤 닫힌 공에 포함된다. [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (5)에 의해 그 닫힌 공은 콤팩트이고, 완전유계의 (4)와 (2)에 의해 $P(S)$는 완전유계이다. 그러므로 유한집합 $G$가 있어 모든 $x \in S$마다 $\lVert Px - y \rVert_{\ell^\infty} < \varepsilon$인 $y \in G$가 있고, 이때 $\lVert x - y \rVert_{\ell^\infty} < 2\varepsilon$이다. $\varepsilon$은 아무 양의 실수이므로 $S$는 완전유계이다.

**2.** $|\varphi_n(x)| \le \lVert Tx \rVert_{\ell^\infty} \le \lVert T \rVert_{\mathrm{op}} \lVert x \rVert_X$이므로 $\varphi_n \in X'$이다. $C = \{x \in X : \lVert x \rVert_X \le 1\}$이라 하면 [[compact-operator|콤팩트 작용소]]의 (1)에 의해 $T$가 콤팩트 작용소인 것은 정확히 $T(C)$가 완전유계일 때이다. 작용소 노름의 정의에 의해
$$
\begin{aligned}
&\sup\{|y(n)| : y \in T(C)\} \\
&\quad = \sup\{|\varphi_n(x)| : x \in C\} \\
&\quad = \lVert \varphi_n \rVert_{\mathrm{op}}
\end{aligned}
$$
이다. $T(C)$가 완전유계이면 1의 $b$가 있어 $\lVert \varphi_n \rVert_{\mathrm{op}} \le b(n)$이므로 $\lVert \varphi_n \rVert_{\mathrm{op}}$는 $0$으로 수렴한다. 거꾸로 $\lVert \varphi_n \rVert_{\mathrm{op}}$가 $0$으로 수렴하면 $b(n) = \lVert \varphi_n \rVert_{\mathrm{op}}$로 두고 1을 쓴다.

**3.** $\varphi_n(x) = (T_sx)(n)$이라 하자. 자연수 $n$마다 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 (2)를 $p = q = 2$에 쓰면
$$
\begin{aligned}
|\varphi_n(x)| &\le n^{-s}\sqrt{n}\;\lVert x \rVert_{\ell^2} \\
&= n^{1/2-s}\lVert x \rVert_{\ell^2}
\end{aligned}
$$
이다. 단위벡터 $x = n^{-1/2}(e_1 + \dots + e_n)$에서 $\varphi_n(x) = n^{-s} \cdot n \cdot n^{-1/2} = n^{1/2-s}$이므로
$$
\lVert \varphi_n \rVert_{\mathrm{op}} = n^{1/2-s}
$$
이다.

*$T_sx \in \mathrm{c}_0(\mathbb{N})$이다.* $x \in \ell^2(\mathbb{N})$이고 $\varepsilon > 0$이라 하자. [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (4)에 의해 $\lVert x - y \rVert_{\ell^2} < \varepsilon$인 $y \in \mathrm{c}_{00}(\mathbb{N})$이 있다. $n$이 크면 $y(1) + \dots + y(n)$은 일정하므로 $(T_sy)(n)$은 $0$으로 수렴한다. 또 $s \ge \frac{1}{2}$이므로 모든 $n$에서
$$
\begin{aligned}
&|(T_sx)(n) - (T_sy)(n)| \\
&\quad = |\varphi_n(x - y)| \\
&\quad \le \lVert x - y \rVert_{\ell^2} < \varepsilon
\end{aligned}
$$
이다. 따라서 $n$이 충분히 크면 $|(T_sx)(n)| < 2\varepsilon$이다. $T_s$는 선형이고 $\lVert T_sx \rVert_{\ell^\infty} \le \lVert x \rVert_{\ell^2}$이므로 유계 작용소이다.

*콤팩트인 때.* 2에 의해 $T_s$가 콤팩트 작용소인 것은 정확히 $n^{1/2-s}$이 $0$으로 수렴할 때, 곧 $s > \frac{1}{2}$일 때이다. $s = \frac{1}{2}$이면 모든 $n$에서 $\lVert \varphi_n \rVert_{\mathrm{op}} = 1$이므로, $x$마다 $(T_sx)(n)$이 $0$으로 가지만 $T_s$는 콤팩트 작용소가 아니다.
:::

:::exercise[거듭제곱이 항등함수에 가까운 작용소와 밀기의 근]
1. $X$가 $\mathbb{K}$ 위의 가분 바나흐 공간이고 $T \in \mathscr{L}(X)$이며, $T^n - i_X$가 콤팩트 작용소인 자연수 $n$이 있다고 하자. $T$가 프레드홀름이고 $\operatorname{ind}(T) = 0$임을 보여라.
2. $1 \le p < \infty$이고 $m \ge 2$가 정수라 하자. $R^m - \mathsf{S}_{+}$가 콤팩트 작용소인 $R \in \mathscr{L}(\ell^p(\mathbb{N}))$이 없음을 보여라.
:::

:::solution
먼저 $X$가 가분 바나흐 공간이고 $R \in \mathscr{L}(X)$, $m$이 자연수이며 $R^m$이 프레드홀름이면 $R$도 프레드홀름이고
$$
\operatorname{ind}(R^m) = m \operatorname{ind}(R)
$$
임을 보인다. $R$과 $R^{m-1}$은 서로 바꿀 수 있고 곱이 $R^m$이므로 [[stability-of-the-fredholm-index|프레드홀름 지표의 안정성]]의 (1)의 (iii)과 (6)에 의해 $R$은 프레드홀름이다. 그러면 같은 정리의 (1)의 (i)에 의해 $k \ge 1$에 대한 귀납법으로 $R^k$가 프레드홀름이고 $\operatorname{ind}(R^k) = k \operatorname{ind}(R)$이다. $k = m$으로 둔다.

**1.** $K = i_X - T^n$은 콤팩트 작용소이고 $T^n = i_X - K$이다. [[fredholm-operator|프레드홀름 작용소와 프레드홀름 지표]]의 (3)과 (7)에 의해 $T^n$은 프레드홀름이고 지표가 $0$이다. 위에서 보인 것에 의해 $T$는 프레드홀름이고 $n \operatorname{ind}(T) = 0$이다. $n \ge 1$이므로 $\operatorname{ind}(T) = 0$이다.

**2.** $\ell^p(\mathbb{N})$은 가분 바나흐 공간이다. 그런 $R$이 있다고 하고 $C = R^m - \mathsf{S}_{+}$라 하자. [[fredholm-index-examples|밀기 작용소의 프레드홀름 지표]]의 (5)의 (i)에 의해 $R^m = \mathsf{S}_{+} + C$는 프레드홀름이고 지표가 $-1$이다. 따라서 $R$은 프레드홀름이고 $m \operatorname{ind}(R) = -1$이다. 그런데 $\operatorname{ind}(R)$은 정수이고 $m \ge 2$이므로 $-1$은 $m$의 배수가 아니다. 모순이다.
:::

:::exercise[무게가 1 로 가는 밀기]
$\mathbb{K} = \mathbb{C}$, $1 \le p < \infty$, $X = \ell^p(\mathbb{N})$이라 하자. $w = (w(n))$은 $1$로 수렴하는 복소수열이고 $W = \mathsf{S}_{+}\mathsf{M}_w \in \mathscr{L}(X)$라 하자. 곧 모든 $n$에서 $We_n = w(n)\,e_{n+1}$이다. $w(n) = 0$인 $n$이 있어도 된다.

1. $\lambda \in \mathbb{C}$에 대하여 $W - \lambda i_X$가 프레드홀름인 것은 정확히 $|\lambda| \ne 1$일 때임을 보이고, 그때의 지표를 구하라.
2. $\operatorname{Sp}(W) = \{\lambda \in \mathbb{C} : |\lambda| \le 1\}$임을 보여라.
3. $w(n) = 0$인 $n$이 정확히 $r$개일 때 $X/\operatorname{Ran} W$의 차원을 구하라.
:::

:::solution
$w$는 수렴하므로 유계이고 $\mathsf{M}_w \in \mathscr{L}(X)$이다. $v(n) = w(n) - 1$이라 하면 $v \in \mathrm{c}_0(\mathbb{N})$이고
$$
W - \mathsf{S}_{+} = \mathsf{S}_{+}\mathsf{M}_v
$$
이다. [[compact-operator|콤팩트 작용소]]의 (9)와 (3)에 의해 이것은 콤팩트 작용소이다.

**1.** $|\lambda| \ne 1$이면 [[fredholm-index-examples|밀기 작용소의 프레드홀름 지표]]의 (2)에 의해 $\mathsf{S}_{+} - \lambda i_X$는 프레드홀름이고, 지표는 $|\lambda| < 1$일 때 $-1$, $|\lambda| > 1$일 때 $0$이다. $W - \lambda i_X$는 여기에 콤팩트 작용소 $W - \mathsf{S}_{+}$를 더한 것이므로 [[stability-of-the-fredholm-index|프레드홀름 지표의 안정성]]의 (3)과 (6)에 의해 프레드홀름이고 지표가 같다.

$|\lambda| = 1$이고 $W - \lambda i_X$가 프레드홀름이라 하자. 거기에 콤팩트 작용소 $\mathsf{S}_{+} - W$를 더한 $\mathsf{S}_{+} - \lambda i_X$도 프레드홀름이어야 하는데, 이것은 밀기 작용소의 프레드홀름 지표의 (2)의 (iii)에 어긋난다.

**2.** 가역인 작용소는 [[fredholm-operator|프레드홀름 작용소와 프레드홀름 지표]]의 (2)의 (i)에 의해 프레드홀름이고 지표가 $0$이다. $|\lambda| < 1$이면 지표가 $-1$이고 $|\lambda| = 1$이면 프레드홀름이 아니므로, $|\lambda| \le 1$인 $\lambda$는 모두 $\operatorname{Sp}(W)$의 원소이다.

$|\lambda| > 1$이라 하자. $Wx = \lambda x$이면 첫 좌표에서 $0 = \lambda x(1)$이고, 모든 $n$에서 $w(n)\,x(n) = \lambda x(n + 1)$이다. $\lambda \ne 0$이므로 귀납법으로 모든 $n$에서 $x(n) = 0$이다. 따라서 $W - \lambda i_X$는 단사이다. 지표가 $0$이므로 $X/\operatorname{Ran}(W - \lambda i_X)$의 차원도 $0$이고, $W - \lambda i_X$는 전단사이다. 프레드홀름 작용소와 프레드홀름 지표의 (5)와 (7)을 $\operatorname{Ker}(W - \lambda i_X) = \{0_X\}$의 닫힌 여공간 $X$에 쓰면 역함수는 유계 작용소이다. 그러므로 $\lambda \notin \operatorname{Sp}(W)$이다.

**3.** $w$가 $1$로 수렴하므로 $w(n) = 0$인 $n$은 유한 개이다. $(Wx)(1) = 0$이고 $(Wx)(n + 1) = w(n)\,x(n)$이므로 $Wx = 0_X$인 것은 정확히 $w(n) \ne 0$인 모든 $n$에서 $x(n) = 0$일 때이다. 따라서 $\operatorname{Ker} W$는 $w(n) = 0$인 $r$개의 $n$에 대한 $e_n$들이 생성하고 차원이 $r$이다. 1을 $\lambda = 0$에 쓰면 $\operatorname{ind}(W) = -1$이므로
$$
\dim_{\mathbb{C}}(X/\operatorname{Ran} W) = r + 1
$$
이다.
:::

:::exercise[완비가 아닌 공간에서의 $i_X - K$]
$X = \mathrm{c}_{00}(\mathbb{N})$에 $\ell^2(\mathbb{N})$의 노름을 준다. $K : X \to X$는 모든 $n$에서 $Ke_n = 2^{-n}e_{n+1}$인 선형사상이고 $S = i_X - K$라 하자.

1. $K$가 콤팩트 작용소임을 보여라.
2. $S$가 단사이고 $X/\operatorname{Ran} S$가 $1$차원임을 보여라.
3. $\operatorname{Ran} S$가 $X$에서 조밀함을 보여라. $S$는 프레드홀름인가?
4. 1–3은 [[riesz-theory-of-compact-operators|콤팩트 작용소의 리스 이론]]의 (5)와 [[fredholm-operator|프레드홀름 작용소와 프레드홀름 지표]]의 (1)의 어느 가정이 꼭 필요하다는 것을 보여 주는가?
:::

:::solution
$H = \ell^2(\mathbb{N})$, $a(n) = 2^{-n}$이라 하고 $\widetilde{K} = \mathsf{S}_{+}\mathsf{M}_a \in \mathscr{L}(H)$라 하자. $\widetilde{K}e_n = 2^{-n}e_{n+1}$이므로 $K$는 $\widetilde{K}$를 $X$로 제한한 것이다.

**1.** $a \in \mathrm{c}_0(\mathbb{N})$이므로 [[compact-operator|콤팩트 작용소]]의 (9)와 (3)에 의해 $\widetilde{K}$는 콤팩트 작용소이다. $\widetilde{K}$는 $X$를 $X$ 안으로 보내므로 콤팩트 작용소의 (4)에 의해 $K : X \to X$도 콤팩트 작용소이다.

**2.** $x \in X$이고 $Sx = 0_X$이면 $x(1) = 0$이고 모든 $n$에서 $x(n + 1) = 2^{-n}x(n)$이므로 $x = 0_X$이다. 따라서 $S$는 단사이다.

$Se_n = e_n - 2^{-n}e_{n+1}$이므로 몫 $X/\operatorname{Ran} S$에서 $e_{n+1}$의 잉여류는 $e_n$의 잉여류의 $2^n$배이다. 귀납법으로 모든 $e_n$의 잉여류는 $e_1$의 잉여류의 스칼라배이고, $X$의 원소는 $e_n$들의 일차결합이므로 $X/\operatorname{Ran} S$는 $e_1$의 잉여류가 생성한다.

$e_1 \notin \operatorname{Ran} S$임을 보이면 차원이 $1$이다. $x \in X$이고 $Sx = e_1$이라 하자. 그러면 $x(1) = 1$이고 모든 $n$에서 $x(n + 1) = 2^{-n}x(n)$이므로 모든 좌표가 $0$이 아니다. 이것은 $x \in \mathrm{c}_{00}(\mathbb{N})$에 어긋난다.

**3.** $x(1) = 1$, $x(n + 1) = 2^{-n}x(n)$으로 수열 $x$를 정하자. 모든 $n$에서 $0 < x(n) \le 1$이다. $x_N = x(1)e_1 + \dots + x(N)e_N \in X$라 하면 이웃한 항이 지워져
$$
\begin{aligned}
Sx_N &= \sum_{n=1}^{N} x(n)e_n \\
&\quad - \sum_{n=1}^{N} 2^{-n}x(n)e_{n+1} \\
&= e_1 - 2^{-N}x(N)\,e_{N+1}
\end{aligned}
$$
이다. 따라서 $\lVert Sx_N - e_1 \rVert \le 2^{-N}$이고 $e_1$은 $\operatorname{Ran} S$의 폐포의 원소이다. 폐포는 부분공간이고, 2에서 보았듯이 $X$의 모든 원소는 $\operatorname{Ran} S$의 원소와 $e_1$의 스칼라배의 합이므로 폐포는 $X$ 전체이다.

$\operatorname{Ran} S \ne X$이고 $\operatorname{Ran} S$가 조밀하므로 $\operatorname{Ran} S$는 닫힌집합이 아니다. 그러므로 핵과 상의 여차원이 모두 유한한데도 $S$는 프레드홀름이 아니다.

**4.** $X$는 가분이다. $\mathrm{c}_{00}(\mathbb{N})$의 원소는 수열 $(e_n)$의 일차결합이므로 [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (7)을 쓸 수 있다. 특히 정렬 가분이므로 두 정리의 가정 가운데 깨진 것은 $X$가 완비라는 것뿐이다. 실제로 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (6)에 의해 $X$는 바나흐 공간이 아니다.

리스 이론의 (5)에서는 $i_X - K$가 단사이면 전사인데 여기서는 단사이지만 전사가 아니다. 또 프레드홀름 작용소와 프레드홀름 지표의 (1)에서는 핵과 여차원이 유한하면 상이 닫혀 있는데 여기서는 그렇지 않다. 완비인 $H$에서는 2와 같은 계산으로 $i_H - \widetilde{K}$가 단사이므로 리스 이론의 (5)와 (7)에 의해 전사이고, $e_1$로 가는 벡터는 위의 $x$이다. 이 $x$가 $X$에 들지 않는 것이 어긋남의 까닭이다.
:::
