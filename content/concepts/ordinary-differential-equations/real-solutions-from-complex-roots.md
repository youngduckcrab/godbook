---
title: 복소수 근에서 얻는 실수 해
title_en: Real Solutions from Complex Roots
aliases: [복소수 근의 실수 해, 켤레 복소수 근의 해, 지수함수와 코사인·사인의 곱인 해, real solutions for complex roots, complex roots of the characteristic equation]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30"]
level: undergrad
summary: "실수 a, b (b ≠ 0)와 자연수 k 에 대하여, t 에서의 값이 t^j exp(at)cos(bt), t^j exp(at)sin(bt) 인 2k 개의 함수(0 ≤ j < k)가 특성다항식이 ((X − a)² + b²)^k 인 동차 상수계수 방정식의 해 공간의 기저임을 실수만으로 보인다. (X − a)² + b² 이 특성다항식을 나누는 것은 a + bi 가 그 복소수 근일 때이고, 이 함수들의 값은 t^j 와 exp((a + bi)t) 의 실수부·허수부의 곱이다. 2계에서는 해가 exp(at)(c₁cos(bt) + c₂sin(bt)) 이다."
requires: [mathematical-induction, real-number-arithmetic, interval, real-valued-function, real-function-space, subspace, linear-map, linear-combination-and-span, linear-independence, basis, dimension, independent-and-spanning-bounds, kernel-and-range, power-of-linear-map, polynomial-ring, degree-of-a-polynomial, polynomial-of-linear-map, complex-number, complex-field, cosine-and-sine, factorization-of-real-polynomials, linear-equation-of-order-n, solution-space-of-order-n-equation, constant-coefficient-linear-equation, exponential-solutions-and-repeated-roots]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "2.2절 Constant-coefficient second-order linear ODEs, 2.2.2소절 Complex numbers and Euler's formula, Theorem 2.2.2와 그 앞 문단 (p.87); 2.2.3소절 Complex roots, Theorem 2.2.3, Example 2.2.3, Example 2.2.4 (pp.87–88); 2.3절 Higher-order linear ODEs, 2.3.2소절 Constant-coefficient higher-order ODEs, 'Complex roots always come in pairs' 문단 (p.93)과 Example 2.3.5 (p.94); 연습문제 2.2.11, 2.2.16, 2.2.105 (p.89), 2.3.5, 2.3.11 (p.94)"
    checked: original
    note: "출처 2.2.2소절(p.87)은 복소수의 지수 e^{a+ib} 를 'writing down the Taylor series and plugging in the complex number' 로 정하고 'Most properties of the exponential follow from its Taylor series' 라 한 뒤 Euler's formula(Theorem 2.2.2)를 적는다. 2.2.3소절(pp.87–88)은 근 α ± iβ 에서 복소수값 해 y₁ = e^{(α+iβ)x}, y₂ = e^{(α−iβ)x} 의 일차결합으로 y₃ = e^{αx}cos(βx), y₄ = e^{αx}sin(βx) 를 얻고 'It is not hard to see that y₃ and y₄ are linearly independent (not multiples of each other)' 라고만 한 뒤 Theorem 2.2.3 으로 일반해 C₁e^{αx}cos(βx) + C₂e^{αx}sin(βx) 를 적는다. 2.2.2–2.2.3소절은 복소수값 함수의 미분을 정의하지 않고, 2.2.3소절은 복소수값 함수 y₁, y₂ 가 해라는 것의 근거를 따로 적지 않는다(2.2.2소절의 근거 문장은 위의 'Most properties of the exponential follow from its Taylor series' 이다). 2.3.2소절(p.93)은 k 번 겹친 복소수 근의 쌍에서 해 (C₀ + C₁x + ⋯ + C_{k−1}x^{k−1})e^{αx}cos(βx) + (D₀ + ⋯ + D_{k−1}x^{k−1})e^{αx}sin(βx) 를 증명 없이 적는다. 이 항목은 복소수값 함수를 쓰지 않고, constant-coefficient-linear-equation 의 (3)의 (ii)로 exp(at) 를 떼어 낸 뒤 𝖣² + b² 의 차수를 내리는 식 (1)로 해임을 보이고, 일차독립을 (2)에서 직접 증명한다. 복소수는 (4)에서 이름을 잇는 데만 쓴다. (5)는 Theorem 2.2.3 을 맨 앞 계수가 1 인 방정식으로 진술한 것이다. 예시 '$y^{(4)} + 2y'' + y = 0$의 해 공간'은 출처 Example 2.3.5(p.94)와 같은 발상(두 번 겹친 복소수 근의 쌍에서 해 넷을 얻는다)이다. 확인 질문 '$y'' + 2y' + 5y = 0$의 해 공간의 기저는 무엇인가?' 는 출처 Example 2.2.4(p.88)와 Exercise 2.2.11, 2.2.105(p.89)와 같은 발상(완전제곱으로 근 α ± iβ 를 읽는다)이다. 반례 '$t\\cos t$는 $y'' + y = 0$의 해가 아니다'의 방정식은 출처 Example 2.2.3(p.88)의 y″ + k²y = 0 에서 k = 1 인 것이다. 출처 Exercise 2.3.5, 2.3.11(p.94)과 2.2.16(p.89)은 (3)의 k = 2 인 경우의 해(2e^{4x}x cos x, xe^{−2x}sin(3x))와 k = 1 인 경우의 해(e^{−2x}cos(3x), e^{−2x}sin(3x))를 주고 그것이 해인 방정식을 만들라고 묻는다."
  - ref: teschl-ode-dynamical-systems
    loc: "3.3절 Linear autonomous equations of order n, 식 (3.55)와 그 앞 문단, 그 뒤의 Example (p.75)"
    checked: original
    note: "출처는 Theorem 3.7 의 복소수값 해 t^k exp(α_j t) 에서 'if the coefficients c_j are real, and if we are interested in real solutions, all we have to do is to take real and imaginary part' 라 하고 (3.55) t^k e^{λ_j t}cos(ω_j t), t^k e^{λ_j t}sin(ω_j t) 를 적는다(p.75). 그 뒤의 Example(p.75)은 ẍ + ω₀²x = 0 에서 ω₀ > 0 이면 cos(ω₀t), sin(ω₀t) 가 실수 해의 기저라 한다. 출처는 (3.55)를 적은 문단에서 이 함수들의 일차독립을 따로 말하지 않는다. 이 항목의 (2)가 그것을 실수만으로 보인다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(diffyqs p.80 연산자 L 원문 대조, det(C_f − xI) = (−1)ⁿf(x) 를 n ≤ 4 에서 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$I$는 [[interval|구간]]이다. $\mathcal{Y}_I$, 미분 사상 $\mathsf{D}$, $i_{\mathcal{Y}_I}$, $E_c$, $\cos_b$, $\sin_b$, $p_j|_I$, "$I$ 위의 $f$의 방정식", 방정식의 특성다항식은 [[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 것이고, 해 공간은 [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 것이다. 실함수의 곱은 [[real-valued-function]]의 것이고, 일차독립, 기저, 차원은 [[linear-independence]], [[basis]], [[dimension]]의 것이며, 다항식에 선형사상을 대입한 것과 선형사상의 거듭제곱은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]와 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이다. 복소수, $i$, $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-number]]와 [[complex-field]]의 것이고, 복소 지수함수의 값 $\exp(x + iy)$는 [[cosine-and-sine|코사인과 사인]]의 (5)의 것이며, 다항식의 복소수 근은 [[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 것이다.

$a$, $b$를 실수라 하고 $b \ne 0$이라 하자. $h = (X - a)^2 + b^2$이고 $S = \mathsf{D}^2 + b^2 i_{\mathcal{Y}_I}$라 하자. $0$ 이상인 정수 $j$에 대하여
$$
\begin{aligned}
u_j &= (p_j|_I)E_a\cos_b, \\
v_j &= (p_j|_I)E_a\sin_b
\end{aligned}
$$
로 정한다. 곧 $t \in I$에서 $u_j$의 값은 $t^j\exp(at)\cos(bt)$이고 $v_j$의 값은 $t^j\exp(at)\sin(bt)$이다.

1. (차수를 내리는 식) $h(\mathsf{D})u_0 = h(\mathsf{D})v_0 = o$이고, $h(\mathsf{D})u_1 = -2b\,v_0$, $h(\mathsf{D})v_1 = 2b\,u_0$이며, $j \ge 2$이면
   $$
   \begin{aligned}
   h(\mathsf{D})u_j &= j(j - 1)u_{j-2} \\
   &\quad - 2jb\,v_{j-1}, \\
   h(\mathsf{D})v_j &= j(j - 1)v_{j-2} \\
   &\quad + 2jb\,u_{j-1}
   \end{aligned}
   $$
   이다. 여기서 $o$는 값이 $0$인 상수함수이다. 따라서 $k$가 자연수이고 $0 \le j < k$이면 $(h^k)(\mathsf{D})u_j = (h^k)(\mathsf{D})v_j = o$이다.
2. (기저) $k$가 자연수이면 $h^k$는 차수가 $2k$인 모닉 다항식이고, $I$ 위의 $h^k$의 방정식의 해 공간은 $\operatorname{Ker}(h^k)(\mathsf{D})$이다. 길이 $2k$인 열 $u_0, \dots, u_{k-1}, v_0, \dots, v_{k-1}$은 이 해 공간의 기저이다.
3. (나누어떨어질 때) $f$가 차수가 $1$ 이상인 모닉 다항식이고 $k$가 자연수이며 $h^k \mid f$이면, $j < k$인 $u_j$, $v_j$는 모두 $I$ 위의 $f$의 방정식의 해이다.
4. (복소수 근) $h \mid f$인 것은 정확히 $a + bi$가 $f$의 복소수 근일 때이다. 또 $t \in I$에서
   $$
   \begin{aligned}
   u_j(t) &= t^j\operatorname{Re}\exp(at + i\,bt), \\
   v_j(t) &= t^j\operatorname{Im}\exp(at + i\,bt)
   \end{aligned}
   $$
   이다. $b$를 $-b$로 바꾸어도 $h$는 같고, $u_j$는 그대로이며 $v_j$는 $-v_j$로 바뀐다.
5. (2계) $I$ 위의 동차 방정식 $y'' - 2ay' + (a^2 + b^2)y = 0$의 특성다항식은 $h$이고, 그 해는 정확히 실수 $c_1$, $c_2$에 대하여 $t \in I$에서의 값이 $\exp(at)\bigl(c_1\cos(bt) + c_2\sin(bt)\bigr)$인 함수이다. 그 계수 $c_1$, $c_2$는 해로 하나씩 정해진다.
:::

:::english
$I$ is an interval. $\mathcal{Y}_I$, the differentiation map $\mathsf{D}$, $i_{\mathcal{Y}_I}$, $E_c$, $\cos_b$, $\sin_b$, $p_j|_I$, "the equation of $f$ on $I$" and the characteristic polynomial of an equation are those of the entry on linear equations with constant coefficients, and solution spaces are those of the entry on solution spaces of linear equations of order $n$. Complex numbers, $i$, $\operatorname{Re}$, $\operatorname{Im}$ and the complex exponential $\exp(x + iy)$ are the usual ones, and complex roots of a polynomial are those of the entry on factorization of real polynomials.

Let $a$, $b$ be real numbers with $b \ne 0$, let $h = (X - a)^2 + b^2$ and $S = \mathsf{D}^2 + b^2 i_{\mathcal{Y}_I}$. For an integer $j \ge 0$ put
$$
\begin{aligned}
u_j &= (p_j|_I)E_a\cos_b, \\
v_j &= (p_j|_I)E_a\sin_b,
\end{aligned}
$$
so that $u_j$ and $v_j$ have values $t^j\exp(at)\cos(bt)$ and $t^j\exp(at)\sin(bt)$ at $t \in I$.

1. (Lowering the degree) $h(\mathsf{D})u_0 = h(\mathsf{D})v_0 = o$, $h(\mathsf{D})u_1 = -2b\,v_0$, $h(\mathsf{D})v_1 = 2b\,u_0$, and for $j \ge 2$
   $$
   \begin{aligned}
   h(\mathsf{D})u_j &= j(j - 1)u_{j-2} \\
   &\quad - 2jb\,v_{j-1}, \\
   h(\mathsf{D})v_j &= j(j - 1)v_{j-2} \\
   &\quad + 2jb\,u_{j-1},
   \end{aligned}
   $$
   where $o$ is the constant function with value $0$. Hence, if $k$ is a natural number and $0 \le j < k$, then $(h^k)(\mathsf{D})u_j = (h^k)(\mathsf{D})v_j = o$.
2. (Basis) If $k$ is a natural number, then $h^k$ is a monic polynomial of degree $2k$, and the solution space of the equation of $h^k$ on $I$ is $\operatorname{Ker}(h^k)(\mathsf{D})$. The sequence $u_0, \dots, u_{k-1}, v_0, \dots, v_{k-1}$ of length $2k$ is a basis of this solution space.
3. (When divisible) If $f$ is a monic polynomial of degree $\ge 1$, $k$ is a natural number and $h^k \mid f$, then $u_j$ and $v_j$ with $j < k$ are all solutions of the equation of $f$ on $I$.
4. (Complex roots) $h \mid f$ exactly when $a + bi$ is a complex root of $f$. Moreover, for $t \in I$,
   $$
   \begin{aligned}
   u_j(t) &= t^j\operatorname{Re}\exp(at + i\,bt), \\
   v_j(t) &= t^j\operatorname{Im}\exp(at + i\,bt).
   \end{aligned}
   $$
   Replacing $b$ by $-b$ leaves $h$ and $u_j$ unchanged and turns $v_j$ into $-v_j$.
5. (Order two) The characteristic polynomial of the homogeneous equation $y'' - 2ay' + (a^2 + b^2)y = 0$ on $I$ is $h$, and its solutions are exactly the functions with value $\exp(at)\bigl(c_1\cos(bt) + c_2\sin(bt)\bigr)$ at $t \in I$ for real numbers $c_1$, $c_2$. The coefficients $c_1$, $c_2$ are determined by the solution.
:::

## 직관

$h = (X - a)^2 + b^2$은 실근이 없으므로 $\exp(rt)$ 꼴의 해를 주지 않습니다. 복소수를 쓰면 $h$의 근은 $a \pm bi$이고 출처들은 복소수값 함수 $\exp((a + bi)t)$의 실수부와 허수부를 해로 읽습니다. 이 항목은 같은 결과를 실수만으로 얻습니다.

먼저 $E_a$를 떼어 냅니다. $E_a$를 곱해 두면 $h(\mathsf{D})$는 $S = \mathsf{D}^2 + b^2 i_{\mathcal{Y}_I}$로 바뀝니다([[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 (3)의 (ii)). $\cos(bt)$와 $\sin(bt)$는 두 번 미분하면 $-b^2$배가 되므로 $S$를 걸면 $0$이 됩니다. $t^j$를 곱한 것에 $S$를 걸면 곱의 미분에서 $t$의 차수가 하나나 둘 낮은 항만 남습니다((1)). 그래서 $S$를 $k$번 걸면 $t$의 차수가 $k$보다 낮은 것은 모두 사라집니다. 이것은 [[exponential-solutions-and-repeated-roots|지수함수 해와 중근]]에서 $\mathsf{D} - r\,i_{\mathcal{Y}_I}$가 $t^j\exp(rt)$의 차수를 하나 내리던 것과 같은 모양입니다.

일차독립은 $S$를 걸어 가장 높은 차수의 두 계수를 꺼내는 것으로 보입니다. 마지막에 남는 것은 $c\cos(bt) + d\sin(bt)$가 영함수인 경우인데, 미분한 것과 함께 보면 $(c^2 + d^2)$에 $\cos^2 + \sin^2 = 1$을 곱한 것이 $0$이 되어 $c = d = 0$입니다. 이 논법은 구간의 길이에 기대지 않습니다. 구간이 아주 짧아 $\cos(bt)$가 한 번도 $0$이 되지 않아도 됩니다.

## 증명

:::idea
$E_a$를 곱하는 동형사상으로 문제를 $\varphi_j = (p_j|_I)\cos_b$, $\psi_j = (p_j|_I)\sin_b$와 $S$의 문제로 옮긴다. $S$는 $\varphi_j$, $\psi_j$의 $t$의 차수를 낮추고, 가장 높은 차수의 두 계수를 $b \ne 0$배로 바꾸어 한 단계 낮은 곳에 남긴다.
:::

:::hint
곱의 미분으로 $\mathsf{D}\varphi_j = j\varphi_{j-1} - b\psi_j$, $\mathsf{D}\psi_j = j\psi_{j-1} + b\varphi_j$ ($j \ge 1$)를 먼저 얻으세요.
:::

:::hint
일차독립은 $k$에 대한 귀납입니다. $k = 1$에서는 $c\cos_b + d\sin_b = o$와 그 도함수에서 $\cos_b$와 $\sin_b$를 따로 꺼내 보세요.
:::

:::proof
"상수계수 (n)"은 [[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 번호, "대입 (n)"은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 번호, "거듭제곱 (n)"은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 번호이다. $0$ 이상인 정수 $j$에 대하여 $\varphi_j = (p_j|_I)\cos_b$, $\psi_j = (p_j|_I)\sin_b$라 하면 $u_j = E_a\varphi_j$, $v_j = E_a\psi_j$이고, 상수계수 (1)의 (ii), (iv), (v), (vi)에 의해 이 함수들은 모두 $\mathcal{Y}_I$에 든다.

**$S$의 계산.** 곱의 미분(상수계수 (1)의 (ii))과 상수계수 (1)의 (iv), (vi)에 의해
$$
\begin{aligned}
\mathsf{D}\varphi_0 &= -b\psi_0, \\
\mathsf{D}\psi_0 &= b\varphi_0
\end{aligned}
$$
이고, $j \ge 1$이면
$$
\begin{aligned}
\mathsf{D}\varphi_j &= j\varphi_{j-1} - b\psi_j, \\
\mathsf{D}\psi_j &= j\psi_{j-1} + b\varphi_j
\end{aligned}
$$
이다. 이것을 두 번 쓰면 $\mathsf{D}^2\varphi_0 = -b^2\varphi_0$, $\mathsf{D}^2\psi_0 = -b^2\psi_0$이고, $j = 1$이면 $\mathsf{D}^2\varphi_1 = \mathsf{D}(\varphi_0 - b\psi_1) = -b\psi_0 - b(\psi_0 + b\varphi_1)$이므로 $\mathsf{D}^2\varphi_1 = -2b\psi_0 - b^2\varphi_1$이며, 같은 계산으로 $\mathsf{D}^2\psi_1 = 2b\varphi_0 - b^2\psi_1$이다. $j \ge 2$이면
$$
\begin{aligned}
\mathsf{D}^2\varphi_j &= j\bigl((j - 1)\varphi_{j-2} - b\psi_{j-1}\bigr) \\
&\quad - b\bigl(j\psi_{j-1} + b\varphi_j\bigr)
\end{aligned}
$$
이므로 $\mathsf{D}^2\varphi_j = j(j - 1)\varphi_{j-2} - 2jb\psi_{j-1} - b^2\varphi_j$이고, 같은 계산으로 $\mathsf{D}^2\psi_j = j(j - 1)\psi_{j-2} + 2jb\varphi_{j-1} - b^2\psi_j$이다. $S\varphi_j = \mathsf{D}^2\varphi_j + b^2\varphi_j$이므로
$$
\begin{aligned}
S\varphi_0 &= S\psi_0 = o, \\
S\varphi_1 &= -2b\psi_0, \quad S\psi_1 = 2b\varphi_0
\end{aligned}
$$
이고, $j \ge 2$이면 $S\varphi_j = j(j - 1)\varphi_{j-2} - 2jb\psi_{j-1}$, $S\psi_j = j(j - 1)\psi_{j-2} + 2jb\varphi_{j-1}$이다.

**(1).** 상수계수 (3)의 (ii)를 $k = 1$에 쓰면 $h(\mathsf{D})(E_a\varphi_j) = E_a\,S\varphi_j$이고 $\psi_j$도 같다. 앞 문단의 식에 $E_a$를 곱하면 (1)의 식들이 나온다. 둘째 문장: 상수계수 (3)의 (ii)에 의해 $(h^k)(\mathsf{D})u_j = E_a\,S^k\varphi_j$이고 $v_j$도 같으므로, "$0 \le j < k$이면 $S^k\varphi_j = S^k\psi_j = o$"를 $k$에 대한 귀납으로 보이면 된다. $k = 1$이면 $j = 0$이고 앞 문단의 식이다. $k$에서 성립하고 $0 \le j < k + 1$이라 하자. 거듭제곱 (2)의 (i)에 의해 $S^{k+1} = S^k \circ S$이다. $j = 0$이면 $S\varphi_0 = S\psi_0 = o$이다. $j \ge 1$이면 $S\varphi_j$와 $S\psi_j$는 첨자가 $j - 1$ 이하인 $\varphi$, $\psi$의 일차결합이고 $j - 1 < k$이므로, 귀납 가정과 선형성에 의해 $S^k$가 이것을 $o$로 보낸다.

**(2)의 첫 두 문장.** $h$는 [[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 (1)에 의해 차수가 $2$인 모닉 다항식이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 $h^k$는 차수가 $2k$인 모닉 다항식이다. 상수계수 (2)의 (iii)에 의해 해 공간 $\mathcal{N}$은 $\operatorname{Ker}(h^k)(\mathsf{D})$이고 $\dim \mathcal{N} = 2k$이다. (1)에 의해 $u_j$, $v_j$ ($j < k$)는 $\mathcal{N}$에 든다.

**(2)의 일차독립.** 먼저 "$k$가 자연수이고 실수 $c_0, \dots, c_{k-1}$, $d_0, \dots, d_{k-1}$에 대하여
$$
\begin{aligned}
&c_0\varphi_0 + \cdots + c_{k-1}\varphi_{k-1} \\
&\quad + d_0\psi_0 + \cdots + d_{k-1}\psi_{k-1} = o
\end{aligned}
$$
이면 모든 $c_j$, $d_j$가 $0$이다"를 $k$에 대한 귀납으로 보인다.

$k = 1$이면 $c_0\cos_b + d_0\sin_b = o$이다($\varphi_0 = \cos_b$, $\psi_0 = \sin_b$). $\mathsf{D}$를 걸면 $-bc_0\sin_b + bd_0\cos_b = o$이고, $b \ne 0$이므로 $d_0\cos_b - c_0\sin_b = o$이다. 첫 식에 $c_0$을, 둘째 식에 $d_0$을 곱해 더하면 $(c_0^2 + d_0^2)\cos_b = o$이고, 첫 식에 $d_0$을, 둘째 식에 $-c_0$을 곱해 더하면 $(c_0^2 + d_0^2)\sin_b = o$이다. 앞의 것에 $\cos_b$를, 뒤의 것에 $\sin_b$를 곱해 더하면 상수계수 (1)의 (vi)에 의해 $(c_0^2 + d_0^2)E_0 = o$이다. $I$의 한 점에서 값을 읽으면 $c_0^2 + d_0^2 = 0$이므로 $c_0 = d_0 = 0$이다.

$k$에서 성립한다고 하고, 첨자가 $k$ 이하인 일차결합 $F = \sum_{j=0}^{k}(c_j\varphi_j + d_j\psi_j)$가 $o$라 하자. $W$를 첨자가 $k - 2$ 이하인 $\varphi_j$, $\psi_j$의 생성이라 하자($k = 1$이면 그런 함수가 없으므로 $W = \{o\}$이다). "$S$의 계산"의 식에 의해 $j \le k - 1$이면 $S\varphi_j$, $S\psi_j$는 $W$에 들고, $S\varphi_k$와 $S\psi_k$는 각각 $-2kb\psi_{k-1}$, $2kb\varphi_{k-1}$에 $W$의 원소를 더한 것이다. 따라서 $SF = 2kb\,d_k\varphi_{k-1} - 2kb\,c_k\psi_{k-1} + w$인 $w \in W$가 있다. $w$를 첨자가 $k - 2$ 이하인 함수들의 일차결합으로 쓰면 $SF = o$는 첨자가 $k - 1$ 이하인 일차결합이 $o$라는 식이고, 그 $\varphi_{k-1}$의 계수는 $2kb\,d_k$, $\psi_{k-1}$의 계수는 $-2kb\,c_k$이다. 귀납 가정에 의해 이 두 계수는 $0$이고, $k \ge 1$이며 $b \ne 0$이므로 $c_k = d_k = 0$이다. 그러면 $F$는 첨자가 $k - 1$ 이하인 일차결합이므로 귀납 가정에 의해 나머지 계수도 모두 $0$이다.

이제 $\sum_{j<k}(c_ju_j + d_jv_j) = o$라 하자. 상수계수 (3)의 (iii)의 동형사상($u$를 $E_au$로 보낸다)은 $\sum_{j<k}(c_j\varphi_j + d_j\psi_j)$를 이 일차결합으로 보내고 단사이므로 $\sum_{j<k}(c_j\varphi_j + d_j\psi_j) = o$이고, 앞의 귀납에 의해 모든 계수가 $0$이다. 따라서 길이 $2k$인 열 $u_0, \dots, u_{k-1}, v_0, \dots, v_{k-1}$은 $\mathcal{N}$에서 일차독립이고, $\dim \mathcal{N} = 2k$이므로 [[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 (3)에 의해 기저이다.

**(3).** 대입 (4)의 (iii)에 의해 $\operatorname{Ker}(h^k)(\mathsf{D}) \subseteq \operatorname{Ker} f(\mathsf{D})$이고, 상수계수 (2)의 (iii)에 의해 오른쪽은 $I$ 위의 $f$의 방정식의 해 전체이다. (1)에 의해 $u_j$, $v_j$ ($j < k$)는 왼쪽에 든다.

**(4).** 첫 문장은 실계수 다항식의 인수분해의 (4)의 (ii)이다. $t \in I$에서 $at$와 $bt$는 실수이므로 [[cosine-and-sine|코사인과 사인]]의 (5)에 의해 $\operatorname{Re}\exp(at + i\,bt) = \exp(at)\cos(bt)$, $\operatorname{Im}\exp(at + i\,bt) = \exp(at)\sin(bt)$이고, 여기에 $t^j$를 곱하면 표시된 식이다. $(-b)^2 = b^2$이므로 $h$는 같다. 같은 항목의 (3)에 의해 $\cos(-bt) = \cos(bt)$, $\sin(-bt) = -\sin(bt)$이므로 마지막 문장이 성립한다.

**(5).** $h = X^2 - 2aX + (a^2 + b^2)$이므로(실계수 다항식의 인수분해의 (1)) 방정식의 특성다항식은 $h$이다. (2)를 $k = 1$에 쓰면 $u_0$, $v_0$이 해 공간의 기저이고, $c_1u_0 + c_2v_0$의 $t$에서의 값은 $\exp(at)\bigl(c_1\cos(bt) + c_2\sin(bt)\bigr)$이다. 계수가 하나씩 정해지는 것은 [[basis|기저]]의 정의이다. $\blacksquare$
:::

## 예시와 반례

:::example[$y^{(4)} + 2y'' + y = 0$의 해 공간]
특성다항식은 $X^4 + 2X^2 + 1 = (X^2 + 1)^2$이고 $X^2 + 1 = (X - 0)^2 + 1^2$이므로 $a = 0$, $b = 1$, $k = 2$인 $h^2$입니다. $E_0$은 값이 $1$인 상수함수이므로 (2)에 의해 어느 구간 위에서나
$$
\cos t, \quad t\cos t, \quad \sin t, \quad t\sin t
$$
가 해 공간의 기저입니다. (4)에 의해 $h$의 복소수 근은 $i$와 $-i$이고, 이 둘이 특성다항식에 두 번씩 들어 있는 것이 $t$를 곱한 해 $t\cos t$, $t\sin t$로 나타납니다.

$t\sin t$가 해인 것을 직접 확인해 봅니다. 도함수를 차례로 구하면 $\sin t + t\cos t$, $2\cos t - t\sin t$, $-3\sin t - t\cos t$, $-4\cos t + t\sin t$이므로
$$
\begin{aligned}
&(-4\cos t + t\sin t) \\
&\quad + 2(2\cos t - t\sin t) + t\sin t = 0
\end{aligned}
$$
입니다. $t\sin t$에는 (1)의 식 $h(\mathsf{D})v_1 = 2b\,u_0$이 맞습니다. $(\mathsf{D}^2 + i_{\mathcal{Y}_I})v_1$의 값은 $(2\cos t - t\sin t) + t\sin t = 2\cos t$이고, 이것을 한 번 더 $\mathsf{D}^2 + i_{\mathcal{Y}_I}$에 넣으면 $-2\cos t + 2\cos t = 0$입니다.
:::

:::counterexample[$t\cos t$는 $y'' + y = 0$의 해가 아니다]
$y'' + y = 0$의 특성다항식은 $X^2 + 1$이므로 $a = 0$, $b = 1$, $k = 1$입니다. (1)은 $j < 1$인 $u_0 = \cos t$와 $v_0 = \sin t$만 해라고 말합니다. $u_1 = t\cos t$에는 $h(\mathsf{D})u_1 = -2b\,v_0$, 곧 값이 $-2\sin t$인 함수가 나오고, 이것은 영함수가 아니므로 $t\cos t$는 해가 아닙니다. 직접 계산해도 $(t\cos t)'' = -2\sin t - t\cos t$입니다. (1)의 조건 $j < k$는 빼면 안 됩니다.
:::

## 확인 질문

:::check[$y'' + 2y' + 5y = 0$의 해 공간의 기저는 무엇인가?]
특성다항식은 $X^2 + 2X + 5 = (X + 1)^2 + 2^2$이므로 $a = -1$, $b = 2$입니다. (5)에 의해 $\exp(-t)\cos(2t)$와 $\exp(-t)\sin(2t)$가 기저이고, 해는 모두 $\exp(-t)\bigl(c_1\cos(2t) + c_2\sin(2t)\bigr)$입니다. (4)에 의해 특성다항식의 복소수 근은 $-1 + 2i$와 $-1 - 2i$입니다.
:::

:::check[$b$ 대신 $-b$를 쓰면 기저가 달라지는가?]
(4)의 마지막 문장에 의해 $u_j$는 같고 $v_j$는 $-v_j$로 바뀝니다. 기저의 한 원소에 $-1$을 곱해도 기저이므로, 두 열은 같은 해 공간의 기저이고 해 전체는 같습니다.
:::
