---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[사인의 세제곱이 든 함수의 레일리 몫과 에너지]
$Q = \{x \in \mathbb{R}^2 : 0 \le x_1 \le \pi,\ 0 \le x_2 \le \pi\}$이고 $u(x) = 4(\sin x_1)^3\sin x_2$라 하자.

1. $u$의 이중 사인 계수와 레일리 몫을 구하라.
2. $Q$까지 두 번 연속미분가능하고 $\partial Q$에서 $0$이며 $\operatorname{lap} v = u$인 $v$를 구하라.
3. $\mathcal{C}_0$에서 $\mathfrak{J}_u$의 최솟값을 구하라.
:::

:::solution
**1.** 3배각 공식([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (4))에 의해 $4(\sin x_1)^3 = 3\sin x_1 - \sin(3x_1)$이므로
$$
u = 3s_{1,1} - s_{3,1}
$$
이다. [[double-sine-series|정사각형 위의 이중 사인 급수]]의 (1)의 (ii)에 의해 $c_{1,1}(u) = 3$, $c_{3,1}(u) = -1$이고 나머지 계수는 $0$이다. 그 (2)의 (i)과 [[poincare-inequality-on-a-square|정사각형 위의 푸앵카레 부등식]]의 (1)에 의해
$$
\begin{aligned}
\int_Q u^2 &= \frac{\pi^2}{4}(9 + 1) = \frac{5\pi^2}{2}, \\
\int_Q \lVert \operatorname{grad} u \rVert^2 &= \frac{\pi^2}{4}(2 \cdot 9 + 10 \cdot 1) \\
&= 7\pi^2
\end{aligned}
$$
이므로 레일리 몫은 $\frac{14}{5}$이다. 가장 작은 고윳값 $2$보다 크다.

**2.** [[eigenvalue-and-energy-examples|고윳값과 에너지의 예]]의 (1)을 $\gamma(1, 1) = 3$, $\gamma(3, 1) = -1$로 쓰면
$$
v = -\frac{3}{2}s_{1,1} + \frac{1}{10}s_{3,1}
$$
이고, 이것 하나뿐이다.

**3.** 같은 (1)에 의해 최솟값은 $\mathfrak{J}_u(v)$이고
$$
\begin{aligned}
&-\frac{\pi^2}{8}\Bigl(\frac{9}{2} + \frac{1}{10}\Bigr) \\
&\quad = -\frac{23\pi^2}{40}
\end{aligned}
$$
이다.
:::

:::exercise[고윳값에 9 나 5 를 곱할 때의 고유공간의 차원]
$\mathsf{V}_\lambda$는 [[laplacian-eigenvalues-on-a-square|정사각형 위의 라플라시안의 고윳값]]의 것이고 $\lambda$는 자연수이다.

1. $\dim\mathsf{V}_{9\lambda} = \dim\mathsf{V}_\lambda$임을 보여라.
2. $\mathsf{V}_{225}$와 $\mathsf{V}_{450}$의 차원을 구하고 $\mathsf{V}_{225}$의 기저를 하나 적어라.
3. 1의 $9$를 $5$로 바꾸면 성립하지 않음을 보여라.
4. $\lambda$가 자연수가 아닌 양의 실수이면 1이 성립하지 않을 수 있음을 보여라.
:::

:::solution
[[laplacian-eigenvalues-on-a-square|정사각형 위의 라플라시안의 고윳값]]의 (2)에 의해 $\dim\mathsf{V}_\lambda$는 집합 $N_\lambda = \{(m, n) \in \mathbb{N} \times \mathbb{N} : m^2 + n^2 = \lambda\}$의 원소의 개수이다.

**1.** $(m, n)$을 $(3m, 3n)$으로 보내는 함수 $N_\lambda \to N_{9\lambda}$는 단사이다. 전사임을 보이면 된다. $(k, l) \in N_{9\lambda}$이면 $k^2 + l^2 = 9\lambda$는 $3$의 배수이다. $3$의 배수가 아닌 정수의 제곱은 $3$으로 나눈 나머지가 $1$이다. $(3j \pm 1)^2 = 3(3j^2 \pm 2j) + 1$이기 때문이다. 그래서 $k$와 $l$ 가운데 하나라도 $3$의 배수가 아니면 $k^2 + l^2$을 $3$으로 나눈 나머지는 $1$이나 $2$이다. 따라서 $k = 3m$, $l = 3n$인 자연수 $m$, $n$이 있고, $m^2 + n^2 = \lambda$이다.

**2.** $225 = 9 \cdot 25$이고 $N_{25} = \{(3, 4), (4, 3)\}$이므로 $\mathsf{V}_{225}$의 차원은 $2$이고 $s_{9,12}$, $s_{12,9}$가 기저이다. $450 = 9 \cdot 50$이고, 라플라시안의 고윳값의 (5)에 의해 $\mathsf{V}_{50}$의 차원이 $3$이므로 $\mathsf{V}_{450}$의 차원도 $3$이다.

**3.** $\lambda = 2$이면 $N_2 = \{(1, 1)\}$, $N_{10} = \{(1, 3), (3, 1)\}$이므로 $\mathsf{V}_2$의 차원은 $1$이고 $\mathsf{V}_{10}$의 차원은 $2$이다.

**4.** $\lambda = \frac{2}{9}$이면 $N_\lambda = \emptyset$이므로 $\mathsf{V}_\lambda$의 차원은 $0$이지만 $\mathsf{V}_{9\lambda} = \mathsf{V}_2$의 차원은 $1$이다.
:::

:::exercise[라플라시안의 제곱의 적분과 그래디언트의 제곱의 적분]
$Q = \{x \in \mathbb{R}^2 : 0 \le x_1 \le \pi,\ 0 \le x_2 \le \pi\}$이고, $u$는 $Q$를 포함하는 열린집합에서 두 번 연속미분가능하다고 하자.

1. $\partial Q$에서 $u = 0$이면
   $$
   \int_Q (\operatorname{lap} u)^2 \ge 2\int_Q \lVert \operatorname{grad} u \rVert^2
   $$
   임을 보이고, 등호가 성립하는 $u$를 $Q$에서 모두 구하라.
2. $\partial Q$에서 $u = 0$이고 $\int_Q u\,s_{1,1} = 0$이면 1의 $2$를 $5$로 바꿀 수 있음을 보여라.
3. $\partial Q$에서 $u = 0$이라는 가정을 빼면 1이 성립하지 않음을 보여라.
:::

:::solution
$c_{m,n} = c_{m,n}(u)$로 쓴다. $\partial Q$에서 $u = 0$이면 [[double-sine-series|정사각형 위의 이중 사인 급수]]의 (5)의 (i)에 의해 $c_{m,n}(-\operatorname{lap} u) = (m^2 + n^2)c_{m,n}$이다. $\operatorname{lap} u$는 $Q$에서 연속이므로 그 (2)의 (i)과 [[poincare-inequality-on-a-square|정사각형 위의 푸앵카레 부등식]]의 (1)에 의해
$$
\begin{aligned}
&\int_Q (\operatorname{lap} u)^2 \\
&\ = \frac{\pi^2}{4}\sum_{(m,n)}(m^2 + n^2)^2c_{m,n}^2, \\
&\int_Q \lVert \operatorname{grad} u \rVert^2 \\
&\ = \frac{\pi^2}{4}\sum_{(m,n)}(m^2 + n^2)c_{m,n}^2
\end{aligned}
$$
이다.

**1.** 모든 $m$, $n$에서 $m^2 + n^2 \ge 2$이므로 $(m^2 + n^2)^2c_{m,n}^2 \ge 2(m^2 + n^2)c_{m,n}^2$이고, 합하면 부등식이다. 두 합은 실수이고 항마다의 차가 $0$ 이상이므로, 등호가 성립하는 것은 정확히 모든 $(m, n)$에서 $(m^2 + n^2 - 2)c_{m,n}^2 = 0$일 때, 곧 $(m, n) \ne (1, 1)$이면 $c_{m,n} = 0$일 때이다. 이중 사인 급수의 (3)에 의해 이것은 $Q$에서 $u = \alpha s_{1,1}$인 실수 $\alpha$가 있다는 것과 같다.

**2.** 가정에 의해 $c_{1,1} = 0$이다. $(m, n) \ne (1, 1)$이면 $m^2 + n^2 \ge 5$이므로 1과 같은 셈으로 $5$를 얻는다.

**3.** $u(x) = x_1$이면 $\operatorname{lap} u = 0$이므로 왼쪽은 $0$이고, $\lVert \operatorname{grad} u \rVert = 1$이므로 오른쪽은 $2\pi^2$이다.
:::

:::exercise[−lap u − 5u = g 가 풀리는 g 와 풀리지 않는 g]
$Q = \{x \in \mathbb{R}^2 : 0 \le x_1 \le \pi,\ 0 \le x_2 \le \pi\}$이고 $\mathcal{C}_0$은 $Q$까지 두 번 연속미분가능하고 $\partial Q$에서 $0$인 함수 전체이다. $g : Q \to \mathbb{R}$는 연속이다. $Q$의 모든 점에서
$$
-\operatorname{lap} u - 5u = g
$$
인 $u \in \mathcal{C}_0$을 찾는다.

1. $g = 3s_{1,1} - 8s_{2,3}$일 때 해를 모두 구하라.
2. 해가 있으면 $\int_Q g\,s_{1,2} = \int_Q g\,s_{2,1} = 0$임을 보여라.
3. $g = 1$이면 2의 두 적분이 모두 $0$이지만 해가 없음을 보여라.
4. $5$를 $3$으로 바꾸면, 어떤 $g$에서도 해가 많아야 하나임을 보여라.
:::

:::solution
$u \in \mathcal{C}_0$이 해이면 [[double-sine-series|정사각형 위의 이중 사인 급수]]의 (5)의 (i)에 의해 모든 $m$, $n$에서
$$
(m^2 + n^2 - 5)\,c_{m,n}(u) = c_{m,n}(g)
$$
이다.

**1.** $-\operatorname{lap} s_{m,n} = (m^2 + n^2)s_{m,n}$이므로 $u_0 = \alpha s_{1,1} + \beta s_{2,3}$을 넣으면 왼쪽은 $-3\alpha s_{1,1} + 8\beta s_{2,3}$이다. $\alpha = \beta = -1$이면 $u_0$은 해이다. 두 해의 차 $w \in \mathcal{C}_0$은 $-\operatorname{lap} w = 5w$를 만족하므로 [[laplacian-eigenvalues-on-a-square|정사각형 위의 라플라시안의 고윳값]]의 $\mathsf{V}_5$의 원소이고, 거꾸로 $u_0$에 $\mathsf{V}_5$의 원소를 더한 것은 해이다. $1^2 + 2^2 = 5$이고 $5$를 두 자연수의 제곱의 합으로 쓰는 짝은 $(1, 2)$, $(2, 1)$뿐이므로, 그 (2)에 의해 해는 정확히
$$
\begin{aligned}
&-s_{1,1} - s_{2,3} \\
&\quad + \gamma s_{1,2} + \delta s_{2,1}
\end{aligned}
$$
이고 $\gamma$, $\delta$는 아무 실수이다.

**2.** 위의 등식에 $(m, n) = (1, 2)$, $(2, 1)$을 넣으면 왼쪽이 $0$이므로 $c_{1,2}(g) = c_{2,1}(g) = 0$이다. 이것이 두 적분이 $0$이라는 말이다.

**3.** $\int_0^\pi \sin(2\xi)\,d\xi = 0$이므로 두 적분은 $0$이다. $u \in \mathcal{C}_0$이면 $0 \le x_1 \le \pi$에서 $u(x_1, 0) = 0$이고 $0 \le x_2 \le \pi$에서 $u(0, x_2) = 0$이므로, 점 $(0, 0)$에서 $u = \partial_1\partial_1u = \partial_2\partial_2u = 0$이다. 그래서 $-\operatorname{lap} u - 5u$의 $(0, 0)$에서의 값은 언제나 $0$이고 $1$이 아니다. 2의 조건은 해가 있기에 필요하지만 충분하지는 않다.

**4.** 두 해의 차는 $\mathsf{V}_3$의 원소이다. $3$은 두 자연수의 제곱의 합이 아니므로 $\mathsf{V}_3 = \{0\}$이다.
:::

:::exercise[경계값이 4x₁³ 인 함수들의 디리클레 에너지]
$D = C(0, 1)$이고 $w(x) = 4x_1^3$이라 하자.

1. $\mathcal{C}_w$에서 조화인 함수 $u$를 구하고, $\mathcal{C}_w$에서 디리클레 에너지의 최솟값을 구하라.
2. 실수 $\tau$에 대하여 $v_\tau = u + \tau(w - u)$라 할 때 $\mathfrak{J}_0(v_\tau)$를 구하라.
3. $g(x) = x_1$일 때 $\mathcal{C}_w$에서 $\mathfrak{J}_g$를 최소로 하는 함수를 구하라.
:::

:::solution
**1.** 단위원의 점 $(\cos t, \sin t)$에서 $4(\cos t)^3 = 3\cos t + \cos(3t)$이므로([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (4)) [[fourier-series-and-dirichlet-problem|푸리에 급수와 원판의 디리클레 문제]]의 (3)에 의해
$$
\begin{aligned}
u(x) &= 3\operatorname{hc}_1(x) + \operatorname{hc}_3(x) \\
&= 3x_1 + x_1^3 - 3x_1x_2^2
\end{aligned}
$$
이다. [[dirichlet-principle|디리클레 원리]]의 (4)에 의해 $u$가 디리클레 에너지를 최소로 한다. [[eigenvalue-and-energy-examples|고윳값과 에너지의 예]]의 (3)의 (i)에서 $\alpha_1 = 3$, $\alpha_3 = 1$이고 나머지는 $0$이므로, $0 < r < 1$이면
$$
\begin{aligned}
&\int_{C(0, r)}\lVert \operatorname{grad} u \rVert^2 \\
&\quad = \pi(9r^2 + 3r^6)
\end{aligned}
$$
이다. $\lVert \operatorname{grad} u \rVert^2$은 $D$에서 유계이므로 $r$를 $1$로 보내면 $\int_D \lVert \operatorname{grad} u \rVert^2 = 12\pi$이고, 최솟값은 $\mathfrak{J}_0(u) = 6\pi$이다.

**2.** 디리클레 원리의 (1)에 의해
$$
\mathfrak{J}_0(v_\tau) = 6\pi + \frac{\tau^2}{2}\int_D \lVert \operatorname{grad}(w - u) \rVert^2
$$
이다. $\tau = 1$이면 $v_1 = w$이다. $\operatorname{grad} w(x) = (12x_1^2, 0)$이므로 극좌표로 셈하면([[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]]의 (5))
$$
\begin{aligned}
\int_D \lVert \operatorname{grad} w \rVert^2 &= 144\int_0^1 r^5\,dr \\
&\quad \cdot \int_0^{2\pi}(\cos\theta)^4\,d\theta \\
&= 144 \cdot \frac{1}{6} \cdot \frac{3\pi}{4} = 18\pi
\end{aligned}
$$
이고, $\mathfrak{J}_0(w) = 9\pi$이다. 따라서 $\frac{1}{2}\int_D \lVert \operatorname{grad}(w - u) \rVert^2 = 3\pi$이고
$$
\mathfrak{J}_0(v_\tau) = (6 + 3\tau^2)\pi
$$
이다. $\tau = 0$에서만 $6\pi$이다.

**3.** 디리클레 원리의 (3)에 의해 $\operatorname{lap} v = x_1$인 $v \in \mathcal{C}_w$를 찾으면 된다. $\operatorname{lap}(x_1\lVert x \rVert^2) = 8x_1$이므로
$$
v(x) = u(x) + \frac{1}{8}\,x_1\bigl(\lVert x \rVert^2 - 1\bigr)
$$
은 $\operatorname{lap} v = x_1$이고 단위원에서 $u$, 곧 $w$와 같다. 이런 함수는 하나뿐이다.
:::

:::exercise[첫째 고유함수를 알고 있는 막대의 온도]
$[0, \pi]$에서 $h(x) = \sin x\,(2 + \cos x)$이고
$$
q(x) = -\frac{2 + 4\cos x}{2 + \cos x}
$$
라 하자. 해는 [[sturm-liouville-heat-equation|스투름–리우빌 전개로 푸는 열방정식]]의 $\partial_2u = \partial_1\partial_1u - qu$의 해이다.

1. $-h'' + qh = 0$임을 보이고 $\lambda_1 = 0$임을 보여라.
2. 초깃값이 $\sin x$인 해는 $t$가 커질 때 어떤 함수로 고르게 다가가는가?
3. $q$를 $q + d$로 바꾼다. $d$가 어떤 실수일 때 모든 해가 $0$으로 고르게 다가가는가?
:::

:::solution
$2 + \cos x \ge 1$이므로 $q$는 연속이다.

**1.** $h(x) = 2\sin x + \frac{1}{2}\sin(2x)$이므로
$$
\begin{aligned}
h''(x) &= -2\sin x - 2\sin(2x) \\
&= -\sin x\,(2 + 4\cos x) \\
&= q(x)h(x)
\end{aligned}
$$
이다. $h(0) = h(\pi) = 0$이고 $h$는 영함수가 아니므로 $h$는 고윳값 $0$에 속하는 고유함수이다. $(0, \pi)$에서 $h > 0$이다. 열방정식의 항목의 (7)에 의해 $n \ge 2$인 $e_n$의 상수배는 $(0, \pi)$에서 두 부호의 값을 모두 갖거나 영함수이고, [[sturm-liouville-eigenfunction-expansion|스투름–리우빌 문제의 고유함수 전개]]의 (1)의 (i)에 의해 한 고윳값의 고유함수는 서로 상수배이므로 $0 = \lambda_1$이다.

**2.** $e_1$은 $h$를 $\bigl(\int_0^\pi h^2\bigr)^{1/2}$으로 나눈 것이다. 사인의 직교 관계에 의해
$$
\begin{aligned}
&\int_0^\pi h^2 = \frac{\pi}{2}\Bigl(4 + \frac{1}{4}\Bigr) = \frac{17\pi}{8}, \\
&\int_0^\pi h(x)\sin x\,dx = \frac{\pi}{2} \cdot 2 = \pi
\end{aligned}
$$
이다. $f(x) = \sin x$이면
$$
c_1(f)\,e_1 = \frac{\int_0^\pi fh}{\int_0^\pi h^2}\,h = \frac{8}{17}\,h
$$
이고, 열방정식의 항목의 (6)에 의해 $\lambda_1 = 0$일 때 해는 $c_1(f)e_1$로 고르게 다가간다. 답은
$$
\frac{8}{17}\sin x\,(2 + \cos x)
$$
이다. 처음 온도는 $x = \frac{\pi}{2}$에 대하여 대칭이지만 이 함수는 그렇지 않다.

**3.** $-e_n'' + (q + d)e_n = (\lambda_n + d)e_n$이므로 $q + d$에 대한 고윳값은 $\lambda_n + d$이고 첫째 고윳값은 $d$이다. (6)에 의해 $d > 0$이면 모든 해가 $0$으로 고르게 다가간다. $d = 0$이면 초깃값이 $h$인 해는 시각에 따라 변하지 않고, $d < 0$이면 $c_1(h) > 0$이므로 초깃값이 $h$인 해는 유계가 아니다. 답은 정확히 $d > 0$이다.
:::
