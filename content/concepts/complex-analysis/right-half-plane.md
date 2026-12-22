---
title: 오른쪽 반평면
title_en: Right Half-Plane
aliases: [실수부가 c 보다 큰 반평면, 열린 반평면, half-plane, open half plane]
kind: definition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "실수 c 에 대하여 실수부가 c 보다 큰 복소수 전체의 집합이다. 열린집합이고, 그 안의 두 점을 잇는 선분을 품어 모든 점에 대해 별 모양이며, 따라서 영역이다. 디리클레 급수와 제타 함수를 정의하고 넓히는 자리로 쓴다."
requires: [complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, open-set-in-metric-space, star-shaped-open-set, zero-derivative-on-a-region, complex-triangle-inequality, open-sets-of-a-metric-space, principal-logarithm]
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "5절 Lemma 5.1 의 증명 첫 문장, p.10; 9절 Theorem 9.1, p.15"
    checked: original
    note: "용어의 근거이다. 출처는 정의 없이 'The open half plane Re s > 1' 이라 쓰고 단일연결임을 말한다. Theorem 9.1 의 'the half plane Re z > B' 는 이 항목의 ℍ_B 와 같은 집합이다. 기호 ℍ_c 는 이 사이트가 붙였다."
  - ref: lebl-guide-complex-analysis
    loc: "3.2.2 소절, Definition 3.2.8, p.62, Exercise 3.2.10, p.65; 3.2.3 소절, Definition 3.2.10 과 그 뒤 문장, p.66; 2.2절 Exercise 2.2.16, p.37; 3.4.2 소절 Exercise 3.4.10, p.86; 1.1절, p.11"
    checked: original
    note: "출처 Exercise 2.2.16 b) 는 0 < Re z 인 집합을 'the right half-plane' 이라 부르고, Exercise 3.4.10 은 라플라스 변환의 정의역으로 이 항목의 ℍ_c 와 같은 집합 {z : Re z > c} 를 이름 없이 쓴다. 출처의 ℍ 는 위쪽 반평면 {z : Im z > 0}(p.11)이므로 이 항목의 ℍ_c 와 다르다. (1)과 (4)는 출처의 볼록집합에 관한 두 사실, 곧 공집합이 아닌 볼록집합은 별 모양이라는 문장(p.66)과 볼록집합의 교집합이 볼록이라는 Exercise 3.2.10 a)(p.65)와 같은 내용이다. 이 항목은 볼록이라는 말을 쓰지 않고 '모든 점에 대해 별 모양'으로 적는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. "$p$에 대해 별 모양"과 별 모양 열린집합은 [[star-shaped-open-set|별 모양 열린집합]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 것이다.

**오른쪽 반평면.** 실수 $c$에 대하여
$$
\mathbb{H}_c = \{s \in \mathbb{C} : c < \operatorname{Re} s\}
$$
를 $c$의 **오른쪽 반평면**(right half-plane)이라 한다.

다음이 성립한다. 아래에서 $c$, $c'$, $x$는 실수이다.

1. (모양) $\mathbb{H}_c$는 열린집합이고 공집합이 아니다. $u$, $v \in \mathbb{H}_c$이고 $0 \le t \le 1$이면 $u + t(v - u) \in \mathbb{H}_c$이다. 따라서 $\mathbb{H}_c$는 그 모든 점에 대해 별 모양이고, 별 모양 열린집합이며 영역이다.
2. (포함과 실수) $c \le c'$이면 $\mathbb{H}_{c'} \subseteq \mathbb{H}_c$이다. $\iota(x) \in \mathbb{H}_c$인 것은 정확히 $c < x$일 때이다.
3. (점마다의 원판) $a \in \mathbb{H}_c$이고 $r = (\operatorname{Re} a - c)/2$이면 $r > 0$이고, $B(a, r)$의 모든 $s$에서 $c + r < \operatorname{Re} s$이고 $|s| < |a| + r$이다. 따라서 $B(a, r) \subseteq \mathbb{H}_{c+r} \subseteq \mathbb{H}_c$이다.
4. (교집합) $G_1$, $G_2$가 열린집합이고 각각 자기의 모든 점에 대해 별 모양이면, $G_1 \cap G_2$도 열린집합이고 자기의 모든 점에 대해 별 모양이다. 따라서 $G_1 \cap G_2$가 공집합이 아니면 별 모양 열린집합이다.
:::

:::english
Complex numbers, $\operatorname{Re}$ and $\operatorname{Im}$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$ and the convention of writing a real number in place of a complex number are those of the entry on the field of complex numbers, and moduli those of the entry on the modulus. Open balls $B(a, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. "Star-shaped with respect to $p$" and star-shaped open sets are those of the entry on star-shaped open sets, and regions are those of the entry on regions and functions with zero derivative.

**Right half-plane.** For a real number $c$,
$$
\mathbb{H}_c = \{s \in \mathbb{C} : c < \operatorname{Re} s\}
$$
is called the **right half-plane** of $c$.

The following hold. Below, $c$, $c'$, $x$ are real numbers.

1. (Shape) $\mathbb{H}_c$ is an open set and is not empty. If $u$, $v \in \mathbb{H}_c$ and $0 \le t \le 1$, then $u + t(v - u) \in \mathbb{H}_c$. Hence $\mathbb{H}_c$ is star-shaped with respect to each of its points, and it is a star-shaped open set and a region.
2. (Inclusions and real numbers) If $c \le c'$, then $\mathbb{H}_{c'} \subseteq \mathbb{H}_c$. $\iota(x) \in \mathbb{H}_c$ exactly when $c < x$.
3. (A disc at each point) If $a \in \mathbb{H}_c$ and $r = (\operatorname{Re} a - c)/2$, then $r > 0$, and $c + r < \operatorname{Re} s$ and $|s| < |a| + r$ for every $s$ in $B(a, r)$. Hence $B(a, r) \subseteq \mathbb{H}_{c+r} \subseteq \mathbb{H}_c$.
4. (Intersections) If $G_1$, $G_2$ are open sets each of which is star-shaped with respect to each of its own points, then $G_1 \cap G_2$ is also an open set and star-shaped with respect to each of its own points. Hence if $G_1 \cap G_2$ is not empty, it is a star-shaped open set.
:::

## 직관

세로로 곧은 직선 $\operatorname{Re} s = c$를 긋고 그 오른쪽을 모두 모은 것이 $\mathbb{H}_c$입니다. 직선 자신은 들어가지 않습니다.

$\mathbb{H}_c$가 자주 나오는 까닭은 $n^{-s}$의 크기가 $s$의 실수부만으로 정해지기 때문입니다. 그래서 $n^{-s}$으로 만든 급수가 잘 수렴하는 자리는 실수부에 대한 조건으로 적힙니다.

(3)은 뒤에서 계속 쓰는 여유입니다. 직선에서 거리 $2r$만큼 떨어진 점 $a$에서 반지름 $r$인 원판을 잡으면, 원판의 어느 점도 직선에서 $r$보다 멀리 있습니다. 반지름을 $2r$로 잡으면 원판이 $\mathbb{H}_c$ 안에 들기는 하지만, 직선에서 떨어진 거리를 아래에서 누르는 양수가 없습니다.

## 증명

"별 모양 (n)"은 [[star-shaped-open-set|별 모양 열린집합]]의 번호입니다.

:::proof
**3의 증명.** $a \in \mathbb{H}_c$이면 $c < \operatorname{Re} a$이므로 $r > 0$이다. $s \in B(a, r)$이면 [[modulus-of-complex-number]]의 (6)에 의해 $|\operatorname{Re} s - \operatorname{Re} a| \le |s - a| < r$이므로 $\operatorname{Re} s > \operatorname{Re} a - r = c + 2r - r = c + r$이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)에 의해 $|s| \le |a| + |s - a| < |a| + r$이다. 마지막 문장은 $c < c + r$과 (2)에서 나온다.

**1의 증명.** $a \in \mathbb{H}_c$이면 (3)의 $r$에서 $B(a, r)$의 모든 점의 실수부는 $c + r$보다 크므로 $B(a, r) \subseteq \mathbb{H}_c$이다. 따라서 $\mathbb{H}_c$는 열린집합이다. $\iota(c + 1) \in \mathbb{H}_c$이므로 공집합이 아니다. $u$, $v \in \mathbb{H}_c$이고 $0 \le t \le 1$이면 [[complex-field]]의 (2)의 (ii)에 의해 $\operatorname{Re}(u + t(v - u)) = (1 - t)\operatorname{Re} u + t \operatorname{Re} v$이다. $0 \le 1 - t$, $0 \le t$이고 둘 가운데 하나는 양수이므로, 이 값은 $(1 - t)c + tc = c$보다 크다. 별 모양의 정의에 의해 $\mathbb{H}_c$는 그 모든 점 $u$에 대해 별 모양이고, 공집합이 아니므로 별 모양 열린집합이다. 별 모양 (2)에 의해 영역이다.

**2의 증명.** $c \le c'$이고 $s \in \mathbb{H}_{c'}$이면 $c \le c' < \operatorname{Re} s$이다. $\operatorname{Re} \iota(x) = x$이므로 둘째 문장이 성립한다.

**4의 증명.** [[open-sets-of-a-metric-space|거리공간의 열린집합]]의 (3)에 의해 $G_1 \cap G_2$는 열린집합이다. $p$, $z \in G_1 \cap G_2$이고 $0 \le t \le 1$이면, $G_1$이 $p$에 대해 별 모양이므로 $p + t(z - p) \in G_1$이고 같은 까닭으로 $p + t(z - p) \in G_2$이다. 따라서 $G_1 \cap G_2$는 $p$에 대해 별 모양이다. $G_1 \cap G_2$가 공집합이 아니면 그 점 하나에 대해 별 모양이므로 별 모양 열린집합이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{H}_1$의 점 $3 + 4i$]
$a = 3 + 4i$, $c = 1$이면 $r = (3 - 1)/2 = 1$입니다. (3)에 의해 $B(3 + 4i, 1)$의 모든 점 $s$에서 $2 < \operatorname{Re} s$이고 $|s| < |a| + 1 = 6$입니다. 허수부 $4$는 $r$를 정하는 데 쓰이지 않습니다.
:::

:::example[원판과 반평면의 교집합]
$R$이 양의 실수이면 $B(0, R)$는 [[star-shaped-open-set|별 모양 열린집합]]의 (1)에 의해, $\mathbb{H}_{-1}$은 (1)에 의해 자기의 모든 점에 대해 별 모양입니다. 따라서 (4)에 의해 $D = \{z \in \mathbb{C} : |z| < R,\ -1 < \operatorname{Re} z\}$도 그렇고, $0 \in D$이므로 $D$는 별 모양 열린집합입니다. $R > 1$이면 $D$는 원판의 왼쪽을 곧은 선으로 잘라 낸 모양이고, $R \le 1$이면 $D = B(0, R)$입니다.
:::

:::counterexample[한 점에 대해 별 모양이지만 모든 점에 대해 그렇지는 않은 집합]
$0$과 음의 실수를 뺀 평면 $\Omega = \mathbb{C} - \{\iota(t) : t \in \mathbb{R},\ t \le 0\}$은 [[principal-logarithm|주 로그]]의 (1)에 의해 $1$에 대해 별 모양인 열린집합입니다. 그러나 $p = -1 + i$와 $z = -1 - i$는 $\Omega$의 점인데 $p + (z - p)/2 = -1$은 $\Omega$의 점이 아닙니다. 그래서 $\Omega$는 $-1 + i$에 대해 별 모양이 아닙니다. (1)이 $\mathbb{H}_c$에 대해 말하는 것은 별 모양 열린집합이라는 것보다 강합니다.
:::

## 확인 질문

:::check[$\{s \in \mathbb{C} : c \le \operatorname{Re} s\}$도 열린집합인가?]
아닙니다. $\iota(c)$는 이 집합의 점이지만, $r > 0$이 무엇이든 $\iota(c - r/2)$는 $B(\iota(c), r)$의 점이면서 실수부가 $c$보다 작습니다. 그래서 이 집합 안에 드는 $\iota(c)$ 중심의 열린 공이 없습니다.
:::

:::check[$a \in \mathbb{H}_c$이고 $R = \operatorname{Re} a - c$이면 $B(a, R) \subseteq \mathbb{H}_c$인가? 그런데도 (3)에서 반지름을 반으로 줄인 까닭은 무엇인가?]
그렇습니다. $s \in B(a, R)$이면 $\operatorname{Re} s > \operatorname{Re} a - R = c$이기 때문입니다. 그러나 $B(a, R)$에는 실수부가 $c$에 얼마든지 가까운 점이 있어, 모든 점에서 $c + \delta < \operatorname{Re} s$인 양수 $\delta$가 없습니다. 반지름을 $r = R/2$로 줄이면 $\delta = r$이 통합니다. 급수의 항을 원판 위에서 $s$와 상관없는 수로 누를 때 이 여유를 씁니다.
:::
