---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[네 조건을 확인하기]
$\Omega = \mathbb{R}^3$이고 구간은 $[0, 1]$이다. 다음 라그랑지언마다 [[existence-of-minimizers|최소화 함수의 존재]]의 네 조건 가운데 성립하는 것과 성립하지 않는 것을 가려라.
$$
\begin{aligned}
\text{(가)}\quad & (1 + u^2)(1 + q^2) \\
\text{(나)}\quad & \frac{q^2}{1 + u^2} \\
\text{(다)}\quad & \cosh q + xu \\
\text{(라)}\quad & q^4 + u^2
\end{aligned}
$$
(나)에서는 정리를 쓸 수 없지만, 모든 끝값 $A$, $B$에서 엄격한 전역 최소가 있음을 $v = \ln\bigl(u + \sqrt{1 + u^2}\bigr)$로 치환해 보여라.
:::

:::solution
네 함수는 모두 두 번 연속미분가능하므로 매끄러움 조건은 늘 성립한다. $R > 0$이고 $|u| \le R$라 하자.

**(가)** 네 조건이 모두 성립한다. $L_{pp} = 2(1 + u^2) > 0$이고, $L \ge q^2 \ge m|q| - \frac{1}{4}m^2$이므로 고르게 초선형이다. $|L_y| = 2|u|(1 + q^2) \le 2R\,L$이므로 성장 조건도 성립한다. 따라서 모든 끝값에서 전역 최소가 있다.

**(나)** 초선형 조건만 성립하지 않는다. $L_{pp} = \frac{2}{1 + u^2} > 0$이고
$$
|L_y| = \frac{2|u|}{1 + u^2}\cdot\frac{q^2}{1 + u^2} \le L
$$
이다. 고르게 초선형이면 $m = 1$에 대한 $\beta$가 있어 늘 $\frac{q^2}{1 + u^2} \ge |q| + \beta$이다. $q$를 고정하고 $u$를 키우면 왼쪽이 $0$에 얼마든지 가까워지므로 모든 $q$에서 $0 \ge |q| + \beta$여야 하는데, $|q| > -\beta$이면 거짓이다.

**(다)** 초선형 조건만 성립하지 않는다. $L_{pp} = \cosh q > 0$이고 $|L_y| = |x| \le 1$이다. $x = 1$, $q = 0$이면 $L = 1 + u$이고 이것은 아래로 유계가 아니므로 $u$에 무관한 $\beta$가 없다.

**(라)** 볼록 조건만 성립하지 않는다. $L_{pp} = 12q^2$이 $q = 0$에서 $0$이다. $q^4 \ge q^2 - \frac{1}{4}$이므로 $L \ge m|q| - \frac{1}{4}m^2 - \frac{1}{4}$이고, $|L_y| = 2|u| \le 2R$이다.

**(나)의 최소.** $\psi(u) = \ln\bigl(u + \sqrt{1 + u^2}\bigr)$은 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (6)에 의해 $\sinh$의 역함수이고 $\psi'(u) = \frac{1}{\sqrt{1 + u^2}}$이다. $y$가 허용함수이면 $v = \psi \circ y \in \mathsf{PC}^1[0, 1]$이고 꺾인 점을 빼고 $(v')^2 = \frac{(y')^2}{1 + y^2}$이다. 따라서 $\mathfrak{J}_L(y) = \int_0^1 (v')^2$이고, [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (6)과 (11)에 의해
$$
\mathfrak{J}_L(y) \ge \bigl(\psi(B) - \psi(A)\bigr)^2
$$
이다. 등호는 정확히 유한 개의 점을 빼고 $v'$이 상수일 때, 곧 $v$가 $\psi(A)$와 $\psi(B)$를 잇는 일차함수일 때 성립한다. 그때의 $y = \sinh \circ\,v$ 하나가 엄격한 전역 최소이다.
:::

:::exercise[도함수의 제곱의 적분이 유계인 열]
$a < b$이고 $M \ge 0$이며, $(f_n)$은 $\mathsf{PC}^1[a, b]$의 함수의 열이라 하자.

1. 모든 $n$에서 $\int_a^b (f_n')^2 \le M$이고 $n$번째 항이 $f_n(a)$인 수열이 유계이면, $(f_n)$은 연속함수 $f$로 고르게 수렴하는 부분수열을 가짐을 보여라. 또 모든 $x$, $x' \in [a, b]$에서 $|f(x) - f(x')|^2 \le M|x - x'|$임을 보여라.
2. 1에서 $\int_a^b (f_n')^2 \le M$을 $\int_a^b |f_n'| \le M$으로 바꾸면 결론이 성립하지 않을 수 있음을 보여라.
:::

:::solution
**1.** $a \le x' < x \le b$라 하자. $[x', b]$ 위의 함수 $f_n - f_n(x')$은 왼쪽 끝에서 $0$이므로 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (11)에 의해
$$
\begin{aligned}
|f_n(x) - f_n(x')|^2 &\le (x - x')\int_{x'}^b (f_n')^2 \\
&\le M(x - x')
\end{aligned}
$$
이다. $x' = b$이면 $x > x'$인 $x$가 없고, $x = x'$이면 양쪽이 $0$이다. 따라서 모든 $x$, $x'$에서 $|f_n(x) - f_n(x')|^2 \le M|x - x'|$이다.

$\varepsilon > 0$이면 $\delta = \frac{\varepsilon^2}{M + 1}$로 둔다. $|x - x'| < \delta$이면 $|f_n(x) - f_n(x')|^2 \le M\delta < \varepsilon^2$이므로 $(f_n)$은 동등연속이다. $f_n(a)$가 유계이므로 [[arzela-ascoli-on-an-interval|닫힌구간의 아르첼라–아스콜리 정리]]의 (1)에 의해 고르게 유계이고, (2)에 의해 연속함수 $f$로 고르게 수렴하는 부분수열 $(f_{r(j)})$가 있다. $x$, $x'$을 고정하고 $|f_{r(j)}(x) - f_{r(j)}(x')|^2 \le M|x - x'|$에서 $j$를 키우면 $f$의 부등식이 나온다.

**2.** $[0, 1]$에서 $n \ge 2$에 대하여
$$
f_n(x) = \max\bigl\{0,\ 1 - n\,\bigl|x - \tfrac{1}{2}\bigr|\bigr\}
$$
이라 하고 $f_1 = f_2$로 두자. $f_n(0) = 0$이고 기울기의 크기가 $n$인 구간의 길이가 모두 $\frac{2}{n}$이므로 $\int_0^1 |f_n'| = 2$이다. $f_n(\frac{1}{2}) = 1$이고, $x \ne \frac{1}{2}$이면 $n$이 $\frac{1}{|x - 1/2|}$ 이상일 때 $f_n(x) = 0$이다. 부분수열이 $f$로 고르게 수렴하면 $f$는 $\frac{1}{2}$에서 $1$이고 나머지에서 $0$이어야 한다. 이 함수는 연속이 아닌데, [[uniform-limit-of-continuous-maps|연속함수의 고른 극한]]은 연속이므로 모순이다. 따라서 고르게 수렴하는 부분수열이 없다.
:::

:::exercise[이산 문제를 끝까지 풀기]
$[0, 1]$, $A = 0$, $B = 1$이고 $\Omega = \mathbb{R}^3$, $L(x, u, q) = \frac{1}{2}(q^2 + u^2)$이라 하자. $K$는 자연수, $h = \frac{1}{K}$이고, $\lambda > 0$은 $2\sinh\frac{\lambda}{2} = h$인 실수이다.

1. $\mathsf{S}_K$의 최소점은
   $$
   u_k = \frac{\sinh(k\lambda)}{\sinh(K\lambda)} \quad (0 \le k \le K)
   $$
   하나임을 보여라.
2. $\mathsf{S}_K$의 최솟값은 $\frac{1}{2}\bigl(p_K(u) + h\bigr)$임을 보이고, $K = 2$일 때 그 값을 구하라.
3. $K$를 키울 때 $\mathsf{S}_K$의 최솟값은 어디로 가는가? 1의 점들을 이은 꺾은선은 어떤 함수로 고르게 수렴하는가?
:::

:::solution
**1.** $\frac{1}{2}q^2 \ge |q| - \frac{1}{2}$이므로 $L \ge |q| - \frac{1}{2}$이고, [[discrete-minimizers|이산화한 변분 문제]]의 (1)에 의해 최소점이 있다. $u$가 최소점이면 (3)에 의해 $1 \le k \le K - 1$에서 $p_{k+1}(u) - p_k(u) = hu_k$, 곧
$$
u_{k+1} = (2 + h^2)u_k - u_{k-1}
$$
이다. $u_0 = 0$이므로 $u_1$이 나머지를 모두 정한다. 한편 $w_k = \sinh(k\lambda)$로 두면 덧셈 공식에 의해
$$
\begin{aligned}
w_{k+1} + w_{k-1} &= 2\cosh\lambda\,w_k, \\
2\cosh\lambda &= 2 + 4\Bigl(\sinh\frac{\lambda}{2}\Bigr)^2 \\
&= 2 + h^2
\end{aligned}
$$
이고 $w_0 = 0$, $w_1 = \sinh\lambda > 0$이다. 따라서 $k$에 대한 귀납법으로 $u_k = \frac{u_1}{w_1}w_k$이다. $u_K = 1$이고 $w_K > 0$이므로 $\frac{u_1}{w_1} = \frac{1}{w_K}$이다. 최소점은 이 점 하나이다. $K = 1$이면 $u = (0, 1)$이고 식과 맞는다.

**2.** $p_k = p_k(u)$로 쓴다. $hp_k = u_k - u_{k-1}$이므로
$$
\begin{aligned}
h\sum_{k=1}^{K} p_k^2 &= \sum_{k=1}^{K} p_k(u_k - u_{k-1}) \\
&= p_Ku_K - p_1u_0 \\
&\quad - \sum_{k=1}^{K-1} (p_{k+1} - p_k)u_k \\
&= p_K - h\sum_{k=1}^{K-1} u_k^2
\end{aligned}
$$
이다. 여기에 $h\sum_{k=1}^{K} u_k^2$을 더하면 $p_K + hu_K^2 = p_K + h$이고, $\mathsf{S}_K(u)$는 그 절반이다.

$K = 2$이면 $h = \frac{1}{2}$이고 $1 = \frac{9}{4}u_1$에서 $u_1 = \frac{4}{9}$이다. $p_2 = 2\cdot\frac{5}{9} = \frac{10}{9}$이므로 최솟값은 $\frac{1}{2}\bigl(\frac{10}{9} + \frac{1}{2}\bigr) = \frac{29}{36}$이고 약 $0.806$이다.

**3.** $L_{pp} = 1 > 0$이고 $L \ge \frac{1}{2}q^2 \ge m|q| - \frac{1}{2}m^2$이며 $|u| \le R$에서 $|L_y| \le R$이므로 [[existence-of-minimizers|최소화 함수의 존재]]의 네 조건이 성립한다. 전역 최소는 극값곡선이고, 극값곡선은 $y'' = y$를 만족한다. $y(0) = 0$, $y(1) = 1$인 것은 $y(x) = \frac{\sinh x}{\sinh 1}$ 하나이므로 이것이 하나뿐인 전역 최소이다. $(yy')' = (y')^2 + y^2$이므로 최솟값은
$$
\frac{1}{2}\bigl(y(1)y'(1) - y(0)y'(0)\bigr) = \frac{\cosh 1}{2\sinh 1}
$$
이고 약 $0.657$이다. 최소화 함수의 존재의 (3)의 (i)에 의해 $\mathsf{S}_K$의 최솟값은 이 수로 수렴하고, 최소점이 하나뿐이므로 그것이 사전식 최소점이다. (3)의 (iii)에 의해 꺾은선은 $\frac{\sinh x}{\sinh 1}$로 고르게 수렴한다.
:::

:::exercise[풀지 않고 해의 모양 알기]
경계값 문제
$$
\begin{gathered}
y'' = y^3 + 1 + x^2 \quad (-1 \le x \le 1), \\
y(-1) = y(1) = 0
\end{gathered}
$$
을 생각한다.

1. 해가 정확히 하나 있음을 보여라.
2. 그 해 $y$는 짝함수임을 보여라. 곧 모든 $x$에서 $y(-x) = y(x)$이다.
3. $-1 < x < 1$이면 $-2^{1/3} < y(x) < 0$임을 보여라.
:::

:::solution
**1.** $W(x, u) = \frac{1}{4}u^4 + (1 + x^2)u$로 두면 $W_y = u^3 + 1 + x^2$이고 $W_{yy} = 3u^2 \ge 0$이다. $|x| \le 1$이면 $(1 + x^2)u \ge -2|u|$이고, $|u| \ge 2$이면 $\frac{1}{4}u^4 \ge 2|u|$, $|u| < 2$이면 $-2|u| > -4$이므로 늘 $W \ge -4$이다. $W$가 아래로 유계이므로 [[boundary-value-problems-by-minimization|최소로 푸는 경계값 문제]]의 (3)을 $k = 0$으로 쓰면 해가 정확히 하나이다.

**2.** $\tilde{y}(x) = y(-x)$로 두면 $\tilde{y}(-1) = \tilde{y}(1) = 0$이고
$$
\begin{aligned}
\tilde{y}''(x) &= y''(-x) \\
&= y(-x)^3 + 1 + (-x)^2 \\
&= \tilde{y}(x)^3 + 1 + x^2
\end{aligned}
$$
이다. $\tilde{y}$도 해이므로 1에 의해 $\tilde{y} = y$이다.

**3.** $-1 < c < 1$이고 $y$가 $c$에서 최댓값을 가지면 [[interior-extremum|구간 안쪽의 극값]]의 (3)에 의해 $y'(c) = 0$이고, [[second-derivative-test|이계도함수 판정법]]의 (2)에 의해 $y''(c) \le 0$이다($y''(c) > 0$이면 $c$에서 엄격한 극소가 되어 최댓값일 수 없다). 같은 까닭으로 $c$에서 최솟값을 가지면 $y''(c) \ge 0$이다.

*위에서 누르기.* 어떤 $-1 < x < 1$에서 $y(x) \ge 0$이라 하자. 끝점의 값이 $0$이므로 $[-1, 1]$에서 $y$의 최댓값은 구간 안쪽의 어떤 점 $c$에서도 얻어지고 $y(c) \ge 0$이다. 그러면 $y''(c) = y(c)^3 + 1 + c^2 \ge 1$이 되어 $y''(c) \le 0$에 어긋난다.

*아래에서 누르기.* 안쪽에서 $y < 0$이므로 최솟값은 안쪽의 점 $c$에서 얻어진다. $0 \le y''(c) = y(c)^3 + 1 + c^2$이고 $c^2 < 1$이므로 $y(c)^3 > -2$, 곧 $y(c) > -2^{1/3}$이다.
:::

:::exercise[해가 갈라지는 길이]
$\lambda > 0$이라 하고 $[0, 1]$에서 경계값 문제
$$
y'' = y^3 - \lambda y, \quad y(0) = y(1) = 0
$$
을 생각한다. $L(x, u, q) = \frac{1}{2}q^2 + \frac{1}{4}u^4 - \frac{\lambda}{2}u^2$이고 $A = B = 0$이다.

1. $\lambda \le \pi^2$이면 해는 상수함수 $0$뿐임을 보여라. $\lambda = \pi^2$에서도 성립한다.
2. $\lambda > \pi^2$이면 변분 문제의 전역 최소가 있고 그것은 상수함수 $0$이 아님을 보여라.
3. $\lambda > \pi^2$이고 $y$가 전역 최소이면 $0 < x < 1$에서 $y(x) \ne 0$이고 모든 $x$에서 $|y(x)| \le \sqrt{\lambda}$임을 보여라. 따라서 이때 $0 < x < 1$에서 양수인 해가 있고 해는 적어도 셋이다.
:::

:::solution
$W(x, u) = \frac{1}{4}u^4 - \frac{\lambda}{2}u^2$으로 두면 $W_y = u^3 - \lambda u$이고
$$
W = \tfrac{1}{4}(u^2 - \lambda)^2 - \tfrac{1}{4}\lambda^2 \ge -\tfrac{1}{4}\lambda^2
$$
이다. 따라서 [[boundary-value-problems-by-minimization|최소로 푸는 경계값 문제]]의 (2)에 의해 $\lambda$가 무엇이든 전역 최소가 있고, 전역 최소는 모두 해이다.

**1.** $y$가 해라 하자. $y(0) = y(1) = 0$이므로 부분적분하면
$$
\begin{aligned}
\int_0^1 (y')^2 &= -\int_0^1 yy'' \\
&= \lambda\int_0^1 y^2 - \int_0^1 y^4
\end{aligned}
$$
이다. [[dirichlet-wirtinger-inequality|끝값이 0인 함수의 비르팅거 부등식]]의 (1)에 의해 왼쪽은 $\pi^2\int_0^1 y^2$ 이상이므로
$$
\int_0^1 y^4 \le (\lambda - \pi^2)\int_0^1 y^2 \le 0
$$
이다. $y^4$은 $0$ 이상인 연속함수이므로 $y$는 상수함수 $0$이다. 상수함수 $0$은 물론 해이다. $\lambda < \pi^2$이면 최소로 푸는 경계값 문제의 (3)으로도 알 수 있지만, $\lambda = \pi^2$은 그 정리의 범위 밖이고 $y^4$의 항이 있어야 결론이 나온다.

**2.** $s$가 실수이고 $\sigma(x) = \sin(\pi x)$이면 비르팅거 부등식의 (4)에 의해
$$
\mathfrak{J}_L(s\sigma) = \frac{s^2}{4}(\pi^2 - \lambda) + \frac{s^4}{4}\int_0^1 \sigma^4
$$
이다. $\int_0^1 \sigma^4 \le 1$이므로 $0 < s^2 < \lambda - \pi^2$이면 이 값은 음수이다. $\mathfrak{J}_L(0) = 0$이므로 상수함수 $0$은 전역 최소가 아니다.

**3.** *영점이 없다.* $0 < c < 1$이고 $y(c) = 0$이라 하자. $y'(c) = 0$이면 $y$와 상수함수 $0$은 $c$에서 값과 기울기가 같은 두 극값곡선이므로 [[hamiltonian-and-canonical-equations|해밀토니안과 정준방정식]]의 (5)의 (iii)에 의해 $y = 0$이고, 2에 어긋난다. 따라서 $y'(c) \ne 0$이다. $[0, c]$에서 $-y$, $[c, 1]$에서 $y$인 함수를 $w$라 하자. $y(c) = 0$이므로 $w$는 허용함수이다. $L$은 $(u, q)$를 $(-u, -q)$로 바꾸어도 같으므로 $\mathfrak{J}_L(w) = \mathfrak{J}_L(y)$이고 $w$도 전역 최소이다. 그러면 $w$는 해이므로 $c$에서 미분가능해야 하는데, $c$의 왼쪽과 오른쪽에서의 기울기는 $-y'(c)$와 $y'(c)$로 서로 다르다. 모순이다.

*크기.* $y$는 연속이고 안쪽에 영점이 없으므로 $0 < x < 1$에서 부호가 일정하다. $-y$도 전역 최소이고 해이므로 $y > 0$인 경우만 보면 된다. 최댓값을 주는 점 $c$는 구간의 안쪽에 있고 [[interior-extremum|구간 안쪽의 극값]]의 (3)과 [[second-derivative-test|이계도함수 판정법]]의 (2)에 의해 $y''(c) \le 0$이다. 곧 $y(c)^3 \le \lambda y(c)$이고 $y(c) > 0$이므로 $y(c) \le \sqrt{\lambda}$이다.

$y$와 $-y$ 가운데 하나는 안쪽에서 양수인 해이다. 상수함수 $0$, $y$, $-y$는 서로 다르므로 해는 적어도 셋이다.
:::

:::exercise[한 끝에서 무게가 사라지는 문제]
$\Omega = \mathbb{R}^3$, $L(x, u, q) = xq^2$이라 하자.

1. $0 < \varepsilon < 1$일 때 $[\varepsilon, 1]$, $A = 1$, $B = 0$의 변분 문제가 [[existence-of-minimizers|최소화 함수의 존재]]의 네 조건을 만족함을 확인하고, 전역 최소와 최솟값을 구하라.
2. $[0, 1]$, $A = 1$, $B = 0$의 변분 문제에서 $\mathfrak{J}_L$의 값의 하한은 $0$이고 전역 최소는 없음을 보여라.
3. 2의 문제는 네 조건 가운데 어느 것을 어기는가?
:::

:::solution
**1.** $L$은 다항식이므로 매끄럽다. $\varepsilon \le x \le 1$에서 $L_{pp} = 2x \ge 2\varepsilon > 0$이고
$$
L \ge \varepsilon q^2 \ge m|q| - \frac{m^2}{4\varepsilon}
$$
이며 $L_y = 0$이므로 네 조건이 성립한다. 따라서 전역 최소가 있고 그것은 극값곡선이다. $L_y = 0$이므로 극값곡선에서 $2xy'$은 상수이고, $y$는 $\ln x$의 일차식이다. 끝값을 맞추면
$$
y(x) = \frac{\ln x}{\ln\varepsilon}
$$
하나뿐이므로 이것이 전역 최소이다. 최솟값은
$$
\int_\varepsilon^1 \frac{x}{x^2(\ln\varepsilon)^2}\,dx = \frac{-\ln\varepsilon}{(\ln\varepsilon)^2} = \frac{1}{\ln(1/\varepsilon)}
$$
이다.

**2.** 늘 $L \ge 0$이므로 하한은 $0$ 이상이다. $[0, \varepsilon]$에서 $1$이고 $[\varepsilon, 1]$에서 $\frac{\ln x}{\ln\varepsilon}$인 함수는 $\mathsf{PC}^1[0, 1]$에 드는 허용함수이고 그 값은 $\frac{1}{\ln(1/\varepsilon)}$이다. $\varepsilon$을 줄이면 이 값은 $0$에 얼마든지 가까워지므로 하한은 $0$이다.

허용함수 $y$에서 $\mathfrak{J}_L(y) = 0$이면 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (4)에 의해 유한 개의 점을 빼고 $x\,y'(x)^2 = 0$, 곧 $y'(x) = 0$이다. 그러면 같은 항목의 (6)에 의해 $y$는 상수함수이고, $y(0) = 1$과 $y(1) = 0$에 어긋난다. 따라서 전역 최소는 없다.

**3.** 매끄러움 조건과 성장 조건은 1과 같이 성립한다. $x = 0$에서 $L_{pp} = 0$이므로 볼록 조건을 어기고, $x = 0$에서 $L = 0$이어서 $m = 1$에 대한 $\beta$가 없으므로 초선형 조건도 어긴다. $x = 0$ 가까이에서는 가파르게 내려가는 값이 싸서, 내려가는 일을 $0$ 쪽으로 끝없이 몰아넣는 것이 이득이다.
:::

:::exercise[거듭제곱으로 라브렌티예프의 예 살피기]
[[lavrentiev-phenomenon|라브렌티예프 현상]]의 $L = (u^3 - x)^2q^6$과 $\mathscr{Y}$, $\mathscr{Y}^*$, $J$를 쓴다. $\gamma > 0$일 때 $f_\gamma(0) = 0$이고 $0 < x \le 1$에서 $f_\gamma(x) = x^\gamma$인 함수를 $f_\gamma$라 하자.

1. $f_\gamma \in \mathscr{Y}^*$이고, $f_\gamma \in \mathscr{Y}$인 것은 정확히 $\gamma \ge 1$일 때임을 보여라.
2. $J(f_\gamma)$가 실수인 것은 정확히 $\gamma = \frac{1}{3}$이거나 $\gamma > \frac{1}{2}$일 때임을 보여라. $\gamma > \frac{1}{2}$일 때
   $$
   \begin{aligned}
   J(f_\gamma) = \gamma^6\Bigl(&\frac{1}{12\gamma - 5} - \frac{2}{9\gamma - 4} \\
   &+ \frac{1}{6\gamma - 3}\Bigr)
   \end{aligned}
   $$
   임을 보여라.
3. $\gamma$가 $\frac{1}{3}$에 다가가면 $f_\gamma$는 최소를 주는 함수 $f_{1/3}$에 고르게 다가감을 보여라. $J(f_\gamma)$는 $J(f_{1/3}) = 0$에 다가가는가?
:::

:::solution
**1.** $\gamma > 0$이므로 $f_\gamma$는 $[0, 1]$에서 연속이고 $f_\gamma(0) = 0$, $f_\gamma(1) = 1$이며 $x > 0$에서 연속미분가능하다. 따라서 $f_\gamma \in \mathscr{Y}^*$이다. $\gamma \ge 1$이면 $f_\gamma$는 $[0, 1]$에서 연속미분가능하므로 $\mathscr{Y}$에 든다. $\gamma < 1$이면 $x > 0$에서의 도함수 $\gamma x^{\gamma - 1}$이 $0$ 가까이에서 유계가 아니므로 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (5)의 (iv)에 의해 $\mathscr{Y}$에 들지 않는다.

**2.** $x > 0$에서 피적분함수는
$$
\gamma^6\,(x^{3\gamma} - x)^2\,x^{6\gamma - 6}
$$
이다. $\gamma = \frac{1}{3}$이면 $0$이므로 $J(f_{1/3}) = 0$이다.

*$\gamma < \frac{1}{3}$.* $x^{1 - 3\gamma} \le \frac{1}{2}$인 $x$, 곧 어떤 $x_1 \in (0, 1)$ 이하의 모든 $x > 0$에서 $x^{3\gamma} - x \ge \frac{1}{2}x^{3\gamma}$이므로 피적분함수는 $\frac{1}{4}\gamma^6x^{12\gamma - 6}$ 이상이다. $12\gamma - 6 < -2$이므로 이것은 $0 < x \le 1$에서 $\frac{1}{4}\gamma^6x^{-1}$ 이상이다.

*$\frac{1}{3} < \gamma \le \frac{1}{2}$.* 같은 방법으로 $0$에 가까운 모든 $x > 0$에서 $x - x^{3\gamma} \ge \frac{1}{2}x$이므로 피적분함수는 $\frac{1}{4}\gamma^6x^{6\gamma - 4}$ 이상이고, $6\gamma - 4 \le -1$이므로 역시 $\frac{1}{4}\gamma^6x^{-1}$ 이상이다.

두 경우 모두 $0 < \delta < x_1$이면 $J_\delta(f_\gamma) \ge \frac{1}{4}\gamma^6(\ln x_1 - \ln\delta)$인 $x_1 \in (0, 1)$이 있다. $\delta$를 줄이면 오른쪽이 끝없이 커지므로 $J(f_\gamma) = \infty$이다.

*$\gamma > \frac{1}{2}$.* 피적분함수를 전개하면
$$
\gamma^6\bigl(x^{12\gamma - 6} - 2x^{9\gamma - 5} + x^{6\gamma - 4}\bigr)
$$
이고, 세 지수는 $0$, $-\frac{1}{2}$, $-1$보다 각각 크므로 모두 $-1$보다 크다. $e > -1$이면 $\int_\delta^1 x^e\,dx = \frac{1 - \delta^{e+1}}{e + 1}$이고 $\delta$를 $0$으로 보내면 $\frac{1}{e + 1}$로 간다. $J_\delta(f_\gamma)$는 $\delta$를 줄이면 커지거나 그대로이므로 상한 $J(f_\gamma)$는 이 극한이고, 식이 나온다.

**3.** $|\gamma - \frac{1}{3}| \le \frac{1}{6}$이라 하자. 그러면 $\gamma \ge \frac{1}{6}$이다. $\varepsilon > 0$에 대하여 $x_0^{1/6} \le \varepsilon$인 $x_0 \in (0, 1)$을 잡으면 $0 \le x \le x_0$에서 $f_\gamma(x)$와 $f_{1/3}(x)$는 모두 $0$ 이상 $\varepsilon$ 이하이므로 차는 $\varepsilon$ 이하이다. $x_0 \le x \le 1$에서는 [[mean-value-theorem|평균값 정리]]를 $\gamma$의 함수 $x^\gamma = e^{\gamma\ln x}$에 쓰면
$$
|x^\gamma - x^{1/3}| \le |\ln x_0|\,\bigl|\gamma - \tfrac{1}{3}\bigr|
$$
이다. 따라서 $\gamma$가 $\frac{1}{3}$에 충분히 가까우면 모든 $x$에서 차가 $\varepsilon$ 이하이다.

그러나 $\gamma \ne \frac{1}{3}$이고 $\gamma \le \frac{1}{2}$이면 2에 의해 $J(f_\gamma) = \infty$이므로 $0$에 다가가지 않는다. $\mathscr{Y}$에 드는 $f_\gamma$는 $\gamma \ge 1$인 것뿐이고, $\gamma = 1$이면 $J(f_1) = \frac{1}{7} - \frac{2}{5} + \frac{1}{3} = \frac{8}{105}$이다. 이 값은 라브렌티예프 현상의 (2)의 하한 $\eta$보다 크다.
:::
