---
title: 원판의 푸아송 핵
title_en: Poisson Kernel of the Disc
aliases: [푸아송 핵, Poisson kernel]
kind: theorem
field: partial-differential-equations
msc: ["31A10", "35J05", "42A16"]
level: undergrad
summary: "0 ≤ r < 1 에서 𝔭_r(θ) = (1 − r²)/(1 − 2r cos θ + r²) 로 원판의 푸아송 핵을 정의한다. 이 핵이 양수이고 한 주기의 적분이 2π 이며, r 이 1 에 가까워지면 0 에서 떨어진 곳에서 고르게 작아진다는 것을 보인다. 코사인의 급수로 펼친 식과, 원판의 점과 원 위의 점의 거리로 쓴 식을 얻고, 뒤의 식이 원판의 점에 대하여 조화함수라는 것을 증명한다."
requires: [real-function-space, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, continuous-function, continuity-of-sum-and-product, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, derivatives-of-cosine-and-sine, chain-rule, geometric-sequence-limit, finite-sum-of-reals, sum-of-a-series, periodic-function, riemann-integral, continuous-implies-integrable, linearity-of-the-integral, fundamental-theorem-of-calculus-first-form, uniform-convergence-and-integral, circle-curve, partial-derivative, second-partial-derivatives, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, mean-value-property-of-harmonic-functions]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "4.10.3소절 Poisson kernel (pp.269–271); 4.10.4소절 Exercises, Exercise 4.10.5 (p.272)"
    checked: original
    note: "출처는 급수해의 계수에 적분을 넣어 핵 P(r, θ, α) = 1 + 2Σ rⁿ cos n(θ − α) 를 얻고, 복소 지수함수의 등비급수로 (1 − r²)/(1 − 2r cos(θ − α) + r²) 를 계산한다. 이 항목의 𝔭_r(θ − α) 가 출처의 P(r, θ, α) 이고, 1/(2π) 를 핵 밖에 두는 것도 같다. 출처는 핵에 1/(2π) 를 넣어 적기도 한다고 덧붙인다. (2)의 급수는 출처의 순서와 거꾸로 닫힌 식에서 시작해 부분합에 분모를 곱하는 셈으로 증명한다. 출처는 분모가 두 점 사이의 거리의 제곱이라는 것도 설명하며 이것이 (5)의 R = 1 인 경우이다. Exercise 4.10.5 는 r = 1/2, θ = 0 일 때의 핵의 그래프를 그리게 하고, 예시 'r = 1/2 일 때의 값과 적분'이 같은 r 을 쓴다. 그 b)는 r 이 1 에 가까워질 때 그래프가 어떻게 되는지를 묻고, (4)가 그 답의 한 부분이다."
  - ref: lebl-guide-complex-analysis
    loc: "7.2.1소절 The Dirichlet problem in a disc and the Poisson kernel, 핵의 정의 (p.171), Proposition 7.2.2 (pp.171–172); 7.2.3소절 Harnack's inequality, Theorem 7.2.7 의 증명 (p.180)"
    checked: original
    note: "출처의 핵 P_r(θ) 는 1/(2π) 를 품고 있어서 이 항목의 𝔭_r(θ) 를 2π 로 나눈 것이다. 그래서 출처의 핵의 적분은 1 이고 이 항목의 핵의 적분은 2π 이다. Proposition 7.2.2 의 (i), (ii), (iii)이 (1)의 양수라는 것, (3), (4)에 해당한다. 출처는 (ii)를 코시 적분 공식으로 증명하고 (iii)을 감소하는 함수의 끝값으로 증명한다. (1)의 두 부등식은 Theorem 7.2.7 의 증명 안에 나온다. 출처는 핵을 (1 + z)/(1 − z) 의 실수부로 보아 조화함수임을 얻고, 이 항목의 (6)은 이계 편도함수를 직접 셈한다."
  - ref: dionne-partial-differential-equations
    loc: "Dirichlet Problem in a Ball 소절, laplace.tex:2657–2698 (공의 푸아송 핵), laplace.tex:2776–2856 (핵의 적분과 어림)"
    checked: original
    note: "출처는 ℝⁿ 의 단위 공에서 핵을 (1 − ‖x‖²)/(ω_n‖x − y‖ⁿ) 으로 적는다(ω_n 은 단위 구면의 넓이). n = 2 이면 ω_2 = 2π 이므로 (5)의 R = 1 인 식을 2π 로 나눈 것이다. 보조정리는 핵의 적분이 1 이라는 것과, 한 점의 둘레를 뺀 곳의 적분이 0 으로 간다는 것을 진술한다. 보조정리의 진술에는 r → 0 이라고 적혀 있지만 증명은 r 을 1 에 가깝게 잡는다. 적분이 1 이라는 증명은 평균값 성질과 대칭으로 한다."
  - ref: mathlib4-harmonic-functions
    loc: "Complex/Poisson.lean:54 (poissonKernel), Complex/Poisson.lean:105 (re_herglotzRieszKernel_le), Complex/Poisson.lean:138 (le_re_herglotzRieszKernel)"
    checked: original
    note: "출처의 poissonKernel 은 (‖z − c‖² − ‖w − c‖²)/‖(z − c) − (w − c)‖² 로 정의되며 1/(2π) 를 넣지 않는다. c 를 중심, w 를 원판의 점, z 를 원 위의 점으로 읽으면 (5)의 식이다. 105행과 138행의 정리는 원 위의 z 와 원판 안의 w 에서 이 값의 위와 아래의 어림이고, (1)의 부등식에 해당한다."
  - ref: beck-first-course-complex-analysis
    loc: "Integration 장의 연습문제 ex_poissonkernel, source/exercises-chap4.ptx:722–740"
    checked: original
    note: "0 < r < 1 에서 [0, 2π] 위의 적분을 2π 로 나눈 것이 1 임을 보이게 하는 연습문제이고 (3)에 해당한다. 출처의 P_r 은 𝔭_r 과 같은 함수이다."
  - ref: laugesen-harmonic-analysis
    loc: "2장의 Example 2.4 (p.18)"
    checked: original
    note: "코사인의 급수와 닫힌 식을 함께 적고 (2)의 등식을 두 등비급수의 합으로 얻는다. 핵이 양수라는 것과 0 에서 떨어진 곳에서 고르게 0 으로 간다는 것도 적는데, 뒤의 어림은 분모의 cos t 를 cos δ 로 바꾼 것이어서 (4)와 다르다. 출처의 P_r 은 𝔭_r 과 같은 함수이다."
  - ref: arcozzi-functional-analysis
    loc: "1.4절 Basic theory of harmonic functions, (vii) (pp.19–20), (viii)의 증명 (pp.20–21)"
    checked: original
    note: "출처의 핵은 1/(2π) 를 품은 (r² − |z|²)/|re^{it} − z|² 이고 중심이 원점인 원판의 것이다. 핵이 양수이고 조화이며 적분이 1 이고 떨어진 곳에서 0 으로 간다는 세 성질을 (viii)의 증명에서 보인다. 조화라는 것은 급수에서 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
코사인과 사인은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]], 주기함수는 [[periodic-function|주기함수]], 적분은 [[riemann-integral|리만 적분]]의 것이다. 급수의 합의 기호는 [[sum-of-a-series|급수의 합의 기호]]의 것이고, 실수의 거듭제곱에서 $r^0 = 1$이다($r = 0$에서도 그렇다).

**원판의 푸아송 핵.** $r$이 $0 \le r < 1$인 실수라 하자. 모든 실수 $\theta$에서
$$
\begin{aligned}
&1 - 2r\cos\theta + r^2 \\
&\quad = (1 - r)^2 + 2r(1 - \cos\theta) \\
&\quad \ge (1 - r)^2 > 0
\end{aligned}
$$
이므로
$$
\mathfrak{p}_r(\theta) = \frac{1 - r^2}{1 - 2r\cos\theta + r^2}
$$
으로 함수 $\mathfrak{p}_r : \mathbb{R} \to \mathbb{R}$를 정할 수 있다. 이 함수들을 **원판의 푸아송 핵**(Poisson kernel)이라 한다. $1/(2\pi)$은 핵에 넣지 않고 적분의 앞에 쓴다.

다음이 성립한다. $r$은 $0 \le r < 1$인 실수이고 $\theta$는 실수이다.

1. (기본 성질) $\mathfrak{p}_r$는 연속이고 $2\pi$-주기이며 $\mathfrak{p}_r(-\theta) = \mathfrak{p}_r(\theta)$이다. 또
   $$
   0 < \frac{1 - r}{1 + r} \le \mathfrak{p}_r(\theta) \le \frac{1 + r}{1 - r}
   $$
   이고 $\mathfrak{p}_r(0) = \frac{1 + r}{1 - r}$, $\mathfrak{p}_r(\pi) = \frac{1 - r}{1 + r}$이다. $\mathfrak{p}_0$은 값이 $1$인 상수함수이다.
2. (코사인의 급수) $\cos(n\theta)$에 $r^n$을 곱한 항의 급수는 절대수렴하고
   $$
   \mathfrak{p}_r(\theta) = 1 + 2\sum_{n=1}^{\infty} r^n\cos(n\theta)
   $$
   이다. $0$ 이상인 모든 정수 $N$과 모든 실수 $\theta$에서
   $$
   \begin{aligned}
   &\Bigl|\mathfrak{p}_r(\theta) - 1 - 2\sum_{n=1}^{N} r^n\cos(n\theta)\Bigr| \\
   &\quad \le \frac{2r^{N+1}}{1 - r}
   \end{aligned}
   $$
   이다.
3. (한 주기의 적분) 모든 실수 $a$에서
   $$
   \frac{1}{2\pi}\int_a^{a + 2\pi} \mathfrak{p}_r(\theta - t)\,dt = 1
   $$
   이다. 특히 $\frac{1}{2\pi}\int_{-\pi}^{\pi} \mathfrak{p}_r = 1$이다.
4. ($0$에서 떨어진 곳의 어림) $0 < \delta \le \pi/2$이고 $\delta \le |\theta| \le \pi$이면
   $$
   \mathfrak{p}_r(\theta) \le \frac{1 - r^2}{(\sin\delta)^2}
   $$
   이다.
5. (거리로 쓴 식) $p = (p_1, p_2) \in \mathbb{R}^2$이고 $R$는 양수이며 $\alpha$는 실수라 하자. $x = (p_1 + rR\cos\theta,\ p_2 + rR\sin\theta)$이고 $y = (p_1 + R\cos\alpha,\ p_2 + R\sin\alpha)$이면 $x \ne y$이고
   $$
   \mathfrak{p}_r(\theta - \alpha) = \frac{R^2 - \lVert x - p \rVert^2}{\lVert x - y \rVert^2}
   $$
   이다.
6. (원판의 점에 대한 조화함수) $p \in \mathbb{R}^2$이고 $R$는 양수이며 $y \in \mathbb{R}^2$가 $\lVert y - p \rVert = R$를 만족한다고 하자. $x$에서의 값이
   $$
   h(x) = \frac{R^2 - \lVert x - p \rVert^2}{\lVert x - y \rVert^2}
   $$
   인 함수 $h : \mathbb{R}^2 - \{y\} \to \mathbb{R}$는 $0$ 이상인 모든 정수 $m$에서 [[k-times-continuously-differentiable|m번 연속미분가능]]하고 [[mean-value-property-of-harmonic-functions|조화함수]]이다. $z = x - y$, $w = y - p$로 쓰면
   $$
   \begin{aligned}
   h(x) &= -1 - \frac{2\langle z, w \rangle}{\lVert z \rVert^2}, \\
   \partial_j h(x) &= -\frac{2w_j}{\lVert z \rVert^2} + \frac{4\langle z, w \rangle z_j}{\lVert z \rVert^4}
   \end{aligned}
   $$
   이다($j = 1, 2$). 특히 $\partial_j h(p) = 2(y_j - p_j)/R^2$이다.
:::

:::english
For a real number $r$ with $0 \le r < 1$ and every real $\theta$ we have $1 - 2r\cos\theta + r^2 = (1 - r)^2 + 2r(1 - \cos\theta) \ge (1 - r)^2 > 0$, so
$$
\mathfrak{p}_r(\theta) = \frac{1 - r^2}{1 - 2r\cos\theta + r^2}
$$
defines a function $\mathfrak{p}_r : \mathbb{R} \to \mathbb{R}$. These functions are the **Poisson kernel** of the disc. The factor $1/(2\pi)$ is not part of the kernel; it is written in front of integrals. Here $r^0 = 1$, also for $r = 0$.

Let $0 \le r < 1$ and let $\theta$ be real.

1. (Basic properties) $\mathfrak{p}_r$ is continuous, $2\pi$-periodic and even, and $0 < \frac{1 - r}{1 + r} \le \mathfrak{p}_r(\theta) \le \frac{1 + r}{1 - r}$. Moreover $\mathfrak{p}_r(0) = \frac{1 + r}{1 - r}$ and $\mathfrak{p}_r(\pi) = \frac{1 - r}{1 + r}$, and $\mathfrak{p}_0$ is the constant $1$.
2. (Cosine series) The series with terms $r^n\cos(n\theta)$ converges absolutely, $\mathfrak{p}_r(\theta) = 1 + 2\sum_{n=1}^{\infty} r^n\cos(n\theta)$, and for every integer $N \ge 0$ and every real $\theta$
   $$
   \begin{aligned}
   &\Bigl|\mathfrak{p}_r(\theta) - 1 - 2\sum_{n=1}^{N} r^n\cos(n\theta)\Bigr| \\
   &\quad \le \frac{2r^{N+1}}{1 - r}.
   \end{aligned}
   $$
3. (Integral over a period) For every real $a$, $\frac{1}{2\pi}\int_a^{a + 2\pi} \mathfrak{p}_r(\theta - t)\,dt = 1$. In particular $\frac{1}{2\pi}\int_{-\pi}^{\pi} \mathfrak{p}_r = 1$.
4. (Bound away from $0$) If $0 < \delta \le \pi/2$ and $\delta \le |\theta| \le \pi$, then $\mathfrak{p}_r(\theta) \le (1 - r^2)/(\sin\delta)^2$.
5. (In terms of distances) Let $p \in \mathbb{R}^2$, $R > 0$ and $\alpha$ real. If $x = (p_1 + rR\cos\theta,\ p_2 + rR\sin\theta)$ and $y = (p_1 + R\cos\alpha,\ p_2 + R\sin\alpha)$, then $x \ne y$ and
   $$
   \mathfrak{p}_r(\theta - \alpha) = \frac{R^2 - \lVert x - p \rVert^2}{\lVert x - y \rVert^2}.
   $$
6. (Harmonic in the point of the disc) Let $p \in \mathbb{R}^2$, $R > 0$ and $\lVert y - p \rVert = R$. The function $h(x) = (R^2 - \lVert x - p \rVert^2)/\lVert x - y \rVert^2$ on $\mathbb{R}^2 - \{y\}$ is $m$ times continuously differentiable for every integer $m \ge 0$ and is harmonic. With $z = x - y$ and $w = y - p$,
   $$
   \begin{aligned}
   h(x) &= -1 - \frac{2\langle z, w \rangle}{\lVert z \rVert^2}, \\
   \partial_j h(x) &= -\frac{2w_j}{\lVert z \rVert^2} + \frac{4\langle z, w \rangle z_j}{\lVert z \rVert^4}
   \end{aligned}
   $$
   for $j = 1, 2$. In particular $\partial_j h(p) = 2(y_j - p_j)/R^2$.
:::

## 직관

원 위에 값을 정해 놓고 원판 안의 한 점에서 그 값들의 평균을 내되, 가까운 원 위의 점에 더 큰 무게를 주고 싶습니다. $\frac{1}{2\pi}\mathfrak{p}_r(\theta - \alpha)$가 그 무게입니다. 무게는 양수이고((1)) 모두 더하면 $1$입니다((3)). 점이 원의 중심에 있으면($r = 0$) 모든 방향의 무게가 같고, 점이 원에 가까워지면($r$이 $1$에 가까우면) $\mathfrak{p}_r$의 값은 그 점과 같은 방향에서 $\frac{1 + r}{1 - r}$까지 커지고, 그 방향에서 떨어진 곳에서는 거의 $0$이 됩니다((4)).

(5)는 이 무게를 각도 없이 적은 것입니다. 원 위의 점 $y$의 무게는 $x$와 $y$ 사이의 거리의 제곱에 반비례합니다. $y$를 고정하고 $x$를 움직이면 조화함수가 되고((6)), 조화함수에 상수를 곱해 더한 것은 다시 조화함수이므로, 이 무게로 낸 평균도 조화함수가 되리라고 기대할 수 있습니다.

## 증명

:::idea
(2)는 부분합에 분모 $1 - 2r\cos\theta + r^2$을 곱하면 대부분의 항이 지워진다는 것으로 보입니다. (3)은 (2)를 항마다 적분한 것이고, (4)는 분모를 $(r - \cos\theta)^2 + (\sin\theta)^2$으로 고쳐 쓴 것입니다. (6)은 $h$를 $\langle z, w \rangle / \lVert z \rVert^2$으로 고친 뒤 직접 두 번 미분합니다.
:::

:::hint
$2\cos\theta\cos((N + 1)\theta) = \cos((N + 2)\theta) + \cos(N\theta)$를 써 보세요.
:::

:::hint
(4)에서는 $|\theta| \le \pi/2$인 경우와 $|\theta| \ge \pi/2$인 경우를 나누세요. 뒤의 경우에는 $\cos\theta \le 0$입니다.
:::

:::proof
$D_r(\theta) = 1 - 2r\cos\theta + r^2$으로 쓰자(이 증명에서만 쓰는 이름이다).

**1의 증명.** 코사인은 연속이고([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)) $D_r$는 $0$이 되지 않으므로 $\mathfrak{p}_r$는 연속이다([[continuity-of-sum-and-product|연속함수의 합·곱·몫]]). 코사인이 $2\pi$-주기이고([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)) 짝함수이므로([[cosine-and-sine|코사인과 사인]]의 (3)) $\mathfrak{p}_r$도 그렇다. $-1 \le \cos\theta \le 1$이므로 $(1 - r)^2 \le D_r(\theta) \le (1 + r)^2$이고, $1 - r^2 = (1 - r)(1 + r) > 0$을 이 수들로 나누면 부등식을 얻는다. $\cos 0 = 1$이고 $\cos\pi = -1$이므로 $\theta = 0$과 $\theta = \pi$에서 등식이다. $r = 0$이면 분자와 분모가 모두 $1$이다.

**2의 증명.** $T_N(\theta) = 1 + 2\sum_{n=1}^{N} r^n\cos(n\theta)$로 두고, $0$ 이상인 모든 정수 $N$에서
$$
\begin{aligned}
&D_r(\theta)\,T_N(\theta) \\
&= 1 - r^2 \\
&\quad - 2r^{N+1}\cos((N + 1)\theta) \\
&\quad + 2r^{N+2}\cos(N\theta)
\end{aligned}
$$
임을 $N$에 대한 귀납으로 보인다. $N = 0$이면 오른쪽은 $1 - r^2 - 2r\cos\theta + 2r^2 = D_r(\theta)$이고 $T_0(\theta) = 1$이다. $N$에서 성립한다고 하자. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)과 (2)를 더하면 $2\cos\theta\cos((N + 1)\theta) = \cos((N + 2)\theta) + \cos(N\theta)$이므로
$$
\begin{aligned}
&D_r(\theta) \cdot 2r^{N+1}\cos((N + 1)\theta) \\
&= 2r^{N+1}\cos((N + 1)\theta) \\
&\quad - 2r^{N+2}\cos((N + 2)\theta) \\
&\quad - 2r^{N+2}\cos(N\theta) \\
&\quad + 2r^{N+3}\cos((N + 1)\theta)
\end{aligned}
$$
이다. 이것을 귀납 가정의 식에 더하면 $N + 1$에서의 식이 된다.

이 등식과 $D_r(\theta) \ge (1 - r)^2$에서
$$
\begin{aligned}
|\mathfrak{p}_r(\theta) - T_N(\theta)| &\le \frac{2r^{N+1} + 2r^{N+2}}{(1 - r)^2} \\
&\le \frac{4r^{N+1}}{(1 - r)^2}
\end{aligned}
$$
이고, 오른쪽은 $N$이 커지면 $0$으로 수렴한다([[geometric-sequence-limit|등비수열의 극한]]). $|r^n\cos(n\theta)| \le r^n$이므로 급수의 합의 기호의 (4)의 (iii), (5), (6)의 (iii)에 의해 $r^n\cos(n\theta)$의 급수는 절대수렴하고, 앞의 어림에 의해 $1 + 2\sum_{n=1}^{\infty} r^n\cos(n\theta) = \mathfrak{p}_r(\theta)$이다. 같은 번호들과 (2)의 꼬리로 쪼개기에 의해
$$
\begin{aligned}
&|\mathfrak{p}_r(\theta) - T_N(\theta)| \\
&= \Bigl|2\sum_{n=N+1}^{\infty} r^n\cos(n\theta)\Bigr| \\
&\le 2\sum_{n=N+1}^{\infty} r^n = \frac{2r^{N+1}}{1 - r}
\end{aligned}
$$
이다.

**3의 증명.** $n$이 자연수이면 $t$에서의 값이 $-\frac{1}{n}\sin(n(\theta - t))$인 함수의 도함수는 $\cos(n(\theta - t))$이다([[chain-rule|연쇄법칙]]). 이 함수는 $2\pi$-주기이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (1)에 의해 $\int_a^{a+2\pi}\cos(n(\theta - t))\,dt = 0$이다. 따라서 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $0$ 이상인 모든 정수 $N$에서 $\int_a^{a+2\pi} T_N(\theta - t)\,dt = 2\pi$이다. (2)의 어림은 $\theta$를 $\theta - t$로 바꾸어도 성립하므로
$$
\begin{aligned}
&\Bigl|\int_a^{a+2\pi} \mathfrak{p}_r(\theta - t)\,dt - 2\pi\Bigr| \\
&\quad \le 2\pi \cdot \frac{2r^{N+1}}{1 - r}
\end{aligned}
$$
이다([[riemann-integral|리만 적분]]의 (2)의 (iii)). $N$은 아무 정수이고 오른쪽은 $0$으로 수렴하므로 왼쪽은 $0$이다. $\theta = 0$, $a = -\pi$로 두고 $\mathfrak{p}_r(-t) = \mathfrak{p}_r(t)$를 쓰면 마지막 문장이다.

**4의 증명.** $(\cos\theta)^2 + (\sin\theta)^2 = 1$이므로 $D_r(\theta) = (r - \cos\theta)^2 + (\sin\theta)^2$이다. $\mathfrak{p}_r$는 짝함수이므로 $\delta \le \theta \le \pi$라 해도 된다. $D_r(\theta) \ge (\sin\delta)^2$임을 보이면 된다($\sin\delta > 0$은 [[definition-of-pi|원주율]]의 (3)의 (i)이다).

$\theta \le \pi/2$이면 원주율의 (2)의 (i)과 (6)에 의해 $0 \le \cos\theta \le \cos\delta$이므로
$$
\begin{aligned}
D_r(\theta) &\ge (\sin\theta)^2 = 1 - (\cos\theta)^2 \\
&\ge 1 - (\cos\delta)^2 = (\sin\delta)^2
\end{aligned}
$$
이다. $\pi/2 < \theta \le \pi$이면 삼각함수의 주기성의 (2)와 원주율의 (3)의 (i)에 의해 $\cos\theta = -\sin(\theta - \pi/2) < 0$이므로 $D_r(\theta) \ge 1 \ge (\sin\delta)^2$이다.

**5의 증명.** $(\cos\theta)^2 + (\sin\theta)^2 = 1$이므로 $\lVert x - p \rVert^2 = r^2R^2$이고
$$
\begin{aligned}
&\lVert x - y \rVert^2 \\
&= R^2(r\cos\theta - \cos\alpha)^2 \\
&\quad + R^2(r\sin\theta - \sin\alpha)^2 \\
&= R^2\bigl(r^2 + 1 - 2r(\cos\theta\cos\alpha \\
&\qquad + \sin\theta\sin\alpha)\bigr) \\
&= R^2 D_r(\theta - \alpha)
\end{aligned}
$$
이다. 마지막 등식은 덧셈정리의 (2)이다. 오른쪽은 양수이므로 $x \ne y$이고, $R^2 - \lVert x - p \rVert^2 = R^2(1 - r^2)$을 나누면 식을 얻는다.

**6의 증명.** $x - p = z + w$이고 $\lVert w \rVert = R$이므로 $\lVert x - p \rVert^2 = \lVert z \rVert^2 + 2\langle z, w \rangle + R^2$이고, 이것을 $h(x)$에 넣으면 첫 식이다. $s = \lVert z \rVert^2 = z_1^2 + z_2^2$으로 쓰자. $z_1$, $z_2$는 $x$의 좌표에 상수를 더한 것이고 $\mathbb{R}^2 - \{y\}$에서 $s \ne 0$이므로, [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)–(3)에 의해 $h$는 모든 $m$에서 $m$번 연속미분가능하다. $x_i$에 대한 편도함수는 [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)으로 셈한다. $\partial_i s = 2z_i$이고 $\partial_i\langle z, w \rangle = w_i$이므로 $\partial_j h$의 식을 얻는다. $x = p$이면 $z = -w$, $s = R^2$, $\langle z, w \rangle = -R^2$이므로 $\partial_j h(p) = -2w_j/R^2 + 4w_j/R^2 = 2w_j/R^2$이다.

$g_k = z_k/s$라 하면($k = 1, 2$) $h = -1 - 2w_1g_1 - 2w_2g_2$이므로, $g_1$과 $g_2$가 라플라스 방정식을 만족하는 것을 보이면 된다(조화함수의 평균값 성질의 (4)). $i = k$이면 $\epsilon_{ik} = 1$, $i \ne k$이면 $\epsilon_{ik} = 0$으로 쓰면
$$
\begin{aligned}
\partial_i g_k &= \frac{\epsilon_{ik}}{s} - \frac{2z_iz_k}{s^2}, \\
\partial_i\partial_i g_k &= -\frac{2\epsilon_{ik}z_i}{s^2} \\
&\quad - \frac{2(z_k + \epsilon_{ik}z_i)}{s^2} \\
&\quad + \frac{8z_i^2z_k}{s^3}
\end{aligned}
$$
이다. $i = 1, 2$에서 더하면 $\epsilon_{1k}z_1 + \epsilon_{2k}z_2 = z_k$이고 $z_1^2 + z_2^2 = s$이므로
$$
\begin{aligned}
&\partial_1\partial_1 g_k + \partial_2\partial_2 g_k \\
&\quad = \frac{-2z_k - (4z_k + 2z_k) + 8z_k}{s^2} = 0
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[r = 1/2 일 때의 값과 적분]
$r = 1/2$이면 분자는 $3/4$이고 분모는 $5/4 - \cos\theta$이므로
$$
\mathfrak{p}_{1/2}(\theta) = \frac{3}{5 - 4\cos\theta}
$$
입니다. $\theta = 0$, $\pi/2$, $\pi$에서의 값은 $3$, $3/5$, $1/3$입니다. (3)에 의해
$$
\int_{-\pi}^{\pi} \frac{dt}{5 - 4\cos t} = \frac{2\pi}{3}
$$
이고, 이 적분을 원시함수를 찾지 않고 얻었습니다.
:::

:::example[급수에 각을 넣어 얻는 등식]
(2)에서 $\theta = \pi/2$로 두면 $n$이 홀수일 때 $\cos(n\pi/2) = 0$이고 $n = 2k$일 때 $\cos(k\pi) = (-1)^k$이므로
$$
\frac{1 - r^2}{1 + r^2} = 1 + 2\sum_{k=1}^{\infty} (-1)^k r^{2k}
$$
입니다. 공비가 $-r^2$인 등비급수의 합 $-r^2/(1 + r^2)$을 오른쪽에 넣어도 같은 값이 나옵니다.
:::

:::counterexample[(4)의 어림에서 δ 를 없앨 수 없다는 것을 보이는 점 θ = 1 − r]
$1/2 \le r < 1$이고 $\theta = 1 - r$라 합니다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (4)의 (ii)에 의해 $1 - \cos\theta \le \theta^2/2$이므로 분모는 $(1 - r)^2 + r\theta^2 \le 2(1 - r)^2$ 이하이고
$$
\mathfrak{p}_r(1 - r) \ge \frac{1 + r}{2(1 - r)}
$$
입니다. $r$이 $1$에 가까워지면 이 값은 얼마든지 커집니다. $0$에서 $\delta$ 이상 떨어진 곳에서는 핵이 고르게 작아지지만, $0$이 아닌 모든 $\theta$에서 한꺼번에 작아지지는 않습니다.
:::

## 확인 질문

:::check[0 < r < 1 일 때 𝔭_r(θ) = 1 이 되는 θ 는 어떤 각인가?]
$1 - r^2 = 1 - 2r\cos\theta + r^2$을 정리하면 $\cos\theta = r$입니다. $\cos\theta > r$인 방향의 무게는 평균인 $1$보다 크고 $\cos\theta < r$인 방향의 무게는 $1$보다 작습니다. $r$이 $1$에 가까우면 $[-\pi, \pi]$에서 $\cos\theta > r$인 $\theta$는 $0$ 둘레의 좁은 범위입니다.
:::

:::check[핵에 1/(2π) 를 넣어 정의한 책의 식과 이 항목의 식은 어떻게 옮기는가?]
그런 책의 핵은 $\frac{1}{2\pi}\mathfrak{p}_r(\theta)$입니다. 그 핵의 한 주기의 적분은 $1$이고 $r = 0$에서의 값은 $1/(2\pi)$입니다. 적분의 앞에 $1/(2\pi)$이 있는지, 핵 안에 있는지를 보고 둘 가운데 한 번만 쓰면 됩니다.
:::
