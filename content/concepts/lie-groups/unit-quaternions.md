---
title: 단위 사원수와 SU(2)
title_en: Unit Quaternions and SU(2)
aliases: [단위 사원수, 단위 사원수의 군, unit quaternion, Sp(1), three-sphere as a group]
kind: proposition
field: lie-groups
msc: ["22E15", "11R52"]
level: undergrad
summary: 절댓값이 1 인 사원수 전체의 집합은 특수 유니터리 군 SU(2)와 같은 집합이다. 실수 네 개로 적으면 SU(2)는 ℝ⁴ 의 단위구면과 위상동형이다. 제곱하여 단위원이 되는 원소는 둘뿐이고, 모든 원소는 각 하나와 단위벡터 하나로 적을 수 있다.
requires: [quaternion, special-unitary-group, matrix-space-metric, real-function-space, standard-inner-product, norm-in-inner-product-space, unit-sphere-in-rn, euclidean-metric-on-rn, lipschitz-map, continuity-of-maps-into-rn, composition-of-continuous-maps, homeomorphism, modulus-of-complex-number, cosine-and-sine, inverse-cosine, definition-of-pi, trigonometric-addition-formulas, derivatives-of-cosine-and-sine, continuity-agrees-with-analysis, group-homomorphism, order-of-an-element]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "6.2절 Quaternions, Proposition 6.7 과 그 증명, Corollary 6.8 과 그 뒤의 문장, p.38"
    checked: original
    note: "Proposition 6.7 은 단위 사원수의 군이 SU(2) 와 리 군으로서 동형이라는 것이고, 증명은 사원수를 z₁ + j z₂ 로 적어 왼쪽 곱을 2 × 2 복소 행렬로 옮긴다. 이 사이트는 사원수를 처음부터 행렬로 정했으므로 (1)은 동형이 아니라 같은 집합이라는 진술이다. 출처의 행렬은 둘째 행의 첫 성분이 z₂ 인 꼴이고 이 사이트의 행렬은 첫째 행의 둘째 성분이 β 인 꼴이다. 증명 뒤의 문장이 SU(2) 와 S³ 이 다양체로서 같다고 적는다. (2)에 있는 것이다. Corollary 6.8 뒤에는 사원수를 절댓값과 단위 사원수로 나누는 것이 복소수의 극형식에 대응한다는 말이 있다."
  - ref: krishnaswami-sachdev-quaternions
    loc: "1절 Introduction, Box 1, p.4; 2절, 식 (12)와 그 뒤의 문단, p.5; 3절, 식 (15)와 각주 10, p.6; 식 (16) 다음의 문단, p.7"
    checked: original
    note: "식 (12) 뒤의 문단은 단위 사원수의 상이 SU(2) 이고 단위 사원수가 ℝ⁴ 의 3차원 구면을 이룬다고 적는다. (1), (2)에 있는 것이다. p.7 은 단위 사원수 전체가 곱과 역원에 닫혀 있고 SU(2) 와 동형인 군을 이룬다고 적는다. 식 (15)는 단위 사원수를 cos(θ/2) e + sin(θ/2) n̂ 꼴로 적는다. (4)의 φ 를 θ/2 로 둔 것이다. 각주 10 은 이것을 지수급수로 얻는다. 이 항목은 지수를 쓰지 않는다. (3)의 뒷부분에 있는, 단위벡터의 순허수 사원수의 제곱이 −𝟏 이라는 것이 Box 1 에 있다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
사원수 $\mathbf{H}$, 단위 $\mathbf{1}, \mathbf{i}, \mathbf{j}, \mathbf{k}$, $\widehat{v}$, 스칼라부와 벡터부, 켤레 $q^*$, 절댓값 $|q|$는 [[quaternion|사원수]]의 것이고, $\operatorname{SU}(2)$는 [[special-unitary-group|유니터리 군과 특수 유니터리 군]], 노름 $\lVert \cdot \rVert_F$와 $\operatorname{SU}(2)$의 거리·위상은 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 것이다. $\mathbb{S}^3 \subseteq \mathbb{R}^4$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]이다. $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]], $\arccos$는 [[inverse-cosine|아크코사인]], $\pi$는 [[definition-of-pi|원주율]]이다. $|q| = 1$인 사원수 $q$를 **단위 사원수**(unit quaternion)라 한다.

1. (같은 집합) 단위 사원수 전체의 집합은 $\operatorname{SU}(2)$이다. $q = t\mathbf{1} + \widehat{v} \in \operatorname{SU}(2)$이면 $t^2 + \lVert v \rVert^2 = 1$이고 $q^{-1} = q^* = t\mathbf{1} - \widehat{v}$이며, $-q \in \operatorname{SU}(2)$이고 $-q \ne q$이다.
2. (3차원 구면) $x \in \mathbb{S}^3$에서의 값이
   $$
   \begin{aligned}
   \vartheta(x) &= x_1\mathbf{1} + x_2\mathbf{i} \\
   &\quad + x_3\mathbf{j} + x_4\mathbf{k}
   \end{aligned}
   $$
   인 함수 $\vartheta : \mathbb{S}^3 \to \operatorname{SU}(2)$는 [[homeomorphism|위상동형사상]]이다. 모든 $x, y \in \mathbb{S}^3$에서 $\lVert \vartheta(x) - \vartheta(y) \rVert_F = \sqrt{2}\,\lVert x - y \rVert$이고 $\vartheta(-x) = -\vartheta(x)$이다. $q$에서의 값이 $q$의 스칼라부인 함수와 벡터부의 $k$번째 값($k \in \{1, 2, 3\}$)인 함수 $\operatorname{SU}(2) \to \mathbb{R}$는 모두 연속이다.
3. (제곱) $q \in \mathbf{H}$의 스칼라부가 $t$이면 $q^2 = 2tq - |q|^2\mathbf{1}$이다. $q \in \operatorname{SU}(2)$라 하자.
   - (i) $q^2 = \mathbf{1}$인 것은 정확히 $q = \mathbf{1}$이거나 $q = -\mathbf{1}$일 때이다. 따라서 군 $\operatorname{SU}(2)$에서 위수가 $2$인 원소는 $-\mathbf{1}$ 하나뿐이다.
   - (ii) $q^2 = -\mathbf{1}$인 것은 정확히 $t = 0$일 때, 곧 $\mathbb{R}^3$의 단위벡터 $u$에 대하여 $q = \widehat{u}$일 때이다.
4. (각과 단위벡터) $u \in \mathbb{R}^3$이 단위벡터이고 $\varphi$가 실수이면 $(\cos\varphi)\mathbf{1} + (\sin\varphi)\widehat{u} \in \operatorname{SU}(2)$이다. 거꾸로 $q \in \operatorname{SU}(2)$이고 스칼라부가 $t$이면, $\varphi = \arccos t$에 대하여
   $$
   q = (\cos\varphi)\mathbf{1} + (\sin\varphi)\widehat{u}
   $$
   인 단위벡터 $u$가 있다. $0 \le \varphi \le \pi$인 $\varphi$ 가운데 이 꼴을 주는 것은 $\arccos t$뿐이다. $q \ne \mathbf{1}$이고 $q \ne -\mathbf{1}$이면 $0 < \arccos t < \pi$이고, 이 $\varphi$에 대한 $u$도 하나뿐이며 벡터부 $v$의 정규화 $\lVert v \rVert^{-1}v$이다.
5. (한 방향의 원) $u \in \mathbb{R}^3$이 단위벡터라 하자. 실수 $\varphi$에서의 값이 $(\cos\varphi)\mathbf{1} + (\sin\varphi)\widehat{u}$인 함수 $\mathbb{R} \to \operatorname{SU}(2)$는 연속이고, 덧셈군 $\mathbb{R}$에서 $\operatorname{SU}(2)$로의 [[group-homomorphism|군 준동형]]이다. 곧
   $$
   \begin{aligned}
   &\bigl((\cos\varphi)\mathbf{1} + (\sin\varphi)\widehat{u}\bigr) \\
   &\ \cdot \bigl((\cos\varphi')\mathbf{1} + (\sin\varphi')\widehat{u}\bigr) \\
   &= \cos(\varphi + \varphi')\mathbf{1} \\
   &\quad + \sin(\varphi + \varphi')\widehat{u}
   \end{aligned}
   $$
   이다.
:::

:::english
Quaternions $\mathbf{H}$, the units $\mathbf{1}, \mathbf{i}, \mathbf{j}, \mathbf{k}$, $\widehat{v}$, scalar and vector parts, the conjugate $q^*$ and the absolute value $|q|$ are those of the entry on quaternions; $\operatorname{SU}(2)$ is the special unitary group, and the norm $\lVert \cdot \rVert_F$ and the metric and topology of $\operatorname{SU}(2)$ are those of the matrix space. $\mathbb{S}^3 \subseteq \mathbb{R}^4$ is the unit sphere. $\cos$, $\sin$, $\arccos$ and $\pi$ are as usual. A quaternion $q$ with $|q| = 1$ is called a **unit quaternion**.

1. (The same set) The set of all unit quaternions is $\operatorname{SU}(2)$. If $q = t\mathbf{1} + \widehat{v} \in \operatorname{SU}(2)$, then $t^2 + \lVert v \rVert^2 = 1$ and $q^{-1} = q^* = t\mathbf{1} - \widehat{v}$; moreover $-q \in \operatorname{SU}(2)$ and $-q \ne q$.
2. (The three-sphere) The function $\vartheta : \mathbb{S}^3 \to \operatorname{SU}(2)$ whose value at $x$ is $\vartheta(x) = x_1\mathbf{1} + x_2\mathbf{i} + x_3\mathbf{j} + x_4\mathbf{k}$ is a homeomorphism. For all $x, y \in \mathbb{S}^3$, $\lVert \vartheta(x) - \vartheta(y) \rVert_F = \sqrt{2}\,\lVert x - y \rVert$ and $\vartheta(-x) = -\vartheta(x)$. The functions $\operatorname{SU}(2) \to \mathbb{R}$ whose values at $q$ are the scalar part of $q$ and the $k$-th value of its vector part ($k \in \{1, 2, 3\}$) are all continuous.
3. (Squares) If $q \in \mathbf{H}$ has scalar part $t$, then $q^2 = 2tq - |q|^2\mathbf{1}$. Let $q \in \operatorname{SU}(2)$.
   - (i) $q^2 = \mathbf{1}$ exactly when $q = \mathbf{1}$ or $q = -\mathbf{1}$. Hence $-\mathbf{1}$ is the only element of order $2$ in the group $\operatorname{SU}(2)$.
   - (ii) $q^2 = -\mathbf{1}$ exactly when $t = 0$, that is, when $q = \widehat{u}$ for a unit vector $u$ of $\mathbb{R}^3$.
4. (An angle and a unit vector) If $u \in \mathbb{R}^3$ is a unit vector and $\varphi$ is real, then $(\cos\varphi)\mathbf{1} + (\sin\varphi)\widehat{u} \in \operatorname{SU}(2)$. Conversely, if $q \in \operatorname{SU}(2)$ has scalar part $t$, then for $\varphi = \arccos t$ there is a unit vector $u$ with $q = (\cos\varphi)\mathbf{1} + (\sin\varphi)\widehat{u}$. Among the $\varphi$ with $0 \le \varphi \le \pi$, only $\arccos t$ gives this form. If $q \ne \mathbf{1}$ and $q \ne -\mathbf{1}$, then $0 < \arccos t < \pi$, and for this $\varphi$ the vector $u$ is also unique, namely the normalization $\lVert v \rVert^{-1}v$ of the vector part $v$.
5. (The circle in one direction) Let $u \in \mathbb{R}^3$ be a unit vector. The function $\mathbb{R} \to \operatorname{SU}(2)$ whose value at $\varphi$ is $(\cos\varphi)\mathbf{1} + (\sin\varphi)\widehat{u}$ is continuous and is a group homomorphism from the additive group $\mathbb{R}$ to $\operatorname{SU}(2)$; that is,
   $$
   \begin{aligned}
   &\bigl((\cos\varphi)\mathbf{1} + (\sin\varphi)\widehat{u}\bigr) \\
   &\ \cdot \bigl((\cos\varphi')\mathbf{1} + (\sin\varphi')\widehat{u}\bigr) \\
   &= \cos(\varphi + \varphi')\mathbf{1} \\
   &\quad + \sin(\varphi + \varphi')\widehat{u}.
   \end{aligned}
   $$
:::

## 직관

절댓값이 $1$인 복소수는 원을 이루고, 곱하면 각이 더해집니다. 절댓값이 $1$인 사원수도 곱에 닫혀 있습니다. $|pq| = |p|\,|q|$이기 때문입니다. 이번에는 실수 네 개의 제곱의 합이 $1$이므로 원 대신 4차원 공간의 구면 $\mathbb{S}^3$이 나옵니다. (2)는 이 구면이 군 $\operatorname{SU}(2)$를 구멍도 겹침도 없이 덮는다는 말입니다.

(4)는 이 구면의 점을 읽는 법입니다. $\mathbf{1}$에서 얼마나 떨어졌는지를 각 $\varphi$가, 어느 쪽으로 떨어졌는지를 단위벡터 $u$가 알려 줍니다. $\varphi = 0$은 $\mathbf{1}$이고 $\varphi = \pi$는 반대쪽 점 $-\mathbf{1}$입니다. 두 점에서는 방향이 의미를 잃어 어느 $u$를 써도 됩니다. 지구의 북극과 남극에서 경도가 정해지지 않는 것과 같습니다.

$u$를 하나 정해 두고 $\varphi$만 바꾸면 (5)의 원이 생기고, 그 위의 곱은 복소수의 원 $\mathbb{T}$에서처럼 각의 덧셈입니다. 방향이 다른 두 원 사이의 곱은 순서를 탑니다.

## 증명

:::idea
사원수의 정의와 $\operatorname{SU}(2)$의 원소의 꼴이 같은 행렬이므로 (1)은 두 조건을 맞춰 보는 일이다. (2)는 사원수의 거리가 실수 네 개의 유클리드 거리의 $\sqrt{2}$배라는 것에서 나온다. (3)–(5)는 곱의 식을 쓴다.
:::

:::hint
$\operatorname{SU}(2)$의 원소의 꼴을 $\alpha$, $\beta$로 적은 것과 사원수의 정의를 나란히 놓아 보라.
:::

:::hint
$q = t\mathbf{1} + \widehat{v}$를 제곱해 스칼라부와 벡터부를 따로 보라. $t^2 + \lVert v \rVert^2 = 1$과 함께 쓰면 $q^2 = \mathbf{1}$의 해가 정해진다.
:::

:::hint
(4)에서는 $a = t$, $b = \lVert v \rVert$로 두면 $a^2 + b^2 = 1$이고 $0 \le b$이다.
:::

:::proof
"사원수의 ($n$)"은 [[quaternion|사원수]]의 번호이다.

**(1)의 증명.** [[special-unitary-group|유니터리 군과 특수 유니터리 군]]의 (4)에 의해 $\operatorname{SU}(2)$는 사원수 가운데 $|\alpha|^2 + |\beta|^2 = 1$인 것 전체이다. 사원수의 (1)과 (5)에 의해 $|\alpha|^2 + |\beta|^2 = t^2 + \lVert v \rVert^2 = |q|^2$이고 $0 \le |q|$이므로 이 조건은 $|q| = 1$과 같다. 역원은 사원수의 (6)이다. $|-q| = |q| = 1$이고, $-q = q$이면 $q$가 영행렬이 되어 $|q| = 1$과 어긋난다.

**(2)의 증명.** $x \in \mathbb{R}^4$이면 사원수 $x_1\mathbf{1} + x_2\mathbf{i} + x_3\mathbf{j} + x_4\mathbf{k}$의 절댓값은 $\lVert x \rVert$이다. 사원수의 (1)에 의해 사원수마다 이런 $x$가 정확히 하나 있으므로, (1)에 의해 $\vartheta$는 전단사이다. $\vartheta(x) - \vartheta(y)$는 $x - y$에 대응하는 사원수이므로 사원수의 (5)의 (iii)에 의해 $\lVert \vartheta(x) - \vartheta(y) \rVert_F = \sqrt{2}\,\lVert x - y \rVert$이다. 따라서 $\vartheta$와 그 역함수는 [[lipschitz-map|립시츠 사상]]이고 연속이다. $\vartheta(-x) = -\vartheta(x)$는 정의에서 나온다. 스칼라부와 벡터부의 값은 $\vartheta^{-1}(q)$의 네 값이므로, $\vartheta^{-1}$과 좌표 함수([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i))의 합성으로서 연속이다.

**(3)의 증명.** $q = t\mathbf{1} + \widehat{v}$이면 $v \times v = 0$이므로 사원수의 (4)에 의해
$$
q^2 = (t^2 - \lVert v \rVert^2)\mathbf{1} + 2t\widehat{v}
$$
이다. $2tq - |q|^2\mathbf{1} = (2t^2 - t^2 - \lVert v \rVert^2)\mathbf{1} + 2t\widehat{v}$이므로 두 값은 같다. 이제 $t^2 + \lVert v \rVert^2 = 1$이라 하자.
(i) $q^2 = \mathbf{1}$이면 스칼라부에서 $t^2 - \lVert v \rVert^2 = 1$이다. 두 식을 빼면 $2\lVert v \rVert^2 = 0$이므로 $v = 0$이고 $t^2 = 1$이다. 거꾸로 $\mathbf{1}$과 $-\mathbf{1}$의 제곱은 $\mathbf{1}$이다. 위수가 $2$인 원소는 제곱이 $\mathbf{1}$이고 $\mathbf{1}$이 아닌 원소이다([[order-of-an-element|원소의 위수]]).
(ii) $q^2 = -\mathbf{1}$이면 $t^2 - \lVert v \rVert^2 = -1$이고, 더하면 $2t^2 = 0$이므로 $t = 0$이다. 거꾸로 $t = 0$이면 $\lVert v \rVert = 1$이고 위의 식에 의해 $q^2 = -\mathbf{1}$이다. $t = 0$인 것은 $q = \widehat{v}$라는 것이고 이때 $v$는 단위벡터이다.

**(4)의 증명.** $(\cos\varphi)^2 + (\sin\varphi)^2\lVert u \rVert^2 = 1$이므로 첫 문장이 나온다. $q = t\mathbf{1} + \widehat{v} \in \operatorname{SU}(2)$라 하자. $t^2 + \lVert v \rVert^2 = 1$이고 $0 \le \lVert v \rVert$이므로 [[inverse-cosine|아크코사인]]의 (4)의 (ii)에 의해 $\varphi = \arccos t$는 $\cos\varphi = t$이고 $\sin\varphi = \lVert v \rVert$이다. $v \ne 0$이면 $u = \lVert v \rVert^{-1}v$는 단위벡터이고 $(\sin\varphi)u = v$이다. $v = 0$이면 $\sin\varphi = 0$이므로 아무 단위벡터 $u$나, 예컨대 $e_1$을 쓰면 된다.
$0 \le \varphi \le \pi$이고 $q = (\cos\varphi)\mathbf{1} + (\sin\varphi)\widehat{u}$이면 스칼라부가 하나로 정해지므로 $\cos\varphi = t$, 곧 $\varphi = \arccos t$이다. $q$가 $\mathbf{1}$도 $-\mathbf{1}$도 아니면 $v \ne 0$이다($v = 0$이면 $t^2 = 1$이다). 그러면 $\sin\varphi = \lVert v \rVert > 0$이므로 $\varphi$는 $0$도 $\pi$도 아니고, 벡터부에서 $(\sin\varphi)u = v$이므로 $u = \lVert v \rVert^{-1}v$이다.

**(5)의 증명.** $\langle u, u \rangle = 1$이고 $u \times u = 0$이므로 사원수의 (4)에 의해 왼쪽 곱의 스칼라부는 $\cos\varphi\cos\varphi' - \sin\varphi\sin\varphi'$, 벡터부는 $(\cos\varphi\sin\varphi' + \sin\varphi\cos\varphi')u$이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)을 쓴다. 이 함수는 $\varphi$에서의 값이 $(\cos\varphi, u_1\sin\varphi, u_2\sin\varphi, u_3\sin\varphi)$인 함수 $\mathbb{R} \to \mathbb{S}^3$과 $\vartheta$의 합성이다. $\cos$, $\sin$이 연속이므로([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1), [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)) 앞의 함수는 ℝᵐ 값 함수의 연속의 (1), (2)에 의해 연속이고, 합성도 연속이다.
:::

## 예시와 반례

:::example[각과 단위벡터로 적은 단위 사원수]
$q = \frac{1}{2}(\mathbf{1} + \mathbf{i} + \mathbf{j} + \mathbf{k})$는 네 제곱의 합이 $4 \cdot \frac{1}{4} = 1$이므로 $\operatorname{SU}(2)$의 원소입니다. 스칼라부가 $\frac{1}{2}$이므로 $\varphi = \pi/3$이고, 벡터부의 길이는 $\frac{\sqrt{3}}{2} = \sin(\pi/3)$입니다. 따라서
$$
\begin{aligned}
q &= \cos\frac{\pi}{3}\,\mathbf{1} + \sin\frac{\pi}{3}\,\widehat{u}, \\
u &= \frac{1}{\sqrt{3}}(1, 1, 1)
\end{aligned}
$$
입니다. (5)를 쓰면 거듭제곱이 쉬워집니다. $q^3$은 각이 $\pi$이므로 $-\mathbf{1}$이고, $q^6 = \mathbf{1}$입니다.
:::

:::counterexample[단위 사원수 둘의 합]
$\operatorname{SU}(2)$는 곱에는 닫혀 있지만 합에는 닫혀 있지 않습니다. $|\mathbf{1} + \mathbf{i}| = \sqrt{2}$이고, $\mathbf{1} + (-\mathbf{1})$은 영행렬입니다. 구면 위의 두 점을 더하면 대개 구면을 벗어나는 것과 같습니다.
:::

:::counterexample[단위 사원수가 아닌 유니터리 행렬]
$i\mathbf{1}$은 유니터리 행렬이고 제곱이 $-\mathbf{1}$이지만 사원수가 아니고 $\operatorname{SU}(2)$에도 들지 않습니다. $\operatorname{diag}(1, -1)$은 유니터리 행렬이고 제곱이 $\mathbf{1}$이며 $\mathbf{1}$도 $-\mathbf{1}$도 아닙니다. 그래서 (3)의 (i)은 $\operatorname{SU}(2)$를 $\operatorname{U}(2)$로 바꾸면 성립하지 않습니다.
:::

## 확인 질문

:::check[(4)의 꼴로 적은 $q$에서 $q^{-1}$과 $-q$를 같은 꼴로 적으면?]
$q = (\cos\varphi)\mathbf{1} + (\sin\varphi)\widehat{u}$이면 $q^{-1} = (\cos\varphi)\mathbf{1} - (\sin\varphi)\widehat{u}$입니다. 각을 $-\varphi$로 바꾸거나, 각은 두고 $u$를 $-u$로 바꾼 것입니다. $-q$는 $\cos(\varphi + \pi) = -\cos\varphi$, $\sin(\varphi + \pi) = -\sin\varphi$이므로 각에 $\pi$를 더한 것입니다. 각을 $0$과 $\pi$ 사이에 두려면 $-q = \cos(\pi - \varphi)\mathbf{1} + \sin(\pi - \varphi)(-u)^{\wedge}$로 적습니다.
:::

:::check[$\operatorname{SU}(2)$에서 $q^4 = \mathbf{1}$인 원소는 무엇인가?]
$q^4 = (q^2)^2 = \mathbf{1}$이므로 (3)의 (i)을 $q^2$에 쓰면 $q^2 = \mathbf{1}$이거나 $q^2 = -\mathbf{1}$입니다. 앞의 경우는 $\mathbf{1}$과 $-\mathbf{1}$이고, 뒤의 경우는 (ii)에 의해 단위벡터 $u$에 대한 $\widehat{u}$ 전체입니다. 그래서 위수가 $4$인 원소는 무한히 많고, 구면 $\mathbb{S}^3$ 안에서 $x_1 = 0$인 부분을 이룹니다.
:::
