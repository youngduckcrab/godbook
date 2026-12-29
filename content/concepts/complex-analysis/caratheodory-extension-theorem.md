---
title: 카라테오도리의 연장 정리
title_en: Carathéodory's Extension Theorem
aliases: [카라테오도리의 연장 정리(등각사상), 등각사상의 경계 대응, 경계 대응 정리, Carathéodory extension theorem, boundary correspondence]
kind: theorem
field: complex-analysis
msc: ["30C20", "30C35"]
level: undergrad
summary: 단위 원판에서 단순 닫힌 곡선의 안쪽으로 가는 쌍정칙 함수는 닫힌 원판에서 안쪽에 곡선을 붙인 집합으로 가는 위상동형사상으로 하나뿐인 방법으로 넓혀진다. 거꾸로 가는 함수와 두 곡선의 안쪽 사이의 쌍정칙 함수도 그렇다. 닫힌 원판 위의 단사인 연속함수로 넓혀지는 것은 단순 닫힌 곡선의 안쪽으로 가는 쌍정칙 함수뿐이다.
requires: [simple-closed-curve, jordan-curve-theorem, inside-of-a-simple-closed-curve, boundary-extension-of-the-riemann-map, theta-curve, invariance-of-domain-in-the-plane, biholomorphic-function, homeomorphism, complex-plane-as-metric-space, unit-circle-parametrization, polar-form, continuous-image-of-connected, zero-derivative-on-a-region, connected-component, compact-subsets-of-complex-plane, maximum-modulus-principle, complex-derivative-rules, continuity-of-complex-operations, continuous-image-of-compact, metric-space-is-hausdorff, extension-from-a-dense-subspace]
proof: full
sources:
  - ref: mcnicholl-effective-caratheodory
    loc: "1. Introduction, p.1; 4. Proof of the main theorem, Theorem 4.1, p.5–8"
    checked: original
    note: "출처의 머리말은 단일연결인 조르당 영역에서 단위 원판으로 가는 등각사상이 두 집합의 폐포 사이의 위상동형사상으로 넓혀진다는 정리를 'the Carathéodory Theorem' 이라 부르고, 이 항목의 (2)에 해당한다. 출처의 Theorem 4.1 은 그 연장을 계산할 수 있다는 정리이고, 증명은 곡선의 점으로 가는 호를 안쪽에 만들고 길이와 넓이의 어림을 쓴다. 이 항목의 단사의 증명은 다른 길이다. 두 반지름의 상으로 곡선을 만들고 최대 절댓값 원리를 쓴다."
  - ref: teschl-ode-dynamical-systems
    loc: "7.3 The Poincaré–Bendixson theorem, Lemma 7.17 의 증명, p.226"
    checked: original
    note: "출처는 주기 궤도의 안쪽이 단위 원판과 등각이고, 경계가 조르당 곡선이므로 그 사상이 닫힌 원판으로의 위상동형사상으로 넓혀진다는 것을 'the Carathéodory theorem' 이라는 이름으로 인용한다."
  - ref: lebl-guide-complex-analysis
    loc: "6.3 Riemann mapping theorem, Remark 6.3.3, p.158; Exercise 6.3.2 의 c), p.158"
    checked: original
    note: "Remark 6.3.3 은 조르당 곡선으로 둘러싸인 영역의 리만 사상이 폐포까지 연속으로 넓혀진다는 것을 증명 없이 적는다. Exercise 6.3.2 의 c)는 위쪽 반원판에서 단위 원판으로의 리만 사상을 식으로 구하는 문제이고, 예시 '반원판에서 원판으로'의 영역과 같다. 출처는 정해진 점을 0 으로 보내는 함수를 묻고 경계는 묻지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathcal{J}$는 [[simple-closed-curve|단순 닫힌 곡선]]이고, 안쪽 $\operatorname{ins}$는 [[jordan-curve-theorem|조르당 곡선 정리]], 단위 원판 $\mathbb{D}$와 쌍정칙 함수는 [[biholomorphic-function|쌍정칙 함수]], 위상동형사상은 [[homeomorphism|위상동형사상]], 닫힌 공 $C(0, 1)$은 [[complex-plane-as-metric-space|복소평면의 거리]], 원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이다. $U = \operatorname{ins}(\mathcal{J})$로 두면 $\overline{U} = U \cup \mathcal{J}$이다.

1. (**카라테오도리의 연장 정리**, Carathéodory's extension theorem) $f : \mathbb{D} \to U$가 쌍정칙 함수이고 $F$가 $f$의 [[boundary-extension-of-the-riemann-map|경계까지의 연속 연장]]이면, $F$는 $C(0, 1)$에서 $U \cup \mathcal{J}$로의 위상동형사상이다. $F$를 $\mathbb{T}$로 제한한 것은 $\mathbb{T}$에서 $\mathcal{J}$로의 위상동형사상이다.
2. (안쪽에서 원판으로) $g : U \to \mathbb{D}$가 쌍정칙 함수이면, $U$에서 $g$와 같은 연속함수 $G : U \cup \mathcal{J} \to \mathbb{C}$가 정확히 하나 있다. $G$는 $U \cup \mathcal{J}$에서 $C(0, 1)$로의 위상동형사상을 주고 $G(\mathcal{J}) = \mathbb{T}$이다.
3. (두 안쪽 사이) $\mathcal{J}_1$, $\mathcal{J}_2$가 단순 닫힌 곡선이고 $k : \operatorname{ins}(\mathcal{J}_1) \to \operatorname{ins}(\mathcal{J}_2)$가 쌍정칙 함수이면, $\operatorname{ins}(\mathcal{J}_1)$에서 $k$와 같은 연속함수 $K : \operatorname{ins}(\mathcal{J}_1) \cup \mathcal{J}_1 \to \mathbb{C}$가 정확히 하나 있다. $K$는 $\operatorname{ins}(\mathcal{J}_1) \cup \mathcal{J}_1$에서 $\operatorname{ins}(\mathcal{J}_2) \cup \mathcal{J}_2$로의 위상동형사상을 주고 $K(\mathcal{J}_1) = \mathcal{J}_2$이다.
4. (거꾸로) $V$가 $\mathbb{C}$의 열린집합이고 $f : \mathbb{D} \to V$가 쌍정칙 함수라 하자. $\mathbb{D}$에서 $f$와 같은 단사인 연속함수 $F : C(0, 1) \to \mathbb{C}$가 있으면, $F(\mathbb{T})$는 단순 닫힌 곡선이고 $V = \operatorname{ins}(F(\mathbb{T}))$이다.
:::

:::english
Let $\mathcal{J}$ be a simple closed curve and $U = \operatorname{ins}(\mathcal{J})$, so that $\overline{U} = U \cup \mathcal{J}$.

1. (Carathéodory's extension theorem) If $f : \mathbb{D} \to U$ is a biholomorphic function and $F$ is its continuous extension to the boundary, then $F$ is a homeomorphism from $C(0, 1)$ onto $U \cup \mathcal{J}$. Its restriction to $\mathbb{T}$ is a homeomorphism from $\mathbb{T}$ onto $\mathcal{J}$.
2. (From the inside to the disc) If $g : U \to \mathbb{D}$ is a biholomorphic function, there is exactly one continuous function $G : U \cup \mathcal{J} \to \mathbb{C}$ that equals $g$ on $U$. It is a homeomorphism from $U \cup \mathcal{J}$ onto $C(0, 1)$, and $G(\mathcal{J}) = \mathbb{T}$.
3. (Between two insides) If $\mathcal{J}_1$, $\mathcal{J}_2$ are simple closed curves and $k : \operatorname{ins}(\mathcal{J}_1) \to \operatorname{ins}(\mathcal{J}_2)$ is a biholomorphic function, there is exactly one continuous function $K : \operatorname{ins}(\mathcal{J}_1) \cup \mathcal{J}_1 \to \mathbb{C}$ that equals $k$ on $\operatorname{ins}(\mathcal{J}_1)$. It is a homeomorphism from $\operatorname{ins}(\mathcal{J}_1) \cup \mathcal{J}_1$ onto $\operatorname{ins}(\mathcal{J}_2) \cup \mathcal{J}_2$, and $K(\mathcal{J}_1) = \mathcal{J}_2$.
4. (Converse) Let $V$ be an open subset of $\mathbb{C}$ and $f : \mathbb{D} \to V$ a biholomorphic function. If there is an injective continuous function $F : C(0, 1) \to \mathbb{C}$ that equals $f$ on $\mathbb{D}$, then $F(\mathbb{T})$ is a simple closed curve and $V = \operatorname{ins}(F(\mathbb{T}))$.
:::

## 직관

[[inside-of-a-simple-closed-curve|안쪽은 원판과 위상동형이다]]는 정리는 곡선을 뺀 안쪽만 말합니다. 여기서는 곡선까지 함께 폅니다. 앞 항목에서 $F$가 닫힌 원판을 안쪽과 곡선 위로 빠짐없이 옮긴다는 것을 알았으므로, 남은 것은 원의 두 점이 한 점으로 모이지 않는다는 것입니다.

두 점 $\zeta_1$, $\zeta_2$가 같은 점 $w$로 간다고 합시다. 두 점으로 가는 반지름을 옮기면 $w$에서 나가 $w$로 돌아오는 고리가 됩니다. 이 고리는 $\mathcal{J}$에 $w$ 한 점에서만 닿습니다. 두 반지름이 원판을 나눈 두 부채꼴 가운데 하나는 고리의 안쪽으로 가는데, 고리의 안쪽에서 $\mathcal{J}$로 나갈 길은 $w$뿐입니다. 그러니 그 부채꼴의 둥근 가장자리 전체가 $w$ 한 점으로 가야 합니다.

정칙함수는 그럴 수 없습니다. 가장자리의 한 토막에서 값이 모두 같은 정칙함수는 상수함수입니다. 증명에서는 그 토막을 돌려 가며 원 전체를 덮어 이것을 보입니다.

## 증명

:::idea
단사를 보이는 것이 전부입니다. 연속인 전단사이고 정의역이 콤팩트이면 역함수의 연속은 저절로 따라옵니다. 두 반지름의 상으로 만든 단순 닫힌 곡선에 θ-곡선 보조정리의 (4)를 써서, 원의 열린 호 하나에서 $F$가 상수임을 얻습니다. 회전한 함수들의 곱을 만들면 원 전체에서 $0$인 함수가 되고, 최대 절댓값 원리가 모순을 줍니다.
:::

:::hint
$F(\zeta_1) = F(\zeta_2) = w$이면 두 반지름의 상은 왜 단순 닫힌 곡선입니까? $\mathcal{J}$와는 어디서 만납니까?
:::

:::hint
열린 호 위에서 $F = w$라 합시다. $N$이 충분히 크면, 원의 모든 점은 $2\pi/N$의 정수배만큼 돌려 그 호 안으로 넣을 수 있습니다. $F(\omega^k z) - w$를 $k = 1, \dots, N$에 대해 곱한 것은 $\mathbb{T}$에서 어떤 값을 갖습니까?
:::

:::proof
**(1). 단사.** $F(\mathbb{D}) = U$와 $F(\mathbb{T}) = \mathcal{J}$는 서로소이고([[boundary-extension-of-the-riemann-map|리만 사상의 경계까지의 연속 연장]]의 (3)) $F$는 $\mathbb{D}$에서 단사이므로, $F$가 $\mathbb{T}$에서 단사임을 보이면 된다. $\mathbb{T}$의 서로 다른 두 점 $\zeta_1$, $\zeta_2$에서 $F(\zeta_1) = F(\zeta_2) = w$라 하자. $w \in \mathcal{J}$이다.

**고리 $\mathcal{C}$.** $0 \le t \le \tfrac{1}{2}$에서 $\lambda(t) = F((1 - 2t)\zeta_1)$, $\tfrac{1}{2} \le t \le 1$에서 $\lambda(t) = F((2t - 1)\zeta_2)$로 두자. $t = \tfrac{1}{2}$에서 두 값은 $f(0)$으로 같으므로 $\lambda : [0, 1] \to \mathbb{C}$는 연속이고, $\lambda(0) = \lambda(1) = w$이다. $0 < t < 1$이면 $\lambda(t)$는 $\mathbb{D}$의 점의 상이다. 두 반지름 $\{r\zeta_1 : 0 \le r < 1\}$과 $\{r\zeta_2 : 0 \le r < 1\}$은 $0$에서만 만나므로 서로 다른 $t \in (0, 1)$에는 $\mathbb{D}$의 서로 다른 점이 대응하고, $f$가 단사이므로 $\lambda$는 $(0, 1)$에서 단사이며 그 값은 $U$에 든다. $w \notin U$이므로 $\lambda$는 $[0, 1)$에서 단사이다. [[simple-closed-curve|단순 닫힌 곡선]]의 (1)의 (ii)에 의해 $\mathcal{C} = \lambda([0, 1])$은 단순 닫힌 곡선이고
$$
\mathcal{C} \subseteq U \cup \mathcal{J}, \qquad \mathcal{C} \cap \mathcal{J} = \{w\}
$$
이다. [[theta-curve|θ-곡선 보조정리]]의 (4)에 의해 $U - \mathcal{C}$의 연결 성분은 $\operatorname{ins}(\mathcal{C})$와 $U \cap \operatorname{outs}(\mathcal{C})$로 정확히 둘이다.

**두 부채꼴.** $\zeta_1 = \exp(i\alpha)$, $\zeta_2 = \exp(i\beta)$이고 $\alpha < \beta < \alpha + 2\pi$인 실수 $\alpha$, $\beta$가 있다([[polar-form|극형식과 편각]]의 (1)).
$$
\begin{aligned}
S_1 &= \{r\exp(i\theta) : 0 < r < 1, \\
&\qquad\quad \alpha < \theta < \beta\}, \\
S_2 &= \{r\exp(i\theta) : 0 < r < 1, \\
&\qquad\quad \beta < \theta < \alpha + 2\pi\}
\end{aligned}
$$
로 두자. 극형식과 편각의 (1)과 (3)에 의해 $S_1$과 $S_2$는 서로소이고, 합집합은 $\mathbb{D}$에서 두 반지름을 뺀 집합이다. 따라서 $f(S_1)$과 $f(S_2)$는 서로소이고 합집합이 $U - \mathcal{C}$이다. $S_1$과 $S_2$는 직사각형 $\{r + i\theta : 0 < r < 1,\ \alpha < \theta < \beta\}$와 $\{r + i\theta : 0 < r < 1,\ \beta < \theta < \alpha + 2\pi\}$의 연속 상이므로 공집합이 아닌 연결집합이고([[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (i), [[continuous-image-of-connected|연결공간의 연속 상]]의 (2)), $f(S_1)$과 $f(S_2)$도 그렇다. 둘은 각각 $U - \mathcal{C}$의 한 연결 성분에 포함되고([[connected-component|연결 성분]]의 (2)) 합집합이 $U - \mathcal{C}$이며 성분은 정확히 둘이므로, 각각 서로 다른 성분과 같다. 따라서 $f(S_1)$이나 $f(S_2)$가 $\operatorname{ins}(\mathcal{C})$이다. 그것이 $f(S_1)$이면 $(\alpha', \beta') = (\alpha, \beta)$, $f(S_2)$이면 $(\alpha', \beta') = (\beta, \alpha + 2\pi)$로 둔다.

**호 위에서 $F$는 상수이다.** $\alpha' < \varphi < \beta'$이라 하자. $r$이 $1$보다 작으면서 $1$에 가까워질 때 $f(r\exp(i\varphi))$는 $\operatorname{ins}(\mathcal{C})$의 점이고 $F(\exp(i\varphi))$에 얼마든지 가까워진다. 따라서 $F(\exp(i\varphi))$는 $\operatorname{ins}(\mathcal{C})$의 폐포에 들고, [[jordan-curve-theorem|조르당 곡선 정리]]의 (3)에 의해
$$
F(\exp(i\varphi)) \in \operatorname{ins}(\mathcal{C}) \cup \mathcal{C}
$$
이다. 한편 $F(\exp(i\varphi)) \in \mathcal{J}$이다. $\operatorname{ins}(\mathcal{C}) \subseteq U$는 $\mathcal{J}$와 만나지 않고 $\mathcal{C} \cap \mathcal{J} = \{w\}$이므로 $F(\exp(i\varphi)) = w$이다.

**모순.** $2\pi/N < \beta' - \alpha'$인 가장 작은 자연수 $N$을 잡고 $\omega = \exp(2\pi i/N)$이라 하자. $z \in C(0, 1)$에서 $P(z)$를 $N$개의 복소수
$$
F(\omega^k z) - w \qquad (k = 1, \dots, N)
$$
의 곱으로 정한다. $P$는 $C(0, 1)$에서 연속이고 $\mathbb{D}$에서 정칙이다([[continuity-of-complex-operations|복소수 연산의 연속]]의 (3), [[complex-derivative-rules|복소 미분의 법칙]]).

$z \in \mathbb{T}$이면 $P(z) = 0$이다. $z = \exp(i\varphi)$라 하면 간격이 $2\pi/N$인 수들 $\varphi + 2\pi n/N$($n$은 정수) 가운데 길이가 그보다 큰 열린구간 $(\alpha', \beta')$에 드는 것이 있다. $1 \le k \le N$이고 $n - k$가 $N$의 배수인 $k$를 잡으면 $\omega^k z = \exp(i(\varphi + 2\pi n/N))$이므로 $F(\omega^k z) = w$이다.

$|P|$는 콤팩트 집합 $C(0, 1)$의 어떤 점 $c$에서 최댓값을 갖는다([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (4)). $c \in \mathbb{T}$이면 최댓값이 $0$이므로 $P$의 값은 모두 $0$이다. $c \in \mathbb{D}$이면 [[maximum-modulus-principle|최대 절댓값 원리]]의 (2)에 의해 $P$는 $\mathbb{D}$에서 상수이고, $P$가 연속이므로 그 값은 $P(1) = 0$이다. 어느 경우에나 $P(0) = 0$이다. 그런데 $P(0) = (f(0) - w)^N$이므로 $f(0) = w$이다. 이것은 $f(0) \in U$, $w \in \mathcal{J}$와 어긋난다. 따라서 $F$는 단사이다.

**위상동형사상.** $F$는 콤팩트 공간 $C(0, 1)$에서 [[metric-space-is-hausdorff|하우스도르프 공간]] $U \cup \mathcal{J}$로의 연속인 전단사이므로 위상동형사상이다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (3)의 (i)). $F(\mathbb{T}) = \mathcal{J}$이므로 $\mathbb{T}$로 제한한 것도 그렇다.

**(2).** $f = g^{-1} : \mathbb{D} \to U$는 쌍정칙 함수이다([[biholomorphic-function|쌍정칙 함수]]의 (1)). $F$를 (1)의 것이라 하고 $G = F^{-1}$로 두면 $G$는 $U$에서 $g$와 같고 나머지 성질을 만족한다. $U$는 $U \cup \mathcal{J} = \overline{U}$에서 조밀하므로 $U$에서 $g$와 같은 연속함수는 하나뿐이다([[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (1)).

**(3).** [[inside-of-a-simple-closed-curve|안쪽은 원판과 위상동형이다]]의 (1)에 의해 쌍정칙 함수 $f_1 : \mathbb{D} \to \operatorname{ins}(\mathcal{J}_1)$이 있고, $f_2 = k \circ f_1 : \mathbb{D} \to \operatorname{ins}(\mathcal{J}_2)$도 쌍정칙 함수이다. (1)이 주는 연장을 $F_1$, $F_2$라 하고 $K = F_2 \circ F_1^{-1}$로 두면 $K$는 위상동형사상이고 $K(\mathcal{J}_1) = F_2(\mathbb{T}) = \mathcal{J}_2$이며, $\operatorname{ins}(\mathcal{J}_1)$에서 $f_2 \circ f_1^{-1} = k$와 같다. 유일한 까닭은 (2)와 같다.

**(4).** [[invariance-of-domain-in-the-plane|평면에서의 영역의 불변성]]의 (1)을 $a = 0$, $r = 1$, $g = F$에 쓰면 $F(\mathbb{T})$는 단순 닫힌 곡선이고 $V = f(\mathbb{D}) = F(B(0, 1)) = \operatorname{ins}(F(\mathbb{T}))$이다.
:::

## 예시와 반례

:::example[반원판에서 원판으로]
$U = \{z : |z| < 1,\ 0 < \operatorname{Im} z\}$는 위쪽 반원과 지름이 이루는 단순 닫힌 곡선 $\mathcal{J}$의 안쪽입니다. $-1/z$는 $U$를 $\{z : 0 < \operatorname{Im} z,\ 1 < |z|\}$로, $z + 1/z$는 이것을 상반평면으로 옮기므로([[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (4)의 (iii)) 케일리 변환을 이어 붙인
$$
\begin{aligned}
g(z) &= \operatorname{Cay}\Bigl(-z - \frac{1}{z}\Bigr) \\
&= \frac{z^2 + iz + 1}{z^2 - iz + 1}
\end{aligned}
$$
은 $U$에서 $\mathbb{D}$로의 쌍정칙 함수입니다. 오른쪽 식의 분모는 $z = \tfrac{1 \pm \sqrt{5}}{2}\,i$에서만 $0$이고 두 점은 $U \cup \mathcal{J}$에 들지 않습니다. 그래서 오른쪽 식이 바로 (2)의 $G$입니다. $G(0) = 1$, $G(i) = -1$, $G(1) = \tfrac{3 + 4i}{5}$, $G(-1) = \tfrac{3 - 4i}{5}$입니다. $\mathcal{J}$는 $1$과 $-1$에서 꺾이지만 $\mathbb{T}$는 어디서도 꺾이지 않습니다. 위상동형사상은 꺾인 자리를 알아보지 못합니다.
:::

:::counterexample[틈을 낸 원판]
$V = \mathbb{D} - \{x : 0 \le x < 1\}$이라 합시다. $z^2$은 위 예시의 반원판 $U$에서 $V$로의 쌍정칙 함수를 주므로, $g$의 역함수에 $z^2$을 이은 $f(z) = (g^{-1}(z))^2$은 $\mathbb{D}$에서 $V$로의 쌍정칙 함수입니다. $f$는 $G^{-1}(z)^2$이라는 식으로 $C(0, 1)$까지 연속으로 넓혀지지만 넓힌 함수는 단사가 아닙니다. $0 < x < 1$이면 $\mathbb{T}$의 서로 다른 두 점 $G(x)$와 $G(-x)$가 모두 $x^2$으로 갑니다. 틈의 점 $x^2$은 위에서도 아래에서도 닿을 수 있기 때문입니다. (1)에 의해 $V$는 어떤 단순 닫힌 곡선의 안쪽도 아닙니다. 연속 연장이 있다는 것만으로는 단사가 따라 나오지 않습니다.
:::

## 확인 질문

:::check[(1)의 증명에서 두 반지름의 상과 $\mathcal{J}$가 $w$에서만 만난다는 것은 어디에 쓰였는가?]
두 번 쓰였습니다. θ-곡선 보조정리의 (4)는 두 곡선의 공통점이 많아야 하나일 때의 진술이므로 $U - \mathcal{C}$의 성분이 정확히 둘이라는 데에 필요합니다. 또 $F(\exp(i\varphi))$가 $\operatorname{ins}(\mathcal{C}) \cup \mathcal{C}$와 $\mathcal{J}$에 함께 들 때 그 점이 $w$라는 데에 필요합니다.
:::

:::check[$k : \mathbb{D} \to \mathbb{D}$가 전단사이고 연속이면, 정칙이 아니어도 (3)처럼 $C(0, 1)$까지 연속으로 넓혀지는가?]
그렇지 않을 수 있습니다. $k(z) = z\exp\Bigl(\dfrac{i}{1 - |z|}\Bigr)$는 $\mathbb{D}$에서 $\mathbb{D}$로의 위상동형사상입니다. 역함수의 값은 $z\exp\Bigl(-\dfrac{i}{1 - |z|}\Bigr)$입니다. $r$이 $1$에 가까워질 때 $k(r) = r\exp\Bigl(\dfrac{i}{1 - r}\Bigr)$는 원 $\mathbb{T}$ 가까이를 끝없이 돌아 수렴하지 않습니다. 쌍정칙이라는 가정은 [[length-area-estimate|길이와 넓이의 어림]]에 쓰입니다.
:::
