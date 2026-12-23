---
title: 등거리사상의 예
title_en: Examples of Hyperbolic Isometries
aliases: [모듈러 군의 원소의 유형, 반바퀴 둘의 합성, examples of hyperbolic isometries]
kind: proposition
field: geometry
msc: ["51M10", "11F06"]
level: undergrad
summary: "성분이 정수인 행렬이 주는 쌍곡 등거리사상 몇 개의 유형과 고정점, 축, 이동 길이를 계산한다. 위수가 2와 3인 타원형, 가로로 미는 포물형, 이동 길이에 황금비가 나오는 쌍곡형과 미끄럼 반사를 다루고, 위수가 2인 타원형 둘의 합성이 두 고정점을 지나는 직선을 따라 미는 사상임을 보인다."
requires: [real-number-arithmetic, square-root-exists, complex-number, complex-conjugate, modulus-of-complex-number, natural-logarithm, laws-of-logarithm, complex-derivative, function-composition, group, power-in-a-group, order-of-an-element, trace, matrix-product, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, two-generators-of-sl2z, equivalent-points-in-fundamental-domain, extended-complex-plane, half-plane-automorphisms, hyperbolic-distance, hyperbolic-line, hyperbolic-segments-and-rays, isometries-of-the-half-plane, classification-of-hyperbolic-isometries, elliptic-and-parabolic-isometries, axis-and-translation-length, orientation-reversing-isometries]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3.1.3 Discrete groups, Example 3.1.12, p.76"
    checked: original
    note: "출처는 정수 행렬의 군이 자유롭게 작용하지 않는 까닭으로 −1/z 가 고정점이 i 인 elliptic 이라는 것을 든다. (1)의 (i)과 겹친다."
  - ref: martelli-geometric-topology
    loc: "2.4.2 Convexity of the distance function, Proposition 2.4.4 의 증명, p.70"
    checked: original
    note: "출처는 증명의 한 단계로, 점 m, n 에 대한 두 점 반사의 합성이 두 점을 지나는 직선을 2d(m, n) 만큼 미는 hyperbolic 이라는 것을 쓴다. 차원이 2 이면 점 반사는 미분계수가 −1 인 타원형이고 (5)가 된다."
  - ref: shifrin-differential-geometry
    loc: "Exercises 3.2 의 15(b), p.100"
    checked: original
    note: "세 유형을 기하로 설명하라는 연습문제이다. (1), (2), (3)은 유형마다 하나씩 계산한 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
행렬 $S$, $T$는 [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]]의 것, 곧
$$
S = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \quad
T = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}
$$
이고, $\rho = \dfrac{-1 + \sqrt{3}\,i}{2}$는 [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 것이다. $\jmath(z) = [z : 1]$은 [[extended-complex-plane|확장된 복소평면]], $h_A$는 [[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]], $\overline{h}_M$은 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], 타원형·포물형·쌍곡형은 [[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]], 축과 이동 길이는 [[axis-and-translation-length|쌍곡형 등거리사상의 축과 이동 길이]], 미끄럼 반사는 [[orientation-reversing-isometries|켤레가 드는 등거리사상]]의 것이다. 위수는 합성을 연산으로 하는 등거리사상의 군에서의 [[order-of-an-element|위수]]이다.

다음이 성립한다.

1. (**위수가 2 와 3 인 타원형**)
   - (i) $h_S(z) = -1/z$는 고정점이 $i$이고 위수가 $2$인 타원형 등거리사상이며 $h_S'(i) = -1$이다.
   - (ii) $h_{ST}(z) = -\dfrac{1}{z + 1}$은 고정점이 $\rho$이고 위수가 $3$인 타원형 등거리사상이며 $h_{ST}'(\rho) = \overline{\rho}$이다.
   - (iii) $h_{TS}(z) = 1 - \dfrac{1}{z}$은 고정점이 $\rho + 1$이고 위수가 $3$인 타원형 등거리사상이다.
2. (포물형) $n$이 $0$이 아닌 정수이면 $h_{T^n}(z) = z + n$은 $[1 : 0]$을 고정하는 포물형 등거리사상이고
   $$
   d_{\mathfrak{H}}(z, z + n) = 2\operatorname{arsinh}\frac{|n|}{2\operatorname{Im} z}
   $$
   이다.
3. (**쌍곡형**) $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$이면 $h_A$는 쌍곡형 등거리사상이고, 고정하는 이상점은 $\jmath\Bigl(\dfrac{1 + \sqrt{5}}{2}\Bigr)$와 $\jmath\Bigl(\dfrac{1 - \sqrt{5}}{2}\Bigr)$이다. 축은 $|z|^2 - \operatorname{Re} z - 1 = 0$, 곧 중심이 $\tfrac12$이고 반지름이 $\tfrac{\sqrt{5}}{2}$인 반원이며, 이동 길이는
   $$
   2\operatorname{arcosh}\frac{3}{2} = 2\ln\frac{3 + \sqrt{5}}{2}
   $$
   이다.
4. (**미끄럼 반사**) $M = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$이면 $\overline{h}_M(z) = 1 + \dfrac{1}{\overline{z}}$은 미끄럼 반사이고 $\overline{h}_M \circ \overline{h}_M = h_A$이다($A$는 (3)의 행렬). 축은 $h_A$의 축과 같고 이동 길이는
   $$
   2\ln\frac{1 + \sqrt{5}}{2}
   $$
   이다.
5. (**위수가 2 인 타원형 둘의 합성**) $p$, $q$가 $\mathfrak{H}$의 서로 다른 점이고 $f_p$, $f_q$가 각각 $p$, $q$를 고정하며 그 점에서의 미분계수가 $-1$인 타원형 등거리사상이면, $f_p \circ f_q$는 $p$와 $q$를 지나는 쌍곡 직선이 축이고 이동 길이가 $2d_{\mathfrak{H}}(p, q)$인 쌍곡형 등거리사상이다.
6. (위수가 3 인 타원형 둘의 합성) $h_{ST} \circ h_{TS}$는 $\jmath(0)$을 고정하는 포물형 등거리사상이다.
:::

:::english
The matrices $S$, $T$ are
$$
S = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \quad
T = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix},
$$
and $\rho = \dfrac{-1 + \sqrt{3}\,i}{2}$, as in their entries. $\jmath(z) = [z : 1]$, $h_A$, $\overline{h}_M$, elliptic and parabolic isometries and isometries of hyperbolic type, axes, translation lengths and glide reflections are those of their entries. Orders are taken in the group of isometries under composition.

The following hold.

1. (**Elliptic isometries of orders 2 and 3**)
   - (i) $h_S(z) = -1/z$ is an elliptic isometry with fixed point $i$ and order $2$, and $h_S'(i) = -1$.
   - (ii) $h_{ST}(z) = -\dfrac{1}{z + 1}$ is an elliptic isometry with fixed point $\rho$ and order $3$, and $h_{ST}'(\rho) = \overline{\rho}$.
   - (iii) $h_{TS}(z) = 1 - \dfrac{1}{z}$ is an elliptic isometry with fixed point $\rho + 1$ and order $3$.
2. (Parabolic) If $n$ is a nonzero integer, $h_{T^n}(z) = z + n$ is a parabolic isometry fixing $[1 : 0]$, and
   $$
   d_{\mathfrak{H}}(z, z + n) = 2\operatorname{arsinh}\frac{|n|}{2\operatorname{Im} z}.
   $$
3. (**Hyperbolic type**) If $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$, then $h_A$ is an isometry of hyperbolic type, and the ideal points it fixes are $\jmath\Bigl(\dfrac{1 + \sqrt{5}}{2}\Bigr)$ and $\jmath\Bigl(\dfrac{1 - \sqrt{5}}{2}\Bigr)$. Its axis is $|z|^2 - \operatorname{Re} z - 1 = 0$, that is, the semicircle with centre $\tfrac12$ and radius $\tfrac{\sqrt{5}}{2}$, and its translation length is
   $$
   2\operatorname{arcosh}\frac{3}{2} = 2\ln\frac{3 + \sqrt{5}}{2}.
   $$
4. (**A glide reflection**) If $M = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$, then $\overline{h}_M(z) = 1 + \dfrac{1}{\overline{z}}$ is a glide reflection and $\overline{h}_M \circ \overline{h}_M = h_A$, where $A$ is the matrix of (3). Its axis is the axis of $h_A$, and its translation length is
   $$
   2\ln\frac{1 + \sqrt{5}}{2}.
   $$
5. (**Composition of two elliptic isometries of order 2**) Let $p$, $q$ be distinct points of $\mathfrak{H}$, and let $f_p$, $f_q$ be elliptic isometries fixing $p$, $q$ respectively, with derivative $-1$ there. Then $f_p \circ f_q$ is an isometry of hyperbolic type whose axis is the hyperbolic line through $p$ and $q$ and whose translation length is $2d_{\mathfrak{H}}(p, q)$.
6. (Composition of two elliptic isometries of order 3) $h_{ST} \circ h_{TS}$ is a parabolic isometry fixing $\jmath(0)$.
:::

## 직관

작은 정수로 된 행렬만으로도 모든 유형이 나옵니다. 대각합이 정수이므로 절댓값이 $2$보다 작은 경우는 $0$과 $1$뿐이고, 그때의 타원형은 (1)에 나오는 것처럼 위수가 $2$이거나 $3$입니다.

(3)과 (4)에는 황금비가 나옵니다. $1 + 1/x = x$의 양의 해가 황금비이기 때문입니다. (4)의 사상을 한 번 하면 축을 따라 $2\ln\tfrac{1 + \sqrt5}{2}$만큼 가면서 뒤집고, 두 번 하면 뒤집기가 없어지고 거리는 두 배가 되어 (3)의 사상이 됩니다.

(5)는 유클리드 평면에서도 익숙한 사실입니다. 한 점에 대한 반 바퀴와 다른 점에 대한 반 바퀴를 이어 하면 두 점 사이의 거리의 두 배만큼 밀립니다. 그러나 유클리드 평면에서는 모든 점이 같은 거리만큼 밀리고, 여기서는 두 점을 지나는 직선 위에서만 그렇습니다. (6)처럼 합성이 직선을 따라 미는 것도 도는 것도 아닌 경우도 있습니다.

## 증명

:::idea
행렬의 대각합을 계산해 유형을 정하고, 고정점과 이동 길이는 앞 항목의 식에 넣는다. (5)는 반 바퀴가 직선의 거리 매개를 고정점에서 뒤집는다는 것을 쓴다.
:::

:::hint[두 반 바퀴]
$\sigma$가 $p = \sigma(a)$, $q = \sigma(b)$인 거리 매개이면 $f_p(\sigma(t)) = \sigma(2a - t)$임을 보이고, $f_q$에도 같은 말을 쓰세요.
:::

:::proof
"분류 (1)"은 [[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]], "타원 (4)"는 [[elliptic-and-parabolic-isometries|타원형과 포물형 등거리사상]], "축 (1)"은 [[axis-and-translation-length|쌍곡형 등거리사상의 축과 이동 길이]]의 번호이다. $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이고 $\det A = 1$이면 $h_A'(z) = 1/(cz + d)^2$이다([[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]]의 (1)).

**1의 증명.** 두 행렬 $S$, $T$의 항목의 (1)에 의해 $ST = \begin{pmatrix} 0 & -1 \\ 1 & 1 \end{pmatrix}$, $TS = \begin{pmatrix} 1 & -1 \\ 1 & 0 \end{pmatrix}$이다. 대각합은 $S$, $ST$, $TS$에서 차례로 $0$, $1$, $1$이므로 셋 다 타원형이고, 분류 (1)의 (i)에 의해 고정점은 $i$, $\dfrac{-1 + \sqrt{3}\,i}{2} = \rho$, $\dfrac{1 + \sqrt{3}\,i}{2} = \rho + 1$이다. $h_S'(i) = 1/i^2 = -1$이고, $h_{ST}'(\rho) = 1/(\rho + 1)^2$이다. $\rho + 1 = -\overline{\rho}$이고 $\rho^3 = 1$, $|\rho| = 1$이므로 $(\rho + 1)^2 = \overline{\rho}^2 = \rho$이고 $1/\rho = \overline{\rho}$이다. $-1$의 위수는 $2$이므로 타원 (4)에 의해 (i)의 위수는 $2$이다. $(ST)^3 = (TS)^3 = -I_2$이므로 $h_{ST}$와 $h_{TS}$의 세제곱은 항등함수이고, 둘 다 항등함수가 아니며 $3$이 소수이므로 위수는 $3$이다.

**2의 증명.** $T^n$의 대각합은 $2$이고 $h_{T^n}$은 항등함수가 아니므로 포물형이다. $[1 : 0]$을 고정하고, 거리는 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (6)이다.

**3의 증명.** $\det A = 1$, $\operatorname{tr} A = 3$이므로 쌍곡형이다. $\jmath(x)$($x$는 실수)가 고정되는 것은 $x^2 - x - 1 = 0$일 때이고, 근은 진술의 두 수이다. 계수가 $(1, -1, -1)$인 쌍곡 직선의 이상점 $[s : t]$는 $s^2 - st - t^2 = 0$을 만족하는 것이므로 같은 두 점이다. 따라서 이것이 축이고, $\bigl|z - \tfrac12\bigr|^2 = |z|^2 - \operatorname{Re} z + \tfrac14 = \tfrac54$이다. 축 (1)에 의해 $\cosh(l/2) = \tfrac32$이고, $\operatorname{arcosh}\tfrac32 = \ln\bigl(\tfrac32 + \sqrt{\tfrac54}\bigr)$이다.

**4의 증명.** $\det M = -1$, $\operatorname{tr} M = 1$이므로 [[orientation-reversing-isometries|켤레가 드는 등거리사상]]의 (2)에 의해 미끄럼 반사이다. $M^2 = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix} = A$이므로 두 번 합성하면 $h_A$이고, 같은 (2)에 의해 축이 같고 $h_A$의 이동 길이는 두 배이다. $\Bigl(\dfrac{1 + \sqrt{5}}{2}\Bigr)^2 = \dfrac{3 + \sqrt{5}}{2}$이므로 이동 길이는 $\ln\dfrac{3 + \sqrt{5}}{2} = 2\ln\dfrac{1 + \sqrt{5}}{2}$이다.

**5의 증명.** $p$와 $q$를 지나는 쌍곡 직선을 $K$, 그 거리 매개를 $\sigma$라 하고 $p = \sigma(a)$, $q = \sigma(b)$로 두자. 타원 (5)에 의해 $f_p(K) = K$이므로 $f_p \circ \sigma$는 $K$의 거리 매개이고, $t = a$에서의 값이 $p$이다. [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (1)의 (ii)에 의해 $f_p(\sigma(t))$는 언제나 $\sigma(t)$이거나 언제나 $\sigma(2a - t)$이다. 앞의 것이면 $f_p$가 $K$의 모든 점을 고정하게 되어 고정점이 하나라는 것과 어긋나므로 뒤의 것이다. 마찬가지로 $f_q(\sigma(t)) = \sigma(2b - t)$이다. 따라서
$$
f_p(f_q(\sigma(t))) = \sigma(t + 2(a - b))
$$
이다. $f_p \circ f_q$는 $h_A$ 꼴이므로 축 (7)의 $s = 2(a - b)$인 사상이고, $|s| = 2|a - b| = 2d_{\mathfrak{H}}(p, q) > 0$이다.

**6의 증명.**
$$
(ST)(TS) = \begin{pmatrix} -1 & 0 \\ 2 & -1 \end{pmatrix}
$$
의 대각합은 $-2$이고 이 행렬은 $I_2$도 $-I_2$도 아니므로 합성은 포물형이다. $\jmath(0) = [0 : 1]$은 $[0 : -1] = [0 : 1]$로 간다.
:::

## 예시와 반례

:::example[축 위의 한 점을 따라가기]
(3)의 축의 꼭대기는 $z = \tfrac12 + \tfrac{\sqrt{5}}{2}i$입니다. (4)의 사상으로 $\overline{h}_M(z) = 1 + \dfrac{z}{|z|^2}$이고 $|z|^2 = \tfrac14 + \tfrac54 = \tfrac32$이므로 상은 $\tfrac43 + \tfrac{\sqrt{5}}{3}i$입니다. $\bigl(\tfrac43 - \tfrac12\bigr)^2 + \tfrac59 = \tfrac{25}{36} + \tfrac{20}{36} = \tfrac54$이므로 다시 축 위에 있고, 오른쪽 이상점 쪽으로 내려왔습니다.
:::

:::example[두 반 바퀴로 4 를 곱하기]
$f_i(z) = -1/z$와 $f_{2i}(z) = -4/z$는 각각 $i$와 $2i$에서의 미분계수가 $-1$입니다. $f_{2i}(f_i(z)) = 4z$의 이동 길이는 $\ln 4 = 2\ln 2 = 2d_{\mathfrak{H}}(i, 2i)$로 (5)와 맞습니다. 차례를 바꾼 $f_i(f_{2i}(z)) = z/4$는 같은 축을 거꾸로 밉니다.
:::

:::counterexample[세로 쌍곡 직선을 모두 지키지만 거리를 보존하지 않는 전단사]
$z$에서의 값이 $\operatorname{Re} z + 2i\operatorname{Im} z$인 함수는 $\mathfrak{H}$에서 자신으로의 전단사이고 세로 쌍곡 직선을 모두 자신으로 옮깁니다. 그러나 $d_{\mathfrak{H}}(i, 1 + i)$의 쌍곡코사인은 $\tfrac32$이고 두 상 $2i$, $1 + 2i$의 거리의 쌍곡코사인은 $\tfrac98$이므로 쌍곡 등거리사상이 아닙니다.
:::

:::counterexample[두 타원형의 합성의 유형은 위수로 정해지지 않는다]
$h_{ST}$와 $h_{TS}$는 위수가 $3$이고 합성이 포물형입니다. 같은 $h_{ST}$를 자신과 합성하면 다시 위수가 $3$인 타원형이고, 자신의 역함수와 합성하면 항등함수입니다.
:::

## 확인 질문

:::check[$h_S \circ h_{ST}$는 어떤 사상인가?]
$S \cdot ST = S^2T = -T$이므로 $z$를 $z + 1$로 보내는 포물형 등거리사상입니다. 위수가 $2$와 $3$인 타원형의 합성이 포물형이 되는 예입니다.
:::

:::check[$f_p$가 $p$를 고정하고 그 점에서의 미분계수가 $-1$인 타원형 등거리사상일 때, $f_i \circ f_{2i} \circ f_{4i}$는 무엇인가?]
양의 실수 $a$에 대하여 $f_{ia}(z) = -a^2/z$이므로 $f_{2i}(f_{4i}(z)) = -4/(-16/z) = z/4$이고 $f_i(z/4) = -4/z$입니다. 곧 $f_{2i}$입니다. 허수축의 거리 매개 $\sigma(t) = i\exp(t)$로 보면 세 사상은 $\sigma(t)$를 차례로 $\sigma(4\ln 2 - t)$, $\sigma(2\ln 2 - t)$, $\sigma(-t)$로 보내고, 이어 하면 $\sigma(2\ln 2 - t)$로 보냅니다.
:::
