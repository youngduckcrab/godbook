---
title: 리만 사상의 경계까지의 연속 연장
title_en: Continuous Extension of the Riemann Map to the Boundary
aliases: [경계까지의 연속 연장, 등각사상의 경계 연장, 리만 사상의 경계값, boundary extension, continuous extension to the boundary, boundary behavior of conformal maps]
kind: theorem
field: complex-analysis
msc: ["30C20", "30C35"]
level: undergrad
summary: 단위 원판에서 단순 닫힌 곡선의 안쪽으로 가는 쌍정칙 함수는 원판에서 고르게 연속이고, 닫힌 원판 위의 연속함수로 하나뿐인 방법으로 넓혀진다. 넓힌 함수는 단위원을 그 곡선 위로 빠짐없이 보낸다.
requires: [simple-closed-curve, jordan-curve-theorem, inside-of-a-simple-closed-curve, riemann-mapping-theorem, length-area-estimate, theta-curve, arcs-do-not-separate-the-plane, biholomorphic-function, complex-plane-as-metric-space, unit-circle-parametrization, uniformly-continuous-map, distance-to-a-set, closure-in-a-metric-space, connected-component, continuous-image-of-connected, zero-derivative-on-a-region, compact-subsets-of-complex-plane, continuous-on-compact-is-uniformly-continuous, dense-subset, extension-from-a-dense-subspace, cantor-complete-metric-space, continuous-image-of-compact, compact-subset-of-hausdorff-is-closed, metric-space-is-hausdorff]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "6.3 Riemann mapping theorem, Remark 6.3.3, p.158"
    checked: original
    note: "출처는 리만 사상이 폐포까지 넓혀지는지를 다루지 않는다고 하고, 영역이 조르당 곡선으로 둘러싸여 있으면 폐포까지 연속으로 넓혀진다는 것이 알려져 있다고 증명 없이 적는다. 출처의 방향은 영역에서 원판으로 가는 함수이고, 이 항목은 원판에서 영역으로 가는 함수를 다룬다."
  - ref: mcnicholl-effective-caratheodory
    loc: "3. Preliminaries from computable analysis, Lemma 3.1, p.2–3; 4. Proof of the main theorem, Theorem 4.1 의 증명, p.7–8"
    checked: original
    note: "출처는 영역에서 원판으로 가는 등각사상의 경계 연장을 이미 있는 것으로 두고 그 값을 계산하며, 그 과정에서 경계점 둘레의 원호에 길이와 넓이의 어림을 쓴다. 이 항목은 원판 쪽의 원호에 어림을 쓰고, 원호의 상이 잘라 내는 조각이 작다는 것을 θ-곡선 보조정리로 보인다. 곡선의 가까운 두 점이 짧은 호로 이어진다는 것을 쓰는 점은 출처의 Lemma 3.1 과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathcal{J}$는 [[simple-closed-curve|단순 닫힌 곡선]]이고 $U = \operatorname{ins}(\mathcal{J})$는 [[jordan-curve-theorem|조르당 곡선 정리]]의 안쪽이다. 단위 원판 $\mathbb{D}$와 쌍정칙 함수는 [[biholomorphic-function|쌍정칙 함수]], 열린 공 $B(a, r)$과 닫힌 공 $C(a, r)$은 [[complex-plane-as-metric-space|복소평면의 거리]], 원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]], 고른 연속은 [[uniformly-continuous-map|거리공간 사이의 고르게 연속인 사상]]의 것이다. $f : \mathbb{D} \to U$는 쌍정칙 함수라 하자. 이런 함수는 있다([[inside-of-a-simple-closed-curve|안쪽은 원판과 위상동형이다]]의 (1)).

1. (경계 가까이의 고른 어림) 모든 실수 $\varepsilon > 0$에 대하여 $0 < \sigma < 1$인 실수 $\sigma$가 있어, 모든 $\zeta \in \mathbb{T}$와 $\mathbb{D} \cap B(\zeta, \sigma)$의 모든 두 점 $z$, $z'$에서 $|f(z) - f(z')| < \varepsilon$이다.
2. (고른 연속) $f$는 $\mathbb{D}$에서 고르게 연속이다.
3. (**연속 연장**) $\mathbb{D}$의 모든 $z$에서 $F(z) = f(z)$인 연속함수 $F : C(0, 1) \to \mathbb{C}$가 정확히 하나 있다. 또
   $$
   \begin{gathered}
   F(\mathbb{D}) = U, \qquad F(\mathbb{T}) = \mathcal{J}, \\
   F(C(0, 1)) = U \cup \mathcal{J}
   \end{gathered}
   $$
   이다.

(3)의 $F$를 $f$의 **경계까지의 연속 연장**이라 한다.
:::

:::english
Let $\mathcal{J}$ be a simple closed curve, $U = \operatorname{ins}(\mathcal{J})$, and let $f : \mathbb{D} \to U$ be a biholomorphic function (such functions exist).

1. (Uniform estimate near the boundary) For every $\varepsilon > 0$ there is $\sigma$ with $0 < \sigma < 1$ such that $|f(z) - f(z')| < \varepsilon$ for all $\zeta \in \mathbb{T}$ and all $z, z' \in \mathbb{D} \cap B(\zeta, \sigma)$.
2. (Uniform continuity) $f$ is uniformly continuous on $\mathbb{D}$.
3. (Continuous extension) There is exactly one continuous function $F : C(0, 1) \to \mathbb{C}$ with $F(z) = f(z)$ for all $z \in \mathbb{D}$. Moreover $F(\mathbb{D}) = U$, $F(\mathbb{T}) = \mathcal{J}$ and $F(C(0, 1)) = U \cup \mathcal{J}$.

The function $F$ in (3) is called the continuous extension of $f$ to the boundary.
:::

## 직관

$f$는 $U$의 점에서의 [[riemann-mapping-theorem|리만 사상]]의 역함수에 $\mathbb{D}$의 쌍정칙 자기동형을 이어 붙인 것입니다. 열린 원판에서만 정의되어 있고, 원판의 가장자리로 다가갈 때 값이 얼마나 심하게 움직이는지는 정의에서 알 수 없습니다. 가장자리의 점 $\zeta$ 둘레를 작은 원호로 잘라 봅시다. [[length-area-estimate|길이와 넓이의 어림]]에 의해 그 가운데 상이 아주 짧은 원호가 있습니다. 상은 $U$를 가로지르는 짧은 호이고 두 끝은 $\mathcal{J}$에 닿습니다.

짧은 호의 두 끝점은 서로 가깝습니다. $\mathcal{J}$는 단순 닫힌 곡선이므로 가까운 두 점은 $\mathcal{J}$의 작은 호로 이어집니다. 두 호를 붙이면 작은 고리가 되고, 고리의 안쪽도 작습니다. 원호가 잘라 낸 $\zeta$ 쪽 조각의 상은 바로 이 작은 안쪽입니다. 그래서 $\zeta$ 가까이의 점들은 서로 가까운 점으로 갑니다.

$\mathcal{J}$가 자기 자신에 닿는 곡선이면 가까운 두 점이 곡선을 따라서는 멀리 있을 수 있어 이 논법이 멈춥니다. 단순하다는 가정이 쓰이는 곳이 여기입니다.

## 증명

:::idea
(1)이 전부입니다. $\zeta$마다 원호를 하나 고르는데, 그 자리를 "길이와 넓이의 어림을 만족하는 가장 작은 $u$"로 정합니다. $u$가 들어 있는 구간은 $\zeta$와 무관하게 미리 정하므로 $\sigma$도 $\zeta$와 무관합니다. 원호의 상이 $U$를 정확히 두 조각으로 가른다는 것은 θ-곡선 보조정리이고, 어느 조각이 $\zeta$ 쪽인지는 $f(0)$이 어디 있는지로 가립니다.
:::

:::hint
원호의 상의 양 끝의 극한은 왜 $U$의 점이 아니라 $\mathcal{J}$의 점입니까?
:::

:::hint
원호의 상이 $U$를 두 조각으로 가를 때, 한 조각은 작은 원판에 들어 있습니다. $f(0)$이 그 작은 원판 밖에 있도록 $\varepsilon$을 미리 줄여 둘 수 있습니까?
:::

:::hint
(3)에서 $F(\zeta) \in U$인 $\zeta \in \mathbb{T}$가 있다면, $f^{-1}$의 연속은 무엇을 말합니까?
:::

:::proof
"조르당 (1)"은 [[jordan-curve-theorem|조르당 곡선 정리]]의, "어림 (1)"은 [[length-area-estimate|길이와 넓이의 어림]]의, "θ-곡선 (1)"은 [[theta-curve|θ-곡선 보조정리]]의 번호이다. $f^{-1} : U \to \mathbb{D}$는 연속이다([[biholomorphic-function|쌍정칙 함수]]의 (3)).

**(1). 상수를 정한다.** $\mathcal{J}$는 콤팩트이므로 $\mathcal{J} \subseteq C(0, R)$인 $R > 0$이 있고, 조르당 (6)에 의해 $U \subseteq C(0, R)$이다. $c_0 = f(0)$은 $U$의 점이라 $\mathcal{J}$에 들지 않으므로 $d_0 = \operatorname{dist}(c_0, \mathcal{J}) > 0$이다([[distance-to-a-set|점과 집합 사이의 거리]]의 (5)). $\varepsilon > 0$에 대하여
$$
\varepsilon_1 = \min\Bigl\{\frac{\varepsilon}{3},\ \frac{d_0}{2}\Bigr\}
$$
로 둔다. [[simple-closed-curve|단순 닫힌 곡선]]의 (4)에 의해 $\rho_0 > 0$이 있어, $0 < |p - q| < \rho_0$인 모든 $p, q \in \mathcal{J}$에서 끝점이 $p$, $q$인 $\mathcal{J}$의 두 단순 호 가운데 적어도 하나가 $B(p, \varepsilon_1)$에 포함된다. 다음으로
$$
\begin{aligned}
\rho &= \tfrac{1}{2}\min\{\rho_0, \varepsilon_1\}, \\
a &= -1 - \frac{\pi^2 R^2}{\rho^2}, \\
\sigma &= \frac{2\exp(a)}{1 + \exp(a)}
\end{aligned}
$$
로 둔다. $a < -1$이므로 $0 < \exp(a) < 1$이고 $0 < \sigma < 1$이다. 이 상수들은 $f$와 $\mathcal{J}$, $\varepsilon$만으로 정했고 $\mathbb{T}$의 점과 상관없다.

**원호를 정한다.** $\zeta \in \mathbb{T}$라 하자. 어림 (3)의 $E_\zeta$에 대하여 $h = f \circ E_\zeta$는 $\operatorname{Strip}(0, \pi)$에서 $U$로의 쌍정칙 함수이고 값이 모두 $C(0, R)$에 든다. $\pi R/\sqrt{-1 - a} = \rho$이므로, 어림 (1)에 의해 $0 < \eta < \pi/2$인 모든 $\eta$에서 $\ell_\eta(u) \le \rho$인 $u \in [a, -1]$이 있다. 그 가운데 가장 작은 것을 $u$라 하자. $u$에서의 아래쪽 끝 극한과 위쪽 끝 극한을 $p$, $q$라 하고(어림 (2))
$$
c = \{h(u + i\theta) : 0 < \theta < \pi\}
$$
로 두자. $c \subseteq U$이고, $c \cup \{p, q\}$의 어느 두 점 사이의 거리도 $\rho$ 이하이다.

**$p$와 $q$는 $\mathcal{J}$의 점이다.** $p$는 $U$의 점들의 극한이므로 $\overline{U} = U \cup \mathcal{J}$에 든다([[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (1), 조르당 (3)). $p \in U$라 하자. $f^{-1}$은 $p$에서 연속이므로, $\theta$가 $0$에 가까워질 때 $f^{-1}(h(u + i\theta)) = E_\zeta(u + i\theta)$는 $\mathbb{D}$의 점 $f^{-1}(p)$에 얼마든지 가까워진다. 그런데 어림 (3)의 (iii)에 의해 그 값은 $\mathbb{T}$의 점 $\zeta_-$에도 얼마든지 가까워진다. $f^{-1}(p) \ne \zeta_-$이므로 모순이다. 따라서 $p \in \mathcal{J}$이다. $\pi$ 쪽에서 $\zeta_+$를 쓰면 $q \in \mathcal{J}$이다.

**작은 단순 닫힌 곡선 $\mathcal{C}$.** $0 < t < 1$에서 $\lambda(t) = h(u + i\pi t)$로, $\lambda(0) = p$, $\lambda(1) = q$로 두면 $\lambda : [0, 1] \to \mathbb{C}$는 연속이다. $h$가 단사이므로 $\lambda$는 $(0, 1)$에서 단사이고 그 값은 $U$에 들며, $p$와 $q$는 $U$에 들지 않는다. $\mathcal{C}$를 다음과 같이 정한다.

- $p \ne q$인 경우. $\lambda$는 $[0, 1]$에서 단사이므로 $\bar{c} = c \cup \{p, q\}$는 끝점이 $p$, $q$인 [[arcs-do-not-separate-the-plane|단순 호]]이고 $\bar{c} - \{p, q\} \subseteq U$이다. $0 < |p - q| \le \rho < \rho_0$이므로 끝점이 $p$, $q$인 $\mathcal{J}$의 두 단순 호 가운데 하나는 $B(p, \varepsilon_1)$에 포함된다. 그것을 $A$, 나머지 하나를 $B$라 하고(둘 다 포함되면 어느 쪽을 $A$라 해도 된다) $\mathcal{C} = A \cup \bar{c}$로 둔다. θ-곡선 (2)에 의해 $\mathcal{C}$는 단순 닫힌 곡선이고, $U - c$의 연결 성분은 $\operatorname{ins}(\mathcal{C})$와 $\operatorname{ins}(B \cup \bar{c})$ 둘이다.
- $p = q$인 경우. $\lambda$는 $[0, 1)$에서 단사이고 $\lambda(0) = \lambda(1)$이므로 $\mathcal{C} = c \cup \{p\}$는 단순 닫힌 곡선이다(단순 닫힌 곡선의 (1)의 (ii)). $\mathcal{C} \subseteq U \cup \mathcal{J}$이고 $\mathcal{C} \cap \mathcal{J} = \{p\}$이므로 θ-곡선 (4)에 의해 $U - \mathcal{C} = U - c$의 연결 성분은 $\operatorname{ins}(\mathcal{C})$와 $U \cap \operatorname{outs}(\mathcal{C})$ 둘이다.

두 경우 모두 $\operatorname{ins}(\mathcal{C})$는 $U - c$의 정확히 두 연결 성분 가운데 하나이다. $\rho < \varepsilon_1$이므로 $\mathcal{C} \subseteq C(p, \varepsilon_1)$이고, 조르당 (6)에 의해
$$
\operatorname{ins}(\mathcal{C}) \subseteq C(p, \varepsilon_1)
$$
이다.

**$\zeta$ 쪽 조각의 상은 $\operatorname{ins}(\mathcal{C})$이다.** 띠에서 실수부가 $u$보다 작은 점 전체의 상과 큰 점 전체의 상을
$$
\begin{gathered}
W_- = \{h(s) : \operatorname{Re} s < u\}, \\
W_+ = \{h(s) : u < \operatorname{Re} s\}
\end{gathered}
$$
로 쓰자. $h : \operatorname{Strip}(0, \pi) \to U$는 전단사이므로 $W_-$와 $W_+$는 서로소이고 합집합이 $U - c$이다. 둘은 공집합이 아니고, 두 점을 잇는 선분을 포함하는 집합의 연속 상이므로 연결이다([[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (i), [[continuous-image-of-connected|연결공간의 연속 상]]의 (2)). 각각은 $U - c$의 한 연결 성분에 포함되고([[connected-component|연결 성분]]의 (2)), 성분이 정확히 둘이므로 서로 다른 성분에 포함되며, 합집합이 $U - c$이므로 각각 그 성분과 같다.

$u \le -1 < 0$이므로 $c_0 = f(0) = h(\pi i/2)$는 $W_+$에 든다. $p \in \mathcal{J}$이므로 $|c_0 - p| \ge d_0 > \varepsilon_1$이고, 따라서 $c_0 \notin \operatorname{ins}(\mathcal{C})$이다. 그러므로 $W_+ \ne \operatorname{ins}(\mathcal{C})$이고
$$
W_- = \operatorname{ins}(\mathcal{C}) \subseteq C(p, \varepsilon_1)
$$
이다.

**결론.** $z \in \mathbb{D} \cap B(\zeta, \sigma)$이고 $z = E_\zeta(s)$라 하자. 어림 (3)의 (ii)에 의해 $\operatorname{Re} s < a \le u$이므로 $f(z) = h(s) \in W_-$이다. $z'$도 이런 점이면
$$
|f(z) - f(z')| \le 2\varepsilon_1 < \varepsilon
$$
이다.

**(2).** $\varepsilon > 0$에 대하여 (1)의 $\sigma$를 잡는다. $C(0, 1 - \sigma/2)$는 $\mathbb{D}$의 [[compact-subsets-of-complex-plane|콤팩트]] 부분집합이므로 [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (2)에 의해 $\delta_1 > 0$이 있어, $|z| \le 1 - \sigma/2$, $z' \in \mathbb{D}$, $|z - z'| < \delta_1$이면 $|f(z) - f(z')| < \varepsilon$이다. $\delta = \min\{\delta_1, \sigma/2\}$로 두고 $z, z' \in \mathbb{D}$가 $|z - z'| < \delta$를 만족한다고 하자. $|z| \le 1 - \sigma/2$이면 끝났다. $|z| > 1 - \sigma/2$이면 $z \ne 0$이므로 $\zeta = z/|z| \in \mathbb{T}$로 둘 수 있고
$$
\begin{gathered}
|z - \zeta| = 1 - |z| < \sigma/2, \\
|z' - \zeta| < \sigma/2 + \sigma/2 = \sigma
\end{gathered}
$$
이다. (1)에 의해 $|f(z) - f(z')| < \varepsilon$이다.

**(3).** $\mathbb{D}$는 $C(0, 1)$에서 [[dense-subset|조밀하다]]. $\zeta \in \mathbb{T}$이고 $0 < r < 1$이면 $|r\zeta - \zeta| = 1 - r$이기 때문이다. $\mathbb{C}$는 칸토어 완비이고([[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 (7)) $f$는 (2)에 의해 고르게 연속이므로, [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (2)에 의해 $F$가 정확히 하나 있다.

$F(\mathbb{D}) = f(\mathbb{D}) = U$이다. $\zeta \in \mathbb{T}$라 하자. $r$이 $1$에 가까워질 때 $f(r\zeta)$는 $F(\zeta)$에 얼마든지 가까워지므로 $F(\zeta) \in \overline{U} = U \cup \mathcal{J}$이다. $F(\zeta) \in U$라 하면 $f^{-1}$이 $F(\zeta)$에서 연속이므로 $r\zeta = f^{-1}(f(r\zeta))$는 $\mathbb{D}$의 점 $f^{-1}(F(\zeta))$에 얼마든지 가까워지는데, $r\zeta$는 $\zeta$에도 얼마든지 가까워지고 $\zeta \notin \mathbb{D}$이므로 모순이다. 따라서 $F(\mathbb{T}) \subseteq \mathcal{J}$이다.

$F(C(0, 1))$은 콤팩트 집합의 연속 상이므로 [[continuous-image-of-compact|콤팩트]]이고, $\mathbb{C}$가 [[metric-space-is-hausdorff|하우스도르프 공간]]이므로 $\mathbb{C}$의 [[compact-subset-of-hausdorff-is-closed|닫힌집합]]이다. $U$를 포함하므로 $\overline{U} = U \cup \mathcal{J}$를 포함한다. $\mathcal{J}$는 $F(\mathbb{D}) = U$와 만나지 않으므로 $\mathcal{J} \subseteq F(\mathbb{T})$이다. 따라서 $F(\mathbb{T}) = \mathcal{J}$이고 $F(C(0, 1)) = U \cup \mathcal{J}$이다.
:::

## 예시와 반례

:::example[상이 원판인 경우]
$\mathcal{J} = \mathbb{T}$이면 $U = \mathbb{D}$이고, $f$는 $|\lambda| = 1$인 $\lambda$와 $a \in \mathbb{D}$로 $f(z) = \lambda\,\dfrac{z - a}{1 - \overline{a}z}$ 꼴입니다([[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 (3)). 이 식은 $C(0, 1)$에서도 분모가 $0$이 되지 않으므로 같은 식이 $F$입니다. (1)의 $\sigma$는 $f$에 따라 달라집니다. 예컨대 $n$이 자연수이고 $\lambda = 1$, $a = 1 - \tfrac{1}{n}$이면 $f(1 - \tfrac{1}{n}) = 0$이고 $F(1) = 1$입니다. $1$에서 $\tfrac{1}{n}$만큼 떨어진 점의 값이 $F(1)$과 $1$만큼 다르므로, $\varepsilon = \tfrac{1}{2}$에 대한 $\sigma$는 $\tfrac{1}{n}$ 이하여야 합니다.
:::

:::counterexample[안쪽이 아닌 단일연결 영역]
$U = \{x + yi : 0 < x < 1,\ -2 < y < \sin(1/x)\}$라 합시다. $x + yi$를 $x + \dfrac{y + 2}{\sin(1/x) + 2}\,i$로 보내는 함수는 $U$에서 정사각형 $\{x + yi : 0 < x < 1,\ 0 < y < 1\}$로의 위상동형사상이므로 $U$는 단일연결이고, 유계이므로 $\mathbb{D}$에서 $U$로의 쌍정칙 함수 $f$가 있습니다([[riemann-mapping-theorem|리만 사상 정리]]의 (1)). 그러나 $f$는 $C(0, 1)$ 위의 연속함수로 넓혀지지 않습니다.

넓혀진다고 하고 그 함수를 $F$라 합시다. (3)의 증명의 끝 두 문단은 $U$가 유계인 열린집합이라는 것만 쓰므로 $F(\mathbb{T}) = \overline{U} - U$입니다. $P = \overline{U} - U$라 하면, $s \in [0, 1]$에서의 값이 $F(\exp(2\pi i s))$인 함수는 콤팩트 공간 $[0, 1]$에서 $P$로의 연속인 전사이므로 닫힌 사상이고, 따라서 몫사상입니다([[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]). $[0, 1]$은 국소 연결이므로 $P$도 국소 연결입니다([[quotient-of-locally-connected|국소 연결 공간의 몫공간]]의 (1)). 그런데 $P$는 $0$에서 국소 연결이 아닙니다. $0$을 원소로 갖고 $B(0, \tfrac{1}{2}) \cap P$에 포함되는 연결집합 $V$가 $P$에서의 $0$의 근방이라 합시다. $k$가 크면 $\tfrac{1}{k\pi} \in V$입니다. $0 < x_1 < \tfrac{1}{k\pi}$이고 $\sin(1/x_1) = 1$인 $x_1$을 잡으면, 실수부가 $x_1$인 $P$의 점은 $x_1 + i$와 $x_1 - 2i$뿐이고 둘 다 $B(0, \tfrac{1}{2})$ 밖에 있습니다. 그러면 $V$는 실수부가 $x_1$보다 작은 부분과 큰 부분으로 갈라져 연결이 아닙니다. 곡선 $\mathcal{J}$의 안쪽이라는 가정을 단일연결인 유계 영역으로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[증명에서 $\varepsilon_1 \le d_0/2$로 줄인 까닭은 무엇인가?]
$\operatorname{ins}(\mathcal{C})$가 $\zeta$ 쪽 조각의 상인지 $0$ 쪽 조각의 상인지를 가리기 위해서입니다. $\operatorname{ins}(\mathcal{C})$는 $\mathcal{J}$의 점 $p$에서 $\varepsilon_1$ 안에 있고 $f(0)$은 $\mathcal{J}$에서 $d_0$ 이상 떨어져 있으므로, $f(0)$은 $\operatorname{ins}(\mathcal{C})$에 들 수 없습니다. $\varepsilon$이 작을 때만 보이면 충분하므로 줄여도 잃는 것이 없습니다.
:::

:::check[(3)은 $F$가 단사라고 말하는가?]
말하지 않습니다. $F(\mathbb{T}) = \mathcal{J}$는 $\mathcal{J}$의 모든 점이 적어도 한 번 나온다는 것뿐입니다. $\mathbb{D}$에서는 $f$가 단사이고 $\mathbb{D}$의 점과 $\mathbb{T}$의 점은 서로소인 $U$와 $\mathcal{J}$로 가므로, 남은 물음은 $\mathbb{T}$의 서로 다른 두 점이 같은 점으로 갈 수 있는지입니다.
:::
