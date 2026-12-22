---
title: SU(2) 에서 SO(3) 로의 두 겹 준동형
title_en: The Two-to-One Homomorphism from SU(2) to SO(3)
aliases: [SU(2)와 SO(3), 사원수와 회전의 대응, 반각 공식의 사원수꼴, SU(2) double covers SO(3), two-to-one homomorphism]
kind: theorem
field: lie-groups
msc: ["22E15", "15B10"]
level: undergrad
summary: 단위 사원수의 켤레 작용이 주는 SU(2) 에서 SO(3) 로의 준동형은 전사이고, 회전 하나마다 그리로 가는 단위 사원수가 부호만 다른 둘씩 있다. 사원수의 각은 회전의 각의 절반이다. 각이 180° 가 아닌 회전에서는 둘 가운데 하나를 연속으로 고르는 식이 있다.
requires: [quaternion, unit-quaternions, conjugation-by-unit-quaternions, special-unitary-group, rotation-group, rotation-about-an-axis, euler-rotation-theorem, inverse-cosine, trigonometric-addition-formulas, square-root-exists, power-function-is-continuous, matrix-space-metric, closed-matrix-group, continuity-of-maps-into-rn, continuity-of-sum-and-product, continuity-agrees-with-analysis, continuity-in-metric-spaces, composition-of-continuous-maps, subspace-and-continuity, continuous-map, homeomorphism, trace, transpose, normal-subgroup, quotient-group, homomorphism-kernel-and-image, first-isomorphism-theorem, group-isomorphism, external-direct-product, groups-of-small-order]
proof: full
sources:
  - ref: krishnaswami-sachdev-quaternions
    loc: "3절 Quaternions and rotations, 식 (15), (16)과 그 뒤의 문단, pp.6–7"
    checked: original
    note: "출처는 q = cos(θ/2) e + sin(θ/2) n̂ 을 식 (13)에 넣어 축이 n̂ 이고 각이 θ 인 회전을 얻는다. (1)과 같은 계산이다. p.6 은 스칼라부가 cos(θ/2) 이고 축이 벡터부 방향의 단위벡터라고 적는다. (5)에 있는 것이다. 이어서 이 사상이 SO(3) 위로의 준동형이고 핵이 ±e 라고 적고, SU(2) 를 SO(3) 의 double cover 라 부른다. 전사라는 것은 모든 회전이 축과 각으로 적힌다는 오일러의 결과에서 나온다. (2), (3)에 있는 것이다. 이 항목은 위상수학의 뜻의 피복이라는 말을 진술에 쓰지 않는다."
  - ref: hall-groups-and-representations
    loc: "2장 6.1절 Example: SU(2) and SO(3), p.20; 3장 10절 Exercises, 연습문제 10 의 Note, p.51; 5장, Lemma 5.32, p.90; 5장 10절 Exercises, 연습문제 17, p.99"
    checked: original
    note: "Lemma 5.32 는 SU(2) 에서 SO(3) 위로의 리 군 준동형으로서 핵이 {I, −I} 인 것이 있다는 진술이고, 증명은 연습문제 17 로 남긴다. 연습문제 17 은 SU(2) 의 su(2) 위의 켤레 작용 Ad 의 상이 SO(3) 이고 핵이 {I, −I} 임을 보이라고 한다. 3장 연습문제 10 의 Note 는 SO(3) 가 SU(2)/{I, −I} 와 동형이라고 적는다. (4)에 있는 것이다. 2장 6.1절도 둘씩 겹치는 전사라는 것을 다른 책에 맡긴다. (2), (3)에 있는 것이다."
  - ref: etingof-lie-groups
    loc: "3.2절 Coverings of Lie groups, Exercise 3.9 (ii), p.24"
    checked: original
    note: "출처는 이 준동형이 전사이고 핵이 ±1 임을 보이라고 한다. (2), (3)에 있는 것이다. 같은 문제가 이것이 보편 피복 사상임을 묻는데, 이 항목의 (6)은 그 증명에 쓸 수 있는 국소 단면을 식으로 적은 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
사원수 $\mathbf{H}$와 단위 $\mathbf{1}, \mathbf{i}, \mathbf{j}, \mathbf{k}$, $\widehat{v}$, 스칼라부와 벡터부는 [[quaternion|사원수]]의 것이고, $\operatorname{SU}(2)$는 단위 사원수 전체의 군이다([[unit-quaternions|단위 사원수와 SU(2)]]의 (1)). $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$은 [[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]]의 연속인 군 준동형이고, $\operatorname{Rot}(u, \theta)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 것이다. $\operatorname{SO}(3)$은 [[rotation-group|회전군]]이고, 두 군에는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 거리를 준다. $\arccos$는 [[inverse-cosine|아크코사인]], $\operatorname{tr}$은 [[trace|대각합]]이다. $Q \in \operatorname{SO}(3)$의 $(j, k)$ 성분을 $Q_{j,k}$로 쓴다.

1. (반각) $u \in \mathbb{R}^3$이 단위벡터이고 $\theta$가 실수이면
   $$
   \begin{aligned}
   &\Phi_{\mathrm{rot}}\Bigl(\cos\tfrac{\theta}{2}\,\mathbf{1} + \sin\tfrac{\theta}{2}\,\widehat{u}\Bigr) \\
   &\quad = \operatorname{Rot}(u, \theta)
   \end{aligned}
   $$
   이다.
2. (전사) $\Phi_{\mathrm{rot}}$는 전사이다.
3. (핵) $\operatorname{Ker} \Phi_{\mathrm{rot}} = \{\mathbf{1}, -\mathbf{1}\}$이다. $\mathbf{1} = I_2$이므로 이것은 $\{I_2, -I_2\}$이다. $p, q \in \operatorname{SU}(2)$에 대하여 $\Phi_{\mathrm{rot}}(p) = \Phi_{\mathrm{rot}}(q)$인 것은 정확히 $p = q$이거나 $p = -q$일 때이다. 따라서 $Q \in \operatorname{SO}(3)$마다 $\Phi_{\mathrm{rot}}(q) = Q$인 $q \in \operatorname{SU}(2)$는 정확히 둘이고, 그 둘은 서로 부호만 다르다.
4. (몫군) [[quotient-group|몫군]] $\operatorname{SU}(2)/\{\mathbf{1}, -\mathbf{1}\}$은 $\operatorname{SO}(3)$과 [[group-isomorphism|동형]]이다.
5. (축과 각 읽기) $q = t\mathbf{1} + \widehat{w} \in \operatorname{SU}(2)$이고 $q \ne \mathbf{1}$, $q \ne -\mathbf{1}$이라 하자. 그러면 $w \ne 0$이고, $u = \lVert w \rVert^{-1}w$와 $\theta = 2\arccos t$에 대하여 $0 < \theta < 2\pi$이고 $\Phi_{\mathrm{rot}}(q) = \operatorname{Rot}(u, \theta)$이다. $-q$에서 같은 방법으로 읽은 단위벡터와 각은 $-u$와 $2\pi - \theta$이다.
6. (국소 단면)
   $$
   \begin{aligned}
   \mathcal{W}_+ &= \{q \in \operatorname{SU}(2) : \operatorname{tr} q > 0\}, \\
   \mathcal{U} &= \{Q \in \operatorname{SO}(3) : \operatorname{tr} Q > -1\}
   \end{aligned}
   $$
   로 둔다. 사원수 $q$의 스칼라부가 $t$이면 $\operatorname{tr} q = 2t$이므로 $\mathcal{W}_+$는 스칼라부가 양수인 단위 사원수 전체이다.
   - (i) $\mathcal{W}_+$는 $\operatorname{SU}(2)$의 열린집합이고 $\mathcal{U}$는 $\operatorname{SO}(3)$의 열린집합이며 $\mathbf{1} \in \mathcal{W}_+$, $I_3 \in \mathcal{U}$이다. $q \in \operatorname{SU}(2)$에 대하여 $\Phi_{\mathrm{rot}}(q) \in \mathcal{U}$인 것은 정확히 $q \in \mathcal{W}_+$이거나 $-q \in \mathcal{W}_+$일 때이고, 둘이 함께 성립하지는 않는다.
   - (ii) $Q \in \mathcal{U}$마다 $\Phi_{\mathrm{rot}}(q) = Q$인 $q \in \mathcal{W}_+$가 정확히 하나 있다. 이것을 $\sigma_{\mathrm{rot}}(Q)$로 쓰면 $\sigma_{\mathrm{rot}}(Q) = t\mathbf{1} + \widehat{w}$이고
     $$
     \begin{aligned}
     t &= \tfrac{1}{2}\sqrt{1 + \operatorname{tr} Q}, \\
     w &= \tfrac{1}{4t}\bigl(Q_{3,2} - Q_{2,3}, \\
     &\qquad Q_{1,3} - Q_{3,1}, \\
     &\qquad Q_{2,1} - Q_{1,2}\bigr)
     \end{aligned}
     $$
     이다. $\sigma_{\mathrm{rot}}(I_3) = \mathbf{1}$이다.
   - (iii) $\sigma_{\mathrm{rot}} : \mathcal{U} \to \mathcal{W}_+$는 [[homeomorphism|위상동형사상]]이고, 그 역함수는 $\Phi_{\mathrm{rot}}$를 $\mathcal{W}_+$로 제한한 것이다.
   - (iv) (다른 점의 둘레) $q_0 \in \operatorname{SU}(2)$이고 $Q_0 = \Phi_{\mathrm{rot}}(q_0)$이라 하자. $\mathcal{U}_0 = \{Q \in \operatorname{SO}(3) : \operatorname{tr}(Q_0^{-1}Q) > -1\}$과 $\mathcal{W}_0 = \{q_0 q : q \in \mathcal{W}_+\}$는 각각 $Q_0$과 $q_0$이 드는 열린집합이고, $Q$에서의 값이 $q_0\,\sigma_{\mathrm{rot}}(Q_0^{-1}Q)$인 함수 $\mathcal{U}_0 \to \mathcal{W}_0$은 위상동형사상이며, 그 역함수는 $\Phi_{\mathrm{rot}}$를 $\mathcal{W}_0$으로 제한한 것이다. $\Phi_{\mathrm{rot}}(q) \in \mathcal{U}_0$인 $q$ 전체의 집합은 $\mathcal{W}_0$과 $-\mathcal{W}_0 = \{-q : q \in \mathcal{W}_0\}$의 합집합이고, 이 둘은 서로소인 열린집합이다.
7. (여덟 단위의 상) $\Phi_{\mathrm{rot}}(\mathbf{i})$, $\Phi_{\mathrm{rot}}(\mathbf{j})$, $\Phi_{\mathrm{rot}}(\mathbf{k})$는 각각 $\operatorname{Rot}(e_1, \pi)$, $\operatorname{Rot}(e_2, \pi)$, $\operatorname{Rot}(e_3, \pi)$이다. $\{\mathbf{1}, -\mathbf{1}, \mathbf{i}, -\mathbf{i}, \mathbf{j}, -\mathbf{j}, \mathbf{k}, -\mathbf{k}\}$의 상은 이 세 회전과 $I_3$으로 이루어진 원소 $4$개인 부분군이고, $\mathbb{Z}_2 \times \mathbb{Z}_2$와 동형이다.
:::

:::english
Quaternions $\mathbf{H}$, the units $\mathbf{1}, \mathbf{i}, \mathbf{j}, \mathbf{k}$, $\widehat{v}$ and scalar and vector parts are those of the entry on quaternions, and $\operatorname{SU}(2)$ is the group of all unit quaternions. $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$ is the continuous group homomorphism of the entry on conjugation by unit quaternions, and $\operatorname{Rot}(u, \theta)$ is the rotation given by an axis and an angle. $\operatorname{SO}(3)$ is the rotation group, and both groups have the metric of the matrix space. $\arccos$ is the inverse cosine and $\operatorname{tr}$ the trace. The $(j, k)$ entry of $Q \in \operatorname{SO}(3)$ is written $Q_{j,k}$.

1. (Half angle) If $u \in \mathbb{R}^3$ is a unit vector and $\theta$ is real, then $\Phi_{\mathrm{rot}}\bigl(\cos\tfrac{\theta}{2}\,\mathbf{1} + \sin\tfrac{\theta}{2}\,\widehat{u}\bigr) = \operatorname{Rot}(u, \theta)$.
2. (Surjectivity) $\Phi_{\mathrm{rot}}$ is surjective.
3. (Kernel) $\operatorname{Ker} \Phi_{\mathrm{rot}} = \{\mathbf{1}, -\mathbf{1}\}$. Since $\mathbf{1} = I_2$, this is $\{I_2, -I_2\}$. For $p, q \in \operatorname{SU}(2)$, $\Phi_{\mathrm{rot}}(p) = \Phi_{\mathrm{rot}}(q)$ exactly when $p = q$ or $p = -q$. Hence for each $Q \in \operatorname{SO}(3)$ there are exactly two $q \in \operatorname{SU}(2)$ with $\Phi_{\mathrm{rot}}(q) = Q$, and they differ only in sign.
4. (Quotient group) The quotient group $\operatorname{SU}(2)/\{\mathbf{1}, -\mathbf{1}\}$ is isomorphic to $\operatorname{SO}(3)$.
5. (Reading axis and angle) Let $q = t\mathbf{1} + \widehat{w} \in \operatorname{SU}(2)$ with $q \ne \mathbf{1}$ and $q \ne -\mathbf{1}$. Then $w \ne 0$, and for $u = \lVert w \rVert^{-1}w$ and $\theta = 2\arccos t$ we have $0 < \theta < 2\pi$ and $\Phi_{\mathrm{rot}}(q) = \operatorname{Rot}(u, \theta)$. The unit vector and angle read from $-q$ in the same way are $-u$ and $2\pi - \theta$.
6. (Local sections) Put $\mathcal{W}_+ = \{q \in \operatorname{SU}(2) : \operatorname{tr} q > 0\}$ and $\mathcal{U} = \{Q \in \operatorname{SO}(3) : \operatorname{tr} Q > -1\}$. If $t$ is the scalar part of $q$ then $\operatorname{tr} q = 2t$, so $\mathcal{W}_+$ is the set of all unit quaternions with positive scalar part.
   - (i) $\mathcal{W}_+$ is open in $\operatorname{SU}(2)$, $\mathcal{U}$ is open in $\operatorname{SO}(3)$, $\mathbf{1} \in \mathcal{W}_+$ and $I_3 \in \mathcal{U}$. For $q \in \operatorname{SU}(2)$, $\Phi_{\mathrm{rot}}(q) \in \mathcal{U}$ exactly when $q \in \mathcal{W}_+$ or $-q \in \mathcal{W}_+$, and these do not both hold.
   - (ii) For each $Q \in \mathcal{U}$ there is exactly one $q \in \mathcal{W}_+$ with $\Phi_{\mathrm{rot}}(q) = Q$. Writing it $\sigma_{\mathrm{rot}}(Q)$, we have $\sigma_{\mathrm{rot}}(Q) = t\mathbf{1} + \widehat{w}$ with $t = \tfrac{1}{2}\sqrt{1 + \operatorname{tr} Q}$ and
     $$
     \begin{aligned}
     w &= \tfrac{1}{4t}\bigl(Q_{3,2} - Q_{2,3}, \\
     &\qquad Q_{1,3} - Q_{3,1}, \\
     &\qquad Q_{2,1} - Q_{1,2}\bigr).
     \end{aligned}
     $$
     We have $\sigma_{\mathrm{rot}}(I_3) = \mathbf{1}$.
   - (iii) $\sigma_{\mathrm{rot}} : \mathcal{U} \to \mathcal{W}_+$ is a homeomorphism, and its inverse is the restriction of $\Phi_{\mathrm{rot}}$ to $\mathcal{W}_+$.
   - (iv) (Around other points) Let $q_0 \in \operatorname{SU}(2)$ and $Q_0 = \Phi_{\mathrm{rot}}(q_0)$. The sets $\mathcal{U}_0 = \{Q \in \operatorname{SO}(3) : \operatorname{tr}(Q_0^{-1}Q) > -1\}$ and $\mathcal{W}_0 = \{q_0 q : q \in \mathcal{W}_+\}$ are open and contain $Q_0$ and $q_0$ respectively; the function $\mathcal{U}_0 \to \mathcal{W}_0$ whose value at $Q$ is $q_0\,\sigma_{\mathrm{rot}}(Q_0^{-1}Q)$ is a homeomorphism, and its inverse is the restriction of $\Phi_{\mathrm{rot}}$ to $\mathcal{W}_0$. The set of all $q$ with $\Phi_{\mathrm{rot}}(q) \in \mathcal{U}_0$ is the union of $\mathcal{W}_0$ and $-\mathcal{W}_0 = \{-q : q \in \mathcal{W}_0\}$, and these two are disjoint open sets.
7. (Images of the eight units) $\Phi_{\mathrm{rot}}(\mathbf{i})$, $\Phi_{\mathrm{rot}}(\mathbf{j})$ and $\Phi_{\mathrm{rot}}(\mathbf{k})$ are $\operatorname{Rot}(e_1, \pi)$, $\operatorname{Rot}(e_2, \pi)$ and $\operatorname{Rot}(e_3, \pi)$ respectively. The image of $\{\mathbf{1}, -\mathbf{1}, \mathbf{i}, -\mathbf{i}, \mathbf{j}, -\mathbf{j}, \mathbf{k}, -\mathbf{k}\}$ is the subgroup with $4$ elements consisting of these three rotations and $I_3$, and it is isomorphic to $\mathbb{Z}_2 \times \mathbb{Z}_2$.
:::

## 직관

(1)의 $\theta/2$는 $q$가 앞뒤에 두 번 곱해지는 데에서 옵니다. 앞의 $q$가 절반, 뒤의 $q^{-1}$이 나머지 절반을 돌리는 셈입니다. 그래서 $\operatorname{SU}(2)$에서 각이 반 바퀴만큼 변하면 회전은 한 바퀴를 돕니다.

$\theta$를 $0$에서 $2\pi$까지 키워 봅시다. 회전은 $I_3$에서 출발해 한 바퀴를 돌고 $I_3$으로 돌아옵니다. 그런데 사원수는 $\mathbf{1}$에서 출발해 $\cos\pi = -1$이 되는 $-\mathbf{1}$에 가 있습니다. 한 바퀴를 더 돌아 $4\pi$가 되어야 사원수도 제자리로 옵니다. 회전만 보면 구별되지 않는 $q$와 $-q$가 사원수에서는 구면 $\mathbb{S}^3$의 맞은편 두 점입니다.

둘 중 하나를 골라 $Q$에서 $q$로 되돌아가는 함수를 만들 수 있을까요? (6)은 각이 $180°$인 회전을 빼면 된다고 말합니다. 스칼라부가 양수인 쪽을 고르면 되기 때문입니다. $180°$ 회전에서는 두 후보 $\widehat{u}$와 $-\widehat{u}$의 스칼라부가 모두 $0$이어서 이 기준으로 고를 수 없습니다.

## 증명

:::idea
(1)은 켤레 작용의 식에 $t = \cos(\theta/2)$, $w = \sin(\theta/2)u$를 넣고 배각 공식을 쓰는 계산이다. 전사는 오일러의 회전축 정리에서, 핵은 켤레 작용이 항등이면 모든 사원수와 순서를 바꿀 수 있다는 것에서 나온다. (6)에서는 $\Phi_{\mathrm{rot}}(q)$의 대각합과 반대칭 부분이 $t$와 $w$를 알려 준다.
:::

:::hint
$(\cos\frac{\theta}{2})^2 - (\sin\frac{\theta}{2})^2$, $2\cos\frac{\theta}{2}\sin\frac{\theta}{2}$, $2(\sin\frac{\theta}{2})^2$을 $\theta$의 식으로 바꾸라.
:::

:::hint
$\Phi_{\mathrm{rot}}(q) = I_3$이면 $q$는 모든 순허수 사원수와 순서를 바꿀 수 있다.
:::

:::hint
(6)에서 $\operatorname{tr} Q = 4t^2 - 1$과 $Q - Q^T = 4tK_w$를 $t$와 $w$에 대하여 풀어라. $t > 0$이면 $4t$로 나눌 수 있다.
:::

:::proof
"켤레의 ($n$)"은 [[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]]의 번호이고, "단위의 ($n$)"은 [[unit-quaternions|단위 사원수와 SU(2)]]의 번호이다.

**(1)의 증명.** $t = \cos\frac{\theta}{2}$, $w = \sin\frac{\theta}{2}\,u$라 하자. 단위의 (4)에 의해 $t\mathbf{1} + \widehat{w} \in \operatorname{SU}(2)$이다. $\lVert u \rVert = 1$이므로 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해
$$
\begin{aligned}
t^2 - \lVert w \rVert^2 &= \cos\theta, \\
2t \sin\tfrac{\theta}{2} &= \sin\theta, \\
2\bigl(\sin\tfrac{\theta}{2}\bigr)^2 &= 1 - \cos\theta
\end{aligned}
$$
이다. 켤레의 (2)의 (i)에 넣으면 모든 $v \in \mathbb{R}^3$에서
$$
\begin{aligned}
&\Phi_{\mathrm{rot}}(t\mathbf{1} + \widehat{w})v \\
&\quad = (\cos\theta)v + (\sin\theta)(u \times v) \\
&\qquad + (1 - \cos\theta)\langle u, v \rangle u
\end{aligned}
$$
이다. 이것은 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (2)에 의해 $\operatorname{Rot}(u, \theta)v$이다.

**(2)의 증명.** $Q \in \operatorname{SO}(3)$이면 [[euler-rotation-theorem|오일러의 회전축 정리]]의 (2)에 의해 $Q = \operatorname{Rot}(u, \theta)$인 단위벡터 $u$와 실수 $\theta$가 있다. (1)을 쓴다.

**(3)의 증명.** 켤레의 (3)에 의해 $\mathbf{1}$과 $-\mathbf{1}$은 핵에 든다. $\Phi_{\mathrm{rot}}(q) = I_3$이면 모든 $v$에서 $q\,\widehat{v}\,q^{-1} = \widehat{v}$, 곧 $q\,\widehat{v} = \widehat{v}\,q$이다. $q$는 $s\mathbf{1}$($s$는 실수)과도 순서를 바꿀 수 있으므로 모든 사원수와 순서를 바꿀 수 있고, [[quaternion|사원수]]의 (4)에 의해 $q = t\mathbf{1}$이다. $|q| = 1$이므로 $t^2 = 1$이다. [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (2)에 의해 $\Phi_{\mathrm{rot}}(p) = \Phi_{\mathrm{rot}}(q)$인 것은 정확히 $pq^{-1}$이 핵에 들 때, 곧 $p = q$이거나 $p = -q$일 때이다. (2)와 단위의 (1)의 $-q \ne q$에 의해 마지막 문장이 나온다.

**(4)의 증명.** (2), (3)과 [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에서 나온다.

**(5)의 증명.** 단위의 (4)에 의해 $\varphi = \arccos t$는 $0 < \varphi < \pi$이고 $q = (\cos\varphi)\mathbf{1} + (\sin\varphi)\widehat{u}$이며 $u = \lVert w \rVert^{-1}w$이다. $\theta = 2\varphi$로 두고 (1)을 쓴다. $-q$의 스칼라부는 $-t$, 벡터부는 $-w$이므로 단위벡터는 $-u$이고, [[inverse-cosine|아크코사인]]의 (3)에 의해 각은 $2\arccos(-t) = 2\pi - \theta$이다.

**(6)의 증명.** (i) $q$의 스칼라부와 $Q$의 대각합은 각각 $q$와 $Q$의 연속함수이므로(단위의 (2), [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (ii)와 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)) 두 집합은 $\mathbb{R}$의 열린집합의 역상이고 열린집합이다. $\operatorname{tr}\mathbf{1} = 2$이고 $\operatorname{tr} I_3 = 3$이다. $q$의 스칼라부가 $t$이면 켤레의 (2)의 (iii)에 의해 $\operatorname{tr}\Phi_{\mathrm{rot}}(q) = 4t^2 - 1$이고, 이것이 $-1$보다 큰 것은 정확히 $t \ne 0$일 때이다. $-q$의 스칼라부는 $-t$이므로 나머지가 나온다.

(ii) $Q \in \mathcal{U}$라 하자. (2), (3)에 의해 $\Phi_{\mathrm{rot}}(q) = Q$인 $q$는 어떤 $q_1$과 $-q_1$ 둘이고, (i)에 의해 그 가운데 정확히 하나가 $\mathcal{W}_+$에 든다. 그것을 $q = t\mathbf{1} + \widehat{w}$라 하면 $t > 0$이다. $\operatorname{tr} Q = 4t^2 - 1$이므로 $(2t)^2 = 1 + \operatorname{tr} Q$이고, $2t > 0$이므로 $2t = \sqrt{1 + \operatorname{tr} Q}$이다. 또 켤레의 (2)의 (iii)에 의해 $Q - Q^T = 4tK_w$이고, $K_w$의 $(3, 2)$, $(1, 3)$, $(2, 1)$ 성분은 차례로 $w_1$, $w_2$, $w_3$이므로 $w$의 식이 나온다. $\mathbf{1} \in \mathcal{W}_+$이고 $\Phi_{\mathrm{rot}}(\mathbf{1}) = I_3$이므로 $\sigma_{\mathrm{rot}}(I_3) = \mathbf{1}$이다.

(iii) (i)에 의해 $\Phi_{\mathrm{rot}}$는 $\mathcal{W}_+$를 $\mathcal{U}$ 안으로 보낸다. (ii)에 의해 그 제한 $\mathcal{W}_+ \to \mathcal{U}$는 전단사이고 역함수는 $\sigma_{\mathrm{rot}}$이다. 제한은 연속이다. $\sigma_{\mathrm{rot}}$가 연속임을 보이자. 양수 $x$에서의 값이 $\sqrt{x}$인 함수는 [[power-function-is-continuous|거듭제곱 함수와 제곱근 함수의 연속]]의 (2)에 의해 연속이고, 그 값이 $0$이 아니므로([[square-root-exists|제곱근의 존재]]의 (1)) 양수 $x$에서의 값이 $1/\sqrt{x}$인 함수도 연속이다([[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)). 실함수의 연속은 위상의 뜻의 연속과 같다([[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)). 이 두 함수와 $Q$에서의 값이 $1 + \operatorname{tr} Q$인 연속함수를 합성하면 $t$와 $\frac{1}{4t}$이 $Q$의 연속함수임을 안다. $w$의 세 값은 연속함수의 합과 곱이므로 연속이다(ℝᵐ 값 함수의 연속의 (2)). $(t, w_1, w_2, w_3)$을 값으로 갖는 함수 $\mathcal{U} \to \mathbb{S}^3$은 같은 항목의 (1)에 의해 연속이고, $\sigma_{\mathrm{rot}}$는 이것과 단위의 (2)의 $\vartheta$의 합성이다.

(iv) [[closed-matrix-group|닫힌 행렬군]]의 (5)의 (ii)에 의해 $\operatorname{SO}(3)$에서 왼쪽에 $Q_0$을 곱하는 함수와 $\operatorname{SU}(2)$에서 왼쪽에 $q_0$을 곱하는 함수는 위상동형사상이다. $\mathcal{U}_0$은 앞의 함수에 의한 $\mathcal{U}$의 상이고 $\mathcal{W}_0$은 뒤의 함수에 의한 $\mathcal{W}_+$의 상이므로 열린집합이고, 각각 $Q_0 I_3$과 $q_0\mathbf{1}$이 든다. 진술의 함수는 $Q_0^{-1}$을 곱하고 $\sigma_{\mathrm{rot}}$를 쓴 뒤 $q_0$을 곱하는 세 위상동형사상의 합성이므로 위상동형사상이다. $q \in \mathcal{W}_+$이면 $\Phi_{\mathrm{rot}}(q_0 q) = Q_0\Phi_{\mathrm{rot}}(q)$이고 이 함수는 그 값을 $q_0\,\sigma_{\mathrm{rot}}(\Phi_{\mathrm{rot}}(q)) = q_0 q$로 보내므로 역함수는 $\Phi_{\mathrm{rot}}$의 제한이다. 끝으로 $\Phi_{\mathrm{rot}}(q) \in \mathcal{U}_0$인 것은 정확히 $\Phi_{\mathrm{rot}}(q_0^{-1}q) \in \mathcal{U}$일 때이고, (i)에 의해 이것은 $q_0^{-1}q$와 $-q_0^{-1}q$ 가운데 정확히 하나가 $\mathcal{W}_+$에 든다는 것, 곧 $q$가 $\mathcal{W}_0$과 $-\mathcal{W}_0$ 가운데 정확히 하나에 든다는 것이다. $-\mathcal{W}_0$은 $-q_0$에 대한 $\mathcal{W}_0$이므로 열린집합이다.

**(7)의 증명.** $\mathbf{i} = \widehat{e_1}$, $\mathbf{j} = \widehat{e_2}$, $\mathbf{k} = \widehat{e_3}$이므로 (1)에 $\theta = \pi$를 넣는다. 축과 각으로 정한 회전의 (7)에 의해 세 회전은 대각행렬 $\operatorname{diag}(1, -1, -1)$, $\operatorname{diag}(-1, 1, -1)$, $\operatorname{diag}(-1, -1, 1)$이다. $\Phi_{\mathrm{rot}}(-q) = \Phi_{\mathrm{rot}}(q)$이므로 상은 이 셋과 $I_3$이다. 여덟 단위는 [[quaternion|사원수]]의 (7)에 의해 군을 이루므로 상은 부분군이다. 원소가 $4$개이고 $I_3$이 아닌 세 원소의 제곱이 모두 $I_3$이므로, [[groups-of-small-order|위수가 작은 군의 분류]]의 (4)와 (1), (2)의 표에 의해 $\mathbb{Z}_2 \times \mathbb{Z}_2$와 동형이다.
:::

## 예시와 반례

:::example[$90°$ 회전으로 가는 두 사원수]
$\operatorname{Rot}(e_3, \pi/2)$로 가는 단위 사원수는 (1)과 (3)에 의해
$$
\begin{aligned}
q &= \cos\frac{\pi}{4}\,\mathbf{1} + \sin\frac{\pi}{4}\,\mathbf{k} \\
&= \frac{1}{\sqrt{2}}(\mathbf{1} + \mathbf{k})
\end{aligned}
$$
와 $-q$ 둘입니다. 검산해 봅시다. $q\,\mathbf{i}\,q^{-1} = \frac{1}{2}(\mathbf{1} + \mathbf{k})\,\mathbf{i}\,(\mathbf{1} - \mathbf{k})$이고, $(\mathbf{1} + \mathbf{k})\mathbf{i} = \mathbf{i} + \mathbf{j}$에 $\mathbf{1} - \mathbf{k}$를 곱하면 $\mathbf{i} + \mathbf{j} - \mathbf{i}\mathbf{k} - \mathbf{j}\mathbf{k} = \mathbf{i} + \mathbf{j} + \mathbf{j} - \mathbf{i} = 2\mathbf{j}$입니다. 따라서 $e_1$이 $e_2$로 갑니다. 오른손 방향의 $90°$ 회전이 맞습니다.
:::

:::example[두 바퀴 돌아야 돌아오는 사원수]
$\theta$에서의 값이 $q_\theta = \cos\frac{\theta}{2}\,\mathbf{1} + \sin\frac{\theta}{2}\,\mathbf{k}$라 합시다. $\theta = 0, \pi, 2\pi, 3\pi, 4\pi$에서 $q_\theta$는 차례로 $\mathbf{1}, \mathbf{k}, -\mathbf{1}, -\mathbf{k}, \mathbf{1}$입니다. 같은 때에 회전 $\operatorname{Rot}(e_3, \theta)$는 $I_3$과 $\operatorname{Rot}(e_3, \pi)$를 번갈아 지나 벌써 두 번 제자리로 왔습니다.
:::

:::counterexample[$180°$ 회전까지 넓힌 $\sigma_{\mathrm{rot}}$]
$Q = \operatorname{Rot}(e_3, \pi)$를 $\mathcal{U}$의 원소로 가까이 가 봅시다. $0 < \delta < \pi$이면 $\operatorname{Rot}(e_3, \pi - \delta)$와 $\operatorname{Rot}(e_3, \pi + \delta)$는 $\mathcal{U}$에 듭니다. $\sigma_{\mathrm{rot}}$의 값은 스칼라부가 양수인 쪽이므로 앞의 것에서는 $\sin\frac{\delta}{2}\,\mathbf{1} + \cos\frac{\delta}{2}\,\mathbf{k}$이고, 뒤의 것에서는 $\sin\frac{\delta}{2}\,\mathbf{1} - \cos\frac{\delta}{2}\,\mathbf{k}$입니다. $\delta$가 $0$에 가까워지면 하나는 $\mathbf{k}$로, 다른 하나는 $-\mathbf{k}$로 갑니다. 그래서 $\sigma_{\mathrm{rot}}$에 $Q$에서의 값을 어떻게 정해 주어도 $Q$에서 연속이 되지 않습니다.
:::

:::counterexample[스칼라부만 보고 정한 각]
$q = -\frac{1}{\sqrt{2}}(\mathbf{1} + \mathbf{k})$를 (5)로 읽으면 축은 $-e_3$, 각은 $2\arccos(-\frac{1}{\sqrt{2}}) = \frac{3\pi}{2}$입니다. 축은 $e_3$이고 각은 $\frac{3\pi}{2}$라고 섞어 적으면 틀립니다. $\operatorname{Rot}(-e_3, 3\pi/2) = \operatorname{Rot}(e_3, -3\pi/2) = \operatorname{Rot}(e_3, \pi/2)$이고, 이것은 $\operatorname{Rot}(e_3, 3\pi/2)$와 다릅니다.
:::

## 확인 질문

:::check[$\Phi_{\mathrm{rot}}(q)$의 제곱이 $I_3$인 $q$는 무엇인가?]
$\Phi_{\mathrm{rot}}(q)^2 = \Phi_{\mathrm{rot}}(q^2)$이므로 (3)에 의해 $q^2 = \mathbf{1}$이거나 $q^2 = -\mathbf{1}$입니다. [[unit-quaternions|단위 사원수와 SU(2)]]의 (3)에 의해 앞의 경우는 $q = \mathbf{1}$, $q = -\mathbf{1}$이고 회전은 $I_3$입니다. 뒤의 경우는 $q = \widehat{u}$이고 회전은 $\operatorname{Rot}(u, \pi)$입니다. $\operatorname{SU}(2)$에서 위수가 $4$인 원소가 $\operatorname{SO}(3)$에서 위수가 $2$인 원소가 되는 것입니다.
:::

:::check[$\sigma_{\mathrm{rot}}(QQ') = \sigma_{\mathrm{rot}}(Q)\sigma_{\mathrm{rot}}(Q')$은 늘 성립하는가?]
아닙니다. $Q = Q' = \operatorname{Rot}(e_3, 2\pi/3)$이면 $\sigma_{\mathrm{rot}}(Q) = \cos\frac{\pi}{3}\,\mathbf{1} + \sin\frac{\pi}{3}\,\mathbf{k}$이고 그 제곱의 스칼라부는 $\cos\frac{2\pi}{3} = -\frac{1}{2}$로 음수입니다. $QQ' = \operatorname{Rot}(e_3, 4\pi/3)$의 대각합은 $1 + 2\cos\frac{4\pi}{3} = 0$이므로 $QQ' \in \mathcal{U}$이고, $\sigma_{\mathrm{rot}}(QQ')$은 스칼라부가 양수여야 하므로 그 제곱에 $-1$을 곱한 것입니다. 두 값이 모두 뜻이 있을 때 같거나 부호만 다르다는 것은 (3)에서 나옵니다.
:::
