---
title: 단위 사원수의 켤레 작용
title_en: Conjugation by Unit Quaternions
aliases: [사원수에 의한 회전, 사원수의 회전 행렬, 오일러–로드리게스 공식, conjugation by quaternions, quaternion rotation matrix, Euler–Rodrigues formula]
kind: proposition
field: lie-groups
msc: ["22E15", "15B10"]
level: undergrad
summary: 단위 사원수 q 를 왼쪽에, 그 역원을 오른쪽에 곱하면 순허수 사원수는 순허수 사원수로 간다. 이 일을 ℝ³ 의 벡터로 옮겨 적은 3 × 3 행렬은 행렬식이 1 인 직교행렬이고, q 에 연속으로 의존하며, 사원수의 곱을 행렬의 곱으로 보낸다.
requires: [quaternion, unit-quaternions, special-unitary-group, rotation-group, rotation-about-an-axis, matrix-space-metric, matrix, matrix-vector-product, matrix-product, matrix-product-properties, transpose, trace, orthogonal-matrix, orthonormal-list, real-function-space, standard-basis, standard-inner-product, norm-in-inner-product-space, cross-product, continuity-of-maps-into-rn, group-homomorphism]
proof: full
sources:
  - ref: krishnaswami-sachdev-quaternions
    loc: "3절 Quaternions and rotations, 식 (13)과 그 앞뒤 문단, p.6"
    checked: original
    note: "출처는 순허수 사원수 v 를 q v q⁻¹ 로 보내는 작용을 두고, 식 (13)에서 (2)의 첫 식과 행렬 R 을 얻는다. 출처의 행렬 ũ 는 이 사이트의 K_u 의 −1 배이므로 식의 부호가 다르게 보인다. 출처는 이 작용이 곱하기가 아니라 켤레라고 적는다. 반례 '한쪽에만 곱하는 사상' 이 그 차이를 보인다. 길이를 지킨다는 것은 절댓값의 곱셈 법칙으로 보이고, 행렬식이 1 이라는 것은 단위 사원수의 공간이 경로연결이라는 것과 행렬식의 연속으로 얻는다. 이 항목은 경로연결을 쓰지 않고 외적이 지켜진다는 것으로 얻는다."
  - ref: hall-groups-and-representations
    loc: "2장 6.1절 Example: SU(2) and SO(3), p.20"
    checked: original
    note: "출처는 대각합이 0 인 2 × 2 자기수반 복소 행렬의 3차원 실벡터공간 V 에서 A 를 UAU⁻¹ 로 보내는 사상을 다룬다. 이 공간의 원소에 허수단위를 곱하면 순허수 사원수가 되므로 같은 작용이다. 출처가 고른 기저 A₁, A₂, A₃ 은 순서대로 −i𝐤, −i𝐣 의 −1 배, −i𝐢 이고, 이 사이트의 𝐢, 𝐣, 𝐤 와 순서와 부호가 다르다. 내적을 지킨다는 것은 대각합으로, 행렬식이 1 이라는 것은 SU(2) 의 연결로 얻는다."
  - ref: etingof-lie-groups
    loc: "3.2절 Coverings of Lie groups, Exercise 3.9 (i), p.24"
    checked: original
    note: "출처는 대각합이 0 인 2 × 2 에르미트 행렬의 공간에 대한 SU(2) 의 켤레 작용이 내적을 지키고 행렬식이 1 임을 보여 SO(3) 로 가는 준동형을 얻으라고 한다. (3), (4)에 있는 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
사원수 $\mathbf{H}$, 순허수 사원수 $\mathbf{H}_0$, $\widehat{v}$, 스칼라부와 벡터부, 단위 $\mathbf{1}$은 [[quaternion|사원수]]의 것이고, 단위 사원수 전체의 집합은 [[unit-quaternions|단위 사원수와 SU(2)]]의 (1)에 의해 [[special-unitary-group|특수 유니터리 군]] $\operatorname{SU}(2)$이다. $\operatorname{SO}(3)$은 [[rotation-group|직교군과 회전군]]의 것이고, $w \in \mathbb{R}^3$에 대한 행렬 $K_w$는 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 외적의 행렬이다. $\mathbb{R}^3$에는 [[standard-inner-product|표준내적]]과 그 노름을 주고 $\times$는 [[cross-product|외적]]이다. $w \in \mathbb{R}^3$을 $3 \times 1$ 행렬로 본 것과 그 전치의 곱을 $ww^T$로 쓴다. 곧 $ww^T$는 $(j, k)$ 성분이 $w_j w_k$인 $3 \times 3$ 행렬이다. 두 군에는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 거리를 준다.

아래에서 $q = t\mathbf{1} + \widehat{w} \in \operatorname{SU}(2)$이고 $v, v' \in \mathbb{R}^3$이다. 따라서 $t^2 + \lVert w \rVert^2 = 1$이다.

1. (정의) $q\,\widehat{v}\,q^{-1} \in \mathbf{H}_0$이다. 모든 $v \in \mathbb{R}^3$에서
   $$
   \bigl(\Phi_{\mathrm{rot}}(q)v\bigr)^{\wedge} = q\,\widehat{v}\,q^{-1}
   $$
   인 $3 \times 3$ 실행렬 $\Phi_{\mathrm{rot}}(q)$가 정확히 하나 있다. 이로써 $\operatorname{SU}(2)$ 위의 함수 $\Phi_{\mathrm{rot}}$를 정한다.
2. (식)
   - (i) 모든 $v$에서
     $$
     \begin{aligned}
     \Phi_{\mathrm{rot}}(q)v &= \bigl(t^2 - \lVert w \rVert^2\bigr)v \\
     &\quad + 2t(w \times v) \\
     &\quad + 2\langle w, v \rangle w
     \end{aligned}
     $$
     이다. 곧 $\Phi_{\mathrm{rot}}(q) = (t^2 - \lVert w \rVert^2)I_3 + 2tK_w + 2ww^T$이다.
   - (ii) (성분) $\Phi_{\mathrm{rot}}(q)$의 대각성분은 차례로
     $$
     \begin{aligned}
     &t^2 + w_1^2 - w_2^2 - w_3^2, \\
     &t^2 - w_1^2 + w_2^2 - w_3^2, \\
     &t^2 - w_1^2 - w_2^2 + w_3^2
     \end{aligned}
     $$
     이고, 대각선 밖의 성분은 $(1, 2)$, $(2, 3)$, $(3, 1)$에서 차례로 $2w_1w_2 - 2tw_3$, $2w_2w_3 - 2tw_1$, $2w_3w_1 - 2tw_2$이며, $(2, 1)$, $(3, 2)$, $(1, 3)$에서 차례로 $2w_1w_2 + 2tw_3$, $2w_2w_3 + 2tw_1$, $2w_3w_1 + 2tw_2$이다.
   - (iii) (대각합과 반대칭 부분)
     $$
     \begin{aligned}
     &\operatorname{tr} \Phi_{\mathrm{rot}}(q) = 4t^2 - 1, \\
     &\Phi_{\mathrm{rot}}(q) - \Phi_{\mathrm{rot}}(q)^T = 4tK_w
     \end{aligned}
     $$
     이다.
3. (준동형) $p, q \in \operatorname{SU}(2)$이면 $\Phi_{\mathrm{rot}}(pq) = \Phi_{\mathrm{rot}}(p)\Phi_{\mathrm{rot}}(q)$이다. 또 $\Phi_{\mathrm{rot}}(\mathbf{1}) = I_3$, $\Phi_{\mathrm{rot}}(q^{-1}) = \Phi_{\mathrm{rot}}(q)^T$이고 $\Phi_{\mathrm{rot}}(-q) = \Phi_{\mathrm{rot}}(q)$이다.
4. (회전행렬) $R = \Phi_{\mathrm{rot}}(q)$이면 $\langle Rv, Rv' \rangle = \langle v, v' \rangle$이고 $R(v \times v') = Rv \times Rv'$이다. $R \in \operatorname{SO}(3)$이다.
5. (연속) $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$은 연속인 [[group-homomorphism|군 준동형]]이다.
:::

:::english
Quaternions $\mathbf{H}$, pure quaternions $\mathbf{H}_0$, $\widehat{v}$, scalar and vector parts and the unit $\mathbf{1}$ are those of the entry on quaternions, and by (1) of unit quaternions the set of all unit quaternions is the special unitary group $\operatorname{SU}(2)$. $\operatorname{SO}(3)$ is the rotation group, and for $w \in \mathbb{R}^3$ the matrix $K_w$ is the matrix of the cross product from the entry on rotations about an axis. $\mathbb{R}^3$ has the standard inner product and its norm, and $\times$ is the cross product. The product of $w \in \mathbb{R}^3$, regarded as a $3 \times 1$ matrix, and its transpose is written $ww^T$; that is, $ww^T$ is the $3 \times 3$ matrix with $(j, k)$ entry $w_j w_k$. Both groups have the metric of the matrix space.

Below $q = t\mathbf{1} + \widehat{w} \in \operatorname{SU}(2)$ and $v, v' \in \mathbb{R}^3$. Thus $t^2 + \lVert w \rVert^2 = 1$.

1. (Definition) $q\,\widehat{v}\,q^{-1} \in \mathbf{H}_0$. There is exactly one real $3 \times 3$ matrix $\Phi_{\mathrm{rot}}(q)$ such that $\bigl(\Phi_{\mathrm{rot}}(q)v\bigr)^{\wedge} = q\,\widehat{v}\,q^{-1}$ for all $v \in \mathbb{R}^3$. This defines a function $\Phi_{\mathrm{rot}}$ on $\operatorname{SU}(2)$.
2. (Formula)
   - (i) For all $v$, $\Phi_{\mathrm{rot}}(q)v = (t^2 - \lVert w \rVert^2)v + 2t(w \times v) + 2\langle w, v \rangle w$; that is, $\Phi_{\mathrm{rot}}(q) = (t^2 - \lVert w \rVert^2)I_3 + 2tK_w + 2ww^T$.
   - (ii) (Entries) The diagonal entries of $\Phi_{\mathrm{rot}}(q)$ are, in order, $t^2 + w_1^2 - w_2^2 - w_3^2$, $t^2 - w_1^2 + w_2^2 - w_3^2$ and $t^2 - w_1^2 - w_2^2 + w_3^2$; the entries at $(1, 2)$, $(2, 3)$, $(3, 1)$ are $2w_1w_2 - 2tw_3$, $2w_2w_3 - 2tw_1$, $2w_3w_1 - 2tw_2$, and those at $(2, 1)$, $(3, 2)$, $(1, 3)$ are $2w_1w_2 + 2tw_3$, $2w_2w_3 + 2tw_1$, $2w_3w_1 + 2tw_2$.
   - (iii) (Trace and skew part) $\operatorname{tr} \Phi_{\mathrm{rot}}(q) = 4t^2 - 1$ and $\Phi_{\mathrm{rot}}(q) - \Phi_{\mathrm{rot}}(q)^T = 4tK_w$.
3. (Homomorphism) If $p, q \in \operatorname{SU}(2)$, then $\Phi_{\mathrm{rot}}(pq) = \Phi_{\mathrm{rot}}(p)\Phi_{\mathrm{rot}}(q)$. Also $\Phi_{\mathrm{rot}}(\mathbf{1}) = I_3$, $\Phi_{\mathrm{rot}}(q^{-1}) = \Phi_{\mathrm{rot}}(q)^T$ and $\Phi_{\mathrm{rot}}(-q) = \Phi_{\mathrm{rot}}(q)$.
4. (Rotation matrix) If $R = \Phi_{\mathrm{rot}}(q)$, then $\langle Rv, Rv' \rangle = \langle v, v' \rangle$ and $R(v \times v') = Rv \times Rv'$. We have $R \in \operatorname{SO}(3)$.
5. (Continuity) $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$ is a continuous group homomorphism.
:::

## 직관

평면의 회전은 절댓값이 $1$인 복소수를 한 번 곱하는 것으로 충분합니다. 공간에서는 사정이 다릅니다. 순허수 사원수 $\widehat{v}$에 $q$를 왼쪽에서 한 번 곱하면 스칼라부가 생겨 $\mathbb{R}^3$을 벗어날 수 있습니다. 오른쪽에 $q^{-1}$을 마저 곱하면 그 스칼라부가 지워지고 다시 $\mathbb{R}^3$의 벡터가 됩니다.

이 일이 왜 회전일까요? 순허수 사원수의 곱에는 내적과 외적이 함께 들어 있습니다. $q$로 앞뒤를 감싸는 일은 곱을 지키므로, 내적도 외적도 한꺼번에 지킵니다. 내적을 지키면 길이와 각이 그대로이고, 외적까지 지키면 오른손과 왼손이 뒤바뀌지 않습니다. 이 둘을 모두 지키는 선형 변환이 $\operatorname{SO}(3)$의 원소입니다.

$q$가 앞뒤에 두 번 나오므로 $q$를 $-q$로 바꾸어도 부호가 서로 지워집니다. 식 (2)도 $t$와 $w$의 이차식뿐이어서 둘의 부호를 함께 바꾸면 값이 그대로입니다.

## 증명

:::idea
사원수의 곱의 식으로 $q\,\widehat{v}\,q^{-1}$을 직접 계산하면 스칼라부가 지워지고 (2)의 식이 나온다. 나머지는 이 계산을 거의 쓰지 않는다. $q\,(\widehat{v}\,\widehat{v'})\,q^{-1}$을 두 가지로 적어 스칼라부와 벡터부를 비교하면 내적과 외적이 함께 지켜진다.
:::

:::hint
$q^{-1} = t\mathbf{1} - \widehat{w}$이다. 먼저 $\widehat{v}\,q^{-1}$을 계산하고 왼쪽에 $q$를 곱하라. $w \times (w \times v)$는 $K_wK_wv$이다.
:::

:::hint
$q\,\widehat{v}\,\widehat{v'}\,q^{-1} = (q\,\widehat{v}\,q^{-1})(q\,\widehat{v'}\,q^{-1})$이다.
:::

:::hint
$\operatorname{SO}(3)$의 원소인지는 열만 보고 판정할 수 있다. $e_1 \times e_2 = e_3$에 외적이 지켜진다는 것을 써 보라.
:::

:::proof
"사원수의 ($n$)"은 [[quaternion|사원수]], "$K$의 ($n$)"은 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 번호이다.

**(1)과 (2)의 (i)의 증명.** [[unit-quaternions|단위 사원수와 SU(2)]]의 (1)에 의해 $q^{-1} = t\mathbf{1} - \widehat{w}$이다. 사원수의 (4)에 의해
$$
\begin{aligned}
\widehat{v}\,q^{-1} &= \langle v, w \rangle \mathbf{1} \\
&\quad + (tv - v \times w)^{\wedge}
\end{aligned}
$$
이다. 여기에 왼쪽에서 $q$를 곱한 것의 스칼라부는
$$
\begin{aligned}
&t\langle v, w \rangle - \langle w, tv - v \times w \rangle \\
&\quad = \langle w, v \times w \rangle = 0
\end{aligned}
$$
이다([[cross-product|외적]]의 (3)). 따라서 $q\,\widehat{v}\,q^{-1} \in \mathbf{H}_0$이다. 벡터부는
$$
\begin{aligned}
&t(tv - v \times w) + \langle v, w \rangle w \\
&\quad + w \times (tv - v \times w) \\
&= t^2 v + 2t(w \times v) \\
&\quad + \langle v, w \rangle w + w \times (w \times v)
\end{aligned}
$$
이다. 여기서 $-(v \times w) = w \times v$를 두 번 썼다. $K$의 (1)의 (i), (iii)에 의해 $w \times (w \times v) = \langle w, v \rangle w - \lVert w \rVert^2 v$이므로 벡터부는 (2)의 (i)의 오른쪽과 같다.

$K_wv = w \times v$이고 $(ww^T)v = \langle w, v \rangle w$이므로, 행렬 $R = (t^2 - \lVert w \rVert^2)I_3 + 2tK_w + 2ww^T$는 모든 $v$에서 $(Rv)^{\wedge} = q\,\widehat{v}\,q^{-1}$이다. $\widehat{v}$가 $v$를 정하고(사원수의 (1)) 행렬은 모든 $v$에서의 값 $Rv$로 정해지므로 이런 행렬은 하나뿐이다.

**(2)의 (ii), (iii)의 증명.** (i)의 행렬을 성분으로 적으면 (ii)이다. $I_3$, $K_w$, $ww^T$의 대각합은 $3$, $0$, $\lVert w \rVert^2$이므로 대각합은 $3t^2 - \lVert w \rVert^2$이고, $\lVert w \rVert^2 = 1 - t^2$을 넣으면 $4t^2 - 1$이다. $I_3$과 $ww^T$는 대칭이고 $K_w^T = -K_w$이므로($K$의 (1)의 (ii)) 전치를 빼면 $4tK_w$가 남는다.

**(3)의 증명.** 모든 $v$에서
$$
\begin{aligned}
&(pq)\,\widehat{v}\,(pq)^{-1} = p\,(q\,\widehat{v}\,q^{-1})\,p^{-1} \\
&\quad = p\,\bigl(\Phi_{\mathrm{rot}}(q)v\bigr)^{\wedge}\,p^{-1} \\
&\quad = \bigl(\Phi_{\mathrm{rot}}(p)\Phi_{\mathrm{rot}}(q)v\bigr)^{\wedge}
\end{aligned}
$$
이므로 (1)의 유일성에 의해 첫 식이 나온다. $\mathbf{1}$에서는 $t = 1$, $w = 0$이므로 $I_3$이다. $q^{-1} = t\mathbf{1} - \widehat{w}$이고 $K_{-w} = -K_w = K_w^T$이므로 (2)의 (i)에 의해 $\Phi_{\mathrm{rot}}(q^{-1}) = \Phi_{\mathrm{rot}}(q)^T$이다. $(-q)\,\widehat{v}\,(-q)^{-1} = q\,\widehat{v}\,q^{-1}$이므로 마지막 식이 나온다.

**(4)의 증명.** 사원수의 (4)에 의해 $\widehat{v}\,\widehat{v'} = -\langle v, v' \rangle\mathbf{1} + (v \times v')^{\wedge}$이다. 왼쪽에 $q$, 오른쪽에 $q^{-1}$을 곱하면
$$
\begin{aligned}
&q\,\widehat{v}\,\widehat{v'}\,q^{-1} \\
&\quad = -\langle v, v' \rangle\mathbf{1} + \bigl(R(v \times v')\bigr)^{\wedge}
\end{aligned}
$$
이다. 한편 $q\,\widehat{v}\,\widehat{v'}\,q^{-1} = (q\,\widehat{v}\,q^{-1})(q\,\widehat{v'}\,q^{-1})$은
$$
\begin{aligned}
&(Rv)^{\wedge}(Rv')^{\wedge} \\
&\quad = -\langle Rv, Rv' \rangle\mathbf{1} + (Rv \times Rv')^{\wedge}
\end{aligned}
$$
이다. 스칼라부와 벡터부는 하나로 정해지므로 두 등식이 나온다. 따라서 $R$의 열 $Re_1$, $Re_2$, $Re_3$에 대하여 $Re_1, Re_2$는 정규직교 열이고, $e_1 \times e_2 = e_3$이므로([[cross-product|외적]]의 (8)) $Re_3 = Re_1 \times Re_2$이다. [[rotation-group|직교군과 회전군]]의 (5)에 의해 $R \in \operatorname{SO}(3)$이다.

**(5)의 증명.** (3)과 (4)에 의해 $\Phi_{\mathrm{rot}}$는 $\operatorname{SU}(2)$에서 $\operatorname{SO}(3)$로의 군 준동형이다. $q$의 스칼라부 $t$와 벡터부의 값 $w_1$, $w_2$, $w_3$은 $q$의 연속함수이다([[unit-quaternions|단위 사원수와 SU(2)]]의 (2)). (2)의 (ii)에 의해 $\Phi_{\mathrm{rot}}(q)$의 성분은 이 네 함수와 상수함수의 합과 곱이므로 연속이고([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)), [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (ii)에 의해 $\Phi_{\mathrm{rot}}$는 연속이다.
:::

## 예시와 반례

:::example[$\mathbf{k}$에 의한 켤레]
$q = \mathbf{k}$이면 $q^{-1} = -\mathbf{k}$이고, 단위의 곱을 쓰면 $\mathbf{k}\mathbf{i}(-\mathbf{k}) = -\mathbf{j}\mathbf{k} = -\mathbf{i}$, $\mathbf{k}\mathbf{j}(-\mathbf{k}) = \mathbf{i}\mathbf{k} = -\mathbf{j}$, $\mathbf{k}\mathbf{k}(-\mathbf{k}) = \mathbf{k}$입니다. 따라서
$$
\Phi_{\mathrm{rot}}(\mathbf{k}) = \begin{pmatrix} -1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$
입니다. $e_3$ 둘레로 $180°$ 도는 회전입니다. (2)의 (ii)에 $t = 0$, $w = (0, 0, 1)$을 넣어도 같은 행렬이 나옵니다.
:::

:::example[성분으로 계산한 행렬 하나]
$q = \frac{1}{3}(2\mathbf{1} + 2\mathbf{i} + \mathbf{j})$는 $\frac{4 + 4 + 1}{9} = 1$이므로 단위 사원수입니다. $t = \frac{2}{3}$, $w = \frac{1}{3}(2, 1, 0)$을 (2)의 (ii)에 넣으면
$$
\Phi_{\mathrm{rot}}(q) = \frac{1}{9}\begin{pmatrix} 7 & 4 & 4 \\ 4 & 1 & -8 \\ -4 & 8 & -1 \end{pmatrix}
$$
입니다. 대각합은 $\frac{7 + 1 - 1}{9} = \frac{7}{9}$이고, (2)의 (iii)의 $4t^2 - 1 = \frac{16}{9} - 1$과 같습니다. 벡터 $(2, 1, 0)$에 곱하면 $\frac{1}{9}(18, 9, 0) = (2, 1, 0)$으로 제자리입니다. $w$와 나란한 벡터이기 때문입니다.
:::

:::counterexample[한쪽에만 곱하는 사상]
$q = \mathbf{i}$를 왼쪽에만 곱하면 $\mathbf{i}\,\widehat{e_1} = \mathbf{i}\mathbf{i} = -\mathbf{1}$이므로 순허수 사원수가 순허수가 아닌 것으로 갑니다. (1)에서 오른쪽에 $q^{-1}$을 곱하는 것이 필요한 까닭입니다.
:::

## 확인 질문

:::check[$q$가 단위 사원수가 아니고 영행렬도 아니면 $q\,\widehat{v}\,q^{-1}$은 어떻게 되는가?]
$q = |q|\,q_0$($q_0 = |q|^{-1}q$는 단위 사원수)으로 적으면 실수 $|q|$는 모든 사원수와 순서를 바꿀 수 있으므로 $q\,\widehat{v}\,q^{-1} = q_0\,\widehat{v}\,q_0^{-1}$입니다. 그래서 여전히 순허수이고 같은 회전을 줍니다. 단위 사원수로 제한하는 것은 새 회전을 놓치지 않으면서 $q$의 실수배만큼의 군더더기를 $q$와 $-q$의 둘로 줄이는 일입니다.
:::

:::check[$\Phi_{\mathrm{rot}}(q)$가 $w$를 고정하는 것을 식 없이 보일 수 있는가?]
$q = t\mathbf{1} + \widehat{w}$와 $\widehat{w}$는 벡터부가 나란하므로 순서를 바꿀 수 있습니다([[quaternion|사원수]]의 (4)). 따라서 $q\,\widehat{w}\,q^{-1} = \widehat{w}\,q\,q^{-1} = \widehat{w}$입니다. $w \ne 0$이면 $w$의 방향이 이 회전의 축이 됩니다.
:::
