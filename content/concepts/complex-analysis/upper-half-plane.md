---
title: 상반평면
title_en: Upper Half-Plane
aliases: [위쪽 반평면, 허수부가 양수인 복소수 전체, complex upper half plane, Poincaré upper half-plane]
kind: definition
field: complex-analysis
msc: ["30", "11"]
level: undergrad
summary: "허수부가 양수인 복소수 전체의 집합이다. 열린집합이고 모든 점에 대해 별 모양인 영역이며, 실수를 더하기, 양의 실수를 곱하기, z 를 −1/z 로 보내기에 대해 닫혀 있다. 그 콤팩트 부분집합에서는 허수부가 어떤 양수보다 작아지지 않는다."
requires: [complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, complex-plane-as-metric-space, open-set-in-metric-space, star-shaped-open-set, zero-derivative-on-a-region, right-half-plane, compact-subsets-of-complex-plane, continuity-of-complex-operations, subspace-and-continuity]
sources:
  - ref: stein-modular-forms
    loc: "1.1절, p.1–2; 1.6절 Exercise 1.1, p.11"
    checked: original
    note: "용어의 근거이다. 출처는 'complex upper half plane' 을 {z ∈ ℂ : Im(z) > 0} 으로 정하고 작은 프락투어 𝔥 로 쓴다. 이 항목은 큰 글자 𝕳 를 쓴다. 출처 p.2 는 행렬 S 가 z 를 −1/z 로, T 가 z + 1 로 보내는 함수를 준다고 하며, 이것은 (3)의 경우이다. Exercise 1.1 은 행렬식이 양수인 실행렬이 주는 변환이 허수부의 부호를 지킨다는 문제이고, (3)의 세 함수 z + b, tz, −1/z 는 그 특별한 경우이다."
  - ref: cohen-introduction-modular-forms
    loc: "3.1절, p.10"
    checked: original
    note: "출처는 같은 집합을 'The Poincaré upper half-plane' 이라 부른다. 출처의 'completed upper half-plane' 은 여기에 유리수와 i∞ 를 더한 다른 집합이고, 이 항목은 다루지 않는다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/Analysis/Complex/UpperHalfPlane/Basic.lean:168 (im_inv_neg_coe_pos), 184 (posRealAction), 212 (AddAction), 253 (isOpen_upperHalfPlaneSet); Mathlib/Analysis/Complex/UpperHalfPlane/MoebiusAction.lean:377 (coe_J_smul)"
    checked: original
    note: "(1)의 열린집합이라는 것과 (3)의 네 함수가 상반평면을 지킨다는 것이 이 줄들에 있다. (3)의 −z̄ 는 출처에서 행렬식이 −1 인 행렬 J 의 작용으로 나온다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions 첫 문단, p.1"
    checked: original
    note: "출처는 같은 집합을 'upper-half plane' 이라 부르고 {τ ∈ ℂ : Im τ > 0} 으로 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레 $\overline{z}$는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리, 열린 공 $B(a, r)$와 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. "$p$에 대해 별 모양"과 별 모양 열린집합은 [[star-shaped-open-set|별 모양 열린집합]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], $\mathbb{H}_0$은 [[right-half-plane|오른쪽 반평면]], 콤팩트 부분집합은 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 것이다.

**상반평면.** 허수부가 양수인 복소수 전체의 집합
$$
\mathfrak{H} = \{z \in \mathbb{C} : 0 < \operatorname{Im} z\}
$$
를 **상반평면**(upper half-plane)이라 한다.

다음이 성립한다.

1. (모양) $\mathfrak{H}$는 열린집합이고 공집합이 아니다. $u$, $v \in \mathfrak{H}$이고 $0 \le t \le 1$이면 $u + t(v - u) \in \mathfrak{H}$이다. 따라서 $\mathfrak{H}$는 그 모든 점에 대해 별 모양이고, 별 모양 열린집합이며 영역이다.
2. (좌표) 실수 $x$, $y$에 대하여 $x + yi \in \mathfrak{H}$인 것은 정확히 $0 < y$일 때이다. 복소수 $w$에 대하여 $\operatorname{Im}(iw) = \operatorname{Re} w$이고, $iw \in \mathfrak{H}$인 것은 정확히 $w \in \mathbb{H}_0$일 때이다. 곧 $\mathfrak{H} = \{iw : w \in \mathbb{H}_0\}$이다.
3. (옮기기) $z \in \mathfrak{H}$이고 $b$가 실수, $t$가 양의 실수이면 $z \ne 0$이고 네 복소수 $z + b$, $tz$, $-1/z$, $-\overline{z}$는 모두 $\mathfrak{H}$의 점이며
   $$
   \begin{aligned}
   \operatorname{Im}(z + b) &= \operatorname{Im} z, \\
   \operatorname{Im}(tz) &= t \operatorname{Im} z, \\
   \operatorname{Im}(-1/z) &= \frac{\operatorname{Im} z}{|z|^2}, \\
   \operatorname{Im}(-\overline{z}) &= \operatorname{Im} z
   \end{aligned}
   $$
   이다.
4. (점마다의 원판) $a \in \mathfrak{H}$이고 $r = (\operatorname{Im} a)/2$이면 $r > 0$이고, $C(a, r)$의 모든 점 $z$에서 $r \le \operatorname{Im} z$이고 $|z| \le |a| + r$이다. 따라서 $B(a, r) \subseteq C(a, r) \subseteq \mathfrak{H}$이다.
5. (콤팩트인 직사각형) $X$, $Y$가 실수이고 $y_0$이 양의 실수이면
   $$
   \begin{aligned}
   \{z \in \mathbb{C} :\ &|\operatorname{Re} z| \le X, \\
   &y_0 \le \operatorname{Im} z \le Y\}
   \end{aligned}
   $$
   는 $\mathbb{C}$의 콤팩트 부분집합이고 $\mathfrak{H}$의 부분집합이다. $X < 0$이거나 $Y < y_0$이면 이 집합은 공집합이다.
6. (콤팩트 부분집합의 여유) $K \subseteq \mathfrak{H}$가 $\mathbb{C}$의 콤팩트 부분집합이면, 양의 실수 $y_0$과 실수 $R \ge 1$이 있어 모든 $z \in K$에서 $y_0 \le \operatorname{Im} z$이고 $|z| \le R$이다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$ and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$ and the convention of writing a real number in place of a complex number are those of the entry on the field of complex numbers; the conjugate $\overline{z}$ and the modulus are those of the entries on the complex conjugate and the modulus. The metric of $\mathbb{C}$, open balls $B(a, r)$ and closed balls $C(a, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. "Star-shaped with respect to $p$" and star-shaped open sets, regions, $\mathbb{H}_0$ and compact subsets are those of the entries on star-shaped open sets, on regions and functions with zero derivative, on right half-planes and on compact subsets of the complex plane.

**Upper half-plane.** The set of all complex numbers with positive imaginary part,
$$
\mathfrak{H} = \{z \in \mathbb{C} : 0 < \operatorname{Im} z\},
$$
is called the **upper half-plane**.

The following hold.

1. (Shape) $\mathfrak{H}$ is an open set and is not empty. If $u$, $v \in \mathfrak{H}$ and $0 \le t \le 1$, then $u + t(v - u) \in \mathfrak{H}$. Hence $\mathfrak{H}$ is star-shaped with respect to each of its points, and it is a star-shaped open set and a region.
2. (Coordinates) For real numbers $x$, $y$, we have $x + yi \in \mathfrak{H}$ exactly when $0 < y$. For a complex number $w$, $\operatorname{Im}(iw) = \operatorname{Re} w$, and $iw \in \mathfrak{H}$ exactly when $w \in \mathbb{H}_0$. That is, $\mathfrak{H} = \{iw : w \in \mathbb{H}_0\}$.
3. (Moving points) If $z \in \mathfrak{H}$, $b$ is a real number and $t$ is a positive real number, then $z \ne 0$, the four complex numbers $z + b$, $tz$, $-1/z$, $-\overline{z}$ all lie in $\mathfrak{H}$, and
   $$
   \begin{aligned}
   \operatorname{Im}(z + b) &= \operatorname{Im} z, \\
   \operatorname{Im}(tz) &= t \operatorname{Im} z, \\
   \operatorname{Im}(-1/z) &= \frac{\operatorname{Im} z}{|z|^2}, \\
   \operatorname{Im}(-\overline{z}) &= \operatorname{Im} z.
   \end{aligned}
   $$
4. (A disc at each point) If $a \in \mathfrak{H}$ and $r = (\operatorname{Im} a)/2$, then $r > 0$, and $r \le \operatorname{Im} z$ and $|z| \le |a| + r$ for every point $z$ of $C(a, r)$. Hence $B(a, r) \subseteq C(a, r) \subseteq \mathfrak{H}$.
5. (Compact rectangles) If $X$, $Y$ are real numbers and $y_0$ is a positive real number, then
   $$
   \begin{aligned}
   \{z \in \mathbb{C} :\ &|\operatorname{Re} z| \le X, \\
   &y_0 \le \operatorname{Im} z \le Y\}
   \end{aligned}
   $$
   is a compact subset of $\mathbb{C}$ and a subset of $\mathfrak{H}$. If $X < 0$ or $Y < y_0$, this set is empty.
6. (Room in compact subsets) If $K \subseteq \mathfrak{H}$ is a compact subset of $\mathbb{C}$, there are a positive real number $y_0$ and a real number $R \ge 1$ such that $y_0 \le \operatorname{Im} z$ and $|z| \le R$ for every $z \in K$.
:::

## 직관

복소평면에 실수를 가로로 놓았을 때 그 가로선보다 위에 있는 점을 모두 모은 것이 $\mathfrak{H}$입니다. 가로선 자신은 들어가지 않습니다.

$\mathfrak{H}$는 오른쪽 반평면 $\mathbb{H}_0$을 $i$배, 곧 왼쪽으로 직각만큼 돌린 것입니다. 그래서 $\mathbb{H}_0$에서 성립하는 사실은 대개 $\mathfrak{H}$에서도 성립합니다. 두 집합을 따로 이름 붙이는 까닭은 쓰이는 자리가 다르기 때문입니다. $\mathbb{H}_0$은 $x$가 실수일 때의 $\exp(-xw)$ 꼴 식에, $\mathfrak{H}$는 $\exp(2\pi i z)$ 꼴 식에 자연스럽습니다.

(3)의 옮기기 가운데 이 강의가 거듭 쓰는 것은 $z + 1$과 $-1/z$입니다. $z$를 $-1/z$로 보내면, 원점에서 거리가 $1$보다 가까운 점은 허수부가 커지고 $1$보다 먼 점은 허수부가 작아집니다. 원점에서의 거리가 정확히 $1$인 점의 허수부는 그대로입니다.

(4)와 (6)은 급수를 다룰 때 쓰는 여유입니다. 가로선에 다가가는 점들에서는 여러 어림이 나빠지지만, 콤팩트 부분집합 안에서는 가로선까지의 거리가 어떤 양수보다 작아지지 않습니다.

## 증명

:::proof
**2의 증명.** $\operatorname{Im}(x + yi) = y$이므로 첫 문장이 성립한다. [[complex-number]]의 (4)에 의해 $\operatorname{Im}(wi) = \operatorname{Re} w$이므로, $iw \in \mathfrak{H}$인 것은 정확히 $0 < \operatorname{Re} w$일 때, 곧 $w \in \mathbb{H}_0$일 때이다. $z \in \mathfrak{H}$이면 $w = -iz$에서 $iw = z$이므로 $w \in \mathbb{H}_0$이고, 마지막 등식이 성립한다.

**4의 증명.** $0 < \operatorname{Im} a$이므로 $r > 0$이다. $|z - a| \le r$이면 [[modulus-of-complex-number]]의 (6)에 의해 $|\operatorname{Im} z - \operatorname{Im} a| \le |z - a| \le r$이므로 $\operatorname{Im} z \ge \operatorname{Im} a - r = r > 0$이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)에 의해 $|z| \le |a| + |z - a| \le |a| + r$이다.

**1의 증명.** (4)에 의해 $\mathfrak{H}$의 점 $a$마다 $B(a, r) \subseteq \mathfrak{H}$인 $r > 0$이 있으므로 $\mathfrak{H}$는 열린집합이다. $i \in \mathfrak{H}$이므로 공집합이 아니다. $u$, $v \in \mathfrak{H}$이고 $0 \le t \le 1$이면 [[complex-field]]의 (2)의 (ii)에 의해
$$
\begin{aligned}
&\operatorname{Im}(u + t(v - u)) \\
&\quad = (1 - t)\operatorname{Im} u + t \operatorname{Im} v
\end{aligned}
$$
이다. $1 - t$와 $t$는 $0$ 이상이고 둘 가운데 하나는 양수이므로 이 값은 양수이다. 따라서 $\mathfrak{H}$는 그 모든 점 $u$에 대해 별 모양이고, 공집합이 아니므로 별 모양 열린집합이다. [[star-shaped-open-set|별 모양 열린집합]]의 (2)에 의해 영역이다.

**3의 증명.** $\operatorname{Im} 0 = 0$이므로 $z \ne 0$이다. $b$의 허수부는 $0$이므로 $\operatorname{Im}(z + b) = \operatorname{Im} z$이고, [[complex-field]]의 (2)의 (ii)에 의해 $\operatorname{Im}(tz) = t \operatorname{Im} z$이다. [[modulus-of-complex-number]]의 (4)에 의해 $-1/z = -\overline{z}/|z|^2$이다. [[complex-conjugate]]의 (1)에 의해 $\operatorname{Im}(-\overline{z}) = \operatorname{Im} z$이므로 $\operatorname{Im}(-1/z) = \operatorname{Im} z / |z|^2$이다. 네 값은 모두 양수이다.

**5의 증명.** 이 집합을 $Q$라 하자. $Q$의 점의 허수부는 $y_0 > 0$ 이상이므로 $Q \subseteq \mathfrak{H}$이다. $|\operatorname{Re} z| \ge 0$이므로 $X < 0$이거나 $Y < y_0$이면 $Q = \emptyset$이고, $\emptyset$은 콤팩트 부분집합이다([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (2)). $X \ge 0$이고 $Y \ge y_0$이라 하자.

$Q$는 유계이다. $z \in Q$이면 [[modulus-of-complex-number]]의 (6)에 의해 $|z| \le |\operatorname{Re} z| + |\operatorname{Im} z| \le X + Y$이기 때문이다.

$Q$는 닫힌집합이다. $p \notin Q$라 하자. 그러면 세 실수 $|\operatorname{Re} p| - X$, $y_0 - \operatorname{Im} p$, $\operatorname{Im} p - Y$ 가운데 양수인 것이 있다. 그것을 $s$라 하자. $|z - p| < s$이면 $|\operatorname{Re} z - \operatorname{Re} p| < s$이고 $|\operatorname{Im} z - \operatorname{Im} p| < s$이므로, 차례로 $|\operatorname{Re} z| > |\operatorname{Re} p| - s = X$이거나 $\operatorname{Im} z < \operatorname{Im} p + s = y_0$이거나 $\operatorname{Im} z > \operatorname{Im} p - s = Y$이다. 어느 경우에나 $z \notin Q$이다. 따라서 $B(p, s) \cap Q = \emptyset$이고 $Q$는 닫힌집합이다. [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)에 의해 $Q$는 콤팩트 부분집합이다.

**6의 증명.** $K = \emptyset$이면 $y_0 = R = 1$로 두면 된다. $K \ne \emptyset$이라 하자. [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)에 의해 모든 $z \in K$에서 $|z| \le M$인 실수 $M$이 있고, $R = \max\{M, 1\}$로 둔다. $z$에서의 값이 $\operatorname{Im} z$인 함수 $\mathbb{C} \to \mathbb{R}$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2)에 의해 연속이므로, 그 $K$로의 제한도 연속이다([[subspace-and-continuity]]의 (2)). 복소평면의 콤팩트 집합의 (4)의 (i)에 의해 모든 $z \in K$에서 $\operatorname{Im} c' \le \operatorname{Im} z$인 $c' \in K$가 있다. $y_0 = \operatorname{Im} c'$으로 두면 $c' \in \mathfrak{H}$이므로 $y_0 > 0$이다.
:::

## 예시와 반례

:::example[$z = \dfrac{1 + i}{2}$를 네 가지로 옮기기]
$\operatorname{Im} z = 1/2$이고 $|z|^2 = 1/4 + 1/4 = 1/2$입니다. $z + 3 = \dfrac{7 + i}{2}$의 허수부는 그대로 $1/2$이고, $4z = 2 + 2i$의 허수부는 $2$입니다. $-1/z = -\overline{z}/|z|^2 = -(1 - i) = -1 + i$의 허수부는 $1$로, $\operatorname{Im} z/|z|^2 = (1/2)/(1/2)$과 맞습니다. $-\overline{z} = \dfrac{-1 + i}{2}$는 $z$를 허수축에 비춘 점입니다.
:::

:::example[$a = 3 + 4i$의 원판]
(4)의 반지름은 $r = 2$입니다. $C(3 + 4i, 2)$의 점은 허수부가 모두 $2$ 이상이고, 절댓값은 $|a| + r = 5 + 2 = 7$ 이하입니다. 허수부가 정확히 $2$인 점 $3 + 2i$도 이 닫힌 공에 듭니다.
:::

:::counterexample[닫힌집합이 아닌 유계 집합 $\{ti : 0 < t \le 1\}$]
이 집합은 $\mathfrak{H}$의 부분집합이고 유계이지만, 모든 점에서 $y_0 \le \operatorname{Im} z$인 양수 $y_0$은 없습니다. $t = \min\{y_0/2, 1\}$이면 $ti$의 허수부가 $y_0$보다 작기 때문입니다. (6)에서 $K$가 콤팩트라는 가정을 "유계이다"로 줄일 수 없습니다. 실제로 이 집합은 $0$에 얼마든지 가까운 점을 가지면서 $0$을 품지 않으므로 $\mathbb{C}$의 닫힌집합이 아니고, 콤팩트 부분집합도 아닙니다.
:::

## 확인 질문

:::check[$z \in \mathfrak{H}$이고 $b$가 $0$이 아닌 실수일 때 $bz \in \mathfrak{H}$인가?]
$b > 0$일 때만 그렇습니다. $\operatorname{Im}(bz) = b \operatorname{Im} z$이므로 $b < 0$이면 허수부가 음수입니다. 그때는 $b\overline{z}$가 $\mathfrak{H}$의 점입니다.
:::

:::check[$\operatorname{Im}(-1/z) = \operatorname{Im} z$인 $z \in \mathfrak{H}$는 어떤 점인가?]
$\operatorname{Im} z/|z|^2 = \operatorname{Im} z$이고 $\operatorname{Im} z > 0$이므로 $|z|^2 = 1$, 곧 $|z| = 1$인 점입니다. 거꾸로 $|z| = 1$이면 두 허수부가 같습니다. 이때 $-1/z = -\overline{z}$이므로 $-1/z$는 $z$를 허수축에 비춘 점입니다.
:::
