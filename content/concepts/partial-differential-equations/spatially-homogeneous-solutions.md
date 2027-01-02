---
title: 자리에 관계없는 해와 그것이 만드는 장벽
title_en: Spatially Homogeneous Solutions as Barriers
aliases: [공간적으로 균일한 해, 자리에 관계없는 해, 반응확산 방정식의 상미분방정식 장벽, 상수 처음 값의 해, 앨런–칸 방정식의 균일한 해, spatially homogeneous solution, ODE barrier, kinetic equation]
kind: theorem
field: partial-differential-equations
msc: ["35K57", "35B51", "35B40"]
level: grad
summary: "처음 값이 상수인 반응확산 방정식의 유계인 해는 공간을 지운 방정식 y′ = f(y) 의 해뿐이다. 로지스틱, 앨런–칸, 거듭제곱 반응항에서 그 식을 적고, 처음 값이 두 상수 사이에 있는 해를 이것으로 위아래에서 가둔다. 처음 값이 0 에서 떨어져 있으면 해는 고르게 평형점으로 가지만, 하한이 0 이면 이 방법은 아무것도 주지 않을 수 있다."
requires: [reaction-diffusion-equation, comparison-for-semilinear-heat-equations, types-of-scalar-reaction-terms, autonomous-scalar-equation, equilibrium-and-stability, logistic-growth-equation, derivative-rules, exponential-function, laws-of-exponential-function, square-root-exists, real-power, absolute-value, interval, limit-at-infinity, limits-of-exponential-logarithm-and-powers, upper-bound-and-supremum, mean-value-theorem, heat-kernel-on-rn, heat-equation-in-n-variables]
proof: full
sources:
  - ref: li-quan-xu-strang-splitting-allen-cahn
    loc: "2절 2.1 The maximum principle, 식 (2.1)–(2.4) (pp.6–7)"
    checked: original
    note: "(2)의 (ii)의 식은 출처의 식 (2.2)이다. 출처는 확산을 뺀 방정식을 한 걸음 푸는 데 이 식을 쓰고, 값의 크기가 처음의 크기와 1 가운데 큰 것을 넘지 않는다는 식 (2.4)를 얻는다. 예시 '앨런–칸 방정식의 값은 1 과 −1 쪽으로 눌린다'는 같은 식으로 해의 크기를 누른다. (1), (3)–(6)과 모든 증명은 이 사이트에서 썼다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "5.6.3절 Example: Logistic growth (p.464)"
    checked: original
    note: "출처는 상수를 없앤 로지스틱 방정식에서 처음 값이 0.1 인 해를 적는다. (2)의 (i)에서 a = 0.1 로 둔 것과 같다."
  - ref: meglioli-punzo-semigroup-criteria
    loc: "3.1절 식 (3.2) (p.13), Theorem 3.3 과 Remark 3.4 (p.14)"
    checked: original
    note: "출처의 식 (3.2)의 J(a) 는 1/f 의 a 에서 ∞ 까지의 적분이고, f 가 거듭제곱이면 (2)의 (iii)의 T_a 와 같다. Theorem 3.3 은 확산만 시킨 처음 값의 크기를 이 시간에 넣어 폭발 시각을 위에서 누른다. (3)의 (ii)는 처음 값의 하한을 넣는 경우에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $f : \mathbb{R} \to \mathbb{R}$는 [[comparison-for-semilinear-heat-equations|반응항이 있는 방정식의 비교 원리]]의 뜻으로 국소 립시츠인 함수이다. $0 < T < \infty$일 때, $u : \mathbb{R}^n \times [0, T] \to \mathbb{R}$가 **처음 값이 $u_0$인 유계인 해**라는 것을 이 항목에서 다음 뜻으로 쓴다. $u$는 연속이고 유계이며, $\mathbb{R}^n \times (0, T)$에서 [[reaction-diffusion-equation|반응확산 방정식]]
$$
\partial_tu = \operatorname{lap} u + f(u)
$$
의 해이고, 모든 $x$에서 $u(x, 0) = u_0(x)$이다. $u : \mathbb{R}^n \times [0, \infty) \to \mathbb{R}$가 그렇다는 것은 모든 $T > 0$에서 $\mathbb{R}^n \times [0, T]$로 제한한 것이 그럴 때이다. 그런 해가 있다는 것은 (1)과 (2)의 경우 말고는 주장하지 않는다.

실수 $a$에 대하여 $y_a$를 $y' = f(y)$, $y(0) = a$의 최대 해라 하자([[equilibrium-and-stability|평형점과 점근 안정]]의 (4)). $y_a$가 정해지는 $0$ 이상인 $t$의 상한을 $T_a$라 한다. $0 < T_a \le \infty$이고, $y_a$는 $0 \le t < T_a$에서 정해진다.

1. (**처음 값이 상수인 해**) $a \in \mathbb{R}$이고 $0 < T < T_a$라 하자. $u(x, t) = y_a(t)$는 $\mathbb{R}^n \times [0, T]$에서 처음 값이 상수 $a$인 유계인 해이고, 그런 해는 이것뿐이다.
2. (**세 식**) $t \ge 0$이다.
   - (i) $f(s) = s(1 - s)$이고 $a \ge 0$이면 $T_a = \infty$이고 $y_a(t) = \dfrac{ae^t}{1 - a + ae^t}$이다.
   - (ii) $f(s) = s - s^3$이면 모든 실수 $a$에서 $T_a = \infty$이고 $y_a(t) = \dfrac{ae^t}{\sqrt{1 + a^2(e^{2t} - 1)}}$이다.
   - (iii) $p > 1$이 실수이고 $f(s) = |s|^{p - 1}s$(단 $f(0) = 0$)이면, $a > 0$에서 $T_a = \dfrac{a^{1 - p}}{p - 1}$이고 $0 \le t < T_a$에서
     $$
     \begin{aligned}
     &y_a(t) \\
     &\ = \bigl(a^{1 - p} - (p - 1)t\bigr)^{-\frac{1}{p - 1}}
     \end{aligned}
     $$
     이다. $t$가 $T_a$로 가면 $y_a(t)$는 한없이 커진다.
3. (**위아래의 장벽**) $u$가 $\mathbb{R}^n \times [0, T]$에서 처음 값이 $u_0$인 유계인 해이고 $m$, $M$이 실수라 하자.
   - (i) 모든 $x$에서 $m \le u_0(x)$이면 $0 \le t \le T$, $t < T_m$인 모든 $t$와 모든 $x$에서 $y_m(t) \le u(x, t)$이다. 모든 $x$에서 $u_0(x) \le M$이면 $t < T_M$에서 $u(x, t) \le y_M(t)$이다.
   - (ii) 모든 $x$에서 $m \le u_0(x)$이고, $T_m < \infty$이며 $t$가 $T_m$으로 갈 때 $y_m(t)$가 $\infty$로 발산하면 $T < T_m$이다.
4. (**평형점으로 고르게 간다**) $m \le c \le M$이고 $f(c) = 0$이며, $m \le s < c$에서 $f(s) > 0$, $c < s \le M$에서 $f(s) < 0$이라 하자. $u$가 $\mathbb{R}^n \times [0, \infty)$에서 처음 값이 $u_0$인 유계인 해이고 모든 $x$에서 $m \le u_0(x) \le M$이면, $T_m = T_M = \infty$이고
   $$
   \begin{aligned}
   &\sup_{x \in \mathbb{R}^n} |u(x, t) - c| \\
   &\ \le \max\{c - y_m(t),\ y_M(t) - c\}
   \end{aligned}
   $$
   이며 오른쪽은 $t$가 $\infty$로 갈 때 $0$으로 간다. 특히 $f(1) = 0$이고 $0 < m \le 1$이며 $m \le s < 1$에서 $f(s) > 0$이면, $m \le u_0 \le 1$인 해는 고르게 $1$로 간다.
5. (**하한이 평형점이면 장벽은 움직이지 않는다**) $f(0) = 0$이고 $u_0 \ge 0$이며 $u_0$의 하한이 $0$이면, (3)의 (i)의 아래쪽 장벽 가운데 가장 좋은 것은 $y_0 = 0$이다. 그래도 해는 커질 수 있다. $f(s) = s$이고 $H$가 [[heat-kernel-on-rn|ℝⁿ 의 열핵]]이면 $u(x, t) = e^tH(x, 1 + t)$는 $\mathbb{R}^n \times [0, \infty)$에서 처음 값의 하한이 $0$인 유계인 해이다. 모든 $x$에서 $u(x, t)$는 $t$가 $\infty$로 갈 때 $\infty$로 발산하고, 모든 $t$에서 $u(\cdot, t)$의 하한은 $0$이다.
6. (**구간에서만 주어진 반응항**) $\alpha < \beta$이고 $h : [\alpha, \beta] \to \mathbb{R}$가 립시츠라 하자. $s < \alpha$에서 $f(s) = h(\alpha)$, $\alpha \le s \le \beta$에서 $f(s) = h(s)$, $s > \beta$에서 $f(s) = h(\beta)$로 둔 $f : \mathbb{R} \to \mathbb{R}$는 립시츠이다. $h(\alpha) \ge 0 \ge h(\beta)$이고 모든 $x$에서 $\alpha \le u_0(x) \le \beta$이면, 이 $f$에 대한 처음 값이 $u_0$인 유계인 해의 값은 모두 $[\alpha, \beta]$에 든다. 그래서 이 해는 $h$를 반응항으로 하는 방정식의 해이다.
:::

:::english
Let $n$ be a natural number and let $f : \mathbb{R} \to \mathbb{R}$ be locally Lipschitz in the sense of the entry on comparison for semilinear heat equations. For $0 < T < \infty$ we say in this entry that $u : \mathbb{R}^n \times [0, T] \to \mathbb{R}$ is a **bounded solution with initial value $u_0$** if $u$ is continuous and bounded, solves the reaction–diffusion equation $\partial_tu = \operatorname{lap} u + f(u)$ on $\mathbb{R}^n \times (0, T)$, and $u(x, 0) = u_0(x)$ for all $x$. For $u : \mathbb{R}^n \times [0, \infty) \to \mathbb{R}$ this means that the restriction to $\mathbb{R}^n \times [0, T]$ has this property for every $T > 0$. Existence of such solutions is not claimed except in (1) and (2).

For real $a$ let $y_a$ be the maximal solution of $y' = f(y)$, $y(0) = a$. Let $T_a$ be the supremum of the $t \ge 0$ at which $y_a$ is defined. Then $0 < T_a \le \infty$, and $y_a$ is defined for $0 \le t < T_a$.

1. (Constant initial value) Let $a \in \mathbb{R}$ and $0 < T < T_a$. Then $u(x, t) = y_a(t)$ is a bounded solution on $\mathbb{R}^n \times [0, T]$ with constant initial value $a$, and it is the only one.
2. (Three formulas) Let $t \ge 0$.
   - (i) If $f(s) = s(1 - s)$ and $a \ge 0$, then $T_a = \infty$ and $y_a(t) = ae^t/(1 - a + ae^t)$.
   - (ii) If $f(s) = s - s^3$, then $T_a = \infty$ and $y_a(t) = ae^t/\sqrt{1 + a^2(e^{2t} - 1)}$ for every real $a$.
   - (iii) If $p > 1$ is real and $f(s) = |s|^{p - 1}s$ (with $f(0) = 0$), then for $a > 0$ we have $T_a = a^{1 - p}/(p - 1)$ and $y_a(t) = \bigl(a^{1 - p} - (p - 1)t\bigr)^{-1/(p - 1)}$ for $0 \le t < T_a$. As $t$ tends to $T_a$, $y_a(t)$ grows without bound.
3. (Barriers from below and above) Let $u$ be a bounded solution on $\mathbb{R}^n \times [0, T]$ with initial value $u_0$, and let $m$, $M$ be real.
   - (i) If $m \le u_0(x)$ for all $x$, then $y_m(t) \le u(x, t)$ for all $x$ and all $t$ with $0 \le t \le T$, $t < T_m$. If $u_0(x) \le M$ for all $x$, then $u(x, t) \le y_M(t)$ for $t < T_M$.
   - (ii) If $m \le u_0(x)$ for all $x$, $T_m < \infty$ and $y_m(t)$ diverges to $\infty$ as $t$ tends to $T_m$, then $T < T_m$.
4. (Uniform convergence to an equilibrium) Let $m \le c \le M$, $f(c) = 0$, $f(s) > 0$ for $m \le s < c$ and $f(s) < 0$ for $c < s \le M$. If $u$ is a bounded solution on $\mathbb{R}^n \times [0, \infty)$ with initial value $u_0$ and $m \le u_0(x) \le M$ for all $x$, then $T_m = T_M = \infty$, $\sup_x |u(x, t) - c| \le \max\{c - y_m(t),\ y_M(t) - c\}$, and the right-hand side tends to $0$ as $t$ tends to $\infty$. In particular, if $f(1) = 0$, $0 < m \le 1$ and $f(s) > 0$ for $m \le s < 1$, then a solution with $m \le u_0 \le 1$ tends to $1$ uniformly.
5. (A barrier that starts at an equilibrium does not move) If $f(0) = 0$, $u_0 \ge 0$ and the infimum of $u_0$ is $0$, then the best of the lower barriers in (3)(i) is $y_0 = 0$. The solution may still grow. If $f(s) = s$ and $H$ is the heat kernel on $\mathbb{R}^n$, then $u(x, t) = e^tH(x, 1 + t)$ is a bounded solution on $\mathbb{R}^n \times [0, \infty)$ whose initial value has infimum $0$. For every $x$, $u(x, t)$ diverges to $\infty$ as $t$ tends to $\infty$, and for every $t$ the infimum of $u(\cdot, t)$ is $0$.
6. (Reaction terms given only on an interval) Let $\alpha < \beta$ and let $h : [\alpha, \beta] \to \mathbb{R}$ be Lipschitz. The function $f : \mathbb{R} \to \mathbb{R}$ with $f(s) = h(\alpha)$ for $s < \alpha$, $f(s) = h(s)$ for $\alpha \le s \le \beta$ and $f(s) = h(\beta)$ for $s > \beta$ is Lipschitz. If $h(\alpha) \ge 0 \ge h(\beta)$ and $\alpha \le u_0(x) \le \beta$ for all $x$, then all values of a bounded solution for this $f$ with initial value $u_0$ lie in $[\alpha, \beta]$. Hence it solves the equation with reaction term $h$.
:::

## 직관

처음에 들판 어디에서나 밀도가 똑같다면, 퍼질 것이 없습니다. 어디로 가도 같은 값이기 때문입니다. 그래서 확산항은 처음부터 끝까지 $0$이고 자리마다 같은 상미분방정식을 따릅니다. 이런 해는 방정식을 모두 풀지 않고도 식으로 적을 수 있는 드문 해입니다.

더 중요한 쓰임은 자로 쓰는 것입니다. 처음 밀도가 어디에서나 $m$ 이상이면, 실제의 개체군은 밀도가 똑같이 $m$인 가상의 개체군보다 늘 많습니다. 가상의 개체군이 가득 차는 데 걸리는 시간이면 실제의 것도 찹니다. 공간의 모양은 묻지 않습니다.

이 자에는 약점이 있습니다. 처음에 비어 있는 곳이 조금이라도 있거나 멀리 갈수록 $0$에 가까워지면 쓸 수 있는 $m$은 $0$뿐이고, $0$에서 출발한 가상의 개체군은 영원히 $0$입니다. 한곳에 풀어 놓은 동물이 퍼져 가는 문제가 바로 그런 경우여서, 거기에는 움직이는 자가 필요합니다.

## 증명

:::idea
자리에 관계없는 함수를 비교 원리의 상대로 씁니다. (4)는 상미분방정식의 해가 평형점으로 간다는 것을 그대로 옮긴 것입니다.
:::

:::hint
(3)의 (ii)에서 $T \ge T_m$이라고 가정하면 $u$가 유계라는 것과 무엇이 어긋나나요?
:::

:::proof
**준비.** $f$는 국소 립시츠이므로 연속이고, $a < b$이면 $[a, b]$ 위에서 립시츠이다. 따라서 [[equilibrium-and-stability|평형점과 점근 안정]]의 (4)에서 $J = \mathbb{R}$, $g = f$로 둘 수 있고, $0$은 $y_a$의 최대 구간의 끝점이 아니므로 $T_a > 0$이다. 이 항목의 유계인 해는 [[comparison-for-semilinear-heat-equations|반응항이 있는 방정식의 비교 원리]]의 (나)의 경우의 $u$의 조건을 만족하고 그 항목의 기호로 $\mathsf{N}u = 0$이다($g = f$).

**1의 증명.** $y_a$는 $[0, T]$에서 연속이고 $[0, T]$가 콤팩트이므로 $u(x, t) = y_a(t)$는 연속이고 유계이다. 반응확산 방정식의 (3)의 (i)에 의해 $\mathbb{R}^n \times (0, T)$에서 해이다. 유일성은 비교 원리의 (1)의 둘째 문장이다.

**2의 증명.** 식이 방정식과 $y(0) = a$를 만족하는지 보면 된다. 최대 해는 하나뿐이므로 그것이 $y_a$이다. (i) $D = 1 - a + ae^t = 1 + a(e^t - 1) \ge 1$이고 $y = ae^t/D$이면
$$
\begin{aligned}
y' &= \frac{ae^t}{D} - \frac{(ae^t)^2}{D^2} = y - y^2
\end{aligned}
$$
이다. (ii) $D = 1 + a^2(e^{2t} - 1) \ge 1$이고 $D' = 2a^2e^{2t}$이므로 $y = ae^tD^{-1/2}$이면
$$
\begin{aligned}
y' &= y - \frac{1}{2}\,y\,\frac{D'}{D} \\
&= y - y\,\frac{a^2e^{2t}}{D} = y - y^3
\end{aligned}
$$
이다. (iii) $s \ne 0$에서 $f$는 미분가능하고 $f'(s) = p|s|^{p - 1}$이며, $|f(s)/s| = |s|^{p - 1}$이므로 $f'(0) = 0$이다. $|s| \le R$에서 $|f'(s)| \le pR^{p - 1}$이므로 [[mean-value-theorem|평균값 정리]]에 의해 $f$는 국소 립시츠이다. $D = a^{1 - p} - (p - 1)t$는 $0 \le t < a^{1 - p}/(p - 1)$에서 양수이고, $y = D^{-1/(p - 1)}$이면
$$
\begin{aligned}
y' &= -\frac{1}{p - 1}D^{-\frac{1}{p - 1} - 1} \cdot \bigl(-(p - 1)\bigr) \\
&= D^{-\frac{p}{p - 1}} = y^p
\end{aligned}
$$
이다. $y(0) = (a^{1 - p})^{-1/(p - 1)} = a$이다. $t$가 $a^{1 - p}/(p - 1)$로 가면 $D$는 $0$으로 가고 $y$는 한없이 커지므로, 최대 해는 그 시각에서 정해지지 않는다.

**3의 증명.** (i) $0 < S \le T$이고 $S < T_m$이면 $y_m$은 $[0, S]$에서 연속이고 $(0, S)$에서 $y_m' = f(y_m)$이며 모든 $x$에서 $y_m(0) = m \le u(x, 0)$이다. 비교 원리의 (2)를 $[0, S]$에서 쓰면 $y_m(t) \le u(x, t)$이다. 이런 $S$를 모두 쓰면 된다. 위쪽도 같다. (ii) $T \ge T_m$이라 하자. (i)에 의해 $0 \le t < T_m$에서 $u(0, t) \ge y_m(t)$인데, 오른쪽은 한없이 커지므로 $u$가 유계라는 것에 어긋난다.

**4의 증명.** $m = c$이면 $y_m = c$이고 $T_m = \infty$이다. $m < c$이면 $c$는 $m$보다 큰 $f$의 근 가운데 가장 작은 것이므로 [[autonomous-scalar-equation|한 변수 자율 방정식]]의 (2)에 의해 $T_m = \infty$, $m \le y_m(t) < c$이고 $y_m(t)$는 $c$로 수렴한다. 같은 항목의 (4)의 (i)에 의해 $M > c$이면 $T_M = \infty$, $c < y_M(t) \le M$이고 $y_M(t)$는 $c$로 수렴하며, $M = c$이면 $y_M = c$이다. (3)에 의해 $y_m(t) \le u(x, t) \le y_M(t)$이므로
$$
\begin{aligned}
-(c - y_m(t)) &\le u(x, t) - c \\
&\le y_M(t) - c
\end{aligned}
$$
이다. 마지막 문장은 $c = M = 1$인 경우이다.

**5의 증명.** $m \le u_0(x)$가 모든 $x$에서 성립하는 것은 $m \le 0$일 때이다. $m \le 0$이면 한 변수 자율 방정식의 (1)에 의해 $y_m(t) \le y_0(t)$이고, $f(0) = 0$이므로 $y_0 = 0$이다.

ℝⁿ 의 열핵의 (1)에 의해 $H(x, 1 + t)$는 $t > -1$에서 열방정식의 해이므로 $u = e^tH(x, 1 + t)$는 $\partial_tu = u + \operatorname{lap} u$를 만족한다.
$$
\begin{aligned}
u(x, t) &= \frac{e^t}{(4\pi(1 + t))^{n/2}} \\
&\quad \cdot \exp\Bigl(-\frac{\lVert x \rVert^2}{4(1 + t)}\Bigr)
\end{aligned}
$$
는 연속이고 $0 \le t \le T$에서 $0 < u \le e^T$이므로 유계인 해이다. $x$를 정하고 $t$를 $\infty$로 보내면 지수함수의 인수는 $1$로 가고 $e^t/(4\pi(1 + t))^{n/2}$은 $\infty$로 발산한다([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)). $t$를 정하고 $\lVert x \rVert$를 키우면 $u$는 $0$으로 가고 값은 모두 양수이므로 하한은 $0$이다.

**6의 증명.** $\pi(s)$를 $s$에서 가장 가까운 $[\alpha, \beta]$의 점이라 하면, 곧 $s < \alpha$이면 $\alpha$, $s > \beta$이면 $\beta$, 나머지에서는 $s$라 하면 $|\pi(s) - \pi(s')| \le |s - s'|$이고 $f = h \circ \pi$이므로 $f$는 립시츠이다. $f(\alpha) = h(\alpha) \ge 0 \ge h(\beta) = f(\beta)$이므로 비교 원리의 (3)에 의해 값은 $[\alpha, \beta]$에 들고, 거기에서 $f = h$이다.
:::

## 예시와 반례

:::example[가득 차기까지의 시간]
$f(s) = s(1 - s)$이고 처음 밀도가 어디에서나 $\frac{1}{100}$ 이상 $1$ 이하라 합시다. (2)의 (i)에서
$$
\begin{aligned}
1 - y_m(t) &= \frac{1 - m}{1 - m + me^t} \\
&\le \frac{1 - m}{m}e^{-t}
\end{aligned}
$$
이고 $m = \frac{1}{100}$이면 오른쪽은 $99e^{-t}$입니다. $t = \ln 9900$, 곧 약 $9.2$이면 이것이 $\frac{1}{100}$이므로, 그 뒤에는 어느 자리에서나 밀도가 $0.99$ 이상입니다. 들판의 모양도 처음의 얼룩덜룩함도 쓰지 않았습니다.
:::

:::example[문턱의 어느 쪽에 있는지로 갈리는 쌍안정 방정식]
$f(s) = s(1 - s)(s - a)$, $0 < a < 1$은 문턱이 $a$인 쌍안정형입니다([[types-of-scalar-reaction-terms|반응항의 세 종류]]의 (2)). 처음 값이 $0$ 이상이고 $a$보다 작은 어떤 $M$ 이하이면 (4)에서 $c = 0$, $m = 0$으로 두어 해가 고르게 $0$으로 갑니다. 처음 값이 $a$보다 큰 어떤 $m$ 이상이고 $1$ 이하이면 $c = 1$, $M = 1$로 두어 고르게 $1$로 갑니다. 처음 값이 문턱을 걸쳐 있으면 두 장벽은 $0$과 $1$로 갈라지고, (3)은 그 사이라는 것밖에 말해 주지 않습니다.
:::

:::example[앨런–칸 방정식의 값은 1 과 −1 쪽으로 눌린다]
$f(s) = s - s^3$이고 $|u_0| \le M$이며 $M > 1$이라 합시다. $y_{-M} = -y_M$이므로 (3)에 의해
$$
\begin{aligned}
|u(x, t)| &\le \frac{Me^t}{\sqrt{1 + M^2(e^{2t} - 1)}}
\end{aligned}
$$
입니다. 오른쪽의 분자와 분모를 $Me^t$으로 나누면 $\bigl(1 - (1 - M^{-2})e^{-2t}\bigr)^{-1/2}$이고, $t$가 커지면 $1$로 내려갑니다. 처음 값이 $0$보다 큰 $m$ 이상이면 (4)에서 $c = 1$로 두어 해가 고르게 $1$로 갑니다. 처음 값의 부호가 섞여 있으면 자리에 관계없는 해만으로는 어느 쪽으로 가는지 알 수 없습니다.
:::

:::counterexample[유계라는 조건을 빼면 처음 값이 상수여도 해가 하나가 아닐 수 있다]
$n = 1$이고 $f(s) = 0$이라 합시다. 처음 값이 $0$인 유계인 해는 영함수뿐이지만, 열방정식에는 처음 값이 $0$이고 영함수가 아닌 해가 있습니다. 그런 해는 멀리에서 아주 빠르게 커지므로 이 항목의 유계인 해가 아닙니다. 그런 해까지 넣으면 (1)의 유일성과 (3)의 장벽은 성립하지 않습니다.
:::

## 확인 질문

:::check[처음 값이 어디에서나 1 이면 (4)는 무엇을 말하는가? 처음 값이 어디에서나 0 이면 어떤가?]
로지스틱 반응항에서 처음 값이 $1$이면 $m = c = M = 1$이고 오른쪽은 늘 $0$이므로 $u = 1$입니다. 처음 값이 $0$이면 $u = 0$입니다. $c = 1$로 두려면 $m \le 0$이어야 하는데 $f(0) = 0$이어서 (4)의 가정이 깨집니다. $c = 0$, $m = M = 0$으로 두면 $u = 0$을 얻습니다.
:::

:::check[f(s) = s² 이고 어디에서나 u₀ ≥ 1/5 이면 유계인 해는 얼마나 오래 있을 수 있는가?]
$s \ge 0$에서 $s^2 = |s|s$이고 해는 $y_0 = 0$ 이상이므로 (2)의 (iii)을 $p = 2$, $a = \frac{1}{5}$로 쓸 수 있습니다. $T_a = 5$이므로 (3)의 (ii)에 의해 $\mathbb{R}^n \times [0, T]$에서 유계인 해가 있으면 $T < 5$입니다. 처음 값이 더 큰 곳이 있으면 더 일찍 끝날 수도 있습니다.
:::
