---
title: 복소 행렬 지수의 법칙
title_en: Laws of the Matrix Exponential over the Complex Numbers
aliases: [복소 행렬 지수의 지수 법칙, 복소 행렬 지수의 미분, 켤레전치의 행렬 지수, 전치행렬의 행렬 지수, laws of the complex matrix exponential]
kind: proposition
field: linear-algebra
msc: ["15A16", "22E15"]
level: undergrad
summary: 복소 행렬 X, Y 가 XY = YX 이면 exp(X + Y) = exp(X)exp(Y) 이고, exp(X) 는 늘 가역이며 그 역행렬은 exp(−X) 이다. 전치와 켤레전치는 exp 와 순서를 바꿀 수 있고, det exp(X) = exp(tr X) 이며, t 에서의 값이 exp(tX) 인 함수의 도함수는 X exp(tX) 이다.
requires: [absolute-value, matrix-over-a-ring, matrix-product-over-a-ring, conjugate-transpose, invertible-matrix-over-a-field, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, determinant-over-a-field, trace-over-a-field, complex-schur-triangularization, unitary-matrix, complex-field, complex-series, complex-exponential-function, addition-law-of-complex-exponential, power-of-a-complex-number, interval, derivative, derivative-and-monotonicity, derivative-of-complex-valued-function, matrix-valued-functions, matrix-exponential, derivative-of-matrix-exponential, properties-of-matrix-exponential, matrix-space-metric, realification-of-complex-matrices, definition-of-pi, periodicity-of-trigonometric-functions, cosine-and-sine]
proof: full
sources:
  - ref: hall-groups-and-representations
    loc: "Chapter 3 Lie Algebras and the Exponential Mapping, 1절 The Matrix Exponential, Proposition 3.3 과 증명 (p.28–29), Proposition 3.4 와 증명 (p.29); 4절 Further Properties of the Matrix Exponential, Theorem 3.10 과 증명 (p.34–35); 5절 The Lie Algebra of a Matrix Lie Group, 5.3소절, 5.4소절 (p.37); 10절 Exercises, Exercise 1 (p.50), Exercise 5, 9 (p.51)"
    checked: original
    note: "출처 Proposition 3.3 은 n × n 실행렬이나 복소 행렬에 대하여 (1)–(6) 여섯 성질을 진술하고, 교환하는 두 행렬의 성질은 두 멱급수를 항별로 곱해 증명한다. 이 항목의 (1)은 복소 행렬을 두 배 크기의 실행렬로 옮겨 이미 증명한 실행렬의 법칙에서 얻는다. 출처 Proposition 3.4 는 e^{tX} 의 도함수가 Xe^{tX} = e^{tX}X 라고 진술하고 멱급수를 항별로 미분한다. 출처 Theorem 3.10 은 det(e^X) = e^{trace(X)} 를 X 가 대각화 가능할 때, 멱영일 때, 일반일 때로 나누어 증명한다. 이 항목의 (4)는 슈어 삼각화로 한 번에 한다. 출처 Exercise 1 은 행렬값 함수의 곱의 미분법을 보이라 한다. 이 항목의 (5)의 (ii)에 든다. 예시 '성분이 허수인 행렬의 지수'의 행렬은 Exercise 9 의 E₃ 의 두 배이다. 반례 '시각 1에서 값이 같은 두 행렬'은 e^X 가 단위행렬인데 X 가 영행렬이 아닌 예로, 출처 Exercise 5 의 물음(e^X 가 G 의 원소이지만 X 는 G 의 리 대수의 원소가 아닌 예)에도 G 가 단위행렬 하나로 이루어진 군일 때의 답이 된다. 확인 질문 'X* = −X인 복소 행렬 X의 지수는 어떤 행렬인가?' 는 5.4소절이 유니터리 군의 리 대수를 구하는 계산과, 확인 질문 '복소 행렬 X에서 det exp(X) = 1이면 tr X = 0인가?' 는 5.3소절이 모든 t 에서 t·trace(X) 가 2πi 의 정수배라고 하는 논법과 겹친다."
  - ref: gorodnik-lie-groups
    loc: "1.1절 Lie groups and one-parameter groups, Lemma 1.3 (p.3)과 증명 (p.4)"
    checked: original
    note: "출처 Lemma 1.3 은 실행렬에 대하여 (i) 전치 (ii) 켤레 (iii) 교환하는 두 행렬 (iv) 행렬식의 네 성질을 진술하고, (iii)은 이항 공식으로, (iv)는 조르당 표준형으로 증명한다. 이 항목은 같은 네 성질을 복소 행렬에서 진술한다. 켤레는 행렬 지수 항목의 (7)에 있다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$, $p$, $q$, $r$은 자연수이다. 행렬과 $M_{p \times q}(F)$, 단위행렬 $I_n$, 영행렬 $O$, 켤레 행렬 $\overline{X}$, 복소수로 옮긴 행렬 $\iota(A)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 곱과 전치행렬 $X^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 켤레전치 $X^*$는 [[conjugate-transpose|켤레전치]], 가역과 역행렬은 [[invertible-matrix-over-a-field|체 위의 가역행렬]], 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], 대각합 $\operatorname{tr}$은 [[trace-over-a-field|체 위의 대각합]]의 것이다. 거듭제곱과 행렬 지수 $\exp$는 [[matrix-exponential|행렬 지수]]의 것이고, 행렬식의 등식에 나오는 수의 $\exp$는 $F = \mathbb{R}$이면 실수의 지수함수, $F = \mathbb{C}$이면 [[complex-exponential-function|복소 지수함수]]이다. 노름 $\lVert \cdot \rVert_F$와 거리는 [[matrix-space-metric|행렬 공간의 노름과 거리]], 함수 $\mathsf{R}_{p,q}$와 $\mathsf{R}_n$은 [[realification-of-complex-matrices|복소 행렬을 실행렬로 옮기기]]의 것이다. $F = \mathbb{C}$이면 실수 $t$에 대하여 $tX$는 $\iota(t)X$이다.

**행렬값 함수의 미분.** $J$가 [[interval|구간]]이고 $\Phi : J \to M_{p \times q}(F)$가 함수이며 $t \in J$라 하자. $F = \mathbb{R}$이면 미분가능과 미분계수 $\Phi'(t)$는 [[matrix-valued-functions|행렬값 함수]]의 뜻이다. $F = \mathbb{C}$이면, $\Phi$가 $t$에서 **미분가능하다**는 것은 정확히 모든 $j \in \{1, \dots, p\}$, $k \in \{1, \dots, q\}$에서 $s$에서의 값이 $\Phi(s)_{j,k}$인 함수 $J \to \mathbb{C}$가 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 뜻에서 $t$에서 미분가능할 때이고, 그 미분계수를 $(j, k)$ 성분으로 하는 행렬을 $\Phi'(t)$로 쓴다.

다음이 성립한다. $X, Y \in M_{n \times n}(F)$이다.

1. (교환하는 두 행렬) $XY = YX$이면
   $$
   \begin{aligned}
   \exp(X + Y) &= \exp(X)\exp(Y) \\
   &= \exp(Y)\exp(X)
   \end{aligned}
   $$
   이다.
2. (역행렬과 배수) $\exp(X)$는 가역이고 $\exp(X)^{-1} = \exp(-X)$이다. 모든 실수 $s$, $t$에서 $\exp((s + t)X) = \exp(sX)\exp(tX)$이다. $m$이 $0$ 이상인 정수이면 $\exp(mX) = \exp(X)^m$이고 $\exp(-mX) = (\exp(X)^{-1})^m$이다.
3. (전치와 켤레) $\exp(X^T) = \exp(X)^T$이다. $F = \mathbb{C}$이면 $\exp(\overline{X}) = \overline{\exp(X)}$이고 $\exp(X^*) = \exp(X)^*$이다.
4. (행렬식) $\det \exp(X) = \exp(\operatorname{tr} X)$이다.
5. (미분의 규칙) $J$는 구간이고 $t \in J$이며 $\Phi : J \to M_{p \times q}(F)$는 함수이다.
   - (i) $F = \mathbb{C}$이면 $\Phi$가 $t$에서 미분가능한 것은 정확히 실행렬값 함수 $\mathsf{R}_{p,q} \circ \Phi$가 $t$에서 미분가능할 때이고, 이때 $(\mathsf{R}_{p,q} \circ \Phi)'(t) = \mathsf{R}_{p,q}(\Phi'(t))$이다.
   - (ii) $\Phi$와 $\Psi : J \to M_{p \times q}(F)$, $\Theta : J \to M_{q \times r}(F)$, 실함수 $u : J \to \mathbb{R}$가 $t$에서 미분가능하면, 값이 $\Phi(s) + \Psi(s)$, $u(s)\Phi(s)$, $\Phi(s)\Theta(s)$인 함수는 $t$에서 미분가능하고 미분계수는 차례로 $\Phi'(t) + \Psi'(t)$, $u'(t)\Phi(t) + u(t)\Phi'(t)$, $\Phi'(t)\Theta(t) + \Phi(t)\Theta'(t)$이다. 상수함수는 미분가능하고 미분계수는 $O$이다. $\Phi$가 $t$에서 미분가능하면 $\Phi$는 $t$에서 연속이다.
   - (iii) $\Phi$가 $J$의 모든 점에서 미분가능하고 미분계수가 모두 $O$이면 $\Phi$는 상수함수이다.
   - (iv) (노름으로 쓰기) $D \in M_{p \times q}(F)$에 대하여 $\Phi$가 $t$에서 미분가능하고 $\Phi'(t) = D$인 것은 정확히, 모든 실수 $\varepsilon > 0$에 대하여 $\delta > 0$이 있어 $|s - t| < \delta$인 모든 $s \in J$에서
     $$
     \begin{aligned}
     &\lVert \Phi(s) - \Phi(t) - (s - t)D \rVert_F \\
     &\quad \le \varepsilon |s - t|
     \end{aligned}
     $$
     일 때이다.
6. (행렬 지수의 미분) $t$에서의 값이 $\exp(tX)$인 함수 $\mathbb{R} \to M_{n \times n}(F)$는 모든 실수 $t$에서 미분가능하고, 미분계수는 $X\exp(tX) = \exp(tX)X$이다. 이 함수는 연속이고 $0$에서 값이 $I_n$, 미분계수가 $X$이다.
7. (모든 시각의 값이 행렬을 정한다) $\delta > 0$이고 $|t| < \delta$인 모든 실수 $t$에서 $\exp(tX) = \exp(tY)$이면 $X = Y$이다.

$F = \mathbb{R}$이면 (1), (2)의 앞의 두 문장, (4)는 [[properties-of-matrix-exponential|행렬 지수의 성질]]의 것이고 (6)은 [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 것이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$ and let $n$, $p$, $q$, $r$ be natural numbers. Matrices and $M_{p \times q}(F)$, the identity matrix $I_n$, the zero matrix $O$, the conjugate matrix $\overline{X}$ and the matrix $\iota(A)$ carried to the complex numbers are those of the entry on matrices over a ring; products and the transpose $X^T$ are those of the entry on products and transposes, the conjugate transpose $X^*$ that of its entry, invertibility and inverses those of the entry on invertible matrices over a field, the determinant $\det$ that of the entry on determinants over a commutative ring, and the trace $\operatorname{tr}$ that of the entry on the trace over a field. Powers and the matrix exponential $\exp$ are those of the entry on the matrix exponential, and the $\exp$ of a number in the determinant identity is the real exponential function if $F = \mathbb{R}$ and the complex exponential function if $F = \mathbb{C}$. The norm $\lVert \cdot \rVert_F$ and the distance are those of the entry on the metric on spaces of matrices, and the functions $\mathsf{R}_{p,q}$ and $\mathsf{R}_n$ those of the entry on carrying complex matrices to real ones. If $F = \mathbb{C}$, then $tX$ means $\iota(t)X$ for a real number $t$.

**Differentiating matrix-valued functions.** Let $J$ be an interval, $\Phi : J \to M_{p \times q}(F)$ a function and $t \in J$. If $F = \mathbb{R}$, differentiability and the derivative $\Phi'(t)$ are those of the entry on matrix-valued functions. If $F = \mathbb{C}$, then $\Phi$ is **differentiable** at $t$ exactly when, for all $j \in \{1, \dots, p\}$ and $k \in \{1, \dots, q\}$, the function $J \to \mathbb{C}$ with value $\Phi(s)_{j,k}$ at $s$ is differentiable at $t$ in the sense of the entry on complex-valued functions of a real variable, and $\Phi'(t)$ is the matrix whose $(j, k)$ entry is that derivative.

The following hold. Here $X, Y \in M_{n \times n}(F)$.

1. (Commuting matrices) If $XY = YX$, then
   $$
   \begin{aligned}
   \exp(X + Y) &= \exp(X)\exp(Y) \\
   &= \exp(Y)\exp(X).
   \end{aligned}
   $$
2. (Inverse and multiples) $\exp(X)$ is invertible and $\exp(X)^{-1} = \exp(-X)$. For all real numbers $s$, $t$ we have $\exp((s + t)X) = \exp(sX)\exp(tX)$. If $m$ is an integer with $m \ge 0$, then $\exp(mX) = \exp(X)^m$ and $\exp(-mX) = (\exp(X)^{-1})^m$.
3. (Transpose and conjugate) $\exp(X^T) = \exp(X)^T$. If $F = \mathbb{C}$, then $\exp(\overline{X}) = \overline{\exp(X)}$ and $\exp(X^*) = \exp(X)^*$.
4. (Determinant) $\det \exp(X) = \exp(\operatorname{tr} X)$.
5. (Rules of differentiation) Let $J$ be an interval, $t \in J$ and $\Phi : J \to M_{p \times q}(F)$ a function.
   - (i) If $F = \mathbb{C}$, then $\Phi$ is differentiable at $t$ exactly when the real matrix-valued function $\mathsf{R}_{p,q} \circ \Phi$ is differentiable at $t$, and then $(\mathsf{R}_{p,q} \circ \Phi)'(t) = \mathsf{R}_{p,q}(\Phi'(t))$.
   - (ii) If $\Phi$ and $\Psi : J \to M_{p \times q}(F)$, $\Theta : J \to M_{q \times r}(F)$ and the real function $u : J \to \mathbb{R}$ are differentiable at $t$, then the functions with values $\Phi(s) + \Psi(s)$, $u(s)\Phi(s)$, $\Phi(s)\Theta(s)$ are differentiable at $t$, with derivatives $\Phi'(t) + \Psi'(t)$, $u'(t)\Phi(t) + u(t)\Phi'(t)$, $\Phi'(t)\Theta(t) + \Phi(t)\Theta'(t)$ respectively. A constant function is differentiable with derivative $O$. If $\Phi$ is differentiable at $t$, then it is continuous at $t$.
   - (iii) If $\Phi$ is differentiable at every point of $J$ and all its derivatives are $O$, then $\Phi$ is constant.
   - (iv) (In terms of the norm) For $D \in M_{p \times q}(F)$, the function $\Phi$ is differentiable at $t$ with $\Phi'(t) = D$ exactly when for every real $\varepsilon > 0$ there is $\delta > 0$ such that for all $s \in J$ with $|s - t| < \delta$
     $$
     \begin{aligned}
     &\lVert \Phi(s) - \Phi(t) - (s - t)D \rVert_F \\
     &\quad \le \varepsilon |s - t|.
     \end{aligned}
     $$
6. (Derivative of the matrix exponential) The function $\mathbb{R} \to M_{n \times n}(F)$ with value $\exp(tX)$ at $t$ is differentiable at every real $t$, with derivative $X\exp(tX) = \exp(tX)X$. It is continuous, its value at $0$ is $I_n$ and its derivative at $0$ is $X$.
7. (The values at all times determine the matrix) If $\delta > 0$ and $\exp(tX) = \exp(tY)$ for all real $t$ with $|t| < \delta$, then $X = Y$.

If $F = \mathbb{R}$, then (1), the first two sentences of (2), and (4) belong to the entry on properties of the matrix exponential, and (6) to the entry on its derivative.
:::

## 직관

실행렬의 지수에 대해서는 이미 지수 법칙, 역행렬, 행렬식, 도함수를 알고 있습니다. 복소 행렬에서 같은 증명을 되풀이하는 대신, 복소 행렬 $X$를 크기가 두 배인 실행렬 $\mathsf{R}_n(X)$로 옮겨 봅니다. 외국어로 된 계약서를 아는 말로 번역해 읽고 결론을 다시 원래 말로 옮기는 것과 비슷합니다. 번역이 덧셈과 곱셈과 지수를 모두 보존하고 서로 다른 행렬을 서로 다른 행렬로 보내므로, 번역본에서 성립하는 등식은 원본에서도 성립합니다. (1), (5), (6)이 이렇게 나옵니다.

행렬식은 이 번역으로 다 얻지 못합니다. $\det \mathsf{R}_n(X)$는 $|\det X|^2$이어서 $\det X$의 절댓값만 알려 주기 때문입니다. 그래서 (4)는 $X$를 위삼각행렬로 바꾸어 직접 봅니다. 위삼각행렬을 거듭제곱하면 대각성분은 저마다 거듭제곱될 뿐이므로, 그 지수의 대각성분은 대각성분의 지수입니다. 그것을 모두 곱하면 대각성분의 합의 지수가 됩니다.

(7)은 행렬 $X$가 $t$에서의 값이 $\exp(tX)$인 함수의 $t = 0$에서의 속도라는 말입니다. $0$ 근처의 움직임을 알면 속도를 알고, 속도를 알면 $X$를 압니다. 한 시각의 위치만 알아서는 모자랍니다.

## 증명

:::idea
(1), (5), (6)은 $\mathsf{R}_n$이 단사이고 합, 곱, 행렬 지수를 보존한다는 것으로 실행렬의 경우에서 옮긴다. (3)은 거듭제곱의 전치와 켤레를 급수의 성분에 넣는다. (4)는 슈어 삼각화로 위삼각행렬의 경우로 바꾼다. (7)은 $0$에서의 미분계수를 비교한다.
:::

:::hint
위삼각행렬 $U$에 대하여 $U^m$도 위삼각행렬이고 그 $(k, k)$ 성분은 $u_{k,k}^m$이다. $m$에 대한 귀납법으로 보인다.
:::

:::proof
**(1)** $F = \mathbb{R}$이면 [[properties-of-matrix-exponential|행렬 지수의 성질]]의 (1)이다. $F = \mathbb{C}$라 하고 $XY = YX$라 하자. [[realification-of-complex-matrices|복소 행렬을 실행렬로 옮기기]]의 (1)에 의해 실행렬 $\mathsf{R}_n(X)$와 $\mathsf{R}_n(Y)$는 서로 교환한다. 그 항목의 (1)과 (6), 그리고 실행렬의 경우에 의해
$$
\begin{aligned}
&\mathsf{R}_n(\exp(X + Y)) \\
&\quad = \exp(\mathsf{R}_n(X) + \mathsf{R}_n(Y)) \\
&\quad = \exp(\mathsf{R}_n(X))\exp(\mathsf{R}_n(Y)) \\
&\quad = \mathsf{R}_n(\exp(X)\exp(Y))
\end{aligned}
$$
이다. $\mathsf{R}_n$이 단사이므로 첫 등식을 얻는다. $X + Y = Y + X$이므로 $X$와 $Y$의 자리를 바꾸면 둘째 등식을 얻는다.

**(2)** $X$와 $-X$는 교환하고 [[matrix-exponential|행렬 지수]]의 (6)에 의해 $\exp(O) = I_n$이므로, (1)에 의해 $\exp(X)\exp(-X) = \exp(-X)\exp(X) = I_n$이다. 이것이 첫 문장이다. $sX$와 $tX$는 교환하므로 (1)에서 둘째 문장을 얻는다. $\exp(0X) = I_n = \exp(X)^0$이고, $\exp(mX) = \exp(X)^m$이면 $\exp((m + 1)X) = \exp(mX)\exp(X) = \exp(X)^{m+1}$이므로, 귀납법으로 $\exp(mX) = \exp(X)^m$이다. 이것을 $-X$에 쓰면 $\exp(-mX) = \exp(-X)^m = (\exp(X)^{-1})^m$이다.

**(3)** $0$ 이상인 모든 정수 $m$에서 $(X^T)^m = (X^m)^T$이다. $m = 0$이면 두 쪽이 $I_n$이고, $m$에서 성립하면 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (5)와 행렬 지수의 (1)의 (i)에 의해 $(X^T)^{m+1} = (X^m)^T X^T = (XX^m)^T = (X^{m+1})^T$이다. 따라서 $\exp(X^T)$의 $(j, k)$ 성분을 정하는 급수의 항은 $\exp(X)$의 $(k, j)$ 성분을 정하는 급수의 항과 같다. 이것이 첫 문장이다.

$F = \mathbb{C}$라 하자. [[matrix-over-a-ring|환 위의 행렬]]의 (8)과 환 위의 행렬의 곱과 전치의 (6)에 의해 켤레를 취하는 것은 곱을 보존하므로 귀납법으로 $\overline{X}^m = \overline{X^m}$이다. $m!$은 실수이므로 $\exp(\overline{X})_{j,k}$를 정하는 급수의 항은 $\exp(X)_{j,k}$를 정하는 급수의 항의 켤레이고, [[complex-series|복소 급수]]의 (6)에 의해 $\exp(\overline{X}) = \overline{\exp(X)}$이다. $X^* = (\overline{X})^T$이므로 두 등식을 이어 $\exp(X^*) = \exp(\overline{X})^T = \exp(X)^*$를 얻는다.

**(4)** $F = \mathbb{R}$이면 행렬 지수의 성질의 (4)이다($\det$와 $\operatorname{tr}$은 실수의 경우 그 항목의 것과 같다). $F = \mathbb{C}$라 하자. [[complex-schur-triangularization|슈어 삼각화]]의 (2)에 의해 [[unitary-matrix|유니터리 행렬]] $Q$와 위삼각행렬 $U$가 있어 $X = QUQ^* = QUQ^{-1}$이다.

$0$ 이상인 모든 정수 $m$에서 $U^m$은 위삼각행렬이고 $(k, k)$ 성분이 $u_{k,k}^m$이다. $m = 0$이면 $I_n$이다. $m$에서 성립한다고 하자. $(U^{m+1})_{j,k} = \sum_{l=1}^{n} (U^m)_{j,l}\, u_{l,k}$에서 $l < j$이면 $(U^m)_{j,l} = 0$이고 $l > k$이면 $u_{l,k} = 0$이다. $j > k$이면 모든 $l$이 둘 가운데 하나에 들므로 합은 $0$이다. $j = k$이면 $l = k$인 항만 남아 합은 $u_{k,k}^m u_{k,k} = u_{k,k}^{m+1}$이다.

따라서 $\exp(U)$의 $(j, k)$ 성분은 $j > k$이면 $0$이고 $j = k$이면 $\sum_{m=0}^{\infty} u_{k,k}^m / m! = \exp(u_{k,k})$이다. [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (ii)와 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]을 되풀이해 쓰면
$$
\begin{aligned}
\det \exp(U) &= \exp(u_{1,1}) \cdots \exp(u_{n,n}) \\
&= \exp(\operatorname{tr} U)
\end{aligned}
$$
이다. 행렬 지수의 (7)에 의해 $\exp(X) = Q\exp(U)Q^{-1}$이므로, [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (5)와 [[trace-over-a-field|체 위의 대각합]]의 (4)에 의해 $\det \exp(X) = \det \exp(U) = \exp(\operatorname{tr} U) = \exp(\operatorname{tr} X)$이다.

**(5)** (i) $\mathsf{R}_{p,q}(\Phi(s))$의 성분은 $\Phi(s)$의 성분의 실수부이거나, 허수부이거나, 허수부에 $-1$을 곱한 것이고, 모든 성분의 실수부와 허수부가 나온다. 복소수값 함수의 미분가능은 실수부와 허수부의 미분가능으로 정했으므로 두 미분가능은 같은 말이다. 미분계수도 실수부와 허수부마다 정했으므로 등식이 성립한다.

(ii) $F = \mathbb{R}$이면 [[matrix-valued-functions|행렬값 함수]]의 (3)이다. $F = \mathbb{C}$이면 (i)에 의해 $\mathsf{R} \circ \Phi$, $\mathsf{R} \circ \Psi$, $\mathsf{R} \circ \Theta$(아래첨자는 생략한다)가 $t$에서 미분가능하다. $\mathsf{R}$은 합, 실수배, 곱을 보존하므로 예컨대 $\mathsf{R}(\Phi(s)\Theta(s)) = \mathsf{R}(\Phi(s))\mathsf{R}(\Theta(s))$이고, 실행렬의 경우에 의해 이 함수는 $t$에서 미분가능하며 미분계수는
$$
\begin{aligned}
&\mathsf{R}(\Phi'(t))\mathsf{R}(\Theta(t)) \\
&\qquad + \mathsf{R}(\Phi(t))\mathsf{R}(\Theta'(t)) \\
&\quad = \mathsf{R}(\Phi'(t)\Theta(t) + \Phi(t)\Theta'(t))
\end{aligned}
$$
이다. (i)과 $\mathsf{R}$이 단사라는 것에서 곱의 규칙을 얻는다. 합과 실함수배와 상수함수도 같은 방법으로 얻는다. $\mathsf{R} \circ \Phi$는 $t$에서 연속이고, 복소 행렬을 실행렬로 옮기기의 (3)에 의해 $\lVert \Phi(s) - \Phi(t) \rVert_F \le \lVert \mathsf{R}(\Phi(s)) - \mathsf{R}(\Phi(t)) \rVert_F$이므로 $\Phi$도 $t$에서 연속이다.

(iii) $F = \mathbb{R}$이면 모든 성분 함수의 도함수가 $0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 성분 함수가 모두 상수함수이다. $F = \mathbb{C}$이면 (i)에 의해 $\mathsf{R} \circ \Phi$의 미분계수가 모두 $O$이므로 $\mathsf{R} \circ \Phi$는 상수함수이고, $\mathsf{R}$이 단사이므로 $\Phi$도 그렇다.

(iv) $F = \mathbb{R}$이라 하자. [[derivative|미분계수와 도함수]]의 정의에서 차분몫의 분모를 곱하면, $(j, k)$ 성분 함수 $\varphi$가 $t$에서 미분가능하고 미분계수가 $d_{j,k}$인 것은 정확히 모든 $\varepsilon > 0$에 대하여 $\delta > 0$이 있어 $|s - t| < \delta$인 $s \in J$에서 $|\varphi(s) - \varphi(t) - (s - t)d_{j,k}| \le \varepsilon|s - t|$일 때이다($s = t$이면 두 쪽이 $0$이고, 어림이 $\varepsilon/2$에서 성립하면 $\varepsilon$에서 $<$로 성립한다). 노름의 조건이 성립하면 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (i)에 의해 성분마다 이 조건이 성립한다. 거꾸로 성분마다 성립하면, $\varepsilon/(pq)$에 대한 유한 개의 $\delta$ 가운데 가장 작은 것을 쓰고 같은 항목의 (3)의 (i)의 둘째 부등식을 쓰면 노름의 조건이 성립한다. $F = \mathbb{C}$이면 $\mathsf{R}$이 노름을 $\sqrt{2}$배 하므로 $\Phi$와 $D$에 대한 조건은 $\mathsf{R} \circ \Phi$와 $\mathsf{R}(D)$에 대한 조건과 같은 말이고, (i)에 의해 실행렬의 경우에서 나온다.

**(6)** $F = \mathbb{R}$이면 [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)이다. $F = \mathbb{C}$이면 $\mathsf{R}_n(\exp(tX)) = \exp(t\,\mathsf{R}_n(X))$이므로 실행렬의 경우에 의해 $t$에서의 값이 이것인 함수는 미분가능하고 미분계수는 $\mathsf{R}_n(X)\exp(t\,\mathsf{R}_n(X)) = \mathsf{R}_n(X\exp(tX))$이다. (5)의 (i)에 의해 $\exp(tX)$도 $t$에 대하여 미분가능하고 미분계수가 $X\exp(tX)$이다. $X$와 $tX$는 교환하므로 행렬 지수의 (7)에 의해 $X\exp(tX) = \exp(tX)X$이다. 연속은 (5)의 (ii)에서, $0$에서의 값과 미분계수는 $\exp(O) = I_n$에서 나온다.

**(7)** 두 함수가 구간 $(-\delta, \delta)$에서 같으므로 $0$에서의 미분계수가 같다. (6)에 의해 그것은 각각 $X$와 $Y$이다.
:::

## 예시와 반례

:::example[성분이 허수인 행렬의 지수]
$X = \begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix}$와 $Q = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$을 봅시다. $Q^2 = 2I_2$이므로 $Q^{-1} = \frac{1}{2}Q$이고, 곱해 보면 $X = Q\operatorname{diag}(i, -i)Q^{-1}$입니다. 대각행렬의 거듭제곱은 대각성분을 저마다 거듭제곱한 것이므로 $\exp(\operatorname{diag}(it, -it)) = \operatorname{diag}(\exp(it), \exp(-it))$이고, [[matrix-exponential|행렬 지수]]의 (7)과 [[cosine-and-sine|코사인과 사인]]의 (1), (3)에 의해
$$
\exp(tX) = \begin{pmatrix} \cos t & i\sin t \\ i\sin t & \cos t \end{pmatrix}
$$
입니다. 행렬식은 $(\cos t)^2 + (\sin t)^2 = 1$이고 $\operatorname{tr}(tX) = 0$이므로 (4)와 맞습니다. $X^* = -X$이므로 (3)에 의해 $\exp(tX)^* = \exp(-tX)$이고, 이것은 위 행렬의 켤레전치에서도 바로 보입니다.
:::

:::counterexample[시각 1에서 값이 같은 두 행렬]
$n = 1$, $X = (2\pi i)$, $Y = (0)$이면 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\exp(X) = (1) = \exp(Y)$이지만 $X \ne Y$입니다. (7)의 가정을 $t = 1$에서만 요구하면 결론이 나오지 않습니다. $t = \frac{1}{2}$에서는 두 값이 $(-1)$과 $(1)$로 다릅니다.
:::

:::counterexample[교환하지 않는데도 지수 법칙의 등식이 성립하는 두 행렬]
(1)의 역은 성립하지 않습니다. $c = 2\pi i$로 두고
$$
X = \begin{pmatrix} 0 & 0 \\ 0 & c \end{pmatrix}, \quad
Y = \begin{pmatrix} 0 & 1 \\ 0 & c \end{pmatrix}
$$
를 봅시다. $XY$의 $(1, 2)$ 성분은 $0$이고 $YX$의 $(1, 2)$ 성분은 $c$이므로 $XY \ne YX$입니다. 한편 $X^2 = cX$, $Y^2 = cY$이고 $(X + Y)^2 = 2c(X + Y)$입니다. $b \ne 0$이고 $Z^2 = bZ$이면 $m \ge 1$에서 $Z^m = b^{m-1}Z$이므로 $\exp(Z) = I_2 + b^{-1}(\exp(b) - 1)Z$이고, $b$가 $c$이거나 $2c$이면 $\exp(b) = 1$입니다. 따라서 $\exp(X) = \exp(Y) = \exp(X + Y) = I_2$이고 $\exp(X + Y) = \exp(X)\exp(Y)$가 성립합니다.
:::

## 확인 질문

:::check[$X^* = -X$인 복소 행렬 $X$의 지수는 어떤 행렬인가?]
유니터리 행렬입니다. (3)에 의해 $\exp(X)^* = \exp(X^*) = \exp(-X)$이고 (2)에 의해 이것은 $\exp(X)^{-1}$이므로 $\exp(X)^*\exp(X) = I_n$입니다.
:::

:::check[복소 행렬 $X$에서 $\det \exp(X) = 1$이면 $\operatorname{tr} X = 0$인가?]
아닙니다. (4)에 의해 $\exp(\operatorname{tr} X) = 1$일 뿐이고, $X = (2\pi i)$이면 $\det \exp(X) = 1$이지만 $\operatorname{tr} X = 2\pi i$입니다. 실행렬이면 대각합이 실수이고 실수의 지수함수는 $0$에서만 값이 $1$이므로 $\operatorname{tr} X = 0$입니다.
:::
