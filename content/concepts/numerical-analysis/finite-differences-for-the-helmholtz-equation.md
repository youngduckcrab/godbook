---
title: 헬름홀츠 방정식의 차분법
title_en: Finite Differences for the Helmholtz Equation
aliases: [헬름홀츠 방정식의 유한차분법, 이산 파수, 수치 파수, discrete wavenumber, numerical wavenumber, finite difference method for the Helmholtz equation]
kind: method
field: numerical-analysis
msc: ["65N06", "65L12", "35J05"]
level: grad
summary: "이계도함수를 가운데 차분으로 바꾸어 헬름홀츠 방정식을 연립일차방정식으로 만든다. 격자 위의 파동의 파수는 본래의 파수와 다르며, 그 차는 k³h² 의 크기이다. 이산 고윳값까지의 거리로 오차를 어림하고, k 가 크면 연립방정식의 행렬이 부정부호가 되는 것을 보인다."
requires: [five-point-scheme, solving-the-five-point-equations, leapfrog-scheme, numerical-dispersion, inverse-cosine, cosine-and-sine, trigonometric-addition-formulas, derivatives-of-cosine-and-sine, addition-law-of-complex-exponential, mean-value-theorem, taylor-theorem, derivative-of-complex-valued-function, positive-definite-matrix, finite-sum-of-reals, finite-sums-in-a-ring]
sources:
  - ref: gander-zhang-helmholtz-finite-differences
    loc: "2.1절 식 (1), p.3; 3절 식 (9), (10), p.5; 보조정리 2와 주의 2, p.6"
    checked: original
    note: "출처는 1차원에서 u″ + k²u = f 를 쓰고(f 의 부호가 이 항목과 반대이다), 가운데 차분의 식, 이산 사인 변환으로 나눈 식, 이산 파수 kʰ = (2/h)arcsin(kh/2), f = 0 일 때의 해의 식을 적는다. 보조정리 2는 kh/2 < 1 에서 k³h²/24 < kʰ − k < ((π − 2)/8)k³h² 이라는 것이다. 이 항목 (2)의 위쪽 상수 1/18 은 kh ≤ 1 로 좁혀 얻은 것이다. 출처는 k³h² 이 작아야 수렴한다고 적고 주파수마다의 정밀한 오차를 이어서 다룬다. (4)의 어림은 그보다 거칠고, 진술과 증명은 이 사이트에서 썼다. (5)와 (6)의 정사각형은 이 사이트에서 더했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$k > 0$이 파수이고 $N \ge 2$는 자연수이며 $h = \frac{1}{N}$, $t = kh$이다. $t$는 한 칸을 지나는 동안의 위상의 차이이고, 한 파장에 드는 칸의 수는 $\frac{2\pi}{t}$이다. $x_j = jh$로 둔다. 실수 $y$에서 $e^{iy} = \cos y + i\sin y$로 쓴다([[cosine-and-sine|코사인과 사인]]의 (1)). $i$는 허수단위이다.

**쓸 수 있는 때.** 1차원에서는 구간 $(0, 1)$에서 $-u'' - k^2u = f$를, 2차원에서는 격자에 맞는 다각형에서 $-\operatorname{lap}u - k^2u = f$를 푼다. 경계에서 값이 주어지고, $k^2$이 그 영역의 디리클레 고윳값이 아니며, 해가 경계까지 네 번 연속미분가능할 때 쓴다.

**절차.**

- 첫째, $N$을 정한다. $t$가 작은지만 보지 말고 $k^3h^2$도 작은지 본다.
- 둘째, 경계의 격자점에는 주어진 값을 둔다.
- 셋째, 1차원에서는 $1 \le j \le N - 1$마다
  $$
  \begin{aligned}
  &\frac{-U_{j+1} + 2U_j - U_{j-1}}{h^2} \\
  &\quad - k^2U_j = f(x_j)
  \end{aligned}
  $$
  를 적는다. 2차원에서는 [[five-point-scheme|5점 차분법]]의 $\mathsf{L}_h$로 안쪽 점마다 $(\mathsf{L}_hU)_{j,l} - k^2U_{j,l} = f(jh, lh)$를 적는다.
- 넷째, 아는 값을 오른쪽으로 옮기고 연립일차방정식을 푼다.
- 다섯째, $k^2$이 (3)의 이산 고윳값에서 얼마나 떨어져 있는지 보고, $h$를 반으로 줄여 다시 풀어 값을 견준다.

**안 되는 때.** 경계가 격자에 맞지 않으면 5점 차분법과 같은 까닭으로 정확도를 잃는다. $k^2$이 이산 고윳값에 가까우면 답이 해와 아무 관계가 없을 수 있다. $t$를 고정하고 $k$를 키우면 (2)의 위상의 어긋남이 $k$에 비례하여 커진다. 5점 차분법의 최대 원리는 이 방정식에 없으므로, 그것에서 나온 안정성도 쓸 수 없다.

다음이 성립한다.

1. (격자 위의 파동) 모든 정수 $j$에서 정해진 복소수의 열 $(U_j)$가 모든 $j$에서 $-U_{j+1} + 2U_j - U_{j-1} = t^2U_j$를 만족하는 것은 정확히 다음 꼴일 때이고, 두 복소수 $c_1$, $c_2$는 하나로 정해진다.
   - (i) $0 < t < 2$이면 $\theta = \arccos\bigl( 1 - \frac{t^2}{2} \bigr)$일 때 $U_j = c_1e^{ij\theta} + c_2e^{-ij\theta}$이다. $0 < \theta < \pi$이다.
   - (ii) $t = 2$이면 $U_j = (-1)^j(c_1 + c_2j)$이다.
   - (iii) $t > 2$이면 $q = \frac{1}{2}\bigl( t^2 - 2 + t\sqrt{t^2 - 4} \bigr) > 1$일 때 $U_j = (-1)^j(c_1q^j + c_2q^{-j})$이다.
2. (**이산 파수**) $0 < t < 2$일 때 (i)의 $\theta$로 $k_h = \frac{\theta}{h}$라 두면 (i)의 해는 $c_1e^{ik_hx_j} + c_2e^{-ik_hx_j}$이다. $k_h$를 이 격자의 **이산 파수**(discrete wavenumber)라 한다. $\sin\frac{k_hh}{2} = \frac{kh}{2}$이고
   $$
   k_h - k \ge \frac{k^3h^2}{24}
   $$
   이며, $t \le 1$이면 $k_h - k \le \frac{k^3h^2}{18}$이다.
3. (이산 고윳값) $1 \le m \le N - 1$에서
   $$
   \lambda_m^h = \frac{4}{h^2}\Bigl( \sin\frac{m\pi h}{2} \Bigr)^2
   $$
   로 둔다. $4m^2 \le \lambda_m^h < m^2\pi^2$이다. 모든 $f$와 모든 경계의 값에 대하여 셋째 단계의 1차원 연립방정식의 답이 정확히 하나인 것은 정확히 모든 $m$에서 $k^2 \ne \lambda_m^h$일 때이다. $k^2 = \lambda_m^h$이면 $U_j = \sin(m\pi x_j)$는 오른쪽과 경계의 값이 모두 $0$인 연립방정식의 $0$이 아닌 답이다.
4. (오차) $u : [0, 1] \to \mathbb{C}$가 네 번 연속미분가능하고([[derivative-of-complex-valued-function|복소수값 함수의 미분]]) $-u'' - k^2u = f$이며 $|u^{(4)}| \le M$이라 하자. 모든 자연수 $m$에서 $k^2 \ne m^2\pi^2$라 하고, $|m^2\pi^2 - k^2|$의 최솟값을 $\delta$, $|\lambda_m^h - k^2|$($1 \le m \le N - 1$)의 최솟값을 $\delta_h$라 하자. $\delta_h > 0$이고 $U$가 $U_0 = u(0)$, $U_N = u(1)$인 답이면
   $$
   \begin{aligned}
   &\Bigl( h\sum_{j=1}^{N-1}|u(x_j) - U_j|^2 \Bigr)^{1/2} \\
   &\quad \le \frac{Mh^2}{12\,\delta_h}
   \end{aligned}
   $$
   이다. 또
   $$
   h^2 \le \frac{96\,\delta}{\pi^4(k^2 + \delta)^2}
   $$
   이면 $\delta_h \ge \frac{\delta}{2}$이다.
5. (정사각형의 사인 해) $1 \le m, l \le N - 1$이고 $u(x, y) = \sin(m\pi x)\sin(l\pi y)$, $\mu = (m^2 + l^2)\pi^2$, $f = (\mu - k^2)u$라 하자. $\lambda_{m,l}$은 [[solving-the-five-point-equations|5점 차분법의 연립방정식]]의 (1)의 고윳값, 곧 $\lambda_m^h + \lambda_l^h$이다. $U$가 단위 정사각형의 격자에서 경계의 값이 $0$인 답이고 모든 $\lambda_{m',l'}$이 $k^2$과 다르면, 모든 격자점에서
   $$
   U - u = \frac{\mu - \lambda_{m,l}}{\lambda_{m,l} - k^2}\,u
   $$
   이다.
6. (부정부호인 행렬) $A$가 단위 정사각형의 5점 차분법의 행렬이고 $n = (N - 1)^2$이면, 둘째와 셋째 단계가 만드는 행렬은 $A - k^2I_n$이다. 이것은 대칭행렬이고, 고윳값은 중복을 세어 $\lambda_{m,l} - k^2$이다. 그 가운데 음수인 것의 개수는 $\lambda_{m,l} < k^2$인 쌍 $(m, l)$의 개수이다. 특히 $\lambda_{1,1} < k^2 < \lambda_{N-1,N-1}$이면 이 행렬은 [[positive-definite-matrix|부정부호]]이다.
:::

:::english
Let $k > 0$ be the wavenumber, $N \ge 2$ a natural number, $h = \frac{1}{N}$ and $t = kh$. The number $t$ is the phase difference over one cell, and $\frac{2\pi}{t}$ is the number of cells per wavelength. Put $x_j = jh$. For real $y$ we write $e^{iy} = \cos y + i\sin y$. Here $i$ is the imaginary unit.

**When it applies.** In one dimension we solve $-u'' - k^2u = f$ on the interval $(0, 1)$, and in two dimensions $-\operatorname{lap}u - k^2u = f$ on a polygon that fits the grid. The method is used when the values on the boundary are given, $k^2$ is not a Dirichlet eigenvalue of the domain, and the solution is four times continuously differentiable up to the boundary.

**Procedure.**

- First, choose $N$. Look not only at whether $t$ is small but also at whether $k^3h^2$ is small.
- Second, put the given values at the grid points on the boundary.
- Third, in one dimension write, for $1 \le j \le N - 1$,
  $$
  \begin{aligned}
  &\frac{-U_{j+1} + 2U_j - U_{j-1}}{h^2} \\
  &\quad - k^2U_j = f(x_j) .
  \end{aligned}
  $$
  In two dimensions write $(\mathsf{L}_hU)_{j,l} - k^2U_{j,l} = f(jh, lh)$ at each interior point, with the $\mathsf{L}_h$ of the five-point scheme.
- Fourth, move the known values to the right and solve the linear system.
- Fifth, see how far $k^2$ is from the discrete eigenvalues of (3), halve $h$, solve again and compare the values.

**When it fails.** If the boundary does not fit the grid, accuracy is lost for the same reason as in the five-point scheme. If $k^2$ is close to a discrete eigenvalue, the answer may have nothing to do with the solution. If $t$ is fixed and $k$ grows, the phase error of (2) grows in proportion to $k$. The maximum principle of the five-point scheme is not available for this equation, so the stability derived from it cannot be used either.

The following hold.

1. (Waves on the grid) A sequence $(U_j)$ of complex numbers defined for all integers $j$ satisfies $-U_{j+1} + 2U_j - U_{j-1} = t^2U_j$ for all $j$ exactly when it has the following form, and the two complex numbers $c_1$, $c_2$ are then unique.
   - (i) If $0 < t < 2$, then $U_j = c_1e^{ij\theta} + c_2e^{-ij\theta}$ with $\theta = \arccos\bigl( 1 - \frac{t^2}{2} \bigr)$. We have $0 < \theta < \pi$.
   - (ii) If $t = 2$, then $U_j = (-1)^j(c_1 + c_2j)$.
   - (iii) If $t > 2$, then $U_j = (-1)^j(c_1q^j + c_2q^{-j})$ with $q = \frac{1}{2}\bigl( t^2 - 2 + t\sqrt{t^2 - 4} \bigr) > 1$.
2. (**Discrete wavenumber**) Let $0 < t < 2$ and put $k_h = \frac{\theta}{h}$ with the $\theta$ of (i). Then the solutions in (i) are $c_1e^{ik_hx_j} + c_2e^{-ik_hx_j}$. We call $k_h$ the **discrete wavenumber** of this grid. We have $\sin\frac{k_hh}{2} = \frac{kh}{2}$ and
   $$
   k_h - k \ge \frac{k^3h^2}{24} ,
   $$
   and if $t \le 1$, then $k_h - k \le \frac{k^3h^2}{18}$.
3. (Discrete eigenvalues) For $1 \le m \le N - 1$ put
   $$
   \lambda_m^h = \frac{4}{h^2}\Bigl( \sin\frac{m\pi h}{2} \Bigr)^2 .
   $$
   Then $4m^2 \le \lambda_m^h < m^2\pi^2$. The one-dimensional linear system of the third step has exactly one answer for all $f$ and all boundary values exactly when $k^2 \ne \lambda_m^h$ for all $m$. If $k^2 = \lambda_m^h$, then $U_j = \sin(m\pi x_j)$ is a nonzero answer of the linear system whose right-hand side and boundary values are all $0$.
4. (Error) Let $u : [0, 1] \to \mathbb{C}$ be four times continuously differentiable with $-u'' - k^2u = f$ and $|u^{(4)}| \le M$. Assume $k^2 \ne m^2\pi^2$ for all natural numbers $m$, let $\delta$ be the minimum of $|m^2\pi^2 - k^2|$ and let $\delta_h$ be the minimum of $|\lambda_m^h - k^2|$ for $1 \le m \le N - 1$. If $\delta_h > 0$ and $U$ is the answer with $U_0 = u(0)$, $U_N = u(1)$, then
   $$
   \begin{aligned}
   &\Bigl( h\sum_{j=1}^{N-1}|u(x_j) - U_j|^2 \Bigr)^{1/2} \\
   &\quad \le \frac{Mh^2}{12\,\delta_h} .
   \end{aligned}
   $$
   Moreover, if
   $$
   h^2 \le \frac{96\,\delta}{\pi^4(k^2 + \delta)^2} ,
   $$
   then $\delta_h \ge \frac{\delta}{2}$.
5. (Sine solutions on the square) Let $1 \le m, l \le N - 1$, $u(x, y) = \sin(m\pi x)\sin(l\pi y)$, $\mu = (m^2 + l^2)\pi^2$ and $f = (\mu - k^2)u$. Let $\lambda_{m,l}$ be the eigenvalue of the five-point matrix, that is, $\lambda_m^h + \lambda_l^h$. If $U$ is the answer on the grid of the unit square with boundary values $0$, and all $\lambda_{m',l'}$ differ from $k^2$, then at every grid point
   $$
   U - u = \frac{\mu - \lambda_{m,l}}{\lambda_{m,l} - k^2}\,u .
   $$
6. (Indefinite matrix) If $A$ is the matrix of the five-point scheme on the unit square and $n = (N - 1)^2$, the matrix produced by the second and third steps is $A - k^2I_n$. It is symmetric, and its eigenvalues, counted with multiplicity, are $\lambda_{m,l} - k^2$. The number of negative ones is the number of pairs $(m, l)$ with $\lambda_{m,l} < k^2$. In particular, if $\lambda_{1,1} < k^2 < \lambda_{N-1,N-1}$, this matrix is indefinite.
:::

## 직관

푸아송 방정식에서 쓰던 차분을 그대로 쓰고 $-k^2U$만 더했습니다. 식은 비슷하지만 일어나는 일은 다릅니다. 푸아송 방정식의 답은 경계의 값을 안쪽으로 고르게 펴는 것이고, 이 방정식의 답은 떨리는 파동입니다. 떨리는 것을 점으로 찍어 나타낼 때 생기는 문제가 둘 있습니다.

첫째는 시계가 조금 빨리 가는 것입니다. 하루에 몇 초 빠른 시계는 하루만 보면 쓸 만하지만 몇 달을 두면 틀린 시각을 가리킵니다. 격자 위의 파동은 파수가 $k$가 아니라 $k_h$이고, 길이가 $1$인 구간을 지나면 위상이 $k_h - k$만큼 어긋납니다. (2)에 의하면 이 차는 $k^3h^2$의 크기입니다. 한 파장에 드는 칸의 수를 정하는 것은 $kh$이므로, $kh$를 그대로 두고 $k$를 키우면 칸마다의 잘못은 같은데 지나는 파장의 수가 늘어 어긋남이 $k$에 비례하여 커집니다.

둘째는 공명의 자리가 옮겨 가는 것입니다. 구간의 디리클레 고윳값은 $m^2\pi^2$이고 격자의 고윳값은 그보다 조금 작은 $\lambda_m^h$입니다. $k^2$이 둘 사이에 있거나 $\lambda_m^h$에 아주 가까우면 계산한 답은 크기도 부호도 믿을 수 없습니다. (4)의 둘째 조건은 이 일이 생기지 않을 만큼 $h$를 줄이라는 것입니다. $\delta$가 $k$와 비슷한 크기이면 이 조건도 $k^3h^2$이 어떤 상수보다 작다는 것이 됩니다.

$t > 2$, 곧 한 파장에 드는 칸이 $\pi$개보다 적으면 격자에는 떨림을 이어 가는 파동이 아예 없습니다. (1)의 (iii)의 답은 부호를 번갈아 바꾸며 지수로 커지거나 줄어듭니다.

## 왜 올바른가

:::idea
(1)은 이어진 두 값이 열 전체를 정한다는 것이고, (2)는 $\theta$를 $t$로 미분하여 얻는다. (3), (5), (6)은 사인 벡터가 차분의 고유벡터라는 것에서 곧바로 나온다. (4)는 해를 차분식에 넣은 나머지를 사인 벡터로 나누어, 계수마다 $\lambda_m^h - k^2$으로 나누는 것이다.
:::

:::hint
$\theta(t) = \arccos\bigl( 1 - \frac{t^2}{2} \bigr)$의 도함수는 $\bigl( 1 - \frac{t^2}{4} \bigr)^{-1/2}$이다. 이것을 $t$의 이차식으로 위아래에서 눌러라.
:::

:::hint
(4)의 둘째 부분에서는 $\lambda_m^h$가 $k^2$ 가까이에 있는 $m$만 보면 된다. 그런 $m$은 크지 않으므로 $m^2\pi^2 - \lambda_m^h$도 작다.
:::

:::proof
**(1).** 식은 $U_{j+1} = (2 - t^2)U_j - U_{j-1}$과 같고 $U_{j-1} = (2 - t^2)U_j - U_{j+1}$과도 같다. 따라서 해는 $(U_0, U_1)$로 정해진다. 적은 꼴의 열이 모두 해이고, $(c_1, c_2)$를 $(U_0, U_1)$로 보내는 사상이 전단사임을 보이면 된다.

$r \ne 0$이고 $r + r^{-1} = 2 - t^2$이면 $U_j = r^j$은 $U_{j+1} + U_{j-1} = (r + r^{-1})U_j$이므로 해이다. $r^{-1}$도 같은 조건을 만족한다.

(i) $-1 < 1 - \frac{t^2}{2} < 1$이므로 $0 < \theta < \pi$이고 $e^{i\theta} + e^{-i\theta} = 2\cos\theta = 2 - t^2$이다. $U_0 = c_1 + c_2$이고 $U_1 = c_1e^{i\theta} + c_2e^{-i\theta}$이며, [[inverse-cosine|아크코사인]]의 (1)의 (ii)에 의해 $e^{i\theta} - e^{-i\theta} = 2i\sin\theta \ne 0$이므로 $c_1$, $c_2$는 하나로 정해진다. 거듭제곱은 [[addition-law-of-complex-exponential|덧셈 법칙]]의 (3)에서 나온다.

(ii) $2 - t^2 = -2$이고 $r = -1$이다. $U_j = (-1)^jj$이면 $U_{j+1} + U_{j-1} = (-1)^{j+1}\bigl( (j + 1) + (j - 1) \bigr) = -2U_j$이므로 이것도 해이다. $U_0 = c_1$, $U_1 = -(c_1 + c_2)$이므로 하나로 정해진다.

(iii) $s = t^2 - 2 > 2$이고 $q = \frac{1}{2}\bigl( s + \sqrt{s^2 - 4} \bigr)$이다. $s^2 - 4 = t^2(t^2 - 4)$이기 때문이다. $q > 1$이고 $q$와 $q^{-1}$은 $r^2 - sr + 1 = 0$의 두 근이므로 $q + q^{-1} = s$이다. $r = -q$와 $r = -q^{-1}$이 조건을 만족하고 서로 다르므로 (i)과 같이 $c_1$, $c_2$가 하나로 정해진다.

**(2).** [[trigonometric-addition-formulas|배각 공식]]에 의해 $1 - 2\bigl( \sin\frac{\theta}{2} \bigr)^2 = \cos\theta = 1 - \frac{t^2}{2}$이고 $\sin\frac{\theta}{2} > 0$이므로 $\sin\frac{\theta}{2} = \frac{t}{2}$이다. $\theta$를 $t$의 함수로 보면 $\theta(0) = 0$이고 $[0, 2)$에서 연속이며, $0 < t < 2$에서 $\cos\theta = 1 - \frac{t^2}{2}$를 미분하여
$$
\begin{aligned}
\theta'(t) &= \frac{t}{\sin\theta} = \frac{t}{\sqrt{t^2 - t^4/4}} \\
&= \Bigl( 1 - \frac{t^2}{4} \Bigr)^{-1/2}
\end{aligned}
$$
를 얻는다(아크코사인의 연속과 미분가능은 그 항목의 (5)와 (6)이다). $y = \frac{t^2}{4}$로 두자. $0 \le y < 1$이면
$$
\begin{aligned}
&(1 - y)\Bigl( 1 + \frac{y}{2} \Bigr)^2 \\
&\quad = 1 - \frac{3y^2}{4} - \frac{y^3}{4} \le 1
\end{aligned}
$$
이므로 $(1 - y)^{-1/2} \ge 1 + \frac{y}{2}$이고, $0 \le y \le \frac{1}{4}$이면
$$
\begin{aligned}
&(1 - y)\Bigl( 1 + \frac{2y}{3} \Bigr)^2 \\
&\quad = 1 + \frac{y}{9}\bigl( 3 - 8y - 4y^2 \bigr) \ge 1
\end{aligned}
$$
이므로 $(1 - y)^{-1/2} \le 1 + \frac{2y}{3}$이다. 따라서 $\theta'(t) \ge 1 + \frac{t^2}{8}$이고, $t \le 1$이면 $\theta'(t) \le 1 + \frac{t^2}{6}$이다. $0$에서 같은 값을 가지는 두 연속함수의 도함수를 견주면([[mean-value-theorem|평균값 정리]]를 두 함수의 차에 쓴다) $\theta - t \ge \frac{t^3}{24}$이고, $t \le 1$이면 $\theta - t \le \frac{t^3}{18}$이다. $h$로 나누면 적은 부등식이다.

**(3).** $y = \frac{m\pi h}{2}$는 $0 < y < \frac{\pi}{2}$를 만족하고 $\lambda_m^h = m^2\pi^2\bigl( \frac{\sin y}{y} \bigr)^2$이다. [[numerical-dispersion|도약법의 수치 분산]]의 (5)에 의해 $\frac{\sin y}{y}$는 $1$보다 작고, 순감소이므로 $y = \frac{\pi}{2}$에서의 값 $\frac{2}{\pi}$보다 크다. 이것이 $4m^2 \le \lambda_m^h < m^2\pi^2$이다.

[[leapfrog-scheme|도약법]]의 (6)에 의해 $s^m_j = \sin(m\pi x_j)$는 $\delta^2s^m = -h^2\lambda_m^hs^m$을 만족하고, $s^1, \dots, s^{N-1}$은 양 끝이 $0$인 실수의 격자열의 기저이다. $T = -h^{-2}\delta^2 - k^2$은 이 기저에서 $s^m$에 $\lambda_m^h - k^2$을 곱한다. 경계의 값을 오른쪽으로 옮기면 연립방정식은 양 끝이 $0$인 격자열 $V$에 대한 $TV = F$이고, 복소수의 경우에는 실수부와 허수부로 나뉜다. 모든 $\lambda_m^h - k^2$이 $0$이 아니면 답이 정확히 하나이고, 어떤 $m$에서 $0$이면 $Ts^m = 0$이므로 답이 하나가 아니다.

**(4).** $e_j = u(x_j) - U_j$로 두면 $e_0 = e_N = 0$이고, $1 \le j \le N - 1$에서
$$
\begin{aligned}
\tau_j &= (Te)_j \\
&= -\frac{u(x_{j+1}) - 2u(x_j) + u(x_{j-1})}{h^2} \\
&\quad + u''(x_j)
\end{aligned}
$$
이다. $|\tau_j| = \operatorname{Re}(\omega\tau_j)$이고 $|\omega| = 1$인 복소수 $\omega$를 잡고 실함수 $\operatorname{Re}(\omega u)$에 [[taylor-theorem|테일러 정리]]의 (1)을 $n = 3$으로 $x_j$의 양쪽에서 쓰면, 넷째 도함수의 절댓값이 $M$ 이하이므로
$$
|\tau_j| \le \frac{1}{h^2} \cdot 2 \cdot \frac{Mh^4}{24} = \frac{Mh^2}{12}
$$
이다. $T$는 실수의 격자열을 실수의 격자열로 보내므로 실수부와 허수부를 따로 본다. $\operatorname{Re}e = \sum_m\widehat{e}_ms^m$이면 $\operatorname{Re}\tau = \sum_m(\lambda_m^h - k^2)\widehat{e}_ms^m$이고, $s^m$이 직교하므로 도약법의 (6)의 (ii)에 의해 $\lVert \operatorname{Re}\tau \rVert_h \ge \delta_h\lVert \operatorname{Re}e \rVert_h$이다. 허수부도 같다. 제곱하여 더하면
$$
\begin{aligned}
&\delta_h\Bigl( h\sum_{j=1}^{N-1}|e_j|^2 \Bigr)^{1/2} \\
&\quad \le \Bigl( h\sum_{j=1}^{N-1}|\tau_j|^2 \Bigr)^{1/2} \le \frac{Mh^2}{12}
\end{aligned}
$$
이다. 마지막 부등호는 $h(N - 1) < 1$에서 나온다.

둘째 부분을 보자. $m^2\pi^2 \to \infty$이므로 최솟값 $\delta$가 있고 $\delta > 0$이다. $y \ge 0$에서 $1 - \cos(2y) \ge 2y^2 - \frac{2}{3}y^4$이고([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]와 테일러 정리의 (4)를 $n = 3$으로 쓴 것) $2(\sin y)^2 = 1 - \cos(2y)$이므로 $(\sin y)^2 \ge y^2 - \frac{y^4}{3}$이다. $y = \frac{m\pi h}{2}$를 넣으면
$$
0 < m^2\pi^2 - \lambda_m^h \le \frac{m^4\pi^4h^2}{12}
$$
이다. $1 \le m \le N - 1$이라 하자. $\lambda_m^h \ge k^2 + \frac{\delta}{2}$이면 $|\lambda_m^h - k^2| \ge \frac{\delta}{2}$이다. 그렇지 않으면 (3)에 의해 $4m^2 < k^2 + \frac{\delta}{2} \le k^2 + \delta$이므로 $m^4 \le \frac{1}{16}(k^2 + \delta)^2$이고, $h$에 대한 가정에 의해
$$
\begin{aligned}
|m^2\pi^2 - \lambda_m^h| &\le \frac{\pi^4h^2(k^2 + \delta)^2}{192} \\
&\le \frac{\delta}{2}
\end{aligned}
$$
이다. 따라서 $|\lambda_m^h - k^2| \ge |m^2\pi^2 - k^2| - \frac{\delta}{2} \ge \frac{\delta}{2}$이다.

**(5)와 (6).** 경계의 값을 $0$으로 두면 $\mathsf{L}_h$의 행렬이 $A$이므로 $-k^2U$를 더한 행렬은 $A - k^2I_n$이다. $A$가 대칭이므로 이것도 대칭이다. 5점 차분법의 연립방정식 항목의 (1)에 의해 $s^{m,l}$은 $\mathbb{R}^n$의 기저이고 $As^{m,l} = \lambda_{m,l}s^{m,l}$이므로 $(A - k^2I_n)s^{m,l} = (\lambda_{m,l} - k^2)s^{m,l}$이다. 이것이 (6)의 고윳값과 개수이다. 고윳값에 양수와 음수가 모두 있으면 그 고유벡터에서 이차형식의 값이 양수와 음수이므로 부정부호이다.

(5)의 $u$의 격자점에서의 값은 $s^{m,l}$이고 오른쪽은 $(\mu - k^2)s^{m,l}$이다. 모든 고윳값이 $0$이 아니므로 답은 $U = \frac{\mu - k^2}{\lambda_{m,l} - k^2}\,s^{m,l}$ 하나이다. 여기서 $u$를 빼면 적은 식이다.
:::

## 예시와 반례

:::example[칸이 넷인 계산을 손으로 끝내기]
$-u'' - 4u = 0$, $u(0) = 0$, $u(1) = 1$을 $N = 4$로 풉니다. $k = 2$, $t = \frac{1}{2}$이고 셋째 단계의 식은 $U_{j+1} = \frac{7}{4}U_j - U_{j-1}$입니다. $U_1 = s$로 두면 $U_2 = \frac{7}{4}s$, $U_3 = \frac{33}{16}s$, $U_4 = \frac{119}{64}s$이므로 $U_4 = 1$에서 $s = \frac{64}{119}$입니다.

가운데 값은 $U_2 = \frac{112}{119} = \frac{16}{17} = 0.9412$이고, 해 $u(x) = \frac{\sin 2x}{\sin 2}$의 가운데 값은 $0.9254$입니다. 상대 오차는 약 $1.7$퍼센트입니다. 한 파장에 드는 칸은 $4\pi$개, 약 $12.6$개입니다.
:::

:::example[같은 칸의 수로 늘어나는 위상의 어긋남]
$t = \frac{1}{2}$로 고정하면 $\theta = \arccos\frac{7}{8} = 0.50536$이고 $k_h - k = 0.01072\,k$입니다. 길이가 $1$인 구간을 지나는 동안의 위상의 어긋남은 다음과 같습니다.

| $k$ | $N$ | $k_h - k$ |
|---|---|---|
| $20$ | $40$ | $0.214$ |
| $40$ | $80$ | $0.429$ |
| $80$ | $160$ | $0.858$ |
| $160$ | $320$ | $1.715$ |

$k = 160$에서는 $\frac{\pi}{2}$보다 큽니다. 봉우리가 있어야 할 자리에 마디가 오는 정도의 어긋남입니다. 한 파장에 칸을 열두 개쯤 두면 충분하다는 규칙은 파장이 몇 개 안 될 때의 것입니다.
:::

:::example[정사각형에서 공명의 자리를 건너기]
(5)에서 $m = 1$, $l = 2$이면 $\mu = 5\pi^2 = 49.348$입니다. 상대 오차 $\frac{\mu - \lambda_{1,2}}{\lambda_{1,2} - k^2}$은 다음과 같습니다.

| $N$ | $\lambda_{1,2}$ | $k^2 = 30$ | $k^2 = 49$ | $k^2 = 49.3$ |
|---|---|---|---|---|
| $16$ | $48.812$ | $0.029$ | $-2.85$ | $-1.10$ |
| $32$ | $49.213$ | $0.0070$ | $0.631$ | $-1.55$ |
| $64$ | $49.314$ | $0.0017$ | $0.107$ | $2.35$ |
| $128$ | $49.340$ | $0.0004$ | $0.025$ | $0.213$ |

$k^2 = 30$이면 칸을 두 배로 할 때마다 오차가 $4$분의 $1$이 됩니다. $k^2 = 49.3$이면 $N = 64$까지 오차가 오히려 커집니다. $\lambda_{1,2}$가 $k^2$을 넘어서는 사이에 답이 부호를 바꾸며 커지기 때문입니다. 칸을 두 배로 한 두 답을 견주는 다섯째 단계는 이런 일을 알아채기 위한 것입니다.
:::

:::counterexample[경계의 값이 1 이하인데 답은 15 를 넘는다]
$-u'' - 9u = 0$, $u(0) = 0$, $u(1) = 1$의 해는 $\frac{\sin 3x}{\sin 3}$이고 가운데 값은 $7.07$입니다. 경계의 값이 $0$과 $1$이므로 최대 원리와 같은 것은 성립하지 않습니다. $k^2 = 9$가 $\pi^2 = 9.87$에 가까워 작은 자극에 크게 떨리는 것입니다.

$N = 4$이면 $\lambda_1^h = 9.37$이 $9$에 더 가깝고, 계산한 가운데 값은 $15.06$으로 두 배가 넘습니다. $N = 8$이면 $8.09$, $N = 16$이면 $7.30$, $N = 32$이면 $7.12$입니다. $t = \frac{3}{4}$이면 한 파장에 칸이 여덟 개 넘게 드는데도 이렇습니다.
:::

:::counterexample[한 파장에 칸이 세 개이면 파동이 없다]
한 파장에 드는 칸이 $3$개이면 $t = \frac{2\pi}{3} = 2.094 > 2$입니다. (1)의 (iii)에서 $t^2 - 2 = 2.386$이고 $q = 1.844$입니다. 격자의 답은 칸마다 부호를 바꾸며 $1.844$배로 커지거나 줄어듭니다. 해의 모습인 $e^{ikx}$와 닮은 데가 없습니다. 무늬를 점으로 나타내는 데는 한 파장에 점이 둘을 넘으면 되지만, 이 차분법에는 $\pi$개를 넘는 점이 필요합니다.
:::

## 확인 질문

:::check[(2)에 의하면 격자 위의 파동의 파장은 본래보다 긴가, 짧은가?]
짧습니다. $k_h > k$이고 파장은 $\frac{2\pi}{k_h}$이기 때문입니다. 차분은 사인파의 이계도함수의 크기를 작게 보므로, 방정식을 맞추려면 더 촘촘히 떨려야 합니다.
:::

:::check[$k = 50$에서 $k_h - k$를 $0.1$ 이하로 하려면 칸이 몇 개 있어야 하는가?]
$t \le 1$이면 $k_h - k \le \frac{k^3h^2}{18}$이므로 $h^2 \le \frac{1.8}{125000}$이면 됩니다. $N^2 \ge 69444.4\dots$이므로 $N = 264$이면 충분합니다. $t = 0.19$이고 한 파장에 약 $33$칸입니다. 거꾸로 $\frac{k^3h^2}{24} > 0.1$, 곧 $N \le 228$이면 모자랍니다.
:::

:::check[$N = 2$이고 $k^2 = 8$이면 1차원 연립방정식은 어떻게 되는가?]
$h = \frac{1}{2}$이고 미지수는 $U_1$ 하나이며 식은 $(8 - k^2)U_1 = f(x_1) + 4(U_0 + U_2)$입니다. $k^2 = 8$이면 왼쪽이 $0$이므로 오른쪽이 $0$일 때만 답이 있고 그때는 답이 무수히 많습니다. $\lambda_1^h = 16\bigl( \sin\frac{\pi}{4} \bigr)^2 = 8$입니다. $8 < \pi^2$이므로 $k^2$은 디리클레 고윳값이 아니고, 본래의 문제에는 해가 하나 있습니다.
:::
