---
title: 상수계수 선형 방정식과 특성다항식
title_en: Linear Equations with Constant Coefficients and the Characteristic Polynomial
aliases: [상수계수 선형 방정식, 상수계수 선형 미분방정식, 방정식의 특성다항식, 특성방정식, 미분 사상, 무한 번 미분가능한 함수의 공간, linear equation with constant coefficients, constant-coefficient linear ODE, characteristic polynomial of an equation, characteristic equation, differentiation map]
kind: definition
field: ordinary-differential-equations
msc: ["34A30"]
level: undergrad
summary: "계수가 모두 상수인 n계 선형 방정식을 상수계수 선형 방정식이라 하고, 그 계수로 만든 차수 n 인 모닉 다항식을 방정식의 특성다항식이라 한다. 구간 위에서 무한 번 미분가능한 실함수 전체의 공간 𝒴_I 와 미분 사상 𝖣 를 두면, 오른쪽이 𝒴_I 에 드는 방정식의 해는 모두 𝒴_I 에 들고 해인 것은 특성다항식 f 에 𝖣 를 대입한 f(𝖣) 로 판정되며, 동차 방정식의 해 공간은 Ker f(𝖣) 이다. 지수함수를 곱하면 𝖣 − c 가 𝖣 로 바뀌는 식, 서로소인 인수로 해 공간을 쪼개는 것, 동반행렬의 특성다항식이 (−1)ⁿ f 라는 것도 보인다."
requires: [mathematical-induction, real-number-arithmetic, interval, real-valued-function, real-function-space, vector-space, subspace, linear-map, linear-maps-form-a-vector-space, isomorphism, kernel-and-range, finite-sums-in-a-ring, ring-examples, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, polynomials-and-polynomial-functions, power-of-linear-map, polynomial-of-linear-map, coprime-polynomials-and-bezout, kernel-decomposition, derivative, derivative-rules, chain-rule, derivative-of-power, power-function-is-continuous, higher-derivative, exponential-function, cosine-and-sine, derivatives-of-cosine-and-sine, matrix, minor-matrix, determinant, determinant-of-triangular-matrix, characteristic-polynomial, complex-field, complex-roots-of-characteristic-polynomial, eigenvalue-and-eigenvector, factorization-of-real-polynomials, linear-equation-of-order-n, solution-space-of-order-n-equation]
sources:
  - ref: lebl-diffyqs
    loc: "2.2절 Constant-coefficient second-order linear ODEs, 2.2.1소절 Solving constant-coefficient equations, 첫 문단과 식 (2.3) 뒤의 문단 (pp.84–85); 2.3절 Higher-order linear ODEs, 2.3.2소절 Constant-coefficient higher-order ODEs, 첫 문단과 Example 2.3.3 (pp.92–93); 2.1절 operator 문단 (p.80); 부록 A.1 (p.392), A.4 (p.424)"
    checked: original
    note: "출처 2.2.1소절(p.84)은 상수계수를 'the functions in front of y″, y′, and y are constants; they do not depend on x' 라고 설명하고, 식 (2.3) ay″ + by′ + cy = 0 에 y = e^{rx} 를 넣어 e^{rx} 로 나눈 식 ar² + br + c = 0 을 'the so-called characteristic equation of the ODE' 라 부른다(pp.84–85). 2.3.2소절(p.92)은 n계에서도 'the song and dance is exactly the same' 이라 하고 Example 2.3.3(pp.92–93)에서 y‴ − 3y″ − y′ + 3y = 0 에 같은 대입으로 r³ − 3r² − r + 3 = 0 을 얻는다. 출처는 특성방정식을 식으로 쓰고 다항식에는 이름을 붙이지 않는다(줄바꿈을 이은 본문 텍스트와 LaTeX 원본에서 'characteristic polynomial' 은 0건이고 'characteristic equation' 은 본문 20건, 색인 1건이다). 2.1절(p.80)은 Ly = y″ + py′ + qy 로 정한 연산자 L 의 선형성으로 중첩을 다시 증명하지만, 미분 하나를 사상으로 두고 다항식을 대입하지는 않는다. 부록 A.4(p.424)는 선형 미분방정식의 해를 구하는 것을 선형 미분 연산자의 핵을 기술하고 그 기저를 찾는 일이라 적고, A.1(p.392)은 선형 미분 연산자가 ℝⁿ 이 아닌 무한차원 함수 공간 위의 선형사상이라 적는다. (2)의 (iii)의 해 공간 = Ker f(𝖣) 와 무한차원인 𝒴_I 위의 사상이 같은 관점이다. 이 항목은 맨 앞 계수가 1 인 방정식만 다루고(출처의 a ≠ 0 인 (2.3)은 a 로 나누면 이 꼴이 된다), 계수로 만든 모닉 다항식을 '방정식의 특성다항식'이라 하며, (3)의 (iv)의 f(𝖣)E_c = f(c)E_c 가 출처의 대입 계산을 진술한 것이다. 예시 '$y''' - 7y' + 6y = 0$의 지수함수 해와 동반행렬'은 출처 Example 2.3.3 과 같은 발상(3계 방정식의 특성방정식의 세 실근을 찾아 지수함수 해를 얻는다)이다. 확인 질문 '$y'' - 5y' + 6y = 0$에서 $E_c$가 해인 $c$는 무엇인가?' 는 출처 2.2.1소절 첫 예 y″ − 6y′ + 8y = 0 (p.84)과 같은 발상이다."
  - ref: teschl-ode-dynamical-systems
    loc: "3.3절 Linear autonomous equations of order n, 식 (3.49)–(3.52) (p.74)"
    checked: original
    note: "출처는 (3.49)(p.74) x^{(n)} + c_{n−1}x^{(n−1)} + ⋯ + c₀x = 0 의 해 공간이 n 차원이라 하고, 연립 방정식의 행렬 (3.51)을 적은 뒤 'The characteristic polynomial can be computed by performing the Laplace expansion with respect to the last row' 라고만 하며 (3.52) χ_A(z) = det(zI − A) = zⁿ + c_{n−1}z^{n−1} + ⋯ + c₁z + c₀ 을 적는다. 출처의 특성다항식은 det(zI − A) 이고 이 사이트의 행렬의 특성다항식 p_A 는 det(A − xIₙ) 이므로 (5)의 (i)에는 부호 (−1)ⁿ 이 붙는다. (5)의 증명은 출처가 말하는 마지막 행 전개가 아니라 첫째 열 전개와 n 에 대한 귀납으로 썼다(이 사이트의 행렬식 항목이 첫째 열 전개로 정의되어 있다). 출처는 상수 c_j 를 실수나 복소수로 두고, 이 항목은 실수만 다룬다. 출처 Problem 3.22(p.80)는 2계에서 ẍ + c₁ẋ + c₀x = (d/dt − α₂)(d/dt − α₁)x 로 인수분해해 Theorem 3.7 과 Lemma 3.8 을 증명하고 n계로 넓히라고 한다. 다항식에 미분을 대입해 인수마다 다루는 이 항목의 길은 그 연습문제와 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(diffyqs p.80 연산자 L 원문 대조, det(C_f − xI) = (−1)ⁿf(x) 를 n ≤ 4 에서 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이고 $I$는 [[interval|구간]]이다. 실함수, 그 합·곱·상수배·상수함수·같음·제한은 [[real-valued-function]]의 것이고, $\mathbb{R}^I$와 그 덧셈·스칼라배는 [[real-function-space|실숫값 함수의 공간]]의 것이며, 부분공간, 선형사상, 동형사상, $\operatorname{Ker}$는 [[subspace]], [[linear-map]], [[isomorphism]], [[kernel-and-range]]의 것이다. $L(V, V)$와 그 덧셈·스칼라배, 항등함수 $i_V$, 거듭제곱 $T^k$, 다항식 $f \in \mathbb{R}[X]$를 대입한 것 $f(T)$는 [[linear-maps-form-a-vector-space|선형사상의 공간]], [[power-of-linear-map|선형사상과 행렬의 거듭제곱]], [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이다. 다항식환 $\mathbb{R}[X]$, 계수 $\operatorname{coef}_k$, 상수 다항식과 읽는 약속, 나누어떨어짐은 [[polynomial-ring|다항식환]]의 것이고, 차수와 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, 실수 $x$를 대입한 값 $f(x)$는 [[evaluation-homomorphism|대입 준동형]]의 것이다. 다항식이 서로소라는 것은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 뜻이고, 다항식의 복소수 근은 [[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 것이다. $k$번 미분가능, 무한 번 미분가능, $k$계 도함수 $u^{(k)}$는 [[higher-derivative|고계 도함수]]의 것이고, $\exp$는 [[exponential-function|지수함수]], $\cos$와 $\sin$은 [[cosine-and-sine|코사인과 사인]], $p_j$는 [[power-function-is-continuous]]의 (1)의 것($p_j(x) = x^j$)이다. $n$계 선형 방정식, 그 계수·오른쪽·동차·해, 동반행렬은 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 것이고, 해 공간은 [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 것이다. 행렬의 특성다항식 $p_A$와 그 복소수 근은 [[characteristic-polynomial|특성다항식]]과 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 것이다.

**상수계수 선형 방정식.** $a_0, \dots, a_{n-1}$이 $0$부터 번호가 붙은 $n$개의 실수이고 $g : I \to \mathbb{R}$가 연속함수라 하자. $k$번째 계수가 $I$ 위의 값이 $a_k$인 상수함수인 $n$계 선형 방정식
$$
\begin{aligned}
&y^{(n)} + a_{n-1}y^{(n-1)} + \cdots \\
&\quad + a_1y' + a_0y = g(t)
\end{aligned}
$$
을 **상수계수 선형 방정식**(linear equation with constant coefficients)이라 한다. 상수함수는 연속이므로 이것은 $n$계 선형 방정식이다. 다항식
$$
\begin{aligned}
f &= X^n + a_{n-1}X^{n-1} + \cdots \\
&\quad + a_1X + a_0
\end{aligned}
$$
을 이 방정식의 **특성다항식**(characteristic polynomial)이라 한다. 곧 $f$는 $\operatorname{coef}_n(f) = 1$이고 $0 \le k \le n - 1$에서 $\operatorname{coef}_k(f) = a_k$이며 $k > n$에서 $\operatorname{coef}_k(f) = 0$인 $\mathbb{R}[X]$의 원소이다. 이 이름은 늘 "방정식의 특성다항식"으로 쓰고 기호를 두지 않는다. 실수 $c$에 대한 식 $f(c) = 0$을 방정식의 **특성방정식**(characteristic equation)이라 하기도 한다. 거꾸로 차수가 $n$인 모닉 다항식 $f \in \mathbb{R}[X]$가 주어지면, $a_k = \operatorname{coef}_k(f)$로 정한 $I$ 위의 동차 상수계수 선형 방정식을 **$I$ 위의 $f$의 방정식**이라 한다. 그 특성다항식은 $f$이다.

**무한 번 미분가능한 함수의 공간과 미분 사상.** $I$ 위에서 무한 번 미분가능한 실함수 전체의 집합을 $\mathcal{Y}_I$로 쓴다. 아래 (1)의 (ii)와 (iii)에 의해 $\mathcal{Y}_I$는 $\mathbb{R}^I$의 부분공간이고, $u \in \mathcal{Y}_I$이면 $u' \in \mathcal{Y}_I$이다. $u \in \mathcal{Y}_I$를 $u'$으로 보내는 함수 $\mathcal{Y}_I \to \mathcal{Y}_I$를 $\mathsf{D}$로 쓰고 **미분 사상**(differentiation map)이라 한다. $\mathsf{D}$는 구간 $I$에 따라 다르고, 어느 구간의 것인지는 문맥으로 정해진다. 아래에서 $i_{\mathcal{Y}_I}$는 $\mathcal{Y}_I$ 위의 항등함수이다.

**몇 가지 함수.** 실수 $c$에 대하여 $t \in I$에서의 값이 $\exp(ct)$인 함수 $I \to \mathbb{R}$를 $E_c$로 쓰고, 실수 $b$에 대하여 $t \in I$에서의 값이 각각 $\cos(bt)$, $\sin(bt)$인 함수 $I \to \mathbb{R}$를 $\cos_b$, $\sin_b$로 쓴다. $0$ 이상인 정수 $j$에 대하여 $p_j|_I$는 $t \in I$에서의 값이 $t^j$인 함수이다. 이 기호들도 $I$에 따라 다르다.

다음이 성립한다. 아래에서 $u$, $v$는 $I$ 위의 실함수이고, $c$, $a$, $b$는 실수이며, $k$는 $0$ 이상인 정수이다.

1. (무한 번 미분가능한 함수의 공간)
   - (i) $q$가 $0$ 이상인 정수일 때, $u$가 $k + q$번 미분가능한 것은 정확히 $u$가 $k$번 미분가능하고 $u^{(k)}$가 $q$번 미분가능할 때이다. 이때 $0 \le l \le q$인 모든 정수 $l$에서 $(u^{(k)})^{(l)} = u^{(k+l)}$이다. 따라서 $u \in \mathcal{Y}_I$이면 $u^{(k)} \in \mathcal{Y}_I$이다.
   - (ii) $\mathcal{Y}_I$는 $\mathbb{R}^I$의 부분공간이고 상수함수를 모두 품는다. $u, v \in \mathcal{Y}_I$이면 곱 $uv$도 $\mathcal{Y}_I$에 들고 $(uv)' = uv' + u'v$이다.
   - (iii) $u \in \mathcal{Y}_I$이면 $u' \in \mathcal{Y}_I$이다. $\mathsf{D}$는 $L(\mathcal{Y}_I, \mathcal{Y}_I)$의 원소이고, $u \in \mathcal{Y}_I$이면 $\mathsf{D}^k u = u^{(k)}$이다.
   - (iv) $p_0|_I$는 값이 $1$인 상수함수이고, 모든 $j \ge 0$에서 $p_j|_I \in \mathcal{Y}_I$이며 $\mathsf{D}(p_0|_I) = o$이고 $j \ge 1$이면 $\mathsf{D}(p_j|_I) = j\,p_{j-1}|_I$이다. 여기서 $o$는 값이 $0$인 상수함수이다.
   - (v) $E_c \in \mathcal{Y}_I$이고 $\mathsf{D}E_c = cE_c$이다. $E_0$은 값이 $1$인 상수함수이고, $E_cE_{-c} = E_0$이며, 모든 $t \in I$에서 $E_c(t) > 0$이다.
   - (vi) $\cos_b, \sin_b \in \mathcal{Y}_I$이고 $\mathsf{D}\cos_b = -b\sin_b$, $\mathsf{D}\sin_b = b\cos_b$이며, $\cos_b\cos_b + \sin_b\sin_b = E_0$이다.
2. (해와 $f(\mathsf{D})$) $a_0, \dots, a_{n-1}$, $g$, $f$가 위와 같다고 하자.
   - (i) $g \in \mathcal{Y}_I$이면 $I$ 위의 상수계수 선형 방정식의 해는 모두 $\mathcal{Y}_I$에 든다.
   - (ii) $u \in \mathcal{Y}_I$이면 $f(\mathsf{D})u = \mathsf{D}^n u + a_{n-1}\mathsf{D}^{n-1}u + \cdots + a_0u$이고, 모든 $t \in I$에서
     $$
     \begin{aligned}
     &\bigl(f(\mathsf{D})u\bigr)(t) \\
     &\quad = u^{(n)}(t) + a_{n-1}u^{(n-1)}(t) \\
     &\qquad + \cdots + a_0u(t)
     \end{aligned}
     $$
     이다. 따라서 $g \in \mathcal{Y}_I$일 때 $u \in \mathcal{Y}_I$가 $I$ 위에서 방정식의 해인 것은 정확히 $f(\mathsf{D})u = g$일 때이다.
   - (iii) $I$ 위의 동차 방정식의 해 공간 $\mathcal{N}$은 $\operatorname{Ker} f(\mathsf{D})$와 같은 집합이고, $\dim \mathcal{N} = n$이다. $y \in \mathcal{N}$이면 $y' \in \mathcal{N}$이다.
3. (지수함수를 곱하기) $u \in \mathcal{Y}_I$라 하자.
   - (i) $(\mathsf{D} - c\,i_{\mathcal{Y}_I})(E_cu) = E_c\,\mathsf{D}u$이고, 따라서 $(\mathsf{D} - c\,i_{\mathcal{Y}_I})^k(E_cu) = E_c\,\mathsf{D}^ku$이다.
   - (ii) $h = (X - a)^2 + b^2$이고 $S = \mathsf{D}^2 + b^2 i_{\mathcal{Y}_I}$라 하면 $h(\mathsf{D}) = (\mathsf{D} - a\,i_{\mathcal{Y}_I})^2 + b^2 i_{\mathcal{Y}_I}$이고, $(h^k)(\mathsf{D})(E_au) = E_a\,S^ku$이다.
   - (iii) $u$를 $E_cu$로 보내는 함수 $\mathcal{Y}_I \to \mathcal{Y}_I$는 동형사상이고, 그 역함수는 $u$를 $E_{-c}u$로 보내는 함수이다.
   - (iv) 차수가 $n$인 모닉 다항식 $f$에 대하여 $f(\mathsf{D})E_c = f(c)\,E_c$이다. 따라서 $E_c$가 $I$ 위의 $f$의 방정식의 해인 것은 정확히 $f(c) = 0$일 때이다.
4. (서로소인 인수로 쪼개기) $s$가 자연수이고 $f_1, \dots, f_s$가 차수가 $1$ 이상인 모닉 다항식의 열로서 $i \ne j$이면 $f_i$와 $f_j$가 서로소라 하자. $f = f_1 \cdots f_s$이고 $K_j = \operatorname{Ker} f_j(\mathsf{D})$라 하자. 그러면 $f$는 차수가 $\deg f_1 + \cdots + \deg f_s$인 모닉 다항식이고, $K_j$는 $I$ 위의 $f_j$의 방정식의 해 공간이며 $\dim K_j = \deg f_j$이다. 부분공간들 $K_1, \dots, K_s$는 일차독립이고 $K_1 + \cdots + K_s = \operatorname{Ker} f(\mathsf{D})$이다.
5. (동반행렬) $a_0, \dots, a_{n-1}$과 $f$가 위와 같다고 하자. $j < n$인 $j$번째 행은 $(j, j + 1)$ 성분만 $1$이고 나머지 성분이 $0$이며, $n$번째 행의 $(n, k)$ 성분이 $-a_{k-1}$인 $n \times n$ 행렬을 $C_f$로 쓴다. 상수계수 선형 방정식의 동반행렬은 모든 $t \in I$에서 값이 $C_f$인 상수 행렬값 함수이다.
   - (i) 모든 실수 $x$에서 $\det(C_f - xI_n) = (-1)^n f(x)$이다. 곧 $p_{C_f}(x) = (-1)^n f(x)$이다.
   - (ii) 복소수 $z$가 $C_f$의 특성다항식의 복소수 근인 것은 정확히 $z$가 $f$의 복소수 근일 때이다.
   - (iii) 실수 $\lambda$가 $C_f$의 고윳값인 것은 정확히 $f(\lambda) = 0$일 때이다.
:::

:::english
$n$ is a natural number and $I$ is an interval. Real functions with their sums, products, scalar multiples, constants, equality and restrictions, the space $\mathbb{R}^I$, subspaces, linear maps, isomorphisms and $\operatorname{Ker}$ are those of the corresponding entries. $L(V, V)$, the identity $i_V$, powers $T^k$ and the map $f(T)$ obtained by evaluating $f \in \mathbb{R}[X]$ at $T$ are those of the entries on spaces of linear maps, powers of linear maps and polynomials of linear maps. The polynomial ring $\mathbb{R}[X]$, coefficients $\operatorname{coef}_k$, divisibility, degree, monic polynomials, the value $f(x)$ at a real number $x$, coprime polynomials and complex roots of a polynomial are those of the corresponding entries. $k$ times differentiable, infinitely differentiable and the $k$th derivative $u^{(k)}$ are those of the entry on higher derivatives; $\exp$, $\cos$, $\sin$ and $p_j(x) = x^j$ are the usual ones. Linear equations of order $n$ with their coefficients, right-hand sides, homogeneity, solutions and companion matrices, and solution spaces, are those of the entries on linear equations of order $n$. The characteristic polynomial $p_A$ of a matrix and its complex roots are those of the corresponding entries.

**Linear equations with constant coefficients.** Let $a_0, \dots, a_{n-1}$ be $n$ real numbers indexed from $0$ and let $g : I \to \mathbb{R}$ be continuous. The linear equation of order $n$ whose $k$th coefficient is the constant function on $I$ with value $a_k$,
$$
\begin{aligned}
&y^{(n)} + a_{n-1}y^{(n-1)} + \cdots \\
&\quad + a_1y' + a_0y = g(t),
\end{aligned}
$$
is called a **linear equation with constant coefficients**. The polynomial
$$
\begin{aligned}
f &= X^n + a_{n-1}X^{n-1} + \cdots \\
&\quad + a_1X + a_0
\end{aligned}
$$
is called the **characteristic polynomial** of the equation; it is always referred to as "the characteristic polynomial of the equation" and gets no symbol. For a real number $c$, the equation $f(c) = 0$ is also called the **characteristic equation**. Conversely, for a monic polynomial $f \in \mathbb{R}[X]$ of degree $n$, the homogeneous equation on $I$ with constant coefficients $a_k = \operatorname{coef}_k(f)$ is called **the equation of $f$ on $I$**; its characteristic polynomial is $f$.

**The space of infinitely differentiable functions and the differentiation map.** The set of infinitely differentiable real functions on $I$ is written $\mathcal{Y}_I$. By (1)(ii) and (iii) below, $\mathcal{Y}_I$ is a subspace of $\mathbb{R}^I$ and $u' \in \mathcal{Y}_I$ whenever $u \in \mathcal{Y}_I$. The function $\mathcal{Y}_I \to \mathcal{Y}_I$ sending $u$ to $u'$ is written $\mathsf{D}$ and called the **differentiation map**. It depends on $I$, which is fixed by the context. Below, $i_{\mathcal{Y}_I}$ is the identity of $\mathcal{Y}_I$.

**Some functions.** For a real number $c$, $E_c : I \to \mathbb{R}$ has value $\exp(ct)$ at $t \in I$, and for a real number $b$, $\cos_b, \sin_b : I \to \mathbb{R}$ have values $\cos(bt)$ and $\sin(bt)$. For an integer $j \ge 0$, $p_j|_I$ has value $t^j$ at $t \in I$.

The following hold. Below, $u$ and $v$ are real functions on $I$, $c$, $a$, $b$ are real numbers and $k$ is an integer $\ge 0$.

1. (The space of infinitely differentiable functions)
   - (i) For an integer $q \ge 0$, $u$ is $k + q$ times differentiable exactly when $u$ is $k$ times differentiable and $u^{(k)}$ is $q$ times differentiable; then $(u^{(k)})^{(l)} = u^{(k+l)}$ for every integer $0 \le l \le q$. Hence $u \in \mathcal{Y}_I$ implies $u^{(k)} \in \mathcal{Y}_I$.
   - (ii) $\mathcal{Y}_I$ is a subspace of $\mathbb{R}^I$ containing all constant functions. If $u, v \in \mathcal{Y}_I$, then $uv \in \mathcal{Y}_I$ and $(uv)' = uv' + u'v$.
   - (iii) If $u \in \mathcal{Y}_I$, then $u' \in \mathcal{Y}_I$. $\mathsf{D}$ belongs to $L(\mathcal{Y}_I, \mathcal{Y}_I)$, and $\mathsf{D}^k u = u^{(k)}$ for $u \in \mathcal{Y}_I$.
   - (iv) $p_0|_I$ is the constant function with value $1$; for every $j \ge 0$, $p_j|_I \in \mathcal{Y}_I$, $\mathsf{D}(p_0|_I) = o$, and $\mathsf{D}(p_j|_I) = j\,p_{j-1}|_I$ if $j \ge 1$, where $o$ is the constant function with value $0$.
   - (v) $E_c \in \mathcal{Y}_I$ and $\mathsf{D}E_c = cE_c$. $E_0$ is the constant function with value $1$, $E_cE_{-c} = E_0$, and $E_c(t) > 0$ for every $t \in I$.
   - (vi) $\cos_b, \sin_b \in \mathcal{Y}_I$, $\mathsf{D}\cos_b = -b\sin_b$, $\mathsf{D}\sin_b = b\cos_b$, and $\cos_b\cos_b + \sin_b\sin_b = E_0$.
2. (Solutions and $f(\mathsf{D})$) Let $a_0, \dots, a_{n-1}$, $g$ and $f$ be as above.
   - (i) If $g \in \mathcal{Y}_I$, then every solution on $I$ of the equation with constant coefficients lies in $\mathcal{Y}_I$.
   - (ii) If $u \in \mathcal{Y}_I$, then $f(\mathsf{D})u = \mathsf{D}^n u + a_{n-1}\mathsf{D}^{n-1}u + \cdots + a_0u$, and for every $t \in I$
     $$
     \begin{aligned}
     &\bigl(f(\mathsf{D})u\bigr)(t) \\
     &\quad = u^{(n)}(t) + a_{n-1}u^{(n-1)}(t) \\
     &\qquad + \cdots + a_0u(t).
     \end{aligned}
     $$
     Hence, when $g \in \mathcal{Y}_I$, a function $u \in \mathcal{Y}_I$ is a solution of the equation on $I$ exactly when $f(\mathsf{D})u = g$.
   - (iii) The solution space $\mathcal{N}$ of the homogeneous equation on $I$ is the set $\operatorname{Ker} f(\mathsf{D})$, and $\dim \mathcal{N} = n$. If $y \in \mathcal{N}$, then $y' \in \mathcal{N}$.
3. (Multiplying by exponentials) Let $u \in \mathcal{Y}_I$.
   - (i) $(\mathsf{D} - c\,i_{\mathcal{Y}_I})(E_cu) = E_c\,\mathsf{D}u$, and hence $(\mathsf{D} - c\,i_{\mathcal{Y}_I})^k(E_cu) = E_c\,\mathsf{D}^ku$.
   - (ii) If $h = (X - a)^2 + b^2$ and $S = \mathsf{D}^2 + b^2 i_{\mathcal{Y}_I}$, then $h(\mathsf{D}) = (\mathsf{D} - a\,i_{\mathcal{Y}_I})^2 + b^2 i_{\mathcal{Y}_I}$ and $(h^k)(\mathsf{D})(E_au) = E_a\,S^ku$.
   - (iii) The function $\mathcal{Y}_I \to \mathcal{Y}_I$ sending $u$ to $E_cu$ is an isomorphism whose inverse sends $u$ to $E_{-c}u$.
   - (iv) For a monic polynomial $f$ of degree $n$, $f(\mathsf{D})E_c = f(c)\,E_c$. Hence $E_c$ is a solution of the equation of $f$ on $I$ exactly when $f(c) = 0$.
4. (Splitting by coprime factors) Let $s$ be a natural number and $f_1, \dots, f_s$ a sequence of monic polynomials of degree $\ge 1$ such that $f_i$ and $f_j$ are coprime whenever $i \ne j$. Let $f = f_1 \cdots f_s$ and $K_j = \operatorname{Ker} f_j(\mathsf{D})$. Then $f$ is monic of degree $\deg f_1 + \cdots + \deg f_s$, $K_j$ is the solution space of the equation of $f_j$ on $I$, and $\dim K_j = \deg f_j$. The subspaces $K_1, \dots, K_s$ are independent and $K_1 + \cdots + K_s = \operatorname{Ker} f(\mathsf{D})$.
5. (The companion matrix) Let $a_0, \dots, a_{n-1}$ and $f$ be as above. Let $C_f$ be the $n \times n$ matrix whose $j$th row for $j < n$ has $1$ in the $(j, j + 1)$ entry and $0$ elsewhere, and whose $(n, k)$ entry is $-a_{k-1}$. The companion matrix of the equation with constant coefficients is the constant matrix-valued function with value $C_f$.
   - (i) For every real number $x$, $\det(C_f - xI_n) = (-1)^n f(x)$; that is, $p_{C_f}(x) = (-1)^n f(x)$.
   - (ii) A complex number $z$ is a complex root of the characteristic polynomial of $C_f$ exactly when $z$ is a complex root of $f$.
   - (iii) A real number $\lambda$ is an eigenvalue of $C_f$ exactly when $f(\lambda) = 0$.
:::

## 직관

상수계수 방정식 $y'' - 3y' + 2y = 0$은 "두 번 미분한 것에서 미분한 것의 $3$배를 빼고 자기 자신의 $2$배를 더하면 $0$"이라는 말입니다. 미분을 하나의 사상 $\mathsf{D}$로 보면 왼쪽은 $\mathsf{D}^2y - 3\mathsf{D}y + 2y$이고, 이것은 다항식 $X^2 - 3X + 2$에 $\mathsf{D}$를 대입한 사상을 $y$에 건 것입니다. 이 다항식이 방정식의 특성다항식입니다. 다항식은 $(X - 1)(X - 2)$로 인수분해되고, 대입한 사상도 $\mathsf{D} - i_{\mathcal{Y}_I}$와 $\mathsf{D} - 2i_{\mathcal{Y}_I}$의 합성으로 같은 모양으로 쪼개집니다. 두 인수가 서로소이면 해 공간도 두 인수의 해 공간으로 쪼개집니다((4)). 미분방정식을 푸는 일이 다항식을 인수분해하는 일로 바뀌는 것이 이 단원의 줄거리입니다.

$\mathsf{D}$를 대입하려면 미분한 것을 다시 미분할 수 있어야 하므로, 무한 번 미분가능한 함수의 공간 $\mathcal{Y}_I$를 씁니다. 해가 거기에 드는지는 따로 보아야 합니다. 동차 방정식의 해 $y$는 $y^{(n)}$이 낮은 차수의 도함수들의 일차결합이어서 한 번 더 미분할 수 있고, 이것을 되풀이하면 몇 번이든 미분할 수 있습니다((2)의 (i)). 오른쪽 $g$가 $\mathcal{Y}_I$에 들지 않으면 해도 $\mathcal{Y}_I$에 들 수 없습니다. 해 $y$가 $\mathcal{Y}_I$에 들면 $g = y^{(n)} + a_{n-1}y^{(n-1)} + \cdots + a_0y$도 들기 때문입니다(아래 반례).

지수함수 $\exp(ct)$는 미분해도 $c$배가 될 뿐이어서 $f(\mathsf{D})$를 걸면 $f(c)$배가 됩니다((3)의 (iv)). 그래서 $f(c) = 0$이면 $E_c$가 해입니다. 출처들이 $y = e^{rx}$를 넣어 특성방정식을 얻는 계산이 이것입니다. (3)의 (i)은 이 관찰을 넓힌 것입니다. $E_c$를 곱해 두면 $\mathsf{D} - c\,i_{\mathcal{Y}_I}$가 그냥 $\mathsf{D}$처럼 작용합니다. 다음 항목들이 중근과 복소수 근의 해를 이 식으로 찾습니다.

## 성질의 증명

:::proof
"고계 (n)"은 [[higher-derivative|고계 도함수]]의 번호, "대입 (n)"은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 번호, "거듭제곱 (n)"은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 번호, "n계 (n)"은 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 번호, "해 공간 (n)"은 [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 번호이다. 실함수의 같음은 모든 점에서 값이 같다는 것이고([[real-valued-function]]의 (2)), $\mathbb{R}^I$의 덧셈과 스칼라배는 값마다의 연산이다.

**(1)의 (i).** $k$에 대한 귀납으로 보인다. 명제는 "모든 $u$와 모든 $q \ge 0$에서 (i)이 성립한다"이다. $k = 0$이면 고계 (1)에 의해 $u^{(0)} = u$이고 $u$는 언제나 $0$번 미분가능하므로 성립한다.

$k$에서 성립한다고 하자. 먼저, 함수 $w$가 $q + 1$번 미분가능한 것은 정확히 $w$가 미분가능한 함수이고 $w'$이 $q$번 미분가능할 때이다. $w$가 $q + 1$번 미분가능하면 고계 (2)에 의해 $1$번 미분가능하고 고계 (1)에 의해 미분가능한 함수이며, 그러면 고계 (4)가 나머지를 준다. 거꾸로는 고계 (4) 그대로이다. 이제 귀납 가정을 $q + 1$에 쓰면, $u$가 $k + 1 + q$번 미분가능한 것은 정확히 $u$가 $k$번 미분가능하고 $u^{(k)}$가 $q + 1$번 미분가능할 때, 곧 $u$가 $k$번 미분가능하고 $u^{(k)}$가 미분가능한 함수이며 $(u^{(k)})'$이 $q$번 미분가능할 때이다. 고계 (2)와 (1)에 의해 "$u$가 $k$번 미분가능하고 $u^{(k)}$가 미분가능한 함수"는 "$u$가 $k + 1$번 미분가능하다"와 같고, 이때 $u^{(k+1)} = (u^{(k)})'$이다. 따라서 $u$가 $(k + 1) + q$번 미분가능한 것은 정확히 $u$가 $k + 1$번 미분가능하고 $u^{(k+1)}$이 $q$번 미분가능할 때이다. 이때 $0 \le l \le q$이면, 고계 (4)를 미분가능한 함수 $u^{(k)}$에 쓰고 귀납 가정을 $q + 1$과 $l + 1$에 써서
$$
\begin{aligned}
(u^{(k+1)})^{(l)} &= \bigl((u^{(k)})'\bigr)^{(l)} \\
&= (u^{(k)})^{(l+1)} = u^{(k+l+1)}
\end{aligned}
$$
이다. 마지막 문장: $u \in \mathcal{Y}_I$이면 모든 $q$에서 $u$가 $k + q$번 미분가능하므로 $u^{(k)}$가 모든 $q$에서 $q$번 미분가능하다.

**(1)의 (iv).** 상수 $c_0$과 $a = 0$, $m = 0$으로 고계 (8)을 쓰면, 값이 $c_0$인 상수함수 $\mathbb{R} \to \mathbb{R}$는 무한 번 미분가능하다. 같은 (8)을 $c_j = 1$이고 나머지 계수가 $0$인 경우에 쓰면 $p_j$는 무한 번 미분가능하다. 고계 (5)에 의해 그 제한들도 그렇다. 상수함수는 $I$ 위의 상수함수를 제한한 것이므로 모두 $\mathcal{Y}_I$에 들고, $p_0|_I$는 값이 $1$인 상수함수이다. 도함수는 [[derivative-of-power|거듭제곱 함수의 미분]]의 (1)과 (2)이다.

**(1)의 (ii).** (iv)에 의해 $o \in \mathcal{Y}_I$이다. 고계 (6)을 모든 $n$에 쓰면 $u, v \in \mathcal{Y}_I$와 실수 $\lambda$에서 $u + v$, $\lambda u$가 무한 번 미분가능하므로 [[subspace|부분공간]]의 (S1)–(S3)이 성립한다. 곱: "모든 $u, v \in \mathcal{Y}_I$에서 $uv$가 $p$번 미분가능하다"를 $p$에 대한 귀납으로 보인다. $p = 0$이면 성립한다. $p$에서 성립한다고 하자. $u, v \in \mathcal{Y}_I$이면 둘 다 미분가능한 함수이므로 [[derivative-rules|미분법]]의 (6)에 의해 $uv$는 미분가능하고 $(uv)' = uv' + u'v$이다. 고계 (4)에 의해 $u', v' \in \mathcal{Y}_I$이므로 귀납 가정에 의해 $uv'$과 $u'v$는 $p$번 미분가능하고, 고계 (6)에 의해 $(uv)'$도 그렇다. 고계 (4)에 의해 $uv$는 $p + 1$번 미분가능하다.

**(1)의 (iii).** 첫 문장은 고계 (4)의 마지막 문장이다. 미분법의 (6)에 의해 $(u + v)' = u' + v'$, $(\lambda u)' = \lambda u'$이므로 $\mathsf{D}$는 선형사상이다. $\mathsf{D}^k u = u^{(k)}$는 $k$에 대한 귀납이다. 거듭제곱 (1)에 의해 $\mathsf{D}^0 = i_{\mathcal{Y}_I}$이고 $u^{(0)} = u$이다. 거듭제곱 (2)의 (i)에 의해 $\mathsf{D}^{k+1}u = \mathsf{D}(\mathsf{D}^ku) = (u^{(k)})' = u^{(k+1)}$이다(고계 (1)).

**(1)의 (v).** 값이 $ct$인 함수 $I \to \mathbb{R}$는 [[derivative|미분계수와 도함수]]의 (1)에 의해 미분가능하고 도함수는 값이 $c$인 상수함수이다. [[exponential-function|지수함수]]의 (3)과 [[chain-rule|연쇄법칙]]의 (2)에 의해 $E_c$는 미분가능하고 $E_c'(t) = \exp(ct)\,c$, 곧 $E_c' = cE_c$이다. "모든 실수 $c$에서 $E_c$가 $p$번 미분가능하다"를 $p$에 대한 귀납으로 보인다. $p + 1$에서는 $E_c' = cE_c$가 귀납 가정과 고계 (6)에 의해 $p$번 미분가능하므로 고계 (4)에 의해 $E_c$가 $p + 1$번 미분가능하다. 따라서 $E_c \in \mathcal{Y}_I$이고 $\mathsf{D}E_c = cE_c$이다. 지수함수의 (1)에 의해 $\exp(0) = 1$이고 $\exp(ct) > 0$이며, (5)에 의해 $\exp(ct)\exp(-ct) = 1$이다.

**(1)의 (vi).** 연쇄법칙의 (2)와 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\cos_b$, $\sin_b$는 미분가능하고 $\cos_b' = -b\sin_b$, $\sin_b' = b\cos_b$이다. "모든 실수 $b$에서 $\cos_b$와 $\sin_b$가 $p$번 미분가능하다"를 (v)처럼 $p$에 대한 귀납으로 보이면 둘 다 $\mathcal{Y}_I$에 든다. 마지막 등식은 [[cosine-and-sine|코사인과 사인]]의 (4)를 $y = bt$에 쓴 것이다.

**(2)의 (i).** $y$가 $I$ 위의 해라 하자. n계 (2)의 (i)에 의해 $y$는 $n$번 미분가능하고, 함수로서
$$
\begin{aligned}
y^{(n)} = g - \bigl(&a_0y + a_1y^{(1)} + \cdots \\
&+ a_{n-1}y^{(n-1)}\bigr)
\end{aligned}
$$
이다. "$y$가 $n + p$번 미분가능하다"를 $p$에 대한 귀납으로 보인다. $p = 0$이면 성립한다. $y$가 $n + p$번 미분가능하다고 하자. $0 \le k \le n - 1$이면 (1)의 (i)에 의해 $y^{(k)}$는 $n + p - k$번 미분가능하고 $n + p - k \ge p + 1$이므로 고계 (2)에 의해 $p + 1$번 미분가능하다. $g \in \mathcal{Y}_I$이므로 고계 (6)에 의해 오른쪽은 $p + 1$번 미분가능하고, 따라서 $y^{(n)}$도 그렇다. (1)의 (i)에 의해 $y$는 $n + p + 1$번 미분가능하다.

**(2)의 (ii).** $f$의 $n$보다 큰 차수의 계수는 $0$이므로 대입 (1)을 $N = n$으로 쓰면 $f(\mathsf{D})u = \sum_{k=0}^{n} \operatorname{coef}_k(f)\,\mathsf{D}^ku$이고, (1)의 (iii)에 의해 $\mathsf{D}^ku = u^{(k)}$이다. $t$에서 값을 읽는 함수 $\mathbb{R}^I \to \mathbb{R}$는 덧셈을 지키므로 [[finite-sums-in-a-ring|환의 유한 합]]의 (7)에 의해 합의 값은 값의 합이다. 따라서 $t$에서의 값은 $\sum_{k=0}^{n} \operatorname{coef}_k(f)\,u^{(k)}(t)$이고, 이것은 표시된 식이다. n계 (2)의 (i)에 의해 $n$번 미분가능한 $u$가 해인 것은 정확히 모든 $t \in I$에서 이 값이 $g(t)$일 때이다.

**(2)의 (iii).** 동차 방정식의 오른쪽 $o$는 (1)의 (iv)에 의해 $\mathcal{Y}_I$에 드므로, (i)에 의해 $\mathcal{N} \subseteq \mathcal{Y}_I$이고 (ii)에 의해 $\mathcal{N} = \{u \in \mathcal{Y}_I : f(\mathsf{D})u = o\} = \operatorname{Ker} f(\mathsf{D})$이다. 해 공간 (3)에 의해 $\dim \mathcal{N} = n$이다($\mathcal{N}$의 연산은 어느 쪽이든 $\mathbb{R}^I$의 연산을 제한한 것이다). [[kernel-decomposition|핵의 분해]]의 (1)에 의해 $\operatorname{Ker} f(\mathsf{D})$는 $\mathsf{D}$-불변이므로 $y \in \mathcal{N}$이면 $y' = \mathsf{D}y \in \mathcal{N}$이다.

**(3)의 (i).** (1)의 (ii)와 (v)에 의해 $(E_cu)' = E_cu' + cE_cu$이므로 $(\mathsf{D} - c\,i_{\mathcal{Y}_I})(E_cu) = E_cu' + cE_cu - cE_cu = E_c\,\mathsf{D}u$이다. 둘째 식은 $k$에 대한 귀납이다. $k = 0$이면 양쪽이 $E_cu$이다. 거듭제곱 (2)의 (i)에 의해 $(\mathsf{D} - c\,i_{\mathcal{Y}_I})^{k+1}(E_cu) = (\mathsf{D} - c\,i_{\mathcal{Y}_I})(E_c\,\mathsf{D}^ku)$이고, $\mathsf{D}^ku \in \mathcal{Y}_I$에 첫째 식을 쓰면 $E_c\,\mathsf{D}^{k+1}u$이다.

**(3)의 (ii).** $\mathbb{R}[X]$에서 $h = (X - a)^2 + b^2$이므로 대입 (3)의 (i), (4)의 (i), (2)에 의해 $h(\mathsf{D}) = (\mathsf{D} - a\,i_{\mathcal{Y}_I})^2 + b^2 i_{\mathcal{Y}_I}$이다. $u \in \mathcal{Y}_I$이면 (i)에 의해 $h(\mathsf{D})(E_au) = E_a\,\mathsf{D}^2u + b^2E_au = E_a\,Su$이다. 대입 (4)의 (i)에 의해 $(h^k)(\mathsf{D}) = h(\mathsf{D})^k$이므로, $k$에 대한 귀납과 거듭제곱 (2)의 (i)로 $(h^k)(\mathsf{D})(E_au) = E_a\,S^ku$이다($S^ku \in \mathcal{Y}_I$에 앞의 식을 쓴다).

**(3)의 (iii).** (1)의 (ii)와 (v)에 의해 $E_cu \in \mathcal{Y}_I$이고, 값마다의 계산으로 $E_c(u + v) = E_cu + E_cv$, $E_c(\lambda u) = \lambda E_cu$이므로 이 함수는 선형사상이다. (1)의 (v)에 의해 $E_{-c}(E_cu) = (E_{-c}E_c)u = u$이고 $E_c(E_{-c}u) = u$이므로, [[isomorphism|동형사상]]의 (1)에 의해 동형사상이고 역함수는 말한 대로이다.

**(3)의 (iv).** (1)의 (v)와 귀납으로 $\mathsf{D}^kE_c = c^kE_c$이고, (1)의 (iii)에 의해 $E_c^{(k)}(t) = c^k\exp(ct)$이다. $a_k = \operatorname{coef}_k(f)$로 (2)의 (ii)의 둘째 식을 쓰면 $t \in I$에서 $f(\mathsf{D})E_c$의 값은 $\sum_{k=0}^{n} \operatorname{coef}_k(f)\,c^k\exp(ct)$이고, [[finite-sums-in-a-ring|환의 유한 합]]의 (9)의 분배와 대입한 값의 식에 의해 이것은 $f(c)\exp(ct)$이다. 따라서 $f(\mathsf{D})E_c = f(c)\,E_c$이다. (2)의 (iii)에 의해 $E_c$가 해인 것은 정확히 $f(c)E_c = o$일 때이고, $E_c$의 값은 모두 양수이며 $I$는 원소를 가지므로 이것은 $f(c) = 0$과 같다.

**(4).** [[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 모닉 다항식의 열의 곱은 모닉이고 차수는 차수들의 합이다. (2)의 (iii)을 $f_j$에 쓰면 $K_j$는 $I$ 위의 $f_j$의 방정식의 해 공간이고 $\dim K_j = \deg f_j$이다. [[kernel-decomposition|핵의 분해]]의 (3)의 (i)을 $V = \mathcal{Y}_I$, $T = \mathsf{D}$에 쓰면 나머지가 나온다.

**(5).** $C(t)$의 정의(n계)에서 $a_{k-1}(t) = a_{k-1}$이므로 모든 $t$에서 $C(t) = C_f$이다.

(i) $n$에 대한 귀납으로, 차수가 $n$인 모든 모닉 다항식에서 보인다. $n = 1$이면 $f = X + a_0$이고 $C_f$는 성분 $-a_0$ 하나인 행렬이므로 [[characteristic-polynomial|특성다항식]]의 (4)에 의해 $\det(C_f - xI_1) = -a_0 - x = (-1)f(x)$이다. $n \ge 2$라 하고 차수가 $n - 1$인 모닉 다항식에서 성립한다고 하자. $g = X^{n-1} + a_{n-1}X^{n-2} + \cdots + a_1$, 곧 $0 \le k \le n - 2$에서 $\operatorname{coef}_k(g) = a_{k+1}$인 모닉 다항식을 두면 $f = Xg + a_0$이다. $M = C_f - xI_n$이라 하자. $M$의 첫째 열은 $(1, 1)$ 성분이 $-x$, $(n, 1)$ 성분이 $-a_0$이고 나머지 성분이 $0$이다($n = 2$이면 $(n, 1)$ 성분은 $-a_0$이고 두 성분이 전부이다). [[minor-matrix|소행렬]]의 식으로 읽으면 다음과 같다.

- $M^{(1,1)}$은 $j < n - 1$인 $j$번째 행이 $(j, j)$ 성분 $-x$와 $(j, j + 1)$ 성분 $1$만 갖고, $n - 1$번째 행의 $(n - 1, l)$ 성분이 $l < n - 1$에서 $-a_l$, $l = n - 1$에서 $-a_{n-1} - x$인 행렬이다. 이것은 $C_g - xI_{n-1}$이다($C_g$의 마지막 행의 $(n - 1, l)$ 성분은 $-\operatorname{coef}_{l-1}(g) = -a_l$이다).
- $M^{(n,1)}$은 $M$의 처음 $n - 1$개 행에서 첫째 열을 지운 것이고, 그 $j$번째 행은 $(j, j)$ 성분이 $1$, $j \ge 2$이면 $(j, j - 1)$ 성분이 $-x$이며 나머지가 $0$이다. 이것은 대각성분이 모두 $1$인 아래삼각행렬이므로 [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (4)에 의해 $\det M^{(n,1)} = 1$이다.

[[determinant|행렬식]]의 (3)의 합에서 $m_{j,1} = 0$인 항은 $0$이므로, 귀납 가정과 함께
$$
\begin{aligned}
\det M &= (-x)\det M^{(1,1)} \\
&\quad + (-1)^{n+1}(-a_0)\det M^{(n,1)} \\
&= (-x)(-1)^{n-1}g(x) \\
&\quad + (-1)^n a_0 \\
&= (-1)^n\bigl(xg(x) + a_0\bigr) \\
&= (-1)^n f(x)
\end{aligned}
$$
이다. 마지막 등식은 [[evaluation-homomorphism|대입 준동형]]에 의해 $f = Xg + a_0$에 $x$를 대입한 값이다.

(ii) (i)에 의해 $p_{C_f}$는 $\operatorname{ev}_{\mathbb{R}}((-1)^n f)$이다([[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (1)). 같은 항목의 (3)의 (v)에 의해 $p_{C_f}$의 계수로 만든 복소 다항함수는 $\operatorname{ev}_{\mathbb{C}}\bigl(((-1)^n f)^{\iota}\bigr)$이고, 대입 준동형의 (3)에 의해 계수 사상은 환 준동형이므로 $((-1)^n f)^{\iota} = \iota((-1)^n)\,f^{\iota}$이다. 따라서 모든 복소수 $z$에서 $P_{C_f}(z) = \iota((-1)^n)\,f^{\iota}(z)$이고, $\iota((-1)^n) \ne 0$이므로 $P_{C_f}(z) = 0$인 것은 정확히 $f^{\iota}(z) = 0$일 때이다. 왼쪽은 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 정의, 오른쪽은 [[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 정의이다.

(iii) 특성다항식의 복소수 근의 (4)에 의해 $\lambda$가 $C_f$의 고윳값인 것은 정확히 $\iota(\lambda)$가 $C_f$의 특성다항식의 복소수 근일 때, (ii)에 의해 $\iota(\lambda)$가 $f$의 복소수 근일 때, 실계수 다항식의 인수분해의 (4)의 (i)에 의해 $f(\lambda) = 0$일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[$y''' - 7y' + 6y = 0$의 지수함수 해와 동반행렬]
$n = 3$, $a_2 = 0$, $a_1 = -7$, $a_0 = 6$인 상수계수 선형 방정식입니다. 특성다항식은 $f = X^3 - 7X + 6$이고, 전개해 보면 $f = (X - 1)(X - 2)(X + 3)$입니다. 실제로 $(X - 1)(X - 2) = X^2 - 3X + 2$이고 여기에 $X + 3$을 곱하면 $X^3 + 3X^2 - 3X^2 - 9X + 2X + 6 = X^3 - 7X + 6$입니다. 따라서 $f(1) = f(2) = f(-3) = 0$이고, (3)의 (iv)에 의해 $E_1$, $E_2$, $E_{-3}$, 곧 $\exp(t)$, $\exp(2t)$, $\exp(-3t)$는 모두 어느 구간 위에서나 해입니다. 하나를 직접 확인하면, $\exp(2t)$의 도함수들은 $2\exp(2t)$, $4\exp(2t)$, $8\exp(2t)$이므로 $8 - 14 + 6 = 0$입니다.

동반행렬은 마지막 행이 $-a_0, -a_1, -a_2$인
$$
C_f = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -6 & 7 & 0 \end{pmatrix}
$$
입니다. (5)의 (i)에 의해 $\det(C_f - xI_3) = -f(x)$이고, $x = 0$을 넣으면 $\det C_f = -6$입니다. 첫째 열로 직접 전개해도 $(3, 1)$ 성분 $-6$과 그 소행렬 $I_2$의 행렬식 $1$의 곱에 부호 $(-1)^{3+1} = 1$을 곱한 $-6$이 나옵니다. (5)의 (iii)에 의해 $C_f$의 고윳값은 $1$, $2$, $-3$입니다.
:::

:::counterexample[$y' = |t|$의 해는 두 번 미분가능하지 않다]
$I = \mathbb{R}$, $n = 1$, $a_0 = 0$이고 오른쪽이 $g(t) = |t|$인 상수계수 선형 방정식 $y' = |t|$를 봅니다. $g$는 연속이지만 $0$에서 미분가능하지 않습니다. $h \ne 0$이면 $(|h| - |0|)/h$가 $h > 0$에서 $1$, $h < 0$에서 $-1$이기 때문입니다.

$y(t) = t|t|/2$로 정한 함수는 해입니다. $t > 0$ 근처에서는 $y(t) = t^2/2$이므로 $y'(t) = t$, $t < 0$ 근처에서는 $y(t) = -t^2/2$이므로 $y'(t) = -t$이고, $t = 0$에서는 $h \ne 0$일 때 $(y(h) - y(0))/h = |h|/2$가 $h \to 0$에서 $0$으로 가므로 $y'(0) = 0$입니다. 곧 $y' = |t|$입니다. 그런데 $y' = g$는 $0$에서 미분가능하지 않으므로 $y$는 두 번 미분가능하지 않고 $\mathcal{Y}_{\mathbb{R}}$에 들지 않습니다. (2)의 (i)에서 오른쪽 $g$가 $\mathcal{Y}_I$에 든다는 가정은 빼면 안 됩니다.
:::

## 확인 질문

:::check[$y'' - 5y' + 6y = 0$에서 $E_c$가 해인 $c$는 무엇인가?]
특성다항식은 $f = X^2 - 5X + 6 = (X - 2)(X - 3)$입니다. (3)의 (iv)에 의해 $E_c$가 해인 것은 정확히 $f(c) = 0$일 때, 곧 $c = 2$이거나 $c = 3$일 때입니다.
:::

:::check[$n = 1$이면 동반행렬과 (5)의 (i)은 무엇인가?]
방정식은 $y' + a_0y = g(t)$이고 특성다항식은 $f = X + a_0$입니다. $C_f$는 성분 $-a_0$ 하나인 $1 \times 1$ 행렬이고, $\det(C_f - xI_1) = -a_0 - x = (-1)^1(x + a_0) = (-1)^1f(x)$입니다. $C_f$의 고윳값은 $f$의 근 $-a_0$ 하나입니다.
:::
