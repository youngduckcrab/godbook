---
title: 리우빌 공식
title_en: Liouville's Formula
aliases: [아벨 항등식, 아벨–리우빌 공식, 행렬해의 행렬식, Abel's identity, Liouville's formula, Abel–Liouville formula]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30"]
level: undergrad
summary: "연속인 행렬값 함수 A 로 정한 동차 선형 연립 방정식 x′ = A(t)x 의 행렬해 X 에 대하여 det X 는 미분가능하고 (det X)′(t) = tr A(t)·det X(t) 이다. 따라서 det X(t) = det X(s)·exp(∫ₛᵗ tr A) 이고, det X 는 모든 시각에서 0 이거나 어느 시각에서도 0 이 아니다."
requires: [mathematical-induction, fundamental-theorem-of-calculus-second-form, antiderivative-and-integral-of-power, real-number-arithmetic, interval, real-valued-function, continuous-function, continuity-of-sum-and-product, derivative, oriented-integral, exponential-function, laws-of-exponential-function, natural-logarithm, real-function-space, linear-map, finite-sum-of-vectors, matrix, matrix-product, determinant, trace, ode-integral-solutions, first-order-linear-equation, matrix-valued-functions, linear-system-existence-and-uniqueness, fundamental-matrix]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "3.4절 General linear first-order systems, 식 (3.90), Lemma 3.11 과 그 증명 (p.83); 연습문제 3.26, 3.27 (p.85), 3.30 (p.86)"
    checked: original
    note: "출처 (3.90)(p.83)은 n 개의 해를 열로 하는 행렬의 행렬식을 Wronski determinant W(t) 라 부르고, Lemma 3.11(p.83)은 W(t) = W(t₀)exp(∫_{t₀}^t tr(A(s))ds) 를 진술하며 이것을 Abel's identity 또는 Liouville's formula 라 부른다. (3)의 식이 그것이다. 출처의 증명은 Π(t + ε, t) = I + A(t)ε + o(ε) 와 연습문제 3.26(p.85)의 det(I + εA + o(ε)) = 1 + ε tr(A) + o(ε)(힌트: 조르당 표준형)로 Ẇ = tr(A)W 를 얻은 뒤 'This equation is separable' 이라 하고 끝낸다. 이 항목은 (2)를 행렬값 함수의 행렬식의 도함수(한 행씩 미분한 행렬의 행렬식의 합)와 행렬식의 행마다의 선형성·같은 두 행 조건으로 증명하고, (3)은 W 가 0 이 될 수 있으므로 변수분리 대신 1단원의 동차 1계 선형 방정식의 해의 식으로 얻는다. 출처 연습문제 3.30(p.86)은 힌트로 (3.91)을 쓰라고 한다. 이 항목은 출처의 W(t) 를 det X(t) 로 쓴다. 반례 '실수 전체에서는 행렬해가 될 수 없는 행렬값 함수'의 계수 A(t) = X′(t)X(t)⁻¹ 는 출처 p.83 이 n 개의 일차독립인 해가 방정식을 A(t) = U̇(t)U(t)⁻¹ 로 정한다고 적는 것과 같은 계산이다. 예시 '행렬해를 구하지 않고 얻는 행렬식'의 계수의 대각성분 t 는 출처 연습문제 3.27(p.85)의 A(t) 의 대각성분과 같다."
  - ref: lebl-diffyqs
    loc: "2.3.1소절 Linear independence 의 첫 문단 (p.91)"
    checked: original
    note: "출처 p.91 은 많은 교과서가 Wronskian 을 쓰지만 왜 되는지 보기 어렵고 꼭 필요하지 않다고 적고, 일차독립을 다른 방법으로 보인다. 이 항목은 n 개의 해를 열로 한 행렬의 행렬식을 다룬다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(예 (2)의 X′ = AX, det X = 1, tr A = 0 재계산). 독립 검토 없음."
added: 2026-12-02
---

:::statement
$n$은 자연수이고 $I$는 구간이며 $A : I \to M_{n \times n}$은 연속인 행렬값 함수이다. 행렬값 함수, 그 성분 함수와 연속, 미분가능, 실함수 $\det X$는 [[matrix-valued-functions|행렬값 함수]]의 것이고, 대각합 $\operatorname{tr}$은 [[trace|대각합]], 행렬식은 [[determinant|행렬식]]의 것이다. 동차 선형 연립 방정식 $x' = A(t)x$는 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 것이고, 행렬해와 $\Psi(t, s)$는 [[fundamental-matrix|기본해 행렬]]의 것이다. 방향 있는 적분은 [[oriented-integral]]의 것이고, $\exp$는 [[exponential-function|지수함수]]이다. $t \in I$에서의 값이 $\operatorname{tr} A(t)$인 실함수를 $\operatorname{tr} A$로 쓴다.

1. ($\operatorname{tr} A$는 연속) $\operatorname{tr} A : I \to \mathbb{R}$는 연속함수이다. 따라서 $I$의 어느 두 점 사이에서도 적분가능하다.
2. (행렬식의 도함수) $X$가 $x' = A(t)x$의 행렬해이면 $\det X$는 미분가능한 함수이고, 모든 $t \in I$에서
   $$
   (\det X)'(t) = \operatorname{tr} A(t) \cdot \det X(t)
   $$
   이다.
3. (리우빌 공식) $X$가 행렬해이면 모든 $t$, $s \in I$에서
   $$
   \begin{aligned}
   &\det X(t) \\
   &\quad = \det X(s) \exp\Bigl(\int_s^t \operatorname{tr} A\Bigr)
   \end{aligned}
   $$
   이다. 특히 모든 $t$, $s \in I$에서 $\det \Psi(t, s) = \exp\bigl(\int_s^t \operatorname{tr} A\bigr)$이다.
4. (0이 되는 시각) $X$가 행렬해이면, 모든 $t \in I$에서 $\det X(t) = 0$이거나, 모든 $t \in I$에서 $\det X(t) \ne 0$이다. 모든 $t \in I$에서 $\operatorname{tr} A(t) = 0$이면 $\det X$는 상수함수이다.
:::

:::english
$n$ is a natural number, $I$ is an interval and $A : I \to M_{n \times n}$ is a continuous matrix-valued function. Matrix-valued functions, their entry functions and continuity, differentiability and the real function $\det X$ are those of the entry on matrix-valued functions; the trace $\operatorname{tr}$ is that of its entry, and determinants are those of their entry. The homogeneous linear system $x' = A(t)x$ is that of the entry on existence and uniqueness for linear systems, and matrix solutions and $\Psi(t, s)$ are those of the entry on fundamental matrices. Oriented integrals are those of their entry, and $\exp$ is the exponential function. We write $\operatorname{tr} A$ for the real function whose value at $t \in I$ is $\operatorname{tr} A(t)$.

1. ($\operatorname{tr} A$ is continuous) $\operatorname{tr} A : I \to \mathbb{R}$ is a continuous function. Hence it is integrable between any two points of $I$.
2. (The derivative of the determinant) If $X$ is a matrix solution of $x' = A(t)x$, then $\det X$ is a differentiable function and for all $t \in I$
   $$
   (\det X)'(t) = \operatorname{tr} A(t) \cdot \det X(t).
   $$
3. (Liouville's formula) If $X$ is a matrix solution, then for all $t$, $s \in I$
   $$
   \begin{aligned}
   &\det X(t) \\
   &\quad = \det X(s) \exp\Bigl(\int_s^t \operatorname{tr} A\Bigr).
   \end{aligned}
   $$
   In particular, $\det \Psi(t, s) = \exp\bigl(\int_s^t \operatorname{tr} A\bigr)$ for all $t$, $s \in I$.
4. (Times where it vanishes) If $X$ is a matrix solution, then either $\det X(t) = 0$ for all $t \in I$ or $\det X(t) \ne 0$ for all $t \in I$. If $\operatorname{tr} A(t) = 0$ for all $t \in I$, then $\det X$ is a constant function.
:::

## 직관

행렬식은 열 $n$개가 만드는 평행체의 부피에 부호를 붙인 양입니다. 행렬해의 열들은 모두 같은 방정식을 따라 움직이므로, 그 평행체가 시간에 따라 어떻게 늘고 주는지는 계수 $A(t)$가 정합니다. 짧은 시간 동안 열들은 대략 $I_n + hA(t)$를 곱한 만큼 바뀌고, 그 부피 배율은 대략 $1 + h\operatorname{tr} A(t)$입니다. 그래서 부피의 변화율은 부피의 $\operatorname{tr} A(t)$배이고, 이것이 (2)입니다. 증명은 이 어림 대신 행렬식을 한 행씩 미분합니다.

(2)는 부피가 1계 동차 선형 방정식 $u' = \operatorname{tr} A(t)\,u$를 따른다는 말이므로, 1단원의 공식으로 (3)이 나옵니다. 지수함수는 $0$이 되지 않으므로, 부피가 한 시각에서 $0$이면 모든 시각에서 $0$이고, 한 시각에서 $0$이 아니면 어느 시각에서도 $0$이 아닙니다.

## 증명

:::idea
행렬식의 도함수는 한 행씩 미분한 행렬의 행렬식의 합이다. $X' = AX$의 $i$번째 행은 $X$의 행들의 일차결합이고, 행렬식은 $i$번째 행에 대해 선형이며 같은 두 행이 있으면 $0$이므로, $i$번째 항은 $a_{i,i}\det X$가 된다. 그 다음은 1단원의 동차 1계 선형 방정식이다.
:::

:::hint
$X'(t)$의 $i$번째 행의 $q$번째 성분은 $a_{i,1}(t)x_{1,q}(t) + \cdots + a_{i,n}(t)x_{n,q}(t)$입니다.
:::

:::hint
$i$번째 행만 $X(t)$의 $l$번째 행으로 바꾼 행렬은 $l \ne i$이면 같은 두 행을 가집니다.
:::

:::proof
"행렬값 (n)"은 [[matrix-valued-functions|행렬값 함수]]의 번호이고 "합 (n)"은 [[finite-sum-of-vectors|벡터의 유한 합]]의 성질이다. 실수의 열의 합은 벡터공간 $\mathbb{R}$에서의 합이다.

**(1).** $\operatorname{tr} A(t)$는 $k$번째 항이 $a_{k,k}(t)$인 길이 $n$인 실수의 열의 합이다([[trace|대각합]]의 정의). $A$가 연속이므로 성분 함수 $a_{k,k}$는 모두 연속이다(행렬값 함수의 연속의 정의). 연속함수의 열 $f_1, \dots, f_m$에 대하여 $t$에서의 값이 $f_1(t) + \cdots + f_m(t)$인 함수가 연속이라는 것을 $m$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $m = 0$이면 값이 $0$인 상수함수이므로 [[continuous-function]]에 의해 연속이고, $m$에서 성립하면 합의 정의에 의해 $m + 1$개의 합은 $m$개의 합에 $f_{m+1}$을 더한 것이므로 [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (1)에 의해 연속이다. 뒤 문장은 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)이다.

**(2).** $t \in I$를 정하고, $X(t)$의 $l$번째 행을 $r_l \in \mathbb{R}^n$이라 하자. 곧 $r_l$의 $q$번째 값은 $x_{l,q}(t)$이다.

*$X'(t)$의 행.* 행렬해의 정의에 의해 $X'(t) = A(t)X(t)$이므로, [[matrix-product|행렬의 곱]]의 (2)에 의해 $X'(t)$의 $(i, q)$ 성분은 $l$번째 항이 $a_{i,l}(t)x_{l,q}(t)$인 실수의 열의 합이다. 한편 $y \in \mathbb{R}^n$을 $q$번째 값 $y_q$로 보내는 함수 $\mathbb{R}^n \to \mathbb{R}$는 $\mathbb{R}^n$의 연산의 정의([[real-function-space|실숫값 함수의 공간]])에 의해 [[linear-map|선형사상]]이므로, 그 (T5)에 의해 $\mathbb{R}^n$의 원소 $a_{i,1}(t)r_1 + \cdots + a_{i,n}(t)r_n$의 $q$번째 값은 같은 합이다. 따라서 $X'(t)$의 $i$번째 행은 $a_{i,1}(t)r_1 + \cdots + a_{i,n}(t)r_n$이다.

*행 하나를 바꾼 행렬식.* $i \in \{1, \dots, n\}$와 $y \in \mathbb{R}^n$에 대하여, $i$번째 행이 $y$이고 나머지 행은 $X(t)$의 같은 번호의 행인 $n \times n$ 행렬을 $M_i(y)$라 하자([[matrix|행렬]]의 정의와 (G)에 의해 성분 $(j, q)$를 $j = i$이면 $y_q$, $j \ne i$이면 $x_{j,q}(t)$로 정한 행렬). $y$를 $\det M_i(y)$로 보내는 함수를 $L_i : \mathbb{R}^n \to \mathbb{R}$라 하자. 실수 $\alpha$, $\beta$와 $y$, $z \in \mathbb{R}^n$에 대하여 $M_i(y)$, $M_i(z)$, $M_i(\alpha y + \beta z)$는 $i$번째 행을 뺀 모든 행에서 같고, $M_i(\alpha y + \beta z)$의 $i$번째 행은 $\alpha y + \beta z$이므로, [[determinant|행렬식]]의 (1)의 (i)에 의해 $L_i(\alpha y + \beta z) = \alpha L_i(y) + \beta L_i(z)$이다. 선형사상의 (T3)에 의해 $L_i$는 선형사상이다. $l \ne i$이면 $M_i(r_l)$의 $i$번째 행과 $l$번째 행은 둘 다 $r_l$이므로 행렬식의 (1)의 (ii)에 의해 $L_i(r_l) = 0$이고, $M_i(r_i) = X(t)$이므로 $L_i(r_i) = \det X(t)$이다.

*합.* 행렬값 (5)의 (ii)에 의해 $\det X$는 $t$에서 미분가능하고, $(\det X)'(t)$는 $i$번째 항이 $\det Y_i$인 실수의 열의 합이다. 여기서 $Y_i$는 $i$번째 행이 $X'(t)$의 $i$번째 행이고 나머지 행이 $X(t)$의 행인 행렬, 곧 $M_i\bigl(a_{i,1}(t)r_1 + \cdots + a_{i,n}(t)r_n\bigr)$이다. 선형사상의 (T5)에 의해 $\det Y_i$는 $l$번째 항이 $a_{i,l}(t)L_i(r_l)$인 실수의 열의 합이고, $l \ne i$인 항은 [[real-number-arithmetic|실수의 계산 법칙]]의 (K9)에 의해 $0$이므로 합 (H7)(항이 하나이면 (H0))에 의해 $\det Y_i = a_{i,i}(t)\det X(t)$이다. 따라서 $(\det X)'(t)$는 $i$번째 항이 $a_{i,i}(t)\det X(t)$인 열의 합이고, 합 (H4)와 곱의 교환법칙에 의해 $\bigl(a_{1,1}(t) + \cdots + a_{n,n}(t)\bigr)\det X(t) = \operatorname{tr} A(t)\cdot\det X(t)$이다. $t$는 아무것이나 잡았으므로 $\det X$는 미분가능한 함수이다.

**(3).** (1)에 의해 $\operatorname{tr} A$는 연속이다. [[first-order-linear-equation|1계 선형 방정식]]을 $a = \operatorname{tr} A$, $b$는 값이 $0$인 상수함수, $x_0 = s$로 두고 쓴다. (2)에 의해 $u = \det X$는 $I$ 위의 미분가능한 함수이고 모든 $t$에서 $u'(t) = \operatorname{tr} A(t)\,u(t)$이므로, [[ode-integral-solutions|적분으로 푸는 방정식]]의 해의 정의에 의해 $u$는 $I$ 위에서 동차 방정식 $y' = a(x)\,y$의 해이다. 1계 선형 방정식의 (4)의 (ii)를 $I' = I$, $x_1 = s$에 쓰면 모든 $t \in I$에서 $u(t) = u(s)\exp\bigl(\int_s^t \operatorname{tr} A\bigr)$이다. 특히 $X$를 $t$에서의 값이 $\Psi(t, s)$인 행렬해로 두면 [[fundamental-matrix|기본해 행렬]]의 (5)의 (i)에 의해 $\Psi(s, s) = I_n$이고 행렬식의 (1)의 (iii)에 의해 $\det I_n = 1$이므로 끝 문장이 나온다.

**(4).** [[exponential-function|지수함수]]의 (1)에 의해 지수함수의 값은 양수이다. 어떤 $s$에서 $\det X(s) = 0$이면 (3)과 (K9)에 의해 모든 $t$에서 $\det X(t) = 0$이다. 그렇지 않으면 모든 $s$에서 $\det X(s) \ne 0$이다. 모든 $t$에서 $\operatorname{tr} A(t) = 0$이면 [[oriented-integral]]의 (4)에 의해 $\int_s^t \operatorname{tr} A = 0$이고, 지수함수의 (1)에 의해 $\exp(0) = 1$이므로 (3)에서 $\det X(t) = \det X(s)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[행렬해를 구하지 않고 얻는 행렬식]
$I = \mathbb{R}$, $n = 2$이고
$$
A(t) = \begin{pmatrix} t & 3 \\ -5 & t \end{pmatrix}
$$
라 합시다. $\operatorname{tr} A(t) = 2t$이고 [[antiderivative-and-integral-of-power]]에 의해 $\int_0^t 2u\,du = t^2$이므로, (3)에 의해 $\det \Psi(t, 0) = \exp(t^2)$입니다. 행렬해 $\Psi(t, 0)$ 자체는 아직 구하지 않았지만 그 행렬식은 모든 시각에서 알 수 있습니다. 같은 방정식의 행렬해 $X$가 $X(1) = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$을 만족하면 $\det X(1) = 1$이고 $\int_1^t 2u\,du = t^2 - 1$이므로 $\det X(t) = \exp(t^2 - 1)$입니다.
:::

:::counterexample[실수 전체에서는 행렬해가 될 수 없는 행렬값 함수]
$X(t) = \begin{pmatrix} 1 & t \\ 0 & t \end{pmatrix}$로 정한 행렬값 함수 $X : \mathbb{R} \to M_{2 \times 2}$를 생각합시다. $\det X(t) = t$이므로 $\det X(0) = 0$이고 $\det X(1) = 1$입니다. (4)에 의해, $\mathbb{R}$ 위의 연속인 행렬값 함수 $A$를 어떻게 잡아도 $X$는 $x' = A(t)x$의 행렬해가 아닙니다.

구간 $\mathbb{R}_{>0}$([[natural-logarithm]])로 좁히면 사정이 다릅니다.
$$
A(t) = \begin{pmatrix} 0 & t^{-1} \\ 0 & t^{-1} \end{pmatrix}
$$
은 $\mathbb{R}_{>0}$ 위에서 연속이고, $X'(t) = \begin{pmatrix} 0 & 1 \\ 0 & 1 \end{pmatrix} = A(t)X(t)$이므로 $X$를 $\mathbb{R}_{>0}$로 제한한 것은 행렬해입니다. 이 $A$는 $X'(t)X(t)^{-1}$로 얻은 것이고, $t^{-1}$ 때문에 $0$에서는 정해지지 않습니다. 이때 (3)도 맞습니다. $\operatorname{tr} A(t) = t^{-1}$이고 [[natural-logarithm]]의 (5)에 의해 $\int_s^t u^{-1}\,du = \ln t - \ln s$이므로, [[laws-of-exponential-function|지수함수의 법칙]]의 (2)와 지수함수의 (1)에 의해 $\det X(s)\exp(\ln t - \ln s) = s \cdot t s^{-1} = t = \det X(t)$입니다.
:::

## 확인 질문

:::check[$A(t) = \begin{pmatrix} 1 & t \\ t^2 & -1 \end{pmatrix}$인 방정식의 행렬해 $X$가 $X(2) = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$를 만족하면 $\det X(5)$는 얼마인가?]
모든 $t$에서 $\operatorname{tr} A(t) = 1 + (-1) = 0$이므로 (4)에 의해 $\det X$는 상수함수입니다. 따라서 $\det X(5) = \det X(2) = 1 \cdot 4 - 3 \cdot 2 = -2$입니다.
:::

:::check[$n = 1$이고 $A(t)$의 성분이 $a(t)$일 때 (3)은 무엇을 말하는가?]
[[determinant|행렬식]]의 (2)와 [[trace|대각합]]의 (5)에 의해 $1 \times 1$ 행렬의 행렬식과 대각합은 둘 다 그 성분입니다. 행렬해 $X$의 성분 함수를 $u$라 하면 $u' = au$이고, (3)은 $u(t) = u(s)\exp\bigl(\int_s^t a\bigr)$, 곧 [[first-order-linear-equation|1계 선형 방정식]]의 (4)의 (ii) 그 자체입니다.
:::
