---
title: 대각합과 고정점에 의한 분류
title_en: Classification of Hyperbolic Isometries by Trace and Fixed Points
aliases: [타원형 등거리사상, 포물형 등거리사상, 쌍곡형 등거리사상, elliptic isometry, parabolic isometry, hyperbolic isometry type]
kind: theorem
field: geometry
msc: ["51M10", "30F35"]
level: undergrad
summary: "행렬식이 1인 실행렬이 주는 쌍곡 등거리사상을 항등함수만 빼고 대각합의 절댓값이 2보다 작은지, 2인지, 2보다 큰지에 따라 타원형, 포물형, 쌍곡형으로 나눈다. 이 분류는 고정점이 상반평면에 하나 있는지, 이상점에 하나 있는지, 이상점에 둘 있는지와 같고, 켤레로 바꾸어도 변하지 않는다. 종류마다 표준 꼴이 있고, 두 반사의 합성의 종류는 두 직선이 만나는지로 정해진다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, complex-number, function-composition, group, trace, trace-of-product, special-linear-group, cosine-and-sine, extended-complex-plane, moebius-transformation, half-plane-automorphisms, hyperbolic-line, hyperbolic-isometry, isometries-of-the-half-plane, hyperbolic-reflection]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "2.2.6 Elliptic, parabolic, and hyperbolic isometries, Proposition 2.2.5, p.62"
    checked: original
    note: "출처는 아무 차원의 쌍곡공간에서 항등함수가 아닌 등거리사상을 안쪽에 고정점이 있는 것, 안쪽에는 없고 경계에 정확히 하나 있는 것, 정확히 둘 있는 것으로 나누고 차례로 elliptic, parabolic, hyperbolic 이라 부른다. 뒤집는 등거리사상도 함께 나누므로 출처의 뜻으로는 반사가 elliptic 이고 미끄럼 반사가 hyperbolic 이다. 이 항목의 세 이름은 켤레가 들지 않는 것에만 쓴다. 출처는 고정점의 존재를 브라우어 정리에서 얻고, 이 항목은 이차방정식을 푼다."
  - ref: martelli-geometric-topology
    loc: "2.3.3 Isometries of H², Proposition 2.3.9, p.67"
    checked: original
    note: "출처는 항등이 아닌 PSL₂(R) 의 원소가 대각합의 절댓값이 2 보다 작은지, 같은지, 큰지에 따라 세 유형이 된다는 것을 이차방정식 cz² + (d − a)z − b = 0 과 tr²A − 4 로 증명한다. (1)의 증명과 같은 길이고, 이 항목은 c = 0 인 경우를 따로 적는다."
  - ref: shifrin-differential-geometry
    loc: "Exercises 3.2 의 15, p.100"
    checked: original
    note: "일차분수변환의 세 유형을 고정점으로 정의하고 |a + d| 와 2 의 대소로 가려진다는 것을 보이라는 연습문제이다. (1)과 겹친다."
  - ref: martelli-geometric-topology
    loc: "2.2.4 Incident, parallel, and ultraparallel subspaces, Proposition 2.2.3, p.60–61"
    checked: original
    note: "출처는 두 부분공간이 만나는 경우, 만나지 않고 무한원의 점 하나를 함께 갖는 경우, 닫힘까지 만나지 않는 경우로 나누고 차례로 incident, asymptotically parallel, ultra-parallel 이라 부른다. 차원이 2 이고 두 부분공간이 서로 다른 직선일 때 (4)의 세 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$SL_2(\mathbb{R})$는 [[special-linear-group|특수선형군]], $h_A$는 [[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]], 이상점은 [[hyperbolic-line|쌍곡 직선]], $\jmath(z) = [z : 1]$은 [[extended-complex-plane|확장된 복소평면]], $\operatorname{Isom}(\mathfrak{H})$와 $h_A$ 꼴, 이상점을 고정한다는 말은 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], 쌍곡 반사 $\operatorname{Ref}_L$은 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]]의 것이다. $\operatorname{tr} A$는 [[trace|대각합]]이고, $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이면 $a + d$이다.

**세 유형.** $f$가 $h_A$ 꼴의 쌍곡 등거리사상이고 항등함수가 아니라 하자. $f = h_A$인 $A \in SL_2(\mathbb{R})$는 $-1$배를 빼고 하나이므로 $|\operatorname{tr} A|$는 $f$로 정해진다. $f$를 $|\operatorname{tr} A| < 2$이면 **타원형 등거리사상**(elliptic isometry), $|\operatorname{tr} A| = 2$이면 **포물형 등거리사상**(parabolic isometry), $|\operatorname{tr} A| > 2$이면 **쌍곡형 등거리사상**(isometry of hyperbolic type)이라 한다. 항등함수와 $\overline{h}_M$ 꼴의 등거리사상은 어느 유형도 아니다. "쌍곡 등거리사상"은 거리를 보존하는 사상 전체를, "쌍곡형 등거리사상"은 그 가운데 이 유형을 가리킨다.

다음이 성립한다. 아래에서 $f = h_A$이고 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(\mathbb{R})$이며 $f$는 항등함수가 아니다.

1. (**고정점**)
   - (i) $f$가 타원형이면 $\mathfrak{H}$ 안의 고정점이 정확히 하나이고, 고정하는 이상점은 없다. 이때 $c \ne 0$이고 고정점은
     $$
     \frac{a - d}{2c} + i\,\frac{\sqrt{4 - (a + d)^2}}{2|c|}
     $$
     이다.
   - (ii) $f$가 포물형이면 $\mathfrak{H}$ 안에 고정점이 없고, 고정하는 이상점이 정확히 하나이다.
   - (iii) $f$가 쌍곡형이면 $\mathfrak{H}$ 안에 고정점이 없고, 고정하는 이상점이 정확히 둘이다.

   따라서 고정점과 고정하는 이상점의 개수가 유형을 정한다. 서로 다른 세 이상점을 고정하거나, $\mathfrak{H}$의 점과 이상점을 하나씩 고정하는 $h_A$ 꼴의 등거리사상은 항등함수뿐이다.
2. (켤레와 역함수) $g \in \operatorname{Isom}(\mathfrak{H})$이면 $g \circ f \circ g^{-1}$은 $h_{A'}$이고 $|\operatorname{tr} A'| = |\operatorname{tr} A|$인 $A' \in SL_2(\mathbb{R})$가 있다. 따라서 $f$와 유형이 같다. $f^{-1}$도 $f$와 유형이 같고 $|\operatorname{tr} A^{-1}| = |\operatorname{tr} A|$이다. $\mathfrak{H}$의 점 $z$가 $f$의 고정점인 것은 정확히 $g(z)$가 $g \circ f \circ g^{-1}$의 고정점일 때이고, 이상점 $P$와 $g_{\partial}(P)$에 대해서도 같다.
3. (**표준 꼴**)
   - (i) $f$가 타원형이면, 어떤 $B \in SL_2(\mathbb{R})$와 실수 $\theta$에 대하여 $h_B \circ f \circ h_B^{-1}$이 행렬 $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$가 주는 함수이다. 이때 $\sin\theta \ne 0$이고 $|\operatorname{tr} A| = 2|\cos\theta|$이다.
   - (ii) $f$가 포물형이면, 어떤 $B \in SL_2(\mathbb{R})$에 대하여 $h_B \circ f \circ h_B^{-1}$의 $z$에서의 값이 언제나 $z + 1$이거나 언제나 $z - 1$이다. 두 경우 가운데 하나만 일어난다. $\operatorname{Isom}(\mathfrak{H})$에서는 포물형이 모두 서로 켤레이다.
   - (iii) $f$가 쌍곡형이면, 어떤 $B \in SL_2(\mathbb{R})$와 실수 $\lambda > 1$에 대하여 $h_B \circ f \circ h_B^{-1}$의 $z$에서의 값이 $\lambda^2z$이다. $\lambda$는 $f$로 하나로 정해지고 $|\operatorname{tr} A| = \lambda + \lambda^{-1}$이다.
4. (**두 반사의 합성**) $L$과 $L'$이 계수가 $(a_1, b_1, c_1)$과 $(a_2, b_2, c_2)$인 서로 다른 쌍곡 직선이라 하고
   $$
   \begin{aligned}
   D_1 &= b_1^2 - 4a_1c_1, \\
   D_2 &= b_2^2 - 4a_2c_2, \\
   E &= b_1b_2 - 2a_1c_2 - 2a_2c_1
   \end{aligned}
   $$
   로 두자. $\operatorname{Ref}_L \circ \operatorname{Ref}_{L'}$은 항등함수가 아닌 $h_A$ 꼴이고 $|\operatorname{tr} A| = 2|E|/\sqrt{D_1D_2}$이다.
   - (i) 타원형인 것은 정확히 $L$과 $L'$이 만날 때, 곧 $E^2 < D_1D_2$일 때이다. 고정점은 $L$과 $L'$이 만나는 점이다.
   - (ii) 포물형인 것은 정확히 $L$과 $L'$이 이상점을 함께 가질 때, 곧 $E^2 = D_1D_2$일 때이다. 고정하는 이상점은 그 이상점이다.
   - (iii) 쌍곡형인 것은 정확히 $L$과 $L'$이 만나지도 않고 이상점을 함께 갖지도 않을 때, 곧 $E^2 > D_1D_2$일 때이다.
:::

:::english
$SL_2(\mathbb{R})$, $h_A$, ideal points, $\jmath(z) = [z : 1]$, $\operatorname{Isom}(\mathfrak{H})$, isometries of the form $h_A$, the phrase "fixes an ideal point" and the hyperbolic reflection $\operatorname{Ref}_L$ are those of their entries. $\operatorname{tr} A$ is the trace, which is $a + d$ for $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$.

**The three types.** Let $f$ be a hyperbolic isometry of the form $h_A$ that is not the identity. The $A \in SL_2(\mathbb{R})$ with $f = h_A$ is unique up to multiplication by $-1$, so $|\operatorname{tr} A|$ is determined by $f$. We call $f$ an **elliptic isometry** if $|\operatorname{tr} A| < 2$, a **parabolic isometry** if $|\operatorname{tr} A| = 2$, and an **isometry of hyperbolic type** if $|\operatorname{tr} A| > 2$. The identity and the isometries of the form $\overline{h}_M$ have none of these types. "Hyperbolic isometry" refers to every distance-preserving map, and "isometry of hyperbolic type" to those of this type.

The following hold. Below, $f = h_A$ with $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(\mathbb{R})$, and $f$ is not the identity.

1. (**Fixed points**)
   - (i) If $f$ is elliptic, it has exactly one fixed point in $\mathfrak{H}$ and fixes no ideal point. In this case $c \ne 0$ and the fixed point is
     $$
     \frac{a - d}{2c} + i\,\frac{\sqrt{4 - (a + d)^2}}{2|c|}.
     $$
   - (ii) If $f$ is parabolic, it has no fixed point in $\mathfrak{H}$ and fixes exactly one ideal point.
   - (iii) If $f$ is of hyperbolic type, it has no fixed point in $\mathfrak{H}$ and fixes exactly two ideal points.

   Hence the numbers of fixed points and of fixed ideal points determine the type. The only isometry of the form $h_A$ that fixes three distinct ideal points, or one point of $\mathfrak{H}$ and one ideal point, is the identity.
2. (Conjugates and inverses) If $g \in \operatorname{Isom}(\mathfrak{H})$, then $g \circ f \circ g^{-1} = h_{A'}$ for some $A' \in SL_2(\mathbb{R})$ with $|\operatorname{tr} A'| = |\operatorname{tr} A|$. Hence it has the same type as $f$. $f^{-1}$ has the same type as $f$ too, and $|\operatorname{tr} A^{-1}| = |\operatorname{tr} A|$. A point $z$ of $\mathfrak{H}$ is a fixed point of $f$ if and only if $g(z)$ is a fixed point of $g \circ f \circ g^{-1}$, and the same holds for an ideal point $P$ and $g_{\partial}(P)$.
3. (**Standard forms**)
   - (i) If $f$ is elliptic, then for some $B \in SL_2(\mathbb{R})$ and some real $\theta$, $h_B \circ f \circ h_B^{-1}$ is the function given by the matrix $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$. Here $\sin\theta \ne 0$ and $|\operatorname{tr} A| = 2|\cos\theta|$.
   - (ii) If $f$ is parabolic, then for some $B \in SL_2(\mathbb{R})$ the value of $h_B \circ f \circ h_B^{-1}$ at $z$ is always $z + 1$ or always $z - 1$. Only one of the two cases occurs. In $\operatorname{Isom}(\mathfrak{H})$ all parabolic isometries are conjugate to each other.
   - (iii) If $f$ is of hyperbolic type, then for some $B \in SL_2(\mathbb{R})$ and some real $\lambda > 1$ the value of $h_B \circ f \circ h_B^{-1}$ at $z$ is $\lambda^2z$. The number $\lambda$ is determined by $f$, and $|\operatorname{tr} A| = \lambda + \lambda^{-1}$.
4. (**Compositions of two reflections**) Let $L$ and $L'$ be distinct hyperbolic lines with coefficients $(a_1, b_1, c_1)$ and $(a_2, b_2, c_2)$, and put
   $$
   \begin{aligned}
   D_1 &= b_1^2 - 4a_1c_1, \\
   D_2 &= b_2^2 - 4a_2c_2, \\
   E &= b_1b_2 - 2a_1c_2 - 2a_2c_1.
   \end{aligned}
   $$
   Then $\operatorname{Ref}_L \circ \operatorname{Ref}_{L'}$ is of the form $h_A$ and not the identity, and $|\operatorname{tr} A| = 2|E|/\sqrt{D_1D_2}$.
   - (i) It is elliptic if and only if $L$ and $L'$ meet, that is, if and only if $E^2 < D_1D_2$. The fixed point is the point where $L$ and $L'$ meet.
   - (ii) It is parabolic if and only if $L$ and $L'$ share an ideal point, that is, if and only if $E^2 = D_1D_2$. The fixed ideal point is that ideal point.
   - (iii) It is of hyperbolic type if and only if $L$ and $L'$ neither meet nor share an ideal point, that is, if and only if $E^2 > D_1D_2$.
:::

## 직관

$h_A(z) = z$를 풀면 계수가 실수인 이차방정식이 나옵니다. 근이 켤레인 두 허수이면 하나는 상반평면에, 하나는 그 아래에 있습니다. 근이 실수이면 상반평면에는 고정점이 없고 가장자리의 이상점이 고정됩니다. 근이 하나로 겹치는지 둘로 갈라지는지가 포물형과 쌍곡형을 나눕니다. 이차방정식에서 근의 종류를 정하는 수를 계산하면 $(\operatorname{tr} A)^2 - 4$가 되므로, 대각합 하나만 보면 유형을 압니다.

움직이는 모습도 셋이 다릅니다. 타원형은 한 점 둘레로 도는 사상, 포물형은 한쪽 가장자리의 점을 붙들고 미끄러지는 사상으로 $z$를 $z + 1$로 보내는 것이 본보기입니다. 쌍곡형은 두 이상점을 잇는 직선을 따라 미는 사상이고 $z$를 $4z$로 보내는 것이 그 예입니다.

(4)는 거울 두 장으로 같은 것을 봅니다. 거울이 만나면 만나는 점 둘레로 돌고, 만나지 않으면 한쪽으로 밀립니다. 가장자리의 한 점에서만 닿는 거울 두 장이 그 사이의 경우입니다.

## 증명

:::idea
$h_A(z) = z$를 $c$가 $0$인지에 따라 푼다. 켤레는 고정점을 옮기고 대각합을 보존한다. 표준 꼴은 고정점을 $i$나 $[1 : 0]$, $\jmath(0)$으로 옮겨 얻는다. 두 반사의 합성에서는 반사 하나가 합성을 그 역함수로 바꾼다는 것을 쓴다.
:::

:::hint[이차방정식]
$cz^2 + (d - a)z - b = 0$에서 $(2cz + d - a)^2 = (\operatorname{tr} A)^2 - 4$입니다. $ad - bc = 1$을 쓰세요.
:::

:::hint[두 반사]
$g = \operatorname{Ref}_L \circ \operatorname{Ref}_{L'}$이면 $\operatorname{Ref}_L \circ g \circ \operatorname{Ref}_L = g^{-1}$입니다. $g$가 고정하는 이상점이 하나뿐이면 $\operatorname{Ref}_L$은 그 이상점을 어디로 보내나요?
:::

:::proof
"전체 (2)"는 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], "자기동형 (3)"은 [[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]], "반사 (1)"은 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]], "직선 (5)"는 [[hyperbolic-line|쌍곡 직선]]의 번호이다. $D = (a + d)^2 - 4$로 두면 $ad - bc = 1$이므로 $D = (a - d)^2 + 4bc$이다. 자기동형 (3)에 의해 $h_A$가 항등함수인 것은 $A = I_2$이거나 $A = -I_2$일 때이므로, 여기서 $A$는 둘 다 아니다.

**1의 증명.** $z \in \mathfrak{H}$가 고정점인 것은 $cz^2 + (d - a)z - b = 0$일 때이고, 이상점 $[s : t]$가 고정되는 것은 $[as + bt : cs + dt] = [s : t]$, 곧
$$
cs^2 + (d - a)st - bt^2 = 0
$$
일 때이다.

$c = 0$인 경우. $ad = 1$이므로 $D = (a - d)^2 \ge 0$이다. 둘째 식은 $t\bigl((d - a)s - bt\bigr) = 0$이고 $[1 : 0]$은 언제나 고정된다. $a \ne d$이면 $D > 0$이고, 고정되는 이상점은 $[1 : 0]$과 이와 다른 $[b : d - a]$ 둘이며, 첫째 식의 해 $z = b/(d - a)$는 실수여서 $\mathfrak{H}$에 고정점이 없다. $a = d$이면 $a^2 = 1$이고 $D = 0$이며, $A \ne \pm I_2$에서 $b \ne 0$이므로 첫째 식에는 해가 없고 고정되는 이상점은 $[1 : 0]$ 하나이다.

$c \ne 0$인 경우. $[1 : 0]$은 고정되지 않고, 나머지 이상점은 실수 $u$에 대한 $\jmath(u)$이다. $z$가 $\mathfrak{H}$의 점이거나 실수일 때 $cz^2 + (d - a)z - b = 0$은
$$
(2cz + d - a)^2 = D
$$
와 같은 말이다. $D \ge 0$이면 $2cz + d - a$가 실수이어야 하므로 $z$는 실수이고, 실근은 $D = 0$일 때 하나, $D > 0$일 때 둘이다. $D < 0$이면 실근이 없고 $2cz = a - d \pm i\sqrt{-D}$이며, 허수부가 양수인 $z$는 진술의 것 하나이다.

$|\operatorname{tr} A| < 2$, $= 2$, $> 2$는 각각 $D < 0$, $= 0$, $> 0$이고 $D < 0$이면 $c \ne 0$이므로 (i), (ii), (iii)이 성립한다. 셋은 고정점과 고정하는 이상점의 개수가 $(1, 0)$, $(0, 1)$, $(0, 2)$로 서로 다르므로 나머지 문장이 나온다.

**2의 증명.** $g = h_B$($B \in SL_2(\mathbb{R})$)이면 전체 (2)에 의해 $A' = BAB^{-1}$이고 [[trace-of-product|곱의 대각합]]의 (3)에 의해 대각합이 같다. $g = \operatorname{ref}_0$이면 [[hyperbolic-isometry|쌍곡 등거리사상]]의 (2)에 의해 $A' = \begin{pmatrix} a & -b \\ -c & d \end{pmatrix}$이고 대각합이 같다. $\overline{h}_M$ 꼴은 $h_B$ 꼴과 $\operatorname{ref}_0$의 합성이므로 일반의 $g$에서도 성립한다. $A^{-1} = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$이므로 대각합이 $A$와 같다. 고정점에 대한 문장은 $g(f(g^{-1}(g(z)))) = g(f(z))$에서, 이상점에 대한 문장은 전체 (6)의 (i)에서 나온다.

**3의 증명.** (i) $f$의 고정점을 $p$라 하면 자기동형 (4)에 의해 $h_{B^{-1}}(i) = p$인 $B \in SL_2(\mathbb{R})$가 있고, $h_B \circ f \circ h_B^{-1}$은 $i$를 고정한다. 자기동형 (5)에 의해 진술의 꼴이다. $\sin\theta = 0$이면 이 행렬은 $I_2$이거나 $-I_2$이므로 $f$가 항등함수가 되어 어긋난다. 대각합은 (2)이다.

(ii) $f$가 고정하는 이상점을 $[s : t]$($s$, $t$는 실수)라 하고 $r = s^2 + t^2$으로 두면
$$
B_1 = \begin{pmatrix} s/r & t/r \\ -t & s \end{pmatrix}
$$
은 $SL_2(\mathbb{R})$의 원소이고 $[s : t]$를 $[1 : 0]$으로 보낸다. $h_{B_1} \circ f \circ h_{B_1}^{-1}$은 $[1 : 0]$을 고정하는 포물형이므로 (1)의 증명에 의해 $z$에서의 값이 $z + \beta$이고 $\beta$는 $0$이 아닌 실수이다. 여기에 $z$를 $z/|\beta|$로 보내는 $h_{B_2}$로 켤레를 취하면 $z + \beta/|\beta|$이다. $B = B_2B_1$로 두면 된다.

두 경우가 함께 일어나면 $h_C(z + 1) = h_C(z) - 1$이 모든 $z$에서 성립하는 $C \in SL_2(\mathbb{R})$가 있다. (2)에 의해 $h_C$는 $z + 1$의 고정 이상점 $[1 : 0]$을 $z - 1$의 고정 이상점 $[1 : 0]$으로 보내므로 $C = \begin{pmatrix} k & l \\ 0 & 1/k \end{pmatrix}$이고 $h_C(z) = k^2z + kl$이다. 그러면 $h_C(z + 1) = h_C(z) + k^2$이고 $k^2 = -1$이 되어 모순이다. $\operatorname{ref}_0$을 쓰면
$$
\operatorname{ref}_0(\operatorname{ref}_0(z) + 1) = z - 1
$$
이므로 $\operatorname{Isom}(\mathfrak{H})$에서는 두 경우가 서로 켤레이다.

(iii) $f$가 고정하는 두 이상점을 $P$, $Q$라 하자. 직선 (5)의 (ii)와 (6)에 의해 $P$, $Q$를 이상점으로 갖는 쌍곡 직선이 있고, 그것을 허수축으로 보내는 $h_{B_1}$이 있다. 이때 $B_1P$, $B_1Q$는 어떤 차례로 $\jmath(0)$과 $[1 : 0]$이다. $h_{B_1} \circ f \circ h_{B_1}^{-1} = h_C$는 두 이상점을 고정하므로 $C$는 대각행렬이고, $C$를 $-C$로 바꾸어도 되므로 $C = \begin{pmatrix} \mu & 0 \\ 0 & 1/\mu \end{pmatrix}$, $\mu > 0$이라 해도 된다. $f$가 항등함수가 아니므로 $\mu \ne 1$이다. $\mu > 1$이면 끝이다. $\mu < 1$이면 $z$를 $-1/z$로 보내는 $h_S$로 켤레를 취한다. $-1/(\mu^2 \cdot (-1/z)) = \mu^{-2}z$이므로 $\lambda = 1/\mu$로 두면 된다. $|\operatorname{tr} A| = \lambda + \lambda^{-1}$은 (2)이다. $1 < \lambda < \lambda'$이면
$$
\begin{aligned}
&(\lambda' + 1/\lambda') - (\lambda + 1/\lambda) \\
&\quad = (\lambda' - \lambda)\Bigl(1 - \frac{1}{\lambda\lambda'}\Bigr) > 0
\end{aligned}
$$
이므로 $\lambda$는 하나로 정해진다.

**4의 증명.** $L \ne L'$이므로 반사 (2)에 의해 $\operatorname{Ref}_L \ne \operatorname{Ref}_{L'}$이고, $\operatorname{Ref}_{L'}$은 자신이 역함수이므로 $g = \operatorname{Ref}_L \circ \operatorname{Ref}_{L'}$은 항등함수가 아니다. 두 반사의 행렬 $M_1$, $M_2$에 대하여 전체 (2)에 의해 $g = h_{M_1M_2}$이고
$$
\begin{aligned}
&M_1M_2 \\
&\ = \begin{pmatrix} -b_1 & -2c_1 \\ 2a_1 & b_1 \end{pmatrix}\begin{pmatrix} -b_2 & -2c_2 \\ 2a_2 & b_2 \end{pmatrix}
\end{aligned}
$$
의 대각합은 $2b_1b_2 - 4a_2c_1 - 4a_1c_2 = 2E$, 행렬식은 $D_1D_2 > 0$이다. $\sqrt{D_1D_2}$로 나누어 행렬식을 $1$로 맞추면 대각합의 식이 나온다. 따라서 세 유형은 $E^2$과 $D_1D_2$의 대소에 대응한다.

(i) $p \in L \cap L'$이면 $g(p) = p$이므로 (1)에 의해 $g$는 타원형이고 고정점은 $p$이다. 거꾸로 $g$가 타원형이고 $g(p) = p$이면 $\operatorname{Ref}_L(p) = \operatorname{Ref}_{L'}(p)$이다. 이 점을 $q$라 하자. $q \ne p$이면 반사 (5)에 의해 $L$과 $L'$이 모두 $p$와 $q$의 쌍곡 수직이등분선이어서 $L = L'$이 되므로, $q = p$이고 반사 (1)에 의해 $p \in L \cap L'$이다.

(ii) $L$과 $L'$이 이상점 $P$를 함께 가지면 $g$는 반사 (1)에 의해 $P$를 고정하므로 타원형이 아니다. $P$를 $[1 : 0]$으로 보내는 $h_B$로 켤레를 취하면, 반사 (3)과 직선 (5)의 (i)에 의해 두 직선은 $\operatorname{Re} z = x_1$, $\operatorname{Re} z = x_2$이고 $x_1 \ne x_2$이다. 그러면 켤레는 $z$를 $2x_1 - \overline{(2x_2 - \overline{z})} = z + 2(x_1 - x_2)$로 보내므로 포물형이고, (2)에 의해 $g$도 포물형이며 고정하는 이상점은 $P$이다. 거꾸로 $g$가 포물형이고 고정하는 이상점이 $P$라 하자. $\operatorname{Ref}_L \circ g \circ \operatorname{Ref}_L = \operatorname{Ref}_{L'} \circ \operatorname{Ref}_L = g^{-1}$이므로, (2)에 의해 $\operatorname{Ref}_L$은 $P$를 $g^{-1}$이 고정하는 이상점, 곧 다시 $P$로 보낸다. $\operatorname{Ref}_{L'} = \operatorname{Ref}_L \circ g$도 $P$를 고정한다. 반사 (1)에 의해 $P$는 $L$과 $L'$의 이상점이다. (iii)은 (i)과 (ii)를 뺀 나머지 경우이다.
:::

## 예시와 반례

:::example[행렬 넷의 유형]
$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$은 대각합이 $0$이므로 타원형이고, (1)의 식에서 고정점은 $i\sqrt{4}/2 = i$입니다. $\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$은 대각합이 $2$이고 $z$를 $z + 3$으로 보내는 포물형입니다. $\begin{pmatrix} -3 & 4 \\ -1 & 1 \end{pmatrix}$은 행렬식이 $-3 + 4 = 1$, 대각합이 $-2$이므로 포물형입니다. $-z^2 + 4z - 4 = 0$에서 고정하는 이상점은 $\jmath(2)$입니다. $\begin{pmatrix} 2 & 0 \\ 0 & 1/2 \end{pmatrix}$은 대각합이 $5/2$이고 $z$를 $4z$로 보내는 쌍곡형이며 $\jmath(0)$과 $[1 : 0]$을 고정합니다.
:::

:::example[두 반원에 대한 반사의 합성]
$L$이 $|z| = 1$, $L'$이 $|z| = 2$이면 계수는 $(1, 0, -1)$, $(1, 0, -4)$이고 $D_1 = 4$, $D_2 = 16$, $E = 8 + 2 = 10$입니다. $E^2 = 100 > 64$이므로 쌍곡형입니다. 직접 계산하면 $\operatorname{Ref}_{L'}(z) = 4/\overline{z}$이고 $\operatorname{Ref}_L(4/\overline{z}) = z/4$입니다. 대각합의 절댓값은 $2 \cdot 10/8 = 5/2$이고, $\lambda = 2$일 때의 $\lambda + \lambda^{-1}$과 같습니다.
:::

:::counterexample[행렬식을 1 로 맞추지 않은 대각합]
$A = \begin{pmatrix} 4 & 0 \\ 0 & 4 \end{pmatrix}$의 대각합은 $8$이지만 $h_A$는 항등함수입니다. $\begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}$의 대각합은 $2$이지만 행렬식이 $2$여서 $\sqrt{2}$로 나누면 대각합이 $\sqrt{2}$이고 타원형입니다. $|\operatorname{tr} A|$와 $2$를 견주는 것은 $\det A = 1$일 때의 말입니다.
:::

:::counterexample[z + 1 과 z - 1 은 일차분수변환으로 켤레가 아니다]
두 사상은 대각합이 같고 고정하는 이상점도 $[1 : 0]$으로 같습니다. 그러나 (3)의 (ii)에 의해 $h_B$로는 하나를 다른 하나의 켤레로 만들 수 없습니다. $\operatorname{ref}_0$으로는 됩니다. 대각합이 같다고 $h_B$에 의한 켤레가 되는 것은 아닙니다.
:::

## 확인 질문

:::check[$h_A$ 꼴의 등거리사상이 $\mathfrak{H}$에서 두 점을 고정할 수 있는가?]
항등함수일 때만 그렇습니다. (1)에 의해 항등함수가 아니면 $\mathfrak{H}$ 안의 고정점은 많아야 하나입니다.
:::

:::check[$\operatorname{Re} z = 0$과 $|z - 2| = 1$에 대한 두 쌍곡 반사의 합성은 어느 유형인가?]
쌍곡형입니다. 반원의 점은 실수부가 $1$보다 크므로 두 직선은 만나지 않고, 이상점은 $\jmath(0)$, $[1 : 0]$과 $\jmath(1)$, $\jmath(3)$이어서 함께 갖는 것이 없습니다. 식으로는 계수가 $(0, 1, 0)$과 $(1, -4, 3)$이고 $D_1 = 1$, $D_2 = 4$, $E = -4$여서 $16 > 4$입니다.
:::
