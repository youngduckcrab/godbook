---
title: 한 매개변수 부분군
title_en: One-Parameter Subgroups
aliases: [일변수 부분군, 일매개변수 부분군, 한 매개변수 부분군의 분류, one-parameter subgroup, one-parameter group]
kind: theorem
field: lie-groups
msc: ["22E15", "15A16"]
level: undergrad
summary: 실수의 덧셈군에서 가역행렬의 군으로 가는 연속인 군 준동형을 한 매개변수 부분군이라 한다. 이런 준동형은 모두 t 에서의 값이 exp(tX) 인 꼴이고 행렬 X 는 하나로 정해진다. 따라서 연속이기만 하면 미분가능하다.
requires: [absolute-value, matrix-over-a-ring, invertible-matrix-over-a-domain, invertible-matrix-over-a-field, group-homomorphism, number-groups, continuity-in-metric-spaces, oriented-integral, change-of-variables, chain-rule, matrix-valued-functions, matrix-exponential, matrix-space-metric, realification-of-complex-matrices, complex-matrix-exponential-laws, unit-circle-parametrization, complex-field, modulus-of-complex-number, rotation-group, periodicity-of-trigonometric-functions, cosine-and-sine, definition-of-pi, complex-exponential-function]
proof: full
sources:
  - ref: gorodnik-lie-groups
    loc: "1.1절 Lie groups and one-parameter groups, Definition 1.2 (p.3), Theorem 1.4 (p.4)와 증명 (p.5)"
    checked: original
    note: "출처는 연속인 준동형 ℝ → GL_d(ℝ) 를 one-parameter group 이라 부르고, 모두 exp(tA) 꼴임을 보인다. 증명은 단위행렬 근처에서 제곱근이 하나뿐이라는 것으로 σ(ε/2^m) = exp(εA/2^m) 를 얻고, 이진 유리수에서의 등식을 연속으로 모든 실수에 넓힌다. 이 항목은 제곱근을 쓰지 않고 적분으로 미분가능을 먼저 얻는다. 출처는 이 정리에서 연속인 준동형이 저절로 해석적이라는 것이 나온다고 적는다."
  - ref: hall-groups-and-representations
    loc: "Chapter 3 Lie Algebras and the Exponential Mapping, 4절 Further Properties of the Matrix Exponential, Definition 3.11, Theorem 3.12 (p.35)와 증명 (p.35–36); 2절 Computing the Exponential of a Matrix, 2.1소절의 예 (p.29–30); Chapter 2 Matrix Lie Groups, 8절 Exercises, Exercise 16 (p.25)"
    checked: original
    note: "출처 Definition 3.11 은 연속, A(0) = I, A(t + s) = A(t)A(s) 를 만족하는 함수 ℝ → GL(n; ℂ) 를 one-parameter group 이라 한다. Theorem 3.12 의 증명은 매끄러운 함수 f 를 곱해 적분한 ∫A(t + s)f(s)ds = A(t)∫A(s)f(s)ds 로 A 가 매끄러움을 보이고, A(t) = A(t/m)^m 의 극한으로 exp(tX) 를 얻는다. 이 항목은 f 없이 길이 a 인 구간에서의 적분을 쓰고, 마지막은 γ(t)exp(−tX) 의 도함수가 영행렬이라는 것으로 한다. 예시 '값이 회전행렬인 한 매개변수 부분군'의 행렬 지수는 출처 2.1소절의 예 가운데 하나이다. 예시 '실수에서 원으로 가는 연속인 준동형'은 출처 Exercise 16 의 물음이고, 출처도 Theorem 3.12 에서 n = 1 로 두면 그 답이 나온다고 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이다. 행렬과 $M_{n \times n}(F)$, 단위행렬 $I_n$, 복소수로 옮긴 행렬 $\iota(A)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 군 $GL_n(F)$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 것이다. $M_{n \times n}(F)$에는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 거리를, $GL_n(F)$에는 그 부분공간 거리를, $\mathbb{R}$에는 보통의 거리를 준다. 행렬 지수 $\exp$는 [[matrix-exponential|행렬 지수]], 군 준동형은 [[group-homomorphism|군 준동형]], 실수의 덧셈군 $(\mathbb{R}, +)$는 [[number-groups|수로 이루어진 군]]의 것이다. 행렬값 함수의 미분은 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 뜻이다.

$(\mathbb{R}, +)$에서 $GL_n(F)$로의 군 준동형이고 연속인 함수 $\gamma : \mathbb{R} \to GL_n(F)$를 $GL_n(F)$의 **한 매개변수 부분군**(one-parameter subgroup)이라 한다. 곧 $\gamma$는 연속이고, 모든 실수 $s$, $t$에서 $\gamma(s + t) = \gamma(s)\gamma(t)$이다. 이름은 부분군이지만 상이 아니라 함수 $\gamma$를 가리킨다.

1. (행렬 지수로 만든 것) $X \in M_{n \times n}(F)$이면 $t$에서의 값이 $\exp(tX)$인 함수 $\mathbb{R} \to GL_n(F)$는 한 매개변수 부분군이다.
2. (한 매개변수 부분군은 모두 이 꼴이다) $\gamma$가 $GL_n(F)$의 한 매개변수 부분군이면, 모든 실수 $t$에서
   $$
   \gamma(t) = \exp(tX)
   $$
   인 $X \in M_{n \times n}(F)$가 정확히 하나 있다. $\gamma$는 모든 $t$에서 미분가능하고 $\gamma'(t) = X\gamma(t) = \gamma(t)X$이며, $X = \gamma'(0)$이다.
3. (한 점에서의 연속) 군 준동형 $\gamma : \mathbb{R} \to GL_n(F)$가 $0$에서 연속이면 모든 점에서 연속이고, 따라서 한 매개변수 부분군이다.
4. (작은 구간이 정한다) $\gamma$와 $\eta$가 $GL_n(F)$의 한 매개변수 부분군이고, $\delta > 0$이 있어 $|t| < \delta$인 모든 $t$에서 $\gamma(t) = \eta(t)$이면, $\gamma = \eta$이다.
5. (옮기기) $\gamma$가 한 매개변수 부분군이고 $X = \gamma'(0)$이라 하자.
   - (i) $c$가 실수이면 $t$에서의 값이 $\gamma(ct)$인 함수는 한 매개변수 부분군이고 $0$에서의 미분계수는 $cX$이다.
   - (ii) $P \in GL_n(F)$이면 $t$에서의 값이 $P\gamma(t)P^{-1}$인 함수는 한 매개변수 부분군이고 $0$에서의 미분계수는 $PXP^{-1}$이다.
   - (iii) $F = \mathbb{C}$라 하자. 모든 $t$에서 $\gamma(t)$가 실행렬을 복소수로 옮긴 행렬인 것은 정확히 $X = \iota(X_0)$인 실행렬 $X_0$이 있을 때이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$ and let $n$ be a natural number. Matrices and $M_{n \times n}(F)$, the identity matrix $I_n$ and the matrix $\iota(A)$ carried to the complex numbers are those of the entry on matrices over a ring, and the group $GL_n(F)$ is that of the entry on invertible matrices over an integral domain. We give $M_{n \times n}(F)$ the distance of the entry on the metric on spaces of matrices, $GL_n(F)$ the subspace distance, and $\mathbb{R}$ its usual distance. The matrix exponential $\exp$ is that of its entry, group homomorphisms are those of their entry, and the additive group $(\mathbb{R}, +)$ of real numbers is that of the entry on groups of numbers. Differentiation of matrix-valued functions is in the sense of the entry on laws of the complex matrix exponential.

A continuous function $\gamma : \mathbb{R} \to GL_n(F)$ that is a group homomorphism from $(\mathbb{R}, +)$ to $GL_n(F)$ is called a **one-parameter subgroup** of $GL_n(F)$. That is, $\gamma$ is continuous and $\gamma(s + t) = \gamma(s)\gamma(t)$ for all real numbers $s$, $t$. Despite the name, it refers to the function $\gamma$ and not to its image.

1. (Those made from the matrix exponential) If $X \in M_{n \times n}(F)$, then the function $\mathbb{R} \to GL_n(F)$ with value $\exp(tX)$ at $t$ is a one-parameter subgroup.
2. (All one-parameter subgroups are of this form) If $\gamma$ is a one-parameter subgroup of $GL_n(F)$, then there is exactly one $X \in M_{n \times n}(F)$ such that for every real number $t$
   $$
   \gamma(t) = \exp(tX).
   $$
   The function $\gamma$ is differentiable at every $t$ with $\gamma'(t) = X\gamma(t) = \gamma(t)X$, and $X = \gamma'(0)$.
3. (Continuity at one point) If a group homomorphism $\gamma : \mathbb{R} \to GL_n(F)$ is continuous at $0$, then it is continuous at every point, and hence is a one-parameter subgroup.
4. (A small interval determines it) If $\gamma$ and $\eta$ are one-parameter subgroups of $GL_n(F)$ and there is $\delta > 0$ such that $\gamma(t) = \eta(t)$ for all $t$ with $|t| < \delta$, then $\gamma = \eta$.
5. (Transformations) Let $\gamma$ be a one-parameter subgroup and $X = \gamma'(0)$.
   - (i) If $c$ is a real number, then the function with value $\gamma(ct)$ at $t$ is a one-parameter subgroup with derivative $cX$ at $0$.
   - (ii) If $P \in GL_n(F)$, then the function with value $P\gamma(t)P^{-1}$ at $t$ is a one-parameter subgroup with derivative $PXP^{-1}$ at $0$.
   - (iii) Let $F = \mathbb{C}$. All the $\gamma(t)$ are real matrices carried to the complex numbers exactly when there is a real matrix $X_0$ with $X = \iota(X_0)$.
:::

## 직관

일정한 빠르기로 도는 회전목마를 생각해 봅시다. $s$초 동안 돈 다음 $t$초 동안 더 돌면 $s + t$초 동안 돈 것과 같습니다. 한 매개변수 부분군은 이렇게 시간을 더하는 것이 행렬을 곱하는 것으로 바뀌는 움직임입니다. 이런 움직임은 언제 보아도 똑같이 움직이므로, 출발하는 순간의 속도 $X$ 하나가 모든 시각을 정합니다. (2)가 그 말이고, 답은 $\exp(tX)$입니다.

놀라운 것은 처음에 연속만 가정했다는 점입니다. 속도를 말하려면 미분가능해야 하는데, 그것은 저절로 따라 나옵니다. 까닭은 적분에 있습니다. 연속함수를 적분하면 미분가능한 함수가 됩니다. 그런데 $\gamma$를 길이가 $a$인 구간에서 적분한 것은 $\gamma(t)$에 고정된 행렬 $P$를 곱한 것과 같습니다. $a$가 작으면 $P$는 $aI_n$에 가까워 가역이고, 그러면 $\gamma(t)$ 자신도 미분가능한 함수에 $P^{-1}$을 곱한 것이 됩니다.

준동형이라는 가정은 $\gamma(t)$를 적분 기호 밖으로 꺼내는 데 쓰이고, 연속이라는 가정은 적분할 수 있다는 것, 적분을 미분할 수 있다는 것, $P$가 가역이라는 것에 쓰입니다.

## 증명

:::idea
$F = \mathbb{R}$에서 $P = \int_0^a \gamma$로 두면 $\gamma(t)P = \int_t^{t+a} \gamma$이다. $P$가 가역이도록 $a$를 작게 잡아 $\gamma$가 미분가능함을 얻고, $\gamma(t)\exp(-tX)$의 도함수가 영행렬임을 보인다. $F = \mathbb{C}$이면 두 배 크기의 실행렬로 옮긴다.
:::

:::hint
모든 $s \in [0, a]$에서 $\lVert \gamma(s) - I_n \rVert_F \le \frac{1}{2n}$이면 $\frac{1}{a}P - I_n$의 성분은 모두 절댓값이 $\frac{1}{2n}$ 이하이다.
:::

:::hint
$\gamma'(t) = (\gamma(t + a) - \gamma(t))P^{-1} = \gamma(t)(\gamma(a) - I_n)P^{-1}$이다.
:::

:::proof
준동형 $\gamma$에 대하여 $\gamma(0) = I_n$이다. 행렬값 함수의 미분의 규칙은 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (5)와 (6)의 것이다.

**(1)** 복소 행렬 지수의 법칙의 (2)에 의해 $\exp(tX)$는 가역이고 $\exp((s + t)X) = \exp(sX)\exp(tX)$이며, 그 (6)에 의해 연속이다.

**(3)** $t$와 $h$가 실수이면 $\gamma(t + h) - \gamma(t) = \gamma(t)(\gamma(h) - I_n)$이므로
$$
\begin{aligned}
&\lVert \gamma(t + h) - \gamma(t) \rVert_F \\
&\quad \le \lVert \gamma(t) \rVert_F \lVert \gamma(h) - \gamma(0) \rVert_F
\end{aligned}
$$
이다. $0$에서 연속이면 $h$가 $0$에 가까울 때 오른쪽이 얼마든지 작아지므로 $\gamma$는 $t$에서 연속이다.

**(2)의 유일성** 모든 $t$에서 $\exp(tX) = \exp(tY)$이면 복소 행렬 지수의 법칙의 (7)에 의해 $X = Y$이다.

**(2)의 존재, $F = \mathbb{R}$인 경우.** $\gamma$는 연속이고 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (iii)에 의해 [[matrix-valued-functions|행렬값 함수]]의 뜻에서도 연속이다. $\gamma$가 $0$에서 연속이므로 $a > 0$이 있어 모든 $s \in [0, a]$에서 $\lVert \gamma(s) - I_n \rVert_F \le \frac{1}{2n}$이다. $P = \int_0^a \gamma$라 하자. 이 적분은 행렬값 함수의 (7)의 (i)에 의해 있다.

*$P$는 가역이다.* $M = \frac{1}{a}P$라 하자. $[0, a]$에서 $\gamma(s) - I_n$의 성분의 절댓값은 $\frac{1}{2n}$ 이하이므로, [[oriented-integral|방향 있는 적분]]의 (3)을 성분마다 써서 $P - aI_n$의 성분의 절댓값이 $\frac{a}{2n}$ 이하임을 얻는다. 따라서 $M - I_n$의 $n^2$개의 성분의 절댓값은 $\frac{1}{2n}$ 이하이고 $\lVert M - I_n \rVert_F \le \frac{1}{2}$이다. $Mx = 0$인 $x \in \mathbb{R}^n$을 $n \times 1$ 행렬로 보면 $x = -(M - I_n)x$이므로 $\lVert x \rVert_F \le \frac{1}{2}\lVert x \rVert_F$이고, $x = 0$이다. [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)에 의해 $M$은 가역이고 $P = aM$도 가역이다.

*$\gamma$는 미분가능하다.* $G(t) = \int_0^t \gamma$라 하면 행렬값 함수의 (7)의 (iv)에 의해 $G$는 미분가능하고 $G'(t) = \gamma(t)$이다. $t$가 실수이면 같은 (7)의 (iii)과 $\gamma(t)\gamma(s) = \gamma(t + s)$, [[change-of-variables|치환적분]]의 (3), 방향 있는 적분의 (2)에 의해
$$
\begin{aligned}
\gamma(t)P &= \int_0^a \gamma(t + s)\,ds \\
&= \int_t^{t+a} \gamma \\
&= G(t + a) - G(t)
\end{aligned}
$$
이다. [[chain-rule|연쇄 법칙]]에 의해 오른쪽은 $t$에 대하여 미분가능하고 미분계수는 $\gamma(t + a) - \gamma(t) = \gamma(t)(\gamma(a) - I_n)$이다. 오른쪽에 상수 행렬 $P^{-1}$을 곱하면, $\gamma$는 미분가능하고
$$
\begin{gathered}
\gamma'(t) = \gamma(t)X, \\
X = (\gamma(a) - I_n)P^{-1}
\end{gathered}
$$
이다.

*$\gamma(t) = \exp(tX)$이다.* $\exp(-tX)$의 $t$에서의 미분계수는 $-X\exp(-tX)$이므로, $\gamma(t)\exp(-tX)$의 미분계수는
$$
\begin{aligned}
&\gamma(t)X\exp(-tX) \\
&\quad - \gamma(t)X\exp(-tX) = O
\end{aligned}
$$
이다. 따라서 이 함수는 상수함수이고 $0$에서의 값은 $I_n$이다. $\exp(-tX)$의 역행렬은 $\exp(tX)$이므로 $\gamma(t) = \exp(tX)$이다.

**(2)의 존재, $F = \mathbb{C}$인 경우.** [[realification-of-complex-matrices|복소 행렬을 실행렬로 옮기기]]의 (1), (3), (4)에 의해 $\mathsf{R}_n \circ \gamma$는 $GL_{2n}(\mathbb{R})$의 한 매개변수 부분군이다. 실수의 경우에 의해 $\mathsf{R}_n(\gamma(t)) = \exp(tZ)$인 $2n \times 2n$ 실행렬 $Z$가 있고, 이 함수는 미분가능하며 $0$에서의 미분계수는 $Z$이다. 복소 행렬 지수의 법칙의 (5)의 (i)에 의해 $\gamma$도 미분가능하고 $X = \gamma'(0)$으로 두면 $Z = \mathsf{R}_n(X)$이다. 복소 행렬을 실행렬로 옮기기의 (6)에 의해 모든 $t$에서
$$
\begin{aligned}
\mathsf{R}_n(\gamma(t)) &= \exp(t\,\mathsf{R}_n(X)) \\
&= \mathsf{R}_n(\exp(tX))
\end{aligned}
$$
이고, $\mathsf{R}_n$이 단사이므로 $\gamma(t) = \exp(tX)$이다.

**(2)의 미분** $\gamma(t) = \exp(tX)$이므로 복소 행렬 지수의 법칙의 (6)에서 나온다.

**(4)** (2)에 의해 $\gamma(t) = \exp(tX)$, $\eta(t) = \exp(tY)$이다. 복소 행렬 지수의 법칙의 (7)에 의해 $X = Y$이다.

**(5)** (2)에 의해 $\gamma(t) = \exp(tX)$이다. (i) $\gamma(ct) = \exp(t(cX))$이므로 (1)과 (2)에서 나온다. (ii) [[matrix-exponential|행렬 지수]]의 (7)에 의해 $P\gamma(t)P^{-1} = \exp(tPXP^{-1})$이다. (iii) 모든 $t$에서 $\gamma(t)$의 성분의 허수부가 $0$이면, 허수부의 미분계수도 $0$이므로 $X = \gamma'(0)$의 성분의 허수부가 $0$이다. 거꾸로 $X = \iota(X_0)$이면 행렬 지수의 (3)에 의해 $\exp(tX) = \iota(\exp(tX_0))$이다.
:::

## 예시와 반례

:::example[값이 회전행렬인 한 매개변수 부분군]
실수 $t$에서의 값이
$$
\gamma(t) = \begin{pmatrix} \cos t & -\sin t \\ \sin t & \cos t \end{pmatrix}
$$
인 함수를 봅시다. [[rotation-group|직교군과 회전군]]의 (4)의 (i)의 동형사상에 $\exp(it)$를 넣은 것이므로 $\gamma(s + t) = \gamma(s)\gamma(t)$이고, 성분이 연속입니다. 따라서 $\gamma$는 한 매개변수 부분군입니다. $\mathsf{R}_1$로 쓰면 $\gamma(t) = \mathsf{R}_1((\exp(it))) = \exp(t\,\mathsf{R}_1((i)))$이므로
$$
\gamma'(0) = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}
$$
입니다. $\gamma(2\pi) = I_2$이므로 $\gamma$는 단사가 아닙니다.
:::

:::example[실수에서 원으로 가는 연속인 준동형]
$\mathbb{T}$가 절댓값이 $1$인 복소수의 군 [[unit-circle-parametrization|원 𝕋]]이고 $\varphi : \mathbb{R} \to \mathbb{T}$가 연속인 군 준동형이라 합시다. $1 \times 1$ 행렬 $(\varphi(t))$를 값으로 하는 함수는 $GL_1(\mathbb{C})$의 한 매개변수 부분군이므로, (2)에 의해 $\varphi(t) = \exp(tz)$인 복소수 $z$가 있습니다. 모든 $t$에서 $1 = |\exp(tz)| = \exp(t\operatorname{Re} z)$이므로 $\operatorname{Re} z = 0$입니다. 따라서 $\varphi(t) = \exp(i\alpha t)$인 실수 $\alpha$가 있고, (2)의 유일성에 의해 하나뿐입니다.
:::

:::counterexample[두 한 매개변수 부분군을 곱한 함수]
$X = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $Y = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$이고 $\beta(t) = \exp(tX)\exp(tY)$라 합시다. $\beta$는 연속이고 $\beta(0) = I_2$이지만 한 매개변수 부분군이 아닙니다.
$$
\beta(t) = \begin{pmatrix} 1 + t^2 & t \\ t & 1 \end{pmatrix}
$$
이므로 $\beta(2) = \begin{pmatrix} 5 & 2 \\ 2 & 1 \end{pmatrix}$이고 $\beta(1)^2 = \begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}$이어서 $\beta(1 + 1) \ne \beta(1)\beta(1)$입니다. $\beta'(0) = X + Y$이지만 $\beta(t)$는 $\exp(t(X + Y))$가 아닙니다. $0$에서의 속도가 모든 시각을 정한다는 것은 준동형일 때의 말입니다.
:::

## 확인 질문

:::check[상이 $\{I_n\}$인 한 매개변수 부분군은 무엇인가?]
모든 $t$에서 값이 $I_n$인 상수함수이고, (2)의 $X$는 $O$입니다. $X = \gamma'(0)$이고 상수함수의 미분계수가 $O$이기 때문입니다.
:::

:::check[$\gamma(1) = \eta(1)$인 두 한 매개변수 부분군은 같은가?]
같지 않을 수 있습니다. 첫째 예시의 $\gamma$로 $\eta_1(t) = \gamma(2\pi t)$, $\eta_2(t) = I_2$라 하면 $\eta_1(1) = \eta_2(1) = I_2$이지만 $\eta_1(\frac{1}{2}) = -I_2$입니다. (4)는 $0$을 품는 한 열린구간의 모든 점에서 같을 것을 요구합니다.
:::
