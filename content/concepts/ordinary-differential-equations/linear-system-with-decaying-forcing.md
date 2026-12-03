---
title: 사라지는 외력이 있는 선형 연립 방정식
title_en: Linear Systems with Decaying Forcing
aliases: [외력이 0 으로 가는 선형계, 외력이 수렴하는 선형계, 강제항이 있는 선형계의 극한, decaying forcing, forced linear system, limit of solutions of forced linear systems]
kind: theorem
field: ordinary-differential-equations
msc: ["34D05", "34A30"]
level: undergrad
proof: full
summary: "실행렬 A 의 특성다항식의 복소수 근의 실수부가 모두 음수이고 외력 g(t) 가 t 가 커질 때 0 으로 가면, x′ = Ax + g(t) 의 모든 해가 0 으로 간다. 뒤아멜 공식의 적분을 앞쪽 유한 구간과 g 가 작은 뒤쪽으로 쪼개어 어림한다. 외력이 상수 g₀ 으로 수렴하면 A 는 가역이고 모든 해가 −A⁻¹g₀ 으로 간다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, upper-bound-and-supremum, real-valued-function, continuous-function, limit-at-infinity, extreme-value-theorem, exponential-function, laws-of-exponential-function, derivative, derivative-rules, chain-rule, natural-logarithm, limits-of-exponential-logarithm-and-powers, riemann-integral, continuous-implies-integrable, oriented-integral, monotonicity-of-the-integral, fundamental-theorem-of-calculus-first-form, real-function-space, norm-in-inner-product-space, triangle-inequality-for-norm, matrix, matrix-vector-product, invertible-matrix, eigenvalue-and-eigenvector, eigenvalue-iff-root, complex-field, complex-roots-of-characteristic-polynomial, curves-and-mean-value-inequality, integral-of-vector-valued-function, linear-system-existence-and-uniqueness, matrix-exponential, constant-coefficient-linear-system, stability-of-linear-systems]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "3.2절 Linear autonomous first-order systems, 식 (3.47)–(3.48) (p.72), Problem 3.16 (p.74)"
    checked: original
    note: "출처 Problem 3.16(p.74)은 A 의 모든 고윳값이 Re(α_j) < 0 을 만족할 때 lim |g(t)| = 0 이면 (3.47) ẋ = Ax + g(t) 의 모든 해가 lim x(t) = 0 을 만족함을 보이라 하고, 힌트로 (3.48)을 주며, lim g(t) = g₀ 이면 어떻게 되는지 묻는다. 이 항목의 (1)은 그 진술이고, 증명은 힌트대로 뒤아멜 공식 (3.48)에서 한다. (2)는 그 물음에 −A⁻¹g₀ 으로 답한다. 출처의 (3.47)은 시각 0 에서 초깃값을 주고, 이 항목은 위로 유계가 아닌 구간 위의 해를 다룬다."
  - ref: lebl-diffyqs
    loc: "1.6절 Autonomous equations, 뉴턴의 냉각 법칙 x′ = k(A − x) 의 논의 (p.51); 2.6.2 소절 Damped forced motion and practical resonance (p.114)"
    checked: original
    note: "출처 1.6절(p.51)은 x′ = k(A − x) (k > 0)의 모든 해가 t → ∞ 에서 A 로 간다고 그림에서 읽는다. 이 방정식은 1 × 1 행렬 (−k) 와 상수 외력 kA 의 경우이고, 이때 (2)의 극한 −A⁻¹g₀ 은 출처의 주변 온도 A 와 같다(출처의 A 는 행렬이 아니라 수이다). 확인 질문 '$A$가 성분 $-1$ 하나인 $1 \\times 1$ 행렬이고 $g(t) = 3e_1$이면 해는 어디로 가는가?'의 방정식은 그 냉각 법칙에서 k = 1 이고 주변 온도가 3 인 경우이다. 출처 2.6.2 소절(p.114)은 감쇠가 있는 강제 진동의 일반해를 transient 부분과 steady periodic 부분으로 나누고, transient 부분이 0 으로 가며 초깃값은 그 부분에만 들어간다고 적는다. (1)과 (2)의 증명도 해를 초깃값에서 오는 exp((t − t₀)A) 부분과 외력의 적분 부분으로 나눈다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(계승 어림과 (3)의 경계 경우 b = 0, 예시 행렬의 근 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이고 $A$는 $n \times n$ 실행렬이며, $A$의 특성다항식의 모든 복소수 근의 실수부가 음수라 하자. 곧 [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)의 (i)이 성립한다. $I$는 위로 유계가 아닌 구간이고 $g : I \to \mathbb{R}^n$은 연속인 곡선이다. 행렬 지수 $\exp(tA)$, 방정식 $x' = Ax + g(t)$와 그 해는 [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 것이고, $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|노름]]이며, $\infty$에서의 수렴은 [[limit-at-infinity|무한대에서의 극한]]의 것이다. 곡선 $\varphi : I \to \mathbb{R}^n$과 $p \in \mathbb{R}^n$에 대하여 "$\varphi(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다"는 것은 정확히 $t$에서의 값이 $\lVert \varphi(t) - p \rVert$인 실함수 $I \to \mathbb{R}$가 $\infty$에서 $0$으로 수렴할 때이다.

1. (외력이 $0$으로 갈 때) $g(t)$가 $t$가 $\infty$로 갈 때 $0$으로 수렴하면, $I$ 위에서 $x' = Ax + g(t)$의 모든 해 $\varphi$에서 $\varphi(t)$는 $t$가 $\infty$로 갈 때 $0$으로 수렴한다.
2. (외력이 수렴할 때) $A$는 [[invertible-matrix|가역]]이다. $g_0 \in \mathbb{R}^n$이라 하자.
   - (i) 값이 $-A^{-1}g_0$인 상수 곡선 $I \to \mathbb{R}^n$은 $I$ 위에서 $x' = Ax + g_0$의 해이다. 여기서 $x' = Ax + g_0$은 값이 $g_0$인 상수 곡선을 외력으로 한 방정식이다.
   - (ii) $g(t)$가 $t$가 $\infty$로 갈 때 $g_0$으로 수렴하면, $I$ 위에서 $x' = Ax + g(t)$의 모든 해 $\varphi$에서 $\varphi(t)$는 $t$가 $\infty$로 갈 때 $-A^{-1}g_0$으로 수렴한다.
:::

:::english
Let $A$ be a real $n \times n$ matrix all of whose characteristic roots have negative real part, let $I$ be an interval that is not bounded above, and let $g : I \to \mathbb{R}^n$ be continuous. (1) If $g(t) \to 0$ as $t \to \infty$, then every solution of $x' = Ax + g(t)$ on $I$ tends to $0$. (2) $A$ is invertible; the constant curve $-A^{-1}g_0$ solves $x' = Ax + g_0$, and if $g(t) \to g_0$, then every solution of $x' = Ax + g(t)$ on $I$ tends to $-A^{-1}g_0$.
:::

## 직관

뒤아멜 공식은 해를 "처음 값이 남긴 부분" $\exp((t - t_0)A)x_0$과 "지금까지 받은 외력이 남긴 부분" $\int_{t_0}^{t}\exp((t - s)A)g(s)\,ds$로 나눕니다. 앞의 것은 [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)에 의해 $\exp(-\kappa(t - t_0))$처럼 줄어듭니다. 뒤의 것에서 시각 $s$에 받은 외력은 시각 $t$까지 $\exp(-\kappa(t - s))$배로 잊힙니다. 오래전, 곧 $s$가 어느 시각 $T_1$보다 이전에 받은 외력은 크기가 유계이고 많이 잊혔으므로 작고, 최근에 받은 외력은 $g$가 이미 작아진 뒤라 작습니다. 최근 몫을 더하는 적분 $\int_{T_1}^{t}\exp(-\kappa(t - s))\,ds$는 $t$가 아무리 커도 $\kappa^{-1}$을 넘지 않습니다. 그래서 두 몫이 모두 작아집니다.

외력이 $0$이 아닌 $g_0$으로 가면, 해는 외력이 늘 $g_0$일 때의 평형 $-A^{-1}g_0$으로 갑니다. 해에서 그 평형을 빼면 외력이 $g(t) - g_0$인 방정식의 해가 되고, 이 외력은 $0$으로 가므로 (1)을 씁니다.

$A$에 대한 가정이 없으면 외력이 $0$으로 가도 해가 $0$으로 가지 않을 수 있습니다. 아래 반례 '외력이 0 으로 가도 A 의 근이 0 이면'이 그런 경우입니다.

## 증명

:::idea
해를 [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 (5)의 뒤아멜 공식으로 쓰고, 선형 연립 방정식의 점근 안정의 (2)의 (ii)로 $\lVert \exp(tA)x \rVert \le C\exp(-\kappa t)\lVert x \rVert$를 쓴다. 적분을 $g$가 작아지기 전과 후로 쪼갠다. (2)는 해에서 평형을 빼서 (1)로 옮긴다.
:::

:::hint
$\lVert g(s) \rVert < \eta$인 뒤쪽에서는 $\int_{T_1}^{t} C\exp(-\kappa(t - s))\eta\,ds = C\eta\kappa^{-1}(1 - \exp(-\kappa(t - T_1))) \le C\eta\kappa^{-1}$입니다. 앞쪽 $[t_0, T_1]$에서는 $\lVert g \rVert$의 최댓값 $H$로 누르고, $t - s \ge t - T_1$을 씁니다.
:::

:::proof
선형 연립 방정식의 점근 안정의 (2)에 의해 (ii)가 성립하므로, 양수 $\kappa$와 $0 \le C$인 실수 $C$가 있어 $0 \le r$인 모든 실수 $r$와 모든 $x \in \mathbb{R}^n$에서 $\lVert \exp(rA)x \rVert \le C\exp(-\kappa r)\lVert x \rVert$이다. 이것을 하나 잡는다.

**(1)** $\varphi$가 $I$ 위의 해라 하고, $t_0 \in I$를 하나 잡아 $x_0 = \varphi(t_0)$라 하자. 상수계수 선형 연립 방정식의 (5)에 의해 초깃값 문제 $x' = Ax + g(t)$, $x(t_0) = x_0$의 $I$ 위의 해는 하나뿐이므로, 모든 $t \in I$에서
$$
\begin{aligned}
\varphi(t) &= \exp((t - t_0)A)x_0 \\
&\quad + \int_{t_0}^{t} \exp((t - s)A)g(s)\,ds
\end{aligned}
$$
이다. $t$에서의 값이 $\lVert g(t) \rVert$인 함수를 $h : I \to \mathbb{R}$라 하면, [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 (7)에 의해 $h$는 연속이고, 가정에 의해 $h$는 $\infty$에서 $0$으로 수렴한다.

양수 $\varepsilon$이 주어졌다고 하자. $\eta = \kappa\varepsilon/(2(C + 1))$이라 하면 $0 < \eta$이다. [[limit-at-infinity|무한대에서의 극한]]의 정의와 (2)의 (iii), (iv)에 의해 $t_0 \le T_1$인 실수 $T_1$이 있어 $s \in I$이고 $T_1 \le s$인 모든 $s$에서 $h(s) < \eta$이다. $I$는 위로 유계가 아니고 구간이므로 $T_1 \in I$이고, $T_1 \le t$인 모든 실수 $t$가 $I$에 든다. $t_0 < T_1$이면 $[t_0, T_1] \subseteq I$이고 $h$는 연속이므로, [[extreme-value-theorem|최대·최소 정리]]의 (3)에 의해 $[t_0, T_1]$의 모든 $s$에서 $h(s) \le h(c)$인 $c \in [t_0, T_1]$가 있다. 그 값 $h(c)$를 $H$라 하자. $t_0 = T_1$이면 $H = h(t_0)$이라 하자. 어느 경우이든 $t_0 \le s \le T_1$인 모든 $s$에서 $0 \le h(s) \le H$이다.

$T_1 < t$인 $t$를 생각하자. $t_0 \le s \le t$이면 $0 \le t - s$이므로 $\lVert \exp((t - s)A)g(s) \rVert \le C\exp(-\kappa(t - s))h(s)$이다. $s$에서의 값이 $\exp((t - s)A)g(s)$인 곡선은 상수계수 선형 연립 방정식의 (5)에서 적분되는 연속인 곡선이므로, 벡터값 함수의 적분의 (4)에 의해 적분을 $t_0$에서 $T_1$까지와 $T_1$에서 $t$까지로 쪼갤 수 있다.

앞쪽. $t_0 \le s \le T_1$이면 $t - T_1 \le t - s$이므로 [[exponential-function|지수함수]]의 (2)에 의해 $\exp(-\kappa(t - s)) \le \exp(-\kappa(t - T_1))$이고, 그 $s$에서 피적분 곡선의 노름은 $CH\exp(-\kappa(t - T_1))$ 이하이다. 벡터값 함수의 적분의 (7)의 둘째 문장에 의해
$$
\begin{aligned}
&\Bigl\lVert \int_{t_0}^{T_1} \exp((t - s)A)g(s)\,ds \Bigr\rVert \\
&\quad \le (T_1 - t_0)CH\exp(-\kappa(t - T_1))
\end{aligned}
$$
이다.

뒤쪽. $s$에서의 값이 $\exp(-\kappa(t - s))$인 함수 $e_t : [T_1, t] \to \mathbb{R}$와 $\kappa^{-1}\exp(-\kappa(t - s))$인 함수 $E_t$를 생각하자. [[chain-rule|연쇄법칙]]과 지수함수의 (3)에 의해 $E_t$는 미분가능하고 $E_t' = e_t$이며, $e_t$는 연속이므로 [[continuous-implies-integrable|연속이면 적분가능]]하다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (1)에 의해
$$
\begin{aligned}
\int_{T_1}^{t} e_t &= \kappa^{-1}\bigl(1 - \exp(-\kappa(t - T_1))\bigr) \\
&\le \kappa^{-1}
\end{aligned}
$$
이다. $T_1 \le s \le t$이면 피적분 곡선의 노름은 $C\eta\,e_t(s)$ 이하이므로, 벡터값 함수의 적분의 (7)의 첫 문장과 [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (i)에 의해
$$
\begin{aligned}
&\Bigl\lVert \int_{T_1}^{t} \exp((t - s)A)g(s)\,ds \Bigr\rVert \\
&\quad \le C\eta\kappa^{-1} \le \frac{\varepsilon}{2}
\end{aligned}
$$
이다. 마지막 부등식은 $C\eta\kappa^{-1} = C\varepsilon/(2(C + 1))$이기 때문이다.

모으기. $t_0 \le T_1 < t$이므로 지수함수의 (2)에 의해 $\exp(-\kappa(t - t_0)) \le \exp(-\kappa(t - T_1))$이고, 처음 값의 몫은 $C\exp(-\kappa(t - T_1))\lVert x_0 \rVert$ 이하이다. [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (5)에 의해 $T_1 < t$이면
$$
\begin{aligned}
\lVert \varphi(t) \rVert &\le D\exp(-\kappa(t - T_1)) + \frac{\varepsilon}{2}, \\
D &= C\lVert x_0 \rVert + (T_1 - t_0)CH
\end{aligned}
$$
이다. $D$는 $t$에 기대지 않는 $0$ 이상인 실수이다. 지수함수의 (4)에 의해 실수 $K_0$이 있어 $x < K_0$이면 $\exp(x) < \varepsilon/(2(D + 1))$이다. $K = \max\{T_1, T_1 - K_0/\kappa\}$라 하면, $K < t$일 때 $T_1 < t$이고 $-\kappa(t - T_1) < K_0$이므로 $D\exp(-\kappa(t - T_1)) < \varepsilon/2$이고 $\lVert \varphi(t) \rVert < \varepsilon$이다. 따라서 $\varphi(t)$는 $t$가 $\infty$로 갈 때 $0$으로 수렴한다.

**(2)** $0$이 $A$의 고윳값이면 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 (4)에 의해 $\iota(0)$이 $A$의 특성다항식의 복소수 근이고 그 실수부는 $0$이어서 가정과 어긋난다. 따라서 $0$은 $A$의 고윳값이 아니고, [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (3)에 의해 $A$는 가역이다.

(i) 상수 곡선의 도함수는 $0_{\mathbb{R}^n}$이고([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)), $A(-A^{-1}g_0) + g_0 = -g_0 + g_0 = 0_{\mathbb{R}^n}$이므로 이 곡선은 해이다.

(ii) $\varphi$가 $I$ 위의 해라 하고, $\psi(t) = \varphi(t) + A^{-1}g_0$으로 정한 곡선 $\psi : I \to \mathbb{R}^n$을 생각하자. 곡선의 미분과 평균값 부등식의 (3), (4)에 의해 $\psi$는 미분가능하고 $\psi' = \varphi'$이다. $t$에서의 값이 $g(t) - g_0$인 곡선 $\tilde{g}$는 연속이고, 모든 $t \in I$에서
$$
\begin{aligned}
&A\psi(t) + \tilde{g}(t) \\
&\quad = A\varphi(t) + g_0 + g(t) - g_0 \\
&\quad = A\varphi(t) + g(t) \\
&\quad = \psi'(t)
\end{aligned}
$$
이다. 따라서 $\psi$는 $I$ 위에서 $x' = Ax + \tilde{g}(t)$의 해이다. 가정에 의해 $\lVert \tilde{g}(t) \rVert = \lVert g(t) - g_0 \rVert$는 $\infty$에서 $0$으로 수렴하므로, (1)을 $\tilde{g}$에 쓰면 $\lVert \psi(t) \rVert = \lVert \varphi(t) - (-A^{-1}g_0) \rVert$가 $\infty$에서 $0$으로 수렴한다.
:::

## 예시와 반례

:::example[상수로 가는 외력]
$n = 1$이고 $A$가 성분 $-2$ 하나인 $1 \times 1$ 행렬이며, $I = \mathbb{R}$, $g(t) = (4 + \exp(-t))e_1$이라 합시다. $A$의 특성다항식은 $x$에서 $-2 - x$이므로 복소수 근은 $-2$ 하나이고 실수부가 음수입니다. $g_0 = 4e_1$이면 $\lVert g(t) - g_0 \rVert = \exp(-t)$는 $\infty$에서 $0$으로 가므로, (2)의 (ii)에 의해 모든 해는 $-A^{-1}g_0 = 2e_1$로 갑니다. 실제로 $x(0) = 3e_1$인 해는 $t$에서 $(2 + \exp(-t))e_1$입니다. 미분하면 $-\exp(-t)e_1$이고, $-2(2 + \exp(-t)) + 4 + \exp(-t) = -\exp(-t)$이기 때문입니다. 해는 외력의 극한이 정하는 $2e_1$로 다가갑니다.
:::

:::counterexample[외력이 0 으로 가도 A 의 근이 0 이면]
$n = 1$이고 $A$가 성분 $0$ 하나인 $1 \times 1$ 행렬, $I = \{t \in \mathbb{R} : 0 \le t\}$, $g(t) = (1 + t)^{-1}e_1$이라 합시다. $\lVert g(t) \rVert = (1 + t)^{-1}$은 $\infty$에서 $0$으로 가지만, $A$의 특성다항식의 근은 $0$이어서 이 정리의 가정이 깨집니다. $x(0) = 0$인 해는 $t$에서 $\ln(1 + t)e_1$입니다. [[natural-logarithm|자연로그]]의 (2)와 [[chain-rule|연쇄법칙]]에 의해 그 도함수는 $(1 + t)^{-1}e_1 = A\,x(t) + g(t)$이기 때문입니다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 극한]]의 (2)에 의해 $\ln(1 + t)$는 $t$가 커지면 한없이 커지므로 이 해는 $0$으로 가지 않습니다. 외력이 사라지는 것만으로는 부족하고, 외력이 남긴 몫을 잊게 하는 $A$의 근의 조건이 필요합니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $\eta$를 $\varepsilon$ 대신 $\kappa\varepsilon/(2(C + 1))$로 잡는 까닭은 무엇인가?]
뒤쪽 적분의 어림 $C\eta\kappa^{-1}$은 $t$에 기대지 않지만 $\eta$에 $C\kappa^{-1}$이 곱해집니다. 외력이 $\eta$보다 작다는 것만으로는 그 몫이 $\eta$보다 작다고 할 수 없고, 잊는 빠르기 $\kappa$가 작을수록 오래전 외력이 많이 쌓입니다. 그래서 $\eta$에 $\kappa/C$ 꼴을 곱해 쌓인 몫이 $\varepsilon/2$ 이하가 되게 합니다. $C + 1$로 나누는 것은 $C = 0$일 때도 식이 뜻을 갖게 하려는 것입니다.
:::

:::check[$A$가 성분 $-1$ 하나인 $1 \times 1$ 행렬이고 $g(t) = 3e_1$이면 해는 어디로 가는가?]
$g$는 상수 $g_0 = 3e_1$이므로 $\lVert g(t) - g_0 \rVert = 0$이고, (2)의 (ii)에 의해 모든 해는 $-A^{-1}g_0$으로 갑니다. $A^{-1}$은 성분 $-1$ 하나인 행렬이므로 $-A^{-1}g_0 = 3e_1$입니다. (2)의 (i)에 의해 값이 $3e_1$인 상수 곡선이 해이기도 합니다.
:::
