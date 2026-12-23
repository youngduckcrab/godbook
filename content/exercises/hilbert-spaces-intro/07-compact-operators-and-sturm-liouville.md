---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[두 변수의 차의 코사인을 적분핵으로 쓰기]
$[0, \pi]$에서 $k(x, t) = \cos(x - t)$라 하자.

1. $\mathsf{Op}_k$의 $0$이 아닌 고윳값과 그 고유공간의 차원, 작용소 노름, 힐베르트–슈미트 노름을 구하라.
2. $\mu \in \mathbb{K}$일 때, 모든 $x \in [0, \pi]$에서
   $$
   \begin{aligned}
   &f(x) - \mu \int_0^\pi \cos(x - t)\,f(t)\,dt \\
   &\quad = x
   \end{aligned}
   $$
   인 연속함수 $f$를 모두 구하라.
:::

:::solution
$x$에서의 값이 $\cos x$, $\sin x$인 함수를 $u_1$, $u_2$라 하자. 덧셈정리에 의해 $k(x, t) = u_1(x)u_1(t) + u_2(x)u_2(t)$이고([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2))
$$
\begin{aligned}
\langle u_1, u_1 \rangle &= \langle u_2, u_2 \rangle = \tfrac{\pi}{2}, \\
\langle u_1, u_2 \rangle &= 0
\end{aligned}
$$
이다.

**1.** [[integral-operator-examples|적분 작용소의 예: 볼테라 작용소와 유한 계수 적분핵]]의 (6)의 (i)에 의해 $\mathsf{Op}_k \xi = \langle \xi, Ju_1 \rangle Ju_1 + \langle \xi, Ju_2 \rangle Ju_2$이다. $N = \operatorname{span}_{\mathbb{K}}\{Ju_1, Ju_2\}$이라 하면 $\sqrt{\frac{2}{\pi}}Ju_1$, $\sqrt{\frac{2}{\pi}}Ju_2$가 $N$의 정규직교 기저이므로 [[orthonormal-family|정규직교 집합과 순서 없는 합]]의 (5)에 의해
$$
\mathsf{Op}_k = \tfrac{\pi}{2} \operatorname{proj}_N
$$
이다. 따라서 $0$이 아닌 고윳값은 $\frac{\pi}{2}$ 하나이고 고유공간은 $2$차원인 $N$이다. 작용소 노름은 $\frac{\pi}{2}$이고, [[hilbert-schmidt-operator|힐베르트–슈미트 작용소]]의 (6)의 (ii)에 의해 힐베르트–슈미트 노름은 $\frac{\pi}{2} \cdot \sqrt{2} = \frac{\pi}{\sqrt{2}}$이다.

**2.** $n = 2$이고 $v_j = u_j$인 경우이므로 적분 작용소의 예의 (6)의 행렬은 $M = \frac{\pi}{2}I_2$이다. $g(x) = x$이면 부분적분으로
$$
\begin{aligned}
\int_0^\pi t \cos t\,dt &= -2, \\
\int_0^\pi t \sin t\,dt &= \pi
\end{aligned}
$$
이므로 $d = (-2, \pi)$이다. 풀 것은 $\bigl( 1 - \frac{\pi\mu}{2} \bigr)c = d$이다.

$\mu \ne \frac{2}{\pi}$이면 $c = \frac{2}{2 - \pi\mu}(-2, \pi)$ 하나이다. [[integral-operator-with-continuous-kernel|연속인 핵이 주는 적분 작용소]]의 (6)의 (i)에 의해 해는 연속함수에서 오고
$$
\begin{aligned}
&f(x) = x \\
&\quad + \frac{2\mu}{2 - \pi\mu}\bigl( \pi \sin x - 2\cos x \bigr)
\end{aligned}
$$
하나이다. $\mu = \frac{2}{\pi}$이면 왼쪽이 $0$인데 $d \ne 0$이므로 해가 없다. [[fredholm-alternative|프레드홀름 양자택일]]의 (5)로 말하면, $\mu = \frac{2}{\pi}$일 때 풀리는 것은 오른쪽의 함수가 $u_1$, $u_2$와 모두 직교할 때뿐이다.
:::

:::exercise[볼테라 작용소의 제곱]
$\mathbf{L}^2([a, b])$ 위의 볼테라 작용소를 $\mathsf{V}$라 하고 $k(x, t) = \max\{x - t, 0\}$이라 하자.

1. $\mathsf{V}^2 = \mathsf{Op}_k$임을 보여라.
2. $\lVert \mathsf{V}^2 \rVert_{\mathrm{HS}}$를 구하라.
3. $[a, b] = [0, 1]$일 때, 모든 $x \in [0, 1]$에서 다음을 만족하는 연속함수 $f$가 쌍곡코사인 하나뿐임을 보여라.
   $$
   f(x) - \int_0^x (x - t)\,f(t)\,dt = 1
   $$
:::

:::solution
$k$는 연속이다.

**1.** $f \in C([a, b], \mathbb{K})$이고 $F(x) = \int_a^x f(t)\,dt$라 하자. [[integral-operator-examples|적분 작용소의 예: 볼테라 작용소와 유한 계수 적분핵]]의 (1)에 의해 $\mathsf{V}Jf = JF$이고, $\mathsf{V}^2Jf$는 $x$에서의 값이 $\int_a^x F(t)\,dt$인 함수의 $J$에 의한 상이다. $F' = f$, $F(a) = 0$이므로 부분적분에 의해
$$
\begin{aligned}
&\int_a^x (x - t)\,f(t)\,dt \\
&\quad = \bigl[ (x - t)F(t) \bigr]_{t=a}^{t=x} + \int_a^x F(t)\,dt \\
&\quad = \int_a^x F(t)\,dt
\end{aligned}
$$
이다. 왼쪽은 $\int_a^b k(x, t)\,f(t)\,dt$이다. 그래서 모든 $f$에서 $\mathsf{V}^2Jf = \mathsf{Op}_kJf$이고, [[integral-operator-with-continuous-kernel|연속인 핵이 주는 적분 작용소]]의 (1)의 (ii)에 의해 $\mathsf{V}^2 = \mathsf{Op}_k$이다. $\mathsf{V}$ 자신은 연속인 적분핵으로 쓸 수 없지만(적분 작용소의 예의 (1)의 (ii)), 한 번 더 적분하면 연속인 적분핵이 생긴다.

**2.** 연속인 핵이 주는 적분 작용소의 (8)의 (i)에 의해
$$
\begin{aligned}
\lVert \mathsf{V}^2 \rVert_{\mathrm{HS}}^2 &= \int_a^b \Bigl( \int_a^x (x - t)^2\,dt \Bigr) dx \\
&= \int_a^b \frac{(x - a)^3}{3}\,dx \\
&= \frac{(b - a)^4}{12}
\end{aligned}
$$
이므로 $\lVert \mathsf{V}^2 \rVert_{\mathrm{HS}} = \frac{(b - a)^2}{2\sqrt{3}}$이다.

**3.** $i$를 항등함수라 하자. 연속함수 $f$가 등식을 만족하면 1에 의해 $(i - \mathsf{V}^2)Jf = J1$이다. 그런데
$$
i - \mathsf{V}^2 = (i - \mathsf{V})(i + \mathsf{V})
$$
이고 두 인수는 적분 작용소의 예의 (5)를 $\mu = 1$, $\mu = -1$로 쓰면 가역이다. 따라서 $i - \mathsf{V}^2$은 가역이고, $J$가 단사이므로 그런 $f$는 많아야 하나이다.

$f = \cosh$를 넣어 보자. [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (4)에 의해 $\sinh' = \cosh$, $\cosh' = \sinh$이고 $\sinh 0 = 0$, $\cosh 0 = 1$이므로 부분적분에 의해
$$
\begin{aligned}
&\int_0^x (x - t)\cosh t\,dt \\
&\quad = \int_0^x \sinh t\,dt = \cosh x - 1
\end{aligned}
$$
이다. 그래서 $\cosh$는 등식을 만족한다.
:::

:::exercise[거듭제곱이 콤팩트인 정규작용소]
$H$가 $\mathbb{K}$ 위의 힐베르트 공간이라 하자.

1. $A \in \mathscr{L}(H)$가 자기수반이고 $A^m$이 콤팩트인 자연수 $m$이 있으면 $A$는 콤팩트임을 보여라.
2. $T \in \mathscr{L}(H)$가 정규이고 $T^m$이 콤팩트인 자연수 $m$이 있으면 $T$는 콤팩트임을 보여라.
3. $T^2$이 콤팩트이지만 $T$는 콤팩트가 아닌 $T \in \mathscr{L}(\ell^2(\mathbb{N}))$을 찾아라.
:::

:::solution
**1.** $2^p \ge m$인 자연수 $p$를 잡으면 $A^{2^p} = A^{2^p - m}A^m$은 콤팩트이다([[compact-operator|콤팩트 작용소]]의 (3)). $0 \le j < p$이고 $A^{2^{j+1}}$이 콤팩트라 하자. $B = A^{2^j}$은 자기수반이므로([[self-adjoint-operator|자기수반작용소]]의 (3)) $B^*B = B^2 = A^{2^{j+1}}$은 콤팩트이고, [[finite-rank-approximation-of-compact-operators|콤팩트 작용소의 유한 계수 어림]]의 (4)에 의해 $B$도 콤팩트이다. $p$에서 시작해 $j$를 하나씩 줄이면 $A^{2^0} = A$가 콤팩트이다.

**2.** $A = T^*T$라 하자. $A$는 자기수반이고, $T^*$와 $T$가 교환하므로
$$
A^m = (T^*)^m T^m
$$
이다. $T^m$이 콤팩트이므로 $A^m$도 콤팩트이고, 1에 의해 $A = T^*T$는 콤팩트이다. 다시 콤팩트 작용소의 유한 계수 어림의 (4)에 의해 $T$는 콤팩트이다.

**3.** 모든 자연수 $n$에서 $(Tx)(2n) = x(2n - 1)$, $(Tx)(2n - 1) = 0$이라 하자. $\lVert Tx \rVert \le \lVert x \rVert$이고 $T^2 = o$이므로 $T^2$은 콤팩트이다. 그런데 $Te_{2n-1} = e_{2n}$이고 $(e_{2n-1})$은 $0$으로 약하게 수렴하는 유계인 수열이다([[weak-convergence-in-a-hilbert-space|힐베르트 공간의 약한 수렴]]의 (7)). $T$가 콤팩트이면 $(Te_{2n-1})$은 $0$으로 노름으로 수렴해야 하지만(콤팩트 작용소의 유한 계수 어림의 (5)), $\lVert e_{2n} \rVert = 1$이다. 따라서 $T$는 콤팩트가 아니다. 2에 의해 $T$는 정규도 아니다.
:::

:::exercise[콤팩트 자기수반작용소의 제곱근]
$H$가 $\mathbb{K}$ 위의 가분 힐베르트 공간이고, $T \in \mathscr{L}(H)$는 콤팩트 자기수반작용소이며 모든 $x \in H$에서 $\langle Tx, x \rangle \ge 0$이라 하자.

1. $S^2 = T$이고 모든 $x$에서 $\langle Sx, x \rangle \ge 0$인 콤팩트 자기수반작용소 $S$가 있음을 보여라.
2. $R \in \mathscr{L}(H)$가 자기수반이고 $R^2 = T$이며 모든 $x$에서 $\langle Rx, x \rangle \ge 0$이면 $R = S$임을 보여라. $R$가 콤팩트라고 가정하지 않는다.
3. 2에서 $\langle Rx, x \rangle \ge 0$이라는 가정을 빼면 어떻게 되는가?
:::

:::solution
$T$의 $0$이 아닌 고윳값 전체의 집합을 $\Lambda$, 고유공간을 $V_\lambda$라 하자. $Tx = \lambda x$, $\lVert x \rVert = 1$이면 $\lambda = \langle Tx, x \rangle \ge 0$이므로 $\Lambda$의 원소는 모두 양수이다.

**1.** [[spectral-theorem-for-compact-self-adjoint-operators|콤팩트 자기수반작용소의 스펙트럼 정리]]의 (6)의 (iii)에 의해 모든 원소가 $T$의 고유벡터인 $H$의 정규직교 기저 $C$가 있다. $u \in C$가 속하는 고윳값을 $\lambda(u) \ge 0$이라 하고 $c(u) = \sqrt{\lambda(u)}$로 둔다.

$c$는 $0$으로 가는 함수이다. $\varepsilon > 0$이면 $c(u) \ge \varepsilon$인 것은 $\lambda(u) \ge \varepsilon^2$인 것과 같다. 스펙트럼 정리의 (2)에 의해 $\varepsilon^2$ 이상인 고윳값은 유한 개이고, (6)의 (ii)에 의해 그런 $\lambda$마다 $C \cap V_\lambda$는 유한차원 공간 $V_\lambda$의 정규직교 기저이므로 유한집합이다.

그러므로 (7)에 의해 모든 $u \in C$에서 $Su = c(u)u$인 콤팩트 자기수반작용소 $S$가 있다. $S^2u = \lambda(u)u = Tu$이므로 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (6)에 의해 $S^2 = T$이다. 또 (7)의 순서 없는 합과 파스발 항등식에 의해
$$
\langle Sx, x \rangle = \sum_{u \in C} c(u)\,|\langle x, u \rangle|^2 \ge 0
$$
이다.

**2.** $u \in C$에서 $Ru = Su$임을 보이면 된다. $\lambda = \lambda(u)$라 하자.

$\lambda = 0$이면 $\lVert Ru \rVert^2 = \langle R^2u, u \rangle = \langle Tu, u \rangle = 0$이므로 $Ru = 0_H = Su$이다.

$\lambda > 0$이면 $s = \sqrt{\lambda}$, $y = Ru - su$로 둔다.
$$
\begin{aligned}
Ry + sy &= R^2u - s^2u \\
&= Tu - \lambda u = 0_H
\end{aligned}
$$
이므로 $0 = \langle Ry + sy, y \rangle = \langle Ry, y \rangle + s\lVert y \rVert^2$이다. 두 항이 모두 $0$ 이상이고 $s > 0$이므로 $y = 0_H$이다. 곧 $Ru = su = Su$이다. 정규직교 기저의 (6)에 의해 $R = S$이다.

**3.** 하나로 정해지지 않을 수 있다. $R = -S$도 자기수반이고 $R^2 = T$이며, $T \ne o$이면 $S \ne o$이므로 $-S \ne S$이다. $T = o$이면 $\lVert Rx \rVert^2 = \langle R^2x, x \rangle = 0$이므로 이때는 가정이 없어도 $R = o$뿐이다.
:::

:::exercise[풀리지 않는 매개변수를 갖는 경계값 문제]
$\gamma$가 실수이고 $g \in C([0, \pi], \mathbb{K})$일 때, $f(0) = f(\pi) = 0$이고 $-f'' - \gamma f = g$인 두 번 연속미분가능한 $f$를 찾는다.

1. 모든 $g$에 대하여 해가 정확히 하나 있는 $\gamma$를 모두 구하라.
2. $\gamma = 4$라 하자. $g(x) = 1$, $g(x) = x$, $g(x) = \sin x$에서 각각 해가 있는지 판정하고, 있으면 모두 구하라.
:::

:::solution
**1.** $q = -\gamma$인 상수함수이면 방정식은 $\mathsf{A}_q f = g$이다. [[sturm-liouville-eigenfunction-expansion|스투름–리우빌 문제의 고유함수 전개]]의 (7)에 의해 스투름–리우빌 문제의 고윳값은 $n^2 - \gamma$($n \in \mathbb{N}$)이다. $\mathsf{A}_q$가 디리클레 조건에서 단사인 것은 정확히 $0$이 고윳값이 아닐 때, 곧 $\gamma$가 자연수의 제곱이 아닐 때이다. 이때 [[green-function-of-a-dirichlet-problem|디리클레 경계값 문제의 그린 함수]]의 (7)에 의해 모든 $g$에 대하여 해가 정확히 하나 있다. $\gamma = n^2$이면 해가 있을 때마다 $\sin(nx)$의 상수배를 더한 것도 해이므로 해가 하나일 수 없다. 답은 자연수의 제곱이 아닌 모든 실수이다.

**2.** $q = -4$이면 $h_a(x) = \frac{1}{2}\sin(2x)$이다. $-h_a'' - 4h_a = 0$, $h_a(0) = 0$, $h_a'(0) = 1$이기 때문이다. 그린 함수의 항목의 (9)에 의해 해가 있는 것은 정확히 $\int_0^\pi g(x)\sin(2x)\,dx = 0$일 때이고, 해가 하나 있으면 나머지는 $\sin(2x)$의 상수배를 더한 것이다.

$g(x) = 1$이면 $\int_0^\pi \sin(2x)\,dx = 0$이므로 해가 있다. $f(x) = -\frac{1}{2}(\sin x)^2$으로 두자. 배각 공식에 의해 $f(x) = \frac{1}{4}\cos(2x) - \frac{1}{4}$이고
$$
\begin{aligned}
&-f''(x) - 4f(x) \\
&\quad = \cos(2x) - \cos(2x) + 1 = 1
\end{aligned}
$$
이다. 양 끝에서의 값은 $0$이다. 해 전체는 $-\frac{1}{2}(\sin x)^2 + \alpha \sin(2x)$($\alpha \in \mathbb{K}$)이다.

$g(x) = x$이면 부분적분에 의해 $\int_0^\pi x\sin(2x)\,dx = -\frac{\pi}{2} \ne 0$이므로 해가 없다.

$g(x) = \sin x$이면 $2\sin x\sin(2x) = \cos x - \cos(3x)$이므로 적분은 $0$이고 해가 있다. $f(x) = -\frac{1}{3}\sin x$이면
$$
\begin{aligned}
&-f''(x) - 4f(x) \\
&\quad = -\tfrac{1}{3}\sin x + \tfrac{4}{3}\sin x = \sin x
\end{aligned}
$$
이다. 해 전체는 $-\frac{1}{3}\sin x + \alpha\sin(2x)$($\alpha \in \mathbb{K}$)이다.
:::

:::exercise[도함수와 이계도함수의 크기]
$a < b$이고 $f : [a, b] \to \mathbb{K}$가 두 번 연속미분가능하며 $f(a) = f(b) = 0$이라 하자. $C([a, b], \mathbb{K})$의 적분 내적의 노름을 $\lVert \cdot \rVert$로 쓴다.

1. $\lVert f' \rVert \le \dfrac{b - a}{\pi}\lVert f'' \rVert$임을 보이고, 등호가 성립하는 $f$를 모두 구하라.
2. $\lVert f' \rVert^2 \le \lVert f \rVert\,\lVert f'' \rVert$임을 고유함수의 계수로 보여라.
3. $[0, 1]$에서 $f(x) = x(1 - x)$일 때 두 부등식을 확인하라.
4. 양 끝에서 값이 $0$이라는 가정을 빼면 1의 부등식이 성립하지 않을 수 있음을 보여라.
:::

:::solution
$q = 0$일 때의 [[sturm-liouville-eigenfunction-expansion|스투름–리우빌 문제의 고유함수 전개]]를 쓴다. $(\lambda_n)$은 고윳값의 수열, $e_n$은 $\lambda_n$에 속하는 노름이 $1$인 고유함수이고, (7)에 의해 $\lambda_n = \bigl( \frac{n\pi}{b - a} \bigr)^2$이다. $c_n = \langle f, e_n \rangle$으로 두면 $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이고 $\mathsf{A}_0 f = -f''$이므로 (4)의 (i), (5)의 (i), (6)에 의해
$$
\begin{aligned}
\lVert f \rVert^2 &= \sum_{n=1}^{\infty} |c_n|^2, \\
\lVert f' \rVert^2 &= \sum_{n=1}^{\infty} \lambda_n\,|c_n|^2, \\
\lVert f'' \rVert^2 &= \sum_{n=1}^{\infty} \lambda_n^2\,|c_n|^2
\end{aligned}
$$
이다.

**1.** 모든 $n$에서 $0 < \lambda_1 \le \lambda_n$이므로 $\lambda_1\lambda_n \le \lambda_n^2$이고
$$
\begin{aligned}
&\lVert f'' \rVert^2 - \lambda_1\lVert f' \rVert^2 \\
&\quad = \sum_{n=1}^{\infty} \lambda_n(\lambda_n - \lambda_1)\,|c_n|^2 \ge 0
\end{aligned}
$$
이다. $\lambda_1 = \bigl( \frac{\pi}{b - a} \bigr)^2$이므로 부등식을 얻는다. 등호는 정확히 $n \ge 2$인 모든 $n$에서 $c_n = 0$일 때 성립한다. $\lambda_n > \lambda_1$이기 때문이다. (4)의 (ii)에 의해 이것은 $f = c_1e_1$이라는 것이다. 곧 등호가 성립하는 $f$는 $x$에서의 값이
$$
\alpha \sin\Bigl( \frac{\pi(x - a)}{b - a} \Bigr)
$$
인 함수들이다($\alpha \in \mathbb{K}$).

**2.** $n$에서의 값이 $|c_n|$, $\lambda_n|c_n|$인 두 함수는 $\ell^2(\mathbb{N})$에 든다. 횔더 부등식([[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 (2))을 $p = q = 2$로 쓰면
$$
\sum_{n=1}^{\infty} |c_n| \cdot \lambda_n|c_n| \le \lVert f \rVert\,\lVert f'' \rVert
$$
이고 왼쪽은 $\lVert f' \rVert^2$이다.

**3.** $f'(x) = 1 - 2x$, $f''(x) = -2$이므로 $\lVert f \rVert^2 = \frac{1}{30}$, $\lVert f' \rVert^2 = \frac{1}{3}$, $\lVert f'' \rVert^2 = 4$이다. 1은 $\frac{1}{3} \le \frac{4}{\pi^2}$, 곧 $\pi^2 \le 12$라는 말이고 맞다. 2를 제곱하면 $\frac{1}{9} \le \frac{4}{30} = \frac{2}{15}$이고 맞다.

**4.** $f(x) = x$이면 $f'' = 0$이고 $\lVert f' \rVert^2 = b - a > 0$이다.
:::

:::exercise[계수가 커질 때의 가장 작은 고윳값]
연속함수 $q : [a, b] \to \mathbb{R}$에 대하여 $q$와 디리클레 조건이 정하는 스투름–리우빌 문제의 가장 작은 고윳값을 $\lambda_1(q)$로 쓴다.

1. $q_1, q_2$가 연속이고 모든 $x$에서 $q_1(x) \le q_2(x)$이면 $\lambda_1(q_1) \le \lambda_1(q_2)$임을 보여라.
2. 1에서 $q_1 \ne q_2$이면 $\lambda_1(q_1) < \lambda_1(q_2)$임을 보여라.
3. $[0, \pi]$에서 $q(x) = \sin x$일 때 $1 < \lambda_1(q) \le 1 + \dfrac{8}{3\pi}$임을 보여라.
:::

:::solution
$\mathbb{K} = \mathbb{R}$로 두어도 된다([[sturm-liouville-eigenfunction-expansion|스투름–리우빌 문제의 고유함수 전개]]의 (1)의 (iii)). $\lambda_1(q_2)$에 속하는 고유함수 $e$를 $\lVert e \rVert = 1$이 되게 잡는다.

**1.** 스투름–리우빌 문제의 (6)을 $q_2$에 쓰고 다시 $q_1$에 쓰면
$$
\begin{aligned}
\lambda_1(q_2) &= \int_a^b \bigl( (e')^2 + q_2 e^2 \bigr) \\
&\ge \int_a^b \bigl( (e')^2 + q_1 e^2 \bigr) \\
&\ge \lambda_1(q_1)
\end{aligned}
$$
이다.

**2.** $\lambda_1(q_1) = \lambda_1(q_2)$라 하면 위의 첫 부등식이 등식이므로 $\int_a^b (q_2 - q_1)e^2 = 0$이다. 피적분함수는 연속이고 $0$ 이상이므로 모든 점에서 $0$이다. $q_1 \ne q_2$이면 $q_2(c) > q_1(c)$인 $c$가 있고, 연속이므로 $c$를 품고 길이가 양수인 구간 $I \subseteq [a, b]$의 모든 점에서 $q_2 > q_1$이다. 그래서 $I$에서 $e = 0$이다. $I$의 안쪽 점 $d$에서 $e(d) = e'(d) = 0$이므로, [[green-function-of-a-dirichlet-problem|디리클레 경계값 문제의 그린 함수]]의 (4)의 (i)을 $q_2 - \lambda_1(q_2)$에 쓰면 $e = 0$이다. 이것은 $\lVert e \rVert = 1$에 어긋난다.

**3.** $[0, \pi]$에서 $\sin x \ge 0$이고 $q \ne 0$이므로 2에 의해 $\lambda_1(q) > \lambda_1(0)$이다. 스투름–리우빌 문제의 (7)에 의해 $\lambda_1(0) = 1$이다.

위쪽은 $f(x) = \sin x$를 (6)에 넣는다. $\lVert f \rVert^2 = \frac{\pi}{2}$, $\int_0^\pi (f')^2 = \frac{\pi}{2}$이고, 3배각 공식([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (4))에 의해
$$
\begin{aligned}
&\int_0^\pi (\sin x)^3\,dx \\
&\quad = \frac{1}{4}\int_0^\pi \bigl( 3\sin x - \sin(3x) \bigr)\,dx \\
&\quad = \frac{1}{4}\Bigl( 6 - \frac{2}{3} \Bigr) = \frac{4}{3}
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
\lambda_1(q) &\le \frac{2}{\pi}\Bigl( \frac{\pi}{2} + \frac{4}{3} \Bigr) \\
&= 1 + \frac{8}{3\pi}
\end{aligned}
$$
이다. 오른쪽은 약 $1.849$이다.
:::
