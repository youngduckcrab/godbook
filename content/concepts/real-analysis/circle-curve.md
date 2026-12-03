---
title: 원 곡선
title_en: The Circle Curve
aliases: [원, 원을 도는 곡선, 원의 매개화, 원 곡선의 연장, circle, circle curve, parametrization of a circle]
kind: proposition
field: real-analysis
msc: ["26B15", "26A09"]
level: undergrad
summary: "중심 p, 반지름 r 인 원을 한 바퀴 도는 곡선 c_{p,r}(t) = (p₁ + r cos t, p₂ + r sin t) (0 ≤ t ≤ 2π) 와 그 실수 전체 위의 연장 c̃_{p,r} 를 정한다. 도함수와 속력 r, 상이 원 전체라는 것, 길이 2πr, 함수와 벡터장의 선적분을 t 에 대한 적분으로 쓰는 식, 길이가 2π 인 어느 구간에서 출발해도 한 바퀴의 적분이 같다는 것, 원을 네 호로 나누어 각 호를 그래프 곡선의 다시 매기기로 쓰는 것과 그에 따른 선적분의 분해를 함께 진술한다."
requires: [function, image-and-preimage, adding-or-removing-an-element, interval, real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, natural-logarithm, real-power, real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, continuous-map, subspace-topology, subspace-and-continuity, composition-of-continuous-maps, continuity-of-maps-into-rn, continuity-agrees-with-analysis, continuous-function, derivative, continuously-differentiable, curves-and-mean-value-inequality, riemann-integral, linearity-of-the-integral, oriented-integral, change-of-variables, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, complex-number, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, trigonometric-values-and-pi-estimates, unit-circle-parametrization, curve-on-a-closed-interval, reparametrization-of-a-curve, length-of-a-curve, line-integral-of-a-function, vector-field-and-line-integral, properties-of-line-integrals, reparametrization-and-line-integrals, line-integral-examples]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.4절 Exercise 8.4.4 (p.50); 8.5.1소절 Implicit function theorem, 단위원의 예 (p.55) 와 Figure 8.13 (p.56); 8.5절 Exercise 8.5.8 (p.59); 9.2.2소절 Path integral of a one-form, Example 9.2.11 (p.75), Example 9.2.13 (p.77); 9.2.3소절 Path integral of a function, Example 9.2.16 (p.79); 9.2.4소절 Exercises, Exercise 9.2.7 (p.81); 10.6절 Green's theorem, type I·II·III 영역의 정의와 type III 영역에서의 증명 (pp.129–130), Example 10.6.6 (pp.132–133); 10.6.1소절 Exercises, Exercise 10.6.1, Exercise 10.6.4, Exercise 10.6.7 (p.133); 11.4.2소절 Trigonometric functions and π, Proposition 11.4.2 의 (xii), (xiii) (p.165) 와 그 증명 (pp.166–167); 11.4.3소절 The unit circle and polar coordinates (p.167); 11.8.4소절 The Dirichlet kernel and approximate delta functions (p.201)"
    checked: original
    note: "출처는 원을 (cos t, sin t) 꼴의 경로로 여러 곳에서 매개화하지만, 원을 도는 경로에 이름을 붙여 그 성질을 모은 명제는 두지 않는다. 사인과 코사인의 성질은 미적분에서 아는 것을 써도 된다고 적는다(Exercise 8.5.8, Exercise 9.2.7, Exercise 10.6.1 의 Note). 이 항목은 사인·코사인을 복소수 강의의 항목으로만 쓴다. 출처 Example 9.2.11 은 단위원을 γ(t) = (cos t, sin t) (t ∈ [0, 2π]), α(t) = (cos 2πt, sin 2πt) (t ∈ [0, 1]), β(t) = (cos(−t), sin(−t)) (t ∈ [0, 2π]) 로 매개화해 같은 일차 미분형식의 적분이 2π, 2π, −2π 임을 계산한다. 이 항목의 c_{(0,0),1} 은 그 γ 와 같은 식의 곡선이고(이 사이트의 ℝ² 의 원소로), 확인 질문 '$c_{p,r}$의 뒤집은 곡선은 어떤 식인가?'는 그 β 와 같은 발상이다. 출처 Example 9.2.13 은 단위원을 한 번 도는 γ 와 두 번 도는 β(t) = (cos 2t, sin 2t) 를 따라 −y dx + x dy 를 적분해 2π 와 4π 를 얻고, 출처 Exercise 10.6.4 는 원판 B(p, r) 의 경계를 양의 방향으로 도는 −y dx, x dy, (−y/2) dx + (x/2) dy 의 적분을 계산하게 한다. 예시 '−(y − p₂) dx + (x − p₁) dy 의 적분'은 같은 꼴의 일차 미분형식을 중심 p, 반지름 r 인 원에서 적분한 것이다. 출처 Example 9.2.16 은 오른쪽 반원 γ(t) = (cos t, sin t) (t ∈ [−π/2, π/2]) 를 따라 x 의 호의 길이에 대한 적분이 2 임을 계산한다. 예시 '첫째 좌표의 평균'은 같은 함수를 원 전체에서 적분한 것이고, 그 결론(원 위의 평균이 중심의 값)은 출처 Example 10.6.6 의 조화함수의 평균값 성질을 조화함수 x 에 쓴 것과 같다. 출처 Exercise 10.6.7 의 c) 도 원 위의 평균 (1/2πr)∫ f ds 를 함수 ln √(x² + y²) 에 대해 계산하게 한다. 출처 Exercise 9.2.7 의 b), c) 는 단위원을 (cos 2πt, sin 2πt) (t ∈ [0, 1]) 와 (cos t, sin t) (t ∈ [0, 2π]) 로 매개화해 둘레를 계산하게 하고, 출처 11.4.3소절은 단위원의 둘레를 ∫_0^{2π} |ie^{it}| dt = 2π 로 계산한다. (2)의 (i)의 ℓ(c_{p,r}) = 2πr 은 그 계산을 반지름 r 로 한 것이다. 출처 Exercise 8.4.4 는 φ(t) = (sin t, cos t) (t ∈ [0, 2π]) 의 도함수가 0 이 되지 않는데 φ(0) = φ(2π) 임을 보이게 한다. (1)의 (i)의 ‖c̃′_{p,r}(t)‖ = r 과 (1)의 (iii)의 닫힌 곡선은 같은 관찰이다. 출처 Proposition 11.4.2 의 (xii) 는 사인과 코사인이 주기 2π 를 갖고 그보다 작은 주기는 없다고, (xiii) 은 x 에서 e^{ix} 로 가는 함수가 [0, 2π) 에서 |z| = 1 인 복소수 전체 위로 가는 전단사라고 진술하고, 출처 Exercise 8.5.8 은 극좌표 F(r, θ) = (r cos θ, r sin θ) 가 ℝ² 위로 가는 사상이고 각 점의 원상이 무한집합이며 (0, ∞) × [0, 2π) 로 제한하면 ℝ² − {(0, 0)} 위로 가는 일대일 대응임을 보이게 한다. (1)의 (i)의 주기 c̃_{p,r}(t + 2πk) = c̃_{p,r}(t) 와 (1)의 (iii)의 '상이 원 전체'는 같은 사실의 원 하나 위의 꼴이다. (1)의 (iii)의 증명은 복소수 강의의 원 𝕋 의 매개화로 한 것이다. 출처 Proposition 11.4.2 의 증명(p.167)은 e^{ix} = e^{iy} 이고 x > y 이면 e^{i(x−y)} = 1 이어서 x − y 가 2π 의 배수라고 적는데, 확인 질문 '$a < b$이고 $\\tilde{c}_{p,r}|_{[a, b]}$가 닫힌 곡선이면 $b - a$는 어떤 수인가?'의 답(b − a 가 2π 의 양의 정수배)은 같은 결론이다. 출처 Example 10.6.6 은 원을 (x₀ + r cos t, y₀ + r sin t) 로 매개화하고, 원 위의 호의 길이에 대한 적분의 평균 (1/2πr)∫_{∂D_r} f ds 가 (1/2π)∫_0^{2π} f(x₀ + r cos t, y₀ + r sin t) dt 와 같다고 쓴다. 이 항목의 c_{p,r} 은 그 곡선(p = (x₀, y₀))과 같은 식이고, (2)의 (ii)의 식은 그 바꿔 쓰기와 같은 식이다. 출처 Exercise 10.6.1 은 원판 B(p, r) 이 type III 영역임을 보이고 γ(t) = (x₀ + r cos t, y₀ + r sin t) 가 주는 방향이 경계의 양의 방향임을 보이게 한다. 출처의 type I 영역의 정의는 위아래 경계 함수 f, g 에 연속만 요구하므로, 원판은 f, g 를 y₀ ∓ √(r² − (x − x₀)²) 로 두면 type I 의 집합 꼴이 된다. 그러나 출처의 type III 영역에서의 그린 정리 증명(pp.129–130)은 위아래 경계를 x 에서 (x, f(x)), (x, g(x)) 로 가는 매개화로 읽어 경로 적분으로 계산하는데, 이 f, g 는 x = x₀ ± r 에서 미분가능하지 않아 그 매개화는 [x₀ − r, x₀ + r] 위의 조각마다 매끄러운 경로가 아니다(반례 '반원 전체를 한 그래프로 덮는 곡선'은 x = r 쪽을 보인다). 출처 8.5.1소절 머리(p.55)는 x² + y² − 1 = 0 이 정하는 단위원에서 세로 접선이 있는 점(∂f/∂y = 0 인 점)이 아니면 y 를 x 의 함수로 국소적으로 풀 수 있다고 적고 Figure 8.13(p.56)에 그 그림을 둔다. 그 반례와, (4)가 오른쪽·왼쪽 호를 세로 좌표의 함수의 그래프로 쓰는 것은 같은 관찰이다. (4)는 그래프를 길이가 r√2 인 구간 [−r√2/2, r√2/2] 위에서만 쓰고, 원을 네 호로 나누어 각 호를 그래프 곡선의 다시 매기기로 쓴다. (3)의 (i)(길이 2π 인 구간 위의 적분이 출발점에 무관하다)의 증명은 미적분의 기본정리의 세 점 꼴과 일차 치환으로 이 항목이 쓴 것이다. 출처 11.8.4소절(p.201)은 디리클레 핵과 f 가 주기 2π 를 가지므로 변수를 바꿔 ∫_{x−π}^{x+π} 꼴로 쓸 수 있다고 적으며 같은 사실을 쓴다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 예시의 값 2πr² 를 다시 계산하고, 7단원 뒤 항목이 쓸 (4)(vi)(vii)를 진술에 올리게 한 뒤 그 증명을 읽었다."
added: 2026-12-03
---

:::statement
$\mathbb{R}^2$와 그 원소 $(x_1, x_2)$는 [[real-function-space|실숫값 함수의 공간]]의 것이고($1$에서의 값이 $x_1$, $2$에서의 값이 $x_2$), $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 주고, 그 부분집합에는 부분공간 위상([[subspace-topology]])을 준다. 실수 위의 곡선, 그 미분계수와 도함수, 연속미분가능은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이다. 닫힌구간 위의 연속미분가능한 곡선, 그 시작점, 끝점, 상, 닫힌 곡선, 그래프 곡선과 좌표를 뒤바꾼 그래프 곡선은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이고, 다시 매긴 곡선, "끝점을 지키는", "끝점을 맞바꾸는"은 [[reparametrization-of-a-curve|곡선의 다시 매기기]]의 것이다. 길이 $\ell(\gamma)$는 [[length-of-a-curve|곡선의 길이]]의 것이고, "$K$ 위에서 연속"과 함수의 선적분 $\int_\gamma f\,ds$는 [[line-integral-of-a-function|함수의 선적분]]의 것이며, 벡터장, 그 성분, 선적분 $\int_\gamma F$와 표기 $\int_\gamma P\,dx + Q\,dy$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이고, 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이며, 제곱근 $\sqrt{a}$는 [[square-root-exists]]의 것이다. 리만 적분과 적분 변수의 약속은 [[riemann-integral]]의 것이고, 방향 있는 적분은 [[oriented-integral]]의 것이다.

**원과 원 곡선.** $p = (p_1, p_2) \in \mathbb{R}^2$이고 $r$가 양수라 하자. 집합 $\{x \in \mathbb{R}^2 : \lVert x - p \rVert = r\}$를 중심이 $p$이고 반지름이 $r$인 **원**(circle)이라 한다. $t$에서의 값이
$$
\tilde{c}_{p,r}(t) = (p_1 + r\cos t,\ p_2 + r\sin t)
$$
인 함수 $\tilde{c}_{p,r} : \mathbb{R} \to \mathbb{R}^2$를 정하고, 그 제한
$$
c_{p,r} = \tilde{c}_{p,r}|_{[0, 2\pi]} : [0, 2\pi] \to \mathbb{R}^2
$$
를 중심이 $p$이고 반지름이 $r$인 **원 곡선**(circle curve)이라 한다. $\tilde{c}_{p,r}$를 $c_{p,r}$의 **연장**이라 한다.

다음이 성립한다. 아래에서 $p = (p_1, p_2) \in \mathbb{R}^2$, $r$는 양수이고, $a$, $b$는 실수이며, "원"은 중심이 $p$이고 반지름이 $r$인 원이다.

1. (미분과 상)
   - (i) $\tilde{c}_{p,r}$는 구간 $\mathbb{R}$ 위의 연속미분가능한 곡선이고, 모든 실수 $t$에서
     $$
     \begin{gathered}
     \tilde{c}_{p,r}'(t) = (-r\sin t,\ r\cos t), \\
     \lVert \tilde{c}_{p,r}'(t) \rVert = r, \\
     \lVert \tilde{c}_{p,r}(t) - p \rVert = r
     \end{gathered}
     $$
     이다. 또 모든 정수 $k$에서 $\tilde{c}_{p,r}(t + 2\pi k) = \tilde{c}_{p,r}(t)$이고 $\tilde{c}_{p,r}'(t + 2\pi k) = \tilde{c}_{p,r}'(t)$이다.
   - (ii) $a < b$이면 $\tilde{c}_{p,r}|_{[a, b]}$는 $[a, b]$ 위의 연속미분가능한 곡선이고, 모든 $t \in [a, b]$에서 $(\tilde{c}_{p,r}|_{[a, b]})'(t) = \tilde{c}_{p,r}'(t)$이다. 그 시작점은 $\tilde{c}_{p,r}(a)$, 끝점은 $\tilde{c}_{p,r}(b)$이고, 상은 원의 부분집합이다.
   - (iii) $\tilde{c}_{p,r}|_{[a, a + 2\pi]}$는 닫힌 곡선이고 그 상은 원 전체이다. 특히 $c_{p,r}$는 $(p_1 + r, p_2)$에서 $(p_1 + r, p_2)$로 가는 닫힌 곡선이고 그 상은 원이다.
2. (길이와 선적분) $a < b$라 하자.
   - (i) $\ell(\tilde{c}_{p,r}|_{[a, b]}) = r(b - a)$이다. 특히 $\ell(c_{p,r}) = 2\pi r$이다.
   - (ii) 원 $\subseteq S \subseteq \mathbb{R}^2$이고 $f : S \to \mathbb{R}$가 원 위에서 연속이라 하자. 그러면 $t$에서의 값이 $f(\tilde{c}_{p,r}(t))$인 함수 $\mathbb{R} \to \mathbb{R}$는 연속함수이고, $f$는 $\tilde{c}_{p,r}|_{[a, b]}$의 상 위에서 연속이며
     $$
     \begin{aligned}
     &\int_{\tilde{c}_{p,r}|_{[a, b]}} f\,ds \\
     &\quad = \int_a^b r\,f(\tilde{c}_{p,r}(t))\,dt
     \end{aligned}
     $$
     이다.
   - (iii) $U$가 원을 포함하는 $\mathbb{R}^2$의 열린집합이고 $F$가 성분이 $P = F_1$, $Q = F_2$인 $U$ 위의 벡터장이라 하자. 그러면 $\tilde{c}_{p,r}|_{[a, b]}$는 $U$ 안의 곡선이고, $t$에서의 값이
     $$
     \begin{aligned}
     &-r\,P(\tilde{c}_{p,r}(t))\sin t \\
     &\quad + r\,Q(\tilde{c}_{p,r}(t))\cos t
     \end{aligned}
     $$
     인 함수 $\mathbb{R} \to \mathbb{R}$는 연속함수이며, $\int_{\tilde{c}_{p,r}|_{[a, b]}} F$, 곧 $\int_{\tilde{c}_{p,r}|_{[a, b]}} P\,dx + Q\,dy$는 이 함수의 $a$에서 $b$까지의 적분이다.
3. (한 바퀴의 적분은 출발점에 무관하다)
   - (i) $g : \mathbb{R} \to \mathbb{R}$가 연속함수이고 모든 실수 $t$에서 $g(t + 2\pi) = g(t)$이면, 모든 실수 $a$에서 $\int_a^{a + 2\pi} g = \int_0^{2\pi} g$이다.
   - (ii) (2)의 (ii)의 $S$와 $f$에 대하여, 모든 실수 $a$에서
     $$
     \begin{aligned}
     &\int_{\tilde{c}_{p,r}|_{[a, a + 2\pi]}} f\,ds \\
     &\quad = \int_{c_{p,r}} f\,ds \\
     &\quad = \int_0^{2\pi} r\,f(\tilde{c}_{p,r}(t))\,dt
     \end{aligned}
     $$
     이다.
   - (iii) (2)의 (iii)의 $U$와 $F$에 대하여, 모든 실수 $a$에서 $\int_{\tilde{c}_{p,r}|_{[a, a + 2\pi]}} F = \int_{c_{p,r}} F$이다.
4. (네 호와 그래프 곡선) $\rho = r\sqrt{2}/2$로 두자.
   - (i) $0 < \rho < r$이고 $\rho^2 = r^2/2$이다. $[-\rho, \rho]$의 원소 $x$에서 $0 < r^2 - x^2$이고, $x$에서의 값이
     $$
     w(x) = \sqrt{r^2 - x^2}
     $$
     인 함수 $w : [-\rho, \rho] \to \mathbb{R}$는 연속미분가능하며 모든 $x \in [-\rho, \rho]$에서
     $$
     \begin{gathered}
     w'(x) = -x\,w(x)^{-1}, \\
     x^2 + w(x)^2 = r^2, \\
     \rho \le w(x) \le r
     \end{gathered}
     $$
     이다. 또 $w(-\rho) = w(\rho) = \rho$이다.
   - (ii) (네 점) $\tilde{c}_{p,r}(-\pi/4) = (p_1 + \rho, p_2 - \rho)$, $\tilde{c}_{p,r}(\pi/4) = (p_1 + \rho, p_2 + \rho)$, $\tilde{c}_{p,r}(3\pi/4) = (p_1 - \rho, p_2 + \rho)$, $\tilde{c}_{p,r}(5\pi/4) = (p_1 - \rho, p_2 - \rho)$이고 $\tilde{c}_{p,r}(7\pi/4) = \tilde{c}_{p,r}(-\pi/4)$이다.
   - (iii) (네 그래프 곡선) 다음 네 함수는 모두 그 닫힌구간 위의 연속미분가능한 곡선이고, 상이 원의 부분집합이다.
     - $\xi_1 : [p_2 - \rho, p_2 + \rho] \to \mathbb{R}^2$, $\xi_1(y) = (p_1 + w(y - p_2), y)$. $y$에서의 값이 $p_1 + w(y - p_2)$인 실함수의 좌표를 뒤바꾼 그래프 곡선이다.
     - $\xi_2 : [p_1 - \rho, p_1 + \rho] \to \mathbb{R}^2$, $\xi_2(x) = (x, p_2 + w(x - p_1))$. $x$에서의 값이 $p_2 + w(x - p_1)$인 실함수의 그래프 곡선이다.
     - $\xi_3 : [p_2 - \rho, p_2 + \rho] \to \mathbb{R}^2$, $\xi_3(y) = (p_1 - w(y - p_2), y)$. $y$에서의 값이 $p_1 - w(y - p_2)$인 실함수의 좌표를 뒤바꾼 그래프 곡선이다.
     - $\xi_4 : [p_1 - \rho, p_1 + \rho] \to \mathbb{R}^2$, $\xi_4(x) = (x, p_2 - w(x - p_1))$. $x$에서의 값이 $p_2 - w(x - p_1)$인 실함수의 그래프 곡선이다.
   - (iv) (네 호는 그래프 곡선의 다시 매기기다) 아래 네 식의 값은 차례로 $\xi_1$, $\xi_2$, $\xi_3$, $\xi_4$의 정의역에 있어서, 다음 네 함수가 정해진다.
     - $\nu_1 : [-\pi/4, \pi/4] \to [p_2 - \rho, p_2 + \rho]$, $\nu_1(t) = p_2 + r\sin t$.
     - $\nu_2 : [\pi/4, 3\pi/4] \to [p_1 - \rho, p_1 + \rho]$, $\nu_2(t) = p_1 + r\cos t$.
     - $\nu_3 : [3\pi/4, 5\pi/4] \to [p_2 - \rho, p_2 + \rho]$, $\nu_3(t) = p_2 + r\sin t$.
     - $\nu_4 : [5\pi/4, 7\pi/4] \to [p_1 - \rho, p_1 + \rho]$, $\nu_4(t) = p_1 + r\cos t$.

     네 함수를 실함수로 본 것은 연속미분가능하다. $\nu_1$과 $\nu_4$는 끝점을 지키고 그 도함수는 모든 점에서 양수이며, $\nu_2$와 $\nu_3$은 끝점을 맞바꾸고 그 도함수는 모든 점에서 음수이다. 그리고
     $$
     \begin{aligned}
     \tilde{c}_{p,r}|_{[-\pi/4, \pi/4]} &= \xi_1 \circ \nu_1, \\
     \tilde{c}_{p,r}|_{[\pi/4, 3\pi/4]} &= \xi_2 \circ \nu_2, \\
     \tilde{c}_{p,r}|_{[3\pi/4, 5\pi/4]} &= \xi_3 \circ \nu_3, \\
     \tilde{c}_{p,r}|_{[5\pi/4, 7\pi/4]} &= \xi_4 \circ \nu_4
     \end{aligned}
     $$
     이다.
   - (v) (선적분의 분해) (2)의 (iii)의 $U$와 $F$에 대하여 네 곡선 $\xi_j$는 $U$ 안의 곡선이고
     $$
     \begin{aligned}
     \int_{c_{p,r}} F &= \int_{\xi_1} F - \int_{\xi_2} F \\
     &\quad - \int_{\xi_3} F + \int_{\xi_4} F
     \end{aligned}
     $$
     이다. (2)의 (ii)의 $S$와 $f$에 대하여 $f$는 네 곡선 $\xi_j$의 상 위에서 연속이고
     $$
     \begin{aligned}
     &\int_{c_{p,r}} f\,ds \\
     &= \int_{\xi_1} f\,ds + \int_{\xi_2} f\,ds \\
     &\quad + \int_{\xi_3} f\,ds + \int_{\xi_4} f\,ds
     \end{aligned}
     $$
     이다.
   - (vi) (네 호의 사인과 코사인) $-\pi/4 \le s \le \pi/4$이면 $\cos s \ge \sqrt{2}/2 > 0$이고 $|\sin s| \le \sqrt{2}/2$이다.
   - (vii) (원 위의 점은 네 호 가운데 하나에 있다) 원 위의 모든 점은 네 곡선 $\tilde{c}_{p,r}|_{[-\pi/4, \pi/4]}$, $\tilde{c}_{p,r}|_{[\pi/4, 3\pi/4]}$, $\tilde{c}_{p,r}|_{[3\pi/4, 5\pi/4]}$, $\tilde{c}_{p,r}|_{[5\pi/4, 7\pi/4]}$ 가운데 적어도 하나의 상에 있다.

   글자 $\rho$, $w$, $\xi_1, \dots, \xi_4$, $\nu_1, \dots, \nu_4$는 $p$와 $r$에 따라 정해지는 이름이고, 다른 항목은 "[[circle-curve|원 곡선]]의 (4)의 $\xi_1$"처럼 가리킨다.

원 곡선 $c_{p,r}$는 값이 $\mathbb{R}^2$에 있는 곡선이다. 복소해석의 원 경로 $\gamma_{a,r}$(값이 복소수인 C¹ 경로)와 같은 모양의 대상이지만 다른 집합 위의 함수이고, 복소수 강의의 원 $\mathbb{T}$는 $\mathbb{C}$의 부분집합이어서 이 항목의 원과 다른 집합이다.
:::

:::english
$\mathbb{R}^2$ and its elements $(x_1, x_2)$ are those of the space of real-valued functions; $\mathbb{R}^2$ carries the standard inner product, its norm, the Euclidean metric and its metric topology, and subsets carry the subspace topology. Curves on intervals and their derivatives are those of the entry on derivatives of curves; continuously differentiable curves on closed intervals, initial and terminal points, images, closed curves and (swapped) graph curves are as in the entry on such curves; reparametrizations and "preserving/swapping endpoints" are as in the entry on reparametrization. Lengths, line integrals of functions and of vector fields are those of the corresponding entries. Cosine and sine are those of the complex numbers course, defined by $\cos y = \operatorname{Re}\exp(iy)$, $\sin y = \operatorname{Im}\exp(iy)$.

**Circles and circle curves.** Let $p = (p_1, p_2) \in \mathbb{R}^2$ and $r > 0$. The set $\{x \in \mathbb{R}^2 : \lVert x - p \rVert = r\}$ is the **circle** with center $p$ and radius $r$. Define $\tilde{c}_{p,r} : \mathbb{R} \to \mathbb{R}^2$ by $\tilde{c}_{p,r}(t) = (p_1 + r\cos t, p_2 + r\sin t)$; its restriction $c_{p,r} = \tilde{c}_{p,r}|_{[0, 2\pi]}$ is the **circle curve** with center $p$ and radius $r$, and $\tilde{c}_{p,r}$ is its **extension**.

The following hold, where $a$, $b$ are real numbers and "the circle" means the circle with center $p$ and radius $r$.

1. (Derivative and image)
   - (i) $\tilde{c}_{p,r}$ is a continuously differentiable curve on the interval $\mathbb{R}$, with $\tilde{c}_{p,r}'(t) = (-r\sin t, r\cos t)$, $\lVert \tilde{c}_{p,r}'(t) \rVert = r$ and $\lVert \tilde{c}_{p,r}(t) - p \rVert = r$ for every real $t$. For every integer $k$, $\tilde{c}_{p,r}(t + 2\pi k) = \tilde{c}_{p,r}(t)$ and $\tilde{c}_{p,r}'(t + 2\pi k) = \tilde{c}_{p,r}'(t)$.
   - (ii) If $a < b$, then $\tilde{c}_{p,r}|_{[a, b]}$ is a continuously differentiable curve on $[a, b]$ with derivative $\tilde{c}_{p,r}'(t)$, initial point $\tilde{c}_{p,r}(a)$, terminal point $\tilde{c}_{p,r}(b)$, and image contained in the circle.
   - (iii) $\tilde{c}_{p,r}|_{[a, a + 2\pi]}$ is a closed curve whose image is the whole circle. In particular $c_{p,r}$ is a closed curve from $(p_1 + r, p_2)$ to itself whose image is the circle.
2. (Length and line integrals) Let $a < b$.
   - (i) $\ell(\tilde{c}_{p,r}|_{[a, b]}) = r(b - a)$; in particular $\ell(c_{p,r}) = 2\pi r$.
   - (ii) If the circle $\subseteq S \subseteq \mathbb{R}^2$ and $f : S \to \mathbb{R}$ is continuous on the circle, then the function with value $f(\tilde{c}_{p,r}(t))$ at $t$ is continuous on $\mathbb{R}$, $f$ is continuous on the image of $\tilde{c}_{p,r}|_{[a, b]}$, and $\int_{\tilde{c}_{p,r}|_{[a, b]}} f\,ds = \int_a^b r f(\tilde{c}_{p,r}(t))\,dt$.
   - (iii) If $U$ is an open subset of $\mathbb{R}^2$ containing the circle and $F$ is a vector field on $U$ with components $P = F_1$, $Q = F_2$, then $\tilde{c}_{p,r}|_{[a, b]}$ is a curve in $U$, the function with value $-rP(\tilde{c}_{p,r}(t))\sin t + rQ(\tilde{c}_{p,r}(t))\cos t$ at $t$ is continuous on $\mathbb{R}$, and $\int_{\tilde{c}_{p,r}|_{[a, b]}} F = \int_{\tilde{c}_{p,r}|_{[a, b]}} P\,dx + Q\,dy$ is its integral from $a$ to $b$.
3. (One turn does not depend on the starting point)
   - (i) If $g : \mathbb{R} \to \mathbb{R}$ is continuous and $g(t + 2\pi) = g(t)$ for all $t$, then $\int_a^{a + 2\pi} g = \int_0^{2\pi} g$ for every real $a$.
   - (ii) For $S$, $f$ as in (2)(ii), $\int_{\tilde{c}_{p,r}|_{[a, a + 2\pi]}} f\,ds = \int_{c_{p,r}} f\,ds = \int_0^{2\pi} r f(\tilde{c}_{p,r}(t))\,dt$ for every real $a$.
   - (iii) For $U$, $F$ as in (2)(iii), $\int_{\tilde{c}_{p,r}|_{[a, a + 2\pi]}} F = \int_{c_{p,r}} F$ for every real $a$.
4. (Four arcs and graph curves) Let $\rho = r\sqrt{2}/2$.
   - (i) $0 < \rho < r$ and $\rho^2 = r^2/2$. For $x \in [-\rho, \rho]$ we have $0 < r^2 - x^2$, and $w(x) = \sqrt{r^2 - x^2}$ defines a continuously differentiable $w : [-\rho, \rho] \to \mathbb{R}$ with $w'(x) = -x\,w(x)^{-1}$, $x^2 + w(x)^2 = r^2$ and $\rho \le w(x) \le r$. Also $w(-\rho) = w(\rho) = \rho$.
   - (ii) $\tilde{c}_{p,r}(-\pi/4) = (p_1 + \rho, p_2 - \rho)$, $\tilde{c}_{p,r}(\pi/4) = (p_1 + \rho, p_2 + \rho)$, $\tilde{c}_{p,r}(3\pi/4) = (p_1 - \rho, p_2 + \rho)$, $\tilde{c}_{p,r}(5\pi/4) = (p_1 - \rho, p_2 - \rho)$, and $\tilde{c}_{p,r}(7\pi/4) = \tilde{c}_{p,r}(-\pi/4)$.
   - (iii) The functions $\xi_1(y) = (p_1 + w(y - p_2), y)$ and $\xi_3(y) = (p_1 - w(y - p_2), y)$ on $[p_2 - \rho, p_2 + \rho]$ (swapped graph curves) and $\xi_2(x) = (x, p_2 + w(x - p_1))$ and $\xi_4(x) = (x, p_2 - w(x - p_1))$ on $[p_1 - \rho, p_1 + \rho]$ (graph curves) are continuously differentiable curves with images contained in the circle.
   - (iv) The functions $\nu_1(t) = p_2 + r\sin t$ on $[-\pi/4, \pi/4]$, $\nu_2(t) = p_1 + r\cos t$ on $[\pi/4, 3\pi/4]$, $\nu_3(t) = p_2 + r\sin t$ on $[3\pi/4, 5\pi/4]$ and $\nu_4(t) = p_1 + r\cos t$ on $[5\pi/4, 7\pi/4]$ are continuously differentiable maps into the domains of $\xi_1, \dots, \xi_4$; $\nu_1$, $\nu_4$ preserve endpoints with positive derivative, $\nu_2$, $\nu_3$ swap endpoints with negative derivative, and the restrictions of $\tilde{c}_{p,r}$ to the four intervals are $\xi_j \circ \nu_j$.
   - (v) For $U$, $F$ as in (2)(iii), each $\xi_j$ is a curve in $U$ and $\int_{c_{p,r}} F = \int_{\xi_1} F - \int_{\xi_2} F - \int_{\xi_3} F + \int_{\xi_4} F$. For $S$, $f$ as in (2)(ii), $f$ is continuous on the images of the $\xi_j$ and $\int_{c_{p,r}} f\,ds$ is the sum of the four $\int_{\xi_j} f\,ds$.
   - (vi) If $-\pi/4 \le s \le \pi/4$, then $\cos s \ge \sqrt{2}/2 > 0$ and $|\sin s| \le \sqrt{2}/2$.
   - (vii) Every point of the circle lies in the image of at least one of the four curves $\tilde{c}_{p,r}|_{[-\pi/4, \pi/4]}$, $\tilde{c}_{p,r}|_{[\pi/4, 3\pi/4]}$, $\tilde{c}_{p,r}|_{[3\pi/4, 5\pi/4]}$, $\tilde{c}_{p,r}|_{[5\pi/4, 7\pi/4]}$.

   The letters $\rho$, $w$, $\xi_j$, $\nu_j$ are names determined by $p$ and $r$; other entries refer to them as "$\xi_1$ of (4) of the circle curve".

The circle curve $c_{p,r}$ takes values in $\mathbb{R}^2$. It has the same shape as the circle path $\gamma_{a,r}$ of complex analysis (a complex-valued C¹ path) but is a function into a different set, and the circle $\mathbb{T}$ of the complex numbers course is a subset of $\mathbb{C}$, a different set from the circle of this entry.
:::

## 직관

$c_{p,r}$는 점 $p$를 중심으로 반지름 $r$인 원 위를 시각 $0$부터 $2\pi$까지 한 바퀴 도는 점의 기록입니다. 출발점은 중심의 오른쪽 $(p_1 + r, p_2)$이고, 시곗바늘과 반대 방향으로 돕니다. 속도 $(-r\sin t, r\cos t)$는 중심에서 그 점으로 가는 벡터 $(r\cos t, r\sin t)$와 수직이고 크기가 늘 $r$이므로, 걸린 시간 $2\pi$에 속력 $r$을 곱한 $2\pi r$이 둘레가 됩니다((2)).

연장 $\tilde{c}_{p,r}$는 같은 원을 끝없이 도는 곡선입니다. 시각 $2\pi$마다 같은 자리로 돌아오므로, 어느 시각에서 출발해 한 바퀴를 돌아도 선적분의 값은 같습니다((3)). 그래서 뒤에서 원을 자를 때 $0$이 아닌 시각, 예를 들어 $-\pi/4$에서 출발해도 됩니다.

(4)는 원을 직선 $x_1 - p_1 = \pm(x_2 - p_2)$로 네 호로 나눕니다. 오른쪽 호는 세로 좌표 $y$의 함수 $p_1 + \sqrt{r^2 - (y - p_2)^2}$의 그래프이고, 위쪽 호는 가로 좌표 $x$의 함수 $p_2 + \sqrt{r^2 - (x - p_1)^2}$의 그래프입니다. 반원 전체를 한 그래프 곡선으로 쓰지 않는 까닭은 $\sqrt{r^2 - x^2}$가 $x = r$에서 미분가능하지 않기 때문입니다(아래 반례). 네 호에서는 그래프 함수의 변수가 $[-\rho, \rho]$에만 머물러 $r^2 - x^2 \ge r^2/2$이고, 그래서 제곱근을 미분할 수 있습니다. 원 곡선이 위쪽 호와 왼쪽 호를 지날 때는 그래프 곡선과 반대 방향으로 가므로, (4)의 (v)의 벡터장의 선적분에서 두 항에 빼기 부호가 붙습니다. 함수의 선적분은 방향에 무관하므로 네 항이 모두 더해집니다.

복소해석의 [[path-in-the-complex-plane|원 경로]] $\gamma_{a,r}(t) = a + r\exp(it)$는 같은 원을 같은 방향으로 도는 경로를 복소수로 쓴 것입니다. 이 항목은 그것을 $\mathbb{R}^2$의 곡선으로 다시 세우고, 사인과 코사인의 사실은 복소수 강의의 항목에서 가져옵니다.

## 증명

:::idea
(1)과 (2)는 성분마다 코사인과 사인의 도함수와 $(\cos t)^2 + (\sin t)^2 = 1$로 계산합니다. 상이 원 전체라는 것은 원 위의 점을 반지름으로 나눈 복소수가 원 $\mathbb{T}$에 있다는 것과 $\mathbb{T}$의 매개화로 얻습니다. (3)은 미적분의 기본정리의 세 점 꼴로 $\int_a^{a + 2\pi}$를 세 조각으로 나누고, 앞뒤 두 조각이 일차 치환으로 서로 지워진다는 것입니다. (4)는 $[-\pi/4, \pi/4]$에서 $\cos t \ge \sqrt{2}/2$이고 $|\sin t| \le \sqrt{2}/2$라는 사실((4)의 (vi))을 $\pi/2$, $\pi$, $3\pi/2$만큼 옮겨 네 호에 씁니다.
:::

:::hint
(4)의 오른쪽 호에서 $\xi_1(\nu_1(t))$의 첫째 성분은 $p_1 + \sqrt{r^2 - r^2(\sin t)^2} = p_1 + \sqrt{(r\cos t)(r\cos t)}$이고, $r\cos t \ge 0$이면 이것은 $p_1 + r\cos t$입니다.
:::

:::proof
"곡선 ($n$)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 번호, "닫힌 곡선 ($n$)"은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 번호, "연속미분 ($n$)"은 [[continuously-differentiable|연속미분가능한 함수]]의 번호, "ℝᵐ 연속 ($n$)"은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 번호, "주기 ($n$)"는 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 번호이다. $\mathbb{R}^2$의 두 원소는 $1$과 $2$에서 값이 같을 때 같고, 합과 스칼라배는 성분마다의 합과 곱이다([[real-function-space|실숫값 함수의 공간]]). $\mathbb{R}^2$에서 $\langle x, x \rangle = x_1x_1 + x_2x_2$이다([[standard-inner-product|표준내적]]의 (1)). $c = \tilde{c}_{p,r}$로 줄여 쓴다.

**1의 증명.** (i): $\mathbb{R}$은 구간이다([[interval|구간]]의 (2)). [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\sin$은 미분가능하고 그 도함수 $\cos$는 연속함수이므로 $\sin$은 연속미분가능하다. 연속미분 (3)에 의해 $(-1)\sin$도 연속미분가능하고, 연속미분 (1)에 의해 연속함수이다. 같은 항목의 (1)에 의해 $\cos$는 미분가능하고 그 도함수가 이 연속함수 $-\sin$이므로 $\cos$도 연속미분가능하다. 연속미분 (3), (4)에 의해 $t$에서의 값이 $p_1 + r\cos t$, $p_2 + r\sin t$인 두 함수는 연속미분가능하고 그 도함수의 $t$에서의 값은 $-r\sin t$, $r\cos t$이다. 이 두 함수가 $c$의 성분 함수이므로 곡선의 정의에 의해 $c$는 연속미분가능하고 $c'(t) = (-r\sin t, r\cos t)$이다. $c(t) - p = (r\cos t, r\sin t)$이므로 [[cosine-and-sine|코사인과 사인]]의 (4)에 의해
$$
\begin{aligned}
&\langle c(t) - p, c(t) - p \rangle \\
&\quad = r^2(\cos t)^2 + r^2(\sin t)^2 = r^2
\end{aligned}
$$
이고, $\langle c'(t), c'(t) \rangle = r^2(\sin t)^2 + r^2(\cos t)^2 = r^2$이다. $0 < r$이므로 [[norm-in-inner-product-space|내적공간의 노름]]의 (2)에 의해 두 노름은 $r$이다. 정수 $k$에서 주기 (2)에 의해 $\cos(t + 2\pi k) = \cos t$, $\sin(t + 2\pi k) = \sin t$이므로 $c(t + 2\pi k) = c(t)$이고 $c'(t + 2\pi k) = c'(t)$이다.

(ii): 성분 함수마다 연속미분 (2)를 $J = [a, b]$에 쓰면 제한은 연속미분가능하고 도함수는 도함수의 제한이다. $c|_{[a, b]}$의 성분 함수는 $c$의 성분 함수의 제한이므로 $c|_{[a, b]}$는 연속미분가능하고 모든 $t \in [a, b]$에서 $(c|_{[a, b]})'(t) = c'(t)$이다. 시작점과 끝점은 정의대로 $c(a)$, $c(b)$이고, (i)에 의해 상의 모든 점은 원 위에 있다.

(iii): (i)에서 $k = 1$로 두면 $c(a + 2\pi) = c(a)$이므로 닫힌 곡선이다. (ii)에 의해 상은 원의 부분집합이다. 거꾸로 $x = (x_1, x_2)$가 원 위의 점이라 하자. [[complex-number|복소수]]
$$
z = \bigl((x_1 - p_1)r^{-1},\ (x_2 - p_2)r^{-1}\bigr)
$$
를 생각하면 $\operatorname{Re} z = (x_1 - p_1)r^{-1}$, $\operatorname{Im} z = (x_2 - p_2)r^{-1}$이고
$$
\begin{aligned}
&(\operatorname{Re} z)^2 + (\operatorname{Im} z)^2 \\
&\quad = r^{-2}\langle x - p, x - p \rangle = r^{-2}r^2 = 1
\end{aligned}
$$
이다(노름의 (2)에 의해 $\langle x - p, x - p \rangle = r^2$). [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $z \in \mathbb{T}$이고, 같은 항목의 (4)에 의해 $a \le \theta < a + 2\pi$이고 $\exp(i\theta) = z$인 실수 $\theta$가 있다. 코사인과 사인의 정의에 의해 $\cos\theta = \operatorname{Re} z$, $\sin\theta = \operatorname{Im} z$이므로 $c(\theta)$의 $1$에서의 값은 $p_1 + (x_1 - p_1) = x_1$, $2$에서의 값은 $p_2 + (x_2 - p_2) = x_2$이다. 곧 $c(\theta) = x$이고 $\theta \in [a, a + 2\pi]$이다. 따라서 원은 상의 부분집합이다. $a = 0$으로 두면 $c_{p,r} = c|_{[0, 2\pi]}$이고, 코사인과 사인의 (2)에 의해 $c(0) = (p_1 + r, p_2)$이다.

**2의 증명.** (i): (1)의 (ii)와 (i)에 의해 $\lVert (c|_{[a, b]})'(t) \rVert = r$이므로 길이의 정의와 [[riemann-integral]]의 (5)에 의해 $\ell(c|_{[a, b]}) = \int_a^b r\,dt = r(b - a)$이다. $a = 0$, $b = 2\pi$로 두면 $\ell(c_{p,r}) = 2\pi r$이다.

(ii): 원을 $K$로 쓰자. $\mathbb{R}$에 보통 거리와 그 거리위상을 주면, (1)의 (i)의 두 성분 함수는 연속미분 (1)에 의해 연속함수이고 [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)에 의해 위상의 뜻으로 연속이므로, ℝᵐ 연속 (1)에 의해 $c : \mathbb{R} \to \mathbb{R}^2$는 연속이다. (1)의 (i)에 의해 모든 $t$에서 $c(t) \in K$이므로 [[subspace-and-continuity]]의 (3)의 (i)에 의해 공역을 $K$로 줄인 $c_K : \mathbb{R} \to K$는 연속이다. $f|_K$는 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $f|_K \circ c_K$, 곧 $t$에서의 값이 $f(c(t))$인 함수 $\mathbb{R} \to \mathbb{R}$는 연속이고, 해석학 입문의 연속과 같다의 (3)에 의해 연속함수이다. $K' = c([a, b])$는 $K$의 부분집합이므로 $f|_{K'} = (f|_K)|_{K'}$이고, subspace-and-continuity 의 (2)와 [[subspace-topology]]의 (4)에 의해 이것은 연속이다. 곧 $f$는 $K'$ 위에서 연속이다. 함수의 선적분의 정의와 (1)의 (ii)에 의해
$$
\begin{aligned}
\int_{c|_{[a, b]}} f\,ds &= \int_a^b f(c(t))\,\lVert c'(t) \rVert\,dt \\
&= \int_a^b r\,f(c(t))\,dt
\end{aligned}
$$
이다.

(iii): (1)의 (ii)에 의해 $c|_{[a, b]}$의 상은 $K \subseteq U$이므로 $U$ 안의 곡선이다. ℝᵐ 연속 (1)에 의해 $P$와 $Q$는 연속이고, (ii)의 증명과 같은 방식으로($K$ 대신 $U$로 공역을 줄여) $t$에서의 값이 $P(c(t))$, $Q(c(t))$인 함수 $\mathbb{R} \to \mathbb{R}$는 위상의 뜻으로 연속이다. $-r\sin$과 $r\cos$는 (1)의 (i)의 증명과 연속미분 (3), (1)에 의해 연속함수이므로 해석학 입문의 연속과 같다의 (3)에 의해 위상의 뜻으로 연속이고, ℝᵐ 연속 (2)에 의해 이것들과의 곱과 합은 연속이며, 해석학 입문의 연속과 같다의 (3)에 의해 그 함수는 연속함수이다. [[vector-field-and-line-integral|벡터장의 선적분]]의 (1)과 (1)의 (ii)에 의해 피적분함수의 $t \in [a, b]$에서의 값은
$$
\begin{aligned}
&P(c(t))\,(-r\sin t) + Q(c(t))\,r\cos t
\end{aligned}
$$
이고, 같은 항목의 (3)에 의해 $\int_{c|_{[a, b]}} F$는 $\int_{c|_{[a, b]}} P\,dx + Q\,dy$로도 쓴다.

**3의 증명.** (i): [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 둘째 꼴]]의 (4)에 의해 $g$는 $\mathbb{R}$의 어느 두 점 사이에서도 적분가능하고, 같은 항목의 (1)을 두 번 쓰면
$$
\begin{aligned}
\int_a^{a + 2\pi} g &= \int_a^0 g + \int_0^{2\pi} g \\
&\quad + \int_{2\pi}^{a + 2\pi} g
\end{aligned}
$$
이다. $\int_{2\pi}^{a + 2\pi} g = \int_0^a g$임을 보이자. $a = 0$이면 두 쪽이 모두 $0$이다. $0 < a$이면 [[change-of-variables|치환적분]]의 (3)을 $[0, a]$, $m = 1$, $k = 2\pi$, $I = \mathbb{R}$에 쓰면 $\int_0^a g(x + 2\pi)\,dx = \int_{2\pi}^{a + 2\pi} g$이고, 왼쪽의 피적분함수는 $[0, a]$에서 $g$와 같으므로 왼쪽은 $\int_0^a g$이다. $a < 0$이면 같은 것을 $[a, 0]$에 쓰면 $\int_a^0 g = \int_{a + 2\pi}^{2\pi} g$이고, [[oriented-integral|방향 있는 적분]]의 (1)에 의해
$$
\begin{aligned}
\int_{2\pi}^{a + 2\pi} g &= -\int_{a + 2\pi}^{2\pi} g \\
&= -\int_a^0 g = \int_0^a g
\end{aligned}
$$
이다. 다시 방향 있는 적분의 (1)에 의해 $\int_a^0 g + \int_0^a g = 0$이므로 $\int_a^{a + 2\pi} g = \int_0^{2\pi} g$이다.

(ii): $g(t) = r\,f(c(t))$로 두자. (2)의 (ii)의 증명에서 $t$에서의 값이 $f(c(t))$인 함수는 위상의 뜻으로 연속이고, 값이 $r$인 상수함수와의 곱은 ℝᵐ 연속 (2)에 의해 연속이므로, 해석학 입문의 연속과 같다의 (3)에 의해 $g$는 연속함수이다. 또 (1)의 (i)에 의해 $g(t + 2\pi) = g(t)$이다. (2)의 (ii)를 $[a, a + 2\pi]$와 $[0, 2\pi]$에 쓰고 (i)을 쓰면
$$
\begin{aligned}
\int_{c|_{[a, a + 2\pi]}} f\,ds &= \int_a^{a + 2\pi} g = \int_0^{2\pi} g \\
&= \int_{c_{p,r}} f\,ds
\end{aligned}
$$
이다.

(iii): $g(t) = -r\,P(c(t))\sin t + r\,Q(c(t))\cos t$로 두면 (2)의 (iii)에 의해 $g$는 연속함수이고, (1)의 (i)과 주기 (2)에 의해 $g(t + 2\pi) = g(t)$이다. (2)의 (iii)과 (i)에 의해 (ii)와 같은 방식으로 등식이 나온다.

**4의 증명.** (i): [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $0 < \sqrt{2}$이므로 $0 < \rho$이고, $\sqrt{2}\sqrt{2} = 2$이므로 $\rho^2 = r^2 \cdot 2/4 = r^2/2$이다. $2 < 4 = 2 \cdot 2$이므로 같은 항목의 (2)에 의해 $\sqrt{2} < \sqrt{2 \cdot 2} = 2$이고 $\rho < r$이다. $x \in [-\rho, \rho]$이면 $|x| \le \rho$이므로 $x^2 = |x|^2 \le \rho^2 = r^2/2$이고([[absolute-value|절댓값]], [[order-properties-of-reals|실수의 순서 성질]]), $r^2 - x^2 \ge r^2/2 > 0$이다. 그래서 $w(x)$가 정해지고 $w(x)^2 = r^2 - x^2$, 곧 $x^2 + w(x)^2 = r^2$이다. $\rho^2 \le w(x)^2 \le r^2$이고 $\rho$, $w(x)$, $r$은 $0$ 이상이므로 제곱근의 (2)(두 수의 순서와 $\sqrt{aa} = a$)에 의해 $\rho \le w(x) \le r$이다. $w(\pm\rho) = \sqrt{r^2 - r^2/2} = \sqrt{\rho\rho} = \rho$이다.

미분: $q(x) = r^2 - x^2$로 정한 $q : [-\rho, \rho] \to \mathbb{R}$는 연속미분 (3), (4)에 의해 연속미분가능하고 $q'(x) = -2x$이며, 값이 늘 [[natural-logarithm|자연로그]]의 $\mathbb{R}_{>0}$에 있다. $\mathbb{R}_{>0}$은 구간이다(구간의 (2)). [[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)를 지수 $1/2$에 쓰면 $y$에서의 값이 $y^{1/2}$인 함수 $\mathbb{R}_{>0} \to \mathbb{R}$는 연속미분가능하고 도함수의 $y$에서의 값은 $2^{-1}y^{-1/2}$이며, 같은 항목의 (3)에 의해 $y^{1/2} = \sqrt{y}$이다. 그래서 $w$는 이 함수와 $q$의 합성이고, 연속미분 (5)에 의해 연속미분가능하며
$$
\begin{aligned}
w'(x) &= 2^{-1}q(x)^{-1/2}(-2x) \\
&= -x\,(q(x)^{1/2})^{-1} \\
&= -x\,w(x)^{-1}
\end{aligned}
$$
이다(양수의 실수 거듭제곱의 (4)의 (ii)).

(vi): (iv)의 증명이 이것을 쓰므로 먼저 보인다. [[definition-of-pi|원주율]]의 (4)에 의해 $\pi/4 < 1 < 2$이다. $0 \le s \le \pi/4$이면 원주율의 (2)의 (i)($[0, 2]$에서 $\cos$는 순감소)과 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 원주율의 어림]]의 (1)에 의해 $\cos s \ge \cos(\pi/4) = \sqrt{2}/2$이다. $-\pi/4 \le s < 0$이면 코사인과 사인의 (3)에 의해 $\cos s = \cos(-s)$이고 $0 < -s \le \pi/4$이므로 같다. 그러면 $(\cos s)^2 \ge 1/2$이고 코사인과 사인의 (4)에 의해 $(\sin s)^2 = 1 - (\cos s)^2 \le 1/2$이다. $(\sqrt{2}/2)^2 = 1/2$이고 $0 \le \sqrt{2}/2$이므로 제곱근의 (1)에 의해 $\sqrt{1/2} = \sqrt{2}/2$이고, 제곱근의 (2)에 의해 $|\sin s| = \sqrt{|\sin s|\,|\sin s|} \le \sqrt{1/2} = \sqrt{2}/2$이다.

(ii): 삼각함수의 값과 원주율의 어림의 (1)에 의해 $\cos(\pi/4) = \sin(\pi/4) = \sqrt{2}/2$이다. 코사인과 사인의 (3)에 의해 $\cos(-\pi/4) = \sqrt{2}/2$, $\sin(-\pi/4) = -\sqrt{2}/2$이다. $3\pi/4 = \pi/4 + \pi/2$이고 $5\pi/4 = \pi/4 + \pi$이므로 주기 (2)에 의해
$$
\begin{aligned}
\cos(3\pi/4) &= -\sin(\pi/4) = -\sqrt{2}/2, \\
\sin(3\pi/4) &= \cos(\pi/4) = \sqrt{2}/2, \\
\cos(5\pi/4) &= -\cos(\pi/4) = -\sqrt{2}/2, \\
\sin(5\pi/4) &= -\sin(\pi/4) = -\sqrt{2}/2
\end{aligned}
$$
이다. $r\sqrt{2}/2 = \rho$이므로 네 점의 값이 나온다. $7\pi/4 = -\pi/4 + 2\pi$이므로 (1)의 (i)에 의해 $c(7\pi/4) = c(-\pi/4)$이다.

(iii): $y \in [p_2 - \rho, p_2 + \rho]$이면 $y - p_2 \in [-\rho, \rho]$이다. 연속미분 (4)에 의해 $y$에서의 값이 $y - p_2$인 함수는 연속미분가능하고, 연속미분 (5)를 이것과 $w$에 쓰고 연속미분 (3), (4)를 쓰면 $y$에서의 값이 $p_1 + w(y - p_2)$, $p_1 - w(y - p_2)$인 두 함수는 $[p_2 - \rho, p_2 + \rho]$ 위의 연속미분가능한 실함수이다. 닫힌 곡선 (8)의 (ii)에 의해 $\xi_1$, $\xi_3$은 연속미분가능한 곡선이다. 같은 방식으로 $x$에서의 값이 $p_2 + w(x - p_1)$, $p_2 - w(x - p_1)$인 두 함수는 $[p_1 - \rho, p_1 + \rho]$ 위의 연속미분가능한 실함수이고, 닫힌 곡선 (8)의 (i)에 의해 $\xi_2$, $\xi_4$는 연속미분가능한 곡선이다. $\xi_1(y) - p = (w(y - p_2), y - p_2)$이므로 (i)에 의해 $\langle \xi_1(y) - p, \xi_1(y) - p \rangle = w(y - p_2)^2 + (y - p_2)^2 = r^2$이고, 노름의 (2)에 의해 $\lVert \xi_1(y) - p \rVert = r$이다. $\xi_2$, $\xi_3$, $\xi_4$도 같다($(-w(x - p_1))^2 = w(x - p_1)^2$이다).

(iv): 연속미분 (2), (3), (4)와 코사인과 사인의 도함수의 (1)에 의해 네 함수는 연속미분가능하고
$$
\begin{aligned}
\nu_1'(t) &= r\cos t, & \nu_2'(t) &= -r\sin t, \\
\nu_3'(t) &= r\cos t, & \nu_4'(t) &= -r\sin t
\end{aligned}
$$
이다. 네 구간에서 차례로 $s = t$, $s = t - \pi/2$, $s = t - \pi$, $s = t - 3\pi/2$로 두면 $s \in [-\pi/4, \pi/4]$이고, 주기 (2)에 의해 네 구간에서 차례로
$$
\begin{aligned}
\cos t &= \cos s, & \sin t &= \sin s, \\
\cos t &= -\sin s, & \sin t &= \cos s, \\
\cos t &= -\cos s, & \sin t &= -\sin s, \\
\cos t &= \sin s, & \sin t &= -\cos s
\end{aligned}
$$
이다. 넷째는 $t = (s + \pi/2) + \pi$에 둘째와 셋째의 식을 차례로 쓴 것이다. 그래서 (vi)에 의해 첫째 구간에서 $\cos t > 0$, $|\sin t| \le \sqrt{2}/2$이고, 둘째에서 $\sin t > 0$, $|\cos t| \le \sqrt{2}/2$, 셋째에서 $\cos t < 0$, $|\sin t| \le \sqrt{2}/2$, 넷째에서 $\sin t < 0$, $|\cos t| \le \sqrt{2}/2$이다. 따라서 $\nu_1'$, $\nu_4'$은 양수, $\nu_2'$, $\nu_3'$은 음수이고, $r|\sin t| \le \rho$ 또는 $r|\cos t| \le \rho$이므로 $\nu_j$의 값은 $\xi_j$의 정의역에 있다. (ii)의 네 점의 값에 의해 $\nu_1(-\pi/4) = p_2 - \rho$, $\nu_1(\pi/4) = p_2 + \rho$이므로 $\nu_1$은 끝점을 지키고, 같은 방식으로 $\nu_2(\pi/4) = p_1 + \rho$, $\nu_2(3\pi/4) = p_1 - \rho$, $\nu_3(3\pi/4) = p_2 + \rho$, $\nu_3(5\pi/4) = p_2 - \rho$, $\nu_4(5\pi/4) = p_1 - \rho$, $\nu_4(7\pi/4) = p_1 + \rho$이다.

합성의 값: 코사인과 사인의 (4)에 의해 $r^2 - r^2(\sin t)^2 = (r\cos t)(r\cos t)$이고 $r^2 - r^2(\cos t)^2 = (r\sin t)(r\sin t)$이다. 여기에 제곱근의 (2)의 $\sqrt{aa} = a$($0 \le a$)를 쓴다. 첫째 구간에서 $0 \le r\cos t$이므로
$$
\begin{aligned}
w(r\sin t) &= \sqrt{r^2 - r^2(\sin t)^2} \\
&= \sqrt{(r\cos t)(r\cos t)} \\
&= r\cos t
\end{aligned}
$$
이고, $\xi_1(\nu_1(t)) = (p_1 + r\cos t, p_2 + r\sin t) = c(t)$이다. 둘째 구간에서 $0 \le r\sin t$이므로 $w(r\cos t) = r\sin t$이고 $\xi_2(\nu_2(t)) = (p_1 + r\cos t, p_2 + r\sin t) = c(t)$이다. 셋째 구간에서 $0 \le -r\cos t$이므로 $w(r\sin t) = -r\cos t$이고 $\xi_3(\nu_3(t)) = (p_1 - (-r\cos t), p_2 + r\sin t) = c(t)$이다. 넷째 구간에서 $0 \le -r\sin t$이므로 $w(r\cos t) = -r\sin t$이고 $\xi_4(\nu_4(t)) = (p_1 + r\cos t, p_2 - (-r\sin t)) = c(t)$이다. 정의역이 같고 모든 점에서 값이 같으므로 네 등식이 성립한다.

(v): (iii)에 의해 $\xi_j$의 상은 원의 부분집합이므로 $U$의 부분집합이다. 곧 $\xi_j$는 $U$ 안의 곡선이다. (3)의 (iii)을 $a = -\pi/4$에 쓰면 $\int_{c_{p,r}} F = \int_{c|_{[-\pi/4, 7\pi/4]}} F$이다. [[properties-of-line-integrals|선적분의 성질]]의 (3)을 $\pi/4$, $3\pi/4$, $5\pi/4$에서 차례로 쓰면(제한의 제한은 제한이다) 이것은 네 호 $c|_{[-\pi/4, \pi/4]}$, $c|_{[\pi/4, 3\pi/4]}$, $c|_{[3\pi/4, 5\pi/4]}$, $c|_{[5\pi/4, 7\pi/4]}$를 따른 선적분의 합이다. (iv)에 의해 이 네 호는 $\xi_j \circ \nu_j$이고, [[reparametrization-and-line-integrals|다시 매기기와 선적분]]의 (2)를 $\gamma = \xi_j$, $h = \nu_j$에 쓰면 $\nu_1$, $\nu_4$는 끝점을 지키므로 (i)에 의해 $\int_{\xi_1 \circ \nu_1} F = \int_{\xi_1} F$, $\int_{\xi_4 \circ \nu_4} F = \int_{\xi_4} F$이고, $\nu_2$, $\nu_3$은 끝점을 맞바꾸므로 (ii)에 의해 $\int_{\xi_2 \circ \nu_2} F = -\int_{\xi_2} F$, $\int_{\xi_3 \circ \nu_3} F = -\int_{\xi_3} F$이다.

함수의 선적분: $\xi_j$의 상 $K_j$는 원 $K$의 부분집합이므로 (2)의 (ii)의 증명과 같이 $f$는 $K_j$ 위에서 연속이다. (3)의 (ii)를 $a = -\pi/4$에 쓰고, [[line-integral-of-a-function|함수의 선적분]]의 (6)을 세 번 쓰면 $\int_{c_{p,r}} f\,ds$는 네 호를 따른 선적분의 합이다. 함수의 선적분의 (5)의 (ii)를 $\gamma = \xi_j$, $h = \nu_j$에 쓰면, $\nu_1$, $\nu_4$는 끝점을 지키고 도함수가 $0$ 이상이며 $\nu_2$, $\nu_3$은 끝점을 맞바꾸고 도함수가 $0$ 이하이므로 $\int_{\xi_j \circ \nu_j} f\,ds = \int_{\xi_j} f\,ds$이다.

(vii): $x$가 원 위의 점이면 (1)의 (iii)을 $a = -\pi/4$에 쓰면 $-\pi/4 \le \theta \le 7\pi/4$이고 $c(\theta) = x$인 실수 $\theta$가 있다. $\theta$는 $[-\pi/4, \pi/4]$, $[\pi/4, 3\pi/4]$, $[3\pi/4, 5\pi/4]$, $[5\pi/4, 7\pi/4]$ 가운데 적어도 하나에 있으므로(차례로 $\theta \le \pi/4$인지, $\theta \le 3\pi/4$인지, $\theta \le 5\pi/4$인지를 보면 된다), $x$는 그 구간으로 제한한 곡선의 상에 있다. $\blacksquare$
:::

## 예시와 반례

:::example[−(y − p₂) dx + (x − p₁) dy 의 적분]
$P(x, y) = -(y - p_2)$, $Q(x, y) = x - p_1$로 정한 $\mathbb{R}^2$ 위의 벡터장(좌표 함수와 상수함수의 합이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2), (4)에 의해 연속이다)을 $c_{p,r}$를 따라 적분하면, (2)의 (iii)에 의해 피적분함수의 $t$에서의 값은
$$
\begin{aligned}
&-r(-r\sin t)\sin t + r(r\cos t)\cos t \\
&\quad = r^2(\sin t)^2 + r^2(\cos t)^2 = r^2
\end{aligned}
$$
이므로
$$
\begin{aligned}
&\int_{c_{p,r}} -(y - p_2)\,dx + (x - p_1)\,dy \\
&\quad = 2\pi r^2
\end{aligned}
$$
입니다([[riemann-integral]]의 (5)). 값은 중심 $p$에 무관하고 반지름에만 달려 있습니다. [[line-integral-examples|선적분의 예]]의 (5)가 같은 꼴의 $-y\,dx + x\,dy$를 변의 길이가 $a$, $b$인 직사각형의 둘레를 따라 적분해 $2ab$를 얻은 것과 같은 꼴의 계산입니다.
:::

:::example[첫째 좌표의 평균]
$x$에서의 값이 $x_1$인 함수 $f : \mathbb{R}^2 \to \mathbb{R}$는 좌표 함수이므로 연속이고([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)), [[line-integral-of-a-function|함수의 선적분]]의 "상 위에서 연속" 문단에 의해 원 위에서 연속입니다. (2)의 (ii)에 의해
$$
\begin{aligned}
\int_{c_{p,r}} f\,ds &= \int_0^{2\pi} r(p_1 + r\cos t)\,dt \\
&= 2\pi r p_1 + r^2 \int_0^{2\pi} \cos t\,dt
\end{aligned}
$$
이고([[linearity-of-the-integral|적분의 선형성]]의 (4)와 [[riemann-integral]]의 (5)), [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (2)를 $\sin' = \cos$에 쓰면 $\int_0^{2\pi} \cos t\,dt = \sin(2\pi) - \sin 0 = 0$입니다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1), [[cosine-and-sine|코사인과 사인]]의 (2)). 그래서 $\int_{c_{p,r}} f\,ds = 2\pi r p_1$이고, 이것을 길이 $2\pi r$로 나눈 원 위의 평균은 중심의 첫째 좌표 $p_1$입니다.
:::

:::counterexample[반원 전체를 한 그래프로 덮는 곡선]
$u(x) = \sqrt{r^2 - x^2}$로 정한 $u : [-r, r] \to \mathbb{R}$는 위쪽 반원 전체를 그래프로 갖지만 $x = r$에서 미분가능하지 않습니다. 미분가능하고 $u'(r) = L$이라 하면, [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (1)의 마지막 문장에 의해 $u$의 $r$에서의 차분몫을 $L$로 채운 함수는 $r$에서 연속이므로, $0 \le x < r$이고 $r - x < \delta$인 모든 $x$에서 차분몫이 $L - 1$과 $L + 1$ 사이에 있는 양수 $\delta$가 있습니다([[continuous-function|연속함수]]의 정의를 $\varepsilon = 1$에 씁니다). 그런데 $0 \le x < r$이면 $u(r) = 0$이고
$$
\begin{aligned}
\left|\frac{u(x) - u(r)}{x - r}\right|^2 &= \frac{(r - x)(r + x)}{(r - x)^2} \\
&= \frac{r + x}{r - x} \ge \frac{r}{r - x}
\end{aligned}
$$
이므로, $r - x$를 $\delta$보다 작고 $r\,(|L| + 1)^{-2}$보다도 작게 잡으면 차분몫의 절댓값이 $|L| + 1$보다 커서 모순입니다. 그래서 $x$에서의 값이 $(x, u(x))$인 $u$의 그래프 곡선은 $[-r, r]$ 위의 연속미분가능한 곡선이 아닙니다. (4)가 그래프를 $[-\rho, \rho]$ 위에서만 쓰고 원을 네 호로 나누는 까닭이 이것입니다.
:::

## 확인 질문

:::check[$c_{p,r}$의 뒤집은 곡선은 어떤 식인가?]
[[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (4)에 의해 $(c_{p,r})^-(t) = \tilde{c}_{p,r}(2\pi - t)$입니다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)와 [[cosine-and-sine|코사인과 사인]]의 (3)에 의해 $\cos(2\pi - t) = \cos(-t) = \cos t$, $\sin(2\pi - t) = -\sin t$이므로 $(c_{p,r})^-(t) = (p_1 + r\cos t, p_2 - r\sin t)$입니다. 같은 원을 시곗바늘 방향으로 돌고, 벡터장의 선적분은 부호가 바뀝니다([[properties-of-line-integrals|선적분의 성질]]의 (5)).
:::

:::check[점 $(p_1 + r, p_2)$는 (4)의 어느 호 위에 있는가?]
$t = 0$은 $[-\pi/4, \pi/4]$에 있으므로 첫째 호 위에 있습니다. 실제로 $\nu_1(0) = p_2$이고 $\xi_1(p_2) = (p_1 + w(0), p_2) = (p_1 + r, p_2)$입니다.
:::

:::check[$a < b$이고 $\tilde{c}_{p,r}|_{[a, b]}$가 닫힌 곡선이면 $b - a$는 어떤 수인가?]
$\tilde{c}_{p,r}(a) = \tilde{c}_{p,r}(b)$이면 $\cos a = \cos b$이고 $\sin a = \sin b$이므로, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)에 의해 $b - a \in 2\pi\mathbb{Z}$입니다. $0 < b - a$이므로 $b - a$는 $2\pi$의 양의 정수배입니다. 거꾸로 그런 $b$에서는 (1)의 (i)에 의해 닫힌 곡선입니다.
:::
