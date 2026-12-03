---
title: 복소수 고윳값에서 얻는 실수 해
title_en: Real Solutions from Complex Eigenvalues
aliases: [켤레 복소수 고윳값과 실수 해, 복소 고유벡터의 실수부와 허수부, real solutions for complex eigenvalues, complex eigenvalues of a real system]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30", "15A18"]
level: undergrad
summary: 실행렬 A 를 복소수로 옮긴 ι(A) 가 허수부 b ≠ 0 인 고윳값 a + bi 와 고유벡터 ι(u) + iι(w) 를 가지면 Au = au − bw, Aw = bu + aw 이다. 이때 exp(at)(cos(bt)u − sin(bt)w) 와 exp(at)(sin(bt)u + cos(bt)w) 는 x′ = Ax 의 일차독립인 두 실수 해이고, 시각 0 에서 u, w 이므로 exp(tA)u, exp(tA)w 와 같다.
requires: [real-number-arithmetic, matrix-vector-product, matrix-over-a-ring, matrix-product-over-a-ring, complex-field, eigenvalue-over-a-field, complex-roots-of-characteristic-polynomial, eigenvalues-of-complexified-real-matrix, exponential-function, derivative, chain-rule, derivative-rules, cosine-and-sine, derivatives-of-cosine-and-sine, first-order-linear-equation, curves-and-mean-value-inequality, linear-system-existence-and-uniqueness, solution-space-of-linear-system, matrix-exponential, constant-coefficient-linear-system, eigenvalue-method]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "3.4절 Eigenvalue method, 3.4.3소절 Complex eigenvalues (p.143–145), Theorem 3.4.2 (p.145), 3.4.4소절 Exercises 의 Exercise 3.4.8 (p.145); 3.5절 Two-dimensional systems and their vector fields, Case 5 (p.149)"
    checked: original
    note: "출처는 3.4.3소절(p.143–144)에서 실행렬 P 의 고윳값 a + ib 와 고유벡터 v 로 복소수 값 해 x₁ = ve^{(a+ib)t} 를 쓰고, 켤레도 해이므로 x₃ = Re x₁ = (x₁ + x̄₁)/2 와 x₄ = Im x₁ = (x₁ − x̄₁)/(2i) 가 실수 해라고 적은 뒤 'It turns out that x₃ and x₄ are linearly independent' 라고 적는다. 출처 Theorem 3.4.2(p.145)는 P 가 복소수 고윳값 a + ib 와 고유벡터 v 를 가지면 a − ib 와 v̄ 도 고윳값과 고유벡터이고, Re ve^{(a+ib)t} 와 Im ve^{(a+ib)t} 가 일차독립인 두 실수 해라고 진술한다. 이 항목의 (2)의 두 곡선이 그 실수부와 허수부이고(u = Re v, w = Im v), (3)이 일차독립이다. 이 항목은 복소수 값 곡선을 미분하지 않고, (1)의 두 실수 식에서 두 곡선을 성분마다 직접 미분해 해임을 보이며, 일차독립도 (1)의 두 식으로 보인다. 출처의 예(p.143–144)는 첫째 행이 (1, 1), 둘째 행이 (−1, 1) 인 행렬과 고윳값 1 − i 이고, 이 항목의 예시 '고윳값이 1 + 2i 인 2 × 2 행렬'과 같은 종류의 계산이다. 출처 Exercise 3.4.4(p.144)는 그 예에서 얻은 두 곡선이 정말 해인지 확인하라고 한다. 출처 Exercise 3.4.8(p.145)은 x₁′ = x₁ − 2x₂, x₂′ = 2x₁ + x₂ 의 일반해를 복소 지수함수를 쓰지 않고 구하라고 한다. 그 행렬의 고윳값은 1 ± 2i 로 예시 '고윳값이 1 + 2i 인 2 × 2 행렬'과 같다. 출처 3.5절 Case 5(p.149)는 첫째 행이 (1, 1), 둘째 행이 (−4, 1) 인 행렬의 고윳값 1 + 2i 와 고유벡터에서 ve^{(1+2i)t} 의 실수부 e^t(cos(2t), −2 sin(2t)) 와 허수부 e^t(sin(2t), 2 cos(2t)) 를 적는다. 같은 고윳값에서 (2)와 같은 꼴의 두 실수 해를 얻는 계산이다."
  - ref: teschl-ode-dynamical-systems
    loc: "3.2절 Linear autonomous first-order systems, 식 (3.36)–(3.39) (p.67)"
    checked: original
    note: "출처는 대각화 가능한 2 × 2 실행렬의 두 고윳값이 켤레 α = λ + iω, α* 일 때, 처음 값이 실수이면 (3.36)의 두 항이 서로 켤레라는 것에서 (3.39) x(t) = 2 cos(ωt)e^{λt} Re(y₀,₁u₁) − 2 sin(ωt)e^{λt} Im(y₀,₁u₁) 를 얻는다. 이 항목의 (2)의 x(t) 는 그 식에서 2y₀,₁u₁ 을 고유벡터 z 로 둔 꼴이다(출처의 λ, ω 가 이 항목의 a, b 이다)."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(diffyqs 'It turns out' 원문 대조, 일차독립 증명의 u = w = 0 경우, exp(tB) 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이고 $A$는 $n \times n$ 실행렬이다. 실행렬, 그 곱, 행렬 지수 $\exp$는 [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 진술 첫 문단과 같이 쓰고, 동차 방정식 $x' = Ax$와 그 해는 [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 것을 구간 $\mathbb{R}$에서 쓴다. 그 해 공간 $S_A$는 [[solution-space-of-linear-system|선형 연립 방정식의 해 공간]]의 것이다. 복소수의 $a + bi$ 꼴은 [[complex-field]]의 (4)의 것이고, $\iota$, 복소수로 옮긴 행렬과 열 $\iota(A)$, $\iota(u)$, 실수부와 허수부 $\operatorname{Re} z$, $\operatorname{Im} z$는 [[matrix-over-a-ring|환 위의 행렬]]의 (8)의 것이다. $\iota(A)$의 고윳값과 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것을 $F = \mathbb{C}$로 쓴 것이고, "$A$의 특성다항식의 복소수 근"은 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 것이다. 실수 위의 $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]], 실수의 지수함수 $\exp$는 [[exponential-function|지수함수]]의 것이다.

아래에서 $a$, $b$는 실수이고, $u$, $w \in \mathbb{R}^n$이며, $c = a + bi$, $z = \iota(u) + i\,\iota(w) \in \mathbb{C}^n$이다.

1. (실수부와 허수부로 나누기) $\iota(A)z = cz$인 것은 정확히
   $$
   \begin{aligned}
   Au &= au - bw, \\
   Aw &= bu + aw
   \end{aligned}
   $$
   일 때이다.
2. (두 실수 해) (1)의 두 식이 성립한다고 하자. $t$에서의 값이 차례로
   $$
   \begin{aligned}
   x(t) &= \exp(at)\bigl(\cos(bt)u \\
   &\qquad - \sin(bt)w\bigr), \\
   y(t) &= \exp(at)\bigl(\sin(bt)u \\
   &\qquad + \cos(bt)w\bigr)
   \end{aligned}
   $$
   인 곡선 $x$, $y : \mathbb{R} \to \mathbb{R}^n$은 $x' = Ax$의 해이고, $x(0) = u$, $y(0) = w$이다. 따라서 모든 실수 $t$에서 $x(t) = \exp(tA)u$이고 $y(t) = \exp(tA)w$이다.
3. (일차독립) (1)의 두 식이 성립하고 $b \ne 0$이며 $z \ne 0$이라 하자. 그러면 $u$, $w$는 $\mathbb{R}^n$에서 일차독립이고, (2)의 $x$, $y$는 $S_A$에서 일차독립이다.
4. (그런 $u$, $w$가 있다) $c = a + bi$가 $A$의 특성다항식의 복소수 근이고 $b \ne 0$이면, $\iota(A)$의 고윳값 $c$에 속하는 고유벡터 $z$가 있고, $u = \operatorname{Re} z$, $w = \operatorname{Im} z$로 두면 $z = \iota(u) + i\,\iota(w)$이며 (1)의 두 식이 성립한다. 따라서 (2)와 (3)을 쓸 수 있다.
:::

:::english
Let $n$ be a natural number and $A$ an $n \times n$ real matrix. Real matrices, their products and the matrix exponential $\exp$ are used as in the first paragraph of the statement of the entry on the derivative of the matrix exponential, and the homogeneous equation $x' = Ax$ and its solutions are those of the entry on linear systems with constant coefficients, on the interval $\mathbb{R}$. Its solution space $S_A$ is that of the entry on the solution space of a linear system. The form $a + bi$ of a complex number is that of (4) of the entry on the complex field, and $\iota$, the complexified matrix and column $\iota(A)$, $\iota(u)$, and real and imaginary parts $\operatorname{Re} z$, $\operatorname{Im} z$ are those of (8) of the entry on matrices over a ring. Eigenvalues and eigenvectors of $\iota(A)$ are those of the entry on eigenvalues over a field with $F = \mathbb{C}$, and "a complex root of the characteristic polynomial of $A$" is that of the entry on complex roots of the characteristic polynomial. The real functions $\cos$, $\sin$ are those of the entry on cosine and sine, and the real exponential function $\exp$ is that of its entry.

Below, $a$, $b$ are real numbers, $u$, $w \in \mathbb{R}^n$, $c = a + bi$ and $z = \iota(u) + i\,\iota(w) \in \mathbb{C}^n$.

1. (Splitting into real and imaginary parts) $\iota(A)z = cz$ exactly when
   $$
   \begin{aligned}
   Au &= au - bw, \\
   Aw &= bu + aw.
   \end{aligned}
   $$
2. (Two real solutions) Suppose the two equations of (1) hold. The curves $x$, $y : \mathbb{R} \to \mathbb{R}^n$ whose values at $t$ are
   $$
   \begin{aligned}
   x(t) &= \exp(at)\bigl(\cos(bt)u \\
   &\qquad - \sin(bt)w\bigr), \\
   y(t) &= \exp(at)\bigl(\sin(bt)u \\
   &\qquad + \cos(bt)w\bigr)
   \end{aligned}
   $$
   are solutions of $x' = Ax$, and $x(0) = u$, $y(0) = w$. Hence $x(t) = \exp(tA)u$ and $y(t) = \exp(tA)w$ for every real number $t$.
3. (Linear independence) Suppose the two equations of (1) hold, $b \ne 0$ and $z \ne 0$. Then $u$, $w$ are linearly independent in $\mathbb{R}^n$, and the curves $x$, $y$ of (2) are linearly independent in $S_A$.
4. (Such $u$, $w$ exist) If $c = a + bi$ is a complex root of the characteristic polynomial of $A$ and $b \ne 0$, then $\iota(A)$ has an eigenvector $z$ belonging to the eigenvalue $c$; putting $u = \operatorname{Re} z$, $w = \operatorname{Im} z$ we have $z = \iota(u) + i\,\iota(w)$, and the two equations of (1) hold. Hence (2) and (3) apply.
:::

## 직관

실행렬도 실고윳값이 없을 수 있습니다. 평면에서 돌리는 행렬이 그런 예이고, 그때 $\iota(A)$의 고윳값은 서로 켤레인 복소수 $a \pm bi$입니다. 복소수의 고유벡터 $z$에서 얻는 해는 복소수 값이지만, 그 실수부와 허수부를 떼어 보면 실수 해 두 개가 나온다는 것이 이 항목입니다. (2)의 $x(t)$와 $y(t)$는 복소수 $\exp(ct)$와 $z$를 곱한 것의 실수부와 허수부에 해당하지만, 이 항목은 복소수 값 곡선을 미분하지 않습니다. 대신 $z$의 식 $\iota(A)z = cz$를 실수 식 두 개로 나누고(1), 실함수 $\exp(at)$, $\cos(bt)$, $\sin(bt)$의 도함수로 직접 확인합니다(2).

$b \ne 0$이고 $z \ne 0$이면 $u$, $w$는 평면을 생성하고((3)), (1)의 두 식은 $A$가 그 평면을 그 평면 안으로 보낸다는 것을 말합니다. (2)의 해는 그 평면 안에 머물면서, $\exp(at)$배로 커지거나 줄어드는 크기로 $\cos(bt)$, $\sin(bt)$를 따라 도는 곡선입니다. $a < 0$이면 원점으로 감겨 들어가고, $a > 0$이면 밖으로 풀려 나가며, $a = 0$이면 같은 닫힌 곡선을 계속 돕니다.

$b \ne 0$이라는 가정은 (3)에서 쓰입니다. $b = 0$이면 $c$는 실수이고 $u$, $w$가 같은 방향일 수 있습니다(반례 '허수부가 0 이면 일차독립이 아닐 수 있는 예').

## 증명

:::idea
(1)은 $\iota(A)z$와 $cz$를 모두 $\iota(p) + i\,\iota(q)$ 꼴로 정리해 실수부와 허수부를 비교한다. (2)는 성분마다 곱의 미분법과 연쇄 법칙으로 미분하고 (1)의 두 식을 넣는다. (3)은 $\alpha u + \beta w = 0$에 $A$를 곱해 둘째 식을 얻고 두 식을 엮는다.
:::

:::hint
(3)에서 $\alpha u + \beta w = 0$이고 $\beta u - \alpha w = 0$이면, 앞 식에 $\alpha$를, 뒤 식에 $\beta$를 곱해 더해 본다.
:::

:::proof
**(1)** $\iota$는 $\iota(1) = 1$인 환 준동형이므로([[complex-field]]의 (2)) [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (6)에 의해 $\iota(A)\iota(u) = \iota(Au)$, $\iota(A)\iota(w) = \iota(Aw)$이다. 그 (2)의 선형성으로
$$
\begin{aligned}
\iota(A)z &= \iota(A)\iota(u) + i\,\iota(A)\iota(w) \\
&= \iota(Au) + i\,\iota(Aw)
\end{aligned}
$$
이다. 한편 $c = \iota(a) + \iota(b)i$이고 $i^2 = -1$이므로, $\mathbb{C}^n$의 연산과 [[matrix-over-a-ring|환 위의 행렬]]의 (6)의 (ii)로 정리하면
$$
\begin{aligned}
cz &= \iota(a)\iota(u) - \iota(b)\iota(w) \\
&\quad + i\bigl(\iota(b)\iota(u) + \iota(a)\iota(w)\bigr) \\
&= \iota(au - bw) + i\,\iota(bu + aw)
\end{aligned}
$$
이다. 환 위의 행렬의 (8)의 (iii)에 의해 $\iota(p) + i\,\iota(q)$의 실수부는 $p$, 허수부는 $q$이다. 따라서 $\iota(A)z = cz$이면 두 변의 실수부와 허수부를 비교해 $Au = au - bw$, $Aw = bu + aw$이고, 거꾸로 이 두 식이 성립하면 위 두 식의 오른쪽이 같으므로 $\iota(A)z = cz$이다.

**(2)** $t$에서의 값이 차례로 $\exp(at)$, $\cos(bt)$, $\sin(bt)$인 실함수를 $E$, $C$, $S$라 하자. [[first-order-linear-equation|1계 선형 방정식]]의 (5)를 $k = a$, $C = 1$, 구간 $\mathbb{R}$로 쓰면 $E$는 $y' = ay$의 해이므로 $E' = aE$이다. $t$에서의 값이 $bt$인 함수는 [[derivative|미분계수와 도함수]]의 (1)에 의해 미분가능하고 도함수가 늘 $b$이므로, [[chain-rule|연쇄 법칙]]의 (2)와 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $C' = -bS$, $S' = bC$이다.

$j \in \{1, \dots, n\}$을 정하면 $x$의 $j$번째 성분 함수는 $E \cdot (Cu_j - Sw_j)$이다. [[derivative-rules|미분법]]의 (1), (3), (4)에 의해 이 함수는 미분가능하고 $t$에서의 미분계수는
$$
\begin{aligned}
&aE(t)\bigl(C(t)u_j - S(t)w_j\bigr) \\
&\quad - bE(t)\bigl(S(t)u_j + C(t)w_j\bigr)
\end{aligned}
$$
이다. 한편 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)와 (1)의 두 식에 의해
$$
\begin{aligned}
Ax(t) &= E(t)\bigl(C(t)Au - S(t)Aw\bigr) \\
&= E(t)\bigl(C(t)(au - bw) \\
&\qquad - S(t)(bu + aw)\bigr)
\end{aligned}
$$
이고, 그 $j$번째 값을 $a$가 붙은 항과 $b$가 붙은 항으로 모으면 위의 미분계수와 같다. [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 곡선의 미분의 정의에 의해 $x$는 미분가능하고 모든 $t$에서 $x'(t) = Ax(t)$이므로 $x$는 $\mathbb{R}$ 위에서 $x' = Ax$의 해이다.

같은 방법으로 $y$의 $j$번째 성분 함수 $E \cdot (Su_j + Cw_j)$의 미분계수는 $aE(Su_j + Cw_j) + bE(Cu_j - Sw_j)$이고, $Ay(t) = E(t)\bigl(S(t)(au - bw) + C(t)(bu + aw)\bigr)$의 $j$번째 값과 같다. 따라서 $y$도 해이다.

[[exponential-function|지수함수]]의 (1)과 [[cosine-and-sine|코사인과 사인]]의 (2)에 의해 $E(0) = 1$, $C(0) = 1$, $S(0) = 0$이므로 $x(0) = u$, $y(0) = w$이다. [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 (2)를 $I = \mathbb{R}$, $t_0 = 0$으로 쓰면 처음 값이 $u$인 해는 $t$에서의 값이 $\exp(tA)u$인 곡선 하나뿐이므로 $x(t) = \exp(tA)u$이고, 같은 이유로 $y(t) = \exp(tA)w$이다.

**(3)** 실수 $\alpha$, $\beta$가 $\alpha u + \beta w = 0$을 만족한다고 하자. 양변에 $A$를 곱하고 (1)의 두 식을 넣으면
$$
\begin{aligned}
0 &= \alpha(au - bw) + \beta(bu + aw) \\
&= a(\alpha u + \beta w) + b(\beta u - \alpha w)
\end{aligned}
$$
이다. 첫 항은 $0$이고 $b \ne 0$이므로 $\beta u - \alpha w = 0$이다. 첫 식에 $\alpha$를, 이 식에 $\beta$를 곱해 더하면 $(\alpha^2 + \beta^2)u = 0$이고, 첫 식에 $\beta$를, 이 식에 $-\alpha$를 곱해 더하면 $(\alpha^2 + \beta^2)w = 0$이다. $\alpha^2 + \beta^2 \ne 0$이면 $u = 0$, $w = 0$이고, 그러면 $z = \iota(0) + i\,\iota(0) = 0$이 되어 가정과 어긋난다. 따라서 $\alpha^2 + \beta^2 = 0$이고, 실수의 제곱은 $0$ 이상이므로 $\alpha = \beta = 0$이다. 곧 $u$, $w$는 일차독립이다.

(2)에 의해 $x$, $y$는 $S_A$의 원소이고 $x(0) = u$, $y(0) = w$는 일차독립이므로, [[solution-space-of-linear-system|선형 연립 방정식의 해 공간]]의 (4)의 (i)의 (b)에서 (a)로 가는 방향에 의해 $x$, $y$는 $S_A$에서 일차독립이다.

**(4)** [[eigenvalues-of-complexified-real-matrix|실행렬을 복소수로 옮긴 행렬의 고윳값]]의 (2)에 의해 $c$는 $\iota(A)$의 고윳값이므로, 고윳값의 정의에 의해 $c$에 속하는 고유벡터 $z$, 곧 $\iota(A)z = cz$이고 $z \ne 0$인 $z \in \mathbb{C}^n$이 있다. 환 위의 행렬의 (8)의 (iii)에 의해 $z = \iota(\operatorname{Re} z) + i\,\iota(\operatorname{Im} z) = \iota(u) + i\,\iota(w)$이고, (1)에 의해 두 식이 성립한다.
:::

## 예시와 반례

:::example[고윳값이 1 + 2i 인 2 × 2 행렬]
$$
\begin{gathered}
A = \begin{pmatrix} 3 & -2 \\ 4 & -1 \end{pmatrix}, \\
u = \begin{pmatrix} 1 \\ 1 \end{pmatrix}, \quad w = \begin{pmatrix} 0 \\ -1 \end{pmatrix}
\end{gathered}
$$
으로 두고 $a = 1$, $b = 2$라 합시다. $Au = (1, 3)$이고 $au - bw = (1, 1) - (0, -2) = (1, 3)$이며, $Aw = (2, 1)$이고 $bu + aw = (2, 2) + (0, -1) = (2, 1)$이므로 (1)의 두 식이 성립합니다. 따라서 $z = \iota(u) + i\,\iota(w)$는 $\iota(A)$의 고윳값 $1 + 2i$에 속하는 고유벡터이고, (2)에 의해
$$
\begin{aligned}
x(t) &= \exp(t)\bigl(\cos(2t), \\
&\qquad \cos(2t) + \sin(2t)\bigr), \\
y(t) &= \exp(t)\bigl(\sin(2t), \\
&\qquad \sin(2t) - \cos(2t)\bigr)
\end{aligned}
$$
은 일차독립인 두 실수 해입니다. 예를 들어 $x$의 첫째 성분의 도함수는 $\exp(t)(\cos(2t) - 2\sin(2t))$이고, $Ax(t)$의 첫째 성분 $3x_1(t) - 2x_2(t) = \exp(t)(\cos(2t) - 2\sin(2t))$와 같습니다.
:::

:::counterexample[허수부가 0 이면 일차독립이 아닐 수 있는 예]
(3)에서 $b \ne 0$이라는 가정은 빼면 안 됩니다. $A = I_2$, $a = 1$, $b = 0$, $u = w = e_1$이면 $Au = e_1 = au - bw$이고 $Aw = e_1 = bu + aw$이므로 (1)의 두 식이 성립하고 $z = (1 + i, 0) \ne 0$입니다. 그런데 $u = w$이므로 $u$, $w$는 일차독립이 아니고, (2)의 해는 $x(t) = y(t) = \exp(t)e_1$로 같습니다.
:::

## 확인 질문

:::check[(4)에서 고유벡터 $z$ 대신 $iz$를 쓰면 (2)의 두 해는 어떻게 바뀌는가?]
$iz = \iota(-w) + i\,\iota(u)$이므로 $u$, $w$ 자리에 $-w$, $u$가 들어갑니다. (2)의 식에 넣으면 새 $x$는 $\exp(at)(-\cos(bt)w - \sin(bt)u) = -y(t)$이고, 새 $y$는 $\exp(at)(-\sin(bt)w + \cos(bt)u) = x(t)$입니다. 두 해가 서로 자리를 바꾸고 부호가 하나 바뀔 뿐이므로 두 해가 생성하는 $S_A$의 부분공간은 같습니다.
:::

:::check[$a < 0$이면 (2)의 해는 $t$가 커질 때 어떻게 되는가?]
$|\cos(bt)| \le 1$, $|\sin(bt)| \le 1$([[cosine-and-sine|코사인과 사인]]의 (4))이므로 $x(t)$와 $y(t)$의 각 성분의 절댓값은 $\exp(at)(|u_j| + |w_j|)$ 이하입니다. $a < 0$이면 [[exponential-function|지수함수]]의 (4)에 의해 $t$가 커질 때 $\exp(at)$가 $0$에 한없이 가까워지므로 두 해도 원점에 다가갑니다.
:::
