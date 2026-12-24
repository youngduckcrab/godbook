---
title: 쌍곡 등거리사상
title_en: Hyperbolic Isometries
aliases: [쌍곡 등거리사상, hyperbolic isometry, isometry of the upper half-plane]
kind: definition
field: geometry
msc: ["51M10", "30F45"]
level: undergrad
summary: "상반평면에서 상반평면으로 가는 함수가 쌍곡 거리를 보존하면 쌍곡 등거리사상이라 한다. 행렬식이 양수인 실수 행렬이 주는 일차분수변환과, 허수축에 대한 대칭이 그 예이다. 정칙함수는 쌍곡 거리를 늘리지 않는다는 것과, 거리가 같은 두 점의 쌍은 일차분수변환으로 서로 옮겨진다는 것을 보인다."
requires: [real-number-arithmetic, complex-number, complex-conjugate, modulus-of-complex-number, injective-surjective-bijective, inverse-function, function-composition, metric-completion, matrix-over-a-ring, special-linear-group, biholomorphic-function, complex-derivative, upper-half-plane, cayley-transform, disk-automorphisms, half-plane-automorphisms, hyperbolic-tangent-and-inverses, hyperbolic-distance]
sources:
  - ref: mathlib4-upper-half-plane
    loc: "isometry_real_vadd, isometry_pos_mul, IsIsometricSMul SL(2, ℝ) ℍ, Mathlib/Analysis/Complex/UpperHalfPlane/Metric.lean:316–344"
    checked: original
    note: "출처는 실수만큼의 가로 이동, 양수배, SL(2, ℝ) 의 원소의 작용이 거리를 보존한다는 것을 증명한다. (1)과 같은 내용이다. 출처는 z 를 −1/z 로 보내는 것을 거리의 식으로 확인한 뒤 원소를 이런 세 가지의 합성으로 나누고, 이 항목은 상반평면의 슈바르츠–픽 부등식의 등호로 한 번에 증명한다."
  - ref: martelli-geometric-topology
    loc: "2.1.2 Isometries of the hyperboloid, Corollary 2.1.6, p.47; 2.1.10 Isometries of the conformal models, Proposition 2.1.27, p.56"
    checked: original
    note: "출처는 반공간 모형에서 가로 이동, 확대, 경계와 직교하는 구에 대한 반전이 등거리사상임을 리만 계량이 보존된다는 것으로 보인다. 차원이 2 일 때 앞의 둘은 (1)의 특별한 경우이다. 2.1.6 은 한 점의 정규직교 틀을 다른 점의 정규직교 틀로 옮기는 등거리사상이 정확히 하나라는 것이고, 점 하나와 방향으로 정한다는 점에서 (4)와 통한다."
  - ref: petrunin-euclidean-plane
    loc: "12 Hyperbolic plane, C Auxiliary statements, 12.6 Lemma, p.94, 12.7 Main observation, p.94–95"
    checked: original
    note: "출처는 원판 모형에서 단위원과 직교하는 원에 대한 반전이 h-distance 를 보존한다는 것(12.7)과, 아무 점이나 그런 반전으로 원판의 중심으로 보낼 수 있다는 것(12.6)을 보인다. (4)의 증명에서 한 점을 원판의 중심으로 보내고 회전하는 것과 같은 생각이다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, p.94–95; Exercises 3.2 의 8, 9, p.98"
    checked: original
    note: "출처는 행렬식이 1 인 실수 계수의 일차분수변환이 상반평면의 등거리사상임을 제1 기본형식이 보존된다는 것으로 보인다. 연습문제 8 은 그 합성과 역이 행렬의 곱과 역에 대응한다는 것, 9 는 직선 u = 0 에 대한 반사가 r(z) = −z̄ 라는 것이다. 9 의 함수가 이 항목의 ref₀ 이다. p.94 의 설명은 등거리사상을 정하려면 한 점이 가는 곳과 그 점의 단위 접벡터 하나가 가는 곳을 말해야 한다고 적는데, 반례 '한 점만 정하면 등거리사상은 하나가 아니다'와 통한다."
  - ref: fornaess-complex-dynamics
    loc: "Lemma 3.7 과 그 앞의 푸앵카레 계량 문단 (p.29)"
    checked: original
    note: "출처는 단위 원판의 정칙함수가 자기동형이 아니면 서로 다른 두 점의 푸앵카레 거리를 반드시 줄인다는 것을 슈바르츠 보조정리로 보이고, 원판의 자기동형이 그 거리를 보존한다고 적는다. (3)의 원판 쪽 진술이다. 출처의 계량은 접벡터 ξ 의 길이를 |ξ| 를 1 − |z|² 으로 나눈 것으로 정하므로 그 거리는 이 사이트의 쌍곡 거리의 반이다."
  - ref: lebl-guide-complex-analysis
    loc: "3.5.1 소절 Schwarz's lemma, Exercise 3.5.2 (p.87); 3.5.2 소절 Automorphisms of the disc, Exercise 3.5.7 (p.89), Exercise 3.5.10 (p.90)"
    checked: original
    note: "3.5.2 는 상반평면의 정칙함수가 i 를 고정할 때의 부등식이고, (3)에서 w = f(w) = i 인 경우를 거리 대신 케일리 변환의 절댓값으로 적은 것이다. 3.5.10 은 원판의 슈바르츠–픽 보조정리와 등호의 조건으로 (3)의 근거가 되는 부등식이다. 3.5.7 은 상반평면의 자기동형이 (1)의 함수 꼴이라는 연습문제이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$ 위의 쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 것이다. 성분이 실수이고 행렬식이 양수인 행렬 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$가 주는 함수 $h_A(z) = (az + b)/(cz + d)$는 [[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]], $SL_2(\mathbb{R})$는 [[special-linear-group|특수선형군]], 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. 합성과 역함수는 [[function-composition]]과 [[inverse-function]]의 것이다.

**쌍곡 등거리사상.** 함수 $f : \mathfrak{H} \to \mathfrak{H}$가 **쌍곡 등거리사상**(hyperbolic isometry)인 것은 정확히 $\mathfrak{H}$의 모든 점 $z$, $w$에서
$$
d_{\mathfrak{H}}(f(z), f(w)) = d_{\mathfrak{H}}(z, w)
$$
일 때이다. 곧 거리공간 $(\mathfrak{H}, d_{\mathfrak{H}})$에서 자신으로 가는 거리를 보존하는 사상([[metric-completion|거리공간의 완비화]])이다. 전사일 것은 요구하지 않는다.

**허수축에 대한 대칭.** $z \in \mathfrak{H}$이면 $-\overline{z} \in \mathfrak{H}$이다([[upper-half-plane|상반평면]]의 (3)). $z$에서의 값이 $-\overline{z}$인 함수를 $\operatorname{ref}_0 : \mathfrak{H} \to \mathfrak{H}$로 쓴다. $x$, $y$가 실수이고 $0 < y$이면 $\operatorname{ref}_0(x + yi) = -x + yi$이다.

다음이 성립한다. 아래에서 $z$, $w$, $z'$, $w'$은 $\mathfrak{H}$의 점이고, $A$는 성분이 실수이고 $\det A > 0$인 $2 \times 2$ 행렬이다.

1. (일차분수변환) $h_A$는 쌍곡 등거리사상이다. 특히 실수 $b$와 양의 실수 $t$에 대하여 $z$에서의 값이 각각 $z + b$, $tz$, $-1/z$인 세 함수는 쌍곡 등거리사상이다.
2. (허수축에 대한 대칭) $\operatorname{ref}_0$은 쌍곡 등거리사상이고 $\operatorname{ref}_0 \circ \operatorname{ref}_0$은 항등함수이다. $\operatorname{ref}_0(z) = z$인 것은 정확히 $\operatorname{Re} z = 0$일 때이다. $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이면
   $$
   \begin{aligned}
   &\operatorname{ref}_0 \circ h_A \circ \operatorname{ref}_0 = h_{A'}, \\
   &A' = \begin{pmatrix} a & -b \\ -c & d \end{pmatrix}
   \end{aligned}
   $$
   이고 $\det A' = \det A$이다.
3. (정칙함수) $f : \mathfrak{H} \to \mathfrak{H}$가 정칙함수이면 $d_{\mathfrak{H}}(f(z), f(w)) \le d_{\mathfrak{H}}(z, w)$이다. $z \ne w$인 한 쌍의 점에서 등호가 성립하면 $f = h_B$인 $B \in SL_2(\mathbb{R})$가 있고, 따라서 $f$는 쌍곡 등거리사상이다.
4. (**두 점의 쌍을 옮기기**) $d_{\mathfrak{H}}(z, w) = d_{\mathfrak{H}}(z', w')$이면 $h_B(z) = z'$이고 $h_B(w) = w'$인 $B \in SL_2(\mathbb{R})$가 있다. $z \ne w$이면 이런 함수 $h_B$는 하나뿐이다. 특히 서로 다른 두 점을 고정하는 $h_B$는 항등함수이다.
5. (두 가지는 겹치지 않는다) $\operatorname{ref}_0 \circ h_A = h_B$인 $B \in SL_2(\mathbb{R})$는 없다.
6. (합성과 역함수) 항등함수는 쌍곡 등거리사상이고, 쌍곡 등거리사상의 합성은 쌍곡 등거리사상이다. 쌍곡 등거리사상은 단사이고, $d_{\mathfrak{H}}$에 관해 연속이며, 전단사이면 그 역함수도 쌍곡 등거리사상이다. $h_A$와 $\operatorname{ref}_0$은 전단사이다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$ on the upper half-plane $\mathfrak{H}$, the function $h_A(z) = (az + b)/(cz + d)$ given by a real matrix $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ with positive determinant, $SL_2(\mathbb{R})$, holomorphic functions, compositions and inverse functions are those of their entries.

**Hyperbolic isometry.** A function $f : \mathfrak{H} \to \mathfrak{H}$ is a **hyperbolic isometry** if and only if
$$
d_{\mathfrak{H}}(f(z), f(w)) = d_{\mathfrak{H}}(z, w)
$$
for all points $z$, $w$ of $\mathfrak{H}$. In other words, it is a distance-preserving map from the metric space $(\mathfrak{H}, d_{\mathfrak{H}})$ to itself. Surjectivity is not required.

**Symmetry in the imaginary axis.** If $z \in \mathfrak{H}$, then $-\overline{z} \in \mathfrak{H}$. We write $\operatorname{ref}_0 : \mathfrak{H} \to \mathfrak{H}$ for the function whose value at $z$ is $-\overline{z}$. If $x$, $y$ are real numbers with $0 < y$, then $\operatorname{ref}_0(x + yi) = -x + yi$.

The following hold. Below, $z$, $w$, $z'$, $w'$ are points of $\mathfrak{H}$ and $A$ is a real $2 \times 2$ matrix with $\det A > 0$.

1. (Linear fractional transformations) $h_A$ is a hyperbolic isometry. In particular, for a real number $b$ and a positive real number $t$, the three functions whose values at $z$ are $z + b$, $tz$ and $-1/z$ are hyperbolic isometries.
2. (Symmetry in the imaginary axis) $\operatorname{ref}_0$ is a hyperbolic isometry and $\operatorname{ref}_0 \circ \operatorname{ref}_0$ is the identity. $\operatorname{ref}_0(z) = z$ if and only if $\operatorname{Re} z = 0$. If $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, then
   $$
   \begin{aligned}
   &\operatorname{ref}_0 \circ h_A \circ \operatorname{ref}_0 = h_{A'}, \\
   &A' = \begin{pmatrix} a & -b \\ -c & d \end{pmatrix},
   \end{aligned}
   $$
   and $\det A' = \det A$.
3. (Holomorphic functions) If $f : \mathfrak{H} \to \mathfrak{H}$ is holomorphic, then $d_{\mathfrak{H}}(f(z), f(w)) \le d_{\mathfrak{H}}(z, w)$. If equality holds for one pair of points with $z \ne w$, then $f = h_B$ for some $B \in SL_2(\mathbb{R})$, and hence $f$ is a hyperbolic isometry.
4. (**Moving pairs of points**) If $d_{\mathfrak{H}}(z, w) = d_{\mathfrak{H}}(z', w')$, there is $B \in SL_2(\mathbb{R})$ with $h_B(z) = z'$ and $h_B(w) = w'$. If $z \ne w$, there is only one such function $h_B$. In particular, an $h_B$ that fixes two distinct points is the identity.
5. (The two kinds do not overlap) There is no $B \in SL_2(\mathbb{R})$ with $\operatorname{ref}_0 \circ h_A = h_B$.
6. (Compositions and inverses) The identity is a hyperbolic isometry, and so is a composition of hyperbolic isometries. A hyperbolic isometry is injective and continuous with respect to $d_{\mathfrak{H}}$, and if it is bijective, its inverse is a hyperbolic isometry too. $h_A$ and $\operatorname{ref}_0$ are bijective.
:::

## 직관

쌍곡 등거리사상은 상반평면을 쌍곡 거리가 바뀌지 않게 움직이는 방법입니다. 옆으로 미는 것, 실수축 위의 한 점을 중심으로 늘리거나 줄이는 것, 허수축을 거울로 삼아 뒤집는 것이 눈에 보이는 예입니다. 늘리는 것이 거리를 보존한다는 말이 이상하게 들리지만, 쌍곡 거리는 두 점의 유클리드 거리를 높이에 견주어 재므로 둘이 같은 배율로 커지면 값이 그대로입니다. $z$를 $-1/z$로 보내는 것은 눈으로 보기 어렵지만 거리의 식을 똑같이 지킵니다.

(4)는 상반평면이 아주 고르다는 말입니다. 한 점을 아무 점으로 옮기고 그 둘레로 돌릴 수 있으므로, 거리가 같은 두 쌍은 서로 겹쳐집니다. 그래서 두 점에 관한 사실을 증명할 때는 두 점이 허수축 위에 놓인 경우만 보면 될 때가 많습니다. 증명에서는 한 점을 원판의 중심으로 옮깁니다. 중심에서 본 쌍곡 거리는 절댓값만으로 정해지므로, 중심을 고정한 채 돌리면 다른 점이 원하는 곳에 갑니다.

(3)은 정칙함수가 두 점을 쌍곡 거리로 더 멀어지게 하지 못한다는 뜻입니다. 슈바르츠–픽 부등식을 거리의 말로 다시 적은 것입니다.

## 성질의 증명

:::proof
"거리 (2)"처럼 쓴 것은 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 번호이고 "자기동형 (6)"처럼 쓴 것은 [[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]]의 번호이다. 거리 (2)에 의해
$$
\tanh\frac{d_{\mathfrak{H}}(z, w)}{2} = \frac{|z - w|}{|z - \overline{w}|}
$$
이고, $\tanh$는 순증가이므로([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (3)) 두 쌍의 거리의 대소는 오른쪽 값의 대소와 같다.

**1의 증명.** 자기동형 (1)에 의해 $h_A \in \operatorname{Bih}(\mathfrak{H})$이므로 자기동형 (6)의 마지막 문장에 의해 $h_A$에서 첫째 부등식은 언제나 등식이다. 곧 $\tanh$의 두 값이 같으므로 거리도 같다. 세 함수는 차례로 행렬 $\begin{pmatrix} 1 & b \\ 0 & 1 \end{pmatrix}$, $\begin{pmatrix} t & 0 \\ 0 & 1 \end{pmatrix}$, $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이 주는 함수이고 행렬식은 $1$, $t$, $1$이다.

**2의 증명.** $|-\overline{z} + \overline{w}| = |\overline{z - w}| = |z - w|$이고 허수부는 바뀌지 않으므로 거리의 정의의 식이 같다. $-\overline{(-\overline{z})} = z$이므로 두 번 합성하면 항등함수이다. $\operatorname{Re}(-\overline{z}) = -\operatorname{Re} z$이므로 $\operatorname{ref}_0(z) = z$인 것은 정확히 $\operatorname{Re} z = 0$일 때이다. $a$, $b$, $c$, $d$가 실수이므로
$$
\begin{aligned}
&-\overline{h_A(-\overline{z})} \\
&\quad = -\frac{-az + b}{-cz + d} = \frac{az - b}{-cz + d}
\end{aligned}
$$
이고 이것은 $h_{A'}(z)$이다. $\det A' = ad - (-b)(-c) = ad - bc$이다.

**3의 증명.** 자기동형 (6)의 첫째 부등식은 $\tanh\bigl(d_{\mathfrak{H}}(f(z), f(w))/2\bigr) \le \tanh\bigl(d_{\mathfrak{H}}(z, w)/2\bigr)$이다. 따라서 첫 문장이 성립한다. $z \ne w$에서 거리가 같으면 첫째 부등식이 등식이므로 $f \in \operatorname{Bih}(\mathfrak{H})$이고, 자기동형 (2)에 의해 $f = h_B$인 $B \in SL_2(\mathbb{R})$가 있다. (1)에 의해 $f$는 쌍곡 등거리사상이다.

**4의 증명.** $u = \operatorname{Cay}_z(w)$, $u' = \operatorname{Cay}_{z'}(w')$으로 두자. 거리 (2)에 의해 $|u| = \tanh(d_{\mathfrak{H}}(w, z)/2)$이고 $|u'| = \tanh(d_{\mathfrak{H}}(w', z')/2)$이므로 가정에 의해 $|u| = |u'|$이다. $u \ne 0$이면 $\lambda = u'/u$, $u = 0$이면 $\lambda = 1$로 두면 $|\lambda| = 1$이고 $\lambda u = u'$이다. [[cayley-transform|케일리 변환]]의 (1)에 의해 $\operatorname{Cay}_z$와 $\operatorname{Cay}_{z'}$은 $\mathfrak{H}$에서 $\mathbb{D}$로의 쌍정칙 함수이고, $\lambda$를 곱하는 함수 $m_\lambda$는 $\mathbb{D}$의 쌍정칙 자기동형이다([[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 (3)). 그러므로
$$
f = \operatorname{Cay}_{z'}^{-1} \circ m_\lambda \circ \operatorname{Cay}_z
$$
는 $\operatorname{Bih}(\mathfrak{H})$의 원소이고([[biholomorphic-function|쌍정칙 함수]]) 자기동형 (2)에 의해 어떤 $h_B$이다. $\operatorname{Cay}_z(z) = 0 = \operatorname{Cay}_{z'}(z')$이므로 $f(z) = z'$이고, $\lambda u = u'$이므로 $f(w) = w'$이다.

$z \ne w$이고 $g = h_C$($C \in SL_2(\mathbb{R})$)도 $g(z) = z'$, $g(w) = w'$이라 하자. $F = \operatorname{Cay}_{z'} \circ g \circ \operatorname{Cay}_z^{-1}$은 $\operatorname{Bih}(\mathbb{D})$의 원소이고 $F(0) = 0$이므로, 단위 원판의 쌍정칙 자기동형의 (3)에 의해 $F = m_\mu$인 $\mu$가 있다. $F(u) = u'$에서 $\mu u = u' = \lambda u$이고 $z \ne w$에서 $u \ne 0$이므로 $\mu = \lambda$이다. 따라서 $g = f$이다. $z' = z$, $w' = w$이면 항등함수 $h_{I_2}$가 조건에 맞으므로 마지막 문장이 나온다.

**5의 증명.** $\operatorname{ref}_0 \circ h_A = h_B$라 하자. $h_A$는 전단사이므로 $\operatorname{ref}_0 = h_B \circ h_A^{-1}$이고, 이것은 $\operatorname{Bih}(\mathfrak{H})$의 원소여서 자기동형 (2)에 의해 $h_C$($C \in SL_2(\mathbb{R})$) 꼴이다. $\operatorname{ref}_0$은 $i$와 $2i$를 고정하므로 (4)에 의해 항등함수이어야 한다. 그러나 $\operatorname{ref}_0(1 + i) = -1 + i \ne 1 + i$이므로 모순이다.

**6의 증명.** 앞의 두 문장은 거리공간의 완비화의 (1)의 (i), (ii)를 $(\mathfrak{H}, d_{\mathfrak{H}})$에 쓴 것이다. $h_A$는 쌍정칙 자기동형이므로 전단사이고, $\operatorname{ref}_0$은 (2)에 의해 자신이 역함수이므로 전단사이다.
:::

## 예시와 반례

:::example[4i 를 고정하고 뒤집는 등거리사상]
$A = \begin{pmatrix} 0 & -16 \\ 1 & 0 \end{pmatrix}$이면 $\det A = 16 > 0$이고 $h_A(z) = -16/z$입니다. $h_A(4i) = -16/(4i) = 4i$이고 $h_A(2i) = 8i$입니다. (1)에 의해 $d_{\mathfrak{H}}(4i, 2i) = d_{\mathfrak{H}}(4i, 8i)$이고, 두 값은 실제로 모두 $\ln 2$입니다. 이 사상은 $4i$에서 같은 거리에 있는 위아래의 점을 맞바꿉니다.
:::

:::example[두 점의 쌍을 다른 쌍으로]
$d_{\mathfrak{H}}(i, 3i) = \ln 3 = d_{\mathfrak{H}}(5 + 6i, 5 + 2i)$입니다. (4)가 말하는 $h_B$를 찾아봅시다. $z$를 $-1/z$로 보내면 $i$는 $i$로, $3i$는 $\tfrac{1}{3}i$로 갑니다. 여섯 배 하면 $6i$, $2i$이고 $5$를 더하면 $5 + 6i$, $5 + 2i$입니다. 곧 $h(z) = 5 - \tfrac{6}{z}$이고, 행렬 $\begin{pmatrix} 5 & -6 \\ 1 & 0 \end{pmatrix}$이 주는 함수입니다. 행렬식이 $6$이므로 $\sqrt{6}$으로 나누면 $SL_2(\mathbb{R})$의 원소가 됩니다.
:::

:::counterexample[정칙함수 z + i 는 쌍곡 등거리사상이 아니다]
$f(z) = z + i$는 $\mathfrak{H}$에서 $\mathfrak{H}$로 가는 정칙함수이고 유클리드 거리를 보존합니다. 그러나 $d_{\mathfrak{H}}(i, 2i) = \ln 2$이고 $d_{\mathfrak{H}}(f(i), f(2i)) = d_{\mathfrak{H}}(2i, 3i) = \ln\tfrac{3}{2}$이므로 쌍곡 거리는 줄어듭니다. (3)의 부등호가 이 쌍에서 순부등호입니다.
:::

:::counterexample[한 점만 정하면 등거리사상은 하나가 아니다]
$z = w = z' = w' = i$이면 (4)의 가정이 성립하지만 $i$를 $i$로 보내는 $h_B$는 하나가 아닙니다. 항등함수와 $z$를 $-1/z$로 보내는 함수가 모두 $i$를 고정합니다. 또 $z \ne w$여도 $h_B$ 꼴이 아닌 것까지 보면 하나가 아닙니다. 항등함수와 $\operatorname{ref}_0$은 모두 $i$와 $2i$를 고정합니다.
:::

## 확인 질문

:::check[$z$에서의 값이 $2 - \overline{z}$인 함수는 쌍곡 등거리사상인가?]
그렇습니다. $\operatorname{ref}_0$을 한 뒤 $2$를 더하는 함수이고, (1), (2)와 (6)에 의해 그 합성도 쌍곡 등거리사상입니다. 고정하는 점은 $\operatorname{Re} z = 1$인 점들입니다.
:::

:::check[$d_{\mathfrak{H}}(z, w) = \ln 2$이면 $z$를 $i$로, $w$를 $2i$로 보내는 $h_B$가 있는가?]
있습니다. $d_{\mathfrak{H}}(i, 2i) = \ln 2$이므로 (4)를 쓰면 됩니다. $z \ne w$이므로 그런 $h_B$는 하나뿐입니다.
:::
