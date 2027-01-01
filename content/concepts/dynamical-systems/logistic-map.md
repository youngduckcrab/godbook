---
title: 로지스틱 사상
title_en: The Logistic Map
aliases: [로지스틱 함수의 반복, 로지스틱 방정식, logistic map, logistic equation, quadratic map]
kind: theorem
field: dynamical-systems
msc: ["37E05", "26A18", "39A10"]
level: undergrad
summary: 로지스틱 사상 μx(1 − x) 의 모양과 고정점을 정리하고, 구간 [0, 1] 의 점을 반복할 때의 극한을 구한다. 0 ≤ μ ≤ 1 이면 모든 점이 0 으로, 1 < μ ≤ 3 이면 양 끝을 뺀 모든 점이 0 이 아닌 고정점 1 − 1/μ 로 수렴하고, μ > 3 이면 그 고정점은 밀어낸다. 정확히 μ = 1 과 μ = 3 인 경우도 증명한다.
requires: [function, image-and-preimage, adding-or-removing-an-element, mathematical-induction, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, sequence, limit-of-sequence, limits-preserve-inequalities, monotone-convergence-theorem, interval, real-valued-function, continuous-function, continuity-of-sum-and-product, extreme-value-theorem, intermediate-value-theorem, derivative, derivative-rules, derivative-of-power, differentiable-implies-continuous, derivative-and-monotonicity, continuity-preserves-convergence, continuity-agrees-with-analysis, convergence-in-metric-spaces, metric-space-is-hausdorff, iterates-of-a-map, attracting-and-repelling-fixed-points]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "10.1절 The logistic equation, (10.7), (10.8) (p.280), 그림의 설명 (p.281); 10.2절 Fixed and periodic points (p.283), Problem 10.3, 10.4, 10.5 (p.284); 11.1절 Period doubling, (11.2), (11.3) (p.292), (11.4), (11.6) (p.293), Problem 11.1 (p.294); 11.7절 Homoclinic orbits as source for chaos, 첫 문단들 (p.311)"
    checked: original
    note: "출처의 기호 L_μ 가 이 항목의 lgs_μ 이다. 출처는 0 < μ < 1 에서 Lμⁿ(x) ≤ μⁿx 로 모든 점이 0 으로 간다는 것을 보이고(p.283), μ = 1 은 Problem 10.3 으로 둔다. (5)는 두 경우를 단조수열로 한꺼번에 증명한다. (6)은 출처 p.292–293 이 증명하는 주장이고, 2 < μ ≤ 3 일 때 [1/μ, p] 에서 두 번 반복을 보는 것과 (11.4)의 등식은 출처와 같다. 수렴을 얻는 길은 다르다. 출처는 (11.3), (11.4)의 비가 −1 과 1 사이에 있다는 것으로 결론을 내고, 이 항목은 두 번 반복이 그 구간을 자기 안으로 보내고 값을 줄이지 않는다는 것을 완전제곱으로 보인 뒤 단조수열의 극한을 쓴다. (7)은 출처 Problem 11.1 과 같은 식이고, 고정점의 판정 (4)는 Problem 10.4 가 묻는 것이다. (4)의 0 이 밀어낸다는 것의 μ = 4 인 경우는 Problem 10.5 에 있다. 반례 'μ = 4 일 때 수렴하지 않는 궤도'의 두 점은 출처 (11.6)의 두 점에 μ = 4 를 넣은 것이다. 확인 질문 '구간 밖의 점'과 같은 발상으로, 출처 p.311 은 μ > 4 일 때 [0, 1] 밖의 점의 궤도가 −∞ 로 간다고 적는다."
  - ref: ruette-chaos-on-the-interval
    loc: "Introduction 의 첫 쪽 (p.iii); 1.2.1소절, Example 1.2 (p.2); 3장, Remark 3.24 (p.50)"
    checked: original
    note: "출처는 Introduction 에서 이 함수를 생태의 개체수 모형으로 소개하고, Example 1.2 에서 3x(1 − x) 의 반복을 그림으로 보인다. Remark 3.24 는 [0, 1] 위의 λx(1 − x), 0 ≤ λ ≤ 4 를 'logistic family' 라 부른다."
  - ref: dionne-numerical-analysis
    loc: "부록 Elementary Concepts of Discrete Dynamical Systems, discrete_dyn.tex:76–85; Qualitative Study, discrete_dyn.tex:243–251; Logistic Map, discrete_dyn.tex:549–553"
    checked: original
    note: "출처는 0 ≤ μ ≤ 4 이면 [0, 1] 이 자기 안으로 간다는 것과 두 고정점(76–85행), 0 과 (μ − 1)/μ 에서의 미분계수 μ 와 2 − μ 로 하는 판정(243–251행)을 적는다. (2)의 앞부분, (3), (4)와 같은 내용이다. μ < 3 이면 모든 반복이 (μ − 1)/μ 로 수렴한다고 증명 없이 적는데(549행), (5)와 (6)은 그것을 μ ≤ 1 인 경우와 1 < μ ≤ 3 인 경우로 나누고 끝점 0, 1 을 따로 다룬다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
proof: full
---

:::statement
반복 $f^n$, 고정점, $f$-불변, 구간 사상은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이고, 끌어당기는 고정점과 밀어내는 고정점은 [[attracting-and-repelling-fixed-points|끌어당기는 고정점과 밀어내는 고정점]]의 것이다. $\mu$가 실수일 때
$$
\operatorname{lgs}_\mu(x) = \mu x(1 - x)
$$
로 정한 함수 $\operatorname{lgs}_\mu : \mathbb{R} \to \mathbb{R}$를 **로지스틱 사상**(logistic map)이라 한다. 아래에서 $\mu$를 고정하고 $g = \operatorname{lgs}_\mu$로 쓴다. $\mu \ne 0$이면 $p = 1 - \mu^{-1}$로 둔다.

1. (모양) $g$는 미분가능하고 $g'(x) = \mu - 2\mu x$이다. 모든 실수 $x$에서 $g(1 - x) = g(x)$이고
   $$
   g(x) = \frac{\mu}{4} - \mu\Bigl(x - \frac12\Bigr)^2
   $$
   이다. $\mu > 0$이면 $g$는 $\{x \in \mathbb{R} : x \le \frac12\}$에서 순증가하고 $\{x \in \mathbb{R} : \frac12 \le x\}$에서 순감소하며, $g$의 최댓값은 $g\left(\frac12\right) = \frac{\mu}{4}$이다.
2. (구간 $[0, 1]$) $[0, 1]$이 $g$-불변인 것은 정확히 $0 \le \mu \le 4$일 때이다. 이때 $g$를 $[0, 1]$로 제한한 것은 $[0, 1]$ 위의 구간 사상이고, 이것도 $\operatorname{lgs}_\mu : [0, 1] \to [0, 1]$로 쓴다. $0 < \mu \le 4$이면 $g([0, 1]) = [0, \frac{\mu}{4}]$이고, 특히 $\operatorname{lgs}_4([0, 1]) = [0, 1]$이다.
3. (고정점) $0$은 $g$의 고정점이다. $\mu \ne 0$이면 $g$의 고정점은 $0$과 $p$뿐이고, 모든 실수 $x$에서
   $$
   \begin{aligned}
   g(x) - x &= \mu x(p - x), \\
   g(x) - p &= (x - p)(1 - \mu x)
   \end{aligned}
   $$
   이다. $\mu = 0$이면 고정점은 $0$뿐이다. $\mu > 0$일 때 $p \in (0, 1)$인 것은 정확히 $\mu > 1$일 때이고, $p = 0$인 것은 정확히 $\mu = 1$일 때이다.
4. (고정점의 판정) $g'(0) = \mu$이고, $\mu \ne 0$이면 $g'(p) = 2 - \mu$이다. $0 \le \mu < 1$이면 $0$은 끌어당기는 고정점이고, $\mu > 1$이면 $0$은 밀어내는 고정점이다. $1 < \mu < 3$이면 $p$는 끌어당기는 고정점이고, $\mu > 3$이면 $p$는 밀어내는 고정점이다. $0 \le \mu \le 4$일 때 이것은 $g$를 $\mathbb{R}$ 위의 함수로 보아도 $[0, 1]$ 위의 함수로 보아도 성립한다($\mu > 1$이면 $p \in [0, 1]$이다).
5. ($0 \le \mu \le 1$) 모든 $x \in [0, 1]$에서 $g^n(x)$는 $0$으로 수렴한다.
6. ($1 < \mu \le 3$) 모든 $x \in (0, 1)$에서 $g^n(x)$는 $p$로 수렴한다. $x = 0$이거나 $x = 1$이면 $n \ge 1$인 모든 $n$에서 $g^n(x) = 0$이다.
7. ($\mu = 2$) $\mu = 2$이면 모든 실수 $x$와 $0$ 이상인 모든 정수 $n$에서
   $$
   g^n(x) = \frac{1 - (1 - 2x)^{2^n}}{2}
   $$
   이다.
:::

:::english
The iterates $f^n$, fixed points, $f$-invariance and interval maps are as in the entry on iterates and orbits of a map, and attracting and repelling fixed points are as in the entry of that name. For a real number $\mu$, the function $\operatorname{lgs}_\mu : \mathbb{R} \to \mathbb{R}$ defined by
$$
\operatorname{lgs}_\mu(x) = \mu x(1 - x)
$$
is called the **logistic map**. Below, $\mu$ is fixed and we write $g = \operatorname{lgs}_\mu$. If $\mu \ne 0$, we put $p = 1 - \mu^{-1}$.

1. (Shape) The function $g$ is differentiable and $g'(x) = \mu - 2\mu x$. For every real number $x$ we have $g(1 - x) = g(x)$ and
   $$
   g(x) = \frac{\mu}{4} - \mu\Bigl(x - \frac12\Bigr)^2.
   $$
   If $\mu > 0$, then $g$ is strictly increasing on $\{x \in \mathbb{R} : x \le \frac12\}$ and strictly decreasing on $\{x \in \mathbb{R} : \frac12 \le x\}$, and the maximum value of $g$ is $g\left(\frac12\right) = \frac{\mu}{4}$.
2. (The interval $[0, 1]$) The interval $[0, 1]$ is $g$-invariant exactly when $0 \le \mu \le 4$. In this case the restriction of $g$ to $[0, 1]$ is an interval map on $[0, 1]$, which is also written $\operatorname{lgs}_\mu : [0, 1] \to [0, 1]$. If $0 < \mu \le 4$, then $g([0, 1]) = [0, \frac{\mu}{4}]$, and in particular $\operatorname{lgs}_4([0, 1]) = [0, 1]$.
3. (Fixed points) The point $0$ is a fixed point of $g$. If $\mu \ne 0$, the only fixed points of $g$ are $0$ and $p$, and for every real number $x$
   $$
   \begin{aligned}
   g(x) - x &= \mu x(p - x), \\
   g(x) - p &= (x - p)(1 - \mu x).
   \end{aligned}
   $$
   If $\mu = 0$, the only fixed point is $0$. For $\mu > 0$, we have $p \in (0, 1)$ exactly when $\mu > 1$, and $p = 0$ exactly when $\mu = 1$.
4. (Classification of the fixed points) We have $g'(0) = \mu$, and if $\mu \ne 0$ then $g'(p) = 2 - \mu$. If $0 \le \mu < 1$, then $0$ is an attracting fixed point, and if $\mu > 1$, then $0$ is a repelling fixed point. If $1 < \mu < 3$, then $p$ is an attracting fixed point, and if $\mu > 3$, then $p$ is a repelling fixed point. When $0 \le \mu \le 4$, this holds both for $g$ as a function on $\mathbb{R}$ and for $g$ as a function on $[0, 1]$ (if $\mu > 1$, then $p \in [0, 1]$).
5. ($0 \le \mu \le 1$) For every $x \in [0, 1]$, $g^n(x)$ converges to $0$.
6. ($1 < \mu \le 3$) For every $x \in (0, 1)$, $g^n(x)$ converges to $p$. If $x = 0$ or $x = 1$, then $g^n(x) = 0$ for every $n \ge 1$.
7. ($\mu = 2$) If $\mu = 2$, then for every real number $x$ and every integer $n \ge 0$
   $$
   g^n(x) = \frac{1 - (1 - 2x)^{2^n}}{2}.
   $$
:::

## 직관

섬에 사는 토끼의 수를, 섬이 먹여 살릴 수 있는 한계를 $1$로 놓고 잰다고 합시다. 올해의 수가 $x$일 때 내년의 수를 $\mu x(1 - x)$로 정하는 것이 로지스틱 사상입니다. $\mu x$는 지금 있는 수에 비례해 늘어나는 몫이고, $1 - x$는 한계에 가까울수록 줄어드는 몫입니다. 이것은 식을 떠올리게 하는 이야기일 뿐이고, 아래의 결과는 모두 이 이차함수에 관한 것입니다.

그래프는 $0$과 $1$에서 $0$이 되고 한가운데 $\frac12$에서 높이가 $\frac{\mu}{4}$인 산입니다. $\mu$가 산의 높이를 정합니다. 높이가 $1$을 넘지 않아야 $[0, 1]$ 안에 머무므로 $\mu \le 4$라는 조건이 나옵니다.

$\mu \le 1$이면 산이 대각선 $y = x$보다 낮아서 모든 점이 $0$으로 밀려 내려갑니다. $\mu > 1$이면 산이 대각선을 뚫고 올라와 새 고정점 $p$가 생깁니다. $1 < \mu \le 2$이면 $p$가 산의 왼쪽 비탈에 있고, 왼쪽 비탈에서는 $g$가 순증가하므로 점들이 한쪽에서 차례로 다가갑니다.

$2 < \mu \le 3$이면 $p$가 오른쪽 비탈에 있어서 $p$ 가까이의 점들이 $p$의 양쪽을 번갈아 오갑니다. 이때는 두 걸음을 한 걸음으로 보면 됩니다. 두 걸음씩 보면 $\mu^{-1}$과 $p$ 사이의 점은 그 사이에 머물며 $p$ 쪽으로 다가옵니다. $(0, 1)$의 나머지 점은 몇 걸음 안에 그 사이로 들어옵니다. 이 셈이 버티는 마지막 값이 $\mu = 3$입니다. $\mu = 3$에서는 $|g'(p)| = 1$이어서 미분계수로는 알 수 없지만, 두 걸음의 부등식은 여전히 성립합니다. 다만 아래 예시의 수를 보면 다가가는 걸음이 더딥니다.

:::figure{name="logistic-map" alt="μ가 2.6이고 0.1에서 출발할 때의 그림. 위에서는 꺾은선이 포물선과 대각선 사이를 오가며 둘이 만나는 점 p로 다가가고, 아래에서는 n에 따른 값이 p의 높이의 점선으로 다가간다."}
위는 $x_0$에서 출발해 $y = g(x)$와 $y = x$ 사이를 오가는 꺾은선이고, 아래는 같은 궤도를 $n$에 따라 $24$번까지 찍은 것입니다. $\mu$를 $1$보다 작게 하면 점들이 $0$으로 가고, $1$과 $2$ 사이에서는 한쪽에서 차례로, $2$와 $3$ 사이에서는 양쪽을 번갈아 오가며 $p$에 다가가는 것을 볼 수 있습니다. $3$을 넘기면 $p$는 밀어내는 고정점이 됩니다.
:::

## 증명

:::proof
(1)–(3)의 등식은 양변을 전개해 비교한 것이다. $\mu p = \mu - 1$을 쓴다. "반복의 (5)"는 [[iterates-of-a-map|함수의 반복과 궤도]]의 (5)이다. 이것을 $\mathbb{R}$의 구간 위의 연속함수와 실수열의 수렴에 쓸 수 있다는 것은 [[continuity-agrees-with-analysis|구간 위의 두 가지 연속의 일치]]의 (2), [[convergence-in-metric-spaces|거리공간의 수렴]]의 (2), [[metric-space-is-hausdorff|거리공간의 하우스도르프 성질]]의 (1)에 의한다.

**1의 증명.** $g(x) = \mu x - \mu x^2$이므로 [[derivative-rules|미분법의 규칙]]과 [[derivative-of-power|거듭제곱의 미분]]에 의해 $g'(x) = \mu - 2\mu x$이다. $g(1 - x) = \mu(1 - x)x = g(x)$이다. $\frac{\mu}{4} - \mu\left(x^2 - x + \frac14\right) = \mu x - \mu x^2$이다. $\mu > 0$이고 $x < y \le \frac12$이면 $0 \le \frac12 - y < \frac12 - x$이므로 제곱해도 순서가 같고, 식에서 $g(x) < g(y)$이다. $\frac12 \le x < y$이면 $1 - y < 1 - x \le \frac12$이므로 $g(y) = g(1 - y) < g(1 - x) = g(x)$이다. 식에서 $g(x) \le \frac{\mu}{4} = g\left(\frac12\right)$이다.

**2의 증명.** $x \in [0, 1]$이면 $0 \le x(1 - x) = \frac14 - \left(x - \frac12\right)^2 \le \frac14$이다. 따라서 $0 \le \mu \le 4$이면 $0 \le g(x) \le \frac{\mu}{4} \le 1$이다. $\mu < 0$이면 $g\left(\frac12\right) < 0$이고 $\mu > 4$이면 $g\left(\frac12\right) > 1$이므로 $[0, 1]$은 $g$-불변이 아니다. $g$는 미분가능하므로 [[differentiable-implies-continuous|미분가능한 함수의 연속]]의 (2)에 의해 연속이고, 그 제한도 연속이다. $0 < \mu \le 4$이면 $g([0, 1]) \subseteq [0, \frac{\mu}{4}]$이고 $g(0) = 0$, $g\left(\frac12\right) = \frac{\mu}{4}$이므로 [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $g([0, \frac12]) \supseteq [0, \frac{\mu}{4}]$이다.

**3의 증명.** $\mu \ne 0$이면 $\mu x(p - x) = (\mu - 1)x - \mu x^2 = g(x) - x$이고, 이것이 $0$인 것은 정확히 $x = 0$이거나 $x = p$일 때이다. 또
$$
\begin{aligned}
&(x - p)(1 - \mu x) \\
&\quad = x - \mu x^2 - p + \mu p\,x \\
&\quad = x - \mu x^2 - p + (\mu - 1)x \\
&\quad = g(x) - p
\end{aligned}
$$
이다. $\mu = 0$이면 $g$는 값이 $0$인 상수함수이다. $\mu > 0$이면 $\mu^{-1} > 0$이므로 $p < 1$이고, $p > 0$인 것은 $\mu^{-1} < 1$, 곧 $\mu > 1$인 것과 같으며, $p = 0$인 것은 $\mu = 1$인 것과 같다.

**4의 증명.** (1)에 의해 $g'(0) = \mu$이고 $g'(p) = \mu - 2(\mu - 1) = 2 - \mu$이다. $1 < \mu < 3$이면 $|2 - \mu| < 1$이고 $\mu > 3$이면 $|2 - \mu| > 1$이다. [[attracting-and-repelling-fixed-points|끌어당기는 고정점과 밀어내는 고정점]]의 (1), (2)를 쓴다. $[0, 1]$로 제한해도 [[derivative]]의 (2)에 의해 미분계수가 같다.

**5의 증명.** $x \in [0, 1]$이면 $0 \le \mu(1 - x) \le 1$이므로 $0 \le g(x) \le x$이다. (2)에 의해 모든 $g^n(x)$가 $[0, 1]$에 속하므로 $n$번째 항이 $g^n(x)$인 수열은 단조감소이고 $0$ 이상이다. [[monotone-convergence-theorem|단조수렴정리]]와 반복의 (5)에 의해 이것은 $g$의 고정점 $q$로 수렴하고, [[limits-preserve-inequalities]]의 (3)에 의해 $q \in [0, 1]$이다. $\mu = 0$이면 고정점은 $0$뿐이고, $0 < \mu \le 1$이면 $p = 1 - \mu^{-1} \le 0$이므로 $[0, 1]$에 있는 고정점은 $0$뿐이다. 따라서 $q = 0$이다.

**6의 증명.** $g(0) = g(1) = 0$이므로 둘째 문장은 분명하다. $x \in (0, 1)$이면 $0 < g(x) \le \frac{\mu}{4} < 1$이므로 모든 $g^n(x)$가 $(0, 1)$에 속한다.

**$1 < \mu \le 2$인 경우.** $0 < p \le \frac12$이다. $0 < x \le p$이면 (3)에 의해 $g(x) \ge x$이고, $g$가 $\frac12$ 이하에서 순증가하므로 $g(x) \le g(p) = p$이다. 따라서 $n$번째 항이 $g^n(x)$인 수열은 단조증가이고 모든 항이 $x$ 이상 $p$ 이하이다. 앞에서처럼 이것은 $x \le q \le p$인 고정점 $q$로 수렴하고, $q > 0$이므로 $q = p$이다. $p \le x \le \frac12$이면 같은 꼴로 $p = g(p) \le g(x) \le x$이므로 수열은 단조감소이고 모든 항이 $p$ 이상이며, 극한은 $p$ 이상인 고정점이므로 $p$이다. $\frac12 < x < 1$이면 $0 < 1 - x < \frac12$이고 $g(x) = g(1 - x)$이므로 $n \ge 1$에서 $g^n(x) = g^n(1 - x)$이다. $1 - x$에 앞의 두 경우를 쓴다.

**$2 < \mu \le 3$인 경우.** $c = \mu^{-1}$이라 하면 $0 < c < \frac12 < p < 1$이고 $g(c) = 1 - c = p$이다. $K = [c, p]$, $h = g^2$이라 하자.

(가) $h(K) \subseteq K$이다. (1)에 의해 $x \in K$이면 $p \le g(x) \le \frac{\mu}{4}$이다. $c \le x \le \frac12$이면 $g(x) \ge g(c) = p$이고 $\frac12 \le x \le p$이면 $g(x) \ge g(p) = p$이기 때문이다. $p > \frac12$이고 $g$는 $\frac12$ 이상에서 순감소하므로 $g\left(\frac{\mu}{4}\right) \le h(x) \le g(p) = p$이다. $g\left(\frac{\mu}{4}\right) = \dfrac{\mu^2(4 - \mu)}{16}$이고
$$
\begin{aligned}
&\mu^3(4 - \mu) - 16 \\
&\quad = (\mu - 2)\bigl(4\mu + 8 - \mu^2(\mu - 2)\bigr)
\end{aligned}
$$
이다. $2 < \mu \le 3$이면 $\mu^2(\mu - 2) \le 9 < 4\mu + 8$이므로 오른쪽은 양수이다. 따라서 $g\left(\frac{\mu}{4}\right) > \mu^{-1} = c$이고 $h(x) \in K$이다.

(나) $x \in K$이면 $h(x) \ge x$이다. (3)의 둘째 등식을 두 번 쓰면 $h(x) - p = (x - p)(1 - \mu x)(1 - \mu g(x))$이고, 전개하여 정리하면
$$
\begin{aligned}
&h(x) - x = \mu x(p - x)\,r(x), \\
&r(x) = \mu^2x^2 - \mu(\mu + 1)x + \mu + 1 \\
&\quad = \Bigl(\mu x - \frac{\mu + 1}{2}\Bigr)^2 \\
&\qquad + \frac{(\mu + 1)(3 - \mu)}{4}
\end{aligned}
$$
이다. $\mu \le 3$이므로 $r(x) \ge 0$이고, $x \in K$이면 $\mu x(p - x) \ge 0$이다.

(다) $x \in K$이면 $g^n(x)$는 $p$로 수렴한다. (가), (나)에 의해 $n$번째 항이 $h^n(x)$인 수열은 단조증가이고 모든 항이 $K$에 속하므로, 단조수렴정리와 반복의 (5)에 의해 $h(q) = q$인 $q \in K$로 수렴한다. $\mu q > 0$이므로 $q = p$이거나 $r(q) = 0$이다. $r(q) = 0$이면 두 항이 모두 $0$이므로 $\mu = 3$이고 $3q = 2$, 곧 $q = \frac23 = p$이다. 따라서 어느 쪽이든 $q = p$이다. $g$는 연속이므로 $g^{2n+1}(x) = g(h^n(x))$는 $g(p) = p$로 수렴한다([[continuity-preserves-convergence|연속함수와 수렴]]의 (2)). 짝수 번째와 홀수 번째 항이 모두 $p$로 수렴하므로, 양의 실수 $\varepsilon$마다 두 쪽에 통하는 번호를 잡으면 $g^n(x)$가 $p$로 수렴한다.

(라) $0 < x < c$이면 $g^N(x) \in K$인 자연수 $N$이 있다. 모든 $n \ge 0$에서 $g^n(x) < c$라고 하자. $c < p$이므로 (3)에 의해 수열은 단조증가이고, $x \le q \le c$인 고정점 $q$로 수렴한다. 그런데 $0 < q < p$이므로 이런 고정점은 없다. 따라서 $g^n(x) \ge c$인 $n$이 있고, 가장 작은 것을 $N$이라 하면 $N \ge 1$이고 $0 < g^{N-1}(x) < c < \frac12$이다. $g$가 $\frac12$ 이하에서 순증가하므로 $c \le g^N(x) < g(c) = p$이다. (다)를 $g^N(x)$에 쓰면 $g^{N+n}(x)$가 $p$로 수렴하고, 따라서 $g^n(x)$도 $p$로 수렴한다.

(마) $p < x < 1$이면 $p > \frac12$이고 $g$가 $\frac12$ 이상에서 순감소하므로 $0 < g(x) < g(p) = p$이다. $g(x)$는 $(0, c)$나 $K$의 원소이므로 (다), (라)에 의해 $g^{n}(g(x)) = g^{n+1}(x)$가 $p$로 수렴한다.

**7의 증명.** $\mu = 2$이면 $1 - 2g(x) = 1 - 4x + 4x^2 = (1 - 2x)^2$이다. $1 - 2g^n(x) = (1 - 2x)^{2^n}$이면 $1 - 2g^{n+1}(x) = \bigl(1 - 2g^n(x)\bigr)^2 = (1 - 2x)^{2 \cdot 2^n}$이다. $n = 0$에서는 양변이 $1 - 2x$이므로 귀납법에 의해 성립하고, $g^n(x)$에 대해 풀면 결론의 식이다.
:::

## 예시와 반례

:::example[μ = 5/2 일 때의 몇 걸음]
$\mu = \frac52$이면 $p = 1 - \frac25 = \frac35$이고 $g'(p) = -\frac12$입니다. $\frac15$에서 출발하면 $g\left(\frac15\right) = \frac52 \cdot \frac15 \cdot \frac45 = \frac25$, $g\left(\frac25\right) = \frac52 \cdot \frac25 \cdot \frac35 = \frac35$이므로 두 번 만에 $p$에 닿습니다. $\frac12$에서 출발하면 $\frac58 = 0.625$, $\frac{75}{128} = 0.5859375$로 $0.6$의 양쪽을 번갈아 오가며 다가갑니다.
:::

:::example[μ = 2 일 때의 빠른 수렴]
$\mu = 2$이면 $p = \frac12$입니다. $x = \frac14$이면 $1 - 2x = \frac12$이므로 (7)에 의해 $g^n\left(\frac14\right) = \frac12 - \left(\frac12\right)^{2^n + 1}$입니다. $\frac12$과의 차이는 $n = 1, 2, 3$에서 $\frac18$, $\frac{1}{32}$, $\frac{1}{512}$입니다. $g'\left(\frac12\right) = 0$이어서 차이가 한 번에 제곱꼴로 줄어듭니다.
:::

:::example[μ = 3 일 때의 느린 수렴]
$\mu = 3$이면 $p = \frac23$입니다. $\frac12$에서 출발하면 $\frac34$, $\frac{9}{16} = 0.5625$, $0.73828125$, $0.5796\ldots$로 $0.6666\ldots$의 양쪽을 오갑니다. (6)에 의해 $\frac23$으로 수렴하지만, 여덟 번 뒤에도 $0.5971\ldots$에 있습니다.
:::

:::counterexample[μ = 4 일 때 수렴하지 않는 궤도]
$\mu = 4$이면 $p = \frac34$이고 $g'(p) = -2$이므로 $p$는 밀어냅니다. (6)의 결론은 $\mu \le 3$을 넘으면 성립하지 않을 수 있습니다. $x = \dfrac{5 + \sqrt5}{8}$이면 $1 - x = \dfrac{3 - \sqrt5}{8}$이고
$$
\begin{aligned}
g(x) &= \frac{(5 + \sqrt5)(3 - \sqrt5)}{16} \\
&= \frac{10 - 2\sqrt5}{16} = \frac{5 - \sqrt5}{8}
\end{aligned}
$$
입니다. 같은 셈으로 $g\left(\dfrac{5 - \sqrt5}{8}\right) = \dfrac{(5 - \sqrt5)(3 + \sqrt5)}{16} = \dfrac{5 + \sqrt5}{8}$이므로, $g^n(x)$는 두 값을 번갈아 갖고 수렴하지 않습니다.
:::

## 확인 질문

:::check[0 으로 가는 점과 가지 않는 점]
$\mu = \frac32$일 때 $x = \frac{9}{10}$과 $x = 1$에서 출발하면 $g^n(x)$는 각각 어디로 수렴할까요?

---

$1 < \mu \le 3$이므로 (6)을 씁니다. $\frac{9}{10} \in (0, 1)$이므로 $p = 1 - \frac23 = \frac13$으로 수렴합니다. $x = 1$이면 $g(1) = 0$이고 그 뒤로 계속 $0$입니다. $\frac{9}{10}$의 다음 점 $g\left(\frac{9}{10}\right) = 0.135$는 $0$에 꽤 가깝지만, $0$은 밀어내는 고정점이므로 다시 멀어져 $\frac13$으로 갑니다.
:::

:::check[구간 밖의 점]
$\mu = 1$이고 $x < 0$이면 $g^n(x)$는 $0$으로 수렴할까요?

---

아닙니다. $\mu = 1$이면 $g(x) = x - x^2$이고, $x < 0$이면 $g(x) < x < 0$입니다. 따라서 수열은 단조감소이고 모든 항이 $x$ 이하이므로 $0$으로 수렴하지 않습니다. 사실 아래로 유계도 아닙니다. 아래로 유계라면 단조수렴정리와 반복의 (5)에 의해 음수인 고정점으로 수렴해야 하는데, (3)에 의해 $\mu = 1$일 때 고정점은 $0$뿐입니다. (5)에서 $x \in [0, 1]$이라는 가정을 뺄 수 없습니다.
:::
