---
title: 축과 각으로 정한 회전
title_en: Rotation about an Axis
aliases: [로드리게스 회전 공식, 축과 각, rotation about an axis, Rodrigues' rotation formula, axis-angle]
kind: definition
field: linear-algebra
msc: ["15B10", "15A30"]
level: undergrad
summary: ℝ³ 의 단위벡터 하나와 실수 하나로 회전의 행렬을 식으로 정한다. 이 행렬은 행렬식이 1 인 직교행렬이고, 단위벡터를 고정하며, 그것과 직교하는 평면을 주어진 각만큼 돌린다. 축이 같은 두 회전을 이어 하면 각이 더해진다.
requires: [real-function-space, standard-inner-product, inner-product-space, norm-in-inner-product-space, standard-basis, matrix, matrix-vector-product, matrix-product, matrix-product-properties, transpose, trace, determinant, determinant-of-product, linear-independence, orthonormal-list, orthonormal-basis-exists, orthogonal-matrix, cross-product, positively-oriented-orthonormal-basis, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, trigonometric-values-and-pi-estimates, square-root-exists]
sources:
  - ref: krishnaswami-sachdev-quaternions
    loc: "3절 Quaternions and rotations, 식 (16)과 그 앞뒤 문단, pp.6–7"
    checked: original
    note: "출처는 단위 사원수에 의한 켤레를 계산해 벡터 v 를 단위벡터 n̂ 둘레로 θ 만큼 돌린 것이 cos θ v + sin θ n̂ × v + (1 − cos θ)(n̂ · v) n̂ 임을 식 (16)으로 얻는다. 이 항목은 같은 식을 회전의 정의로 삼는다. (2)의 식이 이것이다. 출처는 v 가 축과 수직이면 셋째 항이 없다고 적는다. (2)의 끝에 있는 말이다. '역사와 맥락' 의 로드리게스와 1840년은 식 (16) 다음 문장(p.7)에 있다."
  - ref: treil-linear-algebra-done-wrong
    loc: "1장 8.2절 3-dimensional graphics, pp.33–34; 1장 6절 연습문제 6.11, p.30; 5장 6절 연습문제 6.9 b), p.151"
    checked: original
    note: "1장 8.2절은 z축 둘레로 도는 회전의 3 × 3 행렬을 적고, x축과 y축 둘레의 회전도 비슷하게 적을 수 있다고 한다. (7)에 있는 것이다. 연습문제 6.11 은 벡터 (1, 2, 3)ᵀ 둘레로 각 α 만큼 도는 회전의 행렬을 묻고, 답을 여러 행렬의 곱으로 두어도 된다고 한다. 예시 '세 좌표를 돌려 가며 바꾸는 회전' 도 좌표축이 아닌 축의 회전을 계산한다. 5장 연습문제 6.9 b)의 행렬은 정규직교 기저 v₁, v₂, v₃ 에 관한 행렬이고, 기저가 양의 방향이면 (3)의 세 식을 열로 적은 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
[[real-function-space|실숫값 함수의 공간]]의 $\mathbb{R}^3$에 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다. $x \in \mathbb{R}^3$의 $k$에서의 값을 $x_k$로 쓰고 $x = (x_1, x_2, x_3)$로도 쓴다. $e_1$, $e_2$, $e_3$은 [[standard-basis|표준기저]], $x \times y$는 [[cross-product|외적]]이다. [[matrix|행렬]]과 $I_3$, [[transpose|전치행렬]] $A^T$, [[trace|대각합]] $\operatorname{tr}$, [[determinant|행렬식]] $\det$, [[orthogonal-matrix|직교행렬]]은 모두 실행렬의 것이다. 정규직교 열은 [[orthonormal-list|직교하는 열과 정규직교 열]]의 것이고, 양의 방향 정규직교 기저는 [[positively-oriented-orthonormal-basis|ℝ³ 의 양의 방향 정규직교 기저]]의 것이다. $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]], $2\pi\mathbb{Z}$는 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 것이다.

**외적의 행렬.** $a \in \mathbb{R}^3$에 대하여
$$
K_a = \begin{pmatrix} 0 & -a_3 & a_2 \\ a_3 & 0 & -a_1 \\ -a_2 & a_1 & 0 \end{pmatrix}
$$
으로 둔다.

**축과 각으로 정한 회전.** $u \in \mathbb{R}^3$이 단위벡터이고 $\theta$가 실수일 때
$$
\begin{aligned}
\operatorname{Rot}(u, \theta) &= I_3 + (\sin\theta) K_u \\
&\quad + (1 - \cos\theta) K_u K_u
\end{aligned}
$$
로 정한 $3 \times 3$ 행렬을 **축**(axis)이 $u$이고 **각**(angle)이 $\theta$인 **회전**(rotation)이라 한다. 축은 늘 단위벡터로 적는다.

다음이 성립한다. 아래에서 $a$, $b$, $x$는 $\mathbb{R}^3$의 원소, $u$는 $\mathbb{R}^3$의 단위벡터이고 $\alpha$, $\beta$, $\theta$, $\varphi$는 실수이다.

1. (외적의 행렬)
   - (i) 모든 $x$에서 $K_a x = a \times x$이고, 이 성질을 갖는 $3 \times 3$ 행렬은 $K_a$뿐이다.
   - (ii) $K_a^T = -K_a$이고 $K_{\alpha a + \beta b} = \alpha K_a + \beta K_b$이다. $A^T = -A$인 $3 \times 3$ 행렬 $A$마다 $A = K_a$인 $a \in \mathbb{R}^3$이 정확히 하나 있다.
   - (iii) 모든 $x$에서 $K_a K_a x = \langle a, x \rangle a - \lVert a \rVert^2 x$이고, $K_a K_a K_a = -\lVert a \rVert^2 K_a$이다. 특히 $K_u K_u K_u = -K_u$이다.
2. (벡터에서의 값) 모든 $x$에서
   $$
   \begin{aligned}
   &\operatorname{Rot}(u, \theta)x \\
   &\quad = (\cos\theta)x + (\sin\theta)(u \times x) \\
   &\qquad + (1 - \cos\theta)\langle u, x \rangle u
   \end{aligned}
   $$
   이다. 특히 $\operatorname{Rot}(u, \theta)u = u$이고, $\langle u, x \rangle = 0$이면 $\operatorname{Rot}(u, \theta)x = (\cos\theta)x + (\sin\theta)(u \times x)$이다.
3. (축과 직교하는 평면에서의 회전) $\langle u, v \rangle = 0$인 단위벡터 $v \in \mathbb{R}^3$이 있다. $v$가 그런 벡터이고 $w = u \times v$이면 $u, v, w$는 양의 방향 정규직교 기저이고
   $$
   \begin{aligned}
   &\operatorname{Rot}(u, \theta)u = u, \\
   &\operatorname{Rot}(u, \theta)v \\
   &\quad = (\cos\theta)v + (\sin\theta)w, \\
   &\operatorname{Rot}(u, \theta)w \\
   &\quad = -(\sin\theta)v + (\cos\theta)w
   \end{aligned}
   $$
   이다. 거꾸로 $3 \times 3$ 행렬 $A$가 이 세 식을 만족하면, 곧 $Au = u$, $Av = (\cos\theta)v + (\sin\theta)w$, $Aw = -(\sin\theta)v + (\cos\theta)w$이면 $A = \operatorname{Rot}(u, \theta)$이다.
4. (직교행렬) $\operatorname{Rot}(u, \theta)$는 직교행렬이고 $\det \operatorname{Rot}(u, \theta) = 1$이며 $\operatorname{tr} \operatorname{Rot}(u, \theta) = 1 + 2\cos\theta$이다.
5. (각의 덧셈)
   - (i) $\operatorname{Rot}(u, \theta)\operatorname{Rot}(u, \varphi) = \operatorname{Rot}(u, \theta + \varphi)$이고 $\operatorname{Rot}(u, 0) = I_3$이다.
   - (ii) $\operatorname{Rot}(u, \theta)^{-1} = \operatorname{Rot}(u, \theta)^T = \operatorname{Rot}(u, -\theta) = \operatorname{Rot}(-u, \theta)$이다. 따라서 $\operatorname{Rot}(-u, -\theta) = \operatorname{Rot}(u, \theta)$이다. 또 $\operatorname{Rot}(u, \theta) - \operatorname{Rot}(u, \theta)^T = 2(\sin\theta)K_u$이다.
   - (iii) $\operatorname{Rot}(u, \theta) = \operatorname{Rot}(u, \varphi)$인 것은 정확히 $\theta - \varphi \in 2\pi\mathbb{Z}$일 때이다. 특히 $\operatorname{Rot}(u, \theta) = I_3$인 것은 정확히 $\theta \in 2\pi\mathbb{Z}$일 때이다.
6. (축을 옮기기) $Q$가 $3 \times 3$ 직교행렬이고 $\det Q = 1$이면 $Qu$는 단위벡터이고 $Q \operatorname{Rot}(u, \theta) Q^{-1} = \operatorname{Rot}(Qu, \theta)$이다.
7. (좌표축을 축으로 하는 회전)
   $$
   \begin{aligned}
   &\operatorname{Rot}(e_1, \theta) \\
   &\ = \begin{pmatrix} 1 & 0 & 0 \\ 0 & \cos\theta & -\sin\theta \\ 0 & \sin\theta & \cos\theta \end{pmatrix}, \\
   &\operatorname{Rot}(e_2, \theta) \\
   &\ = \begin{pmatrix} \cos\theta & 0 & \sin\theta \\ 0 & 1 & 0 \\ -\sin\theta & 0 & \cos\theta \end{pmatrix}, \\
   &\operatorname{Rot}(e_3, \theta) \\
   &\ = \begin{pmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{pmatrix}
   \end{aligned}
   $$
   이다.
:::

:::english
Give $\mathbb{R}^3$ the standard inner product. For $a \in \mathbb{R}^3$ let $K_a$ be the matrix displayed above. For a unit vector $u$ and a real number $\theta$, the matrix $\operatorname{Rot}(u, \theta) = I_3 + (\sin\theta)K_u + (1 - \cos\theta)K_uK_u$ is called the **rotation** with **axis** $u$ and **angle** $\theta$; an axis is always written as a unit vector. (1) (i) $K_a x = a \times x$ for all $x$, and $K_a$ is the only $3 \times 3$ matrix with this property. (ii) $K_a^T = -K_a$ and $K_{\alpha a + \beta b} = \alpha K_a + \beta K_b$; for each $3 \times 3$ matrix $A$ with $A^T = -A$ there is exactly one $a$ with $A = K_a$. (iii) $K_aK_a x = \langle a, x \rangle a - \lVert a \rVert^2 x$ for all $x$, and $K_aK_aK_a = -\lVert a \rVert^2 K_a$; in particular $K_uK_uK_u = -K_u$. (2) $\operatorname{Rot}(u, \theta)x = (\cos\theta)x + (\sin\theta)(u \times x) + (1 - \cos\theta)\langle u, x \rangle u$ for all $x$; in particular $\operatorname{Rot}(u, \theta)u = u$, and $\operatorname{Rot}(u, \theta)x = (\cos\theta)x + (\sin\theta)(u \times x)$ if $\langle u, x \rangle = 0$. (3) There is a unit vector $v$ with $\langle u, v \rangle = 0$. If $v$ is such a vector and $w = u \times v$, then $u, v, w$ is a positively oriented orthonormal basis and $\operatorname{Rot}(u, \theta)$ sends $u$, $v$, $w$ to $u$, $(\cos\theta)v + (\sin\theta)w$, $-(\sin\theta)v + (\cos\theta)w$; conversely a $3 \times 3$ matrix with these three values equals $\operatorname{Rot}(u, \theta)$. (4) $\operatorname{Rot}(u, \theta)$ is orthogonal with determinant $1$ and trace $1 + 2\cos\theta$. (5) (i) $\operatorname{Rot}(u, \theta)\operatorname{Rot}(u, \varphi) = \operatorname{Rot}(u, \theta + \varphi)$ and $\operatorname{Rot}(u, 0) = I_3$. (ii) $\operatorname{Rot}(u, \theta)^{-1} = \operatorname{Rot}(u, \theta)^T = \operatorname{Rot}(u, -\theta) = \operatorname{Rot}(-u, \theta)$, hence $\operatorname{Rot}(-u, -\theta) = \operatorname{Rot}(u, \theta)$; also $\operatorname{Rot}(u, \theta) - \operatorname{Rot}(u, \theta)^T = 2(\sin\theta)K_u$. (iii) $\operatorname{Rot}(u, \theta) = \operatorname{Rot}(u, \varphi)$ exactly when $\theta - \varphi \in 2\pi\mathbb{Z}$; in particular $\operatorname{Rot}(u, \theta) = I_3$ exactly when $\theta \in 2\pi\mathbb{Z}$. (6) If $Q$ is a $3 \times 3$ orthogonal matrix with $\det Q = 1$, then $Qu$ is a unit vector and $Q\operatorname{Rot}(u, \theta)Q^{-1} = \operatorname{Rot}(Qu, \theta)$. (7) The rotations about $e_1$, $e_2$, $e_3$ are the three matrices displayed above.
:::

## 직관

팽이를 떠올리면 됩니다. 팽이의 심은 제자리에 있고, 심과 직교하는 원판은 심을 중심으로 돕니다. $\operatorname{Rot}(u, \theta)$에서 심의 방향이 $u$이고, 원판이 돌아간 각이 $\theta$입니다. 벡터 $x$를 심 방향의 부분 $\langle u, x \rangle u$와 나머지로 나누면, 앞의 것은 그대로 두고 나머지만 돌리면 됩니다.

원판 안에서 돌리려면 "직각만큼 돈 방향"이 필요합니다. $v$가 $u$와 직교하는 단위벡터일 때 외적 $u \times v$가 바로 그 방향입니다. 그래서 평면에서 하던 대로 $v$를 $(\cos\theta)v + (\sin\theta)(u \times v)$로 보냅니다. (2)의 식은 이 두 부분을 하나로 합친 것입니다. 외적은 $\mathbb{R}^3$에만 있으므로 이 식도 $\mathbb{R}^3$의 것입니다.

축을 뒤집어 $-u$ 쪽에서 보면 같은 회전이 반대 방향으로 도는 것으로 보입니다. $\operatorname{Rot}(-u, -\theta) = \operatorname{Rot}(u, \theta)$가 그 말입니다. 그래서 회전 하나를 축과 각으로 적는 방법은 하나가 아닙니다.

## 증명

:::idea
(1)과 (2)는 성분 계산이다. (3)은 (2)에 $v$와 $w$를 넣은 것이고, 거꾸로인 부분은 정규직교 기저에서의 값이 행렬을 정한다는 사실이다. 나머지는 (3)을 되풀이해 쓴다. 곧 두 행렬이 같다는 것을 $u$, $v$, $w$에서의 값으로 확인한다.
:::

:::hint
$K_a K_a x = a \times (a \times x)$의 첫째 성분을 적고 $a_1^2 x_1$을 더하고 빼 본다.
:::

:::hint
(4)의 직교성은 $u$, $v$, $w$가 옮겨 간 세 벡터가 다시 양의 방향 정규직교 기저인지를 보면 된다.
:::

:::proof
**(1)** (i) [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $K_a x$의 세 성분은 $a_2 x_3 - a_3 x_2$, $a_3 x_1 - a_1 x_3$, $a_1 x_2 - a_2 x_1$이고, 이것은 [[cross-product|외적]]의 정의의 $a \times x$이다. 행렬은 모든 벡터에서의 값으로 정해지므로(행렬과 벡터의 곱의 (5)) 그런 행렬은 하나뿐이다.

(ii) $K_a$의 $(j, k)$ 성분과 $(k, j)$ 성분은 부호만 다르고 대각성분은 $0$이므로 $K_a^T = -K_a$이다. 둘째 식은 성분마다 성립한다. $A^T = -A$이면 $A_{k,k} = -A_{k,k}$이므로 대각성분은 $0$이고, $a = (A_{3,2}, A_{1,3}, A_{2,1})$로 두면 $A_{2,3} = -a_1$, $A_{3,1} = -a_2$, $A_{1,2} = -a_3$이므로 $A = K_a$이다. $K_a$의 성분이 $a$의 성분을 정하므로 이런 $a$는 하나뿐이다.

(iii) $y = a \times x$라 하면 $K_a K_a x = a \times y$이다. 그 첫째 성분은
$$
\begin{aligned}
&a_2 y_3 - a_3 y_2 \\
&= a_2(a_1 x_2 - a_2 x_1) \\
&\quad - a_3(a_3 x_1 - a_1 x_3) \\
&= a_1(a_1 x_1 + a_2 x_2 + a_3 x_3) \\
&\quad - (a_1^2 + a_2^2 + a_3^2)x_1
\end{aligned}
$$
이다. 이것은 $\langle a, x \rangle a - \lVert a \rVert^2 x$의 첫째 성분이다. 번호 $1, 2, 3$을 $2, 3, 1$로, 또 $3, 1, 2$로 바꾸면 외적의 식이 그대로이므로 둘째, 셋째 성분도 같다. 이 식의 $x$ 자리에 $a \times x$를 넣으면 $\langle a, a \times x \rangle = 0$이므로(외적의 (3)) $K_a K_a K_a x = -\lVert a \rVert^2 K_a x$이고, 행렬과 벡터의 곱의 (5)에 의해 둘째 식이 성립한다. $\lVert u \rVert = 1$이므로 마지막 식이 따른다.

**(2)** 정의와 (1)의 (i), (iii)에 의해
$$
\begin{aligned}
&\operatorname{Rot}(u, \theta)x \\
&= x + (\sin\theta)(u \times x) \\
&\quad + (1 - \cos\theta)(\langle u, x \rangle u - x)
\end{aligned}
$$
이고, 이것을 정리하면 진술의 식이다. $x = u$이면 $u \times u = 0$이고(외적의 (1)의 (ii)) $\langle u, u \rangle = 1$이므로 값은 $(\cos\theta)u + (1 - \cos\theta)u = u$이다.

**(3)** 길이 $1$인 열 $u$는 정규직교 열이므로 [[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (2)에 의해 $u$를 첫째 항으로 하는 $\mathbb{R}^3$의 정규직교 기저가 있고, 그 둘째 항이 $v$이다. 양의 방향 정규직교 기저라는 것은 [[positively-oriented-orthonormal-basis|ℝ³ 의 양의 방향 정규직교 기저]]의 (3)이고, 그 (4)에 의해 $u \times v = w$, $u \times w = -v$이다. $v$와 $w$는 $u$와 직교하므로 (2)에 $x = u$, $v$, $w$를 넣으면 세 식을 얻는다.

거꾸로인 부분을 보이자. $v' = (\cos\theta)v + (\sin\theta)w$, $w' = -(\sin\theta)v + (\cos\theta)w$로 두자. $(\cos\theta)^2 + (\sin\theta)^2 = 1$이므로 [[orthonormal-list|직교하는 열과 정규직교 열]]의 (3)에 의해 $v'$은 단위벡터이고, $\langle u, v' \rangle = 0$이다. 또 외적의 (1)의 (i)에 의해
$$
\begin{aligned}
u \times v' &= (\cos\theta)w + (\sin\theta)(-v) \\
&= w'
\end{aligned}
$$
이다. 따라서 $u, v', w'$은 양의 방향 정규직교 기저이다. ℝ³ 의 양의 방향 정규직교 기저의 (7)에 의해 $u, v, w$를 차례로 $u, v', w'$으로 보내는 $3 \times 3$ 행렬은 정확히 하나이다. $\operatorname{Rot}(u, \theta)$와 $A$가 모두 그런 행렬이므로 둘은 같다.

**(4)** 방금 쓴 (7)에 의해 양의 방향 정규직교 기저 $u, v, w$를 양의 방향 정규직교 기저 $u, v', w'$으로 보내는 행렬은 직교행렬이고 행렬식이 $1$이다. 대각합을 구하자. $K_u$의 대각성분은 $0$이다. (1)의 (iii)에 $x = e_k$를 넣으면 $K_u K_u$의 $(k, k)$ 성분은 $u_k^2 - 1$이므로 $\operatorname{tr}(K_u K_u) = \lVert u \rVert^2 - 3 = -2$이다. [[trace|대각합]]의 (1), (4)에 의해
$$
\begin{aligned}
\operatorname{tr} \operatorname{Rot}(u, \theta) &= 3 - 2(1 - \cos\theta) \\
&= 1 + 2\cos\theta
\end{aligned}
$$
이다.

**(5)** (i) $v$, $w$를 (3)의 것으로 하고 $A = \operatorname{Rot}(u, \theta)\operatorname{Rot}(u, \varphi)$라 하자. $Au = u$이다. (3)과 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)에 의해
$$
\begin{aligned}
&Av \\
&= \operatorname{Rot}(u, \theta)\bigl((\cos\varphi)v + (\sin\varphi)w\bigr) \\
&= (\cos\varphi\cos\theta - \sin\varphi\sin\theta)v \\
&\quad + (\cos\varphi\sin\theta + \sin\varphi\cos\theta)w \\
&= \cos(\theta + \varphi)v + \sin(\theta + \varphi)w
\end{aligned}
$$
이고, 같은 계산으로
$$
\begin{aligned}
&Aw \\
&= \operatorname{Rot}(u, \theta)\bigl(-(\sin\varphi)v \\
&\qquad + (\cos\varphi)w\bigr) \\
&= -\sin(\theta + \varphi)v + \cos(\theta + \varphi)w
\end{aligned}
$$
이다. (3)의 거꾸로인 부분에 의해 $A = \operatorname{Rot}(u, \theta + \varphi)$이다. $\cos 0 = 1$, $\sin 0 = 0$이므로 정의에 의해 $\operatorname{Rot}(u, 0) = I_3$이다.

(ii) (i)에 의해 $\operatorname{Rot}(u, \theta)\operatorname{Rot}(u, -\theta) = I_3$이다. $\operatorname{Rot}(u, \theta)$는 (4)에 의해 직교행렬이므로 [[orthogonal-matrix|직교행렬]]의 (2)에 의해 가역이고 그 역행렬은 전치행렬이다. 앞 식의 양변의 왼쪽에 역행렬을 곱하면 $\operatorname{Rot}(u, -\theta) = \operatorname{Rot}(u, \theta)^{-1}$이다. (1)의 (ii)에 의해 $K_{-u} = -K_u$이고 $K_{-u}K_{-u} = K_u K_u$이므로 정의에 의해
$$
\begin{aligned}
\operatorname{Rot}(-u, \theta) &= I_3 - (\sin\theta)K_u \\
&\quad + (1 - \cos\theta)K_u K_u
\end{aligned}
$$
이고, $\cos(-\theta) = \cos\theta$, $\sin(-\theta) = -\sin\theta$이므로 이것은 $\operatorname{Rot}(u, -\theta)$이다. 여기서 $\theta$를 $-\theta$로 바꾸면 $\operatorname{Rot}(-u, -\theta) = \operatorname{Rot}(u, \theta)$이다. 마지막 식은 정의의 식에서 위의 식을 뺀 것이다.

(iii) 두 회전이 같으면 (3)에 의해 $(\cos\theta)v + (\sin\theta)w = (\cos\varphi)v + (\sin\varphi)w$이고, $v, w$는 정규직교 열이라 [[linear-independence|일차독립]]이므로(직교하는 열과 정규직교 열의 (2)) $\cos\theta = \cos\varphi$, $\sin\theta = \sin\varphi$이다. 거꾸로 두 값이 각각 같으면 정의에 의해 두 회전은 같다. 두 값이 각각 같은 것은 정확히 $\theta - \varphi \in 2\pi\mathbb{Z}$일 때이다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)). $\varphi = 0$으로 두면 뒤의 말이다.

**(6)** $Q^TQ = I_3$이므로 [[standard-inner-product|표준내적]]의 (4)에 의해 모든 $x$, $y$에서 $\langle Qx, Qy \rangle = \langle x, y \rangle$이다. 따라서 $Qu$는 단위벡터이다. $\det Q = 1$이므로 외적의 (6)에 의해 $Q(u \times x) = Qu \times Qx$이다. (2)에 의해 모든 $x$에서
$$
\begin{aligned}
&Q\operatorname{Rot}(u, \theta)x \\
&= (\cos\theta)Qx + (\sin\theta)(Qu \times Qx) \\
&\quad + (1 - \cos\theta)\langle Qu, Qx \rangle Qu \\
&= \operatorname{Rot}(Qu, \theta)Qx
\end{aligned}
$$
이다. 행렬과 벡터의 곱의 (5)에 의해 $Q\operatorname{Rot}(u, \theta) = \operatorname{Rot}(Qu, \theta)Q$이고, 오른쪽에 $Q^{-1}$을 곱한다.

**(7)** [[cross-product|외적]]의 (8)에 의해 $e_1 \times e_2 = e_3$, $e_2 \times e_3 = e_1$, $e_3 \times e_1 = e_2$이다. $e_2, e_3, e_1$과 $e_3, e_1, e_2$도 양의 방향 정규직교 기저이므로(ℝ³ 의 양의 방향 정규직교 기저의 (2)와 (5)) 축이 $e_1$, $e_2$, $e_3$일 때 (3)의 $v, w$로 차례로 $e_2, e_3$과 $e_3, e_1$과 $e_1, e_2$를 쓸 수 있다. 행렬의 $k$번째 열은 $e_k$에서의 값이므로(행렬과 벡터의 곱의 (3)) (3)의 세 식을 열로 적으면 된다. 예를 들어 축이 $e_2$이면 $e_3$은 $(\cos\theta)e_3 + (\sin\theta)e_1$로, $e_1$은 $-(\sin\theta)e_3 + (\cos\theta)e_1$로 간다.
:::

## 예시와 반례

:::example[세 좌표를 돌려 가며 바꾸는 회전]
$c = (\sqrt{3})^{-1}$이고 $u = (c, c, c)$라 하면 $\lVert u \rVert^2 = 3c^2 = 1$이다. $\theta = 2\pi/3$이라 하자. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)와 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $\cos\theta = 2 \cdot \tfrac{1}{4} - 1 = -\tfrac{1}{2}$, $\sin\theta = 2 \cdot \tfrac{\sqrt{3}}{2} \cdot \tfrac{1}{2} = \tfrac{\sqrt{3}}{2}$이다. $u \times e_1 = (0, c, -c)$이므로 (2)에 의해
$$
\begin{aligned}
\operatorname{Rot}(u, \theta)e_1 &= -\tfrac{1}{2}(1, 0, 0) \\
&\quad + \tfrac{1}{2}(0, 1, -1) \\
&\quad + \tfrac{3}{2} \cdot \tfrac{1}{3}(1, 1, 1) \\
&= (0, 1, 0)
\end{aligned}
$$
이다. 곧 $e_1$은 $e_2$로 간다. 같은 계산으로 $e_2$는 $e_3$으로, $e_3$은 $e_1$로 간다. 정육면체를 한 꼭짓점과 맞은편 꼭짓점을 잇는 대각선 둘레로 돌리는 것이고, 세 번 하면 (5)에 의해 $\operatorname{Rot}(u, 2\pi) = I_3$이다.
:::

:::counterexample[축이 다른 두 직각 회전의 순서]
$A = \operatorname{Rot}(e_1, \pi/2)$, $B = \operatorname{Rot}(e_3, \pi/2)$라 하자. $\cos(\pi/2) = 0$, $\sin(\pi/2) = 1$이므로 (7)에 의해 $Be_1 = e_2$, $Ae_2 = e_3$, $Ae_1 = e_1$이다. 따라서 $ABe_1 = e_3$이지만 $BAe_1 = Be_1 = e_2$이고 $AB \ne BA$이다. (5)의 (i)에 의해 축이 같은 두 회전은 순서를 바꾸어 곱해도 되지만, 축이 다르면 그렇지 않을 수 있다.
:::

:::counterexample[단위벡터가 아닌 $a = 2e_1$을 식에 넣기]
$a = 2e_1$이면 (1)의 (iii)에 의해 $K_a K_a x = 4x_1e_1 - 4x$이다. 회전의 식에서 $u$ 자리에 $a$를, $\theta$ 자리에 $\pi$를 넣은 행렬 $I_3 + (\sin\pi)K_a + (1 - \cos\pi)K_a K_a = I_3 + 2K_a K_a$는 $e_2$를 $e_2 - 8e_2 = -7e_2$로 보낸다. 노름이 $7$이므로 이 행렬은 직교행렬이 아니다. 그래서 축을 단위벡터로 한정한다.
:::

## 역사와 맥락

벡터를 축 둘레로 돌린 결과를 적는 (2)의 식은 로드리게스가 1840년에 얻은 것으로, 해밀턴이 사원수를 발견하기 조금 전의 일입니다(출처 Krishnaswami–Sachdev 의 식 (16) 다음 문단).

## 확인 질문

:::check[$\operatorname{Rot}(u, \pi)$는 $x$를 어디로 보내는가? $\operatorname{Rot}(u, \theta)$가 대칭행렬인 것은 언제인가?]
$\cos\pi = -1$, $\sin\pi = 0$이므로 (2)에 의해 $\operatorname{Rot}(u, \pi)x = 2\langle u, x \rangle u - x$이다. 축 방향의 부분은 그대로 두고 축과 직교하는 부분의 부호를 바꾼다. (5)의 (ii)에 의해 $\operatorname{Rot}(u, \theta)$와 그 전치행렬의 차는 $2(\sin\theta)K_u$이고, $u \ne 0$이므로 $K_u$는 영행렬이 아니다. 따라서 대칭행렬인 것은 정확히 $\sin\theta = 0$일 때, 곧 $\theta$가 $\pi$의 정수배일 때이다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)). 이때 회전은 $I_3$이거나 $\operatorname{Rot}(u, \pi)$이다.
:::

:::check[$Q$가 직교행렬이고 $\det Q = -1$이면 $Q\operatorname{Rot}(u, \theta)Q^{-1}$은 무엇인가?]
$\operatorname{Rot}(Qu, -\theta)$이다. $P = -Q$라 하면 $P$는 직교행렬이고 [[determinant-of-product|곱의 행렬식]]의 (4)에 의해 $\det P = (-1)^3\det Q = 1$이다. $P^{-1} = -Q^{-1}$이므로 $Q\operatorname{Rot}(u, \theta)Q^{-1} = P\operatorname{Rot}(u, \theta)P^{-1}$이고, (6)에 의해 이것은 $\operatorname{Rot}(-Qu, \theta)$이다. (5)의 (ii)에 의해 $\operatorname{Rot}(-Qu, \theta) = \operatorname{Rot}(Qu, -\theta)$이다. 거울에 비친 팽이가 반대로 도는 것과 같다.
:::
