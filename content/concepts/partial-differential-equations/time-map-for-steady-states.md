---
title: 길이 함수로 정상해 세기
title_en: Counting Steady States with the Time Map
aliases: [길이 함수, 시간 지도, 타임 맵, time map, time-map method, quadrature method for positive solutions]
kind: method
field: partial-differential-equations
msc: ["34B18", "34B15", "35K57", "34C25"]
level: grad
summary: "구간 위에서 양 끝이 0 인 양의 정상해를, 최댓값이 m 인 해가 놓이는 구간의 길이 Λ(m) 으로 센다. 길이 L 인 구간의 양의 해의 수는 Λ(m) = L 의 근의 수이다. Λ 의 연속미분가능성, 0 과 그 밖의 끝에서의 극한, 단조성의 판정을 증명하고 로지스틱 반응항과 거듭제곱을 끝까지 계산한다."
requires: [reaction-diffusion-equation, newtonian-equation-and-energy, uniqueness-on-an-interval, continuously-differentiable-maps-are-locally-lipschitz, higher-order-equation-as-system, derivative-and-monotonicity, intermediate-value-theorem, extreme-value-theorem, interior-extremum, derivative-of-inverse-function, derivative-limit-theorem, inverse-of-strictly-monotone-function, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, improper-integral, improper-and-riemann-integral, change-of-variables-in-improper-integrals, continuity-of-parameter-integral, leibniz-integral-rule, inverse-cosine, real-power]
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 13, Time maps and linearized stability, Theorem 13.3 과 그 증명 (pp.74–77)"
    checked: original
    note: "출처는 왼쪽 끝의 기울기 s 로 정상해를 나타내고 처음으로 0 이 되는 점을 time map T(s) 라 하며, sT′(s) 의 부호로 선형화 안정성을 판정한다. 여기서는 최댓값 m 을 변수로 삼고, 안정성 대신 해의 수를 센다. 정상해가 구간의 가운데에 대해 대칭이라는 것 (p.76)과 에너지의 식 (13.6) (p.77)은 (1)의 (i)에 해당하고, p.75 의 왼쪽 그림의 방정식은 예시 '세제곱 반응항의 높은 해'의 것과 같다. 진술 (1)–(6)의 꼴과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$J \subseteq \mathbb{R}$는 $0$을 품는 열린구간이고 $f : J \to \mathbb{R}$는 연속미분가능하며 $F(s) = \int_0^s f$이다. $L > 0$일 때 경계값 문제
$$
\begin{gathered}
-u'' = f(u) \quad (0 < x < L), \\
u(0) = u(L) = 0
\end{gathered}
$$
의 **양의 해**란, $J$에서 값을 갖는 연속함수 $u : [0, L] \to J$로서 $(0, L)$에서 두 번 미분가능하고 위의 식을 만족하며 $(0, L)$에서 $u > 0$인 것이다. 이것은 확산계수가 $1$인 [[reaction-diffusion-equation|반응확산 방정식]] $\partial_tu = \partial_x\partial_xu + f(u)$의 정상해이다.

$m \in J$, $m > 0$이
$$
\begin{gathered}
F(s) < F(m) \quad (0 \le s < m), \\
f(m) > 0
\end{gathered}
$$
을 만족하면 $m$을 **허용되는 높이**라 하고, 그 전체의 집합을 $\mathcal{A}$로 쓴다. $m \in \mathcal{A}$에서
$$
\Lambda(m) = \sqrt{2}\int_0^m \frac{ds}{\sqrt{F(m) - F(s)}}
$$
로 정하고 $\Lambda : \mathcal{A} \to (0, \infty)$를 $f$의 **길이 함수**(time map)라 한다. 적분은 $m$에서 [[improper-integral|이상적분]]이고, 수렴한다는 것은 (2)에 들어 있다.

- **쓸 수 있는 때.** 공간이 구간이고, 반응항이 $x$에 직접 따르지 않으며, 양 끝의 값이 $0$일 때.
- **첫째 단계.** $F$를 구하고 $\mathcal{A}$를 정한다. $F$가 지금까지의 값을 모두 넘어서는 높이를 찾는 일이다.
- **둘째 단계.** $\mathcal{A}$의 끝마다 $\Lambda$의 극한을 본다((3), (5)).
- **셋째 단계.** $\Lambda$가 늘어나는지 줄어드는지 본다((4)). 단조롭지 않으면 최솟값이나 최댓값을 계산한다.
- **넷째 단계.** $\Lambda(m) = L$의 근을 센다. 근 하나가 양의 해 하나이고, 근 $m$이 그 해의 최댓값이다((1)).
- **안 되는 때.** 공간의 차원이 둘 이상일 때, 반응항이 $x$에 따를 때, 일차 미분의 항 $bu'$이 있을 때. 이때는 에너지가 보존되지 않는다. 연립방정식에도 일반으로는 쓸 수 없다.

다음이 성립한다.

1. (**해와 높이**) $f(0) \ge 0$이라 하자.
   - (i) $u$가 $(0, L)$ 위의 양의 해이고 $m = \max u$이면 $m \in \mathcal{A}$이고 $L = \Lambda(m)$이다. $u$는 $[0, L/2]$에서 순증가이고 $u(L - x) = u(x)$이며, $u$는 $[0, L]$에서 두 번 연속미분가능하고 $u'(0) = \sqrt{2F(m)} > 0$이다.
   - (ii) $m \in \mathcal{A}$이면 $(0, \Lambda(m))$ 위의 양의 해로서 최댓값이 $m$인 것이 정확히 하나 있다.

   따라서 $(0, L)$ 위의 양의 해는 $\Lambda(m) = L$인 $m \in \mathcal{A}$와 일대일로 대응한다. $f(0) < 0$이면 (ii)는 그대로 성립하고, (i)은 $u'(0) \ne 0$인 양의 해에서 성립한다.
2. (**매끄러움**) $\mathcal{A}$는 열린집합이다. $m \in \mathcal{A}$, $0 \le y \le 1$에서 $R(m, y) = \int_0^1 f(m(1 - \tau y^2))\,d\tau$로 두면 $R > 0$이고
   $$
   \Lambda(m) = 2\sqrt{2m}\int_0^1 \frac{dy}{\sqrt{R(m, y)}}
   $$
   이다. 피적분함수는 $[0, 1]$에서 연속이고, $\Lambda$는 연속미분가능하다.
3. (**낮은 높이**) $m \to 0$일 때의 극한은 다음과 같다. 세 경우 모두 작은 $m > 0$은 허용된다.
   - (i) $f(0) = 0$, $f'(0) > 0$이면 $\Lambda(m) \to \pi/\sqrt{f'(0)}$이다.
   - (ii) $f(0) > 0$이면 $\Lambda(m) \to 0$이다.
   - (iii) $f(0) = f'(0) = 0$이고 어떤 $\delta > 0$이 있어 $(0, \delta)$에서 $f > 0$이면 $\Lambda(m) \to \infty$이다.
4. (**단조성**) $m \in \mathcal{A}$이고 $0 < m' < m$이라 하자.
   - (i) $(0, m]$에서 $f(s)/s$가 순감소이면 $m' \in \mathcal{A}$이고 $\Lambda(m') < \Lambda(m)$이다.
   - (ii) $(0, m]$에서 $f(s)/s$가 순증가이고 $m' \in \mathcal{A}$이면 $\Lambda(m') > \Lambda(m)$이다.
5. (**그 밖의 끝**) $f(0) \ge 0$이고, $m_0 \in J$, $m_0 > 0$이 $\mathcal{A}$에 속하지 않으며 $\mathcal{A}$의 점들의 극한이라 하자. $m \in \mathcal{A}$가 $m_0$으로 가면 $\Lambda(m) \to \infty$이다.
6. (**배율과 거듭제곱**)
   - (i) $\lambda > 0$이면 $\lambda f$의 허용되는 높이는 $f$의 것과 같고, 길이 함수는 $\Lambda/\sqrt{\lambda}$이다.
   - (ii) $p \ge 1$이 실수이고 $f(s) = |s|^{p-1}s$이면 $\mathcal{A} = (0, \infty)$이고
     $$
     \begin{gathered}
     \Lambda(m) = m^{-(p-1)/2}\Lambda(1), \\
     \Lambda(1) = c_p\int_0^1 \frac{ds}{\sqrt{1 - s^{p+1}}}
     \end{gathered}
     $$
     이다. $c_p = \sqrt{2(p+1)}$이고, $p = 1$이면 $f(s) = s$로 읽는다. $p > 1$이면 모든 $L > 0$에서 양의 해가 정확히 하나이고 그 최댓값은 $(\Lambda(1)/L)^{2/(p-1)}$이다. $p = 1$이면 $\Lambda(1) = \pi$이고, 양의 해는 $L = \pi$일 때만 있으며 그때는 $m\sin x$($m > 0$)가 모두 해이다.
:::

:::english
Let $J \subseteq \mathbb{R}$ be an open interval containing $0$, let $f : J \to \mathbb{R}$ be continuously differentiable, and put $F(s) = \int_0^s f$. For $L > 0$, a **positive solution** of the boundary value problem $-u'' = f(u)$ $(0 < x < L)$, $u(0) = u(L) = 0$ is a continuous function $u : [0, L] \to J$ that is twice differentiable in $(0, L)$, satisfies the equation there, and is positive in $(0, L)$. It is a time-independent solution of $\partial_tu = \partial_x\partial_xu + f(u)$.

If $m \in J$, $m > 0$ satisfies $F(s) < F(m)$ for $0 \le s < m$ and $f(m) > 0$, then $m$ is called an **admissible height**; the set of these is denoted by $\mathcal{A}$. For $m \in \mathcal{A}$ put
$$
\Lambda(m) = \sqrt{2}\int_0^m \frac{ds}{\sqrt{F(m) - F(s)}} .
$$
The function $\Lambda : \mathcal{A} \to (0, \infty)$ is called the **time map** of $f$. The integral is improper at $m$; its convergence is part of (2).

- **When it applies.** The space is an interval, the reaction term does not depend on $x$ explicitly, and the values at both ends are $0$.
- **First step.** Compute $F$ and determine $\mathcal{A}$, that is, find the heights at which $F$ exceeds all its earlier values.
- **Second step.** Find the limit of $\Lambda$ at each end of $\mathcal{A}$ ((3), (5)).
- **Third step.** Decide whether $\Lambda$ increases or decreases ((4)). If it is not monotone, compute its minimum or maximum.
- **Fourth step.** Count the roots of $\Lambda(m) = L$. Each root is one positive solution, and the root $m$ is its maximum ((1)).
- **When it fails.** The space has dimension two or more, the reaction term depends on $x$, or there is a first-order term $bu'$; then energy is not conserved. In general it does not apply to systems either.

The following hold.

1. (**Solutions and heights**) Let $f(0) \ge 0$.
   - (i) If $u$ is a positive solution on $(0, L)$ and $m = \max u$, then $m \in \mathcal{A}$ and $L = \Lambda(m)$. The function $u$ is strictly increasing on $[0, L/2]$, $u(L - x) = u(x)$, $u$ is twice continuously differentiable on $[0, L]$, and $u'(0) = \sqrt{2F(m)} > 0$.
   - (ii) If $m \in \mathcal{A}$, there is exactly one positive solution on $(0, \Lambda(m))$ with maximum $m$.

   Hence positive solutions on $(0, L)$ correspond one-to-one to the $m \in \mathcal{A}$ with $\Lambda(m) = L$. If $f(0) < 0$, then (ii) still holds, and (i) holds for positive solutions with $u'(0) \ne 0$.
2. (**Smoothness**) $\mathcal{A}$ is open. With $R(m, y) = \int_0^1 f(m(1 - \tau y^2))\,d\tau$ for $m \in \mathcal{A}$, $0 \le y \le 1$, one has $R > 0$ and $\Lambda(m) = 2\sqrt{2m}\int_0^1 R(m, y)^{-1/2}\,dy$. The integrand is continuous on $[0, 1]$, and $\Lambda$ is continuously differentiable.
3. (**Small heights**) The limits as $m \to 0$ are as follows. In all three cases small $m > 0$ are admissible.
   - (i) If $f(0) = 0$ and $f'(0) > 0$, then $\Lambda(m) \to \pi/\sqrt{f'(0)}$.
   - (ii) If $f(0) > 0$, then $\Lambda(m) \to 0$.
   - (iii) If $f(0) = f'(0) = 0$ and $f > 0$ on $(0, \delta)$ for some $\delta > 0$, then $\Lambda(m) \to \infty$.
4. (**Monotonicity**) Let $m \in \mathcal{A}$ and $0 < m' < m$.
   - (i) If $f(s)/s$ is strictly decreasing on $(0, m]$, then $m' \in \mathcal{A}$ and $\Lambda(m') < \Lambda(m)$.
   - (ii) If $f(s)/s$ is strictly increasing on $(0, m]$ and $m' \in \mathcal{A}$, then $\Lambda(m') > \Lambda(m)$.
5. (**Other ends**) Let $f(0) \ge 0$, and let $m_0 \in J$, $m_0 > 0$ be a point that is not in $\mathcal{A}$ but is a limit of points of $\mathcal{A}$. Then $\Lambda(m) \to \infty$ as $m \in \mathcal{A}$ tends to $m_0$.
6. (**Scaling and powers**)
   - (i) For $\lambda > 0$ the admissible heights of $\lambda f$ are those of $f$, and its time map is $\Lambda/\sqrt{\lambda}$.
   - (ii) If $p \ge 1$ is real and $f(s) = |s|^{p-1}s$, then $\mathcal{A} = (0, \infty)$, $\Lambda(m) = m^{-(p-1)/2}\Lambda(1)$ and $\Lambda(1) = \sqrt{2(p+1)}\int_0^1 (1 - s^{p+1})^{-1/2}\,ds$. Here $f(s) = s$ for $p = 1$. If $p > 1$, then for every $L > 0$ there is exactly one positive solution, and its maximum is $(\Lambda(1)/L)^{2/(p-1)}$. If $p = 1$, then $\Lambda(1) = \pi$; positive solutions exist only for $L = \pi$, and then every $m\sin x$ with $m > 0$ is one.
:::

## 직관

$x$를 시각으로 읽으면 $u'' = -f(u)$는 퍼텐셜이 $F$인 곳을 구르는 구슬의 [[newtonian-equation-and-energy|뉴턴 방정식]]입니다. 양의 해는 자리 $0$에서 오른쪽으로 쏘아 올린 구슬이 언덕을 오르다 높이 $F(m)$에서 멈추고, 같은 길로 되돌아와 다시 $0$을 지나는 운동입니다. 구간의 길이 $L$은 그 왕복에 걸린 시간입니다.

에너지가 보존되므로 자리 $s$에서의 빠르기는 $\sqrt{2(F(m) - F(s))}$입니다. 거리를 빠르기로 나누어 더하면 편도의 시간이 나오고, 그 두 배가 $\Lambda(m)$입니다. 허용되는 높이의 조건은 구슬이 도중에 걸리지 않는다는 뜻입니다. $s < m$인 어떤 자리의 언덕이 $F(m)$만큼 높으면 구슬은 거기를 넘지 못합니다. $f(m) > 0$은 꼭대기에서 영영 머무르지 않고 미끄러져 돌아온다는 뜻입니다.

그러면 경계값 문제가 함수 하나의 그래프를 읽는 일이 됩니다. 가로축에 높이 $m$, 세로축에 길이 $\Lambda(m)$을 그리고 높이 $L$에 수평선을 그으면, 만나는 점의 수가 양의 해의 수입니다. 그래프가 한 번 꺾이면 길이에 따라 해의 수가 $0$, $1$, $2$로 바뀔 수 있습니다.

(4)의 몫 $f(s)/s$는 구슬을 되돌리는 용수철의 세기에 해당합니다. 용수철이 멀리서 물러지면 크게 흔들릴수록 오래 걸리고, 멀리서 단단해지면 크게 흔들릴수록 빨리 돌아옵니다. 세기가 일정하면 $p = 1$의 경우처럼 걸리는 시간이 높이에 무관합니다.

## 왜 올바른가

해의 유일성을 먼저 적어 둡시다. $f$가 연속미분가능하므로 두 번째 도함수에 대한 방정식을 [[higher-order-equation-as-system|연립으로 바꾼 것]]은 [[continuously-differentiable-maps-are-locally-lipschitz|국소 립시츠]]이고, 한 점에서 값과 미분계수가 같은 두 해는 공통 구간에서 같습니다([[uniqueness-on-an-interval|구간 전체에서의 유일성]]). 이것을 (유일)이라 부릅시다. 또 $f(c) = 0$이면 상수 $c$는 해입니다.

**(1)의 (i).** $u$가 양의 해라 합시다. $f \circ u$는 $[0, L]$에서 연속이므로 $f(u)$를 두 번 적분한 함수와 $-u$의 차는 $(0, L)$에서 이계도함수가 $0$인 연속함수, 곧 일차식입니다. 그래서 $u$는 $[0, L]$에서 두 번 연속미분가능하고 끝점에서도 방정식을 만족합니다. 최댓값 $m > 0$을 처음으로 갖는 점을 $x_0 \in (0, L)$이라 하면 $u'(x_0) = 0$이고, [[newtonian-equation-and-energy|에너지의 보존]](그 (1))에 의해
$$
\tfrac{1}{2}u'(x)^2 + F(u(x)) = F(m) \qquad (\mathrm{E})
$$
입니다. $u$는 $[0, m]$의 값을 모두 가지므로 $0 \le s \le m$에서 $F(s) \le F(m)$입니다.

$f(m) = 0$이면 (유일)에 의해 $u$가 상수 $m$이 되어 $u(0) = 0$에 어긋납니다. $x_0$은 최댓점이라 $-f(m) = u''(x_0) \le 0$이므로 $f(m) > 0$입니다. 이제 $0 \le s < m$이고 $F(s) = F(m)$이라 합시다. $s > 0$이면 $s$는 $[0, m]$의 안쪽에서 $F$가 최댓값을 갖는 점이므로 $f(s) = 0$이고, $u = s$인 점에서 (E)에 의해 $u' = 0$이므로 $u$는 상수 $s$가 되어 모순입니다. $s = 0$이면 (E)에 의해 $u'(0) = 0$입니다. $f(0) = 0$이면 (유일)에 의해 $u = 0$이 되어 모순이고, $f(0) > 0$이면 $u''(0) < 0$이므로 $0$의 오른쪽 가까이에서 $u < 0$이 되어 모순입니다. $f(0) < 0$일 때는 $u'(0) \ne 0$이라는 가정이 바로 이 경우를 막습니다. 따라서 $m \in \mathcal{A}$입니다.

$[0, x_0)$에서는 $u < m$이므로 (E)에 의해 $u' \ne 0$이고, $u'$은 연속이라 부호가 일정합니다. $u(0) = 0 < m = u(x_0)$이므로 $u' > 0$이고 $u'(0) = \sqrt{2F(m)}$입니다. $u(2x_0 - x)$도 방정식을 만족하고 $x_0$에서 값과 미분계수가 $u$와 같으므로, 둘 다 정해지는 곳에서 $u(2x_0 - x) = u(x)$입니다. $2x_0 < L$이면 $u(2x_0) = u(0) = 0$이고, $2x_0 > L$이면 $0 < 2x_0 - L < L$인 점에서 $u(2x_0 - L) = u(L) = 0$입니다. 둘 다 $(0, L)$에서 $u > 0$이라는 데 어긋나므로 $x_0 = L/2$입니다.

$0 \le x < L/2$에서 $u'(x)/\sqrt{2(F(m) - F(u(x)))} = 1$이므로, $0$에서 $x$까지 적분하고 $s = u(x)$로 치환하면
$$
x = \int_0^{u(x)} \frac{ds}{\sqrt{2(F(m) - F(s))}}
$$
입니다. $x \to L/2$로 보내면 $L/2 = \Lambda(m)/2$를 얻습니다.

**(1)의 (ii).** $m \in \mathcal{A}$라 하고 $0 \le s \le m$에서
$$
T(s) = \int_s^m \frac{d\sigma}{\sqrt{2(F(m) - F(\sigma))}}
$$
로 둡시다. 수렴한다는 것은 (2)에서 봅니다. $T$는 연속이고 순감소이며 $T(m) = 0$, $T(0) = \Lambda(m)/2$입니다. 그 역함수 $v : [0, \Lambda(m)/2] \to [0, m]$은 연속이고, $0 < z \le \Lambda(m)/2$에서 [[derivative-of-inverse-function|역함수의 미분]]에 의해
$$
v'(z) = -\sqrt{2(F(m) - F(v(z)))}
$$
입니다. 오른쪽은 음수이고 다시 미분할 수 있어서
$$
v''(z) = \frac{f(v)v'}{\sqrt{2(F(m) - F(v))}} = -f(v(z))
$$
입니다. $z \to 0$이면 $v \to m$, $v' \to 0$, $v'' \to -f(m)$이므로 [[derivative-limit-theorem|도함수의 한쪽 극한과 미분계수]]에 의해 $v'(0) = 0$, $v''(0) = -f(m)$입니다. 그래서 $v(|z|)$는 $|z| \le \Lambda(m)/2$에서 두 번 미분가능하고 방정식을 만족하며, $u(x) = v(|x - \Lambda(m)/2|)$가 바라던 해입니다. $v$가 $0$이 되는 것은 $z = \Lambda(m)/2$일 때뿐이므로 안쪽에서 양수입니다.

최댓값이 $m$인 다른 양의 해 $\tilde{u}$가 $(0, \Lambda(m))$ 위에 있다고 합시다. $f(0) \ge 0$이면 (i)에 의해 $\tilde{u}$의 최댓점도 가운데이고 거기서 미분계수가 $0$이므로 (유일)에 의해 $\tilde{u} = u$입니다. $f(0) < 0$이면 (i)에서 $s = 0$의 경우를 다시 보아야 하는데, 지금은 $m \in \mathcal{A}$라 $F(0) < F(m)$이므로 (E)에서 $\tilde{u}'(0) \ne 0$이고 (i)이 통합니다.

**(2) 매끄러움.** $m \in \mathcal{A}$라 합시다. $f$가 연속이므로 $0 < \delta < m$인 $\delta$가 있어 $[m - \delta, m + \delta] \subseteq J$에서 $f > 0$이고, 거기서 $F$는 순증가입니다. $[0, m - \delta]$에서 $F$의 최댓값은 $F(m)$보다 작으므로, $m$에 충분히 가까운 $m'$에서는 이 최댓값이 $F(m')$보다 작습니다. 그런 $m'$은 허용되므로 $\mathcal{A}$는 열린집합입니다.

$y > 0$이면 $\tau$로 치환하여
$$
F(m) - F(m - my^2) = my^2R(m, y)
$$
이므로 $R(m, y) > 0$이고, $R(m, 0) = f(m) > 0$입니다. $s = m(1 - y^2)$, $ds = -2my\,dy$로 [[change-of-variables-in-improper-integrals|치환]]하면
$$
\begin{aligned}
\Lambda(m) &= \sqrt{2}\int_0^1 \frac{2my\,dy}{\sqrt{my^2R(m, y)}} \\
&= 2\sqrt{2m}\int_0^1 \frac{dy}{\sqrt{R(m, y)}}
\end{aligned}
$$
입니다. $R$는 연속이고([[continuity-of-parameter-integral|매개변수 적분의 연속]]) 양수이므로 오른쪽은 보통의 적분입니다. 왼쪽의 이상적분도 그래서 수렴합니다. $R$를 $m$으로 미분한 것은 적분 안에서 미분한
$$
\int_0^1 f'(m(1 - \tau y^2))(1 - \tau y^2)\,d\tau
$$
이고 연속입니다([[leibniz-integral-rule|라이프니츠 적분 규칙]]). 같은 규칙을 $R^{-1/2}$의 적분에 다시 쓰면 $\Lambda$가 연속미분가능합니다.

**(3) 낮은 높이.** (i)과 (ii)에서는 $f$가 $0$의 오른쪽 가까이에서 양수이고, (iii)에서는 그렇게 가정했습니다. 그래서 $F$가 거기서 순증가이고 작은 $m$은 허용됩니다.

(i) $f(s) = s(f'(0) + o(1))$이므로 $m \to 0$일 때 $y$에 대하여 고르게
$$
\begin{aligned}
\frac{R(m, y)}{m} &\to f'(0)\int_0^1 (1 - \tau y^2)\,d\tau \\
&= f'(0)\Bigl(1 - \frac{y^2}{2}\Bigr)
\end{aligned}
$$
입니다. 오른쪽은 $f'(0)/2$ 이상이므로 극한을 적분 안으로 넣을 수 있고
$$
\begin{aligned}
\Lambda(m) &\to \frac{2\sqrt{2}}{\sqrt{f'(0)}}\int_0^1 \frac{dy}{\sqrt{1 - y^2/2}} \\
&= \frac{4}{\sqrt{f'(0)}}\cdot\frac{\pi}{4} = \frac{\pi}{\sqrt{f'(0)}}
\end{aligned}
$$
입니다. 마지막 적분은 $y = \sqrt{2}\sin\theta$, $0 \le \theta \le \pi/4$로 치환하면 $\sqrt{2}\cdot\pi/4$입니다.

(ii) $m$이 작으면 $R \ge f(0)/2$이므로 $\Lambda(m) \le 4\sqrt{m/f(0)} \to 0$입니다.

(iii) $\varepsilon > 0$이라 합시다. $m$이 작으면 $0 < s \le m$에서 $f(s) \le \varepsilon s$이므로 $R(m, y) \le \varepsilon m$이고 $\Lambda(m) \ge 2\sqrt{2/\varepsilon}$입니다.

**(4) 단조성.** $0 \le y \le 1$, $0 \le \tau \le 1$에서 $\theta = 1 - \tau y^2$로 두면 $\theta \ge 0$이고, $\theta = 0$인 것은 $\tau = y = 1$일 때뿐입니다. 정의에서
$$
\frac{R(m, y)}{m} = \int_0^1 \frac{f(m\theta)}{m\theta}\,\theta\,d\tau
$$
입니다($\theta = 0$인 한 점은 빼고 읽습니다. 피적분함수는 $f(m\theta)/m$이므로 연속입니다).

(i)에서는 $0 < s \le m$일 때 $f(s)/s \ge f(m)/m > 0$이므로 $(0, m]$에서 $f > 0$이고 $m'$은 허용됩니다. $f(m'\theta)/(m'\theta) > f(m\theta)/(m\theta)$이므로 모든 $y$에서 $R(m', y)/m' > R(m, y)/m$이고, (2)의 식을 $\Lambda(m) = 2\sqrt{2}\int_0^1 (R(m, y)/m)^{-1/2}\,dy$로 쓰면 $\Lambda(m') < \Lambda(m)$입니다. (ii)에서는 부등호의 방향이 모두 바뀝니다.

**(5) 그 밖의 끝.** 먼저 $F(s_0) = F(m_0)$, $f(s_0) = 0$인 $s_0 \in [0, m_0]$을 찾습니다. $0 \le s < m_0$이면 $m_0$에 가까운 $m \in \mathcal{A}$에서 $s < m$이므로 $F(s) < F(m)$이고, 극한에서 $F(s) \le F(m_0)$입니다. 마찬가지로 $f(m_0) \ge 0$입니다. $f(m_0) = 0$이면 $s_0 = m_0$으로 둡니다. $f(m_0) > 0$이면 $m_0 \notin \mathcal{A}$이므로 $F(s_0) = F(m_0)$인 $0 \le s_0 < m_0$이 있고, $F$는 $[0, m_0]$에서 $s_0$에서 최댓값을 가집니다. $s_0 > 0$이면 안쪽의 최댓점이라 $f(s_0) = 0$입니다. $s_0 = 0$이면 $f(0) \le 0$이고, 가정 $f(0) \ge 0$과 합하여 $f(0) = 0$입니다.

$K > 0$을 $[0, m_0]$에서 $|f'|$의 한 상계라 하면 $|f(s)| \le K|s - s_0|$이므로 $0 \le s \le m_0$에서
$$
F(m_0) - F(s) \le \tfrac{K}{2}(s - s_0)^2
$$
입니다. $s_0 < m_0$이면 $s_0$의 오른쪽에, $s_0 = m_0$이면 왼쪽에 $0 < \rho < \rho_0$을 잡아 $\rho \le |s - s_0| \le \rho_0$인 구간 $I_\rho$를 $[0, m_0)$ 안에 놓습니다. $\rho_0$은 고정합니다. $m \to m_0$이면 $I_\rho$에서 고르게 $F(m) - F(s) \to F(m_0) - F(s)$이므로, $m_0$에 가까운 $m \in \mathcal{A}$에서
$$
\begin{aligned}
\Lambda(m) &\ge \sqrt{2}\int_{I_\rho} \frac{ds}{\sqrt{F(m) - F(s)}} \\
&\ge \sqrt{2}\int_\rho^{\rho_0} \frac{dr}{\sqrt{K}\,r} \\
&= \sqrt{\tfrac{2}{K}}\,\ln\frac{\rho_0}{\rho}
\end{aligned}
$$
입니다. 둘째 부등식에서는 $F(m) - F(s) \le \frac{K}{2}r^2 + \frac{K}{2}\rho^2 \le Kr^2$을 썼습니다($r = |s - s_0| \ge \rho$). $\rho$를 얼마든지 작게 잡을 수 있으므로 $\Lambda(m) \to \infty$입니다.

**(6) 배율과 거듭제곱.** (i)은 $F$가 $\lambda F$로 바뀌는 것에서 바로 나옵니다. (ii)에서 $p \ge 1$이면 $f$는 $\mathbb{R}$에서 연속미분가능하고 $s \ge 0$에서 $F(s) = s^{p+1}/(p+1)$입니다. $(0, \infty)$에서 $f > 0$이므로 모든 $m > 0$이 허용되고, $s = m\sigma$로 치환하면
$$
\begin{aligned}
&\Lambda(m) = \sqrt{2(p+1)} \\
&\quad \cdot \int_0^1 \frac{m\,d\sigma}{m^{(p+1)/2}\sqrt{1 - \sigma^{p+1}}}
\end{aligned}
$$
입니다. $p > 1$이면 $\Lambda$는 $(0, \infty)$에서 $(0, \infty)$로 가는 순감소 전단사이고, $\Lambda(m) = L$을 풀면 진술의 식이 나옵니다. $p = 1$이면 $\Lambda(1) = 2\int_0^1 (1 - s^2)^{-1/2}\,ds = \pi$입니다.

## 예시와 반례

:::example[길이 5 인 구간의 로지스틱 반응항]
$f(s) = s(1 - s)$입니다. $F(s) = s^2/2 - s^3/3$은 $(0, 1)$에서 순증가이고 $1$보다 큰 $m$에서는 $f(m) < 0$이므로 $\mathcal{A} = (0, 1)$입니다.

$f'(0) = 1$이므로 (3)의 (i)에 의해 $m \to 0$이면 $\Lambda \to \pi$이고, (5)에 의해 $m \to 1$이면 $\Lambda \to \infty$입니다. $f(s)/s = 1 - s$는 순감소이므로 (4)에 의해 $\Lambda$는 순증가입니다. 그래서 $L \le \pi$이면 양의 해가 없고, $L > \pi$이면 정확히 하나입니다.

$L = 5$일 때의 높이를 구해 봅시다. (2)의 $R$를 적분하면
$$
\begin{gathered}
\frac{R(m, y)}{m} = b_1(y) - m\,b_2(y), \\
b_1(y) = 1 - \tfrac{y^2}{2}, \\
b_2(y) = 1 - y^2 + \tfrac{y^4}{3}
\end{gathered}
$$
이고
$$
\Lambda(m) = 2\sqrt{2}\int_0^1 \frac{dy}{\sqrt{b_1(y) - m\,b_2(y)}}
$$
입니다. 피적분함수가 매끄러워서 수치 적분이 쉽습니다. 값은 $\Lambda(0.5) \approx 4.1565$, $\Lambda(0.69) \approx 4.9493$, $\Lambda(0.7) \approx 5.0060$이고, 사이를 좁히면 $m \approx 0.69897$입니다. 끝에서의 기울기는 $\sqrt{2F(m)} \approx 0.5108$입니다.

길이가 $5$인 서식지에서 퍼지며 자라는 생물의 밀도는, 가운데에서도 넓은 땅에서 도달할 값 $1$의 약 $70\%$에 그친다는 뜻입니다.
:::

:::example[세제곱 반응항의 높은 해]
$-u'' = u^3$, $u(0) = u(L) = 0$입니다. (6)에서 $p = 3$이면
$$
\begin{aligned}
\Lambda(1) &= 2\sqrt{2}\int_0^1 \frac{ds}{\sqrt{1 - s^4}} \\
&\approx 3.70815
\end{aligned}
$$
이고 $\Lambda(m) = \Lambda(1)/m$입니다. 모든 길이 $L$에서 양의 해가 하나씩 있고 최댓값은 약 $3.70815/L$입니다. $L = 1$이면 $3.708$, $L = 10$이면 $0.371$입니다. 로지스틱과 반대로 구간이 짧을수록 해가 높습니다. 짧은 구간에서는 확산으로 잃는 양이 많아서, 그만큼 반응이 세지는 높이까지 올라가야 균형이 맞기 때문입니다.
:::

:::counterexample[0 에서 반응항이 음수일 때 빠지는 해]
$f(s) = s - 1$이면 $f(0) = -1 < 0$입니다. $u(x) = 1 - \cos x$는 $(0, 2\pi)$에서 양수이고 $-u'' = -\cos x = u - 1$이며 양 끝에서 $0$입니다. 최댓값은 $2$인데 $F(2) = 0 = F(0)$이므로 $2$는 허용되는 높이가 아닙니다. 이 해는 $u'(0) = 0$이라서 (1)의 (i)이 세지 않습니다.

$m > 2$는 모두 허용되고, 해를 직접 풀면 $u = 1 + (m - 1)\cos(x - L/2)$와
$$
\Lambda(m) = 2\Bigl(\pi - \arccos\frac{1}{m - 1}\Bigr)
$$
를 얻습니다. $m \to 2$이면 $\Lambda(m) \to 2\pi$로 유한합니다. (5)의 결론도 $f(0) < 0$이면 성립하지 않을 수 있다는 뜻입니다. 이런 반응항에서는 $\Lambda(m) = L$의 근을 센 다음 $u'(0) = 0$인 해가 있는지 따로 보아야 합니다.
:::

:::counterexample[높은 언덕을 넘어야 하는 높이]
$f(m) > 0$만 보고 $m$을 허용하면 안 됩니다. $f(s) = s(1 - s)(3 - s)$라 합시다. $F(s) = \frac{3}{2}s^2 - \frac{4}{3}s^3 + \frac{1}{4}s^4$이고 $F(1) = \frac{5}{12}$입니다. $f(3.1) > 0$이지만 $F(3.1) \approx -2.22$로 $F(1)$보다 작습니다. $0$에서 출발한 구슬이 $3.1$에서 멈추려면 더 높은 언덕 $s = 1$을 넘어야 하는데 에너지가 모자랍니다. 그래서 최댓값이 $3.1$인 양의 해는 어떤 길이의 구간에도 없습니다.
:::

## 확인 질문

:::check[로지스틱 반응항에 4 를 곱한 −u″ = 4u(1 − u) 의 양의 해는 길이가 얼마보다 긴 구간에 있습니까?]
(6)의 (i)에 의해 길이 함수가 절반이 됩니다. $\Lambda/2$는 $\pi/2$에서 $\infty$까지 순증가하므로 $L > \pi/2$일 때 정확히 하나 있고, $L \le \pi/2$이면 없습니다. $L = 2.5$이면 최댓값은 $\Lambda(m) = 5$인 $m$, 곧 약 $0.699$입니다.
:::

:::check[f(s) = s + s³ 이면 길이 3 인 구간과 길이 4 인 구간에 양의 해가 몇 개씩 있습니까?]
모든 $m > 0$이 허용됩니다. $f(s)/s = 1 + s^2$은 순증가이므로 $\Lambda$는 순감소이고, $m \to 0$일 때의 극한은 $\pi$입니다. 그래서 모든 $m$에서 $\Lambda(m) < \pi$이고 길이 $4$에는 해가 없습니다. 또 $f(s) \ge s^3$이므로 $R$가 커져서 $\Lambda(m)$은 $s^3$의 길이 함수 $\Lambda_3(m) \approx 3.708/m$ 이하이고, $m \to \infty$이면 $0$으로 갑니다. $3 < \pi$이므로 길이 $3$에는 해가 정확히 하나 있습니다.
:::
