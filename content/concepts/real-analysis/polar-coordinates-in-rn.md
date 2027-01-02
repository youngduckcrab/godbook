---
title: ℝⁿ 의 극좌표 적분
title_en: Integration in Polar Coordinates in ℝⁿ
aliases: [반지름과 구면 평균으로 나누어 적분하기, 방사형 함수의 적분, n차원 극좌표, 단위구면의 넓이, 공 위의 적분의 미분, polar coordinates, radial function, integration over spherical shells, area of the unit sphere]
kind: theorem
field: real-analysis
msc: ["26B15", "28A25", "35A08"]
level: grad
summary: "공이나 껍질 위의 적분은 반지름마다 구면 평균에 단위구면의 넓이와 반지름의 n − 1 거듭제곱을 곱해 반지름에 대하여 적분한 것이다. 거리만의 함수가 언제 적분가능한지, 거리의 거듭제곱이 원점이나 먼 곳에서 적분가능한 정확한 지수, 단위구면의 넓이를 감마함수로 쓴 식, 공 위의 적분을 반지름으로 미분하는 공식이 따라 나온다."
requires: [spherical-mean-in-rn, integral-on-an-open-set, change-of-variables-on-open-sets, weak-derivatives-of-classical-functions, volume-of-the-n-ball, properties-of-integral-over-jordan-sets, jordan-measurable-set-operations, euclidean-metric-on-rn, norm-in-inner-product-space, open-ball, heine-borel-in-rn, continuous-on-compact-is-uniformly-continuous, extended-nonnegative-reals, p-integrals, real-power, gamma-function, gamma-functional-equation, gamma-of-one-half, fundamental-theorem-of-calculus-second-form, continuously-differentiable]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in ℝⁿ 장, Higher Odd Dimensional Spaces 소절, wave_equ_Rn.tex:516–522; Laplace Equation 장, Harmonic Functions 절, laplace.tex:121–135, 223–245; Fundamental Solutions 절, laplace.tex:596–619"
    checked: original
    note: "출처는 단위구면의 넓이 2π^{n/2}/Γ(n/2)를, exp(−π|x|²)을 극좌표로 적분해 확인하라고 독자에게 맡긴다. 이 항목은 공의 부피의 점화식에서 얻는다. Harmonic Functions 절은 공 위의 적분을 반지름과 구면 적분의 반복적분으로 고쳐 쓰는 것을 증명 없이 쓴다. Fundamental Solutions 절은 같은 식으로 기본해의 절댓값을 공 위에서 적분하며, n > 2 인 경우는 이 항목의 (3)에서 지수가 n − 2 인 거듭제곱의 적분이다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "5.5절의 Second proof of Proposition 5.17 (p.153)"
    checked: original
    note: "극좌표 x = ϱθ 로 옮겨 쓰는 것이 나온다. 적분 공식의 증명은 그 자리에 없다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $p \in \mathbb{R}^n$이며, $\mathbb{R}^n$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$와 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 상자마다 적분가능, 절대적분가능, $\int_U f$와, $\mathbb{R}$의 열린집합 위의 이 말들은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, $[0, \infty]$는 [[extended-nonnegative-reals]]의 것이다. $\mathbb{S}^{n-1}$, $\mathsf{m}$과 구면 평균 $M_{f,p}$는 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]], $\kappa_n$은 [[volume-of-the-n-ball|n차원 공의 부피]], 양수의 실수 거듭제곱은 [[real-power]], $\Gamma$는 [[gamma-function|감마함수]]의 것이다.

$a$는 실수, $b$는 실수이거나 기호 $\infty$이고 $0 \le a < b$라 하자.
$$
A = \{x \in \mathbb{R}^n : a < \lVert x - p \rVert < b\}
$$
로 쓴다. $b = \infty$이면 둘째 부등식은 없는 것으로 읽는다. $a = 0$이면 $A$는 중심을 뺀 공이거나 한 점을 뺀 $\mathbb{R}^n$이다. $\int_a^b$는 $\mathbb{R}$의 열린집합 $\{r : a < r < b\}$ 위의 적분이다.

다음이 성립한다.

1. (연속함수) $f : A \to \mathbb{R}$가 연속이라 하자. $M_{f,p} : (a, b) \to \mathbb{R}$는 연속이다. $f \ge 0$이면 $[0, \infty]$에서
   $$
   \int_A f = n\kappa_n\int_a^b r^{n-1}M_{f,p}(r)\,dr
   $$
   이다. 부호를 가정하지 않으면, $f$가 $A$에서 절대적분가능한 것은 정확히
   $$
   \int_a^b r^{n-1}M_{|f|,p}(r)\,dr < \infty
   $$
   일 때이고, 그때 $r^{n-1}M_{f,p}(r)$는 $(a, b)$에서 절대적분가능하며 위의 식이 성립한다.
2. (구면에서 끊어진 함수) $E$가 $(a, b)$의 유한 부분집합이고, $f : A \to \mathbb{R}$를 $\{x \in A : \lVert x - p \rVert \notin E\}$로 제한한 것이 연속이며, $f$가 $A$에 포함되는 모든 콤팩트 집합에서 유계라 하자. 그러면 $f$는 $A$에서 상자마다 적분가능하고, $E$의 점에서 $M_{f,p}$와 $M_{|f|,p}$의 값을 어떤 실수로 정하든 (1)의 두 식과 절대적분가능의 판정이 그대로 성립한다($f \ge 0$인 경우에는 그 값을 $0$ 이상으로 정한다).
3. (방사형 함수) $\varphi : (a, b) \to \mathbb{R}$가 연속이고 $f(x) = \varphi(\lVert x - p \rVert)$이면 $M_{f,p} = \varphi$이다. 따라서 $\varphi \ge 0$이거나 $f$가 절대적분가능하면
   $$
   \int_A f = n\kappa_n\int_a^b r^{n-1}\varphi(r)\,dr
   $$
   이고, $f$가 절대적분가능한 것은 정확히 $\int_a^b r^{n-1}|\varphi(r)|\,dr < \infty$일 때이다. 특히 $R > 0$이고 $\alpha$가 실수이면 다음과 같다.
   - (i) $\int_{\{0 < \lVert x \rVert < R\}} \lVert x \rVert^{-\alpha}\,dx$는 정확히 $\alpha < n$일 때 유한하고, 그 값은 $\dfrac{n\kappa_nR^{n-\alpha}}{n - \alpha}$이다.
   - (ii) $\int_{\{\lVert x \rVert > R\}} \lVert x \rVert^{-\alpha}\,dx$는 정확히 $\alpha > n$일 때 유한하고, 그 값은 $\dfrac{n\kappa_nR^{n-\alpha}}{\alpha - n}$이다.
4. (단위구면의 넓이)
   $$
   n\kappa_n = \frac{2\pi^{n/2}}{\Gamma(n/2)}
   $$
   이다.
5. (공 위의 적분의 미분) $R > 0$이고 $S \subseteq \mathbb{R}^n$이 [[open-ball|닫힌 공]] $C(p, R)$을 품으며 $f : S \to \mathbb{R}$가 연속이라 하자. $I(0) = 0$, $0 < r \le R$에서 $I(r) = \int_{B(p, r)} f$로 정한 $I : [0, R] \to \mathbb{R}$는 [[continuously-differentiable|연속미분가능]]하고
   $$
   I'(r) = n\kappa_nr^{n-1}M_{f,p}(r)
   $$
   이다. $r = R$과 $r = 0$에서는 한쪽 미분계수이다.
:::

:::english
Let $n$ be a natural number and $p \in \mathbb{R}^n$, and give $\mathbb{R}^n$ the norm $\lVert \cdot \rVert$ and the Euclidean metric. Integrability on every box, absolute integrability and $\int_U f$, also for open subsets of $\mathbb{R}$, are as in the entry on the integral on an open set. The sphere $\mathbb{S}^{n-1}$, the mean $\mathsf{m}$ and the spherical mean $M_{f,p}$ are as in the entry on the mean over the sphere in $\mathbb{R}^n$, $\kappa_n$ is the volume of the unit ball, and $\Gamma$ is the gamma function.

Let $a$ be a real number and $b$ a real number or the symbol $\infty$, with $0 \le a < b$. Write
$$
A = \{x \in \mathbb{R}^n : a < \lVert x - p \rVert < b\},
$$
where the second inequality is void if $b = \infty$. If $a = 0$, then $A$ is a ball without its center or $\mathbb{R}^n$ without a point. The symbol $\int_a^b$ is the integral over the open set $\{r : a < r < b\}$ of $\mathbb{R}$.

The following hold.

1. (Continuous functions) Let $f : A \to \mathbb{R}$ be continuous. Then $M_{f,p} : (a, b) \to \mathbb{R}$ is continuous. If $f \ge 0$, then in $[0, \infty]$
   $$
   \int_A f = n\kappa_n\int_a^b r^{n-1}M_{f,p}(r)\,dr.
   $$
   Without an assumption on the sign, $f$ is absolutely integrable on $A$ if and only if
   $$
   \int_a^b r^{n-1}M_{|f|,p}(r)\,dr < \infty,
   $$
   and then $r^{n-1}M_{f,p}(r)$ is absolutely integrable on $(a, b)$ and the formula above holds.
2. (Functions broken along spheres) Let $E$ be a finite subset of $(a, b)$, let the restriction of $f : A \to \mathbb{R}$ to $\{x \in A : \lVert x - p \rVert \notin E\}$ be continuous, and let $f$ be bounded on every compact subset of $A$. Then $f$ is integrable on every box in $A$, and both formulas and the criterion for absolute integrability in (1) remain true whatever real values are given to $M_{f,p}$ and $M_{|f|,p}$ at the points of $E$ (nonnegative values if $f \ge 0$).
3. (Radial functions) If $\varphi : (a, b) \to \mathbb{R}$ is continuous and $f(x) = \varphi(\lVert x - p \rVert)$, then $M_{f,p} = \varphi$. Hence, if $\varphi \ge 0$ or $f$ is absolutely integrable,
   $$
   \int_A f = n\kappa_n\int_a^b r^{n-1}\varphi(r)\,dr,
   $$
   and $f$ is absolutely integrable if and only if $\int_a^b r^{n-1}|\varphi(r)|\,dr < \infty$. In particular, for $R > 0$ and a real number $\alpha$:
   - (i) $\int_{\{0 < \lVert x \rVert < R\}} \lVert x \rVert^{-\alpha}\,dx$ is finite if and only if $\alpha < n$, and then it equals $\dfrac{n\kappa_nR^{n-\alpha}}{n - \alpha}$.
   - (ii) $\int_{\{\lVert x \rVert > R\}} \lVert x \rVert^{-\alpha}\,dx$ is finite if and only if $\alpha > n$, and then it equals $\dfrac{n\kappa_nR^{n-\alpha}}{\alpha - n}$.
4. (Area of the unit sphere)
   $$
   n\kappa_n = \frac{2\pi^{n/2}}{\Gamma(n/2)}.
   $$
5. (Differentiating integrals over balls) Let $R > 0$, let $S \subseteq \mathbb{R}^n$ contain the closed ball $C(p, R)$, and let $f : S \to \mathbb{R}$ be continuous. The function $I : [0, R] \to \mathbb{R}$ with $I(0) = 0$ and $I(r) = \int_{B(p, r)} f$ for $0 < r \le R$ is continuously differentiable, and
   $$
   I'(r) = n\kappa_nr^{n-1}M_{f,p}(r).
   $$
   At $r = R$ and $r = 0$ the derivative is one-sided.
:::

## 직관

공을 양파처럼 얇은 껍질로 나눕니다. 반지름이 $r$이고 두께가 $dr$인 껍질의 부피는 공의 부피 $\kappa_nr^n$의 변화 $n\kappa_nr^{n-1}\,dr$입니다. 그 껍질에서 $f$는 거의 방향만의 함수이고 그 평균이 $M_{f,p}(r)$입니다. 부피에 평균을 곱해 모두 더한 것이 (1)입니다.

$n\kappa_n$은 단위구면의 넓이입니다. 공의 부피를 반지름으로 미분하면 구면의 넓이가 된다는 말과 같습니다. 넓이를 가리키는 새 기호를 두지 않고 $n\kappa_n$으로 씁니다.

(3)의 지수 $n$은 편미분방정식에서 늘 쓰입니다. 원점 가까이의 얇은 껍질은 작아서 $r^{n-1}$이 특이성을 눌러 줍니다. 그래서 $\lVert x \rVert^{-\alpha}$은 $\alpha$가 $n$보다 작으면 원점에서 적분할 수 있습니다. 먼 곳의 껍질은 크므로 반대로 $\alpha$가 $n$보다 커야 합니다. $\alpha = n$은 어느 쪽에서도 안 됩니다. $n \ge 3$이면 라플라시안의 기본해의 크기는 $\lVert x \rVert^{2-n}$의 상수배이고, 이것은 원점에서 적분가능하고, 그 일계 도함수의 크기 $\lVert x \rVert^{1-n}$도 그렇지만, 이계 도함수의 크기 $\lVert x \rVert^{-n}$은 바로 그 경계에 걸립니다.

## 증명

:::idea
증명의 핵심은 얇은 껍질 하나입니다. 껍질에서 $f(x)$를 같은 방향의 바깥 구면 위의 값으로 바꾸면 방향만의 함수가 되고, 그 적분은 크기 바꾸기로 정확히 계산됩니다. 바꾼 오차는 고른 연속으로 작습니다. 그다음 껍질을 키워 $A$를 채웁니다.
:::

:::hint
방향만의 함수 $h(x) = f(p + \rho\,x/\lVert x \rVert)$를 $B(0, t) - \{0\}$에서 적분하면 $\kappa_nt^nM_{f,p}(\rho)$입니다. $x = ty$로 바꾸어 보세요.
:::

:::hint
(4)는 $\kappa_n = \frac{2\pi}{n}\kappa_{n-2}$와 $\Gamma(x + 1) = x\Gamma(x)$를 나란히 놓고 $n$을 $2$씩 올리세요.
:::

:::proof
[[integral-on-an-open-set|열린집합 위의 적분]]을 "적분", [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]을 "평균"으로 줄여 쓴다. $f$ 대신 $x$에서의 값이 $f(p + x)$인 함수를 생각하면 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (3), (5)에 의해 적분이 바뀌지 않고 $M_{f,p}$는 새 함수의 중심 $0$의 구면 평균이 되므로, $p = 0$이라 해도 된다. $M = M_{f,0}$으로 쓴다. $0 < c < d$에 대하여
$$
\begin{aligned}
S(c, d) &= \{x : c < \lVert x \rVert < d\}, \\
K(c, d) &= \{x : c \le \lVert x \rVert \le d\}
\end{aligned}
$$
로 쓴다. $K(c, d) = C(0, d) - B(0, c)$는 [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 콤팩트이고 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)에 의해 조르당 가측이며, 구면은 $C(0, r) - B(0, r)$이므로 [[volume-of-the-n-ball|n차원 공의 부피]]의 (1)에 의해 부피가 $0$이다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (ii)에 의해, 열린집합에서 원점을 중심으로 하는 구면에 드는 점들은 뺄 수 있는 집합이다.

**1의 증명.** $M$은 평균 (5)의 (iv)에 의해 연속이다.

(방향만의 함수) $f$가 연속이고 $\rho \in (a, b)$라 하자. $x \ne 0$에서 $h(x) = f(\rho x/\lVert x \rVert)$로 두면 $t > 0$에서
$$
\int_{B(0, t) - \{0\}} h = \kappa_nt^nM(\rho)
$$
이다. $x = ty$로 바꾸면 $h(ty) = h(y)$이고 야코비 행렬식의 절댓값은 $t^n$이므로 왼쪽은 $t^n\int_{B(0,1) - \{0\}} h$이고, $\mathsf{m}$의 정의에 의해 $\int_{B(0,1) - \{0\}} h = \kappa_nM(\rho)$이기 때문이다. $0 < t' < t$이면 $B(0, t) - \{0\}$은 뺄 수 있는 집합인 구면 하나와 서로소인 두 열린집합 $B(0, t') - \{0\}$, $S(t', t)$의 합집합이므로 적분 (6)의 (ii), (5)의 (iii)에 의해
$$
\int_{S(t', t)} h = \kappa_n(t^n - t'^n)M(\rho)
$$
이다. 이것을 (가)라 부른다. $f = 1$이면 $\int_{S(t', t)} 1 = \kappa_n(t^n - t'^n)$이다.

(가운데 껍질) $a < c < d < b$라 하고
$$
\int_{S(c, d)} f = n\kappa_n\int_c^d r^{n-1}M(r)\,dr
$$
임을 보인다. 이것을 (나)라 부른다. $\varepsilon > 0$이라 하자. $f$는 콤팩트 집합 $K(c, d)$에서 고르게 연속이므로([[continuous-on-compact-is-uniformly-continuous|콤팩트 공간 위의 연속 사상은 고르게 연속이다]]의 (1)) 양수 $\delta$가 있어 $x, x' \in K(c, d)$, $\lVert x - x' \rVert < \delta$이면 $|f(x) - f(x')| \le \varepsilon$이다. $[c, d]$를 길이가 $\delta$보다 작은 같은 길이의 구간으로 나누는 점을 $c = r_0 < r_1 < \dots < r_N = d$라 하고 $S_i = S(r_{i-1}, r_i)$, $h_i(x) = f(r_ix/\lVert x \rVert)$라 하자. $x \in S_i$이면 $\lVert x - r_ix/\lVert x \rVert \rVert = r_i - \lVert x \rVert < \delta$이므로 $|f(x) - h_i(x)| \le \varepsilon$이다. (가)를 $\rho = r_i$로 쓰면
$$
\begin{aligned}
&\Bigl|\int_{S_i} f - \kappa_n(r_i^n - r_{i-1}^n)M(r_i)\Bigr| \\
&\quad \le \varepsilon\kappa_n(r_i^n - r_{i-1}^n)
\end{aligned}
$$
이다. 한편 $r \in [r_{i-1}, r_i]$이면 모든 $\omega \in \mathbb{S}^{n-1}$에서 $\lVert r\omega - r_i\omega \rVert < \delta$이므로 평균 (1)의 (ii)에 의해 $|M(r) - M(r_i)| \le \varepsilon$이고, $n\int_{r_{i-1}}^{r_i} r^{n-1}\,dr = r_i^n - r_{i-1}^n$이므로
$$
\begin{aligned}
&\Bigl|n\kappa_n\int_{r_{i-1}}^{r_i} r^{n-1}M(r)\,dr \\
&\qquad - \kappa_n(r_i^n - r_{i-1}^n)M(r_i)\Bigr| \\
&\quad \le \varepsilon\kappa_n(r_i^n - r_{i-1}^n)
\end{aligned}
$$
이다. $S(c, d)$는 유한 개의 구면과 서로소인 $S_1, \dots, S_N$의 합집합이므로 $i$에 대하여 더하면 (나)의 두 쪽의 차는 $2\varepsilon\kappa_n(d^n - c^n)$ 이하이다. $\varepsilon$은 아무 양수여도 되므로 (나)가 성립한다.

($A$를 채우기) 자연수 $i$에 대하여, $b$가 실수이면 $c_i = a + \frac{b - a}{i + 2}$, $d_i = b - \frac{b - a}{i + 2}$로, $b = \infty$이면 $c_i = a + \frac{1}{i + 1}$, $d_i = a + i + 1$로 둔다. $c_i < d_i$이고, $c_i$는 줄면서 $a$로 가며, $d_i$는 늘면서 $b$로 가거나 한없이 커진다. $A$에 포함되는 공집합이 아닌 콤팩트 집합에서 $\lVert x \rVert$는 $(a, b)$에 드는 최솟값과 최댓값을 가지므로, $(K(c_i, d_i))$는 $A$의 소진열이다. 같은 까닭으로 $([c_i, d_i])$는 $(a, b)$의 소진열이다. 구면의 부피가 $0$이므로 [[properties-of-integral-over-jordan-sets|집합 위의 적분의 성질]]의 (6)의 (ii)와 적분 (8)의 (i)에 의해 $\int_{K(c_i, d_i)} f = \int_{S(c_i, d_i)} f$이다.

$f \ge 0$이면 $M \ge 0$이고, (나)에 의해 $\int_{K(c_i, d_i)} f = n\kappa_n\int_{c_i}^{d_i} r^{n-1}M(r)\,dr$이다. 적분 (3)의 (i)에 의해 두 쪽의 극한은 각각 $\int_A f$와 $n\kappa_n\int_a^b r^{n-1}M(r)\,dr$이다.

$f$의 부호를 가정하지 않을 때, $f$가 절대적분가능한 것은 $\int_A |f| < \infty$일 때이고 이것은 방금 보인 식을 $|f|$에 쓴 것에 의해 둘째 조건과 같다. 그때 $|M_{f,0}| \le M_{|f|,0}$이므로(평균 (1)의 (ii)) $r^{n-1}M_{f,0}(r)$는 절대적분가능하다. $f^{+}$와 $f^{-}$는 연속이고 $0$ 이상이며 $M_{f,0} = M_{f^{+},0} - M_{f^{-},0}$이므로, 두 함수의 식을 빼면 $f$의 식이 나온다.

**2의 증명.** $E = \emptyset$이면 (1)이다. $E$의 원소를 $b_1 < \dots < b_q$라 하고 $b_0 = a$, $b_{q+1} = b$로 둔다. $N = \{x \in A : \lVert x \rVert \in E\}$는 $A$에서 뺄 수 있는 집합이고, $A - N$은 서로소인 열린집합 $A_i = \{x : b_{i-1} < \lVert x \rVert < b_i\}$($1 \le i \le q + 1$)의 합집합이다. $f|_{A - N}$은 연속이고 $f$는 $A$에 포함되는 닫힌 상자에서 유계이므로 적분 (6)의 (iii)에 의해 $f$는 $A$에서 상자마다 적분가능하다. $(a, b)$에서는 $E$가 뺄 수 있는 집합이다. $(a, b)$에 포함되는 콤팩트 집합 $J$에 대하여 $\{x : \lVert x \rVert \in J\}$는 $A$에 포함되는 콤팩트 집합이고, 거기서 $|f| \le \beta$이면 $J - E$에서 $|M_{f,0}| \le \beta$이다. 그러므로 $E$에서 어떤 값을 주든 $r^{n-1}M_{f,0}(r)$는 $(a, b)$에서 상자마다 적분가능하고(적분 (6)의 (iii)), $|f|$에 대해서도 같다.

$f \ge 0$이면 적분 (6)의 (ii)와 (5)의 (iii)에 의해 $\int_A f = \sum_{i=1}^{q+1} \int_{A_i} f$이고 $(a, b)$ 위의 적분도 $(b_{i-1}, b_i)$ 위의 적분의 합이다. $A_i$마다 (1)을 쓰고 더한다. 부호를 가정하지 않는 경우는 (1)의 마지막 문단과 같이 $|f|$, $f^{+}$, $f^{-}$에 이것을 쓴다.

**3의 증명.** $\lVert r\omega \rVert = r$이므로 $M_{f,0}(r) = \mathsf{m}(\varphi(r)) = \varphi(r)$이다. 나머지 일반의 말은 (1)이다.

$\varphi(r) = r^{-\alpha}$이면 $r^{n-1}\varphi(r) = r^{-(\alpha - n + 1)}$이다. 적분 (9)에 의해 $(0, R)$과 $(R, \infty)$ 위의 이 함수의 적분은 이상적분과 같다. [[p-integrals|p-적분]]의 (2)에 의해 $\int_0^R$은 정확히 $\alpha - n + 1 < 1$, 곧 $\alpha < n$일 때 유한하고 값은 $\frac{R^{n-\alpha}}{n - \alpha}$이다. 그 (1)에 의해 $\int_R^\infty$는 정확히 $\alpha - n + 1 > 1$, 곧 $\alpha > n$일 때 유한하고 값은 $\frac{R^{n-\alpha}}{\alpha - n}$이다.

**4의 증명.** $n$에 대한 귀납법으로 보인다. [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (1)에 의해 $\Gamma(1/2) = \sqrt{\pi}$이므로 $n = 1$이면 오른쪽은 $2 = \kappa_1$이다. $\Gamma(1) = 1$이므로 $n = 2$이면 오른쪽은 $2\pi = 2\kappa_2$이다. $n \ge 3$이고 $n - 2$에서 성립한다고 하자. 공의 부피의 (2)와 [[gamma-functional-equation|감마함수의 점화식]]의 (1)에 의해
$$
\begin{aligned}
n\kappa_n &= 2\pi\kappa_{n-2} \\
&= \frac{2\pi}{n - 2} \cdot \frac{2\pi^{(n-2)/2}}{\Gamma(\frac{n-2}{2})} \\
&= \frac{2\pi^{n/2}}{\frac{n-2}{2}\,\Gamma(\frac{n-2}{2})} = \frac{2\pi^{n/2}}{\Gamma(n/2)}
\end{aligned}
$$
이다.

**5의 증명.** $f$는 하이네–보렐 정리의 (4)에 의해 $C(0, R)$에서 유계이므로 $0 < r \le R$이면 $f$는 $B(0, r)$에서 절대적분가능하고, 원점은 뺄 수 있는 집합이다. $a = 0$, $b = r$로 (1)을 쓰면
$$
I(r) = n\kappa_n\int_0^r s^{n-1}M(s)\,ds
$$
이다. 평균 (5)의 (iv)에 의해 $s^{n-1}M(s)$는 $[0, R]$에서 연속이므로 적분 (8)의 (i)에 의해 오른쪽은 $[0, r]$ 위의 리만 적분과 같고, $r = 0$에서도 식이 맞는다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 둘째 꼴]]의 (4)에 의해 $I$는 연속미분가능하고 $I'(r) = n\kappa_nr^{n-1}M(r)$이다.
:::

## 예시와 반례

:::example[가우스 함수의 적분]
$f(x) = \exp(-\lVert x \rVert^2)$은 방사형이므로 (3)에 의해
$$
\begin{aligned}
&\int_{\mathbb{R}^n} e^{-\lVert x \rVert^2}\,dx = n\kappa_n\int_0^\infty r^{n-1}e^{-r^2}\,dr \\
&\quad = n\kappa_n \cdot \frac{1}{2}\Gamma\Bigl(\frac{n}{2}\Bigr)
\end{aligned}
$$
입니다. 둘째 등호는 [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (3)입니다. (4)를 넣으면 $\pi^{n/2}$입니다. 한 변수의 가우스 적분 $\sqrt{\pi}$를 $n$번 곱한 것과 같습니다. 거꾸로 곱으로 얻은 $\pi^{n/2}$에서 출발하면 (4)가 나옵니다.
:::

:::example[원점에서 적분가능한 로그]
$0 < \lVert x \rVert < 1$에서 $f(x) = \ln \lVert x \rVert$라 합시다. $0 < \delta < 1$에서
$$
\begin{aligned}
&\int_\delta^1 r^{n-1}\ln r\,dr \\
&\quad = -\frac{\delta^n\ln\delta}{n} - \frac{1 - \delta^n}{n^2}
\end{aligned}
$$
이고 $\delta$를 $0$으로 보내면 $-1/n^2$입니다. 그러므로 $f$는 절대적분가능하고 적분은 $n\kappa_n \cdot (-1/n^2) = -\kappa_n/n$입니다. 평면이면 $-\pi/2$입니다. 로그의 특이성은 어느 차원에서도 적분을 막지 않습니다.
:::

:::counterexample[구면 평균이 0 이어도 적분가능하지 않은 함수]
$n \ge 2$이고 $0 < \lVert x \rVert < 1$에서 $f(x) = x_1\lVert x \rVert^{-n-1}$이라 합시다. $f$는 홀함수이므로 모든 $r$에서 $M_{f,0}(r) = 0$이고 $\int_0^1 r^{n-1}M_{f,0}(r)\,dr = 0$입니다. 그러나 $M_{|f|,0}(r) = r^{-n}\mathsf{m}(|\omega_1|)$이고 $\mathsf{m}(|\omega_1|) > 0$이므로 $\int_0^1 r^{n-1}M_{|f|,0}(r)\,dr = \infty$입니다. $f$는 절대적분가능하지 않습니다. (1)의 판정에 $|f|$의 구면 평균을 써야 하는 까닭입니다. 이런 함수의 적분은 공을 대칭으로 도려내며 극한을 잡을 때에만 $0$이라는 뜻을 갖습니다.
:::

## 확인 질문

:::check[$n = 1$일 때 (5)는 어떤 식인가?]
$n\kappa_n = 2$이고 $M_{f,p}(r) = \frac{1}{2}(f(p + r) + f(p - r))$이므로
$$
\frac{d}{dr}\int_{p-r}^{p+r} f = f(p + r) + f(p - r)
$$
입니다. $r = 0$에서의 한쪽 미분계수는 $2f(p)$입니다. $n \ge 2$이면 $r^{n-1}$ 때문에 $I'(0) = 0$입니다.
:::

:::check[$\lVert x \rVert^{-\alpha}$이 $\mathbb{R}^n - \{0\}$ 전체에서 절대적분가능한 $\alpha$가 있는가?]
없습니다. 원점 쪽은 $\alpha < n$을, 먼 쪽은 $\alpha > n$을 요구합니다. 두 곳에서 모두 적분가능한 함수를 만들려면 $\lVert x \rVert^{-\alpha}(1 + \lVert x \rVert)^{-\beta}$처럼 두 지수를 따로 주어야 합니다. 이때 조건은 $\alpha < n < \alpha + \beta$입니다.
:::
