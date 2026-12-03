---
title: 론스키안
title_en: The Wronskian
aliases: [론스키 행렬식, 아벨 공식, 아벨 항등식, Wronskian, Wronski determinant, Abel's identity, Abel's formula]
kind: definition
field: ordinary-differential-equations
msc: ["34A30"]
level: undergrad
summary: "n − 1 번 미분가능한 함수 f₁, …, fₙ 의 론스키안 Wr(f₁, …, fₙ) 을 열이 각 함수의 도함수들을 늘어놓은 벡터인 행렬의 행렬식으로 정의한다. 함수들이 일차종속이면 론스키안은 늘 0 이다. n계 동차 선형 방정식의 n 개의 해에 대해서는 론스키안이 아벨 공식 Wr(t) = Wr(s)exp(−∫ₛᵗ a_{n−1}) 을 따르고, 해들이 해 공간의 기저인 것은 한 점에서(그리고 그때 모든 점에서) 론스키안이 0 이 아닐 때라는 것을 보인다."
requires: [real-number-arithmetic, absolute-value, interval, real-valued-function, continuous-function, derivative, derivative-rules, power-of-a-real-number, derivative-of-power, higher-derivative, natural-logarithm, real-power, real-function-space, vector-space, subspace, linear-map, finite-sum-of-vectors, linear-independence, standard-basis, matrix, matrix-vector-product, trace, determinant, determinant-and-invertibility, exponential-function, oriented-integral, linearity-of-the-integral, matrix-valued-functions, higher-order-equation-as-system, linear-system-existence-and-uniqueness, solution-space-of-linear-system, fundamental-matrix, liouville-formula, linear-equation-of-order-n, solution-space-of-order-n-equation]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "3.5절 Linear equations of order n, 식 (3.109), (3.110)과 그 사이의 문장, 식 (3.112), (3.113) (p.88), Problem 3.33 (p.89); 3.3절 Problem 3.20 (p.80); 3.4절 General linear first-order systems, 식 (3.90)과 Lemma 3.11 (p.83)"
    checked: original
    note: "출처 (3.109)(p.88)는 충분히 매끄러운 f₁, …, f_m 의 Wronski determinant(Wronskian) W(f₁, …, f_m) 을 k 번째 행이 (f₁^{(k−1)}, …, f_m^{(k−1)}) 인 행렬의 행렬식으로 정의한다. 이 항목의 정의는 그 행렬의 열을 Φ_{f_k}(t) 로 읽은 같은 것이고, 함수에 요구하는 것을 n − 1 번 미분가능으로 밝혔다. 출처는 바로 다음 문장에서 함수들이 일차종속이면 론스키안이 늘 0 이고 그 역은 일반적으로 성립하지 않는다(Problem 3.33)고 적는다. (2)가 앞의 것이고, 출처는 그 문장 다음에 증명을 두지 않는다. 출처 (3.110)은 Lemma 3.11 에 의해 n 개의 해의 론스키안이 W(t₀) exp(−∫_{t₀}^t q_{n−1}(s)ds) 이고 해들이 일차종속일 때 정확히 0 이 된다고 적는다. 이 항목은 (3)에서 이것을 리우빌 공식과 동반행렬의 대각합 −a_{n−1} 로, (4)에서 기본해 행렬의 판정으로 증명한다. 출처는 3.4절(p.83)의 (3.90)에서 연립 방정식의 n 개의 해를 열로 한 행렬의 행렬식도 Wronski determinant 라 부르고, Lemma 3.11 이 그것에 대한 (3.91) W(t) = W(t₀)exp(∫ tr A) 이다. 이 사이트는 연립 방정식 쪽의 그 행렬식에 이름을 붙이지 않고 det X 로 쓴다. 출처 Problem 3.33(p.89)은 t² 과 t|t| 의 론스키안이 늘 0 인데 두 함수가 일차종속이 아님을 보이라고 하며, 반례 '$t^2$과 $t|t|$'가 그 문제이다. 출처의 기호 W 를 이 사이트는 부분공간의 글자와 겹치지 않게 Wr 로 쓴다. 출처 (3.112)–(3.113)(p.88)은 2계에서 q₁ = −Ẇ(φ₁, φ₂)/W(φ₁, φ₂) 를 얻고 이것이 (3.110)과 맞는다고 적는데, (3)의 (ii)의 n = 2 인 경우와 같은 식이다. 출처 Problem 3.20(p.80)은 상수계수 2계 방정식 ẍ + c₁ẋ + c₀x = 0 의 두 해의 론스키안 xẏ − ẋy 의 식을 구하라는 것이고, (3)의 (iii)과 (5)를 상수 a₁ = c₁ 에 쓴 것과 같은 물음이다."
  - ref: lebl-diffyqs
    loc: "2.3절 Higher-order linear ODEs, 2.3.1소절 Linear independence, Example 2.3.1 (p.91); 연습문제 2.3.9, 2.3.101 (p.94); 2.1절 y″ − 2x⁻²y = 0 의 예 (p.81)"
    checked: original
    note: "출처는 Example 2.3.1(p.91)에서 e^x, e^{2x}, e^{3x} 의 일차독립을 보이며 'Many textbooks … introduce Wronskians, but it is difficult to see why they work and they are not really necessary here' 라고 적는다. 출처가 론스키안이라는 말을 쓰는 곳은 이 문장 하나이다(본문 텍스트와 LaTeX 원본에서 wronsk 를 찾았다). 같은 예의 셋째 방법은 일차결합의 식을 e^x 로 나누고 그 식과 도함수를 x = 0 에 넣어 계수의 연립방정식을 얻는다. 예시 '$y''' - y'' = 0$의 해 $1$, $t$, $\\exp$'의 방정식은 출처 연습문제 2.3.101(p.94)의 y⁽⁵⁾ − y⁽⁴⁾ = 0 과 같은 종류(맨 위 두 도함수만 있는 상수계수 방정식)이다. 확인 질문 '$\\operatorname{Wr}(1, t, t^2)$은 무엇인가?'는 연습문제 2.3.9(p.94)의 x, x², x⁴ 의 일차독립과 같은 종류(거듭제곱 함수의 일차독립)의 물음이다. 확인 질문 '$y'' - 6t^{-2}y = 0$의 해 $t^3$과 $t^{-2}$의 론스키안은 왜 상수인가?'의 방정식은 출처 2.1절(p.81)의 y″ − 2x⁻²y = 0 과 그 해 x², 1/x 와 같은 종류(y′ 의 항이 없고 거듭제곱 함수가 해인 방정식)이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(출처 주장 표본: diffyqs Thm 2.3.2 뒤 증명 없음, Teschl (3.109)–(3.110) 원문 대조, n = 1 경계). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이다. 구간은 [[interval]]의 것이고, $k$번 미분가능과 $k$계 도함수는 [[higher-derivative|고계 도함수]]의 것이며, 도함수를 늘어놓은 곡선 $\Phi_f$는 [[higher-order-equation-as-system|고계 방정식을 연립으로 바꾸기]]의 것이다. 행렬과 그 성분·열은 [[matrix|행렬]]의 것이고, 행렬식 $\det$는 [[determinant|행렬식]]의 것이다. $\mathbb{R}^{I'}$은 [[real-function-space|실숫값 함수의 공간]]의 벡터공간이고, 부분공간, 선형사상, 일차독립과 일차종속은 [[subspace]], [[linear-map]], [[linear-independence]]의 것이다. $n$계 선형 방정식과 그 계수, 해는 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 것이고, 해 공간 $\mathcal{N}$은 [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 것이다. 방향 있는 적분은 [[oriented-integral]]의 것이고, $\exp$는 [[exponential-function|지수함수]]이다.

**론스키안.** $I'$이 구간이고 $f_1, \dots, f_n$이 $n - 1$번 미분가능한 함수 $I' \to \mathbb{R}$의 길이 $n$인 열이라 하자. $t \in I'$마다 $k$번째 열이 $\Phi_{f_k}(t)$인 $n \times n$ 행렬, 곧 $(j, k)$ 성분이 $f_k^{(j-1)}(t)$인 행렬
$$
\begin{pmatrix}
f_1(t) & \cdots & f_n(t) \\
f_1'(t) & \cdots & f_n'(t) \\
\vdots & & \vdots \\
f_1^{(n-1)}(t) & \cdots & f_n^{(n-1)}(t)
\end{pmatrix}
$$
의 행렬식을 $\operatorname{Wr}(f_1, \dots, f_n)(t)$로 쓴다. $t$에서의 값이 이 수인 함수 $\operatorname{Wr}(f_1, \dots, f_n) : I' \to \mathbb{R}$를 $f_1, \dots, f_n$의 **론스키안**(Wronskian)이라 한다. 함수의 개수 $n$과 행렬의 크기, 미분하는 횟수 $n - 1$은 같은 $n$이다.

다음이 성립한다. 아래에서 $I'$은 구간이다.

1. ($\Phi$는 일차결합을 지킨다) $n - 1$번 미분가능한 함수 $I' \to \mathbb{R}$ 전체의 집합은 $\mathbb{R}^{I'}$의 부분공간이다. $t \in I'$이면 그 부분공간의 원소 $h$를 $\Phi_h(t)$로 보내는 함수는 선형사상이다. 따라서 $f_1, \dots, f_k$가 $n - 1$번 미분가능한 함수의 길이 $k \ge 0$인 열이고 $c_1, \dots, c_k$가 실수의 열이면, $c_1f_1 + \cdots + c_kf_k$는 $n - 1$번 미분가능하고 모든 $t \in I'$에서
   $$
   \begin{aligned}
   &\Phi_{c_1f_1 + \cdots + c_kf_k}(t) \\
   &\quad = c_1\Phi_{f_1}(t) + \cdots \\
   &\qquad + c_k\Phi_{f_k}(t)
   \end{aligned}
   $$
   이다.
2. (일차종속이면 $0$) $f_1, \dots, f_n$이 $n - 1$번 미분가능한 함수 $I' \to \mathbb{R}$의 열이고 $\mathbb{R}^{I'}$에서 일차종속이면, 모든 $t \in I'$에서 $\operatorname{Wr}(f_1, \dots, f_n)(t) = 0$이다.
3. (아벨 공식) $I$가 구간이고 $a_0, \dots, a_{n-1} : I \to \mathbb{R}$가 연속함수이며, $f_1, \dots, f_n$이 $I$ 위에서 동차 방정식 $y^{(n)} + a_{n-1}(t)y^{(n-1)} + \cdots + a_0(t)y = 0$의 해라 하자. $\operatorname{Wr} = \operatorname{Wr}(f_1, \dots, f_n)$으로 쓰면 다음이 성립한다.
   - (i) $t$에서의 값이 $k$번째 열이 $\Phi_{f_k}(t)$인 행렬인 행렬값 함수 $X : I \to M_{n \times n}$은 이 방정식의 동반행렬 $C$에 대한 $x' = C(t)x$의 [[fundamental-matrix|행렬해]]이고, $\operatorname{Wr} = \det X$이다. 모든 $t \in I$에서 $\operatorname{tr} C(t) = -a_{n-1}(t)$이다.
   - (ii) $\operatorname{Wr}$는 미분가능한 함수이고, 모든 $t \in I$에서 $\operatorname{Wr}'(t) = -a_{n-1}(t)\operatorname{Wr}(t)$이다.
   - (iii) 모든 $t$, $s \in I$에서
     $$
     \begin{aligned}
     &\operatorname{Wr}(t) = \operatorname{Wr}(s) \\
     &\quad \cdot \exp\Bigl(-\int_s^t a_{n-1}\Bigr)
     \end{aligned}
     $$
     이다. 따라서 모든 $t \in I$에서 $\operatorname{Wr}(t) = 0$이거나, 모든 $t \in I$에서 $\operatorname{Wr}(t) \ne 0$이다. $a_{n-1}$이 값이 $0$인 상수함수이면 $\operatorname{Wr}$는 상수함수이다.
4. (해의 판정) (3)의 설정에서 다음 네 조건은 서로 같다. (a) $f_1, \dots, f_n$은 해 공간 $\mathcal{N}$의 기저이다. (b) $f_1, \dots, f_n$은 일차독립이다. (c) 어떤 $t \in I$에서 $\operatorname{Wr}(t) \ne 0$이다. (d) 모든 $t \in I$에서 $\operatorname{Wr}(t) \ne 0$이다.
5. (작은 $n$) $n = 1$이면 $\operatorname{Wr}(f_1) = f_1$이다. $n = 2$이고 $f_1$, $f_2$가 미분가능한 함수이면 모든 $t$에서
   $$
   \begin{aligned}
   &\operatorname{Wr}(f_1, f_2)(t) \\
   &\quad = f_1(t)f_2'(t) \\
   &\qquad - f_1'(t)f_2(t)
   \end{aligned}
   $$
   이다.
:::

:::english
$n$ is a natural number. Intervals are those of the entry on intervals; "$k$ times differentiable" and $k$th derivatives are those of the entry on higher derivatives; and the curve of derivatives $\Phi_f$ is that of the entry on writing a higher-order equation as a first-order system. Matrices, their entries and columns are those of the entry on matrices, and the determinant $\det$ is that of the entry on determinants. $\mathbb{R}^{I'}$ is the vector space of the entry on spaces of real-valued functions, and subspaces, linear maps, linear independence and dependence are those of the corresponding entries. Linear equations of order $n$, their coefficients and solutions are those of the entry on existence and uniqueness for linear equations of order $n$, and the solution space $\mathcal{N}$ is that of the entry on the solution space of a linear equation of order $n$. Oriented integrals are those of the entry on oriented integrals, and $\exp$ is the exponential function.

**The Wronskian.** Let $I'$ be an interval and let $f_1, \dots, f_n$ be a sequence of length $n$ of $n - 1$ times differentiable functions $I' \to \mathbb{R}$. For each $t \in I'$, write $\operatorname{Wr}(f_1, \dots, f_n)(t)$ for the determinant of the $n \times n$ matrix whose $k$th column is $\Phi_{f_k}(t)$, that is, the matrix whose $(j, k)$ entry is $f_k^{(j-1)}(t)$:
$$
\begin{pmatrix}
f_1(t) & \cdots & f_n(t) \\
f_1'(t) & \cdots & f_n'(t) \\
\vdots & & \vdots \\
f_1^{(n-1)}(t) & \cdots & f_n^{(n-1)}(t)
\end{pmatrix}.
$$
The function $\operatorname{Wr}(f_1, \dots, f_n) : I' \to \mathbb{R}$ whose value at $t$ is this number is called the **Wronskian** of $f_1, \dots, f_n$. The number $n$ of functions, the size of the matrix, and the number $n - 1$ of differentiations involve the same $n$.

The following hold. Below, $I'$ is an interval.

1. ($\Phi$ preserves linear combinations) The set of all $n - 1$ times differentiable functions $I' \to \mathbb{R}$ is a subspace of $\mathbb{R}^{I'}$. If $t \in I'$, then the function sending an element $h$ of that subspace to $\Phi_h(t)$ is a linear map. Hence, if $f_1, \dots, f_k$ is a sequence of length $k \ge 0$ of $n - 1$ times differentiable functions and $c_1, \dots, c_k$ is a sequence of real numbers, then $c_1f_1 + \cdots + c_kf_k$ is $n - 1$ times differentiable and for every $t \in I'$
   $$
   \begin{aligned}
   &\Phi_{c_1f_1 + \cdots + c_kf_k}(t) \\
   &\quad = c_1\Phi_{f_1}(t) + \cdots \\
   &\qquad + c_k\Phi_{f_k}(t).
   \end{aligned}
   $$
2. (Zero if dependent) If $f_1, \dots, f_n$ is a sequence of $n - 1$ times differentiable functions $I' \to \mathbb{R}$ that is linearly dependent in $\mathbb{R}^{I'}$, then $\operatorname{Wr}(f_1, \dots, f_n)(t) = 0$ for every $t \in I'$.
3. (Abel's formula) Let $I$ be an interval, let $a_0, \dots, a_{n-1} : I \to \mathbb{R}$ be continuous functions, and let $f_1, \dots, f_n$ be solutions on $I$ of the homogeneous equation $y^{(n)} + a_{n-1}(t)y^{(n-1)} + \cdots + a_0(t)y = 0$. Writing $\operatorname{Wr} = \operatorname{Wr}(f_1, \dots, f_n)$, the following hold.
   - (i) The matrix-valued function $X : I \to M_{n \times n}$ whose value at $t$ is the matrix with $k$th column $\Phi_{f_k}(t)$ is a matrix solution of $x' = C(t)x$, where $C$ is the companion matrix of this equation, and $\operatorname{Wr} = \det X$. For every $t \in I$, $\operatorname{tr} C(t) = -a_{n-1}(t)$.
   - (ii) $\operatorname{Wr}$ is a differentiable function and $\operatorname{Wr}'(t) = -a_{n-1}(t)\operatorname{Wr}(t)$ for every $t \in I$.
   - (iii) For all $t$, $s \in I$,
     $$
     \begin{aligned}
     &\operatorname{Wr}(t) = \operatorname{Wr}(s) \\
     &\quad \cdot \exp\Bigl(-\int_s^t a_{n-1}\Bigr).
     \end{aligned}
     $$
     Hence either $\operatorname{Wr}(t) = 0$ for every $t \in I$, or $\operatorname{Wr}(t) \ne 0$ for every $t \in I$. If $a_{n-1}$ is the constant function with value $0$, then $\operatorname{Wr}$ is a constant function.
4. (Test for solutions) In the setting of (3), the following four conditions are equivalent. (a) $f_1, \dots, f_n$ is a basis of the solution space $\mathcal{N}$. (b) $f_1, \dots, f_n$ are linearly independent. (c) $\operatorname{Wr}(t) \ne 0$ for some $t \in I$. (d) $\operatorname{Wr}(t) \ne 0$ for every $t \in I$.
5. (Small $n$) If $n = 1$, then $\operatorname{Wr}(f_1) = f_1$. If $n = 2$ and $f_1$, $f_2$ are differentiable functions, then for every $t$
   $$
   \begin{aligned}
   &\operatorname{Wr}(f_1, f_2)(t) \\
   &\quad = f_1(t)f_2'(t) \\
   &\qquad - f_1'(t)f_2(t).
   \end{aligned}
   $$
:::

## 직관

해 공간에서 $n$개의 해가 기저인지는 [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 (4)에 의해 한 시각 $t$에서 $n$개의 벡터 $\Phi_{f_1}(t), \dots, \Phi_{f_n}(t)$가 $\mathbb{R}^n$의 기저인지로 판정됩니다. $\mathbb{R}^n$의 $n$개의 벡터가 기저인지는 그것들을 열로 늘어놓은 행렬의 행렬식이 $0$이 아닌지로 판정됩니다. 론스키안은 이 행렬식을 시각마다 적은 함수입니다. 그래서 $n$개의 해에 대해서는 "론스키안이 한 점에서 $0$이 아니다"가 "기저이다"와 같습니다((4)).

해들의 론스키안은 아무 함수가 아니라 1계 선형 방정식 $w' = -a_{n-1}(t)w$를 따릅니다((3)). 그 해는 $0$이 되는 점이 하나도 없거나 늘 $0$이므로, 한 시각에서 $0$이 아니면 모든 시각에서 $0$이 아닙니다. 한 시각의 값과 계수 $a_{n-1}$만 알면 론스키안의 모든 값을 해를 구하지 않고도 압니다.

해가 아닌 함수에서는 사정이 다릅니다. 일차종속이면 론스키안이 늘 $0$이지만((2)), 거꾸로 론스키안이 늘 $0$이어도 일차독립일 수 있습니다(아래 반례). 함수들이 계수가 연속인 같은 $n$계 동차 방정식의 $n$개의 해이면 (2)의 반대 방향이 성립하고, 그것이 (4)입니다.

## 증명

:::idea
(1)은 고계 도함수의 합과 상수배 규칙이다. (2)는 일차결합이 $0$이면 그 열들의 일차결합이 $0$이 되어 행렬식이 $0$이라는 것이다. (3)과 (4)는 해들을 열로 한 행렬이 동반행렬의 연립 방정식의 행렬해라는 것을 보고, [[liouville-formula|리우빌 공식]]과 [[fundamental-matrix|기본해 행렬]]의 판정을 쓴다. 동반행렬의 대각합이 $-a_{n-1}$이다.
:::

:::hint
동반행렬의 대각성분은 $j < n$이면 $(j, j)$ 성분이 $0$이고, $(n, n)$ 성분만 $-a_{n-1}(t)$입니다. $n = 1$이면 성분이 $-a_0(t)$ 하나뿐인데, 이때도 $a_{n-1} = a_0$입니다.
:::

:::proof
"고계 (n)"은 [[higher-derivative|고계 도함수]]의 번호, "행렬값 (n)"은 [[matrix-valued-functions|행렬값 함수]]의 번호, "합 (n)"은 [[finite-sum-of-vectors|벡터의 유한 합]]의 번호이다.

**(1).** 그 집합을 $E$라 하자. 값이 $0$인 상수함수 $o$는 [[derivative]]의 (1)에 의해 미분가능하고 $o' = o$이므로, 고계 (9)에 의해 무한 번 미분가능하고 모든 $k$에서 $o^{(k)} = o$이다. 특히 $o \in E$이다. $f$, $g \in E$이고 $\lambda$가 실수이면 고계 (6)에 의해 $f + g$와 $\lambda f$는 $n - 1$번 미분가능하고 $k \le n - 1$에서 $(f + g)^{(k)} = f^{(k)} + g^{(k)}$, $(\lambda f)^{(k)} = \lambda f^{(k)}$이다. 따라서 $E$는 [[subspace|부분공간]]이고(S1–S3), $\Phi_{f + g}(t)$와 $\Phi_f(t) + \Phi_g(t)$, $\Phi_{\lambda f}(t)$와 $\lambda\Phi_f(t)$는 자리마다 같다. 그러므로 $h$를 $\Phi_h(t)$로 보내는 함수 $E \to \mathbb{R}^n$은 선형사상이다. $E$는 부분공간이므로 [[finite-sum-of-vectors|벡터의 유한 합]]의 (H1)에 의해 $c_1f_1 + \cdots + c_kf_k \in E$이고, 마지막 등식은 [[linear-map|선형사상]]의 (T5)이다.

**(2).** 일차종속이므로 길이 $n$인 실수의 열 $\alpha_1, \dots, \alpha_n$이 있어 $\alpha_1f_1 + \cdots + \alpha_nf_n$이 $\mathbb{R}^{I'}$의 영벡터 $o$이고 어떤 $\alpha_k \ne 0$이다. $t \in I'$이라 하고 $M$을 $k$번째 열이 $\Phi_{f_k}(t)$인 행렬이라 하자. (1)에 의해 $\alpha_1\Phi_{f_1}(t) + \cdots + \alpha_n\Phi_{f_n}(t) = \Phi_o(t)$이고, (1)의 증명에서 본 대로 $o^{(k)} = o$이므로 $\Phi_o(t) = 0_{\mathbb{R}^n}$이다. $\alpha = (\alpha_1, \dots, \alpha_n) \in \mathbb{R}^n$이라 하면 [[matrix-vector-product|행렬과 벡터의 곱]]의 정의에 의해 $M\alpha$는 이 일차결합이므로 $M\alpha = 0_{\mathbb{R}^n}$이고 $\alpha \ne 0_{\mathbb{R}^n}$이다. [[determinant-and-invertibility|행렬식과 가역성]]의 (3)의 (b)에 의해 $\det M = 0$이다. 곧 $\operatorname{Wr}(f_1, \dots, f_n)(t) = 0$이다.

**(3).** (i) [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 (2)에 의해 모든 $k$에서 $\Phi_{f_k} \in S_C$, 곧 $\Phi_{f_k}$는 $I$ 위에서 $x' = C(t)x$의 해이다. 행렬값 (4)의 (iii)에 의해 $k$번째 열 함수가 $\Phi_{f_k}$인 행렬값 함수 $X$가 하나 있고, 그것이 진술의 $X$이다. [[fundamental-matrix|기본해 행렬]]의 (1)에 의해 $X$는 행렬해이다. 정의에 의해 모든 $t$에서 $\operatorname{Wr}(t) = \det X(t)$이다.

동반행렬 $C(t)$의 $(j, j)$ 성분은 $j < n$이면 $0$이고(대각선 바로 위의 $(j, j + 1)$ 성분만 $1$이다), $j = n$이면 $-a_{n-1}(t)$이다. [[trace|대각합]]의 정의는 길이 $n$인 열 $c_{1,1}(t), \dots, c_{n,n}(t)$의 합이고, $n$번째 항을 뺀 항이 모두 $0$이므로 합 (H7)에 의해 $\operatorname{tr} C(t) = -a_{n-1}(t)$이다. $n = 1$이어도 같다.

(ii) [[liouville-formula|리우빌 공식]]의 (2)를 $A = C$, 행렬해 $X$에 쓰면 $\det X = \operatorname{Wr}$는 미분가능한 함수이고 $\operatorname{Wr}'(t) = \operatorname{tr} C(t)\operatorname{Wr}(t) = -a_{n-1}(t)\operatorname{Wr}(t)$이다.

(iii) 리우빌 공식의 (3)에 의해 $\operatorname{Wr}(t) = \operatorname{Wr}(s)\exp\bigl(\int_s^t \operatorname{tr} C\bigr)$이다. $\operatorname{tr} C = (-1)a_{n-1}$이고 $a_{n-1}$은 $s$와 $t$ 사이에서 적분가능하므로([[liouville-formula|리우빌 공식]]의 (1)) [[linearity-of-the-integral|적분의 선형성]]의 (6)에 의해 $\int_s^t \operatorname{tr} C = -\int_s^t a_{n-1}$이다. 리우빌 공식의 (4)에 의해 $\det X$는 늘 $0$이거나 $0$이 되는 점이 없다. $a_{n-1}$이 값이 $0$인 상수함수이면 모든 $t$에서 $\operatorname{tr} C(t) = 0$이므로 같은 (4)에 의해 $\operatorname{Wr}$는 상수함수이다.

**(4).** [[fundamental-matrix|기본해 행렬]]의 (2)에 의해, 행렬해 $X$가 기본해 행렬인 것, 곧 열 함수 $\Phi_{f_1}, \dots, \Phi_{f_n}$이 $S_C$에서 일차독립인 것은 정확히 (c)일 때이고, 또 정확히 (d)일 때이다. 해 공간의 (2)에 의해 $\Phi : \mathcal{N} \to S_C$는 동형사상이므로, 해 공간의 (4)의 (i)의 증명과 같이 [[isomorphism-and-bases|동형사상과 기저]]의 (1)을 $\Phi$와 $\Phi^{-1}$에 쓰면 $\Phi_{f_1}, \dots, \Phi_{f_n}$이 일차독립인 것은 정확히 (b)일 때이다. 해 공간의 (4)의 (iii)에 의해 (a)와 (b)는 같다.

**(5).** $n = 1$이면 $\Phi_{f_1}(t) = f_1(t)e_1$이므로 행렬은 성분 $f_1(t)$ 하나인 $1 \times 1$ 행렬이고, [[determinant|행렬식]]의 (2)에 의해 그 행렬식은 $f_1(t)$이다. $n = 2$이면 $f_k$는 $1$번 미분가능, 곧 미분가능한 함수이고(고계 (1)) 행렬의 성분은 $a_{1,k} = f_k(t)$, $a_{2,k} = f_k'(t)$이다. 행렬식의 (4)에 의해 $\det = a_{1,1}a_{2,2} - a_{2,1}a_{1,2} = f_1(t)f_2'(t) - f_1'(t)f_2(t)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$y''' - y'' = 0$의 해 $1$, $t$, $\exp$]
$I = \mathbb{R}$, $n = 3$이고 계수가 $a_2(t) = -1$, $a_1(t) = a_0(t) = 0$인 동차 방정식입니다. 값이 $1$인 상수함수, $t$, $\exp$는 모두 해입니다. 앞의 둘은 이계도함수와 삼계도함수가 $0$이고, $\exp$는 [[higher-derivative|고계 도함수]]의 (9)에 의해 모든 계의 도함수가 $\exp$이므로 $\exp''' - \exp'' = 0$입니다.

론스키안의 행렬은
$$
\begin{pmatrix}
1 & t & \exp(t) \\
0 & 1 & \exp(t) \\
0 & 0 & \exp(t)
\end{pmatrix}
$$
이고, [[determinant|행렬식]]의 (4)의 $3 \times 3$ 공식에서 첫째 열의 $0$ 두 개가 둘째·셋째 항을 지우므로 $\operatorname{Wr}(t) = 1 \cdot (1 \cdot \exp(t) - 0 \cdot \exp(t)) = \exp(t)$입니다. $\exp$의 값은 $0$이 아니므로 (4)에 의해 세 해는 해 공간의 기저입니다.

아벨 공식으로도 같은 답이 나옵니다. $a_2$가 값이 $-1$인 상수함수이므로 $-\int_0^t a_2 = t$이고, $\operatorname{Wr}(0) = \exp(0) = 1$이므로 (3)의 (iii)은 $\operatorname{Wr}(t) = \exp(t)$를 줍니다.
:::

:::counterexample[$t^2$과 $t|t|$]
$\mathbb{R}$ 위의 함수 $f_1(t) = t^2$과 $f_2(t) = t|t|$를 봅니다($n = 2$). $f_1$은 미분가능하고 $f_1'(t) = 2t$입니다([[derivative-of-power|거듭제곱 함수의 미분]]).

$f_2$도 미분가능하고 $f_2'(t) = 2|t|$입니다. $c \ne 0$이면 [[derivative]]의 (3)에 의해 절댓값 함수가 $c$에서 미분가능하고 미분계수가 $0 < c$일 때 $1$, $c < 0$일 때 $-1$이므로, 곱의 법칙([[derivative-rules|미분법]]의 (4))으로 $f_2'(c) = c \cdot (\pm 1) + 1 \cdot |c| = 2|c|$입니다. 부호는 $c$의 부호입니다. $c = 0$에서는 $x \ne 0$일 때 차분몫이 $\frac{f_2(x) - f_2(0)}{x - 0} = |x|$이고, 양수 $\varepsilon$마다 $\delta = \varepsilon$으로 두면 $0 < |x| < \delta$에서 $\bigl||x| - 0\bigr| < \varepsilon$이므로 $x \to 0$일 때 차분몫의 극한은 $0$입니다. 곧 $f_2'(0) = 0 = 2|0|$입니다.

(5)에 의해
$$
\begin{aligned}
&\operatorname{Wr}(f_1, f_2)(t) \\
&\quad = t^2 \cdot 2|t| - 2t \cdot t|t| = 0
\end{aligned}
$$
이 모든 $t$에서 성립합니다. 그런데 $\alpha t^2 + \beta t|t|$가 모든 $t$에서 $0$이면 $t = 1$에서 $\alpha + \beta = 0$, $t = -1$에서 $\alpha - \beta = 0$이므로 $\alpha = \beta = 0$입니다. 두 함수는 일차독립입니다. (2)의 반대 방향은 늘 성립하지는 않습니다. (4)에 의해 두 함수는 $\mathbb{R}$ 위에서 계수가 연속인 같은 2계 동차 방정식의 해일 수 없습니다.
:::

## 확인 질문

:::check[$\operatorname{Wr}(1, t, t^2)$은 무엇인가?]
$\mathbb{R}$ 위에서 $n = 3$이고, 세 함수의 $\Phi$는 $(1, 0, 0)$, $(t, 1, 0)$, $(t^2, 2t, 2)$입니다. 행렬은 대각선 아래가 모두 $0$이고 대각성분이 $1$, $1$, $2$이므로, [[determinant|행렬식]]의 (4)의 공식에서 첫째 항만 남아 $\operatorname{Wr}(1, t, t^2)(t) = 1 \cdot (1 \cdot 2 - 0 \cdot 2t) = 2$입니다. 모든 $t$에서 $0$이 아니므로 (2)의 대우에 의해 세 함수는 일차독립입니다.
:::

:::check[$y'' - 6t^{-2}y = 0$의 해 $t^3$과 $t^{-2}$의 론스키안은 왜 상수인가?]
이 방정식은 $\mathbb{R}_{>0}$ 위에서 $a_1$이 값이 $0$인 상수함수이므로 (3)의 (iii)에 의해 두 해의 론스키안은 상수함수입니다. 직접 계산하면 (5)와 [[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii), (4)의 (ii), (1)에 의해 $t^3 \cdot (-2t^{-3}) - 3t^2 \cdot t^{-2} = -2t^0 - 3t^0 = -5$입니다. $0$이 아니므로 (4)에 의해 두 해는 해 공간의 기저입니다.
:::
