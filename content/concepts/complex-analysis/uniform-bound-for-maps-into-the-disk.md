---
title: 원판으로 가는 정칙함수들의 고른 어림
title_en: A Uniform Bound for Holomorphic Maps into the Disk
aliases: [원판으로 가는 함수의 공통 상한, 한 점을 0 으로 보내는 정칙함수의 어림, uniform bound for maps into the unit disk]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "영역에서 단위 원판으로 가고 정해진 점을 0 으로 보내는 정칙함수 전체를 한꺼번에 생각하면, 점마다 그 둘레의 어떤 원판에서 모든 함수의 절댓값이 1 보다 작은 한 상수로 눌린다. 콤팩트 집합 위에서도 그렇고, 정해진 점에서의 미분계수도 한 상수로 눌린다."
requires: [schwarz-pick-theorem, schwarz-lemma, biholomorphic-function, complex-derivative, complex-derivative-rules, zero-derivative-on-a-region, connected-space, compact-space, complex-plane-as-metric-space, open-set-in-metric-space, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality]
proof: full
sources:
  - ref: isabelle-hol-complex-analysis
    loc: "biholomorphic_to_disc_aux 의 bdd 를 보이는 부분, Riemann_Mapping.thy:138–168"
    checked: original
    note: "(3)의 미분계수 어림은 이 증명이 ball 0 r ⊆ S 에서 미분계수의 절댓값이 1/r 이하임을 보이는 것과 같다. 둘 다 f(rz) 에 슈바르츠 보조정리를 쓴다."
  - ref: lebl-guide-complex-analysis
    loc: "3.5.1 소절 Schwarz's lemma, Exercise 3.5.1 (p.87); 3.5.2 소절 Automorphisms of the disc, Exercise 3.5.10 (p.90); 7.2.3 소절 Harnack's inequality, Corollary 7.2.8 과 증명 (p.180–181)"
    checked: original
    note: "출처에서 쓴 것은 증명의 도구인 슈바르츠–픽 보조정리이고, 출처에서는 연습문제이다. (3)은 원판에서 원판으로 가는 함수에 대한 슈바르츠 보조정리를 적고 증명하라는 Exercise 3.5.1 의 답 가운데, 반지름 R 인 원판에서 단위 원판으로 가는 경우이다. Corollary 7.2.8 은 영역 위의 음이 아닌 조화함수 전체에 대해 콤팩트 집합마다 상수 하나가 통한다는 것으로, 영역이 연결이라는 것을 써서 원판의 어림을 콤팩트 집합으로 넓힌다. (1)과 (2)는 원판으로 가는 정칙함수에서 이것과 닮은 진술이고, 증명은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 정칙함수와 미분계수는 [[complex-derivative|복소 미분]], 단위 원판 $\mathbb{D}$는 [[biholomorphic-function|쌍정칙 함수]], 콤팩트 부분집합은 [[compact-space]]의 것이다. 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다.

$U$가 영역이고 $p \in U$라 하자. 다음이 성립한다. 아래의 "모든 $h$"는 $h(p) = 0$인 모든 정칙함수 $h : U \to \mathbb{D}$를 뜻한다. $h$는 단사가 아니어도 된다.

1. (**점마다 고른 어림**) $U$의 모든 점 $a$에 대하여, $B(a, r) \subseteq U$인 양의 실수 $r$과 $0 \le M < 1$인 실수 $M$이 있어, 모든 $h$와 $B(a, r)$의 모든 $z$에서 $|h(z)| \le M$이다.
2. (콤팩트 집합 위에서) $K$가 $\mathbb{C}$의 콤팩트 부분집합이고 $K \subseteq U$이면, $0 \le M < 1$인 실수 $M$이 있어 모든 $h$와 $K$의 모든 $z$에서 $|h(z)| \le M$이다.
3. (기준점 둘레와 미분계수) $R$이 양의 실수이고 $B(p, R) \subseteq U$이면, 모든 $h$와 $B(p, R)$의 모든 $z$에서 $|h(z)| \le |z - p|/R$이고 $|h'(p)| \le 1/R$이다.
:::

:::english
Let $U$ be a region and $p \in U$. The following hold. Below, "all $h$" means all holomorphic functions $h : U \to \mathbb{D}$ with $h(p) = 0$. The function $h$ need not be injective.

1. (**Uniform bound at each point**) For every point $a$ of $U$ there are a positive real number $r$ with $B(a, r) \subseteq U$ and a real number $M$ with $0 \le M < 1$ such that $|h(z)| \le M$ for all $h$ and all $z$ in $B(a, r)$.
2. (On compact sets) If $K$ is a compact subset of $\mathbb{C}$ and $K \subseteq U$, then there is a real number $M$ with $0 \le M < 1$ such that $|h(z)| \le M$ for all $h$ and all $z$ in $K$.
3. (Around the base point, and the derivative) If $R$ is a positive real number and $B(p, R) \subseteq U$, then $|h(z)| \le |z - p|/R$ for all $h$ and all $z$ in $B(p, R)$, and $|h'(p)| \le 1/R$.
:::

## 직관

$h$의 값은 모두 원판 안에 있으니 $|h(z)| < 1$입니다. 그런데 함수를 바꾸어 가며 보면 한 점 $a$에서의 $|h(a)|$가 $1$에 얼마든지 가까워질 수 있을까요? $h(p) = 0$이라는 조건이 있으면 그럴 수 없습니다. 모든 함수가 $p$에서 $0$에 묶여 있고, 원판으로 가는 정칙함수는 짧은 거리 안에서 값을 많이 바꾸지 못하기 때문입니다.

$p$에서 $a$까지 작은 원판들을 겹쳐 가며 옮겨 간다고 생각해 봅시다. 원판 하나를 지날 때마다 $|h|$의 상한은 $M$에서 $(M + 1/2)/(1 + M/2)$로 커집니다. 커지기는 해도 $1$보다는 작습니다. $U$가 연결되어 있으므로 유한 번 옮겨 $a$에 닿고, 상한은 $a$에 따라 달라질 뿐 함수에는 따르지 않습니다. 증명은 옮겨 가는 길을 고르는 대신, 이런 상한이 있는 점 전체의 집합이 $U$임을 연결성으로 보입니다.

## 증명

:::idea
(1)이 성립하는 점 전체의 집합을 $A$라 하고, $A$가 공집합이 아니며 $A$와 $U - A$가 모두 열린집합임을 보인다. 한 점의 상한에서 그 둘레의 상한을 얻는 데에는 슈바르츠–픽 정리를 쓴다.
:::

:::hint
$|h(b)| \le m$이고 $B(b, R) \subseteq U$이면, $\zeta \in \mathbb{D}$에서의 값이 $h(b + R\zeta)$인 함수에 슈바르츠–픽 정리의 (5)를 쓴다.
:::

:::proof
**(1)** 먼저 다음을 보이자.

(ㄱ) $b \in U$, $B(b, R) \subseteq U$, $0 \le m < 1$이고 모든 $h$에서 $|h(b)| \le m$이면, $m^* = \dfrac{m + 1/2}{1 + m/2}$는 $0 \le m^* < 1$이고 모든 $h$와 $B(b, R/2)$의 모든 $z$에서 $|h(z)| \le m^*$이다.

$h$를 잡고 $\zeta \in \mathbb{D}$에서의 값이 $h(b + R\zeta)$인 함수를 $k$라 하자. $k : \mathbb{D} \to \mathbb{D}$는 정칙함수이고 $|k(0)| = |h(b)| \le m$이다. $z \in B(b, R/2)$이면 $\zeta = (z - b)/R$은 $|\zeta| < 1/2$을 만족하므로, [[schwarz-pick-theorem|슈바르츠–픽 정리]]의 (5)와 (4)의 (ii)에 의해
$$
\begin{aligned}
|h(z)| = |k(\zeta)| &\le \frac{|k(0)| + |\zeta|}{1 + |k(0)||\zeta|} \\
&\le \frac{m + 1/2}{1 + m/2} < 1
\end{aligned}
$$
이다. 이로써 (ㄱ)이 증명되었다.

$U$의 점 $a$ 가운데 (1)의 $r$과 $M$이 있는 것 전체의 집합을 $A$라 하자.

$p \in A$이다. $U$는 열린집합이므로 $B(p, R) \subseteq U$인 양의 실수 $R$이 있고, 모든 $h$에서 $|h(p)| = 0$이므로 (ㄱ)을 $b = p$, $m = 0$에 쓰면 된다.

$A$는 열린집합이다. $a \in A$이고 $r$, $M$이 (1)과 같다고 하자. $b \in B(a, r)$이면 $r' = r - |b - a| > 0$에 대하여 $B(b, r') \subseteq B(a, r)$이므로 $r'$과 $M$에 의해 $b \in A$이다. 따라서 $B(a, r) \subseteq A$이다.

$U - A$도 열린집합이다. $a \in U - A$라 하고 $B(a, R) \subseteq U$인 양의 실수 $R$을 잡자. $B(a, R/4)$에 $A$의 점 $b$가 있다고 하자. $b \in A$이므로 $0 \le m < 1$인 실수 $m$이 있어 모든 $h$에서 $|h(b)| \le m$이다. $|b - a| < R/4$이므로 $B(b, 3R/4) \subseteq B(a, R) \subseteq U$이고, (ㄱ)에 의해 $m^* < 1$이 있어 모든 $h$와 $B(b, 3R/8)$의 모든 $z$에서 $|h(z)| \le m^*$이다. $|z - a| < R/8$이면 $|z - b| < R/8 + R/4 = 3R/8$이므로 $B(a, R/8) \subseteq B(b, 3R/8)$이고, $r = R/8$과 $M = m^*$에 의해 $a \in A$가 되어 어긋난다. 따라서 $B(a, R/4) \subseteq U - A$이다.

$U$는 연결이고 $A$와 $U - A$는 서로 만나지 않는 열린집합이며 합집합이 $U$이다. $A \ne \emptyset$이므로 [[connected-space|연결공간]]의 정의에 의해 $U - A = \emptyset$, 곧 $A = U$이다.

**(2)** $0 \le M < 1$인 어떤 실수 $M$에 대하여 모든 $h$와 $S$의 모든 $z$에서 $|h(z)| \le M$인 $U$의 부분집합 $S$ 전체의 집합족을 $\mathcal{K}$라 하자. $\emptyset \in \mathcal{K}$이다. $S$, $T \in \mathcal{K}$이고 그 상수가 $M$, $M'$이면 둘 가운데 작지 않은 것이 $S \cup T$의 상수이므로 $S \cup T \in \mathcal{K}$이다. $\mathcal{K}$에 속하는 열린집합 전체의 집합족을 $\mathcal{V}$라 하면 (1)에 의해 $\bigcup \mathcal{V} = U$이고 $K \subseteq \bigcup \mathcal{V}$이다. $K$가 콤팩트이므로 [[compact-space]]의 (3)에 의해 $K \subseteq \bigcup \mathcal{F}$인 $\mathcal{V}$의 유한 부분족 $\mathcal{F}$가 있고, 그 (1)의 (i)에 의해 $\bigcup \mathcal{F} \in \mathcal{K}$이다. $K$는 이 집합의 부분집합이므로 같은 상수가 $K$에서도 통한다.

**(3)** $B(p, R)$의 모든 $z$에서 $|h(z) - h(p)| = |h(z)| \le 1$이므로 [[schwarz-lemma|슈바르츠 보조정리]]의 (4)의 (i)을 $M = 1$로 쓰면 된다.
:::

## 예시와 반례

:::example[$U$가 단위 원판이고 $p = 0$일 때]
슈바르츠 보조정리에 의해 모든 $h$에서 $|h(z)| \le |z|$입니다. $0 \le r < 1$이면 $K = \{z : |z| \le r\}$에서 $M = r$로 잡을 수 있고, $h(z) = z$가 있으므로 더 작은 $M$은 안 됩니다. (3)에서 $R = 1$로 두면 $|h'(0)| \le 1$입니다.
:::

:::counterexample[영역 전체에서는 한 상수로 눌리지 않는 예]
위의 예에서 $h(z) = z$ 하나만 보아도 $\mathbb{D}$의 모든 $z$에서 $|h(z)| \le M$인 $M < 1$은 없습니다. $M$은 콤팩트 집합 $K$에 따라 달라집니다.
:::

:::counterexample[$h(p) = 0$을 빼면]
자연수 $n$마다 값이 $1 - 1/n$인 상수함수는 $U$에서 $\mathbb{D}$로 가는 정칙함수입니다. 어느 점에서도 이 함수들의 절댓값은 $1$보다 작은 한 상수로 눌리지 않습니다. 증명에서 $h(p) = 0$은 $p \in A$를 보이는 데 쓰였습니다.
:::

:::counterexample[연결이 아닌 열린집합]
$U = B(0, 1) \cup B(3, 1)$이고 $p = 0$이라 합시다. $B(0, 1)$에서 값이 $0$이고 $B(3, 1)$에서 값이 $1 - 1/n$인 함수는 모두 정칙함수이고 $0$을 $0$으로 보냅니다. $a = 3$에서 (1)이 성립하지 않습니다. $0$에 묶인 효과가 다른 조각에는 전해지지 않습니다.
:::

## 확인 질문

:::check[$U = B(0, 2)$, $p = 0$이면 $|z| \le 1$에서 $|h(z)|$는 얼마 이하입니까?]
(3)에서 $R = 2$로 두면 $|h(z)| \le |z|/2 \le 1/2$입니다. $h(z) = z/2$에서 $z = 1$이면 등호가 됩니다.
:::

:::check[$U = \mathbb{C}$이면 (3)은 무엇을 말합니까?]
모든 양의 실수 $R$에서 $|h(z)| \le |z - p|/R$이므로($R$을 $|z - p|$보다 크게 잡습니다) $h(z) = 0$입니다. $\mathbb{C}$에서 $\mathbb{D}$로 가고 $p$를 $0$으로 보내는 정칙함수는 영함수뿐입니다. 리우빌 정리와 맞는 결론입니다.
:::
