---
title: 타원형과 포물형 등거리사상
title_en: Elliptic and Parabolic Isometries
aliases: [타원형 등거리사상의 위수, 한 점의 안정자, 포물형 등거리사상의 변위, order of an elliptic isometry]
kind: theorem
field: geometry
msc: ["51M10", "30F35"]
level: undergrad
summary: "타원형 등거리사상은 고정점을 원판의 중심으로 옮기면 절댓값이 1인 복소수를 곱하는 것이고, 그 수가 점의 변위와 위수를 모두 정한다. 한 점을 고정하는 일차분수변환 전체는 원의 군과 동형이다. 포물형 등거리사상은 점을 얼마든지 조금 움직이지만 움직이지 않는 점은 없고, 거듭제곱이 항등함수가 되지 않는다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-number, complex-conjugate, modulus-of-complex-number, complex-derivative, complex-derivative-rules, unit-circle-parametrization, cosine-and-sine, roots-of-unity, rational-and-irrational-numbers, sqrt2-is-irrational, injective-surjective-bijective, function-composition, group, group-homomorphism, group-isomorphism, power-in-a-group, order-of-an-element, order-of-cyclic-subgroup, trace, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, cayley-transform, half-plane-automorphisms, extended-complex-plane, hyperbolic-distance, hyperbolic-isometry, hyperbolic-line, hyperbolic-segments-and-rays, disc-model-of-hyperbolic-distance, isometries-of-the-half-plane, classification-of-hyperbolic-isometries]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "2.2.7 Horospheres, Proposition 2.2.8, p.63–64; Corollary 2.2.9, p.64"
    checked: original
    note: "출처는 원판의 중심을 고정하는 elliptic 이 직교행렬을 곱하는 것이고, 반공간에서 ∞ 를 고정하는 parabolic 이 높이를 바꾸지 않는 등거리사상이라는 것(2.2.8)과, 점과 그 상의 거리의 하한이 elliptic 에서는 고정점에서 0 이고 parabolic 에서는 0 이지만 이루어지지 않는다는 것(2.2.9)을 증명한다. 차원이 2 이고 뒤집지 않는 경우가 (1)과 (6)이다. 출처의 elliptic 에는 반사도 든다."
  - ref: martelli-geometric-topology
    loc: "2.4.3 Convex combinations, Proposition 2.4.6, p.70; 3.1.3 Discrete groups, Proposition 3.1.10 의 증명, Example 3.1.12, p.76"
    checked: original
    note: "출처는 등거리사상의 거듭제곱이 유형을 지키고 elliptic 의 거듭제곱만 항등이 될 수 있다는 것을 유한 개 점의 무게중심으로 증명한다. (4)와 (7)에 해당한다. 이 항목은 원판에서의 식과 표준 꼴로 증명한다. 3.1.10 의 증명은 2.4.6 에서 parabolic 과 hyperbolic 의 위수가 무한하다는 것을 얻고, 불연속인 군에 드는 elliptic 의 위수가 유한하다고 적는다. (4)의 마지막 문장은 그런 군에 들지 않는 타원형 가운데 위수가 무한한 것이 있다는 말이 된다. 예시 '위수가 2 인 타원형'의 함수는 3.1.12 의 것과 같다."
  - ref: shifrin-differential-geometry
    loc: "Exercises 3.2 의 15(b), p.100"
    checked: original
    note: "세 유형의 등거리사상을 기하로 설명하라는 연습문제이다. (1), (3), (6)이 타원형과 포물형에 대한 답의 일부가 된다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], $h_A$와 그 미분계수는 [[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]], $\operatorname{Cay}_p$는 [[cayley-transform|케일리 변환]], $h_A$ 꼴과 군 $\operatorname{Isom}(\mathfrak{H})$는 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], 타원형과 포물형 등거리사상은 [[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]]의 것이다. $\mathbb{T}$는 절댓값이 $1$인 복소수의 군([[unit-circle-parametrization|원 𝕋 의 매개화]])이고, $f^n$은 합성을 연산으로 하는 군 $\operatorname{Isom}(\mathfrak{H})$에서의 [[power-in-a-group|거듭제곱]], 위수는 [[order-of-an-element|원소의 위수]]의 것이다.

다음이 성립한다. (1), (3), (4), (5)에서 $f = h_A$($A \in SL_2(\mathbb{R})$)는 타원형 등거리사상, $p$는 $\mathfrak{H}$ 안의 하나뿐인 고정점이고 $\lambda = f'(p)$이다. (6), (7)에서 $g$는 포물형 등거리사상이고 $P$는 $g$가 고정하는 하나뿐인 이상점이다.

1. (**중심에서 본 타원형**) $|\lambda| = 1$, $\lambda \ne 1$이고 $\mathfrak{H}$의 모든 $z$에서
   $$
   \operatorname{Cay}_p(f(z)) = \lambda\operatorname{Cay}_p(z)
   $$
   이다. 또 $2\operatorname{Re}\lambda = (\operatorname{tr} A)^2 - 2$이다.
2. (**한 점을 고정하는 것 전체**) $q \in \mathfrak{H}$일 때 $q$를 고정하는 $h_A$ 꼴의 등거리사상 전체는 $\operatorname{Isom}(\mathfrak{H})$의 부분군이고, $h$에서의 값이 $h'(q)$인 함수는 이 부분군에서 $\mathbb{T}$로의 [[group-isomorphism|동형사상]]이다. 따라서 $\mu \in \mathbb{T}$마다 $h(q) = q$이고 $h'(q) = \mu$인 $h_A$ 꼴의 $h$가 정확히 하나 있다. $\mu = 1$이면 $h$는 항등함수이고, $\mu \ne 1$이면 타원형이다.
3. (타원형의 변위) $z \in \mathfrak{H}$이면
   $$
   \begin{aligned}
   &\sinh\frac{d_{\mathfrak{H}}(z, f(z))}{2} \\
   &\quad = \frac{|1 - \lambda|}{2}\,\sinh d_{\mathfrak{H}}(z, p)
   \end{aligned}
   $$
   이다.
4. (**타원형의 위수**) $n$이 정수일 때 $f^n$이 항등함수인 것은 정확히 $\lambda^n = 1$일 때이고, 항등함수가 아니면 $f^n$은 $p$를 고정하는 타원형이며 $(f^n)'(p) = \lambda^n$이다. $f$의 위수가 유한한 것은 정확히 $\mathbb{T}$에서 $\lambda$의 위수가 유한할 때이고, 그때 두 위수는 같다. 위수가 $n$인 것은 정확히 $\lambda$가 [[roots-of-unity|원시 n제곱근]]일 때이다. $\mathfrak{H}$의 점마다 그 점을 고정하고 위수가 무한한 타원형 등거리사상이 있다.
5. (타원형이 지키는 직선) 쌍곡 직선 $L$에 대하여 $f(L) = L$인 것은 정확히 $\lambda = -1$이고 $p \in L$일 때이다.
6. (**포물형의 변위**)
   $$
   \{d_{\mathfrak{H}}(z, g(z)) : z \in \mathfrak{H}\}
   $$
   은 양의 실수 전체의 집합이다. 따라서 그 하한은 $0$이고, $0$은 이 집합의 원소가 아니다.
7. (포물형의 거듭제곱) $n$이 $0$이 아닌 정수이면 $g^n$은 $P$를 고정하는 포물형이다. 특히 $g$의 위수는 무한하다. $g(L) = L$인 쌍곡 직선 $L$은 없다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$, $h_A$ and its derivative, $\operatorname{Cay}_p$, isometries of the form $h_A$, the group $\operatorname{Isom}(\mathfrak{H})$, and elliptic and parabolic isometries are those of their entries. $\mathbb{T}$ is the group of complex numbers of modulus $1$, $f^n$ is the power in the group $\operatorname{Isom}(\mathfrak{H})$ under composition, and orders are orders of group elements.

The following hold. In (1), (3), (4), (5), $f = h_A$ ($A \in SL_2(\mathbb{R})$) is an elliptic isometry, $p$ is its only fixed point in $\mathfrak{H}$, and $\lambda = f'(p)$. In (6), (7), $g$ is a parabolic isometry and $P$ is the only ideal point fixed by $g$.

1. (**Elliptic isometries seen from the centre**) $|\lambda| = 1$, $\lambda \ne 1$, and for all $z \in \mathfrak{H}$
   $$
   \operatorname{Cay}_p(f(z)) = \lambda\operatorname{Cay}_p(z).
   $$
   Moreover $2\operatorname{Re}\lambda = (\operatorname{tr} A)^2 - 2$.
2. (**All isometries fixing a point**) For $q \in \mathfrak{H}$, the isometries of the form $h_A$ that fix $q$ make up a subgroup of $\operatorname{Isom}(\mathfrak{H})$, and the function whose value at $h$ is $h'(q)$ is an isomorphism of this subgroup onto $\mathbb{T}$. Hence for each $\mu \in \mathbb{T}$ there is exactly one $h$ of the form $h_A$ with $h(q) = q$ and $h'(q) = \mu$. It is the identity if $\mu = 1$ and elliptic if $\mu \ne 1$.
3. (Displacement of an elliptic isometry) If $z \in \mathfrak{H}$, then
   $$
   \begin{aligned}
   &\sinh\frac{d_{\mathfrak{H}}(z, f(z))}{2} \\
   &\quad = \frac{|1 - \lambda|}{2}\,\sinh d_{\mathfrak{H}}(z, p).
   \end{aligned}
   $$
4. (**Order of an elliptic isometry**) For an integer $n$, $f^n$ is the identity if and only if $\lambda^n = 1$; otherwise $f^n$ is an elliptic isometry fixing $p$ and $(f^n)'(p) = \lambda^n$. The order of $f$ is finite if and only if the order of $\lambda$ in $\mathbb{T}$ is finite, and then the two orders are equal. The order is $n$ if and only if $\lambda$ is a primitive $n$th root of unity. For each point of $\mathfrak{H}$ there is an elliptic isometry of infinite order that fixes it.
5. (Lines preserved by an elliptic isometry) For a hyperbolic line $L$, $f(L) = L$ if and only if $\lambda = -1$ and $p \in L$.
6. (**Displacement of a parabolic isometry**)
   $$
   \{d_{\mathfrak{H}}(z, g(z)) : z \in \mathfrak{H}\}
   $$
   is the set of all positive real numbers. Hence its infimum is $0$, and $0$ is not an element of this set.
7. (Powers of a parabolic isometry) If $n$ is a nonzero integer, then $g^n$ is a parabolic isometry fixing $P$. In particular $g$ has infinite order. There is no hyperbolic line $L$ with $g(L) = L$.
:::

## 직관

타원형 등거리사상은 상반평면에서 보면 복잡한 분수식이지만, 고정점을 원판의 중심에 놓고 보면 원판을 통째로 돌리는 것입니다. 얼마나 돌리는지는 절댓값이 $1$인 수 $\lambda$ 하나로 적히고, 그 수는 고정점에서의 미분계수입니다. 그래서 몇 번 되풀이해야 제자리로 오는지는 $\lambda$를 몇 번 곱해야 $1$이 되는지와 같은 물음입니다. 끝내 $1$이 되지 않는 $\lambda$도 있습니다.

고정점에서 멀수록 점은 더 많이 움직입니다. 다만 $|1 - \lambda| \le 2$이므로 (3)에 의해 움직인 거리는 고정점까지의 거리의 두 배를 넘지 않습니다. 두 배가 되는 것은 $\lambda = -1$일 때, 곧 고정점을 가운데 두고 반대쪽으로 갈 때입니다.

포물형의 본보기는 $z$를 $z + 1$로 보내는 사상입니다. 유클리드 거리로는 어디서나 $1$만큼 움직이지만, 쌍곡 거리로는 높이 올라갈수록 조금 움직입니다. 높이를 끝없이 올리면 움직임은 $0$에 얼마든지 가까워지는데, 움직이지 않는 점은 없습니다. 거꾸로 실수축에 가까이 내려가면 움직임은 끝없이 커집니다.

## 증명

:::idea
타원형은 원판 모형에서 $\lambda$를 곱하는 것이므로 거리의 식에 $u$와 $\lambda u$를 넣는다. 포물형은 표준 꼴 $z \pm 1$로 옮겨 가로로 옮기는 거리의 식을 쓴다. 직선을 지키는 문제는 이상점 둘이 어떻게 자리를 바꾸는지를 본다.
:::

:::hint[변위]
$u = \operatorname{Cay}_p(z)$이면 $|u| = \tanh(d_{\mathfrak{H}}(z, p)/2)$이고, $\cosh d_{\mathbb{D}}(u, \lambda u) - 1$을 원판의 식으로 쓸 수 있습니다.
:::

:::hint[지키는 직선]
$f(L) = L$이면 $f$는 $L$의 두 이상점을 고정하거나 맞바꿉니다. 맞바꾸면 $f \circ f$는 둘을 모두 고정합니다.
:::

:::proof
"전체 (6)"은 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], "분류 (1)"은 [[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]], "자기동형 (5)"는 [[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]], "원판 (4)"는 [[disc-model-of-hyperbolic-distance|원판 모형]]의 번호이다.

**2의 증명.** $q$를 고정하는 $h_A$ 꼴 전체 $G_q$는 합성과 역함수에 닫혀 있으므로 부분군이다. 원판 (4)에 의해 $h \in G_q$이면 $|h'(q)| = 1$이고 모든 $z$에서 $\operatorname{Cay}_q(h(z)) = h'(q)\operatorname{Cay}_q(z)$이다. $h$, $k \in G_q$이면
$$
(h \circ k)'(q) = h'(q)k'(q)
$$
이므로([[complex-derivative-rules|복소 미분의 법칙]]의 (5)) 준동형이다. $h'(q) = 1$이면 $\operatorname{Cay}_q(h(z)) = \operatorname{Cay}_q(z)$이고 $\operatorname{Cay}_q$는 $\mathfrak{H}$에서 단사이므로 $h$는 항등함수이다. 따라서 단사이다. $\mu \in \mathbb{T}$라 하자. [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (4)에 의해 $\mu = \exp(-2i\theta)$인 실수 $\theta$가 있고, 자기동형 (5)에 의해 $k(i) = i$이고 $k'(i) = \mu$인 $h_A$ 꼴의 $k$가 있다. 자기동형 (4)에 의해 $h_C(i) = q$인 $C \in SL_2(\mathbb{R})$가 있다. $h = h_C \circ k \circ h_C^{-1}$은 $q$를 고정하고, 연쇄법칙에 의해
$$
\begin{aligned}
h'(q) &= h_C'(i)\,k'(i)\,(h_C^{-1})'(q) \\
&= k'(i) = \mu
\end{aligned}
$$
이다. 따라서 전사이다. $\mu \ne 1$이면 $h$는 항등함수가 아니고 $\mathfrak{H}$에 고정점이 있으므로 분류 (1)에 의해 타원형이다.

**1의 증명.** 첫 문장은 (2)의 증명에서 나왔다. $f$가 항등함수가 아니므로 $\lambda \ne 1$이다. 위의 $h_C$를 $q = p$로 쓰면 $h_C^{-1} \circ f \circ h_C$는 $i$를 고정하므로 자기동형 (5)에 의해 행렬 $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$가 주고, 방금 한 계산에 의해 $\lambda = \exp(-2i\theta) = (\cos\theta - i\sin\theta)^2$이다. 따라서 $\operatorname{Re}\lambda = (\cos\theta)^2 - (\sin\theta)^2 = 2(\cos\theta)^2 - 1$이고, 분류 (2)에 의해 $(\operatorname{tr} A)^2 = 4(\cos\theta)^2$이다.

**3의 증명.** $u = \operatorname{Cay}_p(z)$, $\delta = d_{\mathfrak{H}}(z, p)$로 두자. 원판 (3)에 의해 $|u| = \tanh(\delta/2)$이므로 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (6)에 의해 $\sinh\delta = 2|u|/(1 - |u|^2)$이다. (1)과 원판 (1), (2), 그리고 같은 항목의 (6)에 의해
$$
\begin{aligned}
&2\Bigl(\sinh\frac{d_{\mathfrak{H}}(z, f(z))}{2}\Bigr)^2 \\
&\quad = \cosh d_{\mathbb{D}}(u, \lambda u) - 1 \\
&\quad = \frac{2|u|^2|1 - \lambda|^2}{(1 - |u|^2)^2} \\
&\quad = \frac{|1 - \lambda|^2}{2}(\sinh\delta)^2
\end{aligned}
$$
이다. 양변을 $2$로 나누고 $0$ 이상인 제곱근을 취한다.

**4의 증명.** (2)의 동형사상으로 $f^n$은 $\lambda^n$에 대응한다. $f^n$이 항등함수인 것은 $\lambda^n = 1$일 때이고, 아니면 (2)에 의해 $p$를 고정하는 타원형이다. 위수에 관한 두 문장은 위수의 정의와 원시 $n$제곱근의 정의에서 나온다. 곧 $\lambda$의 위수가 $n$이면 $\lambda$가 생성하는 부분군은 원소가 $n$개이고([[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)) $\mu_n$에 들므로 [[roots-of-unity|1 의 n제곱근]]의 (1)에 의해 $\mu_n$이며, 거꾸로 $\mu_n$의 생성원의 위수는 $n$이다. $\lambda = \exp(2\pi i\sqrt{2})$로 두자. $n$이 자연수이고 $\lambda^n = 1$이면 원 𝕋 의 매개화의 (5), (6)에 의해 $n\sqrt{2}$가 정수이므로 $\sqrt{2}$가 유리수가 되어 [[sqrt2-is-irrational|√2는 무리수이다]]와 어긋난다. 따라서 $\lambda$의 위수는 무한하고, 점마다 (2)로 얻는 타원형 등거리사상의 위수도 무한하다.

**5의 증명.** $f(L) = L$이라 하자. 전체 (6)에 의해 $f_{\partial}$는 $L$의 두 이상점을 서로 옮긴다. 분류 (1)에 의해 $f$는 이상점을 고정하지 않으므로 둘을 맞바꾸고, $f \circ f$는 둘을 고정한다. $f \circ f$는 $p$도 고정하므로 분류 (1)에 의해 항등함수이고 $\lambda^2 = 1$, 곧 $\lambda = -1$이다. $z \in L$이면 $f$는 $z$와 $f(z)$를 맞바꾸므로 둘의 쌍곡 중점을 고정하고([[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (3)), 고정점은 $p$뿐이므로 $p$가 그 중점이다. $z$, $f(z) \in L$이므로 같은 항목의 (2)의 (i)에 의해 $p \in L$이다.

거꾸로 $\lambda = -1$이고 $p \in L$이라 하자. 원판 (6)에 의해 $\operatorname{Cay}_p(L)$은 어떤 $\zeta \in \mathbb{T}$에 대한 $\{t\zeta : -1 < t < 1\}$이고, 이 집합에 $-1$을 곱하면 자신이다. (1)에 의해 $f(L) = L$이다.

**6의 증명.** 분류 (3)의 (ii)에 의해 $h_B \circ g \circ h_B^{-1}$이 $z$를 $z + \varepsilon$으로 보내는 $B$와, $1$이거나 $-1$인 $\varepsilon$이 있다. $h_B$는 거리를 보존하는 전단사이므로 집합은 $\{d_{\mathfrak{H}}(z, z + \varepsilon) : z \in \mathfrak{H}\}$와 같고, [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (6)에 의해 그 원소는
$$
2\operatorname{arsinh}\frac{1}{2\operatorname{Im} z}
$$
이다. $\operatorname{Im} z$는 모든 양의 실수를 값으로 갖고, $r > 0$이면 $\sinh(r/2) > 0$이므로 $\operatorname{Im} z = 1/(2\sinh(r/2))$일 때 값이 $r$이다. 값은 언제나 양수이다.

**7의 증명.** 위의 $B$에 대하여 $h_B \circ g^n \circ h_B^{-1}$은 $z$를 $z + n\varepsilon$으로 보낸다. $n \ne 0$이면 이것은 항등함수가 아니고 행렬의 대각합이 $2$이므로 포물형이며 $[1 : 0]$만 고정한다. 분류 (2)에 의해 $g^n$은 포물형이고, $g^n$이 고정하는 이상점은 $g$의 것과 같은 $P$이다. $g(L) = L$이면 $g_{\partial}$는 $L$의 두 이상점을 서로 옮기므로 $(g^2)_{\partial}$는 둘을 모두 고정한다. $g^2$은 이상점을 하나만 고정하므로 모순이다.
:::

## 예시와 반례

:::example[위수가 2 인 타원형]
$f(z) = -1/z$는 $i$를 고정하고 $f'(z) = 1/z^2$이므로 $\lambda = f'(i) = -1$입니다. (1)의 식은 $2 \cdot (-1) = 0^2 - 2$로 맞습니다. $z = ti$($t > 1$)이면 $f(z) = i/t$이고 $d_{\mathfrak{H}}(z, f(z)) = 2\ln t = 2d_{\mathfrak{H}}(z, i)$입니다. (3)에서 $|1 - \lambda|/2 = 1$인 경우이고, $i$가 $z$와 $f(z)$의 쌍곡 중점입니다.
:::

:::example[높이에 따라 달라지는 포물형의 변위]
$g(z) = z + 1$이면 $d_{\mathfrak{H}}(z, g(z)) = 2\operatorname{arsinh}\dfrac{1}{2\operatorname{Im} z}$입니다. $\operatorname{Im} z = 1$이면 약 $0.962$, $\operatorname{Im} z = 10$이면 약 $0.100$, $\operatorname{Im} z = 0.1$이면 약 $4.625$입니다.
:::

:::counterexample[같은 점을 고정하지 않는 두 타원형의 합성]
$f(z) = -1/z$와 $k(z) = -4/z$는 각각 $i$와 $2i$를 고정하는 위수가 $2$인 타원형입니다. 그러나 $k(f(z)) = 4z$이므로 합성은 타원형도 아니고 위수가 유한하지도 않습니다. (2)의 부분군은 고정점 하나를 정했을 때의 말입니다.
:::

:::counterexample[하한 0 을 이루는 점이 없는 포물형]
$g(z) = z + 1$에서 $\operatorname{Im} z$를 키우면 변위는 $0$에 얼마든지 가까워지지만, 변위가 $0$인 점은 $z + 1 = z$를 만족해야 하므로 없습니다. (6)에서 하한을 최솟값으로 바꾸어 말할 수 없습니다.
:::

## 확인 질문

:::check[$\lambda = i$인 타원형 등거리사상의 위수와 $|\operatorname{tr} A|$는 얼마인가?]
$i$는 네제곱해야 처음으로 $1$이 되므로 위수는 $4$입니다. (1)에서 $(\operatorname{tr} A)^2 = 2 + 2\operatorname{Re} i = 2$이므로 $|\operatorname{tr} A| = \sqrt{2}$입니다.
:::

:::check[위수가 3 인 타원형 등거리사상이 쌍곡 직선을 자신으로 옮길 수 있는가?]
옮길 수 없습니다. (5)에 의해 $\lambda = -1$이어야 하는데, 그때의 위수는 $2$입니다.
:::
