---
title: 지수함수 해와 중근
title_en: Exponential Solutions and Repeated Roots
aliases: [중근의 해, 중복된 실근의 해, 지수함수 해, 실근에서 얻는 해, repeated real root, double root solution, exponential solutions of constant-coefficient equations]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30"]
level: undergrad
summary: "실수 r 과 자연수 m 에 대하여, t 에서의 값이 t^j exp(rt) 인 m 개의 함수(0 ≤ j < m)가 특성다항식이 (X − r)^m 인 동차 상수계수 방정식의 해 공간의 기저임을 보인다. 따라서 방정식의 특성다항식이 (X − r)^m 으로 나누어떨어지면 이 함수들은 그 방정식의 해이다. m = 1 이면 y′ = ry 의 해가 exp(rt) 의 상수배라는 것과 같고, 2계에서 중근 r 이면 해는 (c₁ + c₂t)exp(rt) 이다."
requires: [mathematical-induction, real-number-arithmetic, interval, real-valued-function, real-function-space, subspace, linear-map, linear-combination-and-span, linear-independence, basis, dimension, independent-and-spanning-bounds, kernel-and-range, power-of-linear-map, polynomial-ring, degree-of-a-polynomial, polynomial-of-linear-map, factorization-of-real-polynomials, exponential-function, first-order-linear-equation, linear-equation-of-order-n, solution-space-of-order-n-equation, constant-coefficient-linear-equation]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "2.2절 Constant-coefficient second-order linear ODEs, 2.2.1소절 Solving constant-coefficient equations, Theorem 2.2.1 (p.85), Example 2.2.1 (p.85), Example 2.2.2와 그 뒤의 두 문단 (p.86); 2.3절 Higher-order linear ODEs, 2.3.2소절 Constant-coefficient higher-order ODEs, 'repeated k times' 문단과 Example 2.3.4 (p.93); 연습문제 2.2.2 (p.86), 2.2.12, 2.2.13, 2.2.15, 2.2.102 (p.89), 2.3.10, 2.3.101 (p.94)"
    checked: original
    note: "출처 Theorem 2.2.1(p.85)은 ay″ + by′ + cy = 0 의 특성방정식의 근 r₁, r₂ 가 서로 다른 실수이면 일반해가 C₁e^{r₁x} + C₂e^{r₂x}, r₁ = r₂ 이면 (C₁ + C₂x)e^{r₁x} 라 하고 증명을 두지 않는다. Example 2.2.2(p.86) 뒤에서 xe^{4x} 가 y″ − 8y′ + 16y = 0 의 해임을 대입으로 확인하고, Exercise 2.2.2 로 e^{4x} 와 xe^{4x} 의 일차독립을 확인하게 하며, 중근에서 xe^{rx} 가 해인 까닭을 'A double root is a limit case of two distinct but very close roots' 로 시작하는 극한 논법으로 설명한다(p.86). 2.3.2소절(p.93)은 k 번 겹친 실근 r 에서 'In the spirit of the second-order solution, and for the same reasons, we have the solutions e^{rx}, xe^{rx}, x²e^{rx}, …, x^{k−1}e^{rx}' 라고만 한다. 이 항목은 (1)을 constant-coefficient-linear-equation 의 (3)의 (i)로 계산하고, (2)의 일차독립을 같은 (2)에 진술한 거듭제곱 함수의 일차독립으로 보여 기저임을 증명한다. (5)는 Theorem 2.2.1 의 (ii)를 맨 앞 계수가 1 인 방정식으로 진술한 것이다. 예시 '$y''' + 3y'' + 3y' + y = 0$의 해 공간'은 출처 Example 2.3.4(p.93)와 같은 발상(세 번 겹친 실근 하나에서 x^j e^{rx} 꼴의 해 셋을 얻는다)이다. 확인 질문 '$y'' + 6y' + 9y = 0$의 해 공간의 기저는 무엇인가?' 는 출처 Example 2.2.2(p.86)와 Exercise 2.2.102(p.89)의 y″ − 6y′ + 9y = 0 과 같은 발상(중근 하나인 2계 방정식)이다. 확인 질문 '특성다항식이 $X^4$인 방정식 $y^{(4)} = 0$의 해는 무엇인가?' 는 출처 Exercise 2.2.12(p.89)의 y″ = 0 과 Exercise 2.3.101(p.94)의 y⁽⁵⁾ − y⁽⁴⁾ = 0 과 같은 발상(근 0 이 겹쳐 거듭제곱 함수가 해가 된다)이다. (5)는 출처 Exercise 2.2.15(p.89)의 방정식 y″ − (2α)y′ + α²y = 0 과 같은 방정식을 다루고, (4)는 Exercise 2.2.13(p.89)의 1계 방정식 2y′ + 3y = 0 과 같은 발상이다. (2)의 일차독립의 한 경우(r = 1, m = 3)를 출처 Exercise 2.3.10(p.94)이 묻는다(e^x, xe^x, x²e^x 가 일차독립인가)."
  - ref: teschl-ode-dynamical-systems
    loc: "3.3절 Linear autonomous equations of order n, Theorem 3.7과 그 증명 (pp.74–75)"
    checked: original
    note: "출처 Theorem 3.7(pp.74–75)은 특성다항식의 근 α_j 와 중복도 a_j 에 대하여 x_{j,k}(t) = t^k exp(α_j t) (0 ≤ k < a_j) 가 n 개의 일차독립인 해라 하고, 증명은 연립 방정식의 조르당 블록에서 첫 성분을 모은 뒤 'Since this space is n dimensional, all functions must be present' 로 일차독립을 얻는다. 이 항목은 조르당 꼴을 쓰지 않고, 근 하나의 인수 (X − r)^m 에 대하여 해가 그 핵에 든다는 것과 일차독립을 직접 보인다. 출처 Problem 3.22(p.80)는 미분 연산자를 (d/dt − α₂)(d/dt − α₁) 로 인수분해해 Theorem 3.7 을 증명하라고 하고, 이 항목의 (1)은 그 인수 하나를 거듭 거는 계산이다. 여러 근을 모으는 것은 이 항목이 다루지 않는다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(diffyqs p.80 연산자 L 원문 대조, det(C_f − xI) = (−1)ⁿf(x) 를 n ≤ 4 에서 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$I$는 [[interval|구간]]이다. $\mathcal{Y}_I$, 미분 사상 $\mathsf{D}$, $i_{\mathcal{Y}_I}$, $E_c$, $p_j|_I$, "$I$ 위의 $f$의 방정식", 방정식의 특성다항식은 [[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 것이고, 해 공간은 [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 것이다. 실함수의 곱은 [[real-valued-function]]의 것이고, 일차독립, 기저, 차원은 [[linear-independence]], [[basis]], [[dimension]]의 것이며, 다항식에 선형사상을 대입한 것은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이다.

$r$을 실수라 하고, $0$ 이상인 정수 $j$에 대하여 $w_j = (p_j|_I)E_r$, 곧 $t \in I$에서의 값이 $t^j\exp(rt)$인 함수를 생각한다. $w_0 = E_r$이다.

1. (차수를 내리는 식) $(\mathsf{D} - r\,i_{\mathcal{Y}_I})w_0 = o$이고, $j \ge 1$이면 $(\mathsf{D} - r\,i_{\mathcal{Y}_I})w_j = j\,w_{j-1}$이다. 여기서 $o$는 값이 $0$인 상수함수이다. 따라서 $m$이 자연수이고 $0 \le j < m$이면 $(\mathsf{D} - r\,i_{\mathcal{Y}_I})^m w_j = o$이다.
2. (기저) $m$이 자연수이면 $(X - r)^m$은 차수가 $m$인 모닉 다항식이고, $I$ 위의 $(X - r)^m$의 방정식의 해 공간은 $\operatorname{Ker}\bigl((X - r)^m\bigr)(\mathsf{D})$이다. 길이 $m$인 열 $w_0, w_1, \dots, w_{m-1}$은 이 해 공간의 기저이다. 특히 $0$ 이상인 정수 $j$에 대하여 $p_0|_I, \dots, p_{j}|_I$는 $\mathbb{R}^I$에서 일차독립이다.
3. (나누어떨어질 때) $f$가 차수가 $1$ 이상인 모닉 다항식이고 $m$이 자연수이며 $(X - r)^m \mid f$이면, $w_0, \dots, w_{m-1}$은 모두 $I$ 위의 $f$의 방정식의 해이다. 특히 $E_r$이 $I$ 위의 $f$의 방정식의 해인 것은 정확히 $r$이 $f$의 근일 때, 곧 $X - r \mid f$일 때이다.
4. ($m = 1$) $I$ 위의 $X - r$의 방정식은 $y' - ry = 0$이고, 그 해는 정확히 실수 $C$에 대한 $CE_r$이다. 이것은 [[first-order-linear-equation|1계 선형 방정식]]의 (5)를 $k = r$과 $I' = I$에 쓴 것과 같다.
5. (2계의 중근) $I$ 위의 동차 방정식 $y'' - 2ry' + r^2y = 0$의 특성다항식은 $(X - r)^2$이고, 그 해는 정확히 실수 $c_1$, $c_2$에 대하여 $t \in I$에서의 값이 $(c_1 + c_2t)\exp(rt)$인 함수이다. 그 계수 $c_1$, $c_2$는 해로 하나씩 정해진다.
:::

:::english
$I$ is an interval. $\mathcal{Y}_I$, the differentiation map $\mathsf{D}$, $i_{\mathcal{Y}_I}$, $E_c$, $p_j|_I$, "the equation of $f$ on $I$" and the characteristic polynomial of an equation are those of the entry on linear equations with constant coefficients, and solution spaces are those of the entry on solution spaces of linear equations of order $n$.

Let $r$ be a real number, and for an integer $j \ge 0$ let $w_j = (p_j|_I)E_r$, the function with value $t^j\exp(rt)$ at $t \in I$. Then $w_0 = E_r$.

1. (Lowering the degree) $(\mathsf{D} - r\,i_{\mathcal{Y}_I})w_0 = o$, and $(\mathsf{D} - r\,i_{\mathcal{Y}_I})w_j = j\,w_{j-1}$ if $j \ge 1$, where $o$ is the constant function with value $0$. Hence, if $m$ is a natural number and $0 \le j < m$, then $(\mathsf{D} - r\,i_{\mathcal{Y}_I})^m w_j = o$.
2. (Basis) If $m$ is a natural number, then $(X - r)^m$ is a monic polynomial of degree $m$, and the solution space of the equation of $(X - r)^m$ on $I$ is $\operatorname{Ker}\bigl((X - r)^m\bigr)(\mathsf{D})$. The sequence $w_0, w_1, \dots, w_{m-1}$ of length $m$ is a basis of this solution space. In particular, for an integer $j \ge 0$, $p_0|_I, \dots, p_j|_I$ are linearly independent in $\mathbb{R}^I$.
3. (When divisible) If $f$ is a monic polynomial of degree $\ge 1$, $m$ is a natural number and $(X - r)^m \mid f$, then $w_0, \dots, w_{m-1}$ are all solutions of the equation of $f$ on $I$. In particular, $E_r$ is a solution of the equation of $f$ on $I$ exactly when $r$ is a root of $f$, that is, when $X - r \mid f$.
4. ($m = 1$) The equation of $X - r$ on $I$ is $y' - ry = 0$, and its solutions are exactly $CE_r$ for real numbers $C$. This agrees with item (5) of the entry on first-order linear equations with $k = r$ and $I' = I$.
5. (Double root in order two) The characteristic polynomial of the homogeneous equation $y'' - 2ry' + r^2y = 0$ on $I$ is $(X - r)^2$, and its solutions are exactly the functions with value $(c_1 + c_2t)\exp(rt)$ at $t \in I$ for real numbers $c_1$, $c_2$. The coefficients $c_1$, $c_2$ are determined by the solution.
:::

## 직관

특성다항식이 $(X - r)^m$이면 방정식은 "$\mathsf{D} - r\,i_{\mathcal{Y}_I}$를 $m$번 걸면 $0$"이라는 말입니다. $E_r$을 곱해 두면 $\mathsf{D} - r\,i_{\mathcal{Y}_I}$가 그냥 $\mathsf{D}$로 바뀌므로([[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 (3)의 (i)), 이 방정식의 해는 "$m$번 미분하면 $0$이 되는 함수"에 $E_r$을 곱한 것입니다. $m$번 미분해서 $0$이 되는 함수 가운데 가장 단순한 것이 $1, t, \dots, t^{m-1}$이므로 해는 $t^j\exp(rt)$ ($j < m$)입니다.

$m$은 근 $r$이 특성다항식에 몇 번 겹쳐 있는지를 셉니다. 근이 한 번만 나오면($m = 1$) 해는 $\exp(rt)$ 하나의 상수배이고, 두 번 겹치면 $t\exp(rt)$가 새로 해가 됩니다. $t^m\exp(rt)$는 $(\mathsf{D} - r\,i_{\mathcal{Y}_I})^m$을 걸면 $m!\exp(rt)$가 남으므로 해가 아닙니다(아래 반례). 해 공간의 차원이 $m$이라는 것은 [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]이 이미 알려 주므로, 남은 일은 이 $m$개의 함수가 일차독립이라는 것뿐입니다.

## 증명

:::idea
$E_r$을 곱하는 것이 동형사상이고 $\mathsf{D} - r\,i_{\mathcal{Y}_I}$를 $\mathsf{D}$로 바꾸므로, 문제는 거듭제곱 함수 $1, t, \dots, t^{m-1}$이 $m$번 미분하면 $0$이 되고 일차독립이라는 것으로 줄어든다.
:::

:::hint
일차독립은 개수에 대한 귀납으로 보입니다. $c_0 + c_1t + \cdots + c_mt^m$이 영함수이면 한 번 미분한 것도 영함수입니다.
:::

:::proof
"상수계수 (n)"은 [[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 번호, "대입 (n)"은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 번호, "거듭제곱 (n)"은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 번호이다. 아래에서 $i = i_{\mathcal{Y}_I}$로 줄여 쓴다. 상수계수 (1)의 (ii), (iv), (v)에 의해 모든 $w_j$는 $\mathcal{Y}_I$에 든다.

**(1).** 상수계수 (3)의 (i)을 $u = p_j|_I$에 쓰면 $(\mathsf{D} - ri)w_j = E_r\,\mathsf{D}(p_j|_I)$이다. 상수계수 (1)의 (iv)에 의해 이것은 $j = 0$이면 $E_r o = o$이고, $j \ge 1$이면 $E_r\,j\,p_{j-1}|_I = j\,w_{j-1}$이다. 둘째 문장: $0 \le j < m$이라 하자. $m$에 대한 귀납으로 보인다. $m = 1$이면 $j = 0$이고 첫 식이다. $m$에서 성립하고 $0 \le j < m + 1$이라 하자. 거듭제곱 (2)의 (i)에 의해 $(\mathsf{D} - ri)^{m+1} = (\mathsf{D} - ri)^m \circ (\mathsf{D} - ri)$이다. $j = 0$이면 $(\mathsf{D} - ri)w_0 = o$이고 선형사상은 $o$를 $o$로 보낸다. $j \ge 1$이면 $(\mathsf{D} - ri)w_j = j\,w_{j-1}$이고 $j - 1 < m$이므로 귀납 가정에 의해 $(\mathsf{D} - ri)^m(j\,w_{j-1}) = j\,o = o$이다.

**(2)의 첫 두 문장.** $X - r$은 차수가 $1$인 모닉 다항식이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 $(X - r)^m$은 차수가 $m$인 모닉 다항식이다. 상수계수 (2)의 (iii)에 의해 $I$ 위의 그 방정식의 해 공간 $\mathcal{N}$은 $\operatorname{Ker}\bigl((X - r)^m\bigr)(\mathsf{D})$이고 $\dim \mathcal{N} = m$이다. 대입 (4)의 (i)에 의해 $\bigl((X - r)^m\bigr)(\mathsf{D}) = (\mathsf{D} - ri)^m$이므로, (1)에 의해 $w_0, \dots, w_{m-1}$은 $\mathcal{N}$에 든다.

**거듭제곱 함수의 일차독립.** "$0$ 이상인 정수 $j$에서 $p_0|_I, \dots, p_j|_I$가 일차독립이다"를 $j$에 대한 귀납으로 보인다. $c_0p_0|_I = o$이면 $p_0|_I$의 값이 $1$이고 $I$가 원소를 가지므로 $c_0 = 0$이다. $j$에서 성립한다고 하고 $c_0p_0|_I + \cdots + c_{j+1}p_{j+1}|_I = o$라 하자. 선형사상 $\mathsf{D}$를 걸면 [[linear-map|선형사상]]의 (T5)와 상수계수 (1)의 (iv)에 의해 $c_1p_0|_I + 2c_2p_1|_I + \cdots + (j + 1)c_{j+1}p_j|_I = o$이다. 귀납 가정에 의해 $1 \le l \le j + 1$에서 $l\,c_l = 0$, 곧 $c_l = 0$이다. 그러면 $c_0p_0|_I = o$이므로 $c_0 = 0$이다.

**(2)의 기저.** $c_0w_0 + \cdots + c_{m-1}w_{m-1} = o$라 하자. 상수계수 (3)의 (iii)의 동형사상($u$를 $E_ru$로 보낸다)은 $c_0p_0|_I + \cdots + c_{m-1}p_{m-1}|_I$를 이 일차결합으로 보내고 단사이므로, $c_0p_0|_I + \cdots + c_{m-1}p_{m-1}|_I = o$이다. 앞 문단에 의해 모든 $c_j = 0$이다. 따라서 $w_0, \dots, w_{m-1}$은 $\mathcal{N}$에서 일차독립이다($\mathcal{N}$의 연산은 $\mathbb{R}^I$의 연산을 제한한 것이다). $\dim \mathcal{N} = m$이므로 [[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 (3)에 의해 기저이다.

**(3).** 대입 (4)의 (iii)에 의해 $\operatorname{Ker}\bigl((X - r)^m\bigr)(\mathsf{D}) \subseteq \operatorname{Ker} f(\mathsf{D})$이고, 상수계수 (2)의 (iii)에 의해 오른쪽은 $I$ 위의 $f$의 방정식의 해 전체이다. (2)에 의해 $w_j$ ($j < m$)는 왼쪽에 든다. 마지막 문장은 상수계수 (3)의 (iv)와 [[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 (4)의 (i)이다.

**(4).** $f = X - r$이면 $n = 1$, $a_0 = -r$이므로 방정식은 $y' - ry = 0$이다. (2)를 $m = 1$에 쓰면 $E_r$ 하나가 해 공간의 기저이므로 해는 정확히 $CE_r$이다. [[first-order-linear-equation|1계 선형 방정식]]의 (5)는 $y' = ry$의 $I$ 위의 해가 정확히 $C\exp(rt)$인 함수라 하고, 이것은 같은 함수들이다.

**(5).** $(X - r)^2 = X^2 - 2rX + r^2$이므로 방정식의 특성다항식이 $(X - r)^2$이다. (2)를 $m = 2$에 쓰면 $w_0$, $w_1$이 해 공간의 기저이고, $c_1w_0 + c_2w_1$의 $t$에서의 값은 $(c_1 + c_2t)\exp(rt)$이다. 계수가 하나씩 정해지는 것은 [[basis|기저]]의 정의이다. $\blacksquare$
:::

## 예시와 반례

:::example[$y''' + 3y'' + 3y' + y = 0$의 해 공간]
특성다항식은 $X^3 + 3X^2 + 3X + 1 = (X + 1)^3$이므로 $r = -1$, $m = 3$입니다. (2)에 의해 어느 구간 위에서나 $\exp(-t)$, $t\exp(-t)$, $t^2\exp(-t)$가 해 공간의 기저이고, 해는 모두 $(c_0 + c_1t + c_2t^2)\exp(-t)$입니다.

초깃값 $y(0) = 1$, $y'(0) = 0$, $y''(0) = 0$인 $\mathbb{R}$ 위의 해를 구해 봅니다. $q(t) = c_0 + c_1t + c_2t^2$이라 하면 $y = qE_{-1}$이고, 곱의 미분으로 $y' = (q' - q)E_{-1}$, $y'' = (q'' - 2q' + q)E_{-1}$입니다. $t = 0$을 넣으면 $q(0) = c_0$, $q'(0) = c_1$, $q''(0) = 2c_2$이므로
$$
\begin{aligned}
c_0 &= 1, \\
c_1 - c_0 &= 0, \\
2c_2 - 2c_1 + c_0 &= 0
\end{aligned}
$$
이고 $c_0 = 1$, $c_1 = 1$, $c_2 = 1/2$입니다. 해는 $\bigl(1 + t + t^2/2\bigr)\exp(-t)$입니다.
:::

:::counterexample[$t^2\exp(t)$는 $y'' - 2y' + y = 0$의 해가 아니다]
$y'' - 2y' + y = 0$의 특성다항식은 $(X - 1)^2$이므로 $r = 1$, $m = 2$입니다. (1)은 $j < 2$인 $w_0 = \exp(t)$, $w_1 = t\exp(t)$만 해라고 말합니다. $w_2 = t^2\exp(t)$에는 (1)의 식을 두 번 쓰면
$$
\begin{aligned}
(\mathsf{D} - i_{\mathcal{Y}_I})^2 w_2 &= (\mathsf{D} - i_{\mathcal{Y}_I})(2w_1) \\
&= 2w_0
\end{aligned}
$$
이고 $2w_0$의 값은 모두 양수이므로 $w_2$는 해가 아닙니다. 직접 계산해도 $w_2' = (2t + t^2)\exp(t)$, $w_2'' = (2 + 4t + t^2)\exp(t)$이므로 $w_2'' - 2w_2' + w_2 = 2\exp(t)$입니다. (1)의 조건 $j < m$은 빼면 안 됩니다.
:::

## 확인 질문

:::check[$y'' + 6y' + 9y = 0$의 해 공간의 기저는 무엇인가?]
특성다항식은 $X^2 + 6X + 9 = (X + 3)^2$이므로 (5)를 $r = -3$에 쓰면 $\exp(-3t)$와 $t\exp(-3t)$가 기저이고, 해는 모두 $(c_1 + c_2t)\exp(-3t)$입니다.
:::

:::check[특성다항식이 $X^4$인 방정식 $y^{(4)} = 0$의 해는 무엇인가?]
$X^4 = (X - 0)^4$이므로 $r = 0$, $m = 4$입니다. $E_0$은 값이 $1$인 상수함수이므로 $w_j = p_j|_I$이고, (2)에 의해 $1, t, t^2, t^3$이 기저입니다. 해는 정확히 $t \in I$에서의 값이 $c_0 + c_1t + c_2t^2 + c_3t^3$인 함수들입니다. 네 번 미분해서 영함수가 되는 함수가 이것들뿐이라는 말이기도 합니다.
:::
