---
title: SL(2, ℂ)의 상과 부스트의 들어올림
title_en: The Image of SL(2, C) and Lifts of Boosts
aliases: [제한 로런츠 군과 SL(2 C)의 몫, PSL(2 C)와 로런츠 군, 부스트의 스피너 표현, SL(2 C)의 극분해, restricted Lorentz group and PSL(2 C), spinor representation of a boost]
kind: theorem
field: relativity
msc: ["83A05", "22E43", "15A23"]
level: undergrad
summary: 부스트는 신속도를 반으로 줄여 쓴 양의 정부호 에르미트 행렬에서 나오고, 행렬식이 1 인 2 × 2 복소 행렬은 그런 행렬 하나와 특수 유니터리 행렬 하나의 곱으로 꼭 한 가지로 쓰인다. 그래서 SL(2, ℂ)의 상은 제한 로런츠 군 전체이고, 제한 로런츠 군은 SL(2, ℂ)를 ±I 로 나눈 몫군과 동형이다.
requires: [hermitian-matrices-and-minkowski-space, sl2c-to-lorentz-group, minkowski-form, causal-vectors, lorentz-group, orthochronous-lorentz-group, lorentz-boost, boost-rotation-decomposition, su2-to-so3, unit-quaternions, quaternion, rotation-about-an-axis, rotation-group, special-linear-group, special-unitary-group, unitary-matrix, conjugate-transpose, determinant-over-a-field, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, square-root-exists, natural-logarithm, complex-field, complex-exponential-function, polar-form, first-isomorphism-theorem, quotient-group, group-isomorphism, homomorphism-kernel-and-image, extension-to-a-basis, gram-schmidt-process, linear-map-determined-by-basis]
proof: full
sources:
  - ref: oblak-lorentz-celestial-sphere
    loc: "2.3.2절 The isomorphism, 정리 (2.22)와 전사의 증명, p.25–26; 2.3.3절 Examples, 식 (2.31)–(2.32), p.27"
    checked: original
    note: "출처는 로런츠 변환을 회전, 한 축 방향의 부스트, 회전의 곱으로 쓰고 세 인자를 따로 들어올려 전사를 보인다. 이 항목은 부스트와 회전 하나씩의 곱으로 쓰는 분해를 쓰고, 들어올리는 행렬을 모든 방향의 부스트에 대해 한 식으로 적는다. 출처의 부스트와 회전은 좌표를 바꾸는 쪽이고 셋째 축을 쓰므로 (2.31)과 (2.32)의 지수의 부호가 이 항목의 (5)와 반대이다."
  - ref: physlib-relativity
    loc: "Physlib/Relativity/SL2C/Cover.lean:58, 119, 139; Physlib/Relativity/SL2C/Basic.lean:314, 338"
    checked: original
    note: "출처도 회전과 길이가 1 인 미래 벡터를 따로 들어올려 제한 로런츠 군으로의 전사를 보인다. 행렬식이 1 이라는 것은 출처에서는 행렬을 위삼각행렬로 바꾸어 보이고, 이 항목에서는 (3)의 분해에서 얻는다."
  - ref: odonnell-visser-wigner-rotation
    loc: "5.1절 Explicit approach, 식 (51), p.19"
    checked: original
    note: "출처는 부스트를 나타내는 행렬을 쌍곡코사인과 쌍곡사인에 신속도의 반을 넣은 꼴로 적는다. (1)에서 P(u)를 적은 첫 식에 해당한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
공간의 차원이 $3$인 민코프스키 공간 $\mathbb{R}^{1+3}$의 $q$와 $e_0$은 [[minkowski-form|민코프스키 공간]], 미래 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], 행렬 $H(x)$, $S(a)$와 에르미트 행렬의 양의 정부호는 [[hermitian-matrices-and-minkowski-space|에르미트 행렬로 쓴 민코프스키 공간]], $\Phi$는 [[sl2c-to-lorentz-group|SL(2, ℂ)에서 로런츠 군으로]]의 것이다. $\operatorname{diag}(1, R)$은 [[lorentz-group|로런츠 군]], $\operatorname{SO}^{+}(1, 3)$은 [[orthochronous-lorentz-group|제한 로런츠 군]], 부스트 $L_u$와 $L(\chi, \mathbf{e})$는 [[lorentz-boost|로런츠 부스트]], $\operatorname{Rot}(\mathbf{e}, \theta)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 것이다. $SL_2(\mathbb{C})$는 [[special-linear-group|특수선형군]], $\operatorname{SU}(2)$는 [[special-unitary-group|특수 유니터리 군]], $\exp$는 [[complex-exponential-function|복소 지수함수]]이다.

**부스트를 들어올린 행렬.** $u$가 $q(u) = -1$인 미래 벡터일 때
$$
P(u) = \frac{1}{\sqrt{2(1 + u_0)}}\,\bigl(I_2 + H(u)\bigr)
$$
로 둔다. $u_0 > 0$이므로 근호 안은 양수이다.

다음이 성립한다. 아래에서 $u$는 $q(u) = -1$인 미래 벡터, $\mathbf{e} \in \mathbb{R}^3$은 단위벡터이고 $\chi$, $\theta$는 실수이다.

1. (반으로 줄인 신속도) $u = (\cosh \chi, \sinh \chi\, \mathbf{e})$이면
   $$
   \begin{aligned}
   P(u) &= \cosh\tfrac{\chi}{2}\, I_2 + \sinh\tfrac{\chi}{2}\, S(\mathbf{e}) \\
   &= H\bigl(\cosh\tfrac{\chi}{2},\ \sinh\tfrac{\chi}{2}\,\mathbf{e}\bigr)
   \end{aligned}
   $$
   이다. $P(u)$는 $SL_2(\mathbb{C})$의 원소이고 에르미트이며 양의 정부호이다. 또 $P(u)^2 = H(u)$이고 $P(u)^{-1} = P\bigl((u_0, -\mathbf{u})\bigr)$이다.
2. (부스트) $\Phi(P(u)) = L_u$이다.
3. (분해) $N \in SL_2(\mathbb{C})$이면
   $$
   N = P(u)\,p
   $$
   이고 $q(u) = -1$인 미래 벡터 $u$와 $p \in \operatorname{SU}(2)$의 짝이 꼭 하나 있다. 이때 $H(u) = NN^*$이고 $u = \Phi(N)e_0$이다.
4. (상) 모든 $N \in SL_2(\mathbb{C})$에서 $\Phi(N) \in \operatorname{SO}^{+}(1, 3)$이다. 거꾸로 $\Lambda \in \operatorname{SO}^{+}(1, 3)$이면 $\Phi(N) = \Lambda$인 $N \in SL_2(\mathbb{C})$가 정확히 둘 있고, 하나는 다른 하나의 $-1$배이다. 따라서 [[quotient-group|몫군]] $SL_2(\mathbb{C})/\{I_2, -I_2\}$는 $\operatorname{SO}^{+}(1, 3)$과 [[group-isomorphism|동형]]이다.
5. (대각행렬) $\lambda = \exp(\chi/2)\exp(i\theta/2)$이면
   $$
   \begin{aligned}
   &\Phi\begin{pmatrix} \lambda & 0 \\ 0 & \lambda^{-1} \end{pmatrix} \\
   &= L(\chi, \mathbf{e}_1)\operatorname{diag}\bigl(1, \operatorname{Rot}(\mathbf{e}_1, \theta)\bigr)
   \end{aligned}
   $$
   이고, 이 행렬은
   $$
   \begin{pmatrix} \cosh\chi & \sinh\chi & 0 & 0 \\ \sinh\chi & \cosh\chi & 0 & 0 \\ 0 & 0 & \cos\theta & -\sin\theta \\ 0 & 0 & \sin\theta & \cos\theta \end{pmatrix}
   $$
   이다.
:::

:::english
On Minkowski space $\mathbb{R}^{1+3}$ with three space dimensions, $q$, $e_0$ and future vectors are as usual. The matrices $H(x)$ and $S(a)$ and positive definite Hermitian matrices are as in the description of Minkowski space by Hermitian matrices, and $\Phi$ is the homomorphism from $SL_2(\mathbb{C})$ to the Lorentz group. The matrices $\operatorname{diag}(1, R)$, the restricted Lorentz group $\operatorname{SO}^{+}(1, 3)$, the boosts $L_u$ and $L(\chi, \mathbf{e})$ and the rotations $\operatorname{Rot}(\mathbf{e}, \theta)$ are as in their definitions. The group $SL_2(\mathbb{C})$ is the special linear group, $\operatorname{SU}(2)$ the special unitary group, and $\exp$ the complex exponential function.

**The lift of a boost.** For a future vector $u$ with $q(u) = -1$ put
$$
P(u) = \frac{1}{\sqrt{2(1 + u_0)}}\,\bigl(I_2 + H(u)\bigr).
$$
Since $u_0 > 0$, the number under the root is positive.

The following hold for a future vector $u$ with $q(u) = -1$, a unit vector $\mathbf{e} \in \mathbb{R}^3$ and real $\chi$, $\theta$.

1. (Half the rapidity) If $u = (\cosh \chi, \sinh \chi\, \mathbf{e})$, then
   $$
   \begin{aligned}
   P(u) &= \cosh\tfrac{\chi}{2}\, I_2 + \sinh\tfrac{\chi}{2}\, S(\mathbf{e}) \\
   &= H\bigl(\cosh\tfrac{\chi}{2},\ \sinh\tfrac{\chi}{2}\,\mathbf{e}\bigr).
   \end{aligned}
   $$
   The matrix $P(u)$ is an element of $SL_2(\mathbb{C})$, Hermitian and positive definite. Moreover $P(u)^2 = H(u)$ and $P(u)^{-1} = P\bigl((u_0, -\mathbf{u})\bigr)$.
2. (Boosts) $\Phi(P(u)) = L_u$.
3. (Decomposition) If $N \in SL_2(\mathbb{C})$, there is exactly one pair of a future vector $u$ with $q(u) = -1$ and $p \in \operatorname{SU}(2)$ such that
   $$
   N = P(u)\,p.
   $$
   Here $H(u) = NN^*$ and $u = \Phi(N)e_0$.
4. (Image) $\Phi(N) \in \operatorname{SO}^{+}(1, 3)$ for all $N \in SL_2(\mathbb{C})$. Conversely, if $\Lambda \in \operatorname{SO}^{+}(1, 3)$, there are exactly two $N \in SL_2(\mathbb{C})$ with $\Phi(N) = \Lambda$, and one is $-1$ times the other. Hence the quotient group $SL_2(\mathbb{C})/\{I_2, -I_2\}$ is isomorphic to $\operatorname{SO}^{+}(1, 3)$.
5. (Diagonal matrices) If $\lambda = \exp(\chi/2)\exp(i\theta/2)$, then
   $$
   \begin{aligned}
   &\Phi\begin{pmatrix} \lambda & 0 \\ 0 & \lambda^{-1} \end{pmatrix} \\
   &= L(\chi, \mathbf{e}_1)\operatorname{diag}\bigl(1, \operatorname{Rot}(\mathbf{e}_1, \theta)\bigr),
   \end{aligned}
   $$
   and this matrix is
   $$
   \begin{pmatrix} \cosh\chi & \sinh\chi & 0 & 0 \\ \sinh\chi & \cosh\chi & 0 & 0 \\ 0 & 0 & \cos\theta & -\sin\theta \\ 0 & 0 & \sin\theta & \cos\theta \end{pmatrix}.
   $$
:::

## 직관

회전을 사원수로 적으면 각이 반으로 줄어듭니다. 사원수를 벡터의 왼쪽과 오른쪽에 한 번씩 곱하므로 양쪽이 반씩 나누어 맡는 셈입니다. 부스트도 똑같습니다. 에르미트 행렬 $P$를 양쪽에 한 번씩 곱하므로 $P$는 신속도를 반만 가지고 있으면 됩니다. $P(u)^2 = H(u)$라는 식은 $P(u)$가 $H(u)$의 제곱근이라는 말이고, 시간 축 $H(e_0) = I_2$의 양쪽에 $P(u)$를 곱하면 $H(u)$가 된다는 말이기도 합니다.

로런츠 변환을 부스트와 회전으로 나누었던 분해가 $2 \times 2$ 행렬 쪽에도 그대로 있습니다. 행렬식이 $1$인 복소 행렬은 양의 정부호 에르미트 행렬과 유니터리 행렬의 곱입니다. 두 분해가 인자마다 짝이 맞으므로, 회전이 모두 $\operatorname{SU}(2)$에서 나온다는 것을 알면 제한 로런츠 변환도 모두 $SL_2(\mathbb{C})$에서 나온다는 것을 알게 됩니다.

(5)에서는 복소수 $\lambda$ 하나에 두 가지가 들어 있습니다. 절댓값이 신속도를, 편각이 회전각을 맡습니다.

## 증명

:::idea
$P(u)$가 공간 쪽 행렬과 어떻게 교환되는지를 보면 $\Phi(P(u))$가 부스트라는 것이 나온다. $NN^*$는 미래 벡터의 행렬이므로 $P(u)$의 제곱으로 쓸 수 있고, 남는 인자는 유니터리이다. 그다음은 회전의 경우를 쓴다.
:::

:::hint
$\langle \mathbf{e}, \mathbf{y} \rangle = 0$이면 $S(\mathbf{e})S(\mathbf{y}) = -S(\mathbf{y})S(\mathbf{e})$입니다. $P(u)S(\mathbf{y})P(u)$를 계산해 보십시오.
:::

:::hint
$N$이 주어졌을 때 $NN^* = P(u)^2$인 $u$를 찾으면 $P(u)^{-1}N$은 어떤 행렬입니까?
:::

:::proof
"행렬의 ($k$)"는 [[hermitian-matrices-and-minkowski-space|에르미트 행렬로 쓴 민코프스키 공간]], "사상의 ($k$)"는 [[sl2c-to-lorentz-group|SL(2, ℂ)에서 로런츠 군으로]], "부스트의 ($k$)"는 [[lorentz-boost|로런츠 부스트]]의 번호이다. 이 증명에서 $c = \cosh\frac{\chi}{2}$, $s = \sinh\frac{\chi}{2}$로 쓴다. [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (2)에 의해 $c^2 - s^2 = 1$이고, [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (6)에 의해 $1 + \cosh\chi = 2c^2$, $\sinh\chi = 2sc$이며, 두 식에서 $\cosh\chi = c^2 + s^2$이다.

**(1)의 증명.** $I_2 + H(u) = (1 + \cosh\chi)I_2 + \sinh\chi\,S(\mathbf{e}) = 2c\,(cI_2 + sS(\mathbf{e}))$이고, $c > 0$이므로 $\sqrt{2(1 + \cosh\chi)} = 2c$이다. 이것이 첫 식이고, 둘째 식은 $H$의 정의이다. $(c, s\mathbf{e})$는 $c > 0$이고 $q$의 값이 $-c^2 + s^2 = -1$이므로 미래 시간꼴 벡터이다. 따라서 행렬의 (1), (2), (6)에 의해 $P(u)$는 에르미트이고 행렬식이 $1$이며 양의 정부호이다. 행렬의 (3)에 의해 $S(\mathbf{e})^2 = I_2$이므로
$$
\begin{aligned}
P(u)^2 &= (c^2 + s^2)I_2 + 2cs\,S(\mathbf{e}) \\
&= \cosh\chi\,I_2 + \sinh\chi\,S(\mathbf{e}) \\
&= H(u)
\end{aligned}
$$
이고
$$
\begin{aligned}
&(cI_2 + sS(\mathbf{e}))(cI_2 - sS(\mathbf{e})) \\
&\quad = (c^2 - s^2)I_2 = I_2
\end{aligned}
$$
이다. $cI_2 - sS(\mathbf{e})$는 첫 식에서 $\chi$를 $-\chi$로 바꾼 것이므로 $(u_0, -\mathbf{u})$의 $P$이다. 부스트의 (2)에 의해 모든 $u$는 어떤 $\chi$와 $\mathbf{e}$로 $(\cosh\chi, \sinh\chi\,\mathbf{e})$로 쓰이므로 모든 $u$에서 성립한다.

**(2)의 증명.** (1)처럼 $\chi$와 $\mathbf{e}$를 잡고 $P = P(u) = cI_2 + sS(\mathbf{e})$라 하자. $P^* = P$이므로 $H(\Phi(P)x) = PH(x)P$이다. $P$는 $S(\mathbf{e})$와 교환되므로
$$
\begin{aligned}
P\,H(e_0)\,P &= P^2 \\
&= \cosh\chi\,I_2 + \sinh\chi\,S(\mathbf{e}), \\
P\,S(\mathbf{e})\,P &= P^2S(\mathbf{e}) \\
&= \cosh\chi\,S(\mathbf{e}) + \sinh\chi\,I_2
\end{aligned}
$$
이다. $\langle \mathbf{e}, \mathbf{y} \rangle = 0$이면 행렬의 (3)에 의해 $S(\mathbf{y})P = (cI_2 - sS(\mathbf{e}))S(\mathbf{y})$이므로 $PS(\mathbf{y})P = (c^2 - s^2)S(\mathbf{y}) = S(\mathbf{y})$이다. 부스트의 (1)과 견주면 $\Phi(P)$와 $L(\chi, \mathbf{e}) = L_u$는 $e_0$, $(0, \mathbf{e})$와, $\langle \mathbf{e}, \mathbf{y} \rangle = 0$인 모든 $(0, \mathbf{y})$에서 값이 같다. $\mathbf{e}$에서 시작하는 $\mathbb{R}^3$의 정규직교 기저 $\mathbf{e}, \mathbf{y}_2, \mathbf{y}_3$을 잡으면([[extension-to-a-basis|기저로 늘리기]]의 (2)로 늘린 뒤 [[gram-schmidt-process|그람–슈미트 과정]]의 (2)와 (4)를 쓴다) $e_0, (0, \mathbf{e}), (0, \mathbf{y}_2), (0, \mathbf{y}_3)$은 $\mathbb{R}^{1+3}$의 기저이므로, [[linear-map-determined-by-basis|기저 위의 값으로 정해지는 선형사상]]에 의해 두 행렬은 같다.

**(3)의 증명.** $u = \Phi(N)e_0$으로 두자. 사상의 (1)에 의해 $q(u) = q(e_0) = -1$이고 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 (2)에 의해 $u$는 미래 벡터이며, $H(u) = NH(e_0)N^* = NN^*$이다. $p = P(u)^{-1}N$으로 두면 $P(u)^{-1}$도 (1)에 의해 에르미트이므로
$$
\begin{aligned}
pp^* &= P(u)^{-1}NN^*P(u)^{-1} \\
&= P(u)^{-1}P(u)^2P(u)^{-1} = I_2
\end{aligned}
$$
이다. [[unitary-matrix|유니터리 행렬]]의 (2)에 의해 $p$는 유니터리이고, [[determinant-over-a-field|체 위의 행렬식]]의 (3)과 (4)에 의해 $\det p = 1$이므로 $p \in \operatorname{SU}(2)$이다. 거꾸로 $N = P(w)p'$이 이런 꼴이면 $NN^* = P(w)p'p'^*P(w) = P(w)^2 = H(w)$이다. 행렬의 (1)에 의해 $w = u$이고 $p' = P(u)^{-1}N = p$이다.

**(4)의 증명.** (3)처럼 $N = P(u)p$로 쓰면 사상의 (2)와 (5), 그리고 (2)에 의해
$$
\Phi(N) = L_u\operatorname{diag}(1, \Phi_{\mathrm{rot}}(p))
$$
이다. 여기서 $\Phi_{\mathrm{rot}}(p) \in \operatorname{SO}(3)$이다. [[boost-rotation-decomposition|부스트와 회전으로 분해하기]]의 (1)에 의해 이 곱은 $\operatorname{SO}^{+}(1, 3)$의 원소이다.

거꾸로 $\Lambda \in \operatorname{SO}^{+}(1, 3)$이면 같은 항목의 (1)에 의해 $\Lambda = L_u\operatorname{diag}(1, R)$이고 $R \in \operatorname{SO}(3)$이다. [[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 (2)에 의해 $\Phi_{\mathrm{rot}}(p) = R$인 $p \in \operatorname{SU}(2)$가 있고, $N = P(u)p$이면 $\Phi(N) = \Lambda$이다. 사상의 (3)에 의해 $\Phi(N') = \Lambda$인 것은 정확히 $N' = N$이거나 $N' = -N$일 때이고, $N$은 영행렬이 아니므로 둘은 다르다. 따라서 $\Phi$는 $\operatorname{SO}^{+}(1, 3)$으로 가는 전사인 준동형이고 그 [[homomorphism-kernel-and-image|핵]]은 $\{I_2, -I_2\}$이므로, [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 마지막 문장이 나온다.

**(5)의 증명.** $S(\mathbf{e}_1) = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이고 $c + s = \exp(\chi/2)$, $c - s = \exp(-\chi/2)$이므로 (1)에 의해 $u = (\cosh\chi, \sinh\chi\,\mathbf{e}_1)$의 $P(u)$는 대각성분이 $\exp(\chi/2)$, $\exp(-\chi/2)$인 대각행렬이다. 또 [[polar-form|극형식과 편각]]의 (3)과 (4)에 의해 $\exp(\pm i\theta/2) = \cos\frac{\theta}{2} \pm i\sin\frac{\theta}{2}$이므로, 대각성분이 $\exp(i\theta/2)$, $\exp(-i\theta/2)$인 대각행렬은 $\cos\frac{\theta}{2}\mathbf{1} + \sin\frac{\theta}{2}\widehat{\mathbf{e}_1}$이다. SU(2) 에서 SO(3) 로의 두 겹 준동형의 (1)에 의해 이것의 $\Phi_{\mathrm{rot}}$의 값은 $\operatorname{Rot}(\mathbf{e}_1, \theta)$이다. 주어진 대각행렬은 이 둘의 곱이므로 (2)와 사상의 (2), (5)에 의해 등식이 나온다. 그 아래의 행렬은 부스트의 성분과 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (7)의 성분을 곱한 것이다.
:::

## 예시와 반례

:::example[위삼각행렬의 분해]
$N = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$이면 $NN^* = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$이므로 $u = (\frac{3}{2}, \frac{1}{2}, 0, 1)$입니다. $2(1 + u_0) = 5$이므로
$$
\begin{aligned}
P(u) &= \frac{1}{\sqrt{5}}\begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}, \\
p &= P(u)^{-1}N = \frac{1}{\sqrt{5}}\begin{pmatrix} 2 & 1 \\ -1 & 2 \end{pmatrix}
\end{aligned}
$$
입니다. $p = \frac{2}{\sqrt{5}}\mathbf{1} + \frac{1}{\sqrt{5}}\mathbf{j}$이므로 회전축은 둘째 축이고, 각 $\theta$는 $\cos\frac{\theta}{2} = \frac{2}{\sqrt{5}}$, $\sin\frac{\theta}{2} = \frac{1}{\sqrt{5}}$에서 $\cos\theta = \frac{3}{5}$, $\sin\theta = \frac{4}{5}$입니다.
:::

:::example[두 부스트의 곱을 2 × 2 행렬로]
신속도가 $\ln 4$인 부스트 둘을 첫째 축과 셋째 축 방향으로 잡습니다. $\exp(\chi/2) = 2$이므로 $c = \frac{5}{4}$, $s = \frac{3}{4}$이고, 들어올린 행렬은
$$
\begin{aligned}
A &= \begin{pmatrix} 2 & 0 \\ 0 & \frac{1}{2} \end{pmatrix}, \\
B &= \frac{1}{4}\begin{pmatrix} 5 & 3 \\ 3 & 5 \end{pmatrix}
\end{aligned}
$$
입니다. 곱 $AB = \frac{1}{8}\begin{pmatrix} 20 & 12 \\ 3 & 5 \end{pmatrix}$는 에르미트가 아니고 그 $-1$배도 그렇습니다. 부스트를 주는 행렬은 $P(u)$와 $-P(u)$뿐이므로 두 부스트의 곱은 부스트가 아닙니다.
:::

:::counterexample[로런츠 군 전체가 나오지는 않는다]
$\operatorname{diag}(1, 1, -1, 1)$은 시간 방향을 지키는 로런츠 변환이지만 행렬식이 $-1$이므로 (4)에 의해 $\Phi$의 값이 아닙니다. 이 변환은 $H(x)$를 그 켤레 행렬로 바꿉니다. $N$과 $N^*$를 양쪽에 곱하는 것만으로는 켤레를 취할 수 없습니다.
:::

## 확인 질문

:::check[$L_u$로 가는 $N$ 가운데 양의 정부호인 것은 몇 개인가?]
하나입니다. $\Phi(N) = L_u$인 것은 $P(u)$와 $-P(u)$뿐이고, $P(u)$가 양의 정부호이면 $-P(u)$는 그렇지 않습니다.
:::

:::check[(5)에서 $\theta$를 $2\pi$만큼 늘리면 무엇이 바뀌는가?]
$\lambda$가 $-\lambda$로 바뀌어 행렬의 부호가 바뀝니다. 오른쪽의 로런츠 변환은 그대로입니다. 한 바퀴를 돌면 공간은 제자리로 오지만 $2 \times 2$ 행렬은 부호가 바뀌고, 두 바퀴를 돌아야 행렬도 제자리로 옵니다.
:::
