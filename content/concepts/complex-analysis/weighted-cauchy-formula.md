---
title: 별 모양 열린집합에서 F(z)/z 의 적분
title_en: The Integral of F(z)/z on a Star-Shaped Open Set
aliases: [F(z)/z 의 적분, weighted Cauchy formula]
kind: lemma
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "D 가 0 을 품는 별 모양 열린집합이고 F 가 D 위의 정칙함수이면, 상이 D 안에 있고 0 을 지나지 않는 모든 닫힌 경로열 위에서 F(z)/z 의 적분은 F(0) 에 1/z 의 적분을 곱한 것이다. 감는 수나 '경로의 안쪽'이라는 말을 쓰지 않는 코시 적분 공식의 한 꼴이다."
requires: [star-shaped-open-set, cauchy-theorem-for-star-shaped-sets, riemann-removable-singularity-theorem, path-in-the-complex-plane, path-integral, complex-derivative, complex-derivative-rules, integrals-over-circles, complex-number, complex-field, complex-plane-as-metric-space, open-set-in-metric-space, subspace-and-continuity]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "10절 Newman's Tauberian Theorem, Step 4 와 (10.6) (p.17)"
    checked: original
    note: "출처의 (10.6)은 원의 일부와 수직선의 일부로 된 단순 닫힌 곡선 C_R 에 코시 적분 공식을 쓴다. 이 항목은 그 자리에서 쓸 꼴을 따로 떼어 진술한 것이다. 곡선이 0 을 한 번 돈다는 것은 이 항목의 오른쪽에 남는 1/z 의 적분이 맡고, 그 값은 경로마다 직접 계산한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]]의 것이다. 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이고($d$는 [[complex-plane-as-metric-space|복소평면의 거리]]), 별 모양 열린집합은 [[star-shaped-open-set|별 모양 열린집합]], 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. 닫힌 경로열과 그 상은 [[path-in-the-complex-plane|경로]]의 것이고, 경로열의 경로 적분은 [[path-integral|경로 적분]]의 것이다.

$D$가 별 모양 열린집합이고 $0 \in D$이며 $F : D \to \mathbb{C}$가 정칙함수라 하자. $\Gamma$가 상이 $D - \{0\}$의 부분집합인 닫힌 경로열이면, $z$에서의 값이 $F(z)/z$인 함수와 $1/z$인 함수 $D - \{0\} \to \mathbb{C}$는 정칙함수이고
$$
\int_\Gamma \frac{F(z)}{z}\,dz = F(0) \int_\Gamma \frac{1}{z}\,dz
$$
이다. $D$는 어떤 점에 대해 별 모양이기만 하면 되고, 그 점이 $0$이 아니어도 된다.
:::

:::english
Complex numbers and $i$ are those of the entry on complex numbers, and the operations of the field $\mathbb{C}$ are those of the entry on the field of complex numbers. Open sets are those in $(\mathbb{C}, d)$ in the sense of the entry on open sets in a metric space, where $d$ is the metric of the entry on the complex plane as a metric space; star-shaped open sets and holomorphic functions are those of the entries on star-shaped open sets and on the complex derivative. Closed path chains and their images are those of the entry on paths, and path integrals over path chains are those of the entry on path integrals.

Let $D$ be a star-shaped open set with $0 \in D$, and let $F : D \to \mathbb{C}$ be a holomorphic function. If $\Gamma$ is a closed path chain whose image is a subset of $D - \{0\}$, then the functions $D - \{0\} \to \mathbb{C}$ whose values at $z$ are $F(z)/z$ and $1/z$ are holomorphic, and
$$
\int_\Gamma \frac{F(z)}{z}\,dz = F(0) \int_\Gamma \frac{1}{z}\,dz.
$$
It is enough that $D$ is star-shaped with respect to some point; that point need not be $0$.
:::

## 직관

$F(z)$를 $0$에서의 값 $F(0)$과 나머지로 나누면, 나머지는 $0$에서 $0$이 되므로 $z$로 나누어도 정칙인 채로 남습니다. 정칙인 부분의 닫힌 경로열 위의 적분은 코시 정리로 사라지고, $F(0)/z$만 남습니다. 결국 $F(z)/z$의 적분에서 $F$에 대해 남는 정보는 $F(0)$ 하나입니다.

보통의 코시 적분 공식은 "경로가 $0$을 한 번 돈다"고 말하고 오른쪽을 $2\pi i F(0)$으로 적습니다. 여기서는 몇 번 도는지를 말로 정하지 않고 $\int_\Gamma z^{-1}\,dz$를 그대로 둡니다. 원호와 선분을 이은 경로열에서는 이 적분을 직접 계산할 수 있으므로, 곡선의 안쪽이 무엇인지 따질 필요가 없습니다.

$D$가 별 모양이라는 가정은 나머지 부분에 코시 정리를 쓰는 단계에서, $0 \in D$라는 가정은 $F(0)$을 떼어 내는 단계에서 쓰입니다.

## 증명

:::idea
$F(z) = F(0) + z\varphi(z)$인 정칙함수 $\varphi : D \to \mathbb{C}$를 잡고, $\varphi$에 별 모양 열린집합의 코시 정리를 쓴다.
:::

:::hint
$D - \{0\}$에서 $F(z)/z = F(0)/z + \varphi(z)$이다.
:::

:::proof
$z$에서의 값이 $z$인 함수는 정칙함수이고 $D - \{0\}$에서 $0$이 아니다. $D - \{0\}$은 열린집합이므로([[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)) 같은 번호에 의해 $1/z$과 $F(z)/z$의 함수는 $D - \{0\}$에서 정칙이고, 따라서 연속이다([[complex-derivative|복소 미분]]의 (3)).

[[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (2)를 $G = D$, $a = 0$, $h = F$로 쓰면 $D$의 모든 $z$에서
$$
F(z) = F(0) + z\,\varphi(z)
$$
인 정칙함수 $\varphi : D \to \mathbb{C}$가 있다. $\Gamma$의 상의 점 $z$는 $0$이 아니므로 $F(z)/z = F(0)/z + \varphi(z)$이다. $\varphi$는 정칙함수이므로 연속이고 $\Gamma$의 상 위에서도 연속이다([[subspace-and-continuity|부분공간 위상과 연속]]의 (2)). [[path-integral|경로 적분]]의 (1)에 의해
$$
\int_\Gamma \frac{F(z)}{z}\,dz = F(0) \int_\Gamma \frac{1}{z}\,dz + \int_\Gamma \varphi
$$
이다. $D$는 별 모양 열린집합이고 $\Gamma$는 상이 $D$의 부분집합인 닫힌 경로열이므로, [[cauchy-theorem-for-star-shaped-sets|별 모양 집합의 원시함수와 코시 정리]]의 (3)에 의해 $\int_\Gamma \varphi = 0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[원 경로]
$D = B(0, 2)$는 $0$에 대해 별 모양입니다([[star-shaped-open-set|별 모양 열린집합]]의 (1)). $F(z) = z^2 + 3z + 5$이고 $\Gamma$가 원 경로 $\gamma_{0,1}$ 하나로 된 경로열이면, $F(0) = 5$이고 [[integrals-over-circles|원 경로 위의 적분]]의 (1)에 의해 $\int_{\gamma_{0,1}} z^{-1}\,dz = 2\pi i$이므로 적분은 $10\pi i$입니다. 직접 나누어도 $F(z)/z = z + 3 + 5/z$이고 앞의 두 항의 적분은 같은 항목의 (1)에 의해 $0$입니다.
:::

:::counterexample[별 모양이 아닌 열린집합에서 등식이 깨지는 예]
$D = \{z \in \mathbb{C} : |z| \ne 2\}$는 $0$을 품는 열린집합입니다. $|z| < 2$이면 $F(z) = 1$, $|z| > 2$이면 $F(z) = 5$로 정한 $F$는 두 열린집합에서 각각 상수이므로 정칙함수입니다([[complex-derivative|복소 미분]]의 (4)의 (ii)). 원 경로 $\gamma_{0,3}$의 상에서 $F$의 값은 $5$이므로 $\int_{\gamma_{0,3}} F(z)/z\,dz = 10\pi i$이지만 $F(0)\int_{\gamma_{0,3}} z^{-1}\,dz = 2\pi i$입니다. 이 $D$는 별 모양이 아닙니다. 별 모양이라면 등식이 성립해야 하기 때문입니다.
:::

## 확인 질문

:::check[$\Gamma$ 대신 뒤집은 원 경로 $\gamma_{0,1}^-$를 쓰면 위 예의 값은 얼마인가?]
$-10\pi i$입니다. [[path-integral|경로 적분]]의 (2)에 의해 $\int_{\gamma_{0,1}^-} z^{-1}\,dz = -2\pi i$이고, 보조정리의 오른쪽은 $5 \cdot (-2\pi i)$입니다. 방향에 관한 정보도 오른쪽의 $1/z$의 적분에 들어 있습니다.
:::

:::check[$F(0) = 0$이면 무엇을 알 수 있는가?]
상이 $D - \{0\}$의 부분집합인 모든 닫힌 경로열에서 $\int_\Gamma F(z)/z\,dz = 0$입니다. 이때 $F(z)/z$는 $0$에서의 값을 $F'(0)$으로 채우면 $D$ 위의 정칙함수가 되므로 코시 정리와도 맞습니다.
:::
