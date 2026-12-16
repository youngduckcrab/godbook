---
title: 등주 부등식
title_en: The Isoperimetric Inequality
aliases: [등주부등식, 평면의 등주 부등식, 후르비츠의 등주 부등식 증명, isoperimetric inequality, Hurwitz's proof of the isoperimetric inequality]
kind: theorem
field: differential-geometry
msc: ["53A04", "52A40"]
level: undergrad
summary: "γ 가 1번 연속미분가능한 L-주기 정칙 평면 곡선이고 ℓ 이 한 주기의 길이이면 부호 있는 넓이에 대하여 4πA_L(γ) ≤ ℓ² 이다. 등호는 정확히 γ 를 호의 길이로 다시 매긴 곡선이 반지름 ℓ/2π 인 원 곡선의 시작점을 옮긴 것일 때, 곧 γ 가 원 곡선을 방향을 지키며 주기를 맞춰 다시 매긴 곡선일 때 성립하고, 그런 γ 는 단순 주기 곡선이다. 단순이라는 가정은 쓰지 않는다. 증명은 후르비츠의 길로, 호의 길이 매개화를 2π-주기로 늘인 뒤 산술–기하 평균 부등식과 비르팅거 부등식을 쓴다."
requires: [real-valued-function, real-function-space, standard-inner-product, norm-in-inner-product-space, continuous-function, continuity-of-sum-and-product, continuous-implies-integrable, derivative, derivative-rules, continuously-differentiable, derivative-and-monotonicity, riemann-integral, linearity-of-the-integral, monotonicity-of-the-integral, fundamental-theorem-of-calculus-first-form, cosine-and-sine, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, definition-of-pi, periodicity-of-trigonometric-functions, complex-number, modulus-of-complex-number, polar-form, integral-of-periodic-function, properties-of-integral-of-complex-valued-function, curves-and-mean-value-inequality, circle-curve, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve, periodic-curve, plane-and-complex-plane, signed-area-of-periodic-curve, wirtinger-inequality]
proof: full
sources:
  - ref: samarakkody-isoperimetric-formalization
    loc: "1.2 The Isoperimetric Inequality, Theorem 1.1 (p.4); 6.2 Arc-Length Parametrization (p.17); 6.3 Lean Structure for Curves (pp.17–18); 6.4 Coordinate Functions and Reparametrization (pp.18–19); 6.6 The Arc-Length Constraint, Lemma 6.2 (p.19); 7 Hurwitz's Proof of the Isoperimetric Inequality, 7.3–7.6 의 Lemma 7.2, Lemma 7.3, Corollary 7.4, 식 (20)–(22) (pp.21–23); 7.7 The Main Theorem, Theorem 7.5 (pp.23–24); 8.6 Hypotheses for Parseval and Wirtinger (pp.25–26); 10.2 Open Problems and Future Work, Equality case (p.28)"
    checked: original
    note: "출처 Theorem 1.1 은 둘레 L 인 단순 닫힌 곡선 C 가 둘러싼 영역의 넓이 A 에 대하여 L² ≥ 4πA 이고 등호는 정확히 C 가 원일 때라고 진술한다. 이 항목의 (1)은 단순 가정과 영역 없이 부호 있는 넓이로 같은 부등식을 진술한 것이다. 증명의 길(호의 길이 매개화를 f(θ) = x(Lθ/2π) 로 2π-주기로 늘이기, A = ∫_0^{2π} f g′, 2fg′ ≤ f² + g′², 비르팅거 부등식, f′² + g′² = (L/2π)²)은 출처 7.2–7.6 과 같다. 출처 7.5 는 'by translating γ in the x-direction if necessary' 평균 ∫_0^{2π} f = 0 이라고 놓는데, 옮긴 곡선의 넓이가 같다는 것은 적지 않는다. 이 항목은 곡선을 옮기지 않고 x − μ 를 쓰고 ∫_0^{2π} g′ = 0 으로 넓이가 같음을 보인다. 출처의 Lean 정리 Theorem 7.5 는 호의 길이로 매개화된 단순 닫힌 C¹ 곡선을 가정하고, 첫째 좌표 f 에 대한 두 등식 ∫_0^{2π} f² = πΣ_{n≥1}(a_n² + b_n²) 와 ∫_0^{2π} f′² = πΣ_{n≥1} n²(a_n² + b_n²) 를 상수항 없이 가정으로 받는다(h_parseval, h_wirtinger). 출처 8.6(pp.25–26)과 10.2 의 'Closing the Parseval hypothesis'(p.28)는 이 두 등식을 f 에서 이끌어 내는 것을 앞으로의 일로 적는다. 그래서 평균이 0 이라는 조건은 정리의 가정에 따로 나타나지 않는다. 출처의 Lean 구조체는 단순성(simple)을 필드로 갖고, 6.3 의 설명은 closed 를 부분적분의 경계항에, periodic 을 다시 매기기에 쓴다고 적는다. 이 항목은 단순성을 가정하지 않는다. 등호 경우는 출처 10.2 의 'Equality case' 가 앞으로의 일로 두고, AM–GM 의 등호 f = g′, 비르팅거의 등호 f = a₁cos θ + b₁sin θ, 그 곡선이 원이라는 것을 특징지어야 한다고만 적는다. (2)의 등호 경우의 증명과 (3), (4)는 이 사이트가 썼다."
status: reviewed
added: 2026-12-16
updated: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(등호 경우 증명 통독). det = 0 경우에 거짓이던 직관 문장과 틀린 직관 한 문장을 고침"
---

:::statement
$\mathbb{R}^2$와 그 원소 $(x_1, x_2)$는 [[real-function-space|실숫값 함수의 공간]]의 것이고, $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. $1$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이고, 정칙 곡선은 [[regular-curve|정칙 곡선과 단위 접벡터]]의 것이며, $L$-주기 곡선, 단순 $L$-주기 곡선, 한 주기의 길이와 그 (4)의 $h$는 [[periodic-curve|주기 곡선]]의 것이다. 부호 있는 넓이 $A_L$은 [[signed-area-of-periodic-curve|주기 곡선의 부호 있는 넓이]]의 것이고, 원 곡선의 연장 $\tilde{c}_{p,r}$는 [[circle-curve|원 곡선]]의 것이다. 실함수의 $1$번 연속미분가능은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 것이다.

다음이 성립한다. 아래에서 $L$은 양의 실수이고, $\gamma : \mathbb{R} \to \mathbb{R}^2$는 $1$번 연속미분가능한 $L$-주기 정칙 곡선이며, $\ell$은 $\gamma$의 한 주기의 길이이고, $r = \ell / (2\pi)$이다. $h : \mathbb{R} \to \mathbb{R}$는 $\gamma$와 $L$에 대한 [[periodic-curve|주기 곡선]]의 (4)의 $h$이다.

1. (등주 부등식)
   $$
   4\pi A_L(\gamma) \le \ell^2
   $$
   이다.
2. (등호) 다음 셋은 서로 같다.
   - (가) $4\pi A_L(\gamma) = \ell^2$이다.
   - (나) $p \in \mathbb{R}^2$와 실수 $\varphi$가 있어 모든 실수 $s$에서
     $$
     \gamma(h(s)) = \tilde{c}_{p,r}\Bigl(\frac{s}{r} + \varphi\Bigr)
     $$
     이다.
   - (다) $p \in \mathbb{R}^2$, 양수 $r'$, $1$번 연속미분가능한 실함수 $g : \mathbb{R} \to \mathbb{R}$가 있어, 모든 실수 $t$에서 $0 < g'(t)$, $g(t + L) = g(t) + 2\pi$이고 $\gamma(t) = \tilde{c}_{p,r'}(g(t))$이다.

   (다)이면 $r' = r$이다.
3. (등호이면 단순) $\gamma$가 (2)의 세 조건을 만족하면 $\gamma$는 단순 $L$-주기 곡선이다.
4. (거꾸로 도는 곡선) $-4\pi A_L(\gamma) \le \ell^2$이다. 따라서 $4\pi\,|A_L(\gamma)| \le \ell^2$이다. $-4\pi A_L(\gamma) = \ell^2$인 것은 정확히 $t$에서의 값이 $\gamma(-t)$인 곡선이 (2)의 세 조건을 만족할 때이다.

이 정리는 $\gamma$가 단순 주기 곡선이라는 것을 가정하지 않는다. $A_L(\gamma)$와 $\gamma$가 둘러싼 영역의 넓이를 잇는 진술은 이 강의는 다루지 않는다.
:::

:::english
$\mathbb{R}^2$ and its elements are as in "Space of Real-Valued Functions", with the standard inner product and norm $\lVert \cdot \rVert$. Once continuously differentiable curves, regular curves, $L$-periodic curves, simple $L$-periodic curves, the length of one period and the function $h$ of (4) are as in "k Times Continuously Differentiable Curves", "Regular Curves and Unit Tangent Vectors" and "Periodic Curves". The signed area $A_L$ is as in "Signed Area of a Periodic Curve", and $\tilde{c}_{p,r}$ is the extension of the circle curve.

The following hold, where $L > 0$, $\gamma : \mathbb{R} \to \mathbb{R}^2$ is a once continuously differentiable $L$-periodic regular curve, $\ell$ is the length of one period of $\gamma$, $r = \ell / (2\pi)$, and $h$ is the function $h$ of "Periodic Curves" (4) for $\gamma$ and $L$.

1. (Isoperimetric inequality) $4\pi A_L(\gamma) \le \ell^2$.
2. (Equality) The following are equivalent. (a) $4\pi A_L(\gamma) = \ell^2$. (b) There are $p \in \mathbb{R}^2$ and a real $\varphi$ such that $\gamma(h(s)) = \tilde{c}_{p,r}(s/r + \varphi)$ for every real $s$. (c) There are $p \in \mathbb{R}^2$, $r' > 0$ and a once continuously differentiable real function $g : \mathbb{R} \to \mathbb{R}$ such that $0 < g'(t)$, $g(t + L) = g(t) + 2\pi$ and $\gamma(t) = \tilde{c}_{p,r'}(g(t))$ for every real $t$. In case (c), $r' = r$.
3. (Equality implies simple) If $\gamma$ satisfies the three conditions of (2), then $\gamma$ is a simple $L$-periodic curve.
4. (Reversed curve) $-4\pi A_L(\gamma) \le \ell^2$; hence $4\pi|A_L(\gamma)| \le \ell^2$. Moreover $-4\pi A_L(\gamma) = \ell^2$ exactly when the curve $t \mapsto \gamma(-t)$ satisfies the three conditions of (2).

The theorem does not assume that $\gamma$ is simple. This course does not treat statements relating $A_L(\gamma)$ to the area of a region enclosed by $\gamma$.
:::

## 직관

둘레가 정해진 울타리로 땅을 두를 때 원이 가장 넓은 땅을 두른다는 것이 등주 부등식의 오래된 꼴입니다. 이 항목은 "두른 땅"의 넓이 대신 [[signed-area-of-periodic-curve|부호 있는 넓이]]를 씁니다. 부호 있는 넓이는 곡선이 단순하지 않아도, 영역을 말하지 않아도 정해지는 수이므로, 가정이 적은 대신 결론도 그 수에 대한 것입니다.

증명은 먼저 곡선을 같은 빠르기로 달리도록 다시 매기고 시간 축을 늘여 한 바퀴가 시간 $2\pi$가 되게 합니다. 그러면 속력은 늘 $r = \ell/(2\pi)$이고, 넓이는 한 좌표 $x$와 다른 좌표의 도함수 $y'$의 곱 $xy'$의 적분으로 쓰입니다. 산술–기하 평균 부등식 $2x y' \le x^2 + y'^2$으로 넓이를 위에서 누르고, 비르팅거 부등식 $\int x^2 \le \int x'^2$(평균을 뺀 $x$에 대해)으로 $x^2$을 $x'^2$으로 바꾸면 남는 것은 $\int(x'^2 + y'^2) = 2\pi r^2$뿐입니다.

등호가 되려면 두 부등식이 모두 등호여야 합니다. 비르팅거의 등호는 $x$가 진동수 $1$인 코사인과 사인의 결합이라는 것을, 산술–기하 평균의 등호는 $y' = x - \mu$라는 것을 알려 주고, 둘을 합치면 원을 시계 반대 방향으로 한 바퀴 도는 곡선만 남습니다.

"상이 원 위에 있으면 등호"는 거짓입니다. 같은 원을 두 바퀴 돌면 넓이는 두 배이지만 길이도 두 배여서 길이의 제곱은 네 배가 됩니다(아래 '두 바퀴 도는 원'). 그래서 등호 경우를 (2)처럼 매개화의 꼴로 진술합니다.

$A_L(\gamma) \le 0$이면 (1)은 바로 성립합니다. (4)는 거꾸로 도는 곡선에 (1)을 쓴 것으로, 부호를 떼어도 부등식이 성립한다는 것입니다.

## 증명

:::idea
주기 곡선의 (4)의 (iv)의 곡선 $\sigma(u) = \gamma(h(ru))$는 속력이 늘 $r$인 $2\pi$-주기 곡선이고, 부호 있는 넓이의 (4)에 의해 $A_{2\pi}(\sigma) = A_L(\gamma)$이다. $\sigma = (x, y)$, $\mu$를 $x$의 평균, $\tilde{x} = x - \mu$라 하면 $A = \int_0^{2\pi} \tilde{x}\,y'$이고, $2\tilde{x}y' \le \tilde{x}^2 + y'^2$과 비르팅거 부등식 $\int \tilde{x}^2 \le \int x'^2$에서 $2A \le \int (x'^2 + y'^2) = 2\pi r^2$이다. 등호이면 두 부등식이 모두 등호이므로 $y' = \tilde{x} = \alpha\cos u + \beta\sin u$이고, $\alpha^2 + \beta^2 = r^2$에서 각 $\varphi$를 잡아 덧셈정리를 쓰면 $\sigma$가 원 곡선을 옮긴 것이 된다.
:::

:::hint
$\alpha^2 + \beta^2 = r^2$이면 $\cos\varphi = \alpha/r$, $\sin\varphi = -\beta/r$인 $\varphi$를 잡는다. 그러면 $\alpha\cos u + \beta\sin u = r\cos(u + \varphi)$이고 $\alpha\sin u - \beta\cos u = r\sin(u + \varphi)$이다.
:::

:::proof
**준비.** [[periodic-curve|주기 곡선]]의 (4)를 $k = 1$로 쓴다. $0 < \ell$이므로 $0 < r$이다. $t$에서의 값이 $s(t) = \int_0^t \lVert \gamma' \rVert$인 함수 $s : \mathbb{R} \to \mathbb{R}$는 $1$번 연속미분가능하고 $s' = \lVert \gamma' \rVert$이며 $s(t + L) = s(t) + \ell$이고 전단사이다((4)의 (i)). 그 역함수 $h$는 $1$번 연속미분가능하고 $h(u + \ell) = h(u) + L$이다((4)의 (ii)). $u$에서의 값이 $\sigma(u) = \gamma(h(\ell u/(2\pi))) = \gamma(h(ru))$인 곡선 $\sigma : \mathbb{R} \to \mathbb{R}^2$는 $1$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고 모든 $u$에서 $\lVert \sigma'(u) \rVert = r$이다((4)의 (iv)). 글자 $s$, $\sigma$, 그리고 아래의 $H$, $x$, $y$, $\mu$, $\tilde{x}$, $q$는 이 증명 안에서만 쓰는 이름이다.

$H(u) = h(ru)$로 정한 $H : \mathbb{R} \to \mathbb{R}$는 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2)와 (5)에 의해 $1$번 연속미분가능하고, $2\pi r = \ell$이므로 $H(u + 2\pi) = h(ru + \ell) = H(u) + L$이다. $\sigma = \gamma \circ H$이므로 [[signed-area-of-periodic-curve|주기 곡선의 부호 있는 넓이]]의 (4)의 (i)에 의해
$$
A_{2\pi}(\sigma) = A_L(\gamma)
$$
이다. 이 값을 $A$로 쓴다.

$x = \sigma_1$, $y = \sigma_2$로 두자. 주기 곡선의 (1)의 (i)과 (2)에 의해 $x$, $y$, $x'$, $y'$은 $2\pi$-주기이고, [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 정의와 실함수의 고계 도함수의 규칙의 (1)의 (iii)에 의해 $x$, $y$는 연속미분가능하고 $x$, $y$, $x'$, $y'$은 연속이다. [[standard-inner-product|표준내적]]과 [[norm-in-inner-product-space|노름]]의 정의에 의해 모든 $u$에서
$$
x'(u)^2 + y'(u)^2 = \lVert \sigma'(u) \rVert^2 = r^2
$$
이다. $\mu = \frac{1}{2\pi}\int_0^{2\pi} x$, $\tilde{x} = x - \mu$로 두자. [[continuously-differentiable|연속미분가능한 함수]]의 (3)과 (4)에 의해 $\tilde{x}$는 연속미분가능하고 $\tilde{x}' = x'$이며, 모든 $u$에서 $\tilde{x}(u + 2\pi) = \tilde{x}(u)$이다. [[linearity-of-the-integral|적분의 선형성]]의 (4)와 [[riemann-integral]]의 (5)에 의해 $\int_0^{2\pi} \tilde{x} = \int_0^{2\pi} x - 2\pi\mu = 0$이다. 아래의 적분은 모두 연속함수의 $[0, 2\pi]$ 위의 적분이므로 정해진다([[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3), [[continuous-implies-integrable|연속함수의 적분가능성]]의 (2)).

**넓이를 한 적분으로.** 부호 있는 넓이의 (2)를 $a = 0$으로 쓰면 $A = \int_0^{2\pi} x\,y'$이다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)과 $y(2\pi) = y(0)$에 의해 $\int_0^{2\pi} y' = 0$이므로, 적분의 선형성의 (4)에 의해
$$
\int_0^{2\pi} \tilde{x}\,y' = \int_0^{2\pi} x\,y' - \mu\int_0^{2\pi} y' = A
$$
이다.

**(1).** 모든 $u$에서 $0 \le (\tilde{x}(u) - y'(u))^2 = \tilde{x}(u)^2 - 2\tilde{x}(u)y'(u) + y'(u)^2$이므로 $2\tilde{x}(u)y'(u) \le \tilde{x}(u)^2 + y'(u)^2$이다. [[monotonicity-of-the-integral|적분의 단조성]]의 (3)과 적분의 선형성의 (4)에 의해
$$
2A \le \int_0^{2\pi} \tilde{x}^2 + \int_0^{2\pi} y'^2
$$
이다. 이것을 첫째 부등식이라 하자. $\tilde{x}$는 연속미분가능한 $2\pi$-주기 실함수이고 $\int_0^{2\pi} \tilde{x} = 0$이므로, [[wirtinger-inequality|비르팅거 부등식]]의 (2)를 $a_0 = a = 0$으로 쓰면
$$
\int_0^{2\pi} \tilde{x}^2 \le \int_0^{2\pi} x'^2
$$
이다. 이것을 둘째 부등식이라 하자. 두 부등식과 $x'^2 + y'^2 = r^2$, [[riemann-integral]]의 (5)에서
$$
\begin{aligned}
2A &\le \int_0^{2\pi} x'^2 + \int_0^{2\pi} y'^2 \\
&= \int_0^{2\pi} r^2 = 2\pi r^2
\end{aligned}
$$
이다. 따라서 $A \le \pi r^2 = \ell^2/(4\pi)$이고, $A = A_L(\gamma)$이므로 $4\pi A_L(\gamma) \le \ell^2$이다.

**(2), (가)이면 (나).** $4\pi A_L(\gamma) = \ell^2$이면 $2A = 2\pi r^2$이므로 위의 연쇄에서
$$
\begin{aligned}
2\pi r^2 &= 2A \le \int_0^{2\pi} \tilde{x}^2 + \int_0^{2\pi} y'^2 \\
&\le 2\pi r^2
\end{aligned}
$$
이 되어 첫째 부등식과 둘째 부등식이 모두 등호이다.

첫째, $q = (\tilde{x} - y')^2$로 두면 $q$는 $0$ 이상인 연속함수이고 $2\pi$-주기이며, 첫째 부등식의 등호와 적분의 선형성의 (4)에 의해 $\int_0^{2\pi} q = \int_0^{2\pi}\tilde{x}^2 - 2A + \int_0^{2\pi} y'^2 = 0$이다. $a$를 실수라 하자. [[integral-of-periodic-function|주기함수의 적분]]의 (5)와 (1)에 의해 $\int_a^{a + 2\pi} q = \int_0^{2\pi} q = 0$이므로, [[properties-of-integral-of-complex-valued-function|실변수 복소수값 함수의 적분의 성질]]의 (5)를 $[a, a + 2\pi]$ 위의 $q$에 쓰면 $q(a) = 0$이다. 따라서 모든 실수 $u$에서 $y'(u) = \tilde{x}(u)$이다.

둘째, 둘째 부등식의 등호는 비르팅거 부등식의 (3)의 (가)이므로, 같은 번호의 (다)에 의해 실수 $\alpha$, $\beta$가 있어 모든 $u$에서 $\tilde{x}(u) = \alpha\cos u + \beta\sin u$이다.

셋째, $t$에서의 값이 $y(t) - \alpha\sin t + \beta\cos t$인 함수는 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 [[derivative-rules|미분법의 규칙]]의 (6)에 의해 미분가능하고, 그 $t$에서의 미분계수는 $y'(t) - \alpha\cos t - \beta\sin t = y'(t) - \tilde{x}(t) = 0$이다. [[derivative-and-monotonicity|도함수와 단조성]]의 (1)에 의해 이 함수는 상수이므로, 실수 $d$가 있어 모든 $u$에서
$$
\begin{aligned}
x(u) &= \mu + \alpha\cos u + \beta\sin u, \\
y(u) &= d + \alpha\sin u - \beta\cos u
\end{aligned}
$$
이다.

넷째, 같은 규칙으로 $x'(u) = -\alpha\sin u + \beta\cos u$이고 $y'(u) = \alpha\cos u + \beta\sin u$이므로, [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $x'(u)^2 + y'(u)^2 = \alpha^2 + \beta^2$이다. 준비의 식에서 $\alpha^2 + \beta^2 = r^2$이다.

다섯째, $z = \varpi((\alpha, -\beta))$로 두자. [[plane-and-complex-plane|평면과 복소평면]]의 (1)과 (3)의 (i)에 의해 $\operatorname{Re} z = \alpha$, $\operatorname{Im} z = -\beta$이고 $|z| = \lVert (\alpha, -\beta) \rVert = \sqrt{\alpha^2 + \beta^2} = r > 0$이므로 $z \ne 0$이다. [[polar-form|복소수의 극형식]]의 (1)에 의해 $z$의 편각 $\varphi$가 있고, 같은 항목의 (4)에 의해 $\cos\varphi = \alpha/r$, $\sin\varphi = -\beta/r$이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)에 의해 모든 $u$에서
$$
\begin{aligned}
r\cos(u + \varphi) &= r\cos u\cos\varphi \\
&\quad - r\sin u\sin\varphi \\
&= \alpha\cos u + \beta\sin u, \\
r\sin(u + \varphi) &= r\sin u\cos\varphi \\
&\quad + r\cos u\sin\varphi \\
&= \alpha\sin u - \beta\cos u
\end{aligned}
$$
이다. $p = (\mu, d)$로 두면 셋째의 식과 [[circle-curve|원 곡선]]의 정의에 의해 모든 $u$에서 $\sigma(u) = \tilde{c}_{p,r}(u + \varphi)$이다.

끝으로 실수 $s$에서 $H(s/r) = h(s)$이므로 $\gamma(h(s)) = \sigma(s/r) = \tilde{c}_{p,r}(s/r + \varphi)$이다. 이것이 (나)이다.

**(나)이면 (다).** (나)의 $p$, $\varphi$로 $g(t) = s(t)/r + \varphi$라 두자. 실함수의 고계 도함수의 규칙의 (2)에 의해 $g$는 $1$번 연속미분가능하고 $g'(t) = \lVert \gamma'(t) \rVert / r$이며, $\gamma$가 정칙 곡선이므로 $0 < g'(t)$이다. $g(t + L) = (s(t) + \ell)/r + \varphi = g(t) + 2\pi$이다. $h$는 $s$의 역함수이므로 $\gamma(t) = \gamma(h(s(t))) = \tilde{c}_{p,r}(g(t))$이다. 따라서 (다)가 $r' = r$로 성립한다.

**(다)이면 (가), 그리고 $r' = r$.** (다)라 하자. 주기 곡선의 (7)에 의해 $\tilde{c}_{p,r'}$는 $1$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고 그 한 주기의 길이는 $2\pi r'$이다. $g(t + L) = g(t) + 2\pi$이므로 부호 있는 넓이의 (4)의 (i)과 (5)에 의해 $A_L(\gamma) = A_{2\pi}(\tilde{c}_{p,r'}) = \pi r'^2$이다. 또 $0 < g'$이므로 주기 곡선의 (5)의 (iii)에 의해 $\gamma = \tilde{c}_{p,r'} \circ g$의 한 주기의 길이는 $\tilde{c}_{p,r'}$의 것과 같아 $\ell = 2\pi r'$이다. 따라서 $r' = \ell/(2\pi) = r$이고 $4\pi A_L(\gamma) = 4\pi^2 r'^2 = \ell^2$이다.

**(3).** (다)의 $g$를 쓴다. [[derivative-and-monotonicity|도함수와 단조성]]의 (4)에 의해 $g$는 순증가이다. $0 \le s_1 < s_2 < L$이고 $\gamma(s_1) = \gamma(s_2)$라 하자. 그러면 $\tilde{c}_{p,r}(g(s_1)) = \tilde{c}_{p,r}(g(s_2))$이고, 주기 곡선의 (7)에 의해 $\tilde{c}_{p,r}$는 단순 $2\pi$-주기 곡선이므로 같은 항목의 (6)의 (i)에 의해 정수 $k$가 있어 $g(s_2) - g(s_1) = 2\pi k$이다. 한편 $s_1 < s_2 < L \le s_1 + L$이므로 $g(s_1) < g(s_2) < g(s_1 + L) = g(s_1) + 2\pi$, 곧 $0 < 2\pi k < 2\pi$이고 $0 < k < 1$이다. 이런 정수는 없으므로 $\gamma(s_1) \ne \gamma(s_2)$이고, $\gamma$는 단순 $L$-주기 곡선이다.

**(4).** $t$에서의 값이 $\gamma(-t)$인 곡선을 $\bar{\gamma}$라 하자(이 증명 안에서만 쓰는 이름이다). 주기 곡선의 (5)의 (iv)에 의해 $\bar{\gamma}$는 $1$번 연속미분가능한 $L$-주기 정칙 곡선이고 한 주기의 길이는 $\ell$이며, 부호 있는 넓이의 (4)의 끝 문장에 의해 $A_L(\bar{\gamma}) = -A_L(\gamma)$이다. $\bar{\gamma}$에 (1)을 쓰면 $-4\pi A_L(\gamma) \le \ell^2$이다. $|A_L(\gamma)|$는 $A_L(\gamma)$이거나 $-A_L(\gamma)$이므로 $4\pi|A_L(\gamma)| \le \ell^2$이다. $-4\pi A_L(\gamma) = \ell^2$인 것은 $4\pi A_L(\bar{\gamma}) = \ell^2$과 같고, $\bar{\gamma}$에 (2)를 쓰면 이것은 $\bar{\gamma}$가 (2)의 세 조건을 만족하는 것과 같다.
:::

## 예시와 반례

:::example[원은 등호이다]
$p \in \mathbb{R}^2$, $r > 0$이고 $\gamma = \tilde{c}_{p,r}$, $L = 2\pi$라 합시다. 주기 곡선의 (7)에 의해 한 주기의 길이는 $\ell = 2\pi r$이고, 부호 있는 넓이의 (5)에 의해 $A_{2\pi}(\gamma) = \pi r^2$입니다. $4\pi \cdot \pi r^2 = (2\pi r)^2$이므로 (1)은 등호입니다. (2)의 (다)는 $r' = r$이고 $g(t) = t$인 경우입니다.
:::

:::counterexample[두 바퀴 도는 원]
$t$에서의 값이 $\tilde{c}_{p,r}(2t)$인 곡선 $\gamma$를 $2\pi$-주기 곡선으로 봅시다. 상은 원 전체이고 $\gamma$는 정칙 곡선입니다. 부호 있는 넓이의 (5)에 의해 $A_{2\pi}(\gamma) = 2\pi r^2$이고, $\tilde{c}_{p,r}$를 $4\pi$-주기 곡선으로 보면 주기 곡선의 (5)의 (iii)과 (3)의 (iii)에 의해 한 주기의 길이는 $\ell = 2 \cdot 2\pi r = 4\pi r$입니다. 그러면 $4\pi A_{2\pi}(\gamma) = 8\pi^2 r^2 < 16\pi^2 r^2 = \ell^2$이어서 등호가 아닙니다. 상이 원이라는 것만으로는 (2)의 조건이 되지 않습니다.
:::

## 역사와 맥락

푸리에 급수로 등주 부등식을 증명하는 이 길은 후르비츠(A. Hurwitz)가 1902년에 발표했습니다. Samarakkody 의 2026년 논문은 이 증명을 Lean 4 로 형식화하면서 부등식 쪽만 다루고, 등호 경우는 앞으로 할 일로 남겨 둡니다. 같은 논문은 슈타이너(J. Steiner)의 대칭화 논법과 바이어슈트라스(K. Weierstrass)의 변분법 증명, 본네센(T. Bonnesen)의 강화된 부등식도 다른 길로 소개합니다.

## 확인 질문

:::check[$\gamma$를 $L$-주기 곡선 대신 $2L$-주기 곡선으로 보고 (1)을 쓰면 무엇을 얻는가?]
부호 있는 넓이의 (1)에 의해 넓이는 $A_{2L}(\gamma) = 2A_L(\gamma)$이고, 주기 곡선의 (3)의 (iii)에 의해 한 주기의 길이는 $2\ell$입니다. (1)은 $8\pi A_L(\gamma) \le 4\ell^2$, 곧 $4\pi A_L(\gamma) \le 2\ell^2$을 주므로, $L$로 본 (1)보다 약한 부등식입니다.
:::

:::check[(2)의 (다)에서 조건 $0 < g'(t)$는 나머지 조건에서 따라 나오는가?]
그렇습니다. (다)의 나머지 조건 아래에서 $\gamma = \tilde{c}_{p,r'} \circ g$가 정칙 곡선이므로 k번 연속미분가능한 곡선의 (3)에 의해 $g'(t)\,\tilde{c}_{p,r'}'(g(t)) = \gamma'(t) \ne 0_{\mathbb{R}^2}$이고, 따라서 모든 $t$에서 $g'(t) \ne 0$입니다. 실함수의 고계 도함수의 규칙의 (7)에 의해 $g'$은 늘 양수이거나 늘 음수인데, 늘 음수이면 $g$가 순감소여서 $g(t + L) < g(t)$가 되어 $g(t + L) = g(t) + 2\pi$와 어긋납니다. 그래서 $g'$은 늘 양수입니다.
:::
