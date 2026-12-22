---
written_by: Claude
status: reviewed
added: 2026-12-22
---

:::exercise[사원수를 계수로 갖는 두 일차방정식]
$p = \mathbf{1} + \mathbf{i} + \mathbf{j}$, $q = 2\mathbf{1} - \mathbf{k}$라 하자.

1. $pq$와 $qp$를 구하고, $|pq| = |p|\,|q|$를 확인하여라.
2. $xp = q$인 사원수 $x$와 $py = q$인 사원수 $y$를 각각 구하여라. $x = y$인가?
:::

:::solution
"사원수의 ($n$)"은 [[quaternion|사원수]]의 번호이다.

**1.** $p$의 스칼라부는 $1$, 벡터부는 $v = (1, 1, 0)$이고, $q$의 스칼라부는 $2$, 벡터부는 $w = (0, 0, -1)$이다. $\langle v, w \rangle = 0$이고 $v \times w = (-1, 1, 0)$이므로 사원수의 (4)에 의해 $pq$의 스칼라부는 $2$이고 벡터부는

$$
\begin{aligned}
&1 \cdot w + 2v + v \times w \\
&\quad = (0, 0, -1) + (2, 2, 0) \\
&\qquad + (-1, 1, 0) \\
&\quad = (1, 3, -1)
\end{aligned}
$$

이다. $qp$에서는 $v \times w$의 부호만 바뀌므로 벡터부는 $(3, 1, -1)$이다. 곧

$$
\begin{aligned}
pq &= 2\mathbf{1} + \mathbf{i} + 3\mathbf{j} - \mathbf{k}, \\
qp &= 2\mathbf{1} + 3\mathbf{i} + \mathbf{j} - \mathbf{k}
\end{aligned}
$$

이다. $|p|^2 = 3$, $|q|^2 = 5$이고 $|pq|^2 = 4 + 1 + 9 + 1 = 15$이므로 $|pq| = |p|\,|q|$이다.

**2.** $p \ne 0$이므로 사원수의 (6)에 의해 $p$는 가역원이고 $p^{-1} = \tfrac{1}{3} p^* = \tfrac{1}{3}(\mathbf{1} - \mathbf{i} - \mathbf{j})$이다. $xp = q$의 오른쪽에, $py = q$의 왼쪽에 $p^{-1}$을 곱하면 $x = qp^{-1}$, $y = p^{-1}q$뿐이고, 이 둘은 실제로 식을 만족한다. $p^*$의 벡터부는 $-v$이므로 1과 같은 계산에서 $p^* q$의 스칼라부는 $2$, 벡터부는 $w - 2v - v \times w = (-1, -3, -1)$이고, $qp^*$의 벡터부는 $w - 2v + v \times w = (-3, -1, -1)$이다. 따라서

$$
\begin{aligned}
x &= \tfrac{1}{3}(2\mathbf{1} - 3\mathbf{i} - \mathbf{j} - \mathbf{k}), \\
y &= \tfrac{1}{3}(2\mathbf{1} - \mathbf{i} - 3\mathbf{j} - \mathbf{k})
\end{aligned}
$$

이고 $x \ne y$이다. 곱의 순서가 있으므로 "$q$를 $p$로 나눈 몫"은 하나로 정해지지 않는다.
:::

:::exercise[성분이 분모 9인 유리수인 회전행렬의 축과 각]
$$
Q = \frac{1}{9} \begin{pmatrix} 4 & -8 & 1 \\ 4 & 1 & -8 \\ 7 & 4 & 4 \end{pmatrix}
$$
라 하자.

1. $Q \in \operatorname{SO}(3)$임을 보여라.
2. $Q = \operatorname{Rot}(u, \theta)$이고 $0 \le \theta \le \pi$인 단위벡터 $u$와 실수 $\theta$를 구하여라.
3. $\Phi_{\mathrm{rot}}(q) = Q$인 단위 사원수 $q$를 모두 구하여라.
4. $Q^2$을 구하고, 군 $\operatorname{SO}(3)$에서 $Q$의 위수를 구하여라.
:::

:::solution
"회전의 ($n$)"은 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 번호이고, "회전축의 ($n$)"은 [[euler-rotation-theorem|오일러의 회전축 정리]]의 번호이다.

**1.** $Q$의 열을 $\mathbf{a}_1$, $\mathbf{a}_2$, $\mathbf{a}_3$이라 하자. $16 + 16 + 49 = 64 + 1 + 16 = 81$이므로 $\mathbf{a}_1$과 $\mathbf{a}_2$는 단위벡터이고, $4 \cdot (-8) + 4 \cdot 1 + 7 \cdot 4 = 0$이므로 서로 직교한다. 또

$$
\begin{aligned}
&\mathbf{a}_1 \times \mathbf{a}_2 \\
&= \tfrac{1}{81}(4 \cdot 4 - 7 \cdot 1, \\
&\qquad 7 \cdot (-8) - 4 \cdot 4, \\
&\qquad 4 \cdot 1 - 4 \cdot (-8)) \\
&= \tfrac{1}{81}(9, -72, 36) \\
&= \tfrac{1}{9}(1, -8, 4) = \mathbf{a}_3
\end{aligned}
$$

이다. [[rotation-group|직교군과 회전군]]의 (5)에 의해 $Q \in \operatorname{SO}(3)$이다.

**2.** $\operatorname{tr} Q = \tfrac{4 + 1 + 4}{9} = 1$이므로 회전축의 (5)에 의해 $\theta = \arccos 0 = \tfrac{\pi}{2}$이고, $Q = \operatorname{Rot}(u, \tfrac{\pi}{2})$인 단위벡터 $u$가 정확히 하나 있다. 회전의 (5)의 (ii)에 의해 $Q - Q^T = 2K_u$이다. $K_u$의 $(3, 2)$, $(1, 3)$, $(2, 1)$ 성분이 차례로 $u_1$, $u_2$, $u_3$이므로

$$
\begin{aligned}
2u_1 &= \tfrac{4 - (-8)}{9} = \tfrac{4}{3}, \\
2u_2 &= \tfrac{1 - 7}{9} = -\tfrac{2}{3}, \\
2u_3 &= \tfrac{4 - (-8)}{9} = \tfrac{4}{3}
\end{aligned}
$$

이고 $u = \tfrac{1}{3}(2, -1, 2)$이다.

**3.** [[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 (1)에 의해 $q = \cos\tfrac{\pi}{4}\,\mathbf{1} + \sin\tfrac{\pi}{4}\,\widehat{u}$는 $\Phi_{\mathrm{rot}}(q) = Q$를 만족하고, 그 항목의 (3)에 의해 이런 단위 사원수는 $q$와 $-q$뿐이다. 곧 다음 둘이다.

$$
\pm \tfrac{1}{3\sqrt{2}}(3\mathbf{1} + 2\mathbf{i} - \mathbf{j} + 2\mathbf{k})
$$

**4.** 회전의 (5)의 (i)에 의해 $Q^2 = \operatorname{Rot}(u, \pi)$이고, 회전의 (2)에 의해 모든 $x$에서 $Q^2 x = -x + 2\langle u, x \rangle u$이다. 따라서 $Q^2$의 $(j, k)$ 성분은 $j = k$이면 $2u_j^2 - 1$, $j \ne k$이면 $2u_j u_k$이고

$$
Q^2 = \frac{1}{9} \begin{pmatrix} -1 & -4 & 8 \\ -4 & -7 & -4 \\ 8 & -4 & -1 \end{pmatrix}
$$

이다. $Q^4 = \operatorname{Rot}(u, 2\pi) = I_3$이고 $Q^2 \ne I_3$이므로 $Q$의 위수는 $4$이다.

(수치 확인: $Q$를 직접 제곱해도 같은 행렬이 나온다.)
:::

:::exercise[각이 다른 두 회전의 합성]
$P = \operatorname{Rot}(e_2, \tfrac{\pi}{2})$, $R = \operatorname{Rot}(e_1, \tfrac{2\pi}{3})$이라 하자.

1. $RP$, 곧 $P$를 먼저 하고 $R$을 나중에 하는 회전의 축과 각을 사원수로 구하여라. 각은 $0$과 $\pi$ 사이에서 $\arccos$로 나타내어라.
2. $PR$의 축과 각을 구하고 1과 비교하여라.
3. $RP$를 행렬로 계산하여 대각합으로 1의 각을 확인하여라.
:::

:::solution
"두 겹 준동형의 ($n$)"은 [[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 번호이다. 두 겹 준동형의 (1)에 의해 두 단위 사원수

$$
\begin{aligned}
p &= \tfrac{1}{\sqrt{2}}(\mathbf{1} + \mathbf{j}), \\
r &= \tfrac{1}{2}(\mathbf{1} + \sqrt{3}\,\mathbf{i})
\end{aligned}
$$

는 $\Phi_{\mathrm{rot}}(p) = P$, $\Phi_{\mathrm{rot}}(r) = R$를 만족한다. 여기서 $\cos\tfrac{\pi}{3} = \tfrac{1}{2}$, $\sin\tfrac{\pi}{3} = \tfrac{\sqrt{3}}{2}$이다.

**1.** $\Phi_{\mathrm{rot}}$는 준동형이므로([[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]]의 (3)) $RP = \Phi_{\mathrm{rot}}(rp)$이다. $\mathbf{i}\mathbf{j} = \mathbf{k}$이므로

$$
\begin{aligned}
rp &= \tfrac{1}{2\sqrt{2}}(\mathbf{1} + \sqrt{3}\,\mathbf{i})(\mathbf{1} + \mathbf{j}) \\
&= \tfrac{\sqrt{2}}{4}(\mathbf{1} + \sqrt{3}\,\mathbf{i} + \mathbf{j} + \sqrt{3}\,\mathbf{k})
\end{aligned}
$$

이다. 두 겹 준동형의 (5)를 쓴다. 벡터부의 방향은 $(\sqrt{3}, 1, \sqrt{3})$이고 이 벡터의 노름은 $\sqrt{7}$이므로

$$
\begin{aligned}
u &= \tfrac{1}{\sqrt{7}}(\sqrt{3}, 1, \sqrt{3}), \\
\theta &= 2\arccos\tfrac{\sqrt{2}}{4}
\end{aligned}
$$

에 대하여 $RP = \operatorname{Rot}(u, \theta)$이다. $\tfrac{\sqrt{2}}{4} > 0$이므로 $0 < \theta < \pi$이고

$$
\begin{aligned}
\cos\theta &= 2\cos^2\tfrac{\theta}{2} - 1 \\
&= 2 \cdot \tfrac{1}{8} - 1 = -\tfrac{3}{4}
\end{aligned}
$$

이므로 $\theta = \arccos(-\tfrac{3}{4})$이다.

**2.** $PR = \Phi_{\mathrm{rot}}(pr)$이고 $\mathbf{j}\mathbf{i} = -\mathbf{k}$이므로

$$
pr = \tfrac{\sqrt{2}}{4}(\mathbf{1} + \sqrt{3}\,\mathbf{i} + \mathbf{j} - \sqrt{3}\,\mathbf{k})
$$

이다. 스칼라부가 같으므로 각은 1과 같은 $\arccos(-\tfrac{3}{4})$이고, 축은 $u' = \tfrac{1}{\sqrt{7}}(\sqrt{3}, 1, -\sqrt{3})$이다. $u' \ne u$이고 $u' \ne -u$이므로 [[euler-rotation-theorem|오일러의 회전축 정리]]의 (4)에 의해 $PR \ne RP$이다.

**3.** [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (7)에 의해

$$
\begin{aligned}
&RP \\
&= \begin{pmatrix} 1 & 0 & 0 \\ 0 & -\tfrac{1}{2} & -\tfrac{\sqrt{3}}{2} \\ 0 & \tfrac{\sqrt{3}}{2} & -\tfrac{1}{2} \end{pmatrix} \\
&\quad \cdot \begin{pmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ -1 & 0 & 0 \end{pmatrix} \\
&= \begin{pmatrix} 0 & 0 & 1 \\ \tfrac{\sqrt{3}}{2} & -\tfrac{1}{2} & 0 \\ \tfrac{1}{2} & \tfrac{\sqrt{3}}{2} & 0 \end{pmatrix}
\end{aligned}
$$

이고 대각합은 $-\tfrac{1}{2}$이다. 축과 각으로 정한 회전의 (4)에 의해 $1 + 2\cos\theta = -\tfrac{1}{2}$, 곧 $\cos\theta = -\tfrac{3}{4}$이고 1과 맞는다.
:::

:::exercise[Φ_rot 가 거리를 늘리는 정도]
1. $q = t\mathbf{1} + \widehat{w} \in \operatorname{SU}(2)$이면 $\lVert \Phi_{\mathrm{rot}}(q) - I_3 \rVert_F = 2\sqrt{2}\, \lVert w \rVert$임을 보여라.
2. 모든 $p, q \in \operatorname{SU}(2)$에서
   $$
   \begin{aligned}
   &\lVert \Phi_{\mathrm{rot}}(p) - \Phi_{\mathrm{rot}}(q) \rVert_F \\
   &\quad \le 2\, \lVert p - q \rVert_F
   \end{aligned}
   $$
   임을 보여라.
3. 위 부등식의 상수 $2$를 $0 \le C < 2$인 실수 $C$로 바꾸면 성립하지 않는 $p, q \in \operatorname{SU}(2)$가 있음을 보여라.
:::

:::solution
"켤레 작용의 ($n$)"은 [[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]]의 번호이다. 실행렬 $M$에서 $\lVert M \rVert_F^2 = \operatorname{tr}(M^T M)$이다([[matrix-space-metric|행렬 공간의 노름과 거리]]의 (1)의 (iv)).

**1.** $R = \Phi_{\mathrm{rot}}(q)$이면 $R^T R = I_3$이고 $\operatorname{tr} R^T = \operatorname{tr} R$이므로

$$
\begin{aligned}
&\lVert R - I_3 \rVert_F^2 \\
&\quad = \operatorname{tr}(R^T R - R^T - R + I_3) \\
&\quad = 6 - 2\operatorname{tr} R
\end{aligned}
$$

이다. 켤레 작용의 (2)의 (iii)에 의해 $\operatorname{tr} R = 4t^2 - 1$이고 $t^2 + \lVert w \rVert^2 = 1$이므로, 이 값은 $8 - 8t^2 = 8\lVert w \rVert^2$이다. 음이 아닌 제곱근을 취하면 된다.

**2.** $r = q^{-1}p$의 스칼라부를 $t$, 벡터부를 $w$라 하자. 켤레 작용의 (3)에 의해

$$
\begin{aligned}
&\Phi_{\mathrm{rot}}(p) - \Phi_{\mathrm{rot}}(q) \\
&\quad = \Phi_{\mathrm{rot}}(q)\bigl(\Phi_{\mathrm{rot}}(r) - I_3\bigr)
\end{aligned}
$$

이다. $Q$가 직교행렬이면 $\lVert QM \rVert_F^2 = \operatorname{tr}(M^T Q^T Q M) = \lVert M \rVert_F^2$이므로, 1에 의해 왼쪽의 노름은 $2\sqrt{2}\, \lVert w \rVert$이다.

한편 $p - q = q(r - \mathbf{1})$이고 $|q| = 1$이므로 [[quaternion|사원수]]의 (5)의 (ii), (iii)에 의해

$$
\begin{aligned}
\lVert p - q \rVert_F &= \sqrt{2}\, |r - \mathbf{1}| \\
&= \sqrt{2}\sqrt{(t - 1)^2 + \lVert w \rVert^2} \\
&\ge \sqrt{2}\, \lVert w \rVert
\end{aligned}
$$

이다. 따라서 $2\sqrt{2}\, \lVert w \rVert \le 2\lVert p - q \rVert_F$이다.

**3.** $0 \le t < 1$인 실수 $t$에 대하여 $p = t\mathbf{1} + \sqrt{1 - t^2}\,\mathbf{i}$, $q = \mathbf{1}$로 둔다. $r = p$이므로 2의 계산에서

$$
\begin{aligned}
&\lVert \Phi_{\mathrm{rot}}(p) - \Phi_{\mathrm{rot}}(q) \rVert_F^2 \\
&\quad = 8(1 - t^2), \\
&\lVert p - q \rVert_F^2 \\
&\quad = 2\bigl((1 - t)^2 + 1 - t^2\bigr) \\
&\quad = 4(1 - t)
\end{aligned}
$$

이고, 앞의 것은 뒤의 것의 $2(1 + t)$배이다. $t = \tfrac{C^2}{4}$으로 두면 $0 \le t < 1$이고, $C^2 < 4$이므로

$$
2(1 + t) = 2 + \tfrac{C^2}{2} > C^2
$$

이다. $\lVert p - q \rVert_F > 0$이므로 $\lVert \Phi_{\mathrm{rot}}(p) - \Phi_{\mathrm{rot}}(q) \rVert_F > C\lVert p - q \rVert_F$이다.
:::

:::exercise[서로 교환하는 두 회전]
$u$, $u'$이 $\mathbb{R}^3$의 단위벡터이고 $\theta$, $\theta'$이 실수이며 $R = \operatorname{Rot}(u, \theta)$, $R' = \operatorname{Rot}(u', \theta')$이 둘 다 $I_3$이 아니라고 하자.

1. $\Phi_{\mathrm{rot}}(p) = R$이고 $\Phi_{\mathrm{rot}}(q) = R'$인 $p, q \in \operatorname{SU}(2)$에 대하여, $RR' = R'R$인 것은 정확히 $pq = qp$이거나 $pq = -qp$일 때임을 보여라.
2. $RR' = R'R$인 것은 정확히 다음 둘 가운데 적어도 하나가 성립할 때임을 보여라.
   - (가) $u' = u$이거나 $u' = -u$이다.
   - (나) $\cos\theta = \cos\theta' = -1$이고 $\langle u, u' \rangle = 0$이다.
3. $\operatorname{Rot}(e_3, \pi)$와 교환하는 $\operatorname{SO}(3)$의 원소를 모두 구하여라.
:::

:::solution
"두 겹 준동형의 ($n$)"은 [[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 번호이다.

**1.** $\Phi_{\mathrm{rot}}$는 준동형이므로 $RR' = \Phi_{\mathrm{rot}}(pq)$, $R'R = \Phi_{\mathrm{rot}}(qp)$이다. 두 겹 준동형의 (3)에 의해 이 둘이 같은 것은 정확히 $pq = qp$이거나 $pq = -qp$일 때이다.

**2.** 두 겹 준동형의 (1)에 의해 $p = a\mathbf{1} + b\,\widehat{u}$, $q = a'\mathbf{1} + b'\,\widehat{u'}$으로 둘 수 있다. 여기서 $a = \cos\tfrac{\theta}{2}$, $b = \sin\tfrac{\theta}{2}$, $a' = \cos\tfrac{\theta'}{2}$, $b' = \sin\tfrac{\theta'}{2}$이다. $b = 0$이면 $a^2 = 1$이고 $p = \pm\mathbf{1}$이어서 $R = I_3$이 되므로 $b \ne 0$이고, 마찬가지로 $b' \ne 0$이다. 또 $\cos\theta = 2a^2 - 1$이므로 $\cos\theta = -1$인 것은 정확히 $a = 0$일 때이고, $\theta'$과 $a'$도 그렇다.

*$pq = qp$인 경우.* [[quaternion|사원수]]의 (4)에 의해 이것은 $bb'(u \times u') = 0$, 곧 $u \times u' = 0$과 같다. $u' = \pm u$이면 $u \times u' = 0$이다. 거꾸로 $u \times u' = 0$이면 [[cross-product|외적]]의 (4)에 의해 $c = \langle u, u' \rangle$는 $c^2 = 1$을 만족하고

$$
\begin{aligned}
&\lVert u' - cu \rVert^2 \\
&\quad = 1 - 2c^2 + c^2 = 0
\end{aligned}
$$

이므로 $u' = cu$이고 $c = \pm 1$이다. 곧 $pq = qp$인 것은 정확히 (가)일 때이다.

*$pq = -qp$인 경우.* 사원수의 (4)를 두 곱에 쓰면 $u \times u'$ 항이 지워져

$$
\begin{aligned}
&pq + qp \\
&\quad = 2\bigl(aa' - bb'\langle u, u' \rangle\bigr)\mathbf{1} \\
&\qquad + 2(ab'u' + a'bu)^{\wedge}
\end{aligned}
$$

이다. (나)이면 $a = a' = 0$이고 $\langle u, u' \rangle = 0$이므로 $pq + qp$는 영행렬이다. 거꾸로 $pq + qp$가 영행렬이고 (가)가 아니라고 하자. $u \times u' \ne 0$이므로 외적의 (5)에 의해 $u, u'$은 일차독립이고, $ab'u' + a'bu = 0$에서 $ab' = a'b = 0$이다. $b, b' \ne 0$이므로 $a = a' = 0$이고, 스칼라부에서 $\langle u, u' \rangle = 0$이다. 곧 (나)이다.

두 경우를 1과 합치면 된다.

**3.** $I_3$은 교환한다. $I_3$이 아닌 $\operatorname{SO}(3)$의 원소는 [[euler-rotation-theorem|오일러의 회전축 정리]]의 (2)에 의해 $\operatorname{Rot}(v, \varphi)$ 꼴이다. $\operatorname{Rot}(e_3, \pi) \ne I_3$이므로 2를 쓸 수 있다. (가)이면 $v = \pm e_3$이고, $\operatorname{Rot}(-e_3, \varphi) = \operatorname{Rot}(e_3, -\varphi)$이므로 이런 원소는 축이 $e_3$인 회전이다. (나)이면 $\langle v, e_3 \rangle = 0$이고 $\cos\varphi = -1$이므로 $\operatorname{Rot}(v, \varphi) = \operatorname{Rot}(v, \pi)$이다. 따라서 구하는 원소는 정확히

$$
\begin{aligned}
&\operatorname{Rot}(e_3, \varphi) \quad (\varphi \in \mathbb{R}), \\
&\operatorname{Rot}(v, \pi) \quad (\lVert v \rVert = 1,\ \langle v, e_3 \rangle = 0)
\end{aligned}
$$

이다. $I_3$은 첫째 줄의 $\varphi = 0$인 경우이다.
:::

:::exercise[SO(3)에서 SU(2)로 가는 군 준동형]
1. $u$가 $\mathbb{R}^3$의 단위벡터이고 $\theta$가 실수이며, $a$가 $\langle u, a \rangle = 0$인 단위벡터라 하자. $b = \cos\tfrac{\theta}{2}\,a + \sin\tfrac{\theta}{2}\,(u \times a)$로 두면 $b$는 단위벡터이고 $\operatorname{Rot}(u, \theta) = \operatorname{Rot}(b, \pi)\operatorname{Rot}(a, \pi)$임을 보여라.
2. $f : \operatorname{SO}(3) \to \operatorname{SU}(2)$가 군 준동형이면 모든 $Q \in \operatorname{SO}(3)$에서 $f(Q) = \mathbf{1}$임을 보여라. $f$가 연속이라고 가정하지 않는다.
3. 군 $\operatorname{SO}(3)$과 $\operatorname{SU}(2)$가 동형이 아님을 보여라.
:::

:::solution
"사원수의 ($n$)"은 [[quaternion|사원수]]의 번호이고, "두 겹 준동형의 ($n$)"은 [[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 번호이다.

**1.** $w = u \times a$로 두면 [[cross-product|외적]]의 (3), (4)에 의해 $\langle w, a \rangle = 0$이고 $\lVert w \rVert^2 = 1 - 0 = 1$이다. 따라서 $\lVert b \rVert^2 = \cos^2\tfrac{\theta}{2} + \sin^2\tfrac{\theta}{2} = 1$이다.

$\langle u, a \rangle = 0$이므로 사원수의 (4)에 의해 $\widehat{u}\,\widehat{a} = \widehat{w}$이고, $\lVert a \rVert = 1$이므로 $\widehat{a}\,\widehat{a} = -\mathbf{1}$이다. 따라서

$$
\begin{aligned}
\widehat{b}\,\widehat{a} &= \bigl(\cos\tfrac{\theta}{2}\,\widehat{a} + \sin\tfrac{\theta}{2}\,\widehat{u}\,\widehat{a}\bigr)\widehat{a} \\
&= -\bigl(\cos\tfrac{\theta}{2}\,\mathbf{1} + \sin\tfrac{\theta}{2}\,\widehat{u}\bigr)
\end{aligned}
$$

이다. 두 겹 준동형의 (1)을 각 $\pi$에 쓰면 $\Phi_{\mathrm{rot}}(\widehat{a}) = \operatorname{Rot}(a, \pi)$이고 $\Phi_{\mathrm{rot}}(\widehat{b}) = \operatorname{Rot}(b, \pi)$이다. 위의 등식에 $\Phi_{\mathrm{rot}}$를 쓰면, $\Phi_{\mathrm{rot}}$가 준동형이고 $\Phi_{\mathrm{rot}}(-q) = \Phi_{\mathrm{rot}}(q)$이므로([[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]]의 (3))

$$
\begin{aligned}
&\operatorname{Rot}(b, \pi)\operatorname{Rot}(a, \pi) \\
&\quad = \Phi_{\mathrm{rot}}\bigl(\cos\tfrac{\theta}{2}\,\mathbf{1} + \sin\tfrac{\theta}{2}\,\widehat{u}\bigr) \\
&\quad = \operatorname{Rot}(u, \theta)
\end{aligned}
$$

이다.

**2.** $a$가 단위벡터이면 $\operatorname{Rot}(a, \pi)^2 = \operatorname{Rot}(a, 2\pi) = I_3$이므로 $f(\operatorname{Rot}(a, \pi))^2 = \mathbf{1}$이다. [[unit-quaternions|단위 사원수와 SU(2)]]의 (3)의 (i)에 의해 $f(\operatorname{Rot}(a, \pi))$는 $\mathbf{1}$이거나 $-\mathbf{1}$이다.

$Q \in \operatorname{SO}(3)$이라 하자. [[euler-rotation-theorem|오일러의 회전축 정리]]의 (2)에 의해 $Q = \operatorname{Rot}(u, \theta)$인 단위벡터 $u$와 실수 $\theta$가 있고, [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (5)의 (i)에 의해 $S = \operatorname{Rot}(u, \tfrac{\theta}{2})$는 $S^2 = Q$이다. $u$와 직교하는 단위벡터가 있으므로(그 항목의 (3)) 1에 의해 $S$는 각이 $\pi$인 두 회전의 곱이고, 따라서 $f(S)$는 $\mathbf{1}$이나 $-\mathbf{1}$ 둘의 곱, 곧 $\mathbf{1}$이거나 $-\mathbf{1}$이다. 어느 경우든

$$
f(Q) = f(S)^2 = \mathbf{1}
$$

이다.

**3.** 2에 의해 $\operatorname{SO}(3)$에서 $\operatorname{SU}(2)$로 가는 군 준동형의 상은 늘 $\{\mathbf{1}\}$이다. $\operatorname{SU}(2)$에는 $\mathbf{1}$이 아닌 원소 $-\mathbf{1}$이 있으므로 그런 준동형은 전사가 아니고, 동형사상도 아니다. 반대 방향으로는 자명하지 않은 준동형 $\Phi_{\mathrm{rot}}$가 있다.
:::
