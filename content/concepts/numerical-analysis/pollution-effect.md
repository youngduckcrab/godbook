---
title: 오염 효과
title_en: The Pollution Effect
aliases: [오염 오차, 헬름홀츠 방정식의 일차 유한요소, 위상차와 오염, pollution effect, pollution error, linear finite elements for the Helmholtz equation]
kind: theorem
field: numerical-analysis
msc: ["65L60", "65N30", "35J05"]
level: grad
summary: "1차원 헬름홀츠 방정식의 일차 유한요소 해를 식으로 정확히 구한다. 한 파장에 드는 칸의 수를 아무리 크게 정해 두어도 파수가 커지면 오차가 가장 좋은 어림의 오차의 몇 배든 될 수 있다는 것, k³h² 이 오차를 지배한다는 것, k²h 를 묶어 두면 이 일이 없다는 것을 증명한다."
requires: [finite-differences-for-the-helmholtz-equation, numerical-wavenumber-in-two-dimensions, numerical-dispersion, cosine-and-sine, trigonometric-addition-formulas, derivatives-of-cosine-and-sine, inverse-cosine, addition-law-of-complex-exponential, derivative-of-complex-valued-function, derivative-and-monotonicity, mean-value-theorem, taylor-theorem, integral-of-complex-valued-function, complex-valued-products-and-integration-by-parts, triangle-inequality-in-complex-inner-product-space, interpolation-error-formula, trigonometric-values-and-pi-estimates, finite-sums-in-a-ring]
proof: full
sources:
  - ref: zhu-burman-wu-cip-helmholtz
    loc: "식 (1)–(3), p.3; 식 (22)와 주의 4.1, p.11; 4.2절 식 (23), (24), p.11; 보조정리 4.1, p.12; 주의 4.2, p.13; 정리 6.2, p.24; 주의 6.2, p.26"
    checked: original
    note: "출처는 u(0) = 0 이고 오른쪽 f 가 있는 문제를 다루며, 벌칙항을 더한 방법을 쓴다. 벌칙 계수가 0 이면 보통의 일차 유한요소이고, 식 (22)의 R, S 는 이 항목의 행렬의 성분과 같다. 출처는 일차 유한요소의 위상차가 k³h² 의 크기이고 오차가 (kh + k³h²) 배로 막힌다는 것, 1차원에서는 이웃하는 점을 늘리지 않고 식을 고쳐 오염을 없앨 수 있다는 것을 적는다. 이 항목은 f = 0, u(0) = 1 로 바꾸어 이산 해를 (1)의 식으로 구하고, 아래쪽 어림과 상수를 이 사이트에서 계산했다."
  - ref: diwan-moiola-spence-coercive-formulations
    loc: "주의 2.4와 주의 2.5, p.4"
    checked: original
    note: "출처는 오염 효과의 정의가 둘이라고 적는다. hk 가 작다는 조건만으로 상대 오차가 k 와 관계없이 막히지 않는다는 것과, 준최적성의 상수가 k 와 관계없이 막히지 않는다는 것이다. (4)의 (iii)이 차례로 이 둘이다. 일차 유한요소에서는 hk² 이 충분히 작으면 준최적이라는 것도 적혀 있고, (4)의 (ii)의 뒷부분이 이 문제에서의 그 꼴이다."
  - ref: gander-zhang-helmholtz-finite-differences
    loc: "1절, pp.1–2; 4절, pp.24–25"
    checked: original
    note: "오염 효과를 소개하면서 1차원 일차 유한요소의 오차가 hk + h²k³ 의 크기로 막히고 뒤의 항이 위상차와 같은 크기라고 적는다. 4절은 3점 차분의 식에서 파수나 이산 라플라시안을 고쳐 1차원의 이산 파수를 본래의 파수와 같게 한다. (5)는 유한요소에서 같은 생각을 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
1차원의 문제이다. $k > 0$이고 $N$은 자연수이며 $h = \frac{1}{N}$, $t = kh$, $x_j = jh$이다. 실수 $y$에서 $e^{iy} = \cos y + i\sin y$이고 $i$는 허수단위이다.

**본래의 문제.** 두 번 연속미분가능한 $u : [0, 1] \to \mathbb{C}$로서 $u'' + k^2u = 0$, $u(0) = 1$, $u'(1) = iku(1)$인 것을 찾는다. 그런 $u$는 $u(x) = e^{ikx}$ 하나이다. 오른쪽으로 나아가는 파동이고, 오른쪽 끝의 조건은 그 파동이 되돌아오지 않고 나간다는 것이다.

**일차 유한요소 해.** $[0, 1]$에서 연속이고 모든 $[x_{j-1}, x_j]$에서 복소수 계수의 일차식인(상수도 일차식이라 하자) 함수 전체를 $P_h$라 한다. $u_h \in P_h$가 **일차 유한요소 해**라는 것은, $u_h(0) = 1$이고 $w(0) = 0$인 모든 $w \in P_h$에서
$$
\begin{aligned}
&\int_0^1 u_h'\overline{w}' - k^2\int_0^1 u_h\overline{w} \\
&\quad - ik\,u_h(1)\overline{w(1)} = 0
\end{aligned}
$$
이라는 뜻이다. 도함수의 적분은 칸마다의 적분의 합이다. $u_h$ 대신 $u$를 넣으면 이 식은 부분적분에 의해 성립한다. $U_j = u_h(x_j)$로 쓴다.

**크기.** 연속이고 칸마다 연속미분가능한 $v : [0, 1] \to \mathbb{C}$에 대하여
$$
\lVert v \rVert_k = \Bigl( \int_0^1|v'|^2 + k^2\int_0^1|v|^2 \Bigr)^{1/2}
$$
로 둔다. $\lVert u \rVert_k = \sqrt{2}\,k$이다. 상대 오차와 가장 좋은 상대 오차를
$$
\begin{aligned}
\mathsf{e} &= \frac{\lVert u - u_h \rVert_k}{\lVert u \rVert_k}, \\
\mathsf{b} &= \inf_w\frac{\lVert u - w \rVert_k}{\lVert u \rVert_k}
\end{aligned}
$$
로 둔다. 하한은 $w(0) = 1$인 $w \in P_h$에 걸친 것이다.

다음이 성립한다.

1. (**정확한 이산 해**) $0 < t < \sqrt{12}$라 하고
   $$
   \begin{aligned}
   \theta &= \arccos\frac{1 - t^2/3}{1 + t^2/6}, \\
   \gamma &= \sqrt{1 - \frac{t^2}{12}}, \quad \varrho = \frac{\gamma - 1}{\gamma + 1}
   \end{aligned}
   $$
   이라 하자. $0 < \theta < \pi$이고 $|\varrho| < 1$이며, 일차 유한요소 해는 정확히 하나 있고 $0 \le j \le N$에서
   $$
   U_j = \frac{e^{ij\theta} + \varrho e^{2iN\theta}e^{-ij\theta}}{1 + \varrho e^{2iN\theta}}
   $$
   이다.
2. (위상의 어긋남) $0 < t \le 1$이면
   $$
   \frac{t^3}{30} \le t - \theta \le \frac{t^3}{24}, \quad |\varrho| \le \frac{t^2}{45}
   $$
   이다. 곧 이산 파수 $k_h = \frac{\theta}{h}$는 $k$보다 작고 $\frac{1}{30}k^3h^2 \le k - k_h \le \frac{1}{24}k^3h^2$이다.
3. (나눈 점에서의 오차) $0 < t \le 1$이면 모든 $j$에서
   $$
   |U_j - e^{ikx_j}| \le \frac{kt^2}{24} + \frac{t^2}{22}
   $$
   이고, 여기에 더해 $kt^2 \le 24\pi$이면
   $$
   |U_N - e^{ik}| \ge \frac{kt^2}{15\pi} - \frac{t^2}{22}
   $$
   이다. $kt^2 = k^3h^2$이다.
4. (**오염 효과**) $0 < t \le 1$이라 하자.
   - (i) (가장 좋은 어림) $\frac{t}{5} \le \mathsf{b} \le \frac{t}{4}$이다.
   - (ii) (유한요소 해) $\mathsf{e} \le \frac{t}{4} + \frac{t^2}{11} + \frac{kt^2}{24}$이고, $kt^2 \le 24\pi$이면 $\mathsf{e} \ge \frac{kt^2}{125} - \frac{t^2}{16}$이다. 따라서
     $$
     \frac{\mathsf{e}}{\mathsf{b}} \le 2 + \frac{k^2h}{4}
     $$
     이다.
   - (iii) ($t$만 작게 해서는 안 된다) 실수 $t_0 \in (0, 1]$과 $K$가 무엇이든, $kh \le t_0$이면서 $\mathsf{e} \ge \frac{1}{2}$인 $k$와 $N$이 있고, $kh \le t_0$이면서 $\mathsf{e} > K\mathsf{b}$인 $k$와 $N$도 있다.
5. (1차원에서는 고칠 수 있다) $0 < t < \pi$이고
   $$
   \begin{aligned}
   \tau^2 &= \frac{6(1 - \cos t)}{2 + \cos t}, \\
   \beta &= \frac{3\sin t}{2 + \cos t}
   \end{aligned}
   $$
   라 하자. 일차 유한요소 해의 식에서 $k^2$을 $\frac{\tau^2}{h^2}$으로, $ik$를 $\frac{i\beta}{h}$로 바꾼 식을 만족하고 $0$에서 값이 $1$인 $P_h$의 함수는 정확히 하나 있고, 모든 $j$에서 그 $x_j$에서의 값은 $e^{ikx_j}$이다.
:::

:::english
The problem is one-dimensional. Let $k > 0$, $N$ a natural number, $h = \frac{1}{N}$, $t = kh$, $x_j = jh$. For real $y$ we have $e^{iy} = \cos y + i\sin y$, and $i$ is the imaginary unit.

**The original problem.** We look for a twice continuously differentiable $u : [0, 1] \to \mathbb{C}$ with $u'' + k^2u = 0$, $u(0) = 1$ and $u'(1) = iku(1)$. The only such $u$ is $u(x) = e^{ikx}$. It is a wave moving to the right, and the condition at the right end says that the wave leaves without returning.

**The linear finite element solution.** Let $P_h$ be the set of all functions that are continuous on $[0, 1]$ and, on every $[x_{j-1}, x_j]$, affine with complex coefficients (constants are allowed). We call $u_h \in P_h$ the **linear finite element solution** if $u_h(0) = 1$ and for all $w \in P_h$ with $w(0) = 0$
$$
\begin{aligned}
&\int_0^1 u_h'\overline{w}' - k^2\int_0^1 u_h\overline{w} \\
&\quad - ik\,u_h(1)\overline{w(1)} = 0 .
\end{aligned}
$$
Integrals of derivatives are sums of the integrals over the cells. With $u$ in place of $u_h$ the equation holds by integration by parts. We write $U_j = u_h(x_j)$.

**Size.** For a continuous $v : [0, 1] \to \mathbb{C}$ that is continuously differentiable on each cell put
$$
\lVert v \rVert_k = \Bigl( \int_0^1|v'|^2 + k^2\int_0^1|v|^2 \Bigr)^{1/2} .
$$
We have $\lVert u \rVert_k = \sqrt{2}\,k$. The relative error and the best relative error are
$$
\begin{aligned}
\mathsf{e} &= \frac{\lVert u - u_h \rVert_k}{\lVert u \rVert_k}, \\
\mathsf{b} &= \inf_w\frac{\lVert u - w \rVert_k}{\lVert u \rVert_k} ,
\end{aligned}
$$
where the infimum is over $w \in P_h$ with $w(0) = 1$.

The following hold.

1. (**Exact discrete solution**) Let $0 < t < \sqrt{12}$ and
   $$
   \begin{aligned}
   \theta &= \arccos\frac{1 - t^2/3}{1 + t^2/6}, \\
   \gamma &= \sqrt{1 - \frac{t^2}{12}}, \quad \varrho = \frac{\gamma - 1}{\gamma + 1} .
   \end{aligned}
   $$
   Then $0 < \theta < \pi$ and $|\varrho| < 1$, there is exactly one linear finite element solution, and for $0 \le j \le N$
   $$
   U_j = \frac{e^{ij\theta} + \varrho e^{2iN\theta}e^{-ij\theta}}{1 + \varrho e^{2iN\theta}} .
   $$
2. (Phase lag) If $0 < t \le 1$, then
   $$
   \frac{t^3}{30} \le t - \theta \le \frac{t^3}{24}, \quad |\varrho| \le \frac{t^2}{45} .
   $$
   That is, the discrete wavenumber $k_h = \frac{\theta}{h}$ is smaller than $k$, and $\frac{1}{30}k^3h^2 \le k - k_h \le \frac{1}{24}k^3h^2$.
3. (Error at the nodes) If $0 < t \le 1$, then for all $j$
   $$
   |U_j - e^{ikx_j}| \le \frac{kt^2}{24} + \frac{t^2}{22} ,
   $$
   and if in addition $kt^2 \le 24\pi$, then
   $$
   |U_N - e^{ik}| \ge \frac{kt^2}{15\pi} - \frac{t^2}{22} .
   $$
   Here $kt^2 = k^3h^2$.
4. (**Pollution effect**) Let $0 < t \le 1$.
   - (i) (Best approximation) $\frac{t}{5} \le \mathsf{b} \le \frac{t}{4}$.
   - (ii) (Finite element solution) $\mathsf{e} \le \frac{t}{4} + \frac{t^2}{11} + \frac{kt^2}{24}$, and if $kt^2 \le 24\pi$, then $\mathsf{e} \ge \frac{kt^2}{125} - \frac{t^2}{16}$. Consequently
     $$
     \frac{\mathsf{e}}{\mathsf{b}} \le 2 + \frac{k^2h}{4} .
     $$
   - (iii) (Making only $t$ small is not enough) For all real numbers $t_0 \in (0, 1]$ and $K$ there are $k$ and $N$ with $kh \le t_0$ and $\mathsf{e} \ge \frac{1}{2}$, and there are also $k$ and $N$ with $kh \le t_0$ and $\mathsf{e} > K\mathsf{b}$.
5. (It can be repaired in one dimension) Let $0 < t < \pi$ and
   $$
   \begin{aligned}
   \tau^2 &= \frac{6(1 - \cos t)}{2 + \cos t}, \\
   \beta &= \frac{3\sin t}{2 + \cos t}
   \end{aligned}
   $$
   In the equation of the linear finite element solution replace $k^2$ by $\frac{\tau^2}{h^2}$ and $ik$ by $\frac{i\beta}{h}$. Exactly one function in $P_h$ with value $1$ at $0$ satisfies the new equation, and its value at $x_j$ is $e^{ikx_j}$ for every $j$.
:::

## 직관

칸이 파장에 견주어 충분히 작으면 사인파를 꺾은선으로 잘 그릴 수 있습니다. 한 파장에 칸이 $12$개쯤이면 꺾은선의 상대 오차는 $10$퍼센트 정도이고, 파수가 얼마이든 그렇습니다. 그런데 일차 유한요소가 내놓는 꺾은선은 그만큼 좋지 않습니다. 파수가 커지면 잘 그릴 수 있는 공간 안에서 엉뚱한 꺾은선을 고릅니다. 이것이 **오염 효과**(pollution effect)입니다.

행진하는 줄에 비길 수 있습니다. 모두가 보폭을 바로 앞 사람과만 맞추면 이웃한 두 사람의 차는 눈에 띄지 않을 만큼 작습니다. 차가 늘 같은 쪽으로 나면 줄의 끝에서는 크게 벗어납니다. 여기서도 칸마다의 위상의 잘못 $t - \theta$는 $t^3$의 크기로 작지만 늘 같은 쪽이고, $N = \frac{k}{t}$개의 칸을 지나며 쌓여 $kt^2$의 크기가 됩니다. 멀리 떨어진 곳의 잘못이 가까운 곳의 답을 더럽힌다는 뜻으로 오염이라고 부릅니다.

(4)의 (ii)는 오차를 둘로 나누어 보여 줍니다. $\frac{t}{4}$는 꺾은선으로 그리는 데서 오는 것이고 한 파장의 칸의 수만으로 정해집니다. $\frac{kt^2}{24}$은 위상이 밀리는 데서 오는 것입니다. 둘이 같아지는 곳은 $kt$가 $6$쯤일 때, 곧 $k^2h$가 $6$쯤일 때입니다. 그보다 $h$가 크면 위상의 몫이 더 큽니다.

[[finite-differences-for-the-helmholtz-equation|헬름홀츠 방정식의 차분법]]의 1차원 식과는 밀리는 쪽이 반대입니다. 차분법에서는 격자의 파동이 본래보다 촘촘하고, 일차 유한요소에서는 성깁니다. 두 방법의 식은 $k^2u$의 자리만 다릅니다. 차분법은 가운데 값만 쓰고 유한요소는 이웃과 섞습니다. 어긋남의 크기는 둘 다 $\frac{1}{24}k^3h^2$쯤입니다.

:::figure{name="pollution-effect" alt="위 그림은 구간의 끝에 있는 두 파장이다. 꺾은선인 유한요소 해는 본래의 코사인 곡선과 높이는 거의 같지만 오른쪽으로 밀려 있다. 아래 그림에서 유한요소 해의 상대 오차는 파장의 개수와 함께 커지고, 가장 좋은 상대 오차가 들어 있는 띠는 낮은 곳에 가로로 놓여 있다."}
$[0, 1]$에 드는 파장의 개수를 자연수로 잡아 (1)의 식으로 그렸습니다. 한 파장의 칸 수를 그대로 두고 파장의 개수를 늘리면, 꺾은선의 높이는 거의 맞는데 끝에서 점점 더 밀리고 $\mathsf{e}$가 커집니다. 가장 좋은 상대 오차 $\mathsf{b}$는 파수와 관계없이 (4)의 (i)의 띠 $\bigl[\frac t5, \frac t4\bigr]$ 안에 있습니다. $\mathsf{e}$는 칸마다 적분하여 수치로 계산했습니다. 위 그림의 $\lambda = \frac{2\pi}{k}$는 파장입니다.
:::

## 증명

:::idea
모자 함수로 시험하면 이웃한 세 값의 점화식과 끝의 식 하나가 나온다. 점화식의 해는 $e^{\pm ij\theta}$이고 끝의 식이 둘의 비율을 정한다. 나머지는 $t - \theta$의 어림이다. 오차의 아래쪽 어림은 칸마다 도함수의 평균을 견주어 얻는다.
:::

:::hint
$\cos\theta = \frac{1 - t^2/3}{1 + t^2/6}$이면 $\sin\theta = \frac{t\gamma}{1 + t^2/6}$이다. 끝의 식에 $e^{ij\theta}$를 넣고 이것을 써라.
:::

:::hint
$\theta$를 $t$로 미분하면 $\theta'(t) = \bigl( 1 + \frac{t^2}{4} - \frac{t^6}{432} \bigr)^{-1/2}$이다.
:::

:::hint
한 칸에서 상수로 어림할 때의 제곱 오차는 평균을 빼는 것이 가장 작다. $u'$의 칸에서의 평균은 $u$의 꺾은선 보간의 기울기이다.
:::

:::proof
**본래의 문제의 해.** $e^{ikx}$가 조건을 만족하는 것은 곧바로 확인된다. $u$가 해이면 $v = u' - iku$는 $v' = -k^2u - iku' = -ikv$이고 $v(1) = 0$이다. $v(x)e^{ikx}$의 도함수는 $0$이므로 이 함수는 상수이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)을 실수부와 허수부에 쓴다) $1$에서 $0$이므로 $v = 0$이다. 그러면 $u(x)e^{-ikx}$의 도함수가 $0$이므로 $u(x) = u(0)e^{ikx} = e^{ikx}$이다. $|u| = 1$, $|u'| = k$이므로 $\lVert u \rVert_k^2 = 2k^2$이다. [[complex-valued-products-and-integration-by-parts|부분적분]]에 의해 $w(0) = 0$인 $w \in P_h$에서
$$
\begin{aligned}
&\int_0^1 u'\overline{w}' \\
&\quad = u'(1)\overline{w(1)} - \int_0^1 u''\overline{w} \\
&\quad = ik\,u(1)\overline{w(1)} + k^2\int_0^1 u\overline{w}
\end{aligned}
$$
이므로 $u$는 유한요소의 식을 만족한다.

**연립방정식.** $1 \le j \le N$에서 $\varphi_j \in P_h$를 $x_j$에서 값이 $1$이고 다른 $x_l$에서 $0$인 함수라 하자. $w(0) = 0$인 $w \in P_h$는 $\sum_{j=1}^{N}w(x_j)\varphi_j$이고 식은 $w$에 대하여 켤레선형이므로 $w = \varphi_1, \dots, \varphi_N$에서만 확인하면 된다. 한 칸에서 일차식의 적분을 계산하여 $h$를 곱하면 $1 \le j \le N - 1$에서
$$
\begin{aligned}
&-U_{j-1} + 2U_j - U_{j+1} \\
&\quad - \frac{t^2}{6}(U_{j-1} + 4U_j + U_{j+1}) = 0
\end{aligned}
$$
이고, $j = N$에서
$$
\begin{aligned}
&U_N - U_{N-1} - \frac{t^2}{6}(U_{N-1} + 2U_N) \\
&\quad - itU_N = 0
\end{aligned}
$$
이다. $r = 1 + \frac{t^2}{6}$, $d = 1 - \frac{t^2}{3}$으로 두면
$$
\begin{aligned}
&-rU_{j-1} + 2dU_j - rU_{j+1} = 0, \\
&-rU_{N-1} + (d - it)U_N = 0
\end{aligned}
$$
이다. 첫째를 안쪽 식, 둘째를 끝 식이라 하자.

**(1).** $0 < t^2 < 12$이므로 $-1 < \frac{d}{r} < 1$이고 $0 < \theta < \pi$이다. $0 < \gamma < 1$이므로 $|\varrho| < 1$이다. 또
$$
\begin{aligned}
r^2 - d^2 &= (r - d)(r + d) \\
&= \frac{t^2}{2}\Bigl( 2 - \frac{t^2}{6} \Bigr) = t^2\gamma^2
\end{aligned}
$$
이므로 $r\sin\theta = t\gamma$이다([[inverse-cosine|아크코사인]]의 (4)의 (i)).

안쪽 식은 $U_{j+1} = 2(\cos\theta)U_j - U_{j-1}$이다. $e^{ij\theta}$와 $e^{-ij\theta}$가 이것을 만족하고 $e^{i\theta} \ne e^{-i\theta}$이므로 두 식 $c_1 + c_2 = U_0$, $c_1e^{i\theta} + c_2e^{-i\theta} = U_1$의 해 $(c_1, c_2)$는 하나이다. 안쪽 식의 해는 $U_0$, $U_1$로 정해지므로 모두 $U_j = c_1e^{ij\theta} + c_2e^{-ij\theta}$($0 \le j \le N$)의 꼴로 하나로 쓰인다. $N = 1$이면 안쪽 식이 없고 $U_0$, $U_1$을 이 꼴로 쓴 것이다. 끝 식의 왼쪽에 $e^{\pm ij\theta}$를 넣으면 $r\cos\theta = d$이므로
$$
\begin{aligned}
&e^{\pm iN\theta}\bigl( -re^{\mp i\theta} + d - it \bigr) \\
&\quad = e^{\pm iN\theta}(\pm ir\sin\theta - it) \\
&\quad = it(\pm\gamma - 1)e^{\pm iN\theta}
\end{aligned}
$$
이다. 따라서 끝 식은 $c_1(\gamma - 1)e^{iN\theta} = c_2(\gamma + 1)e^{-iN\theta}$, 곧 $c_2 = \varrho e^{2iN\theta}c_1$이고, $U_0 = 1$은 $c_1 + c_2 = 1$이다. $|\varrho| < 1$이므로 $1 + \varrho e^{2iN\theta} \ne 0$이고 $c_1$과 $c_2$가 정확히 하나씩 정해진다. 그것이 적은 식이다.

**(2).** $0 < t \le 1$이라 하자. $\theta$를 $t$의 함수로 보고 $\cos\theta = \frac{d}{r}$를 미분하면([[inverse-cosine|아크코사인]]의 (6)에 의해 미분가능하다)
$$
\begin{aligned}
-\theta'\sin\theta &= \frac{-\frac{2t}{3}r - \frac{t}{3}d}{r^2} = -\frac{t}{r^2}, \\
\theta'(t) &= \frac{t}{r^2\sin\theta} = \frac{1}{r\gamma}
\end{aligned}
$$
이다($\frac{2r}{3} + \frac{d}{3} = 1$이다). 그리고 $v = t^2$으로 쓰면
$$
\begin{aligned}
r^2\gamma^2 &= \Bigl( 1 + \frac{v}{6} \Bigr)^2\Bigl( 1 - \frac{v}{12} \Bigr) \\
&= 1 + \frac{v}{4} - \frac{v^3}{432}
\end{aligned}
$$
이다. 이것은 $1 + \frac{v}{4}$ 이하이고 $\bigl( 1 - \frac{v}{8} \bigr)^2\bigl( 1 + \frac{v}{4} \bigr) = 1 - \frac{3v^2}{64} + \frac{v^3}{256} \le 1$이므로 $\theta' \ge 1 - \frac{v}{8}$이다. 또
$$
\begin{aligned}
&\Bigl( 1 - \frac{v}{10} \Bigr)^2\Bigl( 1 + \frac{v}{4} - \frac{v^3}{432} \Bigr) \\
&\ \ge 1 + \frac{v}{20} - \frac{v^2}{25} + \frac{v^3}{400} - \frac{v^3}{432} \\
&\ \ge 1
\end{aligned}
$$
이므로 $\theta' \le 1 - \frac{v}{10}$이다. $t = 0$에서 $\theta = 0$이고 $\theta$가 연속이므로, [[mean-value-theorem|평균값 정리]]를 $t - \theta - \frac{t^3}{24}$과 $t - \theta - \frac{t^3}{30}$에 쓰면 $\frac{t^3}{30} \le t - \theta \le \frac{t^3}{24}$이다.

$|\varrho| = \frac{1 - \gamma^2}{(1 + \gamma)^2} = \frac{t^2}{12(1 + \gamma)^2}$이고 $\gamma^2 \ge \frac{11}{12} > 0.95^2$이므로 분모는 $12 \cdot 1.95^2 = 45.63$보다 크다.

**(3).** 모든 실수 $y$, $y'$에서 $|e^{iy} - e^{iy'}| = 2\bigl| \sin\frac{y - y'}{2} \bigr| \le |y - y'|$이다. 둘로 나누어
$$
\begin{aligned}
p_j &= e^{ij\theta} - e^{ijt}, \\
q_j &= U_j - e^{ij\theta} \\
&= \frac{\varrho e^{2iN\theta}(e^{-ij\theta} - e^{ij\theta})}{1 + \varrho e^{2iN\theta}}
\end{aligned}
$$
로 쓰면 $U_j - e^{ikx_j} = p_j + q_j$이다. $Nt = k$이므로 (2)에 의해
$$
\begin{aligned}
|p_j| &\le j(t - \theta) \le \frac{jt^3}{24} \le \frac{kt^2}{24}, \\
|q_j| &\le \frac{2|\varrho|}{1 - |\varrho|} \le \frac{2t^2/45}{44/45} = \frac{t^2}{22}
\end{aligned}
$$
이다. 이것이 위쪽 어림이다. $kt^2 \le 24\pi$라 하자. $0 \le j \le N$에서 $y = \frac{j(t - \theta)}{2}$는 $0 \le y \le \frac{kt^2}{48} \le \frac{\pi}{2}$이므로 $\sin y \ge \frac{2y}{\pi}$이다([[numerical-dispersion|도약법의 수치 분산]]의 (5)). 따라서
$$
\begin{aligned}
|p_j| &= 2\sin y \ge \frac{2}{\pi}\,j(t - \theta) \\
&\ge \frac{jt^3}{15\pi} = \frac{kt^2}{15\pi}\,x_j
\end{aligned}
$$
이다. 이것을 (가)라 하자. $j = N$이면 $|U_N - e^{ik}| \ge |p_N| - |q_N|$에서 아래쪽 어림이 나온다.

**칸의 평균.** 한 칸 $[x_{j-1}, x_j]$에서 적분가능한 $g$의 평균을 $\overline{g}_j$라 하면 모든 복소수 $c$에서 $\int|g - c|^2 = \int|g - \overline{g}_j|^2 + h|\overline{g}_j - c|^2$이고 $\int|g - \overline{g}_j|^2 = \int|g|^2 - h|\overline{g}_j|^2$이다. $u'$의 평균은 $\frac{1}{h}(e^{ijt} - e^{i(j-1)t})$이고 절댓값은 $\frac{2}{h}\sin\frac{t}{2} = k\varsigma$이다. 여기서 $\varsigma = \frac{\sin(t/2)}{t/2}$이다.

$y = \frac{t}{2}$로 두면 $2(\sin y)^2 = 1 - \cos(2y)$이고 [[taylor-theorem|테일러 정리]]의 (4)를 $n = 3$, $5$로 쓰면
$$
\begin{aligned}
y^2 - \frac{y^4}{3} &\le (\sin y)^2 \\
&\le y^2 - \frac{y^4}{3} + \frac{2y^6}{45}
\end{aligned}
$$
이다. $y \le \frac{1}{2}$이므로 $1 - \varsigma^2$은 $\frac{y^2}{3} = \frac{t^2}{12}$ 이하이고 $y^2\bigl( \frac{1}{3} - \frac{1}{90} \bigr) = \frac{29}{360}t^2$ 이상이다.

**(4)의 (i).** $w \in P_h$이면 $w'$은 칸마다 상수이므로
$$
\begin{aligned}
\lVert u - w \rVert_k^2 &\ge \int_0^1|u' - w'|^2 \\
&\ge k^2(1 - \varsigma^2) \ge \frac{29}{360}k^2t^2
\end{aligned}
$$
이고, $2k^2$으로 나누면 $\mathsf{b}^2 \ge \frac{29}{720}t^2 > \frac{t^2}{25}$이다.

나눈 점에서 $u$와 값이 같은 $P_h$의 함수를 $w$라 하자. $w(0) = 1$이다. $w'$은 칸마다 $u'$의 평균이므로 $\int_0^1|u' - w'|^2 = k^2(1 - \varsigma^2) \le \frac{k^2t^2}{12}$이다. 또 모든 $x$에서 $|\omega| = 1$이고 $\operatorname{Re}\bigl( \omega(u - w)(x) \bigr) = |u(x) - w(x)|$인 $\omega$를 잡으면, $\operatorname{Re}(\omega w)$는 $\operatorname{Re}(\omega u)$의 꺾은선 보간이고 $|\operatorname{Re}(\omega u)''| \le k^2$이므로 [[interpolation-error-formula|보간 오차의 식과 꺾은선 보간]]의 (5)를 $n = 1$로 써서 $|u(x) - w(x)| \le \frac{k^2h^2}{8} = \frac{t^2}{8}$이다. 따라서
$$
\begin{aligned}
\mathsf{b}^2 &\le \frac{1}{2k^2}\Bigl( \frac{k^2t^2}{12} + \frac{k^2t^4}{64} \Bigr) \\
&\le \Bigl( \frac{1}{24} + \frac{1}{128} \Bigr)t^2 < \frac{t^2}{16}
\end{aligned}
$$
이다.

**(4)의 (ii), 위쪽.** 방금의 $w$에 대하여 $v = u_h - w \in P_h$이고 $x_j$에서의 값은 $p_j + q_j$이다. 칸마다 일차식이므로 모든 $x$에서 $|v(x)| \le \frac{kt^2}{24} + \frac{t^2}{22}$이다. 이웃한 값의 차는
$$
\begin{aligned}
&p_j - p_{j-1} \\
&\quad = (1 - e^{-i\theta})\,p_j \\
&\qquad - e^{ijt}(e^{-i\theta} - e^{-it})
\end{aligned}
$$
이다. $|1 - e^{-i\theta}| \le \theta \le t$이므로 $|p_j - p_{j-1}| \le \frac{kt^3}{24} + \frac{t^3}{24}$이다. $|e^{-ij\theta} - e^{ij\theta}| = 2|\sin(j\theta)|$이고 $|\sin(j\theta) - \sin((j - 1)\theta)| \le \theta \le t$이므로 $|q_j - q_{j-1}| \le \frac{t^3}{22}$이다. $v'$은 칸마다 이 차를 $h$로 나눈 것이므로 $|v'| \le k\bigl( \frac{kt^2}{24} + \frac{t^2}{24} + \frac{t^2}{22} \bigr)$이다. $k|v|$도 같은 수 이하이므로
$$
\begin{aligned}
\frac{\lVert v \rVert_k}{\sqrt{2}\,k} &\le \frac{kt^2}{24} + \Bigl( \frac{1}{24} + \frac{1}{22} \Bigr)t^2 \\
&\le \frac{kt^2}{24} + \frac{t^2}{11}
\end{aligned}
$$
이다. $\lVert \cdot \rVert_k$는 연속이고 칸마다 연속미분가능한 함수의 공간의 내적이 정하는 노름이므로 [[triangle-inequality-in-complex-inner-product-space|삼각부등식]]에 의해 $\lVert u - u_h \rVert_k \le \lVert u - w \rVert_k + \lVert v \rVert_k$이고, 위쪽 어림을 얻는다.

(i)에서 $\mathsf{b} \ge \frac{t}{5}$이고 $t \le 1$, $kt = k^2h$이므로
$$
\begin{aligned}
\frac{\mathsf{e}}{\mathsf{b}} &\le \frac{5}{4} + \frac{5t}{11} + \frac{5kt}{24} \\
&\le 2 + \frac{k^2h}{4}
\end{aligned}
$$
이다.

**(4)의 (ii), 아래쪽.** $kt^2 \le 24\pi$라 하자. 칸의 평균의 성질에 의해 한 칸에서 $\int|u' - u_h'|^2$은 $h$에 $m_j^2$을 곱한 것 이상이다. $m_j$는 $u' - u_h'$의 그 칸에서의 평균의 절댓값 $\frac{1}{h}|(p_j + q_j) - (p_{j-1} + q_{j-1})|$이다.
$$
\begin{aligned}
&p_j - p_{j-1} \\
&\quad = (1 - e^{-it})\,p_j \\
&\qquad - e^{ij\theta}(e^{-i\theta} - e^{-it})
\end{aligned}
$$
로도 쓸 수 있고 $|1 - e^{-it}| = t\varsigma$이므로, (가)와 앞의 어림에 의해
$$
\begin{aligned}
m_j &\ge k\Bigl( \varsigma|p_j| - \frac{t^2}{24} - \frac{t^2}{22} \Bigr) \\
&\ge k(ax_j - b), \\
a &= \frac{\varsigma kt^2}{15\pi}, \quad b = \Bigl( \frac{1}{24} + \frac{1}{22} \Bigr)t^2
\end{aligned}
$$
이다. 곧 $kax_j \le m_j + kb$이다. 제곱하여 $h$를 곱해 더하고 삼각부등식을 쓰면
$$
\begin{aligned}
&ka\Bigl( h\sum_{j=1}^{N}x_j^2 \Bigr)^{1/2} \\
&\quad \le \Bigl( h\sum_{j=1}^{N}m_j^2 \Bigr)^{1/2} + kb
\end{aligned}
$$
이다. $h\sum_{j=1}^{N}x_j^2 \ge \int_0^1x^2\,dx = \frac{1}{3}$이므로
$$
\mathsf{e} \ge \frac{1}{\sqrt{2}}\Bigl( \frac{a}{\sqrt{3}} - b \Bigr)
$$
이다. $\varsigma \ge 1 - \frac{1}{24} > 0.958$이고([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]와 테일러 정리에 의해 $\sin y \ge y - \frac{y^3}{6}$이다) $\pi < 3.2$이므로 $\frac{a}{\sqrt{6}} \ge \frac{0.958}{48 \cdot 2.4495}kt^2 > \frac{kt^2}{125}$이다. $\frac{b}{\sqrt{2}} < \frac{0.0872}{1.414}t^2 < \frac{t^2}{16}$이다. 이것이 아래쪽 어림이다.

**(4)의 (iii).** 자연수 $m \ge \frac{1}{t_0}$을 잡는다. $N = 72m^3$, $k = 72m^2$이면 $t = \frac{1}{m} \le t_0$이고 $kt^2 = 72 \le 24\pi$이므로($3 < \pi$, [[trigonometric-values-and-pi-estimates|π의 어림]]의 (3)) (ii)에 의해
$$
\begin{aligned}
\mathsf{e} &\ge \frac{72}{125} - \frac{1}{16m^2} \\
&\ge 0.576 - 0.0625 > \frac{1}{2}
\end{aligned}
$$
이다. 이때 (i)에 의해 $\mathsf{b} \le \frac{1}{4m}$이므로 $\frac{\mathsf{e}}{\mathsf{b}} > 2m$이다. $2m \ge K$이기도 하게 $m$을 잡으면 둘째 주장이다.

**(5).** 바꾼 식의 연립방정식은 $t^2$을 $\tau^2$으로, $it$를 $i\beta$로 바꾼 것이다. $c = \cos t$로 쓰면 $2 + c > 0$이고
$$
\begin{aligned}
r &= 1 + \frac{\tau^2}{6} = \frac{3}{2 + c}, \\
d &= 1 - \frac{\tau^2}{3} = \frac{3c}{2 + c}
\end{aligned}
$$
이다. 따라서 $\frac{d}{r} = \cos t$이고 $0 < t < \pi$이므로 안쪽 식의 해는 $c_1e^{ijt} + c_2e^{-ijt}$이다. $r\sin t = \beta$이므로 끝 식에 $e^{ijt}$를 넣으면 $e^{iNt}(ir\sin t - i\beta) = 0$이고, $e^{-ijt}$를 넣으면 $e^{-iNt}(-ir\sin t - i\beta) = -2i\beta e^{-iNt} \ne 0$이다. 끝 식은 $c_2 = 0$이 되고, $0$에서의 값이 $1$이므로 $c_1 = 1$이다.
:::

## 예시와 반례

:::example[한 파장에 같은 수의 칸을 두고 파수를 키우기]
$t = \frac{1}{2}$, 곧 한 파장에 칸이 약 $12.6$개인 계산입니다. 연립방정식을 풀어 얻은 값이고, 나눈 점의 값은 (1)의 식과 소수점 아래 열째 자리까지 같습니다.

| $k$ | $N$ | $\mathsf{b}$ | $\mathsf{e}$ | $\mathsf{e}/\mathsf{b}$ |
|---|---|---|---|---|
| $10$ | $20$ | $0.102$ | $0.116$ | $1.1$ |
| $20$ | $40$ | $0.102$ | $0.152$ | $1.5$ |
| $40$ | $80$ | $0.102$ | $0.254$ | $2.5$ |
| $80$ | $160$ | $0.102$ | $0.462$ | $4.5$ |
| $160$ | $320$ | $0.102$ | $0.867$ | $8.5$ |

가장 좋은 꺾은선의 오차는 늘 $10$퍼센트입니다. 유한요소 해의 오차는 $k$가 $40$을 넘으면서부터 파수가 두 배가 될 때마다 거의 두 배가 되어 $k = 160$에서는 $87$퍼센트입니다. 봉우리의 높이는 거의 맞고 자리가 틀린 파동입니다.
:::

:::example[상대 오차를 10퍼센트 아래로 내리는 데 드는 칸]
$\mathsf{e} \le 0.1$이 되는 가장 작은 $N$을 찾으면 다음과 같습니다.

| $k$ | $N$ | 한 파장의 칸 | $k^3h^2$ |
|---|---|---|---|
| $10$ | $23$ | $14.5$ | $1.89$ |
| $20$ | $54$ | $17.0$ | $2.74$ |
| $40$ | $139$ | $21.8$ | $3.31$ |
| $80$ | $369$ | $29.0$ | $3.76$ |
| $160$ | $1020$ | $40.1$ | $3.94$ |

$k$가 열여섯 배가 되는 동안 $N$은 $44$배가 되었습니다. $k$가 클 때 일정한 값에 가까워지는 것은 한 파장의 칸이 아니라 $k^3h^2$입니다. 그래서 칸의 수는 $k^{3/2}$에 비례하게 늘립니다.
:::

:::example[가장 좋은 어림에 가깝게 하려면]
$k^2h = 2$로 묶어 두면 $k = 10$, $20$, $30$에서 $N = 50$, $200$, $450$이고 $\mathsf{e}/\mathsf{b}$는 $1.02$, $1.03$, $1.03$입니다. (4)의 (ii)가 보장하는 상수 $2.5$보다 훨씬 좋습니다. 대신 칸의 수가 $k^2$에 비례합니다. 그만큼 늘리면 가장 좋은 어림의 오차도 $\frac{1}{k}$의 크기로 줄어듭니다. 정해진 상대 오차만 바란다면 필요 이상의 계산입니다.
:::

:::counterexample[꺾은선이 잘 맞는다고 유한요소 해가 잘 맞지는 않는다]
$k = 160$, $N = 320$에서 나눈 점의 값을 $e^{ikx_j}$로 준 꺾은선의 상대 오차는 $0.103$입니다. 같은 나누기의 유한요소 해는 $x = 1$에서 $|U_N - e^{ik}| = 1.44$이고 위상이 약 $1.6$라디안 늦습니다. 해를 아는 예에서 보간의 오차만 확인하고 칸의 크기를 정하면 이런 답을 얻습니다.
:::

## 확인 질문

:::check[칸이 하나이고 $k = 1$일 때 $U_1$을 연립방정식에서 바로 구하면 얼마인가?]
$N = 1$, $t = 1$이면 안쪽 식이 없고 끝 식은 $-\frac{7}{6}U_0 + \bigl( \frac{2}{3} - i \bigr)U_1 = 0$입니다. $U_0 = 1$이므로 $U_1 = \frac{7}{4 - 6i} = \frac{7(2 + 3i)}{26} = 0.538 + 0.808i$입니다. 본래의 값은 $e^{i} = 0.540 + 0.841i$입니다. 오차 $0.034$는 (3)의 상계 $\frac{1}{24} + \frac{1}{22} = 0.087$보다 작습니다.
:::

:::check[$k = 100$에서 나눈 점의 오차를 $0.05$ 이하로 보장하려면 $t$를 얼마로 잡으면 되는가?]
(3)에 의해 $t^2\bigl( \frac{100}{24} + \frac{1}{22} \bigr) \le 0.05$이면 됩니다. 괄호는 약 $4.212$이므로 $t \le 0.1089$이면 충분하고, $N = \frac{100}{t}$은 $919$ 이상이면 됩니다. 한 파장에 약 $58$칸입니다.
:::

:::check[(5)의 방법을 평면의 5점 차분법에 쓰면 오염이 없어지는가?]
(5)는 1차원의 정리이고 평면에는 쓸 수 없습니다. 1차원에서 격자 위의 파동은 오른쪽과 왼쪽으로 가는 둘뿐이고 둘의 이산 파수가 같으므로 수 하나를 고쳐 맞출 수 있습니다. 평면에서는 방향마다 이산 파수가 다릅니다. [[numerical-wavenumber-in-two-dimensions|평면 격자의 이산 파수]]의 (1)의 (iii)에 의하면 5점 차분법에서는 파수 하나를 바꾸어 축 방향과 대각선 방향을 함께 맞출 수도 없습니다.
:::
