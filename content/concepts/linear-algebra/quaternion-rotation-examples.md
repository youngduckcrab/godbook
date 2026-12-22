---
title: 사원수로 회전 합성하기
title_en: Composing Rotations with Quaternions
aliases: [사원수로 회전 계산하기, 회전의 합성, 회전행렬을 사원수로 바꾸기, composition of rotations by quaternions, rotation matrix to quaternion]
kind: method
field: linear-algebra
msc: ["15B10", "15-01"]
level: undergrad
summary: 두 회전을 이어 한 것의 축과 각을 구하는 방법이다. 회전마다 반각의 단위 사원수를 적고, 나중에 하는 회전의 사원수를 왼쪽에 곱한 다음, 곱의 스칼라부에서 각을, 벡터부에서 축을 읽는다. 회전이 행렬로 주어지면 대각합과 반대칭 부분에서 사원수를 얻는다.
requires: [quaternion, unit-quaternions, conjugation-by-unit-quaternions, su2-to-so3, rotation-group, rotation-about-an-axis, euler-rotation-theorem, cross-product, standard-inner-product, matrix-product, transpose, trace, inverse-cosine, trigonometric-values-and-pi-estimates]
sources:
  - ref: krishnaswami-sachdev-quaternions
    loc: "1절 Introduction, 식 (5), p.3; 3절 Quaternions and rotations, 식 (13), (15), (16), pp.6–7"
    checked: original
    note: "틀은 식 (5)의 곱, 식 (15)의 반각 꼴, 켤레 작용이 준동형이라는 것(p.7)을 차례로 쓴 것이다. 틀 (3)의 식은 식 (5)에 식 (15)의 꼴 둘을 넣은 것이다."
  - ref: hall-groups-and-representations
    loc: "5장, Lemma 5.32 와 그 뒤의 문단, p.90"
    checked: original
    note: "출처는 회전 R 마다 그리로 가는 SU(2) 의 원소가 U 와 −U 한 쌍이라고 적는다. 틀 (2)에서 두 사원수 가운데 어느 것을 골라도 되는 까닭이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
사원수와 $\mathbf{1}, \mathbf{i}, \mathbf{j}, \mathbf{k}$, $\widehat{v}$는 [[quaternion|사원수]], $\operatorname{Rot}(u, \theta)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]], $\Phi_{\mathrm{rot}}$는 [[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]], $\arccos$는 [[inverse-cosine|아크코사인]]의 것이다. $u$, $u'$이 $\mathbb{R}^3$의 단위벡터이고 $\theta$, $\theta'$이 실수라 하자. 먼저 $\operatorname{Rot}(u, \theta)$를 하고 이어서 $\operatorname{Rot}(u', \theta')$을 한 것, 곧 행렬의 곱 $\operatorname{Rot}(u', \theta')\operatorname{Rot}(u, \theta)$의 축과 각을 구하는 틀은 다음과 같다.

1. (반각의 사원수) $c = \cos\frac{\theta}{2}$, $s = \sin\frac{\theta}{2}$, $c' = \cos\frac{\theta'}{2}$, $s' = \sin\frac{\theta'}{2}$으로 두고 $q = c\mathbf{1} + s\widehat{u}$, $p = c'\mathbf{1} + s'\widehat{u'}$을 적는다.
2. (행렬로 주어진 회전) 회전이 행렬 $Q \in \operatorname{SO}(3)$으로 주어졌으면 $\Phi_{\mathrm{rot}}(q) = Q$인 단위 사원수 $q$를 하나 구해 쓴다.
   - (i) $\operatorname{tr} Q > -1$이면 $t = \frac{1}{2}\sqrt{1 + \operatorname{tr} Q}$로 두고
     $$
     \begin{aligned}
     w &= \tfrac{1}{4t}\bigl(Q_{3,2} - Q_{2,3}, \\
     &\qquad Q_{1,3} - Q_{3,1}, \\
     &\qquad Q_{2,1} - Q_{1,2}\bigr)
     \end{aligned}
     $$
     로 두어 $q = t\mathbf{1} + \widehat{w}$를 쓴다.
   - (ii) $\operatorname{tr} Q = -1$이면 $Q + I_3$의 영벡터가 아닌 열 하나를 그 노름으로 나눈 단위벡터 $u$를 잡아 $q = \widehat{u}$를 쓴다.
3. (곱) 나중에 하는 회전의 사원수를 왼쪽에 두고 곱한다.
   $$
   \begin{aligned}
   pq &= \bigl(c'c - s's\langle u', u \rangle\bigr)\mathbf{1} \\
   &\quad + \bigl(c's\,u + s'c\,u' \\
   &\qquad + s's\,(u' \times u)\bigr)^{\wedge}
   \end{aligned}
   $$
   이다.
4. (읽기) $pq = t\mathbf{1} + \widehat{w}$라 하자. $w = 0$이면 합성은 $I_3$이다. $w \ne 0$이면 합성은 축이 $\lVert w \rVert^{-1}w$이고 각이 $2\arccos t$인 회전이다. $t < 0$이면 $pq$ 대신 $-pq$를 읽어 각을 $\pi$보다 작게 할 수 있다.
:::

:::english
Quaternions and $\mathbf{1}, \mathbf{i}, \mathbf{j}, \mathbf{k}$, $\widehat{v}$, the rotation $\operatorname{Rot}(u, \theta)$, the map $\Phi_{\mathrm{rot}}$ and $\arccos$ are those of the corresponding entries. Let $u$, $u'$ be unit vectors of $\mathbb{R}^3$ and $\theta$, $\theta'$ real numbers. The following procedure finds the axis and angle of $\operatorname{Rot}(u, \theta)$ followed by $\operatorname{Rot}(u', \theta')$, that is, of the matrix product $\operatorname{Rot}(u', \theta')\operatorname{Rot}(u, \theta)$.

1. (Half-angle quaternions) Put $c = \cos\frac{\theta}{2}$, $s = \sin\frac{\theta}{2}$, $c' = \cos\frac{\theta'}{2}$, $s' = \sin\frac{\theta'}{2}$ and write $q = c\mathbf{1} + s\widehat{u}$, $p = c'\mathbf{1} + s'\widehat{u'}$.
2. (A rotation given by a matrix) If a rotation is given as a matrix $Q \in \operatorname{SO}(3)$, find and use one unit quaternion $q$ with $\Phi_{\mathrm{rot}}(q) = Q$.
   - (i) If $\operatorname{tr} Q > -1$, put $t = \frac{1}{2}\sqrt{1 + \operatorname{tr} Q}$ and
     $$
     \begin{aligned}
     w &= \tfrac{1}{4t}\bigl(Q_{3,2} - Q_{2,3}, \\
     &\qquad Q_{1,3} - Q_{3,1}, \\
     &\qquad Q_{2,1} - Q_{1,2}\bigr),
     \end{aligned}
     $$
     and use $q = t\mathbf{1} + \widehat{w}$.
   - (ii) If $\operatorname{tr} Q = -1$, take a nonzero column of $Q + I_3$, divide it by its norm to get a unit vector $u$, and use $q = \widehat{u}$.
3. (Product) Multiply with the quaternion of the later rotation on the left:
   $$
   \begin{aligned}
   pq &= \bigl(c'c - s's\langle u', u \rangle\bigr)\mathbf{1} \\
   &\quad + \bigl(c's\,u + s'c\,u' \\
   &\qquad + s's\,(u' \times u)\bigr)^{\wedge}.
   \end{aligned}
   $$
4. (Reading) Let $pq = t\mathbf{1} + \widehat{w}$. If $w = 0$, the composite is $I_3$. If $w \ne 0$, the composite is the rotation with axis $\lVert w \rVert^{-1}w$ and angle $2\arccos t$. If $t < 0$, one may read $-pq$ instead of $pq$ to make the angle less than $\pi$.
:::

## 직관

같은 축의 두 회전을 이어 하면 각을 더하면 됩니다. 축이 다르면 새 축이 어디인지 눈으로 알기 어렵습니다. 행렬로 하면 $3 \times 3$ 행렬 둘을 곱하고, 고정되는 벡터를 찾으려고 연립방정식을 풀고, 대각합에서 각을 구하고, 축의 두 방향 가운데 하나를 골라야 합니다.

사원수로 하면 수 네 개짜리 곱셈 한 번으로 끝나고, 축과 각이 곱에 그대로 적혀 있습니다. 대신 두 가지를 조심해야 합니다. 각은 절반으로 넣고 두 배로 읽습니다. 그리고 나중에 하는 회전이 왼쪽에 옵니다. 행렬의 곱과 같은 순서입니다.

곱의 벡터부에 있는 $u' \times u$는 두 축 모두와 직교하는 방향입니다. 순서를 바꾸면 이 항의 부호만 바뀝니다. 그래서 $s's\,(u' \times u)$가 영벡터가 아니면 두 순서의 곱은 스칼라부는 같고 벡터부가 다릅니다. 합성한 두 회전은 각의 크기는 같지만 축이 되는 단위벡터가 다릅니다.

## 왜 올바른가

[[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 (1)에 의해 $\Phi_{\mathrm{rot}}(q) = \operatorname{Rot}(u, \theta)$이고 $\Phi_{\mathrm{rot}}(p) = \operatorname{Rot}(u', \theta')$이다. $\Phi_{\mathrm{rot}}$는 준동형이므로([[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]]의 (3)) $\Phi_{\mathrm{rot}}(pq)$가 구하는 합성이다. (3)의 식은 [[quaternion|사원수]]의 (4)에 $p$와 $q$의 스칼라부와 벡터부를 넣은 것이다.

(4)에서 $w = 0$이면 $pq$는 $\mathbf{1}$이거나 $-\mathbf{1}$이고 둘 다 $I_3$으로 간다. $w \ne 0$이면 두 겹 준동형의 (5)를 쓴다. $-pq$도 같은 회전으로 가고 스칼라부가 $-t > 0$이므로, [[inverse-cosine|아크코사인]]의 (5)에 의해 각 $2\arccos(-t)$는 $\pi$보다 작다.

(2)의 (i)은 두 겹 준동형의 (6)의 (ii)이다. (ii)를 확인하자. 전사이므로 $\Phi_{\mathrm{rot}}(q) = Q$인 $q = t\mathbf{1} + \widehat{w}$가 있고, 켤레 작용의 (2)의 (iii)에 의해 $4t^2 - 1 = \operatorname{tr} Q = -1$이므로 $t = 0$이고 $\lVert w \rVert = 1$이다. 켤레 작용의 (2)의 (i)에 의해 $Q = -I_3 + 2ww^T$, 곧 $Q + I_3 = 2ww^T$이다. 이 행렬의 $k$번째 열은 $2w_k w$이고, $w \ne 0$이므로 영벡터가 아닌 열이 있다. 그런 열을 그 노름으로 나누면 $w$이거나 $-w$이고, $\widehat{w}$와 $-\widehat{w}$는 모두 $Q$로 간다. (2)에서 어느 사원수를 고르든 합성의 결과는 같다. $q$나 $p$의 부호를 바꾸면 $pq$의 부호가 바뀔 뿐이기 때문이다.

## 예시와 반례

:::example[두 직각 회전]
먼저 $e_1$ 둘레로 $90°$, 이어서 $e_3$ 둘레로 $90°$ 돕시다. $q = \frac{1}{\sqrt{2}}(\mathbf{1} + \mathbf{i})$, $p = \frac{1}{\sqrt{2}}(\mathbf{1} + \mathbf{k})$이므로
$$
\begin{aligned}
pq &= \tfrac{1}{2}(\mathbf{1} + \mathbf{i} + \mathbf{k} + \mathbf{k}\mathbf{i}) \\
&= \tfrac{1}{2}(\mathbf{1} + \mathbf{i} + \mathbf{j} + \mathbf{k})
\end{aligned}
$$
입니다. 스칼라부가 $\frac{1}{2}$이므로 각은 $2 \cdot \frac{\pi}{3} = 120°$이고 축은 $\frac{1}{\sqrt{3}}(1, 1, 1)$입니다. [[rotation-about-an-axis|축과 각으로 정한 회전]]의 예에 나온, $e_1$을 $e_2$로, $e_2$를 $e_3$으로, $e_3$을 $e_1$로 보내는 회전입니다.

순서를 바꾸면 $\mathbf{k}\mathbf{i} = \mathbf{j}$ 대신 $\mathbf{i}\mathbf{k} = -\mathbf{j}$가 나와
$$
qp = \tfrac{1}{2}(\mathbf{1} + \mathbf{i} - \mathbf{j} + \mathbf{k})
$$
입니다. 각은 같지만 축은 $\frac{1}{\sqrt{3}}(1, -1, 1)$입니다. [[euler-rotation-theorem|오일러의 회전축 정리]]의 예에서 행렬로 구한 답과 같습니다.
:::

:::example[행렬에서 사원수 읽기]
$$
Q = \frac{1}{25}\begin{pmatrix} -15 & 0 & 20 \\ 16 & -15 & 12 \\ 12 & 20 & 9 \end{pmatrix}
$$
는 $\operatorname{SO}(3)$의 원소입니다. $\operatorname{tr} Q = -\frac{21}{25}$이므로 $t = \frac{1}{2}\sqrt{\frac{4}{25}} = \frac{1}{5}$이고, $\frac{1}{4t} = \frac{5}{4}$입니다. 따라서
$$
\begin{aligned}
w &= \frac{5}{4} \cdot \frac{1}{25}(20 - 12, \\
&\qquad\quad 20 - 12,\ 16 - 0) \\
&= \frac{1}{5}(2, 2, 4)
\end{aligned}
$$
이고 $q = \frac{1}{5}(\mathbf{1} + 2\mathbf{i} + 2\mathbf{j} + 4\mathbf{k})$입니다. $1 + 4 + 4 + 16 = 25$이므로 단위 사원수가 맞습니다. 축은 $\frac{1}{\sqrt{6}}(1, 1, 2)$, 각은 $2\arccos\frac{1}{5}$입니다.
:::

:::example[대각합이 $-1$인 회전]
$$
Q = \frac{1}{9}\begin{pmatrix} -7 & 4 & 4 \\ 4 & -1 & 8 \\ 4 & 8 & -1 \end{pmatrix}
$$
은 대각합이 $-1$입니다. $Q + I_3$의 첫째 열은 $\frac{1}{9}(2, 4, 4)$이고 노름은 $\frac{6}{9}$이므로 $u = \frac{1}{3}(1, 2, 2)$입니다. $q = \frac{1}{3}(\mathbf{i} + 2\mathbf{j} + 2\mathbf{k})$이고 $Q = \operatorname{Rot}(u, \pi)$입니다. 틀 (2)의 (i)을 그대로 쓰면 $t = 0$이 되어 $4t$로 나눌 수 없습니다.
:::

:::counterexample[각을 절반으로 줄이지 않은 계산]
$e_3$ 둘레의 $90°$ 회전에 $\cos 90°\,\mathbf{1} + \sin 90°\,\mathbf{k} = \mathbf{k}$를 쓰면 틀립니다. $\Phi_{\mathrm{rot}}(\mathbf{k})$는 $180°$ 회전입니다. 읽을 때에도 $\arccos t$가 아니라 $2\arccos t$를 써야 합니다.
:::

:::counterexample[두 축과 각을 벡터로 더하기]
각을 길이로 하는 축 방향의 벡터 $\theta u$를 더해 합성을 구할 수 있을 것 같지만 그렇지 않습니다. 위의 첫 예에서 $\frac{\pi}{2}e_1 + \frac{\pi}{2}e_3$은 $(1, 0, 1)$ 방향인데, 두 회전을 어느 순서로 이어 해도 축은 이 방향이 아닙니다. 벡터의 합은 순서를 타지 않으므로, 순서에 따라 달라지는 합성을 나타낼 수 없습니다.
:::

## 확인 질문

:::check[서로 다른 두 축 둘레의 $180°$ 회전을 이어 하면 어떤 회전인가?]
$q = \widehat{u}$, $p = \widehat{u'}$이므로 $pq = -\langle u', u \rangle\mathbf{1} + (u' \times u)^{\wedge}$입니다. 같은 회전을 주는 $-pq = \langle u', u \rangle\mathbf{1} + (u \times u')^{\wedge}$를 읽읍시다. $u$와 $u'$이 이루는 각을 $\alpha$라 하면($0 \le \alpha \le \pi$, $\cos\alpha = \langle u, u' \rangle$) 스칼라부가 $\cos\alpha$이므로 합성은 $u \times u'$ 방향을 축으로 $2\alpha$만큼 도는 회전입니다. 곧 두 축에 모두 직교하는 직선 둘레로, 두 축 사이의 각의 두 배만큼 돕니다. $u' = u$이거나 $u' = -u$이면 $u \times u' = 0$이고 합성은 $I_3$입니다.
:::

:::check[$e_1$, $e_2$, $e_3$ 둘레로 차례로 $180°$씩 돌면?]
나중 것을 왼쪽에 두면 $\mathbf{k}\mathbf{j}\mathbf{i} = (-\mathbf{i})\mathbf{i} = \mathbf{1}$이므로 제자리로 돌아옵니다. 순서를 거꾸로 하면 $\mathbf{i}\mathbf{j}\mathbf{k} = \mathbf{k}\mathbf{k} = -\mathbf{1}$이고, 이것도 $I_3$으로 가므로 역시 제자리입니다. 사원수로는 두 답이 다르지만 회전으로는 같습니다.
:::
