---
title: 조화함수의 평균값 성질
title_en: Mean Value Property of Harmonic Functions
aliases: [조화함수, 라플라스 방정식, 평균값 성질, 원 위의 평균, harmonic function, Laplace equation, mean value property]
kind: theorem
field: real-analysis
msc: ["31A05", "26B20"]
level: undergrad
summary: "ℝ² 의 열린집합 위에서 두 번 연속미분가능하고 라플라스 방정식 ∂₁∂₁u + ∂₂∂₂u = 0 을 만족하는 함수를 조화함수라 한다. 닫힌 원판 C(p, R) 가 정의역에 들면, 중심이 p 이고 반지름이 r ≤ R 인 원 위의 u 의 평균은 r 에 따르지 않고 중심의 값 u(p) 와 같다. 원 위의 평균을 r 의 함수로 보아 적분 기호 아래에서 미분하고 원판의 그린 정리를 쓰면, 그 도함수의 2πr 배가 원판 위의 ∂₁∂₁u + ∂₂∂₂u 의 적분이 된다는 것에서 나온다. 조화함수의 일차결합과 일차함수도 조화함수이다."
requires: [real-number-arithmetic, order-properties-of-reals, real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, continuous-map, max-metric-and-product-topology, maps-into-a-product, subspace-and-continuity, composition-of-continuous-maps, continuity-agrees-with-analysis, continuity-of-maps-into-rn, rn-identifications-and-concatenation, continuous-function-on-a-rectangle, derivative, derivative-rules, derivative-and-monotonicity, continuously-differentiable, curves-and-mean-value-inequality, partial-derivative, second-partial-derivatives, continuously-differentiable-map, continuous-partials-imply-differentiable, chain-rule-along-a-curve, riemann-integral, continuous-implies-integrable, linearity-of-the-integral, fundamental-theorem-of-calculus-first-form, leibniz-integral-rule, integral-over-a-jordan-measurable-set, line-integral-of-a-function, vector-field-and-line-integral, cosine-and-sine, derivatives-of-cosine-and-sine, periodicity-of-trigonometric-functions, trigonometric-values-and-pi-estimates, circle-curve, green-theorem-on-a-disc, area-of-a-disc]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Example 10.6.6 (pp.132–133); 9.1절 Differentiation under the integral, Theorem 9.1.1 (pp.65–66)"
    checked: original
    note: "출처 Example 10.6.6 은 열린집합 U ⊂ ℝ² 위에서 두 번 연속미분가능하고 라플라스 방정식 ∂²f/∂x² + ∂²f/∂y² = 0 을 만족하는 f 를 조화함수라 하고, 닫힌 원판 C(p, r) 가 U 에 들 때 열린 원판 D_r = B(p, r) 에 그린 정리를 쓰고 적분 아래에서 미분하여 0 = (1/2πr)∫_{D_r}(f_xx + f_yy) = (1/2πr)∫_{∂D_r}(−f_y dx + f_x dy) = (d/dr)(1/2π)∫_0^{2π} f(x₀ + r cos t, y₀ + r sin t) dt 를 얻는다. 그 적분을 g(r) 로 두고, g 가 r = 0 에서 연속이라는 것을 연습으로 남기며 r > 0 에서 g′(r) = 0 이므로 g(r) = g(0) = f(x₀, y₀) 라고 결론짓고, 이것을 (1/2πr)∫_{∂D_r} f ds 와도 같다고 적는다. 이 항목의 (3)은 그 결론이고, (2)의 (iii)은 출처의 등식 사슬에서 첫 등식(0 = …)을 뺀 나머지, 곧 (1/2πr)∫_{D_r}(f_xx + f_yy) 가 (d/dr)(1/2π)∫_0^{2π} f(x₀ + r cos t, y₀ + r sin t) dt 와 같다는 것을 조화함수가 아닌 두 번 연속미분가능한 함수에 대해 진술한 것이다. 출처는 끝에서 평균값 성질이 닫힌 원판 전체가 U 안에 들 만큼 r 가 작을 때 성립한다고('provided r is small enough so that the entire closed disc fits within U') 적는데, 확인 질문 '(3)에서 C(p, R) ⊆ U 대신 B(p, R) ⊆ U 만 알면 어떤 반지름에서 평균값 성질을 쓸 수 있는가?'는 같은 조건을 묻는다. 이 항목은 g 를 닫힌구간 [0, R] 위에서 정의하고 적분 기호 아래의 미분을 그 끝점 0 에서도 쓰므로, r = 0 에서의 연속은 (2)의 (i)의 미분가능에서 나온다. 또 (2)의 (ii)에서 r = 0 에서의 도함수도 0 이라는 것을 직접 계산한다. 출처의 등식 사슬에서 그린 정리를 쓰는 곳은 이 사이트의 원판의 그린 정리 (2)(C(p, r) 위의 적분)이다. 출처 Theorem 9.1.1(Leibniz integral rule)은 [a, b] × [c, d] 위의 연속함수 f 의 ∂f/∂y 가 모든 점에서 있고 연속이면 g(y) = ∫_a^b f(x, y) dx 가 연속미분가능하고 g′(y) = ∫_a^b ∂f/∂y(x, y) dx 라고 진술한다. 출처 Example 10.6.6 이 말하는 'differentiation under the integral' 은 이것이고, (2)의 (i)의 증명은 이 사이트의 같은 정리를 적분 변수 t ∈ [0, 2π], 매개변수 r ∈ [0, R] 에 쓴다. 예시 'x₁x₂ 의 원 위의 평균'의 함수 x₁x₂ 는 아래 Beck 의 Example exam_xyharmonic 의 xy 와 같은 함수이다."
  - ref: beck-first-course-complex-analysis
    loc: "Harmonic Functions 장의 Definition and Basic Properties 절, 조화함수의 정의와 Example exam_xyharmonic, source/sec_defharmonic.ptx:9–34; Mean-Value and Maximum/Minimum Principle 절의 Theorem harmonicmeanvalue 와 그 증명, source/sec_harmonicmeanvalue.ptx:16–46; 6장 연습문제 harmoniclinear, source/exercises-chap6.ptx:11–19, 21–28, 82–90"
    checked: original
    note: "출처는 영역 G ⊆ ℂ 위의 실숫값 함수 u 가 연속인 이계 편도함수를 갖고 u_xx + u_yy = 0 을 만족하면 조화함수라 하고, u(x, y) = xy 가 ℂ 에서 조화함수라는 예(exam_xyharmonic)를 든다. Theorem harmonicmeanvalue 는 D̄[w, r] ⊂ G 이면 u(w) = (1/2π)∫_0^{2π} u(w + re^{it}) dt 라고 진술하고, 단순연결인 원판 위에서 u 를 정칙함수의 실수부로 쓴 뒤 정칙함수의 평균값 성질(Corollary meanvalue)의 실수부를 잡아 증명한다. 이 항목은 ℂ 대신 ℝ² 위에서 진술하고 정칙함수를 거치지 않으며, 그린 정리와 적분 기호 아래의 미분으로 증명한다. 출처의 연습문제 harmoniclinear 는 조화함수 u, v 와 실수 c 에 대해 u + cv 가 조화함수임을 보이게 하는데, (4)는 같은 내용이다. 출처의 다른 연습문제(exercises-chap6.ptx:82–90)는 x 에만 따르는 함수 u 가 언제 조화함수인지 묻는데, (4)의 (ii)의 γ = 0 인 함수 α + βx₁ 이 그 답의 꼴이다. 출처의 연습문제(exercises-chap6.ptx:21–28)는 두 조화함수의 곱이 조화함수가 아닐 수 있음을 보이는 예를 들게 한다. 반례 'x₁² + x₂² 의 원 위의 평균'의 x₁x₁ 은 조화함수 x₁ 두 개의 곱이고 조화함수가 아니다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, Lebl II Exercise 10.6.6 직접 검색). 연결이 아닌 정의역에서 거짓이던 예시 문장 1건, 틀린 인용 1건, requires 를 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
$\mathbb{R}^2$와 그 원소 $(x_1, x_2)$는 [[real-function-space|실숫값 함수의 공간]]의 것이고, $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 열린집합은 [[open-set-in-metric-space]]의 것이고, 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]]의 것이다. 편도함수 $\partial_j u$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 이계 편도함수 $\partial_m \partial_\ell u$와 "두 번 연속미분가능"은 [[second-partial-derivatives|이계 편도함수]]의 것이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 원, 원 곡선 $c_{p,r}$와 그 연장 $\tilde{c}_{p,r}$는 [[circle-curve|원 곡선]]의 것이고, 함수의 선적분 $\int_\gamma f\,ds$는 [[line-integral-of-a-function|함수의 선적분]]의 것이며, 조르당 가측 집합 위의 리만 적분가능과 적분 $\int_S h$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이고, 리만 적분과 적분 변수의 약속은 [[riemann-integral]]의 것이다. 실함수의 미분가능과 도함수는 [[derivative]]의 것이고, 연속미분가능은 [[continuously-differentiable|연속미분가능한 함수]]의 것이다.

**조화함수.** $U$가 $\mathbb{R}^2$의 열린집합이고 $u : U \to \mathbb{R}$라 하자. $u$가 $U$ 위의 **조화함수**(harmonic function)인 것은 정확히 $u$가 $U$ 위에서 두 번 연속미분가능하고 $U$의 모든 점 $x$에서
$$
\partial_1 \partial_1 u(x) + \partial_2 \partial_2 u(x) = 0
$$
일 때이다. 이 식을 **라플라스 방정식**(Laplace equation)이라 한다.

**원 위의 평균.** $U$가 $\mathbb{R}^2$의 열린집합이고 $u : U \to \mathbb{R}$가 연속이며, $p = (p_1, p_2) \in U$이고 $R$가 $C(p, R) \subseteq U$인 양수라 하자. 아래 (1)의 (i)에 의해 $0 \le r \le R$인 모든 실수 $r$에서 적분
$$
\begin{aligned}
&m_{u,p}(r) \\
&= \frac{1}{2\pi} \int_0^{2\pi} u\bigl(p_1 + r\cos t, \\
&\qquad\quad p_2 + r\sin t\bigr)\,dt
\end{aligned}
$$
가 정해진다. 이렇게 정한 함수 $m_{u,p} : [0, R] \to \mathbb{R}$를 $u$의 $p$를 중심으로 하는 **원 위의 평균**이라 한다. 그 $r$에서의 값은 $r$로 정해지고 $R$에 따르지 않는다. 글자 $m_{u,p}$는 이 항목의 이름이고, 다른 항목은 "[[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 $m_{u,p}$"처럼 가리킨다.

다음이 성립한다. (1)–(3)에서 $U$는 $\mathbb{R}^2$의 열린집합, $u : U \to \mathbb{R}$이고, $p = (p_1, p_2) \in U$이며 $R$는 $C(p, R) \subseteq U$인 양수이다.

1. (원 위의 평균) $u$가 연속이라 하자.
   - (i) $0 \le r \le R$이고 $t$가 실수이면 점 $z = (p_1 + r\cos t,\ p_2 + r\sin t)$는 $\lVert z - p \rVert = r$를 만족하고, 따라서 $z \in C(p, R) \subseteq U$이다. $t \in [0, 2\pi]$에서의 값이 $u(p_1 + r\cos t,\ p_2 + r\sin t)$인 함수 $[0, 2\pi] \to \mathbb{R}$는 연속함수이고 리만 적분가능하다.
   - (ii) $m_{u,p}(0) = u(p)$이다. $0 < r \le R$이면 원 곡선 $c_{p,r}$의 상은 $U$의 부분집합이고, $u$는 그 상 위에서 연속이며
     $$
     m_{u,p}(r) = \frac{1}{2\pi r} \int_{c_{p,r}} u\,ds
     $$
     이다.
2. (원 위의 평균의 도함수) $u$가 $U$ 위에서 두 번 연속미분가능하다고 하자.
   - (i) $m_{u,p}$는 $[0, R]$ 위에서 연속미분가능하고, $[0, R]$의 모든 $r$에서(끝점 $0$, $R$에서도) $m_{u,p}'(r)$은
     $$
     \begin{aligned}
     &\frac{1}{2\pi} \int_0^{2\pi} \Bigl( \partial_1 u(z_{r,t}) \cos t \\
     &\qquad + \partial_2 u(z_{r,t}) \sin t \Bigr)\,dt
     \end{aligned}
     $$
     이다. 여기서 $z_{r,t} = (p_1 + r\cos t,\ p_2 + r\sin t)$이고, 피적분함수는 $t$에 대하여 $[0, 2\pi]$ 위의 연속함수이다.
   - (ii) $m_{u,p}'(0) = 0$이다.
   - (iii) $0 < r \le R$이면, $x$에서의 값이 $\partial_1 \partial_1 u(x) + \partial_2 \partial_2 u(x)$인 함수 $U \to \mathbb{R}$는 $C(p, r)$ 위에서 리만 적분가능하고
     $$
     \begin{aligned}
     &2\pi r\, m_{u,p}'(r) \\
     &= \int_{C(p, r)} (\partial_1 \partial_1 u + \partial_2 \partial_2 u)
     \end{aligned}
     $$
     이다. 오른쪽은 그 함수의 $C(p, r)$ 위의 적분이다.
3. (평균값 성질) $u$가 $U$ 위의 조화함수이면, $0 \le r \le R$인 모든 실수 $r$에서 $m_{u,p}(r) = u(p)$이다. 곧
   $$
   \begin{aligned}
   &u(p) \\
   &= \frac{1}{2\pi} \int_0^{2\pi} u\bigl(p_1 + r\cos t, \\
   &\qquad\quad p_2 + r\sin t\bigr)\,dt
   \end{aligned}
   $$
   이고, $0 < r \le R$이면 $u(p) = (2\pi r)^{-1} \int_{c_{p,r}} u\,ds$이다.
4. (일차결합과 일차함수) $U$가 $\mathbb{R}^2$의 열린집합이라 하자.
   - (i) $u, v : U \to \mathbb{R}$가 $U$ 위의 조화함수이고 $a$, $b$가 실수이면, $x$에서의 값이 $a\,u(x) + b\,v(x)$인 함수 $U \to \mathbb{R}$는 $U$ 위의 조화함수이다. 특히 $x$에서의 값이 $-u(x)$인 함수 $-u$는 $U$ 위의 조화함수이다.
   - (ii) $\alpha$, $\beta$, $\gamma$가 실수이면, $x$에서의 값이 $\alpha + \beta x_1 + \gamma x_2$인 함수 $U \to \mathbb{R}$는 $U$ 위의 조화함수이다. 특히 상수함수 $U \to \mathbb{R}$는 $U$ 위의 조화함수이다.

이 항목의 "평균값 성질"은 원 위의 평균에 관한 것이고, 실함수의 평균값 정리나 적분의 평균값 정리와 다른 진술이다.
:::

:::english
$\mathbb{R}^2$ and its elements $(x_1, x_2)$ are those of the space of real-valued functions; $\mathbb{R}^2$ carries the standard inner product, its norm $\lVert \cdot \rVert$ and the Euclidean metric. Open sets, the open ball $B(p, r)$ and the closed ball $C(p, r)$ are as in their entries. Partial derivatives $\partial_j u$, second-order partial derivatives $\partial_m \partial_\ell u$ and "twice continuously differentiable" are as in the entries on partial derivatives and second-order partial derivatives. The circle, the circle curve $c_{p,r}$ and its extension $\tilde{c}_{p,r}$ are as in the entry on the circle curve; the line integral $\int_\gamma f\,ds$ of a function, and Riemann integrability and the integral $\int_S h$ over a Jordan measurable set, are as in their entries. Cosine and sine, the Riemann integral, differentiability and derivatives of real functions, and continuous differentiability are as in their entries.

**Harmonic functions.** Let $U$ be an open subset of $\mathbb{R}^2$ and $u : U \to \mathbb{R}$. Then $u$ is a **harmonic function** on $U$ precisely when $u$ is twice continuously differentiable on $U$ and at every point $x$ of $U$
$$
\partial_1 \partial_1 u(x) + \partial_2 \partial_2 u(x) = 0.
$$
This equation is called the **Laplace equation**.

**Mean over circles.** Let $U$ be an open subset of $\mathbb{R}^2$, let $u : U \to \mathbb{R}$ be continuous, let $p = (p_1, p_2) \in U$, and let $R > 0$ with $C(p, R) \subseteq U$. By (1)(i) below, for every real $r$ with $0 \le r \le R$ the integral
$$
\begin{aligned}
&m_{u,p}(r) \\
&= \frac{1}{2\pi} \int_0^{2\pi} u\bigl(p_1 + r\cos t, \\
&\qquad\quad p_2 + r\sin t\bigr)\,dt
\end{aligned}
$$
is defined. The resulting function $m_{u,p} : [0, R] \to \mathbb{R}$ is called the **mean of $u$ over circles** centered at $p$. Its value at $r$ is determined by $r$ and does not depend on $R$. The symbol $m_{u,p}$ is a name belonging to this entry.

In (1)–(3) below, $U$ is an open subset of $\mathbb{R}^2$, $u : U \to \mathbb{R}$, $p = (p_1, p_2) \in U$, and $R > 0$ with $C(p, R) \subseteq U$.

1. (Mean over circles) Let $u$ be continuous.
   - (i) If $0 \le r \le R$ and $t$ is real, the point $z = (p_1 + r\cos t,\ p_2 + r\sin t)$ satisfies $\lVert z - p \rVert = r$, hence $z \in C(p, R) \subseteq U$. The function $[0, 2\pi] \to \mathbb{R}$ with value $u(p_1 + r\cos t,\ p_2 + r\sin t)$ at $t$ is continuous and Riemann integrable.
   - (ii) $m_{u,p}(0) = u(p)$. If $0 < r \le R$, the image of the circle curve $c_{p,r}$ is a subset of $U$, $u$ is continuous on that image, and
     $$
     m_{u,p}(r) = \frac{1}{2\pi r} \int_{c_{p,r}} u\,ds.
     $$
2. (Derivative of the mean over circles) Let $u$ be twice continuously differentiable on $U$.
   - (i) $m_{u,p}$ is continuously differentiable on $[0, R]$, and for every $r \in [0, R]$ (including the endpoints $0$ and $R$), $m_{u,p}'(r)$ equals
     $$
     \begin{aligned}
     &\frac{1}{2\pi} \int_0^{2\pi} \Bigl( \partial_1 u(z_{r,t}) \cos t \\
     &\qquad + \partial_2 u(z_{r,t}) \sin t \Bigr)\,dt,
     \end{aligned}
     $$
     where $z_{r,t} = (p_1 + r\cos t,\ p_2 + r\sin t)$; the integrand is a continuous function of $t$ on $[0, 2\pi]$.
   - (ii) $m_{u,p}'(0) = 0$.
   - (iii) If $0 < r \le R$, the function $U \to \mathbb{R}$ with value $\partial_1 \partial_1 u(x) + \partial_2 \partial_2 u(x)$ at $x$ is Riemann integrable on $C(p, r)$, and
     $$
     \begin{aligned}
     &2\pi r\, m_{u,p}'(r) \\
     &= \int_{C(p, r)} (\partial_1 \partial_1 u + \partial_2 \partial_2 u),
     \end{aligned}
     $$
     the right-hand side being the integral of that function over $C(p, r)$.
3. (Mean value property) If $u$ is harmonic on $U$, then $m_{u,p}(r) = u(p)$ for every real $r$ with $0 \le r \le R$; that is,
   $$
   \begin{aligned}
   &u(p) \\
   &= \frac{1}{2\pi} \int_0^{2\pi} u\bigl(p_1 + r\cos t, \\
   &\qquad\quad p_2 + r\sin t\bigr)\,dt,
   \end{aligned}
   $$
   and if $0 < r \le R$, then $u(p) = (2\pi r)^{-1} \int_{c_{p,r}} u\,ds$.
4. (Linear combinations and affine functions) Let $U$ be an open subset of $\mathbb{R}^2$.
   - (i) If $u, v : U \to \mathbb{R}$ are harmonic on $U$ and $a$, $b$ are real, then the function $U \to \mathbb{R}$ with value $a\,u(x) + b\,v(x)$ at $x$ is harmonic on $U$. In particular, the function $-u$ with value $-u(x)$ at $x$ is harmonic on $U$.
   - (ii) If $\alpha$, $\beta$, $\gamma$ are real, the function $U \to \mathbb{R}$ with value $\alpha + \beta x_1 + \gamma x_2$ at $x$ is harmonic on $U$. In particular, every constant function $U \to \mathbb{R}$ is harmonic on $U$.

The "mean value property" of this entry concerns means over circles; it is a different statement from the mean value theorem for real functions and from the mean value theorem for integrals.
:::

## 직관

중심이 $p$이고 반지름이 $r$인 원 위에서 $u$의 값을 고르게 평균하면 $m_{u,p}(r)$입니다. 원을 한 바퀴 도는 시각 $t$를 $[0, 2\pi]$에서 고르게 늘어놓고 평균한 것이고, 원 곡선의 속력이 $r$로 일정하므로 원의 길이 $2\pi r$로 나눈 선적분과 같습니다((1)). 반지름이 $0$이면 원은 중심 한 점이어서 평균은 $u(p)$입니다.

반지름을 조금 키우면 원 위의 점은 바깥쪽, 곧 $(\cos t, \sin t)$ 방향으로 움직이므로, 평균이 변하는 빠르기는 바깥 방향의 미분계수 $\partial_1 u \cos t + \partial_2 u \sin t$의 평균입니다((2)의 (i)). 원 둘레를 따라 바깥으로 흘러 나가는 양을 모두 더한 것은, 그린 정리에 의해 원판 안에서 생기는 양 $\partial_1 \partial_1 u + \partial_2 \partial_2 u$를 모두 더한 것과 같습니다((2)의 (iii)). 조화함수는 이 양이 어디서나 $0$이므로 평균이 반지름에 따라 변하지 않고, 반지름 $0$에서의 값 $u(p)$에 머뭅니다((3)).

열이 고르게 퍼져 더 변하지 않는 판의 온도가 조화함수의 예입니다. 그런 판에서 한 점의 온도는 그 점을 둘러싼 어느 원 위의 평균 온도와 같습니다. 다만 그 원과 안쪽 원판이 모두 판 안에 있어야 합니다. 원판 안에 정의되지 않은 점이 있으면 (3)을 쓸 수 없습니다.

## 증명

:::idea
원 위의 평균을 반지름 $r$의 함수로 보고 [[leibniz-integral-rule|적분 기호 아래의 미분]]으로 미분합니다. 그 도함수의 $2\pi r$배는 원 곡선을 따른 $-\partial_2 u\,dx + \partial_1 u\,dy$의 적분이므로, [[green-theorem-on-a-disc|원판의 그린 정리]]에 의해 원판 위의 $\partial_1 \partial_1 u + \partial_2 \partial_2 u$의 적분입니다. 조화함수이면 이것이 $0$이어서 평균이 반지름에 따르지 않습니다.
:::

:::hint
$r$를 고정하지 말고 $(t, r)$의 함수 $u(p_1 + r\cos t,\ p_2 + r\sin t)$를 닫힌 직사각형 $[0, 2\pi] \times [0, R]$ 위에서 보세요. $t$를 고정하면 $r$에 대해 직선을 따라가는 함수이므로 곡선을 따른 연쇄법칙으로 미분할 수 있습니다.
:::

:::hint
[[circle-curve|원 곡선]]의 (2)의 (iii)에 $P = -\partial_2 u$, $Q = \partial_1 u$를 넣으면 피적분함수가 $r(\partial_1 u \cos t + \partial_2 u \sin t)$가 됩니다.
:::

:::proof
증명에서 "원 곡선 (n)"은 [[circle-curve|원 곡선]]의 번호이고, $z_{r,t} = (p_1 + r\cos t,\ p_2 + r\sin t)$로 쓴다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $3 < \pi$이므로 $2\pi$는 양수이고, $0 < r$이면 $2\pi r$도 양수이다([[order-properties-of-reals|실수의 순서]]).

**1의 증명.** (i) $r = 0$이면 $z = p$이고 $\lVert z - p \rVert = 0$이다. $0 < r$이면 $z = \tilde{c}_{p,r}(t)$이므로 원 곡선 (1)의 (i)에 의해 $\lVert z - p \rVert = r$이다. 어느 경우든 $\lVert z - p \rVert = r \le R$이므로 [[open-ball|열린 공과 닫힌 공]]의 정의(유클리드 거리는 $\lVert z - p \rVert$)에 의해 $z \in C(p, R) \subseteq U$이다.

연속을 보이려고 닫힌 직사각형 $[0, 2\pi] \times [0, R]$에 [[continuous-function-on-a-rectangle|직사각형 위의 연속함수]]의 곱위상을 준다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\cos$와 $\sin$은 연속함수이므로, 직사각형 위의 연속함수의 (2)의 (i), (ii)에 의해 $(t, r)$에서의 값이 $p_1 + r\cos t$, $p_2 + r\sin t$인 두 함수는 연속이다. [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (2)에 의해 $(t, r)$를 순서쌍 $(p_1 + r\cos t,\ p_2 + r\sin t)$로 보내는 함수 $[0, 2\pi] \times [0, R] \to \mathbb{R} \times \mathbb{R}$는 연속이다($\mathbb{R} \times \mathbb{R}$의 보통 위상은 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (2)에 의해 곱위상이다). [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (3)의 $\varphi$는 위상동형사상이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $(t, r)$를 $z_{r,t}$로 보내는 함수 $Z : [0, 2\pi] \times [0, R] \to \mathbb{R}^2$는 연속이다. 위에서 본 대로 그 값은 $U$에 있으므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)에 의해 $Z$는 $U$로 가는 함수로도 연속이고, 연속함수의 합성의 (1)에 의해 $(t, r)$에서의 값이 $u(z_{r,t})$인 함수 $\Psi$는 직사각형 위의 연속함수이다. $r$를 고정하면 [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (4)의 (iv)와 [[continuity-agrees-with-analysis|두 연속의 일치]]의 (3)에 의해 $t$에서의 값이 $\Psi(t, r)$인 함수 $[0, 2\pi] \to \mathbb{R}$는 연속함수이고, [[continuous-implies-integrable|연속함수는 적분가능하다]]의 (1)에 의해 리만 적분가능하다.

(ii) $r = 0$이면 피적분함수는 값이 $u(p)$인 상수함수이므로 [[riemann-integral|리만 적분]]의 (5)에 의해
$$
m_{u,p}(0) = \frac{1}{2\pi} \cdot u(p)\,(2\pi - 0) = u(p)
$$
이다. $0 < r \le R$이라 하자. 원 위의 점 $x$는 $\lVert x - p \rVert = r \le R$이므로 원은 $C(p, R)$의 부분집합이고 $U$의 부분집합이다. 원 곡선 (1)의 (iii)에 의해 $c_{p,r}$의 상은 원이므로 $U$의 부분집합이다. $u$는 연속이므로 부분공간 위상과 연속의 (2)에 의해 원으로 제한한 함수도 연속이고, 곧 $u$는 원 위에서(따라서 $c_{p,r}$의 상 위에서) 연속이다. 원 곡선 (3)의 (ii)를 $S = U$, $f = u$에 쓰면
$$
\int_{c_{p,r}} u\,ds = \int_0^{2\pi} r\,u(\tilde{c}_{p,r}(t))\,dt
$$
이다. $t \in [0, 2\pi]$이면 $\tilde{c}_{p,r}(t) = z_{r,t}$이므로 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 오른쪽은 $r \cdot 2\pi\,m_{u,p}(r)$이다. 양변에 $(2\pi r)^{-1}$을 곱하면 (ii)의 식이다.

**2의 증명.** [[second-partial-derivatives|이계 편도함수]]의 두 번 연속미분가능의 정의에 의해 $\partial_1 u$, $\partial_2 u$와 네 이계 편도함수 $\partial_m \partial_\ell u$는 $U$의 모든 점에서 있고, $u$와 이 여섯 함수 $U \to \mathbb{R}$는 연속이다. [[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능하다]]의 (1)을 $V = U$에 쓰면, $u$는 $U$의 모든 점 $x$에서 미분가능하고 그 벡터는 $(\partial_1 u(x), \partial_2 u(x))$이다.

(가) 연속. 1의 증명의 $Z$와 $\Psi$를 쓴다. 연속함수의 합성의 (1)에 의해 $(t, r)$에서의 값이 $\partial_1 u(z_{r,t})$, $\partial_2 u(z_{r,t})$인 두 함수는 직사각형 위의 연속함수이고, 직사각형 위의 연속함수의 (2)의 (i), (ii)에 의해
$$
\begin{aligned}
E(t, r) &= \partial_1 u(z_{r,t}) \cos t \\
&\quad + \partial_2 u(z_{r,t}) \sin t
\end{aligned}
$$
로 정한 $E : [0, 2\pi] \times [0, R] \to \mathbb{R}$는 연속이다.

(나) $r$에 대한 미분. $t \in [0, 2\pi]$를 고정하고 $v = (\cos t, \sin t) \in \mathbb{R}^2$라 하자. $r \in [0, R]$에서의 값이 $p + rv = z_{r,t}$인 곡선 $\gamma : [0, R] \to \mathbb{R}^2$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)에 의해 연속미분가능하고 모든 $r$에서 $\gamma'(r) = v$이며, 1의 (i)에 의해 그 값은 모두 $U$에 있다. [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해(끝점 $0$, $R$에서도) $r$에서의 값이 $\Psi(t, r) = u(\gamma(r))$인 함수 $[0, R] \to \mathbb{R}$는 $[0, R]$의 모든 점에서 미분가능하고 그 미분계수는
$$
\begin{aligned}
&\langle (\partial_1 u(z_{r,t}), \partial_2 u(z_{r,t})), v \rangle \\
&\quad = E(t, r)
\end{aligned}
$$
이다([[standard-inner-product|표준내적]]의 정의).

(다) 적분 기호 아래의 미분. (가), (나)에 의해 [[leibniz-integral-rule|적분 기호 아래의 미분]]의 가정이 $a = 0$, $b = 2\pi$, $c = 0$, $d = R$와 $F = \Psi$, $E$에 대하여 성립한다(적분 변수 $t$가 첫째 자리, 미분하는 변수 $r$가 둘째 자리이다). 그 (1), (2)에 의해 $G(r) = \int_0^{2\pi} \Psi(t, r)\,dt$로 정한 $G : [0, R] \to \mathbb{R}$는 연속미분가능하고, $[0, R]$의 모든 $r$에서 $G'(r) = \int_0^{2\pi} E(t, r)\,dt$이다. $m_{u,p} = (2\pi)^{-1} G$이므로 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (1)과 [[continuously-differentiable|연속미분가능한 함수]]의 (3)에 의해 $m_{u,p}$는 연속미분가능하고 $m_{u,p}'(r) = (2\pi)^{-1} G'(r)$이다. 이것이 (i)의 식이다. 피적분함수가 $t$에 대하여 연속이라는 것은 (가)와 1의 증명의 끝과 같은 까닭이다.

(라) $r = 0$. $z_{0,t} = p$이므로 $E(t, 0) = \partial_1 u(p) \cos t + \partial_2 u(p) \sin t$이다. [[cosine-and-sine|코사인과 사인]]의 (2)에 의해 $\cos 0 = 1$, $\sin 0 = 0$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $\cos 2\pi = 1$이며, 코사인과 사인의 (6)에 의해 $\sin 2\pi = 0$이다. 코사인과 사인의 도함수의 (1)에 의해 $\sin' = \cos$이고 $(-\cos)' = \sin$이며(미분의 선형성과 곱·몫의 법칙의 (1)), $\cos$와 $\sin$은 연속이어서 $[0, 2\pi]$에서 적분가능하므로, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (1)에 의해
$$
\begin{gathered}
\int_0^{2\pi} \cos = \sin 2\pi - \sin 0 = 0, \\
\int_0^{2\pi} \sin = -\cos 2\pi + \cos 0 = 0
\end{gathered}
$$
이다. 적분의 선형성의 (4)에 의해 $\int_0^{2\pi} E(t, 0)\,dt = \partial_1 u(p) \cdot 0 + \partial_2 u(p) \cdot 0 = 0$이고, (i)에 의해 $m_{u,p}'(0) = 0$이다.

(마) $0 < r \le R$. $x \in U$에서의 값이 $-\partial_2 u(x)$, $\partial_1 u(x)$인 함수를 $P, Q : U \to \mathbb{R}$라 하자. $\partial_1 u : U \to \mathbb{R}$의 편도함수는 $U$의 모든 점에서 있고 $\partial_j Q(x) = \partial_j \partial_1 u(x)$이다(이계 편도함수의 정의에서 $V = U$). [[partial-derivative|편도함수와 방향 미분계수]]의 (5)에 의해 $\partial_j P(x) = -\partial_j \partial_2 u(x)$이다. 이 네 함수는 연속이다(이계 편도함수의 연속과 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)). [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $P$와 $Q$는 연속미분가능하고, 모든 $x \in U$에서
$$
\begin{aligned}
&\partial_1 Q(x) - \partial_2 P(x) \\
&\quad = \partial_1 \partial_1 u(x) + \partial_2 \partial_2 u(x)
\end{aligned}
$$
이다. $C(p, r)$의 점 $x$는 $\lVert x - p \rVert \le r \le R$이므로 $C(p, r) \subseteq C(p, R) \subseteq U$이다. [[green-theorem-on-a-disc|원판의 그린 정리]]의 (2)에 의해 $\partial_1 \partial_1 u + \partial_2 \partial_2 u$를 $C(p, r)$로 제한한 함수는 $C(p, r)$ 위에서 리만 적분가능하고
$$
\begin{aligned}
&\int_{c_{p,r}} P\,dx + Q\,dy \\
&= \int_{C(p, r)} (\partial_1 \partial_1 u + \partial_2 \partial_2 u)
\end{aligned}
$$
이다. 1의 (ii)의 증명에서 본 대로 원은 $U$의 부분집합이므로, 원 곡선 (2)의 (iii)을 $a = 0$, $b = 2\pi$에 쓰면 왼쪽은 $t$에서의 값이
$$
\begin{aligned}
&-r\,P(\tilde{c}_{p,r}(t)) \sin t \\
&\quad + r\,Q(\tilde{c}_{p,r}(t)) \cos t \\
&= r\,\partial_2 u(z_{r,t}) \sin t + r\,\partial_1 u(z_{r,t}) \cos t
\end{aligned}
$$
인 함수의 $0$에서 $2\pi$까지의 적분이고, $t \in [0, 2\pi]$에서 이 값은 $r\,E(t, r)$이다. 적분의 선형성의 (4)와 (다)에 의해 그 적분은 $r\,G'(r) = 2\pi r\, m_{u,p}'(r)$이다.

**3의 증명.** $u$는 조화함수이므로 두 번 연속미분가능하고, (2)를 쓸 수 있다. $0 < r \le R$이라 하자. $U$의 모든 점에서 $\partial_1 \partial_1 u + \partial_2 \partial_2 u$의 값은 $0$이므로 그것을 $C(p, r)$로 제한한 함수는 값이 $0$인 상수함수이다. 원판의 그린 정리의 (1)의 (iii)에 의해 $C(p, r)$는 조르당 가측이므로 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해 그 적분은 $0 \cdot \operatorname{vol}(C(p, r)) = 0$이다. (2)의 (iii)에 의해 $2\pi r\, m_{u,p}'(r) = 0$이고 $2\pi r \ne 0$이므로 $m_{u,p}'(r) = 0$이다. (2)의 (ii)에 의해 $m_{u,p}'(0) = 0$이다. 곧 구간 $[0, R]$의 모든 점에서 $m_{u,p}'$의 값이 $0$이므로, [[derivative-and-monotonicity|도함수와 단조성]]의 (1)에 의해 $m_{u,p}$는 상수함수이고, (1)의 (ii)에 의해 모든 $r \in [0, R]$에서 $m_{u,p}(r) = m_{u,p}(0) = u(p)$이다. $0 < r \le R$이면 (1)의 (ii)에 의해 $u(p) = m_{u,p}(r) = (2\pi r)^{-1} \int_{c_{p,r}} u\,ds$이다.

**4의 증명.** (i) $w(x) = a\,u(x) + b\,v(x)$라 하자. [[partial-derivative|편도함수와 방향 미분계수]]의 (5)에 의해 $U$의 모든 점에서 $\partial_\ell w$가 있고 $\partial_\ell w = a\,\partial_\ell u + b\,\partial_\ell v$이다. 이계 편도함수의 (3)을 $V = U$에 두 번 쓰면 $U$의 모든 점에서 $\partial_m \partial_\ell w$가 있고 $\partial_m \partial_\ell w = a\,\partial_m \partial_\ell u + b\,\partial_m \partial_\ell v$이다. ℝᵐ 값 함수의 연속의 (2)에 의해 $w$, $\partial_\ell w$, $\partial_m \partial_\ell w$는 모두 연속이다(상수함수는 연속이고, 연속인 함수의 합과 곱은 연속이다). 따라서 $w$는 두 번 연속미분가능하고, $U$의 모든 점 $x$에서
$$
\begin{aligned}
&\partial_1 \partial_1 w(x) + \partial_2 \partial_2 w(x) \\
&= a \cdot 0 + b \cdot 0 = 0
\end{aligned}
$$
이다. $a = -1$, $b = 0$으로 두면 $-u$에 대한 문장이다($v = u$로 두면 된다).

(ii) $w(x) = \alpha + \beta x_1 + \gamma x_2$라 하자. 편도함수와 방향 미분계수의 (6)의 (i), (ii)와 (5)에 의해 $U$의 모든 점에서 $\partial_1 w = \beta$, $\partial_2 w = \gamma$이다. 곧 $\partial_1 w$와 $\partial_2 w$는 $U$ 위의 상수함수이므로, 이계 편도함수의 (4)에 의해 네 이계 편도함수는 $U$의 모든 점에서 있고 값이 $0$이다. 상수함수는 연속이고, 연속미분가능한 사상의 (1)에 의해 $w$는 연속미분가능하므로 같은 항목의 (3)에 의해 $w$는 연속이다. 따라서 $w$는 두 번 연속미분가능하고 $\partial_1 \partial_1 w + \partial_2 \partial_2 w = 0 + 0 = 0$이다. $\beta = \gamma = 0$이면 $w$는 값이 $\alpha$인 상수함수이다.
:::

## 예시와 반례

:::example[x₁x₂ 의 원 위의 평균]
$U = \mathbb{R}^2$와 $u(x) = x_1 x_2$를 봅니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5)의 곱의 법칙과 (6)의 (ii)에 의해 모든 점에서 $\partial_1 u(x) = 1 \cdot x_2 + x_1 \cdot 0 = x_2$, $\partial_2 u(x) = 0 \cdot x_2 + x_1 \cdot 1 = x_1$입니다. $\partial_1 u$는 둘째 좌표 함수, $\partial_2 u$는 첫째 좌표 함수이므로 같은 (6)의 (ii)에 의해 $\partial_1 \partial_1 u = 0$, $\partial_2 \partial_1 u = 1$, $\partial_1 \partial_2 u = 1$, $\partial_2 \partial_2 u = 0$입니다. 좌표 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 연속이고 상수함수와 곱도 같은 항목의 (2)에 의해 연속이므로, $u$는 두 번 연속미분가능하고 $\partial_1 \partial_1 u + \partial_2 \partial_2 u = 0$입니다. 곧 $u$는 $\mathbb{R}^2$ 위의 조화함수입니다.

중심 $p = (a, b)$에서 (3)을 직접 확인해 봅시다. $u(z_{r,t}) = (a + r\cos t)(b + r\sin t)$를 풀면
$$
\begin{aligned}
&ab + ar\sin t + br\cos t \\
&\quad + r^2 \cos t \sin t
\end{aligned}
$$
입니다. $\int_0^{2\pi} \sin = \int_0^{2\pi} \cos = 0$은 (2)의 (ii)의 증명에서 보았습니다. $t$에서의 값이 $(\sin t)^2 / 2$인 함수의 도함수는 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (1), (4)와 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\sin t \cos t$이므로, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (1)에 의해 $\int_0^{2\pi} \cos t \sin t\,dt = ((\sin 2\pi)^2 - (\sin 0)^2)/2 = 0$입니다. 따라서 $m_{u,p}(r) = (2\pi)^{-1} \cdot ab \cdot 2\pi = ab = u(p)$이고, 반지름 $r$가 얼마이든 평균은 중심의 값입니다.
:::

:::counterexample[x₁² + x₂² 의 원 위의 평균]
$U = \mathbb{R}^2$와 $u(x) = x_1 x_1 + x_2 x_2 = \lVert x \rVert^2$을 봅니다. 앞 예시와 같은 계산으로 $\partial_1 u(x) = 2x_1$, $\partial_2 u(x) = 2x_2$이고 $\partial_1 \partial_1 u = \partial_2 \partial_2 u = 2$이므로 $u$는 두 번 연속미분가능하지만, 라플라스 방정식의 왼쪽이 어디서나 $4$여서 조화함수가 아닙니다.

중심 $p$에서 $z_{r,t} - p = r(\cos t, \sin t)$이므로 [[standard-inner-product|표준내적]]으로 전개하면
$$
\begin{aligned}
u(z_{r,t}) &= \lVert p \rVert^2 \\
&\quad + 2r(p_1 \cos t + p_2 \sin t) \\
&\quad + r^2
\end{aligned}
$$
입니다([[cosine-and-sine|코사인과 사인]]의 (4)). 가운데 항의 적분은 $0$이므로 $m_{u,p}(r) = \lVert p \rVert^2 + r^2$입니다. $0 < r$이면 이것은 $u(p) = \lVert p \rVert^2$보다 커서, (3)의 결론이 성립하지 않습니다. 또 $m_{u,p}'(r) = 2r$이므로 $2\pi r\, m_{u,p}'(r) = 4\pi r^2$이고, [[area-of-a-disc|원판의 넓이]]의 (1)에 의해 오른쪽 $\int_{C(p, r)} 4 = 4 \operatorname{vol}(C(p, r)) = 4\pi r^2$과 같아서 (2)의 (iii)과 맞습니다.
:::

## 역사와 맥락

출처(Lebl, Basic Analysis II, Example 10.6.6)는 이 성질을 그린 정리의 응용으로 보이며, 조화함수의 예로 정상 상태의 열 분포와 전하 사이의 전기 퍼텐셜을 듭니다. Beck 외의 *A First Course in Complex Analysis*는 같은 성질을 조화함수가 원판 위에서 정칙함수의 실수부라는 것과 정칙함수의 평균값 성질에서 얻습니다. 복소해석 강의의 [[cauchy-integral-formula|코시 적분 공식]]에도 정칙함수의 원 위의 평균에 관한 같은 꼴의 식이 있습니다.

## 확인 질문

:::check[(3)에서 C(p, R) ⊆ U 대신 B(p, R) ⊆ U 만 알면 어떤 반지름에서 평균값 성질을 쓸 수 있는가?]
$0 \le r < R$인 모든 $r$에서 쓸 수 있습니다. $0 < r < R$이면 $C(p, r)$의 점 $x$는 $\lVert x - p \rVert \le r < R$이므로 $C(p, r) \subseteq B(p, R) \subseteq U$이고, (3)을 $R$ 자리에 $r$를 넣어 쓰면 $u(p) = m_{u,p}(r)$입니다. $r = 0$이면 $R$ 자리에 $R/2$를 넣어 $m_{u,p}$를 정하면 되고, $m_{u,p}(0) = u(p)$는 (1)의 (ii)입니다. $r = R$에서는 가정만으로 원 위의 점이 $U$에 드는지 알 수 없어서 (3)을 쓸 수 없습니다.
:::

:::check[u(x) = 3 + 2x₁ − x₂ 의 점 (1, 1) 을 중심으로 하는 반지름 5 인 원 위의 평균은 무엇인가?]
(4)의 (ii)에 의해 $u$는 $\mathbb{R}^2$ 위의 조화함수이고 $C((1, 1), 5) \subseteq \mathbb{R}^2$이므로, (3)에 의해 평균은 $u(1, 1) = 3 + 2 - 1 = 4$입니다. 직접 계산해도 $3 + 2(1 + 5\cos t) - (1 + 5\sin t) = 4 + 10\cos t - 5\sin t$의 평균은 $4$입니다.
:::
