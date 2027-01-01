---
title: 에르미트 행렬로 쓴 민코프스키 공간
title_en: Minkowski Space as Hermitian Matrices
aliases: [시공간의 에르미트 행렬 표현, 파울리 행렬로 쓴 시공간, 빛꼴 벡터의 스피너 표현, Hermitian matrix of a spacetime vector, Pauli matrices and Minkowski space]
kind: proposition
field: relativity
msc: ["83A05", "15B57", "15A66"]
level: undergrad
summary: 공간의 차원이 3 인 민코프스키 공간의 벡터는 2 × 2 에르미트 행렬과 하나씩 짝지어지고, 행렬식은 민코프스키 형식의 값에 빼기 부호를 붙인 것이 된다. 미래 시간꼴 벡터는 양의 정부호 행렬에, 미래 빛꼴 벡터는 열 하나로 만든 행렬 vv* 에 대응한다.
requires: [minkowski-form, causal-vectors, quaternion, cross-product, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, complex-field, complex-number, complex-conjugate, modulus-of-complex-number, matrix-over-a-ring, matrix-product-over-a-ring, conjugate-transpose, complex-self-adjoint-map, standard-complex-inner-product, norm-in-complex-inner-product-space, determinant-over-a-commutative-ring, trace-over-a-field, square-root-exists]
proof: full
sources:
  - ref: oblak-lorentz-celestial-sphere
    loc: "2.1.2절, 식 (2.5), p.19; 2.3.2절 The isomorphism, 식 (2.23)–(2.24), p.25"
    checked: original
    note: "출처의 행렬 X 는 대각선에 x₀ + x₃, x₀ − x₃ 을 두고 대각선 밖에 −x₁ − ix₂, −x₁ + ix₂ 를 둔다. 이 항목은 축의 자리와 부호를 바꾸어 대각선에 x₀ + x₁, x₀ − x₁ 을 둔다. 그러면 사원수의 단위 i, j, k 와 곧바로 이어진다. 출처는 X 의 행렬식이 q 에 빼기 부호를 붙인 것임을 적는다. 예시 '세 축의 행렬'은 (2.5)의 파울리 행렬과 같은 대상이고 축의 자리와 부호가 다르다."
  - ref: physlib-relativity
    loc: "Physlib/Relativity/SL2C/Basic.lean:54, 69, 75"
    checked: original
    note: "출처는 4-벡터를 2 × 2 에르미트 행렬로 보고 SL(2, ℂ)의 원소가 그 위에 작용하는 사상을 만든다. (1)과 (2)의 행렬식에 해당하는 바탕이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
공간의 차원이 $3$인 민코프스키 공간 $\mathbb{R}^{1+3}$과 $x = (x_0, \mathbf{x})$, 형식 $\eta$와 $q$, 표준기저 $e_0, \dots, e_3$은 [[minkowski-form|민코프스키 공간]], 미래 시간꼴 벡터와 미래 빛꼴 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 것이다. $\mathbb{R}^3$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 주고 $\times$는 [[cross-product|외적]]이다. 복소 행렬과 $I_2$는 [[matrix-over-a-ring|환 위의 행렬]], 켤레전치 $M^*$는 [[conjugate-transpose|켤레전치]], 에르미트 행렬은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], $\operatorname{tr}$은 [[trace-over-a-field|체 위의 대각합]]의 것이다. 복소수가 올 자리의 실수는 [[complex-field|복소수체]]의 (3)의 약속대로 읽는다. $\mathbb{C}^2$에는 [[standard-complex-inner-product|ℂⁿ 의 표준내적]] $\langle v, w \rangle = v_1\overline{w_1} + v_2\overline{w_2}$와 그 [[norm-in-complex-inner-product-space|노름]]을 준다.

**두 행렬.** $a \in \mathbb{R}^3$과 $x \in \mathbb{R}^{1+3}$에 대하여
$$
\begin{aligned}
S(a) &= \begin{pmatrix} a_1 & a_3 - ia_2 \\ a_3 + ia_2 & -a_1 \end{pmatrix}, \\
H(x) &= x_0 I_2 + S(\mathbf{x}) \\
&= \begin{pmatrix} x_0 + x_1 & x_3 - ix_2 \\ x_3 + ix_2 & x_0 - x_1 \end{pmatrix}
\end{aligned}
$$
로 둔다.

**열 하나로 만든 행렬.** $v \in \mathbb{C}^2$를 $2 \times 1$ 행렬로 본 것과 그 켤레전치의 곱을 $vv^*$로 쓴다. 곧 $vv^*$는 $(j, k)$ 성분이 $v_j\overline{v_k}$인 $2 \times 2$ 행렬이다. 또
$$
\begin{aligned}
\ell(v) = \tfrac{1}{2}\bigl(&|v_1|^2 + |v_2|^2,\ |v_1|^2 - |v_2|^2, \\
&-2\operatorname{Im}(v_1\overline{v_2}),\ 2\operatorname{Re}(v_1\overline{v_2})\bigr)
\end{aligned}
$$
로 둔다. $\ell(v)$는 $\mathbb{R}^{1+3}$의 원소이다.

**양의 정부호.** $2 \times 2$ 에르미트 행렬 $M$이 **양의 정부호**인 것은 정확히 $0$이 아닌 모든 $v \in \mathbb{C}^2$에서 실수 $\langle Mv, v \rangle$가 양수일 때이다.

다음이 성립한다. 아래에서 $x, y \in \mathbb{R}^{1+3}$, $a, b \in \mathbb{R}^3$, $v, w \in \mathbb{C}^2$이고 $s$, $t$는 실수이다.

1. (벡터와 행렬의 짝) $H(x)$는 에르미트이고, 모든 $2 \times 2$ 에르미트 행렬은 꼭 하나의 $x$에 대하여 $H(x)$이다. $H(sx + ty) = sH(x) + tH(y)$이다. 특히 $H(e_0) = I_2$이다.
2. (행렬식과 대각합)
   $$
   \begin{aligned}
   \det H(x) &= -q(x), \\
   \operatorname{tr} H(x) &= 2x_0, \\
   \operatorname{tr}(H(x)H(y)) &= 2\bigl(x_0y_0 + \langle \mathbf{x}, \mathbf{y} \rangle\bigr)
   \end{aligned}
   $$
   이다.
3. (공간 쪽의 곱) $S(a) = -i\,\widehat{a}$이다. 여기서 $\widehat{a}$는 [[quaternion|순허수 사원수]]이다. 또
   $$
   S(a)S(b) = \langle a, b \rangle I_2 - i\,S(a \times b)
   $$
   이다. 따라서 $S(a)^2 = \lVert a \rVert^2 I_2$이고, $\langle a, b \rangle = 0$이면 $S(a)S(b) = -S(b)S(a)$이다.
4. (빛꼴 벡터) $vv^* = H(\ell(v))$이다. $v \ne 0$이면 $\ell(v)$는 미래 빛꼴 벡터이고, 모든 미래 빛꼴 벡터는 어떤 $v \ne 0$에 대하여 $\ell(v)$이다. $v \ne 0$일 때, $\ell(w) = \ell(v)$인 것은 정확히 $w = cv$이고 $|c| = 1$인 복소수 $c$가 있을 때이다.
5. (이차형식의 값)
   $$
   \langle H(x)v, v \rangle = 2\bigl(x_0\,\ell(v)_0 + \langle \mathbf{x}, \boldsymbol{\ell}(v) \rangle\bigr)
   $$
   이다. 여기서 $\boldsymbol{\ell}(v)$는 $\ell(v)$의 공간 성분이다.
6. (시간꼴 벡터) $H(x)$가 양의 정부호인 것은 정확히 $x$가 미래 시간꼴 벡터일 때이다.
:::

:::english
Consider Minkowski space $\mathbb{R}^{1+3}$ with three space dimensions, with $x = (x_0, \mathbf{x})$, the form $\eta$, $q$ and the standard basis $e_0, \dots, e_3$. Future timelike and future lightlike vectors are as in the classification of vectors. The space $\mathbb{R}^3$ carries the standard inner product and its norm, and $\times$ is the cross product. Complex matrices, $I_2$, the conjugate transpose $M^*$, Hermitian matrices, $\det$ and $\operatorname{tr}$ are as usual. A real number in the place of a complex number is read as the corresponding complex number. The space $\mathbb{C}^2$ carries the standard inner product $\langle v, w \rangle = v_1\overline{w_1} + v_2\overline{w_2}$ and its norm.

**Two matrices.** For $a \in \mathbb{R}^3$ and $x \in \mathbb{R}^{1+3}$ put
$$
\begin{aligned}
S(a) &= \begin{pmatrix} a_1 & a_3 - ia_2 \\ a_3 + ia_2 & -a_1 \end{pmatrix}, \\
H(x) &= x_0 I_2 + S(\mathbf{x}) \\
&= \begin{pmatrix} x_0 + x_1 & x_3 - ix_2 \\ x_3 + ix_2 & x_0 - x_1 \end{pmatrix}.
\end{aligned}
$$

**The matrix of a single column.** For $v \in \mathbb{C}^2$, regarded as a $2 \times 1$ matrix, $vv^*$ is its product with its conjugate transpose, that is, the $2 \times 2$ matrix with $(j, k)$ entry $v_j\overline{v_k}$. Also put
$$
\begin{aligned}
\ell(v) = \tfrac{1}{2}\bigl(&|v_1|^2 + |v_2|^2,\ |v_1|^2 - |v_2|^2, \\
&-2\operatorname{Im}(v_1\overline{v_2}),\ 2\operatorname{Re}(v_1\overline{v_2})\bigr),
\end{aligned}
$$
an element of $\mathbb{R}^{1+3}$.

**Positive definite.** A $2 \times 2$ Hermitian matrix $M$ is positive definite if and only if the real number $\langle Mv, v \rangle$ is positive for every nonzero $v \in \mathbb{C}^2$.

The following hold for $x, y \in \mathbb{R}^{1+3}$, $a, b \in \mathbb{R}^3$, $v, w \in \mathbb{C}^2$ and real $s$, $t$.

1. (Vectors and matrices) $H(x)$ is Hermitian, and every $2 \times 2$ Hermitian matrix is $H(x)$ for exactly one $x$. We have $H(sx + ty) = sH(x) + tH(y)$. In particular $H(e_0) = I_2$.
2. (Determinant and trace)
   $$
   \begin{aligned}
   \det H(x) &= -q(x), \\
   \operatorname{tr} H(x) &= 2x_0, \\
   \operatorname{tr}(H(x)H(y)) &= 2\bigl(x_0y_0 + \langle \mathbf{x}, \mathbf{y} \rangle\bigr).
   \end{aligned}
   $$
3. (Products of the space parts) $S(a) = -i\,\widehat{a}$, where $\widehat{a}$ is the purely imaginary quaternion of $a$. Moreover
   $$
   S(a)S(b) = \langle a, b \rangle I_2 - i\,S(a \times b).
   $$
   Hence $S(a)^2 = \lVert a \rVert^2 I_2$, and $S(a)S(b) = -S(b)S(a)$ if $\langle a, b \rangle = 0$.
4. (Lightlike vectors) $vv^* = H(\ell(v))$. If $v \ne 0$, then $\ell(v)$ is a future lightlike vector, and every future lightlike vector is $\ell(v)$ for some $v \ne 0$. For $v \ne 0$, we have $\ell(w) = \ell(v)$ if and only if $w = cv$ for some complex number $c$ with $|c| = 1$.
5. (Values of the quadratic form)
   $$
   \langle H(x)v, v \rangle = 2\bigl(x_0\,\ell(v)_0 + \langle \mathbf{x}, \boldsymbol{\ell}(v) \rangle\bigr),
   $$
   where $\boldsymbol{\ell}(v)$ is the space component of $\ell(v)$.
6. (Timelike vectors) $H(x)$ is positive definite if and only if $x$ is a future timelike vector.
:::

## 직관

$2 \times 2$ 에르미트 행렬은 대각선에 실수 둘, 대각선 밖에 복소수 하나를 적으면 정해집니다. 실수로 세면 넷이므로 시공간의 벡터와 개수가 맞습니다. 개수만 맞는 것이 아닙니다. 행렬식을 계산하면 $x_0^2 - x_1^2 - x_2^2 - x_3^2$이 나와서, 민코프스키 형식이 행렬식이라는 익숙한 것으로 바뀝니다. 행렬식을 지키는 변환을 찾는 일이 로런츠 변환을 찾는 일이 됩니다.

벡터의 종류도 행렬의 성질로 읽힙니다. 미래 시간꼴 벡터는 양의 정부호 행렬이고, 미래 빛꼴 벡터는 행렬식이 $0$이 되어 열 하나로 만든 $vv^*$까지 줄어든 것입니다. 빛 한 줄기를 복소수 두 개로 적을 수 있다는 뜻입니다. $v$에 절댓값이 $1$인 복소수를 곱해도 같은 빛이 나오고, 그것 말고는 겹치지 않습니다.

축의 자리를 이렇게 잡은 까닭은 (3)에 있습니다. 공간 쪽의 행렬 $S(a)$가 사원수 $\widehat{a}$에 $-i$를 곱한 것이 되어, 사원수로 회전을 다루던 계산을 그대로 가져다 쓸 수 있습니다.

## 증명

:::idea
(1)과 (2)는 성분을 견주는 계산이고 (3)은 사원수의 곱의 식을 옮긴 것이다. 나머지는 $vv^*$가 어떤 벡터의 행렬인지 읽고, $\langle H(x)v, v \rangle$를 두 벡터 $x$와 $\ell(v)$의 내적으로 바꾸어 얻는다.
:::

:::hint
행렬식이 $0$이고 대각성분이 음수가 아닌 에르미트 행렬 $\begin{pmatrix} \alpha & \overline{\beta} \\ \beta & \gamma \end{pmatrix}$를 $vv^*$로 쓰려면 $|v_1|$은 얼마여야 합니까?
:::

:::hint
$\langle H(x)v, v \rangle$는 행렬 $H(x)vv^*$의 대각합입니다. (2)의 마지막 식을 쓸 수 있습니다.
:::

:::proof
**(1)의 증명.** 복소 자기수반사상과 에르미트 행렬의 (5)의 (ii)에 의해 $2 \times 2$ 에르미트 행렬은 실수 $\alpha$, $\gamma$와 복소수 $\beta$에 대한 $\begin{pmatrix} \alpha & \overline{\beta} \\ \beta & \gamma \end{pmatrix}$ 전체이다. $H(x)$는 $\alpha = x_0 + x_1$, $\gamma = x_0 - x_1$, $\beta = x_3 + ix_2$인 경우이고, $\alpha$, $\beta$, $\gamma$가 주어지면 $x_0 = \frac{\alpha + \gamma}{2}$, $x_1 = \frac{\alpha - \gamma}{2}$, $x_2 = \operatorname{Im}\beta$, $x_3 = \operatorname{Re}\beta$로 꼭 하나 정해진다. 성분이 모두 $x$의 일차식이므로 둘째 등식이 성립하고, $x = e_0$을 넣으면 $I_2$이다.

**(3)의 증명.** 사원수의 정의에서
$$
\widehat{a} = \begin{pmatrix} ia_1 & a_2 + ia_3 \\ -a_2 + ia_3 & -ia_1 \end{pmatrix}
$$
이고, $-i$를 곱하면 $S(a)$이다. 사원수의 (4)에 의해 $\widehat{a}\,\widehat{b} = -\langle a, b \rangle I_2 + (a \times b)^{\wedge}$이므로
$$
\begin{aligned}
S(a)S(b) &= (-i)^2\,\widehat{a}\,\widehat{b} \\
&= \langle a, b \rangle I_2 - (a \times b)^{\wedge}
\end{aligned}
$$
이고, $(a \times b)^{\wedge} = i\,S(a \times b)$이다. 외적의 (1)에 의해 $a \times a = 0$이고 $b \times a = -(a \times b)$이며 $S(-c) = -S(c)$이므로 나머지가 나온다.

**(2)의 증명.** $(x_3 - ix_2)(x_3 + ix_2) = x_3^2 + x_2^2$이므로
$$
\begin{aligned}
\det H(x) &= (x_0 + x_1)(x_0 - x_1) \\
&\quad - x_2^2 - x_3^2 = -q(x)
\end{aligned}
$$
이다. 대각성분의 합은 $2x_0$이다. 또
$$
\begin{aligned}
H(x)H(y) &= x_0y_0I_2 + x_0S(\mathbf{y}) \\
&\quad + y_0S(\mathbf{x}) + S(\mathbf{x})S(\mathbf{y})
\end{aligned}
$$
이고 $S(a)$의 대각합은 $0$, $I_2$의 대각합은 $2$이다. 대각합은 선형이므로(체 위의 대각합의 (1)) (3)에 의해 마지막 식이 나온다.

**(4)의 증명.** $vv^*$의 성분은 차례로 $|v_1|^2$, $v_1\overline{v_2}$, $v_2\overline{v_1}$, $|v_2|^2$이다. 이것은 에르미트 행렬이고 (1)의 기호로 $\alpha = |v_1|^2$, $\gamma = |v_2|^2$, $\beta = v_2\overline{v_1} = \overline{v_1\overline{v_2}}$이다. (1)의 증명의 식으로 읽은 $x$가 $\ell(v)$이므로 $vv^* = H(\ell(v))$이다. $v \ne 0$이면 $\ell(v)_0 = \frac{1}{2}\lVert v \rVert^2 > 0$이고
$$
\begin{aligned}
q(\ell(v)) &= -\det(vv^*) \\
&= -|v_1|^2|v_2|^2 + |v_1\overline{v_2}|^2 = 0
\end{aligned}
$$
이므로 $\ell(v)$는 미래 빛꼴 벡터이다.

거꾸로 $k$가 미래 빛꼴 벡터라 하고 $H(k) = \begin{pmatrix} \alpha & \overline{\beta} \\ \beta & \gamma \end{pmatrix}$로 쓰자. $|k_1| \le \lVert \mathbf{k} \rVert = k_0$이므로 $\alpha, \gamma \ge 0$이고, $\alpha + \gamma = 2k_0 > 0$이며, (2)에 의해 $\alpha\gamma = |\beta|^2$이다. $\alpha > 0$이면 $v = (\sqrt{\alpha},\, \beta/\sqrt{\alpha})$로 둔다. $|v_1|^2 = \alpha$, $v_2\overline{v_1} = \beta$, $|v_2|^2 = |\beta|^2/\alpha = \gamma$이므로 $vv^* = H(k)$이다. $\alpha = 0$이면 $\beta = 0$이고 $\gamma > 0$이므로 $v = (0, \sqrt{\gamma})$이면 된다. 어느 쪽이든 (1)의 유일성에 의해 $\ell(v) = k$이다.

$w = cv$이고 $|c| = 1$이면 $ww^* = |c|^2vv^* = vv^*$이므로 $\ell(w) = \ell(v)$이다. 거꾸로 $\ell(w) = \ell(v)$이면 $ww^* = vv^*$이다. 두 행렬을 $v$에 곱하면 $w(w^*v) = v(v^*v)$, 곧 $\langle v, w \rangle w = \lVert v \rVert^2v$이다. $v \ne 0$이므로 $\langle v, w \rangle \ne 0$이고, $c = \lVert v \rVert^2/\langle v, w \rangle$로 두면 $w = cv$이다. 첫 성분을 견주면 $\ell(w)_0 = |c|^2\ell(v)_0$이고 $\ell(v)_0 > 0$이므로 $|c| = 1$이다.

**(5)의 증명.** $H(x)$의 $(j, k)$ 성분을 $h_{j,k}$라 하면 $\langle H(x)v, v \rangle$는 네 수 $h_{j,k}v_k\overline{v_j}$의 합이고, 이것은 $H(x)vv^*$의 대각합이다. (4)에 의해 $vv^* = H(\ell(v))$이므로 (2)의 마지막 식을 쓴다.

**(6)의 증명.** $x$가 미래 시간꼴 벡터이면 시간꼴·빛꼴·공간꼴 벡터의 (2)에 의해 $\lVert \mathbf{x} \rVert < x_0$이다. $v \ne 0$이면 (4)에 의해 $\lVert \boldsymbol{\ell}(v) \rVert = \ell(v)_0 > 0$이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
&x_0\,\ell(v)_0 + \langle \mathbf{x}, \boldsymbol{\ell}(v) \rangle \\
&\quad \ge (x_0 - \lVert \mathbf{x} \rVert)\,\ell(v)_0 > 0
\end{aligned}
$$
이고 (5)에 의해 $H(x)$는 양의 정부호이다. 거꾸로 $H(x)$가 양의 정부호라 하자. $\mathbf{x} \ne \mathbf{0}$이면 $\mathbf{e} = -\lVert \mathbf{x} \rVert^{-1}\mathbf{x}$로, $\mathbf{x} = \mathbf{0}$이면 $\mathbf{e} = \mathbf{e}_1$로 둔다. $(1, \mathbf{e})$는 미래 빛꼴 벡터이므로 (4)에 의해 $\ell(v) = (1, \mathbf{e})$인 $v \ne 0$이 있고, (5)에 의해 $0 < x_0 + \langle \mathbf{x}, \mathbf{e} \rangle = x_0 - \lVert \mathbf{x} \rVert$이다. 따라서 $x$는 미래 시간꼴 벡터이다.
:::

## 예시와 반례

:::example[세 축의 행렬]
$\mathbb{R}^3$의 표준기저에 대한 세 행렬은
$$
\begin{aligned}
S(\mathbf{e}_1) &= \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \\
S(\mathbf{e}_2) &= \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \\
S(\mathbf{e}_3) &= \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}
\end{aligned}
$$
입니다. 물리 책에서 파울리 행렬이라 하는 셋이고, 흔히 쓰는 번호와는 첫째와 셋째의 자리가 바뀌어 있습니다. $S(\mathbf{e}_1)S(\mathbf{e}_2)$를 계산하면 $\begin{pmatrix} 0 & -i \\ -i & 0 \end{pmatrix} = -i\,S(\mathbf{e}_3)$이고 (3)과 맞습니다.
:::

:::example[빛 한 줄기를 복소수 둘로]
$v = (2, 1 + i)$이면 $v_1\overline{v_2} = 2 - 2i$이므로 $\ell(v) = \frac{1}{2}(4 + 2,\ 4 - 2,\ 4,\ 4) = (3, 1, 2, 2)$입니다. $1 + 4 + 4 = 9$이므로 빛꼴입니다. $v$에 $i$를 곱한 $(2i, -1 + i)$에서도 $2i\,(-1 - i) = 2 - 2i$이므로 같은 벡터가 나옵니다.
:::

:::counterexample[행렬식이 양수라고 양의 정부호인 것은 아니다]
$x = -e_0$이면 $H(x) = -I_2$의 행렬식은 $1$이지만 $\langle H(x)v, v \rangle = -\lVert v \rVert^2$이므로 양의 정부호가 아닙니다. $-e_0$은 시간꼴이지만 과거 벡터입니다. 행렬식은 시간꼴인지를 알려 줄 뿐 미래와 과거를 가르지 못합니다.
:::

## 확인 질문

:::check[$H(x)H(y)$는 늘 어떤 벡터의 행렬인가?]
아닙니다. $x = e_1$, $y = e_2$이면 $H(x)H(y) = -i\,S(\mathbf{e}_3)$의 $(1, 2)$ 성분과 $(2, 1)$ 성분이 모두 $-i$이어서 에르미트가 아닙니다. 곱이 에르미트인 것은 정확히 두 행렬의 곱의 순서를 바꾸어도 될 때입니다.
:::

:::check[공간꼴 벡터의 행렬은 어떤 모습인가?]
$q(x) > 0$이면 $\det H(x) < 0$입니다. 이때 $\langle H(x)v, v \rangle$는 $v$에 따라 양수도 음수도 됩니다. (5)에서 $\ell(v) = (1, \mathbf{e})$로 놓고 $\mathbf{e}$를 $\mathbf{x}$와 같은 쪽, 반대쪽으로 잡으면 $x_0 + \lVert \mathbf{x} \rVert > 0$과 $x_0 - \lVert \mathbf{x} \rVert < 0$이 나오기 때문입니다.
:::
