---
title: 전자기장의 불변량과 표준꼴
title_en: Invariants and Normal Forms of the Electromagnetic Field
aliases: [전자기장의 불변량, 널 장, 전자기장의 표준꼴, field invariants, null field, normal form of the electromagnetic field]
kind: theorem
field: relativity
msc: ["78A25", "83A05"]
level: undergrad
proof: full
summary: 전기장과 자기장의 길이의 제곱의 차와 두 장의 내적은 제한 로런츠 변환으로 바뀌지 않는다. 장이 0 이 아니면 이 두 수만으로 로런츠 변환으로 옮길 수 있는 장이 모두 정해진다. 두 수가 모두 0 인 경우를 빼면 어떤 관찰자에게는 두 장이 한 직선 위에 놓인다.
requires: [standard-inner-product, minkowski-form, electromagnetic-field, lorentz-group, pullback-of-an-alternating-form, lorentz-boost, inertial-observer, orthochronous-lorentz-group, hermitian-matrices-and-minkowski-space, sl2c-to-lorentz-group, conjugate-transpose, special-linear-group, lorentz-invariance-of-maxwell-equations, transformation-of-electric-and-magnetic-fields, trace, trace-over-a-field, maxwell-equations, cross-product, nth-roots-of-complex-numbers, eigenvalue-over-a-field, determinant-over-a-field, sl2c-onto-the-lorentz-group, boost-rotation-decomposition]
sources:
  - ref: jacobson-aristotelian-electrodynamics
    loc: "II절, 식 (2)–(3), p.1; 식 (4)–(5)와 각주 1, p.2"
    checked: original
    note: "출처의 (2)와 (3)이 이 항목의 (3)의 두 표준꼴이다. 좌표축을 고르는 방법은 다르다. p.2 에서 출처는 로런츠 변환으로 옮겨지는 장을 같게 본 집합을 두 불변량으로 나타내는데, 이 항목의 (4)와 같은 내용이다. 각주 1 은 대각합이 0 인 2×2 행렬에 로런츠 군이 켤레로 작용한다는 것을 적는다. 그 행렬은 E + iB 로 만들고 이 항목은 E − iB 로 만든다. 이 항목의 증명은 이 켤레 작용을 4단원의 사상 Φ 로 풀어 쓴 것이다. 예시 '자기장을 없애는 관찰자'는 p.1 에서 두 장이 직교하면 한쪽이 사라지는 기준틀이 있다고 하는 부분과, 반례 '널 장을 나란하게 만드는 관찰자는 없다'는 널 장이 모든 기준틀에서 직교하고 크기가 같다는 부분과 같은 대상이다."
  - ref: zakamska-special-relativity
    loc: "9.3절, Problem 9.3과 식 (9.31), p.96"
    checked: original
    note: "출처는 첫째 축 방향의 부스트에서 두 장의 내적이 바뀌지 않는 것을 성분으로 계산한다. 이 항목의 (1)은 행렬의 대각합으로 모든 로런츠 변환을 함께 다룬다. '한 관찰자가 재는 두 장이 직교하면 다른 관찰자에게도 직교하는가?'는 출처의 물음과 같은 발상이다."
  - ref: physlib-relativity
    loc: "Physlib/Electromagnetism/Kinematics/Boosts.lean:229"
    checked: original
    note: "첫째 축 방향의 부스트에서 수직인 성분마다 전기장의 제곱과 자기장의 제곱의 차가 보존된다는 보조정리이다. 이 항목의 (1)의 첫째 식을 한 성분씩 본 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
공간의 차원은 $3$이다. $E, B \in \mathbb{R}^3$이고
$$
\varphi = {\operatorname{wk}_E} \wedge dt + {\operatorname{fl}_B}
$$
이라 하자. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이다. $\varphi$는 [[minkowski-form|민코프스키 공간]] $\mathbb{R}^{1+3}$의 $2$-교대형식이고, 전자기장의 한 점에서의 값은 모두 이런 꼴이다. 행렬 $\widehat{\varphi}$와 $\omega = dt \wedge dx_1 \wedge dx_2 \wedge dx_3$은 [[electromagnetic-field|전자기장]]의 것이다. $\Lambda \in \operatorname{O}(1, 3)$([[lorentz-group|로런츠 군]])에 의한 [[pullback-of-an-alternating-form|당김]] $\Lambda^*\varphi$의 전기장과 자기장을 $E'$, $B'$으로 쓴다. 곧
$$
\Lambda^*\varphi = {\operatorname{wk}_{E'}} \wedge dt + {\operatorname{fl}_{B'}}
$$
이다. $\Lambda$가 [[lorentz-boost|부스트]] $L_u$이면 $E'$, $B'$을 [[inertial-observer|관찰자]] $u$가 **재는** 전기장과 자기장이라 한다. $\operatorname{SO}^{+}(1, 3)$은 [[orthochronous-lorentz-group|제한 로런츠 군]], $H(x)$와 $S(a)$는 [[hermitian-matrices-and-minkowski-space|에르미트 행렬로 쓴 민코프스키 공간]], $\Phi$는 [[sl2c-to-lorentz-group|SL(2, ℂ)에서 로런츠 군으로]]의 것이다.

**널 장.** $\varphi \ne 0$이고 $\lVert E \rVert = \lVert B \rVert$, $\langle E, B \rangle = 0$일 때 $\varphi$를 **널**(null)이라 한다. 전자기장의 한 점에서의 값이 널이면 그 점에서 널이라고 한다.

**복소 행렬.**
$$
X_\varphi = \tfrac{1}{2}\bigl(S(E) - i\,S(B)\bigr)
$$
로 둔다. $2 \times 2$ 복소 행렬이다. $X^*$은 [[conjugate-transpose|켤레전치]], $SL_2(\mathbb{C})$는 [[special-linear-group|특수선형군]]의 것이다.

다음이 성립한다.

1. (불변량)
   $$
   \begin{aligned}
   \operatorname{tr}(\widehat{\varphi}\,\widehat{\varphi}) &= 2\bigl(\lVert E \rVert^2 - \lVert B \rVert^2\bigr), \\
   \varphi \wedge \varphi &= -2\langle E, B \rangle\,\omega
   \end{aligned}
   $$
   이다. $\Lambda \in \operatorname{O}(1, 3)$이면
   $$
   \begin{aligned}
   \lVert E' \rVert^2 - \lVert B' \rVert^2 &= \lVert E \rVert^2 - \lVert B \rVert^2, \\
   \langle E', B' \rangle &= (\det \Lambda)\langle E, B \rangle
   \end{aligned}
   $$
   이다.
2. (복소 행렬로 쓰기) 모든 $x \in \mathbb{R}^{1+3}$에서
   $$
   H(\widehat{\varphi}x) = X_\varphi H(x) + H(x)X_\varphi^*
   $$
   이고
   $$
   \begin{aligned}
   X_\varphi^2 = \tfrac{1}{4}\bigl(&\lVert E \rVert^2 - \lVert B \rVert^2 \\
   &- 2i\langle E, B \rangle\bigr)I_2
   \end{aligned}
   $$
   이다. 대각합이 $0$인 $2 \times 2$ 복소 행렬은 모두 꼭 하나의 $\varphi$에 대하여 $X_\varphi$이다. $N \in SL_2(\mathbb{C})$이고 $\Lambda = \Phi(N)$이면
   $$
   X_{\Lambda^*\varphi} = N^{-1}X_\varphi N
   $$
   이다.
3. (**표준꼴**) $\varphi \ne 0$이라 하자. $\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3$은 $\mathbb{R}^3$의 표준기저이다.
   - (i) $\varphi$가 널이 아니면 $\Lambda \in \operatorname{SO}^{+}(1, 3)$과 실수 $s$, $r$이 있어 $E' = s\,\mathbf{e}_1$, $B' = r\,\mathbf{e}_1$이다. 이때
     $$
     \begin{aligned}
     s^2 - r^2 &= \lVert E \rVert^2 - \lVert B \rVert^2, \\
     sr &= \langle E, B \rangle
     \end{aligned}
     $$
     이고, 이 두 식을 만족하는 실수의 짝은 $(s, r)$와 $(-s, -r)$뿐이다.
   - (ii) $\varphi$가 널이면 $\Lambda \in \operatorname{SO}^{+}(1, 3)$이 있어 $E' = \mathbf{e}_3$, $B' = -\mathbf{e}_2$이다.
4. (옮길 수 있는 장) $\psi$도 $0$이 아닌 $2$-교대형식이고 전기장이 $E_\psi$, 자기장이 $B_\psi$라 하자. $\psi = \Lambda^*\varphi$인 $\Lambda \in \operatorname{SO}^{+}(1, 3)$이 있는 것은 정확히
   $$
   \begin{aligned}
   &\lVert E_\psi \rVert^2 - \lVert B_\psi \rVert^2 \\
   &\quad = \lVert E \rVert^2 - \lVert B \rVert^2, \\
   &\langle E_\psi, B_\psi \rangle = \langle E, B \rangle
   \end{aligned}
   $$
   일 때이다.
5. (관찰자가 재는 장) $\varphi \ne 0$이라 하자.
   - (i) $\varphi$가 널이 아닌 것은 정확히, 재는 전기장과 자기장이 일차종속인 관찰자가 있을 때이다.
   - (ii) 재는 자기장이 $0$인 관찰자가 있는 것은 정확히 $\langle E, B \rangle = 0$이고 $\lVert E \rVert > \lVert B \rVert$일 때이다. 재는 전기장이 $0$인 관찰자가 있는 것은 정확히 $\langle E, B \rangle = 0$이고 $\lVert E \rVert < \lVert B \rVert$일 때이다.
   - (iii) $\varphi$가 널이면 모든 관찰자가 재는 두 장은 서로 직교하고 길이가 같으며 $0$이 아니다. 또 모든 실수 $\varepsilon > 0$에 대하여, 재는 전기장의 길이가 $\varepsilon$인 관찰자가 있다.
6. (널 장의 행렬) $\varphi$가 널이면 $\widehat{\varphi}^2 \ne 0$이고 $\widehat{\varphi}^3 = 0$이다.
:::

:::english
The dimension of space is $3$. Let $E, B \in \mathbb{R}^3$ and
$$
\varphi = {\operatorname{wk}_E} \wedge dt + {\operatorname{fl}_B} .
$$
This is an alternating $2$-form on $\mathbb{R}^{1+3}$, and every value of an electromagnetic field at a point has this form. The matrix $\widehat{\varphi}$ and $\omega = dt \wedge dx_1 \wedge dx_2 \wedge dx_3$ are those of the electromagnetic field. For $\Lambda \in \operatorname{O}(1, 3)$, the electric and magnetic fields of the pullback $\Lambda^*\varphi$ are written $E'$ and $B'$. That is,
$$
\Lambda^*\varphi = {\operatorname{wk}_{E'}} \wedge dt + {\operatorname{fl}_{B'}} .
$$
If $\Lambda$ is the boost $L_u$, then $E'$ and $B'$ are called the electric and magnetic fields **measured** by the observer $u$. $\operatorname{SO}^{+}(1, 3)$ is the restricted Lorentz group, $H(x)$ and $S(a)$ are the Hermitian matrices describing Minkowski space, and $\Phi$ is the homomorphism from $SL_2(\mathbb{C})$ to the Lorentz group.

**Null fields.** If $\varphi \ne 0$, $\lVert E \rVert = \lVert B \rVert$ and $\langle E, B \rangle = 0$, then $\varphi$ is called **null**. An electromagnetic field is null at a point if its value there is null.

**The complex matrix.** Put
$$
X_\varphi = \tfrac{1}{2}\bigl(S(E) - i\,S(B)\bigr) .
$$
It is a $2 \times 2$ complex matrix.

The following hold.

1. (Invariants)
   $$
   \begin{aligned}
   \operatorname{tr}(\widehat{\varphi}\,\widehat{\varphi}) &= 2\bigl(\lVert E \rVert^2 - \lVert B \rVert^2\bigr), \\
   \varphi \wedge \varphi &= -2\langle E, B \rangle\,\omega .
   \end{aligned}
   $$
   If $\Lambda \in \operatorname{O}(1, 3)$, then
   $$
   \begin{aligned}
   \lVert E' \rVert^2 - \lVert B' \rVert^2 &= \lVert E \rVert^2 - \lVert B \rVert^2, \\
   \langle E', B' \rangle &= (\det \Lambda)\langle E, B \rangle .
   \end{aligned}
   $$
2. (In terms of the complex matrix) For all $x \in \mathbb{R}^{1+3}$,
   $$
   H(\widehat{\varphi}x) = X_\varphi H(x) + H(x)X_\varphi^* ,
   $$
   and
   $$
   \begin{aligned}
   X_\varphi^2 = \tfrac{1}{4}\bigl(&\lVert E \rVert^2 - \lVert B \rVert^2 \\
   &- 2i\langle E, B \rangle\bigr)I_2 .
   \end{aligned}
   $$
   Every $2 \times 2$ complex matrix of trace $0$ is $X_\varphi$ for exactly one $\varphi$. If $N \in SL_2(\mathbb{C})$ and $\Lambda = \Phi(N)$, then
   $$
   X_{\Lambda^*\varphi} = N^{-1}X_\varphi N .
   $$
3. (**Normal forms**) Let $\varphi \ne 0$, and let $\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3$ be the standard basis of $\mathbb{R}^3$.
   - (i) If $\varphi$ is not null, there are $\Lambda \in \operatorname{SO}^{+}(1, 3)$ and real numbers $s$, $r$ with $E' = s\,\mathbf{e}_1$ and $B' = r\,\mathbf{e}_1$. In this case
     $$
     \begin{aligned}
     s^2 - r^2 &= \lVert E \rVert^2 - \lVert B \rVert^2, \\
     sr &= \langle E, B \rangle ,
     \end{aligned}
     $$
     and the only pairs of real numbers satisfying these two equations are $(s, r)$ and $(-s, -r)$.
   - (ii) If $\varphi$ is null, there is $\Lambda \in \operatorname{SO}^{+}(1, 3)$ with $E' = \mathbf{e}_3$ and $B' = -\mathbf{e}_2$.
4. (Fields that can be carried to each other) Let $\psi$ also be a nonzero alternating $2$-form, with electric field $E_\psi$ and magnetic field $B_\psi$. There is $\Lambda \in \operatorname{SO}^{+}(1, 3)$ with $\psi = \Lambda^*\varphi$ if and only if
   $$
   \begin{aligned}
   &\lVert E_\psi \rVert^2 - \lVert B_\psi \rVert^2 \\
   &\quad = \lVert E \rVert^2 - \lVert B \rVert^2, \\
   &\langle E_\psi, B_\psi \rangle = \langle E, B \rangle .
   \end{aligned}
   $$
5. (Fields measured by observers) Let $\varphi \ne 0$.
   - (i) $\varphi$ is not null if and only if there is an observer whose measured electric and magnetic fields are linearly dependent.
   - (ii) There is an observer whose measured magnetic field is $0$ if and only if $\langle E, B \rangle = 0$ and $\lVert E \rVert > \lVert B \rVert$. There is an observer whose measured electric field is $0$ if and only if $\langle E, B \rangle = 0$ and $\lVert E \rVert < \lVert B \rVert$.
   - (iii) If $\varphi$ is null, the two fields measured by any observer are orthogonal, have equal length and are not $0$. Moreover, for every real $\varepsilon > 0$ there is an observer whose measured electric field has length $\varepsilon$.
6. (The matrix of a null field) If $\varphi$ is null, then $\widehat{\varphi}^2 \ne 0$ and $\widehat{\varphi}^3 = 0$.
:::

## 직관

전기장과 자기장은 재는 이에 따라 달라지지만 아무렇게나 달라지지는 않습니다. 벡터의 시간 성분과 공간 성분이 달라져도 $q$의 값이 그대로인 것처럼, 장에도 바뀌지 않는 수가 둘 있습니다. $\lVert E \rVert^2 - \lVert B \rVert^2$과 $\langle E, B \rangle$입니다. 앞의 것이 음수이면 어느 관찰자에게나 자기장이 전기장보다 깁니다. 그러니 자기장을 없애는 관찰자를 찾는 일은 처음부터 가망이 없습니다.

(4)는 이 두 수가 전부라고 말합니다. $0$이 아닌 두 장의 불변량이 같으면 한 장을 로런츠 변환으로 다른 장으로 바꿀 수 있습니다. 그래서 장을 연구할 때에는 가장 간단한 관찰자를 골라 계산하고 결과를 옮겨 오면 됩니다. 널이 아니면 두 장이 첫째 축 위에 놓이는 관찰자를 고를 수 있고, 널이면 두 장이 직교하는 모습을 벗어날 수 없습니다.

증명에서는 여섯 실수를 복소수 셋, 곧 $E - iB$의 성분으로 묶습니다. 그러면 $4 \times 4$ 행렬의 문제가 대각합이 $0$인 $2 \times 2$ 복소 행렬을 켤레로 간단히 하는 문제가 됩니다. 그런 행렬은 서로 다른 고윳값 $\mu$, $-\mu$를 가져 대각화되거나, 제곱이 $0$입니다. 두 경우가 널이 아닌 장과 널 장(또는 $0$)입니다.

## 증명

:::idea
$X_\varphi$를 $SL_2(\mathbb{C})$의 원소로 켤레하는 것이 장을 제한 로런츠 변환으로 당기는 것이다. 대각합이 $0$인 $2 \times 2$ 행렬의 간단한 꼴을 찾고 장으로 되돌린다.
:::

:::hint
$\widehat{\varphi}$는 로런츠 변환으로 당기면 $\Lambda^{-1}\widehat{\varphi}\Lambda$가 됩니다. 대각합은 켤레로 바뀌지 않습니다. 둘째 불변량은 $\star\varphi$의 행렬을 함께 쓰면 대각합이 됩니다.
:::

:::hint
$X_\varphi^2$은 $I_2$의 복소수 배입니다. 그 수가 $0$이 아니면 $X_\varphi$의 고윳값은 서로 다른 두 수입니다.
:::

:::proof
"장의 ($k$)"는 [[electromagnetic-field|전자기장은 2-형식이다]]의, "불변성의 ($k$)"는 [[lorentz-invariance-of-maxwell-equations|맥스웰 방정식의 로런츠 불변성]]의, "변환의 ($k$)"는 [[transformation-of-electric-and-magnetic-fields|전기장과 자기장의 변환]]의 번호이다. 뒤의 두 항목은 값이 늘 $\varphi$인 장과 $f(x) = \Lambda x$에 쓴다.

**(1)의 증명.** 첫째 식은 불변성의 (2)에서 $\psi = \varphi$로 둔 것이고, 둘째 식은 장의 (5)에서 두 형식을 모두 $\varphi$로 둔 것이다. 불변성의 (1)에 의해 $\widehat{\Lambda^*\varphi} = \Lambda^{-1}\widehat{\varphi}\Lambda$이고 [[trace|대각합]]은 켤레로 바뀌지 않으므로([[trace-over-a-field|체 위의 대각합]]의 (4)) 길이의 제곱의 차가 보존된다.

$\star\varphi$([[maxwell-equations|맥스웰 방정식]])의 전기장은 $-B$, 자기장은 $E$이므로 불변성의 (2)에 의해
$$
\begin{aligned}
\operatorname{tr}(\widehat{\varphi}\,\widehat{\star\varphi}) &= 2\langle E, -B \rangle - 2\langle B, E \rangle \\
&= -4\langle E, B \rangle
\end{aligned}
$$
이다. 불변성의 (3)에 의해 $\star(\Lambda^*\varphi) = (\det \Lambda)\Lambda^*(\star\varphi)$이므로 그 행렬은 $(\det \Lambda)\Lambda^{-1}\widehat{\star\varphi}\Lambda$이다. 따라서 $\Lambda^*\varphi$에 대한 같은 대각합은 $\varphi$에 대한 것의 $\det \Lambda$배이다.

**(2)의 증명.** $S(a)$는 에르미트 행렬이므로 $X_\varphi^* = \frac{1}{2}(S(E) + iS(B))$이고 $X_\varphi + X_\varphi^* = S(E)$이다. $H(x) = x_0I_2 + S(\mathbf{x})$이므로
$$
\begin{aligned}
&X_\varphi H(x) + H(x)X_\varphi^* \\
&\ = x_0S(E) \\
&\quad + \tfrac{1}{2}\bigl(S(E)S(\mathbf{x}) + S(\mathbf{x})S(E)\bigr) \\
&\quad - \tfrac{i}{2}\bigl(S(B)S(\mathbf{x}) - S(\mathbf{x})S(B)\bigr)
\end{aligned}
$$
이다. 에르미트 행렬로 쓴 민코프스키 공간의 (3)에 의해 둘째 줄의 합은 $\langle E, \mathbf{x} \rangle I_2$이고, $S(B)S(\mathbf{x}) - S(\mathbf{x})S(B) = -2i\,S(B \times \mathbf{x})$이므로 셋째 줄은 $-S(B \times \mathbf{x}) = S(\mathbf{x} \times B)$이다([[cross-product|외적]]의 (1)). 합은
$$
H\bigl(\langle E, \mathbf{x} \rangle,\ x_0E + \mathbf{x} \times B\bigr)
$$
이고 장의 (2)에 의해 $H(\widehat{\varphi}x)$이다.

같은 (3)에 의해 $S(E)^2 = \lVert E \rVert^2I_2$, $S(B)^2 = \lVert B \rVert^2I_2$이고 $S(E)S(B) + S(B)S(E) = 2\langle E, B \rangle I_2$이므로 $X_\varphi^2$의 식이 나온다.

대각합이 $0$인 복소 행렬은 $\begin{pmatrix} z_1 & z_2 \\ z_3 & -z_1 \end{pmatrix}$이다. $w = E - iB \in \mathbb{C}^3$으로 쓰면
$$
X_\varphi = \frac{1}{2}\begin{pmatrix} w_1 & w_3 - iw_2 \\ w_3 + iw_2 & -w_1 \end{pmatrix}
$$
이므로, 이것이 주어진 행렬과 같은 것은 정확히 $w_1 = 2z_1$, $w_3 = z_2 + z_3$, $w_2 = i(z_2 - z_3)$일 때이다. $w$는 실수부가 $E$이고 허수부가 $-B$이므로 $\varphi$는 꼭 하나이다.

$\Lambda = \Phi(N)$이라 하자. $H(\Lambda x) = NH(x)N^*$이고 $\Phi$는 준동형이므로 $H(\Lambda^{-1}x) = N^{-1}H(x)(N^{-1})^*$이다. $Y = N^{-1}X_\varphi N$으로 두면 $Y^* = N^*X_\varphi^*(N^{-1})^*$이고
$$
\begin{aligned}
&H(\Lambda^{-1}\widehat{\varphi}\Lambda x) \\
&\ = N^{-1}\bigl(X_\varphi NH(x)N^* \\
&\qquad\quad + NH(x)N^*X_\varphi^*\bigr)(N^{-1})^* \\
&\ = YH(x) + H(x)Y^*
\end{aligned}
$$
이다. $\operatorname{tr} Y = 0$이므로 $Y = X_\psi$인 $\psi$가 있고, 첫째 식에 의해 오른쪽은 $H(\widehat{\psi}x)$이다. $H$는 단사이므로 $\widehat{\psi} = \Lambda^{-1}\widehat{\varphi}\Lambda = \widehat{\Lambda^*\varphi}$이고, 장의 (3)에 의해 $\psi = \Lambda^*\varphi$이다.

**(3)의 증명.** $X = X_\varphi$라 하자. $\varphi \ne 0$이므로 $X \ne O$이다. [[nth-roots-of-complex-numbers|복소수의 n제곱근]]의 (3)에 의해
$$
\mu^2 = \tfrac{1}{4}\bigl(\lVert E \rVert^2 - \lVert B \rVert^2 - 2i\langle E, B \rangle\bigr)
$$
인 복소수 $\mu$가 있고 $X^2 = \mu^2I_2$이다. $\varphi$가 널인 것은 정확히 $\mu = 0$일 때이다.

(i) $\mu \ne 0$이다. $(X - \mu I_2)(X + \mu I_2) = O$이다. $X - \mu I_2$가 가역이면 $X = -\mu I_2$이고 대각합이 $-2\mu \ne 0$이 되어 어긋난다. 그러므로 $\mu$는 고윳값이고, 같은 까닭으로 $-\mu$도 고윳값이다([[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (2)). $v$와 $w$를 차례로 $\mu$와 $-\mu$에 속하는 고유벡터라 하자. 둘은 일차독립이므로(같은 항목의 (3)) $v$, $w$를 열로 하는 행렬의 행렬식은 $0$이 아니다([[determinant-over-a-field|체 위의 행렬식]]의 (4)). $v$를 그 역수배로 바꾸면 행렬식이 $1$이다. 이 행렬을 $N$이라 하면 같은 항목의 (5)에 의해
$$
N^{-1}XN = \begin{pmatrix} \mu & 0 \\ 0 & -\mu \end{pmatrix} = \mu S(\mathbf{e}_1)
$$
이다. $\Lambda = \Phi(N)$은 $\operatorname{SO}^{+}(1, 3)$의 원소이고([[sl2c-onto-the-lorentz-group|SL(2, ℂ)의 상과 부스트의 들어올림]]의 (4)), 실수 $s$, $r$을 $2\mu = s - ir$로 정하면 (2)에 의해
$$
X_{\Lambda^*\varphi} = \tfrac{1}{2}\bigl(S(s\mathbf{e}_1) - iS(r\mathbf{e}_1)\bigr)
$$
이다. (2)의 하나뿐이라는 것에 의해 $E' = s\mathbf{e}_1$, $B' = r\mathbf{e}_1$이다. 두 식은 (1)이다. 실수 $s_1$, $r_1$도 두 식을 만족하면 $(s_1 - ir_1)^2 = (s - ir)^2$이므로 $s_1 - ir_1$은 $s - ir$이거나 $-(s - ir)$이다.

(ii) $\mu = 0$이므로 $X^2 = O$이다. $X \ne O$이므로 $Xv \ne 0$인 $v \in \mathbb{C}^2$이 있다. $aXv + bv = 0$이면 $X$를 곱해 $bXv = 0$이고, $b = 0$, 이어서 $a = 0$이다. 곧 $Xv$, $v$는 일차독립이다. $Xv$, $v$를 열로 하는 행렬의 행렬식을 $\delta$라 하면 $\delta \ne 0$이다. $c^2 = \delta^{-1}$인 복소수 $c$를 잡아 $cXv$, $cv$를 열로 하는 행렬을 $N$이라 하자. $\det N = 1$이고, $XN$의 열은 $0$과 $cXv$이므로
$$
N^{-1}XN = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}
$$
이다. (2)의 증명의 식에 $z_1 = z_3 = 0$, $z_2 = 1$을 넣으면 $w = (0, i, 1)$이므로 이것은 $E' = \mathbf{e}_3$, $B' = -\mathbf{e}_2$인 형식의 행렬이다. $\Lambda = \Phi(N)$이다.

**(4)의 증명.** $\det \Lambda = 1$이므로 "있으면 같다"는 (1)이다. 거꾸로 두 불변량이 같다고 하자. 널인지 아닌지는 불변량으로 정해지므로 둘 다 널이거나 둘 다 널이 아니다. 둘 다 널이면 (3)의 (ii)에 의해 $\Lambda_1^*\varphi = \Lambda_2^*\psi$인 $\Lambda_1, \Lambda_2 \in \operatorname{SO}^{+}(1, 3)$이 있고, 당김의 합성의 규칙에 의해 $\psi = (\Lambda_1\Lambda_2^{-1})^*\varphi$이다.

둘 다 널이 아니면 (3)의 (i)에 의해 $\Lambda_1^*\varphi$와 $\Lambda_2^*\psi$의 짝 $(s, r)$는 같거나 부호가 둘 다 반대이다. 반대이면 $\Lambda_2$ 대신 $\Lambda_2\operatorname{diag}(1, R)$을 쓴다. 여기서 $R = \operatorname{diag}(-1, -1, 1)$은 행렬식이 $1$인 직교행렬이므로 $\operatorname{diag}(1, R) \in \operatorname{SO}^{+}(1, 3)$이고, 변환의 (5)에 의해 전기장과 자기장이 모두 $R^{-1}$배가 되어 $\mathbf{e}_1$ 방향의 부호가 바뀐다. 이제 널인 경우와 같다.

**(5)의 증명.** $\Lambda \in \operatorname{SO}^{+}(1, 3)$이면 $\Lambda = L_u\operatorname{diag}(1, R)$이고 $R$은 회전이다([[boost-rotation-decomposition|부스트와 회전으로 분해하기]]의 (1)). $\Lambda^*\varphi = \operatorname{diag}(1, R)^*(L_u^*\varphi)$이므로 변환의 (5)에 의해 $\Lambda^*\varphi$의 두 장은 관찰자 $u$가 재는 두 장에 $R^{-1}$을 곱한 것이다. $R^{-1}$은 길이와 내적, 일차종속인지를 바꾸지 않는다.

(i) 널이 아니면 (3)의 (i)의 $\Lambda$에서 얻은 $u$가 그런 관찰자이다. 널이면 (1)에 의해 어느 관찰자가 재는 두 장도 길이가 같고 직교한다. 길이가 $0$이면 당긴 형식이 $0$이고 $\varphi = 0$이 되어 어긋난다. 그러므로 두 장은 일차독립이다. 이것으로 (iii)의 앞부분도 보였다.

(ii) 재는 자기장이 $0$이면 재는 전기장은 $0$이 아니고, (1)에 의해 두 조건이 성립한다. 거꾸로 두 조건이 성립하면 (3)의 (i)에서 $sr = 0$이고 $s^2 > r^2$이므로 $r = 0$이다. 전기장이 $0$인 경우는 $s$와 $r$의 구실을 바꾼 것이다.

(iii)의 뒷부분. (3)의 (ii)의 $\Lambda$를 잡고 $|\beta| < 1$, $\mathbf{v} = (\beta, 0, 0)$, $u_\beta = \gamma(1, \mathbf{v})$라 하자. 변환의 (2)에 의해 $L_{u_\beta}^*(\Lambda^*\varphi)$의 전기장은
$$
\gamma(1 - \beta)\,\mathbf{e}_3 = \sqrt{\frac{1 - \beta}{1 + \beta}}\;\mathbf{e}_3
$$
이다. $\beta = (1 - \varepsilon^2)/(1 + \varepsilon^2)$이면 길이가 $\varepsilon$이다. $\Lambda L_{u_\beta} \in \operatorname{SO}^{+}(1, 3)$을 다시 부스트와 회전의 곱으로 쓰면 첫 문단에 의해 그 부스트의 관찰자가 재는 전기장의 길이가 $\varepsilon$이다.

**(6)의 증명.** (3)의 (ii)에 의해 $\widehat{\varphi}$는 $E = \mathbf{e}_3$, $B = -\mathbf{e}_2$인 형식의 행렬 $A$와 켤레이다. 장의 (2)에 의해
$$
\begin{aligned}
Ax &= (x_3,\ x_3,\ 0,\ x_0 - x_1), \\
A^2x &= (x_0 - x_1)(1, 1, 0, 0), \\
A^3x &= 0
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[자기장을 없애는 관찰자]
$E = (0, 5, 0)$, $B = (0, 0, 3)$이면 $\langle E, B \rangle = 0$이고 $\lVert E \rVert^2 - \lVert B \rVert^2 = 16$입니다. (5)에 의해 전기장만 재는 관찰자가 있고, (1)에 의해 그가 재는 전기장의 길이는 $4$입니다. $\mathbf{v} = (\frac{3}{5}, 0, 0)$, $\gamma = \frac{5}{4}$로 확인하면 $E'_2 = \frac{5}{4}(5 - \frac{3}{5} \cdot 3) = 4$이고 $B'_3 = \frac{5}{4}(3 - \frac{3}{5} \cdot 5) = 0$입니다.
:::

:::example[어느 쪽도 없앨 수 없는 장]
$E = (1, 0, 0)$, $B = (1, 1, 0)$이면 $\langle E, B \rangle = 1$이므로 어느 관찰자도 두 장 가운데 하나를 $0$으로 재지 않습니다. 그래도 두 장이 일차종속인 관찰자는 있습니다. 그가 재는 두 장은 길이가 $|s|$, $|r|$이고 $s^2 - r^2 = -1$, $sr = 1$을 만족합니다. 풀면 $s^2 = \frac{\sqrt{5} - 1}{2}$, $r^2 = \frac{\sqrt{5} + 1}{2}$입니다.
:::

:::counterexample[널 장을 나란하게 만드는 관찰자는 없다]
$E = (0, 0, 1)$, $B = (0, -1, 0)$은 널입니다. 첫째 축 방향으로 $\frac{3}{5}$의 빠르기로 움직이는 이는 $E' = (0, 0, \frac{1}{2})$, $B' = (0, -\frac{1}{2}, 0)$을 잽니다. 두 장이 똑같이 반으로 줄었을 뿐 여전히 직교합니다. 같은 방향으로 빛의 빠르기에 가까이 갈수록 얼마든지 약해지지만, (5)의 (iii)에 의해 사라지지는 않습니다.
:::

:::counterexample[0 이 아니라는 가정을 빼면 (4)가 거짓이다]
$\varphi = 0$도 두 불변량이 모두 $0$입니다. 그러나 $0$을 당기면 $0$이므로 널 장으로 옮길 수 없습니다. 민코프스키 공간에서 영벡터와 빛꼴 벡터는 $q$의 값이 같지만 로런츠 변환으로 서로 옮겨지지 않는 것과 같습니다.
:::

:::counterexample[거울은 둘째 불변량의 부호를 바꾼다]
$E = B = (1, 0, 0)$이면 $\langle E, B \rangle = 1$입니다. 공간을 뒤집는 $\Lambda = \operatorname{diag}(1, -1, -1, -1)$로 당기면 $E' = (-1, 0, 0)$, $B' = (1, 0, 0)$이 되어 $\langle E', B' \rangle = -1$입니다. (1)의 $\det \Lambda$가 이것을 맡습니다. 그래서 (4)에서는 행렬식이 $1$인 변환만 씁니다.
:::

## 확인 질문

:::check[한 관찰자가 재는 두 장이 직교하면 다른 관찰자에게도 직교하는가?]
그렇습니다. 두 관찰자가 재는 장은 제한 로런츠 변환 하나로 이어지고 (1)에 의해 내적은 그대로 $0$입니다. 다만 한쪽 장이 $0$이 될 수 있는데, 그때도 내적은 $0$입니다. 직각이 아닌 각은 관찰자에 따라 달라질 수 있습니다.
:::

:::check[어떤 관찰자에게 전기장의 길이가 3, 자기장의 길이가 1 이고 둘이 직교한다. 전기장의 길이를 2 로 재는 관찰자가 있는가?]
없습니다. 그런 관찰자가 재는 자기장을 $B'$이라 하면 $4 - \lVert B' \rVert^2 = 9 - 1 = 8$이어야 하므로 $\lVert B' \rVert^2 = -4$가 되어 어긋납니다. 재는 전기장의 길이는 언제나 $\sqrt{8}$ 이상입니다.
:::
