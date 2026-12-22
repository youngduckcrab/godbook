---
title: 사원수
title_en: Quaternions
aliases: [사원수 대수, 해밀턴 사원수, 순허수 사원수, quaternion, Hamilton quaternions, pure quaternion]
kind: definition
field: ring-theory
msc: ["16H05", "11R52"]
level: undergrad
summary: 둘째 행이 첫째 행으로 정해지는 어떤 꼴의 2 × 2 복소 행렬을 사원수라 한다. 사원수는 실수 하나와 ℝ³ 의 벡터 하나로 적을 수 있고, 그 곱은 표준내적과 외적으로 계산된다. 0 이 아닌 사원수는 모두 역원을 갖지만 곱의 순서를 바꿀 수 없어 체가 아니다. 단위 여덟 개는 사원수군과 동형인 군을 이룬다.
requires: [ring, subring, field, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, trace-over-a-field, conjugate-transpose, matrix-space-metric, real-function-space, standard-inner-product, norm-in-inner-product-space, vector-space, subspace, basis, dimension, cross-product, group, order-of-an-element, cyclic-subgroup, group-homomorphism, group-isomorphism, quaternion-group]
sources:
  - ref: judson-abstract-algebra
    loc: "16.1절 Rings, Example 16.7, pp.191–192; 3.2절 Definitions and Examples, Example 3.15, pp.35–36"
    checked: original
    note: "Example 16.7 은 네 행렬 1, i, j, k 의 실수 계수 결합 전체를 H 로 두고, 그것이 이 항목의 정의와 같은 꼴의 2 × 2 행렬 전체와 같다고 적은 뒤 곱의 식과 역원을 계산해 H 가 noncommutative division ring 이라고 한다. (1), (2), (3), (6)과 (4)를 성분으로 적은 것이 여기에 있다. 출처의 i, j, k 는 이 항목의 𝐣, 𝐤, 𝐢 인 행렬이고, 그래서 출처는 α = a + di, β = b + ci 로 적는다. Example 3.15 는 같은 세 행렬을 I, J, K 로 적고 여덟 행렬 ±1, ±I, ±J, ±K 의 군을 the quaternion group 이라 부른다. (7)에 있는 것이다."
  - ref: krishnaswami-sachdev-quaternions
    loc: "1절 Introduction, pp.1–4(식 (3)–(6), (8), Box 1); 2절 Quaternions represented as 2 × 2 matrices, 식 (11), (12), p.5; 3절 Box 2, p.7"
    checked: original
    note: "출처는 사원수를 실수 네 개의 묶음으로 정하고 식 (5)에서 곱을 내적과 외적으로 적으며, 두 사원수가 교환되는 것은 정확히 벡터 부분이 나란할(collinear) 때라고 적는다. (4)에 있는 것이다. 2절의 식 (11), (12)는 사원수를 2 × 2 행렬로 옮기는 사상 F 이고, 그 네 행렬은 이 항목의 𝟏, 𝐢, 𝐣, 𝐤 와 같다. 출처는 이 선택이 유일하지 않다고 적는다. 행렬식이 |q|² 이라는 것도 거기에 있다. 역원의 식은 p.3 에, 켤레와 곱의 켤레, 절댓값의 곱셈 법칙(식 (8))은 p.4 에 있다. (5), (6)에 있는 것이다. Box 1 은 단위벡터에 대응하는 순허수 사원수가 모두 q² + 1 의 근이라고 적는다. 확인 질문 '제곱하여 −𝟏이 되는 사원수는 몇 개인가?' 와 같은 내용이다. Box 2 는 여덟 단위의 군을 quaternion group 이라 부른다. '역사와 맥락' 의 날짜와 다리 이야기는 p.2 에서 인용한 해밀턴의 편지에 있다."
  - ref: etingof-lie-groups
    loc: "6.2절 Quaternions, Definition 6.6 과 그 뒤의 문단, pp.37–38"
    checked: original
    note: "출처는 기저 1, i, j, k 와 곱의 규칙으로 정한 ℝ 위의 대수로 사원수를 정의한다. 규칙은 (3)과 같다. 켤레, |q|², 역원, 곱의 켤레와 절댓값이 (5), (6)에 있는 것이다. H 가 1, i 로 생성되는 ℂ 를 품지만 i 가 중심에 들지 않아 ℂ 위의 대수는 아니라는 말이 p.38 에 있다. (2)의 끝 문장은 이 사이트의 행렬 꼴에서 같은 사정을 적은 것이다. 1, i 로 생성되는 ℂ 는 예시 '사원수 안의 복소수 한 벌' 의 첫 부분환이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
[[matrix-over-a-ring|환 위의 행렬]]의 복소 행렬 $M_{2 \times 2}(\mathbb{C})$에서, 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], 대각합 $\operatorname{tr}$은 [[trace-over-a-field|체 위의 대각합]], 켤레전치 $q^*$는 [[conjugate-transpose|켤레전치]], 노름 $\lVert \cdot \rVert_F$는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 것이다. $i$는 허수단위, $\overline{\alpha}$는 [[complex-conjugate|켤레복소수]]이다. 복소수가 올 자리의 실수는 [[complex-field|복소수체]]의 (3)의 약속대로 읽는다. 특히 실수 $r$과 복소 행렬 $q$에 대하여 $rq$는 복소수 $\iota(r)$의 스칼라배이다. $\mathbb{R}^3$에는 [[standard-inner-product|표준내적]] $\langle v, w \rangle$와 그 [[norm-in-inner-product-space|노름]] $\lVert v \rVert$를 주고, $v \times w$는 [[cross-product|외적]]이다.

**사원수.** 복소수 $\alpha$, $\beta$에 대한 행렬
$$
\begin{pmatrix} \alpha & \beta \\ -\overline{\beta} & \overline{\alpha} \end{pmatrix}
$$
을 **사원수**(quaternion)라 하고, 사원수 전체의 집합을 $\mathbf{H}$로 쓴다. 네 사원수
$$
\begin{aligned}
\mathbf{1} &= \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, & \mathbf{i} &= \begin{pmatrix} i & 0 \\ 0 & -i \end{pmatrix}, \\
\mathbf{j} &= \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}, & \mathbf{k} &= \begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix}
\end{aligned}
$$
를 둔다. $\mathbf{1}$은 단위행렬 $I_2$이다. 굵은 글자 $\mathbf{i}$는 행렬이고 허수단위 $i$와 다르다.

**순허수 사원수.** $v = (v_1, v_2, v_3) \in \mathbb{R}^3$에 대하여
$$
\widehat{v} = v_1 \mathbf{i} + v_2 \mathbf{j} + v_3 \mathbf{k}
$$
로 쓴다. $\mathbf{H}_0 = \{\widehat{v} : v \in \mathbb{R}^3\}$의 원소를 **순허수 사원수**라 한다. 외적처럼 긴 식에는 $(v \times w)^{\wedge}$로 쓴다.

다음이 성립한다. 아래에서 $r$, $s$, $t$는 실수, $v$, $w \in \mathbb{R}^3$이고 $p$, $q \in \mathbf{H}$이다.

1. (실수 하나와 벡터 하나) $q \in \mathbf{H}$마다 $q = t\mathbf{1} + \widehat{v}$인 실수 $t$와 $v \in \mathbb{R}^3$이 정확히 하나씩 있다. $t$를 $q$의 **스칼라부**, $v$를 $q$의 **벡터부**라 한다. 정의의 꼴로는
   $$
   \alpha = t + v_1 i, \qquad \beta = v_2 + v_3 i
   $$
   이고, $\operatorname{tr} q = 2t$이다. 따라서 $\mathbf{H}_0 = \{q \in \mathbf{H} : \operatorname{tr} q = 0\}$이다.
2. (환) $M_{2 \times 2}(\mathbb{C})$는 행렬의 덧셈과 곱셈으로 단위원이 $\mathbf{1}$인 [[ring|환]]이고, $\mathbf{H}$는 $\mathbf{1}$을 품는 그 [[subring|부분환]]이다. $q \in \mathbf{H}$이면 $rq \in \mathbf{H}$이고, $\mathbf{H}$는 이 실수배로 4차원 [[vector-space|벡터공간]]이며 $\mathbf{1}, \mathbf{i}, \mathbf{j}, \mathbf{k}$가 그 기저이다. 복소수배에는 닫혀 있지 않다. 곧 $i\mathbf{1} \notin \mathbf{H}$이다.
3. (단위의 곱)
   $$
   \begin{aligned}
   &\mathbf{i}^2 = \mathbf{j}^2 = \mathbf{k}^2 = -\mathbf{1}, \\
   &\mathbf{i}\mathbf{j} = \mathbf{k} = -\mathbf{j}\mathbf{i}, \\
   &\mathbf{j}\mathbf{k} = \mathbf{i} = -\mathbf{k}\mathbf{j}, \\
   &\mathbf{k}\mathbf{i} = \mathbf{j} = -\mathbf{i}\mathbf{k}
   \end{aligned}
   $$
   이다.
4. (곱의 식) $\widehat{v}\,\widehat{w} = -\langle v, w \rangle \mathbf{1} + (v \times w)^{\wedge}$이고
   $$
   \begin{aligned}
   &(t\mathbf{1} + \widehat{v})(s\mathbf{1} + \widehat{w}) \\
   &\quad = \bigl(ts - \langle v, w \rangle\bigr)\mathbf{1} \\
   &\qquad + (tw + sv + v \times w)^{\wedge}
   \end{aligned}
   $$
   이다. 벡터부가 $v$, $w$인 두 사원수가 곱의 순서를 바꾸어도 같은 것은 정확히 $v \times w = 0$일 때이다. 모든 $p \in \mathbf{H}$에서 $pq = qp$인 $q$는 정확히 $t\mathbf{1}$($t$는 실수)이다.
5. (켤레와 절댓값) $q = t\mathbf{1} + \widehat{v}$이면 켤레전치 $q^* = t\mathbf{1} - \widehat{v}$도 사원수이다. 이것을 $q$의 **켤레**라 하고, 실수 $|q| = \sqrt{t^2 + \lVert v \rVert^2}$을 $q$의 **절댓값**이라 한다.
   - (i) $\det q = |q|^2$이고 $qq^* = q^*q = |q|^2 \mathbf{1}$이다. $|q| = 0$인 것은 정확히 $q$가 영행렬일 때이다.
   - (ii) $(pq)^* = q^* p^*$이고 $|pq| = |p|\,|q|$, $|q^*| = |q|$, $|rq| = |r|\,|q|$이다.
   - (iii) $\lVert q \rVert_F = \sqrt{2}\,|q|$이다. 따라서 $|p + q| \le |p| + |q|$이고, 두 사원수 사이의 거리 $\lVert p - q \rVert_F$는 $\sqrt{2}\,|p - q|$이다.
6. (역원) $q \in \mathbf{H}$가 영행렬이 아니면 $q$는 환 $\mathbf{H}$의 [[field|가역원]]이고 $q^{-1} = |q|^{-2} q^* \in \mathbf{H}$이다. 이것은 $q$의 역행렬이다. 그러나 $\mathbf{i}\mathbf{j} \ne \mathbf{j}\mathbf{i}$이므로 $\mathbf{H}$는 가환환이 아니고, [[field|체]]도 아니다.
7. (사원수군과의 관계) $\mathbf{H}$에서 영행렬을 뺀 집합은 곱셈으로 [[group|군]]이다. $a$, $b$가 [[quaternion-group|사원수군]] $Q_8$의 정의에 나오는 두 치환이면, 이 군으로 가는 [[group-homomorphism|준동형]] $\psi$로서 $\psi(a) = \mathbf{i}$, $\psi(b) = \mathbf{j}$인 것이 $Q_8$에 정확히 하나 있다. $\psi$는 단사이고 $\psi(ab) = \mathbf{k}$, $\psi(a^2) = -\mathbf{1}$이며
   $$
   \begin{aligned}
   \psi(Q_8) = \{&\mathbf{1}, -\mathbf{1}, \mathbf{i}, -\mathbf{i}, \\
   &\mathbf{j}, -\mathbf{j}, \mathbf{k}, -\mathbf{k}\}
   \end{aligned}
   $$
   이다. 따라서 이 여덟 사원수는 $Q_8$과 동형인 군을 이룬다. $Q_8$ 자신은 치환의 군이고 그 원소는 사원수가 아니다.
:::

:::english
In the complex matrices $M_{2 \times 2}(\mathbb{C})$, products, the determinant $\det$, the trace $\operatorname{tr}$, the conjugate transpose $q^*$ and the norm $\lVert \cdot \rVert_F$ are those of the corresponding entries. $i$ is the imaginary unit and $\overline{\alpha}$ the complex conjugate. A real number in the place of a complex number is read by the convention of (3) of the complex field; in particular, for real $r$ and a complex matrix $q$, $rq$ is the multiple by the complex number $\iota(r)$. $\mathbb{R}^3$ has the standard inner product $\langle v, w \rangle$ and its norm $\lVert v \rVert$, and $v \times w$ is the cross product.

**Quaternions.** A matrix
$$
\begin{pmatrix} \alpha & \beta \\ -\overline{\beta} & \overline{\alpha} \end{pmatrix}
$$
with complex $\alpha$, $\beta$ is called a **quaternion**, and the set of all quaternions is written $\mathbf{H}$. Put
$$
\begin{aligned}
\mathbf{1} &= \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, & \mathbf{i} &= \begin{pmatrix} i & 0 \\ 0 & -i \end{pmatrix}, \\
\mathbf{j} &= \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}, & \mathbf{k} &= \begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix}.
\end{aligned}
$$
$\mathbf{1}$ is the identity matrix $I_2$. The boldface $\mathbf{i}$ is a matrix and differs from the imaginary unit $i$.

**Pure quaternions.** For $v = (v_1, v_2, v_3) \in \mathbb{R}^3$ write $\widehat{v} = v_1 \mathbf{i} + v_2 \mathbf{j} + v_3 \mathbf{k}$. The elements of $\mathbf{H}_0 = \{\widehat{v} : v \in \mathbb{R}^3\}$ are called **pure quaternions**. For long expressions such as cross products we write $(v \times w)^{\wedge}$.

The following hold, where $r$, $s$, $t$ are real, $v$, $w \in \mathbb{R}^3$ and $p$, $q \in \mathbf{H}$.

1. (A real number and a vector) For each $q \in \mathbf{H}$ there are exactly one real $t$ and one $v \in \mathbb{R}^3$ with $q = t\mathbf{1} + \widehat{v}$. We call $t$ the **scalar part** and $v$ the **vector part** of $q$. In the form of the definition, $\alpha = t + v_1 i$ and $\beta = v_2 + v_3 i$, and $\operatorname{tr} q = 2t$. Hence $\mathbf{H}_0 = \{q \in \mathbf{H} : \operatorname{tr} q = 0\}$.
2. (Ring) $M_{2 \times 2}(\mathbb{C})$ is a ring with unity $\mathbf{1}$ under matrix addition and multiplication, and $\mathbf{H}$ is a subring of it containing $\mathbf{1}$. If $q \in \mathbf{H}$ then $rq \in \mathbf{H}$, and with this real scalar multiplication $\mathbf{H}$ is a $4$-dimensional vector space with basis $\mathbf{1}, \mathbf{i}, \mathbf{j}, \mathbf{k}$. It is not closed under complex multiples: $i\mathbf{1} \notin \mathbf{H}$.
3. (Products of the units) $\mathbf{i}^2 = \mathbf{j}^2 = \mathbf{k}^2 = -\mathbf{1}$, $\mathbf{i}\mathbf{j} = \mathbf{k} = -\mathbf{j}\mathbf{i}$, $\mathbf{j}\mathbf{k} = \mathbf{i} = -\mathbf{k}\mathbf{j}$ and $\mathbf{k}\mathbf{i} = \mathbf{j} = -\mathbf{i}\mathbf{k}$.
4. (Product formula) $\widehat{v}\,\widehat{w} = -\langle v, w \rangle \mathbf{1} + (v \times w)^{\wedge}$ and
   $$
   \begin{aligned}
   &(t\mathbf{1} + \widehat{v})(s\mathbf{1} + \widehat{w}) \\
   &\quad = \bigl(ts - \langle v, w \rangle\bigr)\mathbf{1} \\
   &\qquad + (tw + sv + v \times w)^{\wedge}.
   \end{aligned}
   $$
   Two quaternions with vector parts $v$, $w$ commute exactly when $v \times w = 0$. The $q$ with $pq = qp$ for all $p \in \mathbf{H}$ are exactly the $t\mathbf{1}$ with $t$ real.
5. (Conjugate and absolute value) If $q = t\mathbf{1} + \widehat{v}$, the conjugate transpose $q^* = t\mathbf{1} - \widehat{v}$ is also a quaternion. It is called the **conjugate** of $q$, and the real number $|q| = \sqrt{t^2 + \lVert v \rVert^2}$ the **absolute value** of $q$.
   - (i) $\det q = |q|^2$ and $qq^* = q^*q = |q|^2 \mathbf{1}$. $|q| = 0$ exactly when $q$ is the zero matrix.
   - (ii) $(pq)^* = q^* p^*$, $|pq| = |p|\,|q|$, $|q^*| = |q|$ and $|rq| = |r|\,|q|$.
   - (iii) $\lVert q \rVert_F = \sqrt{2}\,|q|$. Hence $|p + q| \le |p| + |q|$, and the distance $\lVert p - q \rVert_F$ between two quaternions is $\sqrt{2}\,|p - q|$.
6. (Inverses) If $q \in \mathbf{H}$ is not the zero matrix, then $q$ is a unit of the ring $\mathbf{H}$ and $q^{-1} = |q|^{-2} q^* \in \mathbf{H}$. This is the inverse matrix of $q$. But $\mathbf{i}\mathbf{j} \ne \mathbf{j}\mathbf{i}$, so $\mathbf{H}$ is not a commutative ring and not a field.
7. (Relation to the quaternion group) $\mathbf{H}$ without the zero matrix is a group under multiplication. If $a$, $b$ are the two permutations in the definition of the quaternion group $Q_8$, there is exactly one homomorphism $\psi$ from $Q_8$ to this group with $\psi(a) = \mathbf{i}$ and $\psi(b) = \mathbf{j}$. It is injective, $\psi(ab) = \mathbf{k}$, $\psi(a^2) = -\mathbf{1}$, and
   $$
   \begin{aligned}
   \psi(Q_8) = \{&\mathbf{1}, -\mathbf{1}, \mathbf{i}, -\mathbf{i}, \\
   &\mathbf{j}, -\mathbf{j}, \mathbf{k}, -\mathbf{k}\}.
   \end{aligned}
   $$
   Hence these eight quaternions form a group isomorphic to $Q_8$. $Q_8$ itself is a group of permutations, and its elements are not quaternions.
:::

## 직관

복소수는 실수 두 개를 묶은 수이고, $i$를 곱하는 일은 평면을 $90°$ 돌리는 일입니다. 사원수는 실수 네 개를 묶은 수입니다. (1)이 말하듯 그 넷은 실수 하나 $t$와 공간의 벡터 하나 $v$로 나누어 보는 것이 편합니다.

곱의 식 (4)를 보면 왜 이렇게 나누는지 드러납니다. 순허수 사원수 둘을 곱하면 스칼라부에는 내적이, 벡터부에는 외적이 나옵니다. 벡터의 두 가지 곱이 사원수의 곱 하나에 함께 들어 있는 셈입니다. 외적은 순서를 바꾸면 부호가 바뀌므로 사원수의 곱도 순서를 타고, 벡터부가 나란한 두 사원수만 순서를 바꿀 수 있습니다.

사원수를 처음부터 행렬로 정하면 좋은 점이 있습니다. 결합법칙과 분배법칙을 따로 확인하지 않아도 됩니다. 행렬의 곱이 이미 그 법칙을 만족하기 때문입니다. 새로 확인할 것은 이 꼴의 행렬끼리 곱해도 꼴이 유지된다는 것뿐입니다. 네 단위와 곱의 규칙 (3)으로 사원수를 정의하는 책도 많은데, (2)와 (3)에 의해 덧셈과 곱셈이 같은 대상입니다.

절댓값의 제곱은 행렬식입니다. 그래서 $|pq| = |p|\,|q|$는 행렬식이 곱을 지킨다는 말이기도 합니다.

## 성질의 증명

:::proof
**(1)의 증명.** $t\mathbf{1} + \widehat{v}$를 성분으로 적으면
$$
\begin{pmatrix} t + v_1 i & v_2 + v_3 i \\ -v_2 + v_3 i & t - v_1 i \end{pmatrix}
$$
이다. $\alpha = t + v_1 i$, $\beta = v_2 + v_3 i$로 두면 $-\overline{\beta} = -v_2 + v_3 i$이고 $\overline{\alpha} = t - v_1 i$이므로 이것은 사원수이다. 거꾸로 사원수의 첫째 행 $\alpha$, $\beta$가 주어지면, [[complex-field|복소수체]]의 (4)에 의해 $\alpha = t + v_1 i$, $\beta = v_2 + v_3 i$인 네 실수가 정확히 하나씩 있고, 둘째 행은 첫째 행으로 정해지므로 그 사원수는 $t\mathbf{1} + \widehat{v}$이다. 대각합은 $(t + v_1 i) + (t - v_1 i) = 2t$이고, 이것이 $0$인 것은 정확히 $t = 0$일 때이다.

**(3)의 증명.** 행렬의 곱을 계산하면 $\mathbf{i}^2 = \mathbf{j}^2 = \mathbf{k}^2 = -\mathbf{1}$이고
$$
\begin{aligned}
\mathbf{i}\mathbf{j} &= \begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix} = \mathbf{k}, \\
\mathbf{j}\mathbf{i} &= \begin{pmatrix} 0 & -i \\ -i & 0 \end{pmatrix} = -\mathbf{k}
\end{aligned}
$$
이다. 나머지는 곱의 결합법칙으로 얻는다. $\mathbf{k}\mathbf{j} = \mathbf{i}\mathbf{j}\mathbf{j} = -\mathbf{i}$, $\mathbf{j}\mathbf{k} = \mathbf{j}(-\mathbf{j}\mathbf{i}) = \mathbf{i}$, $\mathbf{i}\mathbf{k} = \mathbf{i}\mathbf{i}\mathbf{j} = -\mathbf{j}$, $\mathbf{k}\mathbf{i} = (-\mathbf{j}\mathbf{i})\mathbf{i} = \mathbf{j}$이다.

**(4)의 증명.** 행렬의 곱의 분배법칙과 스칼라 법칙([[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (4))으로 $\widehat{v}\,\widehat{w}$를 아홉 항으로 펴고 (3)을 쓰면
$$
\begin{aligned}
\widehat{v}\,\widehat{w} &= -(v_1 w_1 + v_2 w_2 + v_3 w_3)\mathbf{1} \\
&\quad + (v_2 w_3 - v_3 w_2)\mathbf{i} \\
&\quad + (v_3 w_1 - v_1 w_3)\mathbf{j} \\
&\quad + (v_1 w_2 - v_2 w_1)\mathbf{k} \\
&= -\langle v, w \rangle \mathbf{1} + (v \times w)^{\wedge}
\end{aligned}
$$
이다. $(t\mathbf{1} + \widehat{v})(s\mathbf{1} + \widehat{w}) = ts\mathbf{1} + t\widehat{w} + s\widehat{v} + \widehat{v}\,\widehat{w}$이므로 둘째 식이 나온다. 내적은 대칭이고 $w \times v = -(v \times w)$이므로([[cross-product|외적]]의 (1)) 순서를 바꾼 곱과의 차는 $2(v \times w)^{\wedge}$이고, (1)의 유일성에 의해 이것이 영행렬인 것은 정확히 $v \times w = 0$일 때이다. 따라서 $t\mathbf{1}$은 모든 사원수와 순서를 바꿀 수 있다. 거꾸로 $q = t\mathbf{1} + \widehat{v}$가 모든 사원수와 순서를 바꿀 수 있으면 $v \times e_1 = (0, v_3, -v_2) = 0$이고 $v \times e_2 = (-v_3, 0, v_1) = 0$이므로 $v = 0$이다.

**(2)의 증명.** $M_{2 \times 2}(\mathbb{C})$는 덧셈으로 아벨군이고([[matrix-over-a-ring|환 위의 행렬]]의 (2)) 곱은 결합법칙과 분배법칙을 만족하며 $I_2$가 곱의 항등원이므로([[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (3), (4)) 단위원을 갖는 환이다. $p = s\mathbf{1} + \widehat{w}$, $q = t\mathbf{1} + \widehat{v}$이면 $p - q = (s - t)\mathbf{1} + (w - v)^{\wedge}$이고, (4)에 의해 $pq$도 이 꼴이므로 [[subring|부분환]]의 (2)에 의해 $\mathbf{H}$는 부분환이다. $rq = (rt)\mathbf{1} + (rv)^{\wedge} \in \mathbf{H}$이다. [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (1)의 (iv)에 의해 $M_{2 \times 2}(\mathbb{C})$는 실수배로 벡터공간이고 $\mathbf{H}$는 그 [[subspace|부분공간]]이다. (1)은 모든 $q$가 $\mathbf{1}, \mathbf{i}, \mathbf{j}, \mathbf{k}$의 실수 계수 일차결합으로 정확히 한 가지로 적힌다는 말이므로 이 열은 [[basis|기저]]이고 차원은 $4$이다. $i\mathbf{1}$의 $(1, 1)$ 성분은 $i$인데 $(2, 2)$ 성분은 $\overline{i} = -i$가 아니라 $i$이므로 사원수가 아니다.

**(5)의 증명.** 성분을 보면 $\mathbf{1}^* = \mathbf{1}$, $\mathbf{i}^* = -\mathbf{i}$, $\mathbf{j}^* = -\mathbf{j}$, $\mathbf{k}^* = -\mathbf{k}$이고, 실수 $r$에서 $(rq)^* = rq^*$이므로([[conjugate-transpose|켤레전치]]의 (2)) $q^* = t\mathbf{1} - \widehat{v}$이다.
(i) 정의의 꼴에서 $\det q = \alpha\overline{\alpha} + \overline{\beta}\beta = |\alpha|^2 + |\beta|^2$이고, (1)에 의해 이것은 $t^2 + v_1^2 + v_2^2 + v_3^2 = |q|^2$이다. (4)에 $w = -v$, $s = t$를 넣으면 $v \times (-v) = 0$이므로 $qq^* = (t^2 + \lVert v \rVert^2)\mathbf{1}$이다. $q^*$에 같은 식을 쓰면 $q^*q = |q|^2\mathbf{1}$이다. $|q| = 0$인 것은 정확히 $t = 0$이고 $v = 0$일 때이다.
(ii) 첫 식은 켤레전치의 (2)이다. $(pq)(pq)^* = p(qq^*)p^* = |q|^2\,pp^* = |p|^2|q|^2\,\mathbf{1}$이므로 (i)에 의해 $|pq|^2 = |p|^2|q|^2$이고, 두 수가 $0$ 이상이므로 $|pq| = |p|\,|q|$이다. 나머지는 정의에서 바로 나온다.
(iii) $\lVert q \rVert_F^2 = 2(|\alpha|^2 + |\beta|^2) = 2|q|^2$이다. 뒤의 두 말은 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (1)의 (ii)와 거리의 정의에서 나온다.

**(6)의 증명.** (5)의 (i)에 의해 $|q| > 0$이고 $q\,(|q|^{-2}q^*) = (|q|^{-2}q^*)\,q = \mathbf{1}$이다. (3)에 의해 $\mathbf{i}\mathbf{j} - \mathbf{j}\mathbf{i} = 2\mathbf{k}$는 영행렬이 아니다. 체는 가환환이므로 $\mathbf{H}$는 체가 아니다.

**(7)의 증명.** (6)에 의해 $\mathbf{H}$에서 영행렬을 뺀 집합은 $\mathbf{H}$의 가역원 전체이고, [[field|가역원과 체]]의 (1)에 의해 곱셈으로 군이다. $\mathbf{i}^2 = -\mathbf{1}$, $\mathbf{i}^3 = -\mathbf{i}$, $\mathbf{i}^4 = \mathbf{1}$이므로 $\operatorname{ord}(\mathbf{i}) = 4$이고 $\langle \mathbf{i} \rangle = \{\mathbf{1}, \mathbf{i}, -\mathbf{1}, -\mathbf{i}\}$이다. 따라서 $\mathbf{j} \notin \langle \mathbf{i} \rangle$이다. 또 $\mathbf{j}^2 = -\mathbf{1} = \mathbf{i}^2$이고, $\mathbf{j}^{-1} = -\mathbf{j}$이므로
$$
\begin{aligned}
\mathbf{j}\mathbf{i}\mathbf{j}^{-1} &= -\mathbf{j}\mathbf{i}\mathbf{j} \\
&= \mathbf{k}\mathbf{j} = -\mathbf{i} = \mathbf{i}^{-1}
\end{aligned}
$$
이다. [[quaternion-group|사원수군]]의 (8)에 $x = \mathbf{i}$, $y = \mathbf{j}$를 넣으면 $\psi(a^k) = \mathbf{i}^k$, $\psi(a^k b) = \mathbf{i}^k\mathbf{j}$인 단사인 준동형 $\psi$가 있고, 그 상은 $\langle \mathbf{i} \rangle \cup \langle \mathbf{i} \rangle\mathbf{j}$이다. $\mathbf{i}^k\mathbf{j}$는 $k = 0, 1, 2, 3$에서 $\mathbf{j}$, $\mathbf{k}$, $-\mathbf{j}$, $-\mathbf{k}$이다. $Q_8$의 원소는 모두 $a^k$이거나 $a^k b$이므로 $\psi(a) = \mathbf{i}$, $\psi(b) = \mathbf{j}$인 준동형은 이것뿐이다.
:::

## 예시와 반례

:::example[두 사원수의 곱과 역원]
$p = \mathbf{1} + 2\mathbf{i}$, $q = 3\mathbf{1} + \mathbf{j} - \mathbf{k}$라 합시다. 분배법칙과 (3)으로 계산하면
$$
\begin{aligned}
pq &= 3\mathbf{1} + \mathbf{j} - \mathbf{k} \\
&\quad + 6\mathbf{i} + 2\mathbf{i}\mathbf{j} - 2\mathbf{i}\mathbf{k} \\
&= 3\mathbf{1} + 6\mathbf{i} + 3\mathbf{j} + \mathbf{k}
\end{aligned}
$$
입니다. 순서를 바꾸면 $qp = 3\mathbf{1} + 6\mathbf{i} - \mathbf{j} - 3\mathbf{k}$로 다릅니다. 절댓값을 보면 $|p|^2 = 5$, $|q|^2 = 11$이고 $|pq|^2 = 9 + 36 + 9 + 1 = 55$로 (5)와 맞습니다. 또 $p^{-1} = \frac{1}{5}(\mathbf{1} - 2\mathbf{i})$입니다.
:::

:::example[사원수 안의 복소수 한 벌]
$t\mathbf{1} + v_1\mathbf{i}$ 꼴의 사원수는 대각행렬 $\operatorname{diag}(z, \overline{z})$, $z = t + v_1 i$입니다. 이런 것끼리는 더하고 곱해도 같은 꼴이고, 계산은 복소수 $z$의 계산과 똑같습니다. $\mathbf{i}$ 대신 $\widehat{u}$($u$는 단위벡터)를 써도 (4)에 의해 $\widehat{u}^2 = -\mathbf{1}$이므로 사정이 같습니다. 그래서 $\mathbf{H}$ 안에는 복소수처럼 계산되는 부분환이 단위벡터 $u$마다 하나씩 있습니다($u$와 $-u$는 같은 부분환을 줍니다).
:::

:::counterexample[두 순허수 사원수의 곱이 순허수가 아닌 경우]
$\mathbf{i}\mathbf{i} = -\mathbf{1}$이므로 $\mathbf{H}_0$은 곱에 닫혀 있지 않습니다. (4)에 의해 $\widehat{v}\,\widehat{w}$가 순허수인 것은 정확히 $\langle v, w \rangle = 0$일 때입니다. 예컨대 $\mathbf{i}\mathbf{j} = \mathbf{k}$는 순허수입니다.
:::

:::counterexample[두 제곱의 차를 인수분해하는 식]
$(p - q)(p + q) = p^2 + pq - qp - q^2$이므로, $pq \ne qp$이면 이 값은 $p^2 - q^2$이 아닙니다. $p = \mathbf{i}$, $q = \mathbf{j}$이면 $p^2 - q^2$은 영행렬이지만 $(\mathbf{i} - \mathbf{j})(\mathbf{i} + \mathbf{j}) = 2\mathbf{k}$입니다. 체에서 익숙한 계산을 사원수에 쓸 때에는 곱의 순서를 바꾼 곳이 없는지 살펴야 합니다.
:::

## 역사와 맥락

윌리엄 로언 해밀턴은 실수 세 개의 묶음에 알맞은 곱을 찾으려 했으나 뜻대로 되지 않았습니다. 1843년 10월 16일, 아내와 더블린으로 걸어가다 브룸 다리에 이르렀을 때 네 개의 묶음에서 $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$의 곱의 규칙이 떠올랐다고 훗날 편지에 적었습니다. 문자 $\mathbf{H}$는 해밀턴의 이름에서 왔습니다.

## 확인 질문

:::check[제곱하여 $-\mathbf{1}$이 되는 사원수는 몇 개인가?]
무한히 많습니다. $q = t\mathbf{1} + \widehat{v}$이면 (4)에 의해 $q^2 = (t^2 - \lVert v \rVert^2)\mathbf{1} + 2t\widehat{v}$입니다. 이것이 $-\mathbf{1}$이려면 $tv = 0$이고 $t^2 - \lVert v \rVert^2 = -1$이어야 합니다. $v = 0$이면 $t^2 = -1$이 되어 안 되므로 $t = 0$이고 $\lVert v \rVert = 1$입니다. 곧 $\mathbb{R}^3$의 단위벡터 $u$마다 $\widehat{u}$가 답이고, 답은 이것뿐입니다. 체에서는 $x^2 = -1$의 해가 많아야 둘이라는 것과 다릅니다.
:::

:::check[$(pq)^{-1}$은 $p^{-1}q^{-1}$인가, $q^{-1}p^{-1}$인가?]
$q^{-1}p^{-1}$입니다. $(pq)(q^{-1}p^{-1}) = \mathbf{1}$이기 때문입니다. $p = \mathbf{i}$, $q = \mathbf{j}$이면 $(\mathbf{i}\mathbf{j})^{-1} = \mathbf{k}^{-1} = -\mathbf{k}$이고 $\mathbf{j}^{-1}\mathbf{i}^{-1} = \mathbf{j}\mathbf{i} = -\mathbf{k}$이지만, $\mathbf{i}^{-1}\mathbf{j}^{-1} = \mathbf{i}\mathbf{j} = \mathbf{k}$입니다. 켤레도 (5)의 (ii)처럼 순서를 뒤집습니다.
:::
