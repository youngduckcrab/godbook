---
title: 토머스 회전
title_en: Thomas Rotation
aliases: [토머스 회전, 위그너 회전, 자이레이션, Thomas rotation, Wigner rotation, gyration]
kind: theorem
field: relativity
msc: ["83A05", "22E43"]
level: undergrad
summary: 두 부스트를 이어서 한 것은 부스트 하나와 공간의 회전 하나의 곱이고, 그 회전을 토머스 회전이라 한다. 이 회전은 속도의 합에서 순서를 바꾼 것을 서로 옮긴다. 공간이 3차원일 때 회전의 축은 두 속도의 외적이고, 각을 로런츠 인자로 나타낸 식을 얻는다.
requires: [minkowski-form, lorentz-group, lorentz-boost, boost-rotation-decomposition, inertial-observer, velocity-addition, hermitian-matrices-and-minkowski-space, sl2c-to-lorentz-group, sl2c-onto-the-lorentz-group, conjugation-by-unit-quaternions, quaternion, unit-quaternions, special-unitary-group, rotation-about-an-axis, rotation-group, cross-product, linear-independence, trigonometric-addition-formulas, inverse-cosine]
proof: full
sources:
  - ref: odonnell-visser-wigner-rotation
    loc: "3.2.1절 식 (5)–(6), p.9; 3.3.1절 식 (17)–(23), p.13; 5.1절 식 (50)–(59), p.19; 5.2절 식 (60)–(64), p.20"
    checked: original
    note: "출처의 (23)이 이 항목의 (4)의 1 + cos ω 의 식이고, (21)은 사인의 식으로 (4)의 두 반각의 식을 곱해 두 배 한 것과 같다. 출처는 부스트를 어느 쪽에서 보는가의 약속이 이 강의와 달라 두 속도의 차례와 부호를 그대로 옮기면 안 된다. 이 항목은 회전의 축과 방향까지 정한다. 2 × 2 행렬의 곱으로 계산하는 길은 출처의 5절과 같다. 예시 '수직인 두 속도'는 (6)과, 반례 '합의 크기만 보아서는 회전이 있는지 알 수 없다'는 (5)와 같은 대상이다."
  - ref: giulini-algebraic-geometric-structures-sr
    loc: "4.4절, 식 (57)–(65), p.20–22"
    checked: original
    note: "출처의 (57)이 정의이고, (59)와 (60)이 이 항목의 (1), (62)가 (2), (63a)와 (63c)가 (4)의 식이다. 출처는 부스트의 성분을 곱해 얻는다. (63a) 뒤에는 두 속도가 나란하거나 반대 방향일 때에만 회전이 없다고 적는데 (3)에 해당하고, 회전이 음의 방향이라는 것은 p.21–22 에 있다. 예시 '수직일 때의 각은 90도를 넘지 않는다'는 p.21 의 설명과, 반례 '부스트 전체는 군이 아니다'는 (57) 뒤의 문장과 같은 대상이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $x = (x_0, \mathbf{x}) \in \mathbb{R}^{1+n}$의 표기와 $e_0$은 [[minkowski-form|민코프스키 공간]], $\operatorname{diag}(1, R)$은 [[lorentz-group|로런츠 군]], $\operatorname{O}(n)$과 $\operatorname{SO}(n)$은 [[rotation-group|직교군과 회전군]]의 것이다. 4-속도는 [[inertial-observer|관성 관찰자와 4-속도]], 부스트 $L_u$와 로런츠 인자는 [[lorentz-boost|로런츠 부스트]], 속도의 합 $\oplus$와 $U(\mathbf{v}) = \gamma_{\mathbf{v}}(1, \mathbf{v})$는 [[velocity-addition|속도의 합]]의 것이다.

**토머스 회전.** $u_1$, $u_2$가 4-속도이면 $w = L_{u_1}u_2$도 4-속도이고
$$
L_{u_1}L_{u_2} = L_w \operatorname{diag}(1, R)
$$
인 $R \in \operatorname{SO}(n)$이 꼭 하나 있다([[boost-rotation-decomposition|부스트와 회전으로 분해하기]]의 (1)). 이 $R$을 $u_1$, $u_2$의 **토머스 회전**(Thomas rotation)이라 하고 $R(u_1, u_2)$로 쓴다.

아래에서 $u_1 = (\gamma_1, \mathbf{u}_1)$, $u_2 = (\gamma_2, \mathbf{u}_2)$는 4-속도이고 $\mathbf{v}_1 = \mathbf{u}_1/\gamma_1$, $\mathbf{v}_2 = \mathbf{u}_2/\gamma_2$이다. $w = (\gamma, \mathbf{w})$로 쓰면 $\gamma = \gamma_1\gamma_2 + \langle \mathbf{u}_1, \mathbf{u}_2 \rangle$이고 $w = U(\mathbf{v}_1 \oplus \mathbf{v}_2)$이다.

1. (순서 바꾸기) $R = R(u_1, u_2)$이면
   $$
   \begin{aligned}
   &R(u_2, u_1) = R^{-1}, \\
   &\mathbf{v}_1 \oplus \mathbf{v}_2 = R(\mathbf{v}_2 \oplus \mathbf{v}_1)
   \end{aligned}
   $$
   이다.
2. (직교변환으로 옮기기) $Q \in \operatorname{O}(n)$이고 $u_1' = (\gamma_1, Q\mathbf{u}_1)$, $u_2' = (\gamma_2, Q\mathbf{u}_2)$이면 $R(u_1', u_2') = Q\,R(u_1, u_2)\,Q^{-1}$이다.
3. (회전이 없을 때) 다음 넷은 서로 같은 말이다.
   - (가) $R(u_1, u_2) = I_n$이다.
   - (나) $L_{u_1}L_{u_2}$는 부스트이다.
   - (다) $L_{u_1}L_{u_2} = L_{u_2}L_{u_1}$이다.
   - (라) $\mathbf{v}_1$, $\mathbf{v}_2$가 [[linear-independence|일차종속]]이다.

   특히 $n = 1$이면 토머스 회전은 늘 항등행렬이다.
4. ($n = 3$일 때의 축과 각) $n = 3$이고 $\mathbf{v}_1$, $\mathbf{v}_2$가 일차독립이라 하자. $\times$는 [[cross-product|외적]], $\operatorname{Rot}(\mathbf{m}, \theta)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]]이다.
   $$
   \begin{aligned}
   \mathbf{m} &= \frac{\mathbf{v}_1 \times \mathbf{v}_2}{\lVert \mathbf{v}_1 \times \mathbf{v}_2 \rVert}, \\
   D &= \sqrt{2(1 + \gamma_1)(1 + \gamma_2)(1 + \gamma)}
   \end{aligned}
   $$
   로 두면
   $$
   \begin{aligned}
   &R(u_1, u_2) = \operatorname{Rot}(\mathbf{m}, -\omega), \\
   &0 < \omega < \pi, \\
   &\cos\frac{\omega}{2} = \frac{1 + \gamma_1 + \gamma_2 + \gamma}{D}, \\
   &\sin\frac{\omega}{2} = \frac{\lVert \mathbf{u}_1 \times \mathbf{u}_2 \rVert}{D}
   \end{aligned}
   $$
   인 $\omega$가 꼭 하나 있다. 또 $\varphi$가 $\mathbf{v}_1$과 $\mathbf{v}_2$ 사이의 각, 곧 $\varphi = \arccos\dfrac{\langle \mathbf{v}_1, \mathbf{v}_2 \rangle}{\lVert \mathbf{v}_1 \rVert\,\lVert \mathbf{v}_2 \rVert}$이면([[inverse-cosine|아크코사인]])
   $$
   \begin{aligned}
   &1 + \cos\omega \\
   &\quad = \frac{(1 + \gamma_1 + \gamma_2 + \gamma)^2}{(1 + \gamma_1)(1 + \gamma_2)(1 + \gamma)}, \\
   &1 - \cos\omega \\
   &\quad = \frac{(\gamma_1 - 1)(\gamma_2 - 1)}{1 + \gamma}(\sin\varphi)^2
   \end{aligned}
   $$
   이다.
5. ($2 \times 2$ 행렬로 쓴 식) $n = 3$이면, $P(u)$와 $S(a)$, $\Phi_{\mathrm{rot}}$이 차례로 [[sl2c-onto-the-lorentz-group|SL(2, ℂ)의 상과 부스트의 들어올림]], [[hermitian-matrices-and-minkowski-space|에르미트 행렬로 쓴 민코프스키 공간]], [[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]]의 것일 때
   $$
   \begin{aligned}
   p = \frac{1}{D}\bigl(&(1 + \gamma_1 + \gamma_2 + \gamma)I_2 \\
   &- i\,S(\mathbf{u}_1 \times \mathbf{u}_2)\bigr)
   \end{aligned}
   $$
   는 [[special-unitary-group|특수 유니터리 군]] $\operatorname{SU}(2)$의 원소이고 $P(u_1)P(u_2) = P(w)\,p$이며 $R(u_1, u_2) = \Phi_{\mathrm{rot}}(p)$이다. $\mathbf{v}_1$, $\mathbf{v}_2$가 일차종속이어도 그렇다.
:::

:::english
Let $n$ be a natural number, and let $x = (x_0, \mathbf{x}) \in \mathbb{R}^{1+n}$, $e_0$, $\operatorname{diag}(1, R)$, $\operatorname{O}(n)$ and $\operatorname{SO}(n)$ be as before. Four-velocities, the boost $L_u$, Lorentz factors, the sum of velocities $\oplus$ and $U(\mathbf{v}) = \gamma_{\mathbf{v}}(1, \mathbf{v})$ are as in the previous definitions.

**Thomas rotation.** If $u_1$, $u_2$ are four-velocities, then $w = L_{u_1}u_2$ is a four-velocity, and by the decomposition into a boost and a rotation there is exactly one $R \in \operatorname{SO}(n)$ with
$$
L_{u_1}L_{u_2} = L_w \operatorname{diag}(1, R) .
$$
This $R$ is called the **Thomas rotation** of $u_1$, $u_2$ and is written $R(u_1, u_2)$.

Below, $u_1 = (\gamma_1, \mathbf{u}_1)$ and $u_2 = (\gamma_2, \mathbf{u}_2)$ are four-velocities, $\mathbf{v}_1 = \mathbf{u}_1/\gamma_1$ and $\mathbf{v}_2 = \mathbf{u}_2/\gamma_2$. Writing $w = (\gamma, \mathbf{w})$, we have $\gamma = \gamma_1\gamma_2 + \langle \mathbf{u}_1, \mathbf{u}_2 \rangle$ and $w = U(\mathbf{v}_1 \oplus \mathbf{v}_2)$.

1. (Interchanging the order) If $R = R(u_1, u_2)$, then
   $$
   \begin{aligned}
   &R(u_2, u_1) = R^{-1}, \\
   &\mathbf{v}_1 \oplus \mathbf{v}_2 = R(\mathbf{v}_2 \oplus \mathbf{v}_1) .
   \end{aligned}
   $$
2. (Orthogonal transformations) If $Q \in \operatorname{O}(n)$, $u_1' = (\gamma_1, Q\mathbf{u}_1)$ and $u_2' = (\gamma_2, Q\mathbf{u}_2)$, then $R(u_1', u_2') = Q\,R(u_1, u_2)\,Q^{-1}$.
3. (When there is no rotation) The following four statements are equivalent.
   - (a) $R(u_1, u_2) = I_n$.
   - (b) $L_{u_1}L_{u_2}$ is a boost.
   - (c) $L_{u_1}L_{u_2} = L_{u_2}L_{u_1}$.
   - (d) $\mathbf{v}_1$, $\mathbf{v}_2$ are linearly dependent.

   In particular, for $n = 1$ the Thomas rotation is always the identity matrix.
4. (Axis and angle for $n = 3$) Let $n = 3$ and let $\mathbf{v}_1$, $\mathbf{v}_2$ be linearly independent. Let $\times$ be the cross product and $\operatorname{Rot}(\mathbf{m}, \theta)$ the rotation with axis $\mathbf{m}$ and angle $\theta$. Put
   $$
   \begin{aligned}
   \mathbf{m} &= \frac{\mathbf{v}_1 \times \mathbf{v}_2}{\lVert \mathbf{v}_1 \times \mathbf{v}_2 \rVert}, \\
   D &= \sqrt{2(1 + \gamma_1)(1 + \gamma_2)(1 + \gamma)} .
   \end{aligned}
   $$
   Then there is exactly one $\omega$ with
   $$
   \begin{aligned}
   &R(u_1, u_2) = \operatorname{Rot}(\mathbf{m}, -\omega), \\
   &0 < \omega < \pi, \\
   &\cos\frac{\omega}{2} = \frac{1 + \gamma_1 + \gamma_2 + \gamma}{D}, \\
   &\sin\frac{\omega}{2} = \frac{\lVert \mathbf{u}_1 \times \mathbf{u}_2 \rVert}{D} .
   \end{aligned}
   $$
   If $\varphi = \arccos\dfrac{\langle \mathbf{v}_1, \mathbf{v}_2 \rangle}{\lVert \mathbf{v}_1 \rVert\,\lVert \mathbf{v}_2 \rVert}$ is the angle between $\mathbf{v}_1$ and $\mathbf{v}_2$, then
   $$
   \begin{aligned}
   &1 + \cos\omega \\
   &\quad = \frac{(1 + \gamma_1 + \gamma_2 + \gamma)^2}{(1 + \gamma_1)(1 + \gamma_2)(1 + \gamma)}, \\
   &1 - \cos\omega \\
   &\quad = \frac{(\gamma_1 - 1)(\gamma_2 - 1)}{1 + \gamma}(\sin\varphi)^2 .
   \end{aligned}
   $$
5. (Formula with $2 \times 2$ matrices) Let $n = 3$, and let $P(u)$, $S(a)$ and $\Phi_{\mathrm{rot}}$ be the lift of the boost, the Hermitian matrix of a vector of $\mathbb{R}^3$, and the homomorphism $\operatorname{SU}(2) \to \operatorname{SO}(3)$. Then
   $$
   \begin{aligned}
   p = \frac{1}{D}\bigl(&(1 + \gamma_1 + \gamma_2 + \gamma)I_2 \\
   &- i\,S(\mathbf{u}_1 \times \mathbf{u}_2)\bigr)
   \end{aligned}
   $$
   belongs to $\operatorname{SU}(2)$, $P(u_1)P(u_2) = P(w)\,p$ and $R(u_1, u_2) = \Phi_{\mathrm{rot}}(p)$. This also holds when $\mathbf{v}_1$, $\mathbf{v}_2$ are linearly dependent.
:::

## 직관

한 직선을 따르는 두 부스트를 이어서 하면 다시 부스트입니다. 두 속도가 나란하지 않으면 그렇지 않습니다. 부스트는 대칭행렬인데, 두 대칭행렬의 곱은 순서를 바꾸어도 같을 때에만 대칭이기 때문입니다. 남는 것이 공간의 회전입니다.

[[velocity-addition|속도의 합]]에서 $\mathbf{v}_1 \oplus \mathbf{v}_2$와 $\mathbf{v}_2 \oplus \mathbf{v}_1$은 크기가 같고, 두 속도가 나란하지 않으면 방향이 달랐습니다. 이 둘의 방향의 차이를 메우는 것이 바로 토머스 회전입니다. $\mathbf{v}_1 \oplus \mathbf{v}_2$는 먼저 적은 $\mathbf{v}_1$ 쪽으로 더 치우칩니다. 그래서 이것을 얻으려면 $\mathbf{v}_2 \oplus \mathbf{v}_1$을 $\mathbf{v}_2$에서 $\mathbf{v}_1$ 쪽으로 돌려야 하고, 이것이 축 $\mathbf{v}_1 \times \mathbf{v}_2$에 대해 각이 음수라는 말의 뜻입니다.

속력이 작을 때에는 $\gamma_1 - 1$과 $\gamma_2 - 1$이 거의 $\frac{1}{2}\lVert \mathbf{v}_1 \rVert^2$과 $\frac{1}{2}\lVert \mathbf{v}_2 \rVert^2$이므로 회전의 각은 두 속력의 곱 정도로 작습니다. 느린 세상에서 이 회전을 알아채기 어려운 까닭입니다.

## 증명

:::idea
4 × 4 행렬을 곱해 회전 부분을 골라내는 대신, 부스트를 $2 \times 2$ 행렬 $P(u)$로 들어올려 곱한다. 곱을 에르미트인 부분과 아닌 부분으로 나누면 $p$의 두 성분이 바로 읽힌다.
:::

:::hint
(1)에서는 $L_{u_1}L_{u_2}$의 전치행렬이 무엇인지 보라.
:::

:::hint
$P(w)\,p$에서 $p = tI_2 + iS(b)$로 놓고 펼쳐라. $iS(\mathbf{w})S(b)$에는 에르미트인 항이 들어 있는가?
:::

:::proof
"부스트의 ($k$)"는 [[lorentz-boost|로런츠 부스트]], "분해의 ($k$)"는 [[boost-rotation-decomposition|부스트와 회전으로 분해하기]], "들어올림의 ($k$)"는 [[sl2c-onto-the-lorentz-group|SL(2, ℂ)의 상과 부스트의 들어올림]], "에르미트의 ($k$)"는 [[hermitian-matrices-and-minkowski-space|에르미트 행렬로 쓴 민코프스키 공간]]의 번호이다.

$w$의 시간 성분은 부스트의 정의에서 $\gamma_1\gamma_2 + \langle \mathbf{u}_1, \mathbf{u}_2 \rangle$이고, $w = U(\mathbf{v}_1 \oplus \mathbf{v}_2)$는 속도의 합의 (3)이다. 따라서 $\mathbf{w} = \gamma(\mathbf{v}_1 \oplus \mathbf{v}_2)$이다.

**(1)의 증명.** 부스트는 대칭행렬이므로 정의의 식을 전치하면 부스트의 (7)에 의해
$$
\begin{aligned}
L_{u_2}L_{u_1} &= \operatorname{diag}(1, R^T)L_w \\
&= L_{(\gamma,\, R^T\mathbf{w})}\operatorname{diag}(1, R^T)
\end{aligned}
$$
이다. 분해의 (1)의 유일성에 의해 $R(u_2, u_1) = R^T = R^{-1}$이고 $L_{u_2}u_1 = (\gamma, R^T\mathbf{w})$이다. 뒤의 식의 공간 성분은 $\gamma(\mathbf{v}_2 \oplus \mathbf{v}_1)$이므로 $\mathbf{v}_2 \oplus \mathbf{v}_1 = R^{-1}(\mathbf{v}_1 \oplus \mathbf{v}_2)$이다.

**(2)의 증명.** $M = \operatorname{diag}(1, Q)$로 쓰면 부스트의 (7)에 의해 $L_{u_1'}L_{u_2'} = ML_{u_1}L_{u_2}M^{-1} = (ML_wM^{-1})(M\operatorname{diag}(1, R)M^{-1})$이다. 첫 인수는 부스트이고 둘째는 $\operatorname{diag}(1, QRQ^{-1})$이므로 분해의 유일성에서 나온다.

**(3)의 증명.** (가)이면 $L_{u_1}L_{u_2} = L_w$이므로 (나)이다. (나)이면 $L_{u_1}L_{u_2}$가 대칭행렬이므로 전치한 것과 같고 (다)이다. (다)이면 $e_0$에서의 값을 견주어 $w = L_{u_2}u_1$이므로 $\mathbf{v}_1 \oplus \mathbf{v}_2 = \mathbf{v}_2 \oplus \mathbf{v}_1$이고, 속도의 합의 (7)에 의해 (라)이다. (라)이면 어떤 단위벡터 $\mathbf{e}$와 실수 $\chi_1$, $\chi_2$에 대하여 $L_{u_1} = L(\chi_1, \mathbf{e})$, $L_{u_2} = L(\chi_2, \mathbf{e})$이므로(두 속도가 모두 $\mathbf{0}$이면 아무 단위벡터나 쓴다), 부스트의 (4)에 의해 곱은 부스트 $L(\chi_1 + \chi_2, \mathbf{e})$이고 분해의 유일성에 의해 (가)이다. $n = 1$이면 길이 $2$인 열은 늘 일차종속이다.

**(5)의 증명.** $N = P(u_1)P(u_2)$라 하자. [[sl2c-to-lorentz-group|SL(2, ℂ)에서 로런츠 군으로]]의 (2)와 들어올림의 (2)에 의해 $\Phi(N) = L_{u_1}L_{u_2}$이고, 들어올림의 (3)에 의해 $N = P(w)p$인 $p \in \operatorname{SU}(2)$가 있다. $\Phi(N)e_0 = L_{u_1}u_2 = w$이기 때문이다. SL(2, ℂ)에서 로런츠 군으로의 (5)에 의해 $\Phi(p) = \operatorname{diag}(1, \Phi_{\mathrm{rot}}(p))$이므로 $L_{u_1}L_{u_2} = L_w\operatorname{diag}(1, \Phi_{\mathrm{rot}}(p))$이고 분해의 유일성에 의해 $R(u_1, u_2) = \Phi_{\mathrm{rot}}(p)$이다.

$p$를 구한다. [[unit-quaternions|단위 사원수와 SU(2)]]의 (1)과 [[quaternion|사원수]]의 (1)에 의해 $p = tI_2 + \widehat{b}$인 실수 $t$와 $b \in \mathbb{R}^3$이 있고, 에르미트의 (3)에 의해 $\widehat{b} = iS(b)$이다. $I_2 + H(u_j) = (1 + \gamma_j)I_2 + S(\mathbf{u}_j)$이므로 에르미트의 (3)에 의해
$$
\begin{aligned}
&2\sqrt{(1 + \gamma_1)(1 + \gamma_2)}\,N \\
&= (1 + \gamma_1 + \gamma_2 + \gamma)I_2 \\
&\quad + (1 + \gamma_1)S(\mathbf{u}_2) + (1 + \gamma_2)S(\mathbf{u}_1) \\
&\quad - i\,S(\mathbf{u}_1 \times \mathbf{u}_2)
\end{aligned}
$$
이다. $I_2$의 계수는 $(1 + \gamma_1)(1 + \gamma_2) + \langle \mathbf{u}_1, \mathbf{u}_2 \rangle$를 정리한 것이다. 한편
$$
\begin{aligned}
&\sqrt{2(1 + \gamma)}\,P(w)\,p \\
&= \bigl((1 + \gamma)I_2 + S(\mathbf{w})\bigr)\bigl(tI_2 + iS(b)\bigr) \\
&= (1 + \gamma)t\,I_2 + tS(\mathbf{w}) + S(\mathbf{w} \times b) \\
&\quad + i\langle \mathbf{w}, b \rangle I_2 + i(1 + \gamma)S(b)
\end{aligned}
$$
이다. 복소 행렬을 에르미트 행렬 $M_1$, $M_2$로 $M_1 + iM_2$로 쓰는 방법은 하나뿐이고(켤레전치를 더하고 뺀다), 에르미트 행렬을 $cI_2 + S(d)$로 쓰는 방법도 하나뿐이다(에르미트의 (1)). 두 식에서 $M_1$의 $I_2$의 계수와 $M_2$의 $S$ 부분을 견주면
$$
\begin{aligned}
\frac{(1 + \gamma)t}{\sqrt{2(1 + \gamma)}} &= \frac{1 + \gamma_1 + \gamma_2 + \gamma}{2\sqrt{(1 + \gamma_1)(1 + \gamma_2)}}, \\
\frac{(1 + \gamma)b}{\sqrt{2(1 + \gamma)}} &= \frac{-\,\mathbf{u}_1 \times \mathbf{u}_2}{2\sqrt{(1 + \gamma_1)(1 + \gamma_2)}}
\end{aligned}
$$
이고, 정리하면 $t = (1 + \gamma_1 + \gamma_2 + \gamma)/D$, $b = -(\mathbf{u}_1 \times \mathbf{u}_2)/D$이다.

**(4)의 증명.** (5)의 $t$, $b$에서 $t > 0$이고, $\mathbf{u}_1$, $\mathbf{u}_2$가 일차독립이므로 외적의 (5)에 의해 $b \ne 0$이다. $t^2 + \lVert b \rVert^2 = 1$이므로(단위 사원수와 SU(2)의 (1)) $\cos\frac{\omega}{2} = t$, $\sin\frac{\omega}{2} = \lVert b \rVert$인 $\omega$가 $0 < \omega < \pi$에 꼭 하나 있다. $\frac{\omega}{2} = \arccos t$이다. $\mathbf{u}_1 \times \mathbf{u}_2 = \gamma_1\gamma_2(\mathbf{v}_1 \times \mathbf{v}_2)$이므로 $b = -\sin\frac{\omega}{2}\,\mathbf{m}$이다. 켤레 작용의 (2)의 (i)과 배각 공식([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3))에 의해 모든 $x \in \mathbb{R}^3$에서
$$
\begin{aligned}
&\Phi_{\mathrm{rot}}(p)x \\
&= (t^2 - \lVert b \rVert^2)x + 2t(b \times x) \\
&\quad + 2\langle b, x \rangle b \\
&= \cos\omega\, x - \sin\omega\,(\mathbf{m} \times x) \\
&\quad + (1 - \cos\omega)\langle \mathbf{m}, x \rangle\mathbf{m}
\end{aligned}
$$
이고, 이것은 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (2)에 의해 $\operatorname{Rot}(\mathbf{m}, -\omega)x$이다.

$1 + \cos\omega = 2t^2$이 첫째 식이다. 외적의 (4)에서 $\lVert \mathbf{u}_1 \times \mathbf{u}_2 \rVert^2 = \lVert \mathbf{u}_1 \rVert^2\lVert \mathbf{u}_2 \rVert^2(\sin\varphi)^2$이고 $\lVert \mathbf{u}_j \rVert^2 = \gamma_j^2 - 1$이므로
$$
\begin{aligned}
&1 - \cos\omega = 2\lVert b \rVert^2 \\
&\quad = \frac{(\gamma_1^2 - 1)(\gamma_2^2 - 1)(\sin\varphi)^2}{(1 + \gamma_1)(1 + \gamma_2)(1 + \gamma)}
\end{aligned}
$$
이고, 약분하면 둘째 식이다.
:::

## 예시와 반례

:::example[수직인 두 속도]
$n = 3$에서 $\mathbf{v}_1 = (\frac{3}{5}, 0, 0)$, $\mathbf{v}_2 = (0, \frac{3}{5}, 0)$이면 $\gamma_1 = \gamma_2 = \frac{5}{4}$, $\gamma = \frac{25}{16}$입니다. $1 - \cos\omega = \frac{1}{16} \cdot \frac{16}{41} = \frac{1}{41}$이므로 $\cos\omega = \frac{40}{41}$, $\sin\omega = \frac{9}{41}$입니다. 축은 $(0, 0, 1)$이고 각은 $-\omega$, 약 $-12.7$도입니다.

(1)을 확인해 봅시다. $\mathbf{v}_2 \oplus \mathbf{v}_1 = (\frac{12}{25}, \frac{3}{5}, 0)$을 이 회전으로 옮기면 첫 성분은 $\frac{40}{41} \cdot \frac{12}{25} + \frac{9}{41} \cdot \frac{3}{5} = \frac{3}{5}$이고 둘째 성분은 $-\frac{9}{41} \cdot \frac{12}{25} + \frac{40}{41} \cdot \frac{3}{5} = \frac{12}{25}$입니다. 이것은 $\mathbf{v}_1 \oplus \mathbf{v}_2$입니다.
:::

:::example[수직일 때의 각은 90도를 넘지 않는다]
$\varphi = \frac{\pi}{2}$이면 $\gamma = \gamma_1\gamma_2$이고 $1 - \cos\omega = \frac{(\gamma_1 - 1)(\gamma_2 - 1)}{1 + \gamma_1\gamma_2} < 1$입니다. 따라서 $\omega < \frac{\pi}{2}$이고, 두 속력이 모두 $1$에 가까워지면 $\omega$는 $\frac{\pi}{2}$에 가까워집니다.
:::

:::counterexample[부스트 전체는 군이 아니다]
$n \ge 2$이면 (3)에 의해 일차독립인 두 속도의 부스트를 곱한 것은 부스트가 아닙니다. 그래서 "정지한 관찰자에서 $\mathbf{v}_1$으로, 다시 $\mathbf{v}_2$로"를 부스트로 이어 가면, 도착한 관찰자의 좌표축은 처음부터 한 번에 부스트한 좌표축과 어긋납니다.
:::

:::counterexample[합의 크기만 보아서는 회전이 있는지 알 수 없다]
$\mathbf{v}_1 \oplus \mathbf{v}_2$의 크기는 순서를 바꾸어도 같으므로, 크기만 보아서는 토머스 회전이 있는지 알 수 없습니다. 위의 첫 예에서도 두 합의 크기는 똑같이 $\frac{\sqrt{369}}{25}$입니다. 회전은 방향을 견주어야 드러납니다.
:::

## 확인 질문

:::check[$\mathbf{v}_2 = -\mathbf{v}_1$이면 토머스 회전은 무엇인가?]
두 속도가 일차종속이므로 (3)에 의해 항등행렬입니다. 이때 $L_{u_1}L_{u_2} = I_{n+1}$입니다.
:::

:::check[$\gamma_1 = \frac{5}{4}$, $\gamma_2 = \frac{5}{3}$이고 두 속도가 수직이면 $\cos\omega$는 얼마인가?]
$\gamma = \frac{25}{12}$이고 $1 - \cos\omega = \frac{1}{4} \cdot \frac{2}{3} \cdot \frac{12}{37} = \frac{2}{37}$이므로 $\cos\omega = \frac{35}{37}$입니다.
:::
