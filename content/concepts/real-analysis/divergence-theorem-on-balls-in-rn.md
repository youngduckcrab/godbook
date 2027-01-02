---
title: 공 위의 발산 정리와 구면 평균의 도함수
title_en: Divergence Theorem on Balls and Derivatives of Spherical Means
aliases: [공 위의 발산 정리, 구면 평균의 도함수, ℝⁿ 의 평균값 성질, 다르부 방정식, 오일러–푸아송–다르부 방정식, divergence theorem on a ball, mean value property, Darboux equation, Euler–Poisson–Darboux equation]
kind: theorem
field: real-analysis
msc: ["26B20", "35B05", "35J05", "35L05"]
level: grad
summary: "연속미분가능한 벡터장의 발산을 공 위에서 적분하면 구면에서 바깥으로 나가는 양이 된다. 이것으로 구면 평균을 반지름에 대하여 미분한 것이 공 위의 라플라시안의 적분임을 얻는다. 조화함수의 평균값 성질과 그 역, 라플라시안의 부호와 평균의 비교, 구면 평균이 중심과 반지름의 함수로서 만족하는 다르부 방정식이 따라 나온다."
requires: [spherical-mean-in-rn, polar-coordinates-in-rn, integral-on-an-open-set, properties-of-integral-over-jordan-sets, classical-and-weak-solutions, square-integrable-functions-on-an-open-set, vector-fields-and-forms, harmonic-function-in-rn, volume-of-the-n-ball, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, heine-borel-in-rn, distance-to-a-set, rn-identifications-and-concatenation, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, chain-rule-for-total-derivative, partial-differential-equation, continuously-differentiable, derivative-and-monotonicity, fundamental-theorem-of-calculus-second-form, finite-sum-of-reals]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Laplace Equation 장, Harmonic Functions 절, laplace.tex:137–179, 183–187, 276–307; Maximum Principle 절, laplace.tex:437–480; Wave Equation in ℝⁿ 장, Higher Odd Dimensional Spaces 소절, wave_equ_Rn.tex:575–625"
    checked: original
    note: "출처는 일반 영역의 발산 정리를 받아들이고, 구면 평균을 반지름으로 미분하여 평균값 성질과 그 역, 라플라시안이 0 이상인 것과 평균값 부등식의 관계를 얻는다. 이 항목은 공 위의 발산 정리를 반지름 방향의 잘라내는 함수로 직접 증명하고 나머지는 같은 길로 간다. 다르부 방정식의 증명도 출처와 같이 r^{n−1}과 구면 평균의 도함수의 곱을 공 위의 적분으로 쓰고 미분한다. 출처의 다르부 방정식의 명제는 r ≠ 0 인지를 따로 나누지 않고 식을 적으며, 이 항목은 r = 0 에서의 도함수의 값을 (4)의 (iii)으로 나누어 적는다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절 (1.11), (1.12) (p.10), (1.19)와 그 역 (p.16), (1.20) (p.17)"
    checked: original
    note: "공의 경계 위의 평균을 반지름으로 미분한 것이 공 위의 라플라시안의 평균에 r/n 을 곱한 것이라는 식 (1.12)와, 두 번 연속미분가능한 함수가 평균값 성질을 가지면 조화함수라는 말이 있다. (1.20)은 라플라시안이 0 이하인 함수의 공 위의 평균이 반지름에 대하여 늘지 않고 0 이상이면 줄지 않는다는 것이며, (3)의 (ii)와 같은 내용을 약한 뜻의 라플라시안으로 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$, [[norm-in-inner-product-space|노름]], [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], $k$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다. $\mathbb{S}^{n-1}$, $\mathsf{m}$, 구면 평균 $M_{u,p}$는 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]], $\kappa_n$은 [[volume-of-the-n-ball|n차원 공의 부피]], 공 위의 적분은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다. $n\kappa_nr^{n-1}$은 반지름이 $r$인 구면의 넓이의 자리에 있는 수이다.

$U$는 $\mathbb{R}^n$의 열린집합이고 $p \in U$, $R > 0$이며 [[open-ball|닫힌 공]] $C(p, R)$은 $U$에 포함된다. (1)–(3)에서 $0 < r \le R$이다.

1. (공 위의 발산 정리) $X : U \to \mathbb{R}^n$이 연속미분가능하면
   $$
   \begin{aligned}
   &\int_{B(p, r)} \operatorname{div} X \\
   &\ = n\kappa_nr^{n-1}\,\mathsf{m}\bigl(\langle X(p + r\omega), \omega \rangle\bigr)
   \end{aligned}
   $$
   이다.
2. (구면 평균의 도함수) $u : U \to \mathbb{R}$가 연속미분가능하면 $M_{u,p}$는 $[0, R]$에서 [[continuously-differentiable|연속미분가능]]하고, $0 \le s \le R$에서
   $$
   \begin{aligned}
   &M_{u,p}'(s) \\
   &\quad = \mathsf{m}\bigl(\langle \operatorname{grad} u(p + s\omega), \omega \rangle\bigr)
   \end{aligned}
   $$
   이며 $M_{u,p}'(0) = 0$이다. $u$가 두 번 연속미분가능하면
   $$
   M_{u,p}'(r) = \frac{1}{n\kappa_nr^{n-1}}\int_{B(p, r)} \operatorname{lap} u
   $$
   이다.
3. (평균값 성질) $u : U \to \mathbb{R}$가 두 번 연속미분가능하다고 하자.
   - (i) $u$가 $U$ 위의 조화함수이면
     $$
     \begin{aligned}
     u(p) &= M_{u,p}(r) \\
     &= \frac{1}{\kappa_nr^n}\int_{B(p, r)} u
     \end{aligned}
     $$
     이다.
   - (ii) $U$에서 $\operatorname{lap} u \ge 0$이면 $M_{u,p}$는 $[0, R]$에서 단조증가이고
     $$
     \begin{gathered}
     u(p) \le M_{u,p}(r), \\
     u(p) \le \frac{1}{\kappa_nr^n}\int_{B(p, r)} u
     \end{gathered}
     $$
     이다. $\operatorname{lap} u \le 0$이면 $M_{u,p}$는 단조감소이고 부등호의 방향이 모두 바뀐다.
   - (iii) (거꾸로) $U$의 모든 점 $q$에 대하여 양수 $\delta$가 있어 $C(q, \delta) \subseteq U$이고, $0 < \rho \le \delta$인 모든 $\rho$에서 $u(q) = M_{u,q}(\rho)$이거나, $0 < \rho \le \delta$인 모든 $\rho$에서 $u(q) = \frac{1}{\kappa_n\rho^n}\int_{B(q, \rho)} u$이면, $u$는 $U$ 위의 조화함수이다.
4. (**다르부 방정식**) $k$가 $0$ 이상인 정수이고 $W \subseteq \mathbb{R}^n$이 열린집합이며 $u : W \to \mathbb{R}$가 $k$번 연속미분가능하다고 하자. $C(x, 0) = \{x\}$로 두고
   $$
   \begin{aligned}
   O = \{&x \frown r : x \in \mathbb{R}^n,\ r \in \mathbb{R}, \\
   &C(x, |r|) \subseteq W\}
   \end{aligned}
   $$
   로 쓴다($x \frown r$는 [[rn-identifications-and-concatenation|이어 붙인 벡터]] $x \frown re_1$이다). $O$는 $\mathbb{R}^{n+1}$의 열린집합이다. $x \frown r \in O$에서 $M(x, r) = \mathsf{m}(u(x + r\omega))$로 두고, $x$의 좌표에 대한 편도함수를 $\partial_i$($1 \le i \le n$), $r$에 대한 편도함수를 $\partial_r$, $\operatorname{lap}_x = \sum_{i=1}^{n} \partial_i\partial_i$로 쓴다.
   - (i) $M$은 $O$에서 $k$번 연속미분가능하고 $M(x, -r) = M(x, r)$, $x \in W$에서 $M(x, 0) = u(x)$이다.
   - (ii) $k \ge 2$이면 $r \ne 0$인 $O$의 모든 점에서
     $$
     \begin{aligned}
     &\partial_r\partial_rM + \frac{n - 1}{r}\,\partial_rM \\
     &\quad = \operatorname{lap}_xM \\
     &\quad = \mathsf{m}\bigl((\operatorname{lap} u)(x + r\omega)\bigr)
     \end{aligned}
     $$
     이다.
   - (iii) $k \ge 2$이면 모든 $x \in W$에서
     $$
     \begin{gathered}
     \partial_rM(x, 0) = 0, \\
     \partial_r\partial_rM(x, 0) = \frac{1}{n}\operatorname{lap} u(x)
     \end{gathered}
     $$
     이다.

   $W = \mathbb{R}^n$이면 $O = \mathbb{R}^{n+1}$이다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product, its norm and the Euclidean metric. The operators $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{lap}$, harmonic functions, $k$ times continuous differentiability, the sphere $\mathbb{S}^{n-1}$, the mean $\mathsf{m}$, the spherical mean $M_{u,p}$, the volume $\kappa_n$ of the unit ball and integrals over balls are as in the corresponding entries. The number $n\kappa_nr^{n-1}$ stands in the place of the area of the sphere of radius $r$.

Let $U$ be an open subset of $\mathbb{R}^n$, $p \in U$ and $R > 0$, with the closed ball $C(p, R)$ contained in $U$. In (1)–(3) let $0 < r \le R$.

1. (Divergence theorem on balls) If $X : U \to \mathbb{R}^n$ is continuously differentiable, then
   $$
   \begin{aligned}
   &\int_{B(p, r)} \operatorname{div} X \\
   &\ = n\kappa_nr^{n-1}\,\mathsf{m}\bigl(\langle X(p + r\omega), \omega \rangle\bigr).
   \end{aligned}
   $$
2. (Derivative of the spherical mean) If $u : U \to \mathbb{R}$ is continuously differentiable, then $M_{u,p}$ is continuously differentiable on $[0, R]$, with
   $$
   \begin{aligned}
   &M_{u,p}'(s) \\
   &\quad = \mathsf{m}\bigl(\langle \operatorname{grad} u(p + s\omega), \omega \rangle\bigr)
   \end{aligned}
   $$
   for $0 \le s \le R$ and $M_{u,p}'(0) = 0$. If $u$ is twice continuously differentiable, then
   $$
   M_{u,p}'(r) = \frac{1}{n\kappa_nr^{n-1}}\int_{B(p, r)} \operatorname{lap} u.
   $$
3. (Mean value property) Let $u : U \to \mathbb{R}$ be twice continuously differentiable.
   - (i) If $u$ is harmonic on $U$, then
     $$
     \begin{aligned}
     u(p) &= M_{u,p}(r) \\
     &= \frac{1}{\kappa_nr^n}\int_{B(p, r)} u.
     \end{aligned}
     $$
   - (ii) If $\operatorname{lap} u \ge 0$ on $U$, then $M_{u,p}$ is increasing on $[0, R]$ and
     $$
     \begin{gathered}
     u(p) \le M_{u,p}(r), \\
     u(p) \le \frac{1}{\kappa_nr^n}\int_{B(p, r)} u.
     \end{gathered}
     $$
     If $\operatorname{lap} u \le 0$, then $M_{u,p}$ is decreasing and all inequalities are reversed.
   - (iii) (Converse) Suppose that for every $q \in U$ there is a positive $\delta$ with $C(q, \delta) \subseteq U$ such that either $u(q) = M_{u,q}(\rho)$ for all $0 < \rho \le \delta$, or $u(q) = \frac{1}{\kappa_n\rho^n}\int_{B(q, \rho)} u$ for all $0 < \rho \le \delta$. Then $u$ is harmonic on $U$.
4. (**Darboux equation**) Let $k$ be a nonnegative integer, $W \subseteq \mathbb{R}^n$ open and $u : W \to \mathbb{R}$ $k$ times continuously differentiable. With $C(x, 0) = \{x\}$ write
   $$
   \begin{aligned}
   O = \{&x \frown r : x \in \mathbb{R}^n,\ r \in \mathbb{R}, \\
   &C(x, |r|) \subseteq W\},
   \end{aligned}
   $$
   where $x \frown r$ is the concatenated vector $x \frown re_1$. This is an open subset of $\mathbb{R}^{n+1}$. For $x \frown r \in O$ put $M(x, r) = \mathsf{m}(u(x + r\omega))$. Let $\partial_i$ ($1 \le i \le n$) be the partial derivatives in the coordinates of $x$, $\partial_r$ the one in $r$, and $\operatorname{lap}_x = \sum_{i=1}^{n} \partial_i\partial_i$.
   - (i) $M$ is $k$ times continuously differentiable on $O$, $M(x, -r) = M(x, r)$, and $M(x, 0) = u(x)$ for $x \in W$.
   - (ii) If $k \ge 2$, then at every point of $O$ with $r \ne 0$
     $$
     \begin{aligned}
     &\partial_r\partial_rM + \frac{n - 1}{r}\,\partial_rM \\
     &\quad = \operatorname{lap}_xM \\
     &\quad = \mathsf{m}\bigl((\operatorname{lap} u)(x + r\omega)\bigr).
     \end{aligned}
     $$
   - (iii) If $k \ge 2$, then for every $x \in W$
     $$
     \begin{gathered}
     \partial_rM(x, 0) = 0, \\
     \partial_r\partial_rM(x, 0) = \frac{1}{n}\operatorname{lap} u(x).
     \end{gathered}
     $$

   If $W = \mathbb{R}^n$, then $O = \mathbb{R}^{n+1}$.
:::

## 직관

발산은 한 점에서 흘러나오는 양입니다. 공 안에서 흘러나온 것을 모두 더하면 구면을 지나 밖으로 나간 양과 같습니다. 구면 위의 점 $p + r\omega$에서 바깥 단위 법선은 $\omega$이므로 나가는 양의 평균은 $\mathsf{m}(\langle X(p + r\omega), \omega \rangle)$이고, 구면의 넓이 $n\kappa_nr^{n-1}$을 곱하면 전체가 됩니다.

(2)는 이것을 $X = \operatorname{grad} u$에 쓴 것입니다. 구면을 조금 키울 때 $u$의 평균이 얼마나 변하는지는 바깥 방향의 기울기의 평균이고, 그것은 공 안의 라플라시안의 합입니다. 그래서 라플라시안은 $u(p)$가 둘레의 평균보다 얼마나 낮은지를 재는 양입니다. $0$이면 평균과 같고, $0$ 이상이면 평균 이하입니다.

(4)는 구면 평균을 중심 $x$와 반지름 $r$의 함수로 봅니다. 왼쪽은 반지름만의 함수에 대한 라플라시안의 꼴이고 오른쪽은 중심에 대한 라플라시안입니다. 여러 차원의 파동방정식 $\partial_t\partial_tu = \operatorname{lap} u$를 풀 때, 해의 구면 평균은 $t$와 $r$ 두 변수만의 방정식을 만족하게 됩니다. $n = 3$이면 $rM$이 한 차원의 파동방정식을 만족해 바로 풀립니다.

## 증명

:::idea
(1)은 공의 지시함수를 연속미분가능한 함수로 바꾸어 얻습니다. $C(p, r)$ 밖에서 $0$이고 조금 안쪽에서 $1$인 반지름만의 함수 $\varphi$에는 경계의 항이 없는 부분적분을 쓸 수 있습니다. $\varphi$의 기울기는 구면 가까이의 얇은 껍질에만 있고 그 적분은 극좌표로 계산됩니다. 나머지는 모두 (1)과 구면 평균의 매개변수에 대한 미분에서 나옵니다.
:::

:::hint
$[r - \delta, r]$에서 $\psi(t) = 6(t - r + \delta)(r - t)/\delta^3$은 $0$ 이상이고 적분이 $1$입니다. $-\psi$를 도함수로 갖는 함수를 $\eta$라 하고 $\varphi(x) = \eta(\lVert x - p \rVert)$로 두세요.
:::

:::hint
(3)의 (iii)에서는 평균의 도함수가 $0$이므로 작은 공마다 라플라시안의 적분이 $0$입니다. 라플라시안이 $q$에서 $0$이 아니라면 작은 공에서 부호가 일정합니다.
:::

:::hint
(4)의 (ii)에서는 $r^{n-1}\partial_rM(x, r) = \frac{1}{n\kappa_n}\int_{B(x, r)} \operatorname{lap} u$의 양쪽을 $r$로 미분하세요.
:::

:::proof
[[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]을 "평균", [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]을 "극좌표", [[integral-on-an-open-set|열린집합 위의 적분]]을 "적분"으로 줄여 쓴다. 공의 구면은 부피가 $0$이므로 $C(p, r)$에서 연속인 함수의 $C(p, r)$ 위의 적분과 $B(p, r)$ 위의 적분은 같다([[properties-of-integral-over-jordan-sets|집합 위의 적분의 성질]]의 (6)의 (ii), 적분 (8)의 (i)).

**1의 증명.** $0 < \delta < r$이라 하고, $r - \delta \le t \le r$에서 $\psi(t) = 6(t - r + \delta)(r - t)\delta^{-3}$, 다른 실수 $t$에서 $\psi(t) = 0$으로 정한다. $\psi : \mathbb{R} \to \mathbb{R}$는 연속이고 $0$ 이상이며
$$
\int_{r-\delta}^{r} \psi = \frac{6}{\delta^3}\int_0^\delta \tau(\delta - \tau)\,d\tau = 1
$$
이다. $\eta(t) = 1 - \int_{r-\delta}^t \psi$로 정하면 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 둘째 꼴]]의 (4)에 의해 $\eta$는 연속미분가능하고 $\eta' = -\psi$이며, $t \le r - \delta$이면 $\eta(t) = 1$, $t \ge r$이면 $\eta(t) = 0$이고, 모든 $t$에서 $0 \le \eta(t) \le 1$이다.

$x \in U$에서 $\varphi(x) = \eta(\lVert x - p \rVert)$로 둔다. $B(p, r - \delta)$에서 $\varphi = 1$이다. [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)에 의해 $U - \{p\}$에서 $\lVert x - p \rVert$는 연속미분가능하고 그 그래디언트는 $(x - p)/\lVert x - p \rVert$이다. [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (6)에 의해 $\varphi$는 $U - \{p\}$에서 연속미분가능하고, $p$의 둘레에서 상수이므로 $U$에서 연속미분가능하다. $x \ne p$에서
$$
\operatorname{grad} \varphi(x) = -\psi(\lVert x - p \rVert)\,\frac{x - p}{\lVert x - p \rVert}
$$
이며 $\operatorname{grad} \varphi(p) = 0$이다. $\varphi$는 콤팩트 집합 $C(p, r) \subseteq U$ 밖에서 $0$이므로 $\varphi \in C_c^1(U)$이다([[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 기호). [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)에 의해
$$
\int_U \varphi\operatorname{div} X = -\int_U \langle \operatorname{grad} \varphi, X \rangle
$$
이다. 이것을 (가)라 부른다.

(오른쪽) $Y = -\langle \operatorname{grad} \varphi, X \rangle$는 $U$에서 연속이고 $C(p, r)$ 밖에서 $0$이므로 적분 (5)의 (ii)에 의해 $\int_U Y = \int_{C(p, r)} Y = \int_{B(p, r)} Y$이다. $0 \le s \le R$에서 $N(s) = \mathsf{m}(\langle X(p + s\omega), \omega \rangle)$로 쓰면 $0 < s < r$에서 $Y(p + s\omega) = \psi(s)\langle X(p + s\omega), \omega \rangle$이므로 $M_{Y,p}(s) = \psi(s)N(s)$이다. 중심은 빼도 되므로 극좌표 (1)에 의해
$$
\int_U Y = n\kappa_n\int_{r-\delta}^{r} s^{n-1}\psi(s)N(s)\,ds
$$
이다. $N$은 평균 (5)의 (i)에 의해 $[0, R]$에서 연속이다. $\int_{r-\delta}^r \psi = 1$이고 $\psi \ge 0$이므로 이 값과 $n\kappa_nr^{n-1}N(r)$의 차는
$$
n\kappa_n\max_{r - \delta \le s \le r} |s^{n-1}N(s) - r^{n-1}N(r)|
$$
이하이고, $\delta$가 $0$으로 갈 때 $0$으로 간다.

(왼쪽) 같은 까닭으로 $\int_U \varphi\operatorname{div} X = \int_{B(p, r)} \varphi\operatorname{div} X$이다. [[heine-borel-in-rn|하이네–보렐 정리]]의 (4)에 의해 $C(p, r)$에서 $|\operatorname{div} X| \le \beta$인 실수 $\beta$가 있다. $1 - \varphi$는 $B(p, r - \delta)$에서 $0$이고 $0$ 이상 $1$ 이하이므로
$$
\begin{aligned}
&\Bigl|\int_{B(p, r)} (1 - \varphi)\operatorname{div} X\Bigr| \\
&\quad \le \beta\kappa_n\bigl(r^n - (r - \delta)^n\bigr)
\end{aligned}
$$
이고, 오른쪽은 $\delta$와 함께 $0$으로 간다. (가)에서 $\delta$를 $0$으로 보내면 (1)이 나온다.

**2의 증명.** $(s, \omega) \in [0, R] \times \mathbb{S}^{n-1}$에서 $F(s, \omega) = u(p + s\omega)$로 둔다. $p + s\omega \in C(p, R) \subseteq U$이므로 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (5)에 의해 $F(\cdot, \omega)$는 미분가능하고 도함수의 값은 $\langle \operatorname{grad} u(p + s\omega), \omega \rangle$이며, 이것은 $(s, \omega)$의 연속함수이다. 평균 (5)의 (ii)에 의해 첫 문장의 식이 성립한다. $s = 0$이면 평균 (3)의 (i)에 의해 $M_{u,p}'(0) = \sum_{i=1}^{n} \partial_iu(p)\,\mathsf{m}(\omega_i) = 0$이다. $u$가 두 번 연속미분가능하면 $X = \operatorname{grad} u$는 연속미분가능하고 $\operatorname{div} X = \operatorname{lap} u$이므로 (1)에서 둘째 식이 나온다.

**3의 증명.** $M = M_{u,p}$라 하자. $M(0) = u(p)$이다(평균 (5)의 (iv)). 극좌표 (1)과 $\int_0^r ns^{n-1}\,ds = r^n$에 의해
$$
\frac{1}{\kappa_nr^n}\int_{B(p, r)} u = \frac{n}{r^n}\int_0^r s^{n-1}M(s)\,ds
$$
이다. 이것을 (나)라 부른다.

(i), (ii): $\operatorname{lap} u \ge 0$이면 (2)에 의해 $[0, R]$에서 $M' \ge 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $M$은 단조증가이고 $u(p) = M(0) \le M(s)$이다. (나)에 넣으면 공의 평균도 $u(p)$ 이상이다. $\operatorname{lap} u \le 0$이면 $-u$에 이것을 쓴다. $\operatorname{lap} u = 0$이면 두 경우가 모두 성립하므로 등호이다.

(iii): $q \in U$와 그 $\delta$를 잡는다. 먼저 공의 평균에 관한 조건이 성립한다고 하자. (나)를 $q$와 $\rho$에 쓰면 $0 < \rho \le \delta$에서 $n\int_0^\rho s^{n-1}M_{u,q}(s)\,ds = \rho^nu(q)$이다. 양쪽을 $\rho$로 미분하면 $n\rho^{n-1}M_{u,q}(\rho) = n\rho^{n-1}u(q)$이므로 구면 평균에 관한 조건도 성립한다. 그러므로 어느 경우에도 $M_{u,q}$는 $(0, \delta]$에서 상수이고, (2)에 의해 $0 < \rho \le \delta$인 모든 $\rho$에서 $\int_{B(q, \rho)} \operatorname{lap} u = 0$이다. $\operatorname{lap} u(q) \ne 0$이라 하자. $-u$로 바꾸어도 가정이 그대로이므로 $\operatorname{lap} u(q) > 0$이라 해도 된다. $\operatorname{lap} u$는 연속이므로 어떤 $\rho \le \delta$에 대하여 $B(q, \rho)$에서 양수이고, 그 적분이 $0$이므로 적분 (7)의 (i)에 의해 $\operatorname{lap} u(q) = 0$이다. 모순이다.

**4의 증명.** ($O$는 열린집합이다) $W = \mathbb{R}^n$이면 $O = \mathbb{R}^{n+1}$이다. $W \ne \mathbb{R}^n$이고 $x_0 \frown r_0 \in O$라 하자. $F_0 = \mathbb{R}^n - W$는 공집합이 아닌 닫힌집합이고, [[distance-to-a-set|점과 집합 사이의 거리]]의 (3), (5)에 의해 $\operatorname{dist}(y, F_0)$는 $y$의 연속함수로서 콤팩트 집합 $C(x_0, |r_0|) \subseteq W$에서 양수이다. 거기서의 최솟값을 $\delta$라 하자. $\lVert x - x_0 \rVert + |r - r_0| < \delta$이고 $y \in C(x, |r|)$라 하자. $y = x + |r|v$, $\lVert v \rVert \le 1$인 $v$를 잡고 $y_0 = x_0 + |r_0|v$로 두면 $y_0 \in C(x_0, |r_0|)$이고 $\lVert y - y_0 \rVert \le \lVert x - x_0 \rVert + |r - r_0| < \delta \le \operatorname{dist}(y_0, F_0)$이므로 $y \in W$이다. 따라서 $x \frown r \in O$이다.

(i) 둘째와 셋째 말은 평균 (5)의 (iv)이다. $\omega \in \mathbb{S}^{n-1}$마다 $F_\omega(x \frown r) = u(x + r\omega)$로 정한 $F_\omega : O \to \mathbb{R}$는 아핀 사상과 $u$의 합성이므로 $k$번 연속미분가능하다(k번 연속미분가능한 사상의 규칙의 (1), (5)). $k \ge 1$이면 연쇄법칙에 의해
$$
\begin{aligned}
\partial_iF_\omega(x \frown r) &= (\partial_iu)(x + r\omega), \\
\partial_rF_\omega(x \frown r) &= \sum_{i=1}^{n} \omega_i(\partial_iu)(x + r\omega)
\end{aligned}
$$
이다. 이것을 되풀이하면, 길이가 $k$ 이하인 [[partial-differential-equation|번호 열]] $\alpha$마다 $\partial_\alpha F_\omega(x \frown r)$는 $\omega$의 단항식에 $u$의 $k$계 이하의 편도함수의 $x + r\omega$에서의 값을 곱한 것 유한 개의 합이고, 따라서 $(x \frown r, \omega)$에 대하여 $O \times \mathbb{S}^{n-1}$에서 연속이다. 평균 (5)의 (iii)에 의해 $M$은 $k$번 연속미분가능하고 $\partial_\alpha M(x, r) = \mathsf{m}(\partial_\alpha F_\omega(x \frown r))$이다.

(ii) 첫째 식에서 $\operatorname{lap}_xM(x, r) = \mathsf{m}((\operatorname{lap} u)(x + r\omega))$이다. $x_0 \frown r_0 \in O$이고 $r_0 > 0$이라 하자. $O$가 열려 있으므로 $C(x_0, R_0) \subseteq W$인 $R_0 > r_0$이 있고, (2)에 의해 $0 < r \le R_0$에서
$$
r^{n-1}\,\partial_rM(x_0, r) = \frac{1}{n\kappa_n}\int_{B(x_0, r)} \operatorname{lap} u
$$
이다. 연속함수 $\operatorname{lap} u$에 극좌표 (5)를 쓰고 $r_0$에서 양쪽을 미분하면
$$
\begin{aligned}
&r_0^{n-1}\partial_r\partial_rM(x_0, r_0) \\
&\qquad + (n - 1)r_0^{n-2}\partial_rM(x_0, r_0) \\
&\quad = r_0^{n-1}\,\mathsf{m}\bigl((\operatorname{lap} u)(x_0 + r_0\omega)\bigr)
\end{aligned}
$$
이다. $r_0^{n-1}$로 나눈다. $r_0 < 0$이면, $M$이 $r$의 짝함수이므로 $\partial_rM$은 홀함수, $\partial_r\partial_rM$은 짝함수이고, $\frac{1}{r}\partial_rM$과 나머지 두 식도 짝함수이므로 $-r_0$에서의 등식과 같다.

(iii) (i)의 식에 의해 $\partial_rM(x, 0) = \sum_{i=1}^{n} \partial_iu(x)\,\mathsf{m}(\omega_i) = 0$이고, 평균 (3)의 (ii)에 의해
$$
\begin{aligned}
&\partial_r\partial_rM(x, 0) \\
&\quad = \sum_{i=1}^{n}\sum_{j=1}^{n} \mathsf{m}(\omega_i\omega_j)\,\partial_j\partial_iu(x) \\
&\quad = \frac{1}{n}\operatorname{lap} u(x)
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[거리의 제곱]
$u(x) = \lVert x \rVert^2$이면 $\lVert p + r\omega \rVert^2 = \lVert p \rVert^2 + 2r\langle p, \omega \rangle + r^2$이고 $\mathsf{m}(\langle p, \omega \rangle) = 0$이므로 $M_{u,p}(r) = \lVert p \rVert^2 + r^2$입니다. $\operatorname{lap} u = 2n$이므로 (2)의 오른쪽은 $\frac{2n\kappa_nr^n}{n\kappa_nr^{n-1}} = 2r$이고 $M_{u,p}'(r)$와 같습니다. 다르부 방정식은 $2 + \frac{n-1}{r} \cdot 2r = 2n$입니다.
:::

:::example[3차원에서 한 차원의 방정식으로]
$n = 3$이고 $u : \mathbb{R}^3 \to \mathbb{R}$가 두 번 연속미분가능하다고 합시다. $V(x, r) = rM(x, r)$로 두면 $r \ne 0$에서
$$
\begin{aligned}
\partial_r\partial_rV &= r\,\partial_r\partial_rM + 2\,\partial_rM \\
&= r\operatorname{lap}_xM = \operatorname{lap}_xV
\end{aligned}
$$
입니다. 일계 도함수의 항이 사라졌습니다. $r = 0$에서도 양쪽이 $0$이므로 성립합니다. 다른 $n$에서 $V = r^{(n-1)/2}M$으로 두면 $r > 0$에서 $\partial_r\partial_rV = \operatorname{lap}_xV + \frac{(n-1)(n-3)}{4r^2}V$가 되어 항이 하나 남습니다. 그 계수가 $0$인 것은 $n = 1$과 $n = 3$뿐입니다.
:::

:::counterexample[공 안에 구멍이 있으면]
$n \ge 2$이고 $x \ne 0$에서 $X(x) = \lVert x \rVert^{-n}x$라 합시다. $\mathbb{R}^n - \{0\}$의 모든 점에서 $\operatorname{div} X = n\lVert x \rVert^{-n} - n\lVert x \rVert^{-n-2}\lVert x \rVert^2 = 0$입니다. 그러나 모든 $r > 0$에서 $\langle X(r\omega), \omega \rangle = r^{1-n}$이므로 (1)의 오른쪽은 $n\kappa_n$입니다. 왼쪽을 원점을 뺀 공 위의 적분으로 읽으면 $0$이므로 등식이 깨집니다. $C(0, r)$이 $X$의 정의역에 포함되지 않기 때문입니다. 나가는 양 $n\kappa_n$은 모두 원점에서 나온 것입니다.
:::

:::counterexample[한 점에서만 평균값 성질을 가지면]
$u(x) = x_1^3$은 홀함수이므로 모든 $r$에서 $M_{u,0}(r) = 0 = u(0)$입니다. 그러나 $\operatorname{lap} u = 6x_1$은 영함수가 아닙니다. (3)의 (iii)은 $U$의 모든 점에서 평균값 성질을 요구합니다.
:::

## 확인 질문

:::check[$n = 1$일 때 (1)은 어떤 정리인가?]
$n\kappa_nr^{n-1} = 2$이고 $\mathsf{m}$은 두 점 $\omega = \pm e_1$에서의 값의 평균입니다. $X$를 한 변수 함수로 읽으면 오른쪽은 $2 \cdot \frac{1}{2}\bigl(X(p + r) - X(p - r)\bigr)$이고, (1)은 $\int_{p-r}^{p+r} X' = X(p + r) - X(p - r)$입니다. 미적분의 기본정리입니다.
:::

:::check[$r$가 $0$으로 갈 때 다르부 방정식의 두 항은 각각 얼마로 가는가?]
(iii)에 의해 $\partial_r\partial_rM$은 $\frac{1}{n}\operatorname{lap} u(x)$로 갑니다. $\partial_rM(x, 0) = 0$이므로 $\frac{1}{r}\partial_rM(x, r)$도 $\partial_r\partial_rM(x, 0) = \frac{1}{n}\operatorname{lap} u(x)$로 가고, 둘째 항은 $\frac{n-1}{n}\operatorname{lap} u(x)$로 갑니다. 합은 $\operatorname{lap} u(x)$이고 오른쪽의 극한과 같습니다.
:::
