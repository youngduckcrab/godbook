---
title: 꼬임점의 좌표는 정수
title_en: Torsion Points Have Integer Coordinates
aliases: [꼬임점의 정수성, 위수가 유한한 유리수점의 좌표, integrality of torsion points, torsion points are integral]
kind: theorem
field: number-theory
msc: ["11G05"]
level: undergrad
proof: full
summary: 정수 a, b 에 대한 타원곡선 y² = x³ + ax + b 의 유리수점 가운데 위수가 유한하고 무한원점이 아닌 점은 두 좌표가 모두 정수이다. 그래서 유리수점의 좌표 하나라도 정수가 아니면 그 점의 위수는 무한하다. 역은 성립하지 않는다.
requires: [squarefree-number, rational-numbers-field, exponent-of-a-prime-in-a-rational-number, order-of-an-element, finitely-generated-abelian-group, elliptic-curve, points-of-an-elliptic-curve, group-law-on-elliptic-curve, group-law-examples, change-of-coordinates-on-elliptic-curve, small-torsion-examples, denominators-of-rational-points, parameter-near-infinity]
sources:
  - ref: mondal-chalil-banerjee-nagell-lutz
    loc: "2절 Proof of the main theorem, Lemma 2 와 증명, p.3–4, Remark 4, Proposition 1, p.7; Remark 2, p.2–3"
    checked: original
    note: "출처 Proposition 1 은 류수가 1 인 허이차 수체 위에서 위수가 유한하고 2-꼬임점이 아닌 점의 좌표가 정수환에 속한다고 진술하고, 2-꼬임점의 x 좌표는 Lemma 2(p.3–4)에서 다룬다. Remark 4 는 E′₁ 의 점 p 의 위수를 m 이라 하고 'Assume that p ∤ m' 과 'If p | m' 의 두 문장을 적은 뒤 0 ≡ m·t(p) (mod p^{5r}) 에서 p^{5r} ∣ t(p) 를 끌어낸다. 이 추론은 소수 p 가 m 을 나누지 않을 때 성립하고, 나눌 때의 논증은 따로 적혀 있지 않다. 이 항목은 위수가 소수 ℓ 인 배수로 옮기고 ℓ 에서 p 의 지수가 1 이하라는 것을 써서 p = ℓ 인 경우와 아닌 경우를 함께 다룬다. Remark 2 는 ℚ(√D) 의 원소를 계수로 하는 식을 X = D²x, Y = D³y 로 정수환의 원소를 계수로 하는 식으로 바꾼다. 반례 '계수가 정수가 아닌 곡선 y² = x³ + 1/64 의 꼬임점'은 이런 좌표 바꾸기를 거꾸로 쓴다."
  - ref: stein-elementary-number-theory
    loc: "6.6절 Exercises, 연습문제 6.2, 6.3, p.146, 연습문제 6.7, p.147; Answers and Hints, 6장의 2번, p.153"
    checked: original
    note: "반례 '정수점이지만 꼬임점이 아닌 점'의 곡선과 점 (3, 5) 는 연습문제 6.2 의 것이다. 출처는 (3, 5) 에서 접선을 그어 다른 유리수 해를 찾으라고 하며, 답은 (129/100, 383/1000) 이다. 이 점에서 y 의 부호를 바꾸면 반례의 2·(3, 5) 이다. 예시 'y² = x³ + x + 1 의 점 (0, 1)의 위수'의 방정식은 연습문제 6.3 이 Z/5Z 위에서 쓰는 것이다. 연습문제 6.7 은 유리수 계수의 방정식을 해가 일대일로 대응하는 정수 계수의 방정식으로 바꾸라고 한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$a$, $b$가 정수이고 $(a, b)$가 [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 [[elliptic-curve|타원곡선]]이라 하자. $E_{a,b}(\mathbb{Q})$, $\mathbf{o}$, 좌표를 갖는 점은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이고, 덧셈군과 정수배는 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것이다.

**꼬임점.** [[order-of-an-element|위수]]가 유한한 $E_{a,b}(\mathbb{Q})$의 원소를 타원곡선 $(a, b)$의 유리 **꼬임점**(torsion point)이라 한다. $\mathbf{o}$는 위수가 $1$인 꼬임점이다. [[finitely-generated-abelian-group|유한생성 아벨군]]의 (2)에 의해 꼬임점 전체의 집합은 $E_{a,b}(\mathbb{Q})$의 부분군이고, 이것을 그 항목의 기호로 $E_{a,b}(\mathbb{Q})_{\mathrm{tor}}$로 쓴다.

다음이 성립한다.

1. (무한원점 가까이에는 꼬임점이 없다) $p$가 소수이면, [[parameter-near-infinity|무한원점 가까이의 매개수]]의 부분군 $E_{a,b}(\mathbb{Q}; p)$의 원소 가운데 위수가 유한한 것은 $\mathbf{o}$뿐이다.
2. (좌표는 정수) $(x, y)$가 좌표를 갖는 꼬임점이면 $x$와 $y$는 정수이다.
3. (위수가 무한할 조건) $(x, y) \in E_{a,b}(\mathbb{Q})$가 좌표를 갖는 점이고 $x$와 $y$ 가운데 하나라도 정수가 아니면 $(x, y)$의 위수는 무한하다. $P \in E_{a,b}(\mathbb{Q})$이고 어떤 정수 $n$에서 $n \cdot P$가 정수가 아닌 좌표를 가지면 $P$의 위수는 무한하다.
:::

:::english
Let $a$, $b$ be integers such that $(a, b)$ is an elliptic curve over the field $\mathbb{Q}$ of rational numbers. The set $E_{a,b}(\mathbb{Q})$, the point $\mathbf{o}$ and points with coordinates are as in the entry on the points of an elliptic curve, and the group and its integer multiples are as in the entry on the group law.

**Torsion points.** An element of $E_{a,b}(\mathbb{Q})$ of finite order is called a rational **torsion point** of the elliptic curve $(a, b)$. The point $\mathbf{o}$ is a torsion point of order $1$. By (2) of the entry on finitely generated abelian groups, the set of all torsion points is a subgroup of $E_{a,b}(\mathbb{Q})$, written $E_{a,b}(\mathbb{Q})_{\mathrm{tor}}$ in the notation of that entry.

The following hold.

1. (No torsion near infinity) If $p$ is a prime, then $\mathbf{o}$ is the only element of finite order in the subgroup $E_{a,b}(\mathbb{Q}; p)$ of the entry on the parameter near the point at infinity.
2. (Integer coordinates) If $(x, y)$ is a torsion point with coordinates, then $x$ and $y$ are integers.
3. (A condition for infinite order) If $(x, y) \in E_{a,b}(\mathbb{Q})$ is a point with coordinates and at least one of $x$ and $y$ is not an integer, then $(x, y)$ has infinite order. If $P \in E_{a,b}(\mathbb{Q})$ and for some integer $n$ the point $n \cdot P$ has a coordinate that is not an integer, then $P$ has infinite order.
:::

## 직관

무한원점 가까이의 점은 매개수 $t$로 나타낼 수 있고, 점의 덧셈은 $t$의 덧셈과 거의 같다는 것을 보았습니다. 어긋남이 $t$ 자체보다 훨씬 작으므로, 점을 $\ell$번 더하면 $t$는 거의 $\ell$배가 됩니다. $\ell t$는 $0$이 아니고, 소수 $\ell$을 곱해도 $p$로 나누어떨어지는 횟수는 많아야 한 번 늘어날 뿐입니다. 그래서 $\ell$번 더한 점이 정확히 무한원점으로 돌아오는 일은 일어나지 않습니다.

좌표의 분모에 소수 $p$가 하나라도 있으면 그 점은 $p$에서 볼 때 무한원점 가까이에 있습니다. 따라서 꼬임점의 분모에는 어떤 소수도 있을 수 없고, 좌표는 정수입니다. 소수마다 따로 따진 결과를 모아 정수라는 결론을 얻는 것입니다.

계수가 정수라는 가정은 빼놓을 수 없습니다. 좌표를 $u^2$배, $u^3$배로 바꾸면 계수가 정수가 아닌 곡선에서 분모가 있는 꼬임점을 얼마든지 만들 수 있습니다.

## 증명

:::idea
꼬임점이 무한원점 가까이에 있다고 하고, 적당한 배수를 잡아 위수가 소수 $\ell$인 점 $Q$를 얻는다. $\ell\,t(Q)$가 $p^{5r}$으로 나누어떨어져야 하는데 $t(Q)$에서 $p$의 지수는 $r$이고 $\ell$은 지수를 많아야 $1$ 늘리므로 모순이다.
:::

:::hint
$\ell \cdot Q = \mathbf{o}$이면 $t(\ell \cdot Q) = 0$입니다. 무한원점 가까이의 매개수의 (4)에 넣어 보세요.
:::

:::proof
**(1)의 증명.** $P \in E_{a,b}(\mathbb{Q}; p)$의 위수가 유한하고 $P \ne \mathbf{o}$라 하자. 위수를 $m$이라 하면 [[order-of-an-element|원소의 위수]]의 (1)에 의해 $m \ge 2$이고, [[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)에 의해 $m$을 나누는 소수 $\ell$이 있다. $m = \ell m'$이라 하고 $Q = m' \cdot P$라 하자. $1 \le m' < m$이므로 위수의 정의에 의해 $Q \ne \mathbf{o}$이고, $\ell \cdot Q = m \cdot P = \mathbf{o}$이다. [[parameter-near-infinity|무한원점 가까이의 매개수]]의 (4)에 의해 $E_{a,b}(\mathbb{Q}; p)$는 부분군이므로 $Q \in E_{a,b}(\mathbb{Q}; p)$이다.

그 항목의 (1)의 (ii)에 의해 $t(Q) \ne 0$이고 $t(Q)$에서 $p$의 지수 $r$은 자연수이다. 그 항목의 (1)의 (iii)에 의해 $Q \in E_{a,b}(\mathbb{Q}; p^r)$이다. 그 항목의 (4)를 $Q$와 $k = \ell$에 쓰면 $t(\ell \cdot Q) = t(\mathbf{o}) = 0$이므로
$$
\ell\,t(Q) \in p^{5r}R_p
$$
이다. $\ell\,t(Q) \ne 0$이므로 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (7)의 (ii)에 의해 $\ell\,t(Q)$에서 $p$의 지수는 $5r$ 이상이다. 한편 소수 $\ell$에서 $p$의 지수는 $\ell = p$이면 $1$이고 $\ell \ne p$이면 $0$이므로, 유리수에서 소수의 지수의 (3)의 (i)에 의해 $\ell\,t(Q)$에서 $p$의 지수는 $r + 1$ 이하이다. 따라서 $5r \le r + 1$, 곧 $4r \le 1$인데 $r \ge 1$이므로 모순이다.

**(2)의 증명.** $(x, y)$가 좌표를 갖는 꼬임점이고 $p$가 소수라 하자. $(x, y) \ne \mathbf{o}$이므로 (1)에 의해 $(x, y) \notin E_{a,b}(\mathbb{Q}; p)$이고, 무한원점 가까이의 매개수의 진술에 의해 $x \in R_p$이다. 모든 소수 $p$에서 그러므로 유리수에서 소수의 지수의 (7)의 (iv)에 의해 $x$는 정수이다. [[denominators-of-rational-points|유리점의 좌표의 분모]]의 (3)에 의해 $y$도 정수이다.

**(3)의 증명.** 첫째 문장은 (2)의 대우이다. $P$의 위수가 유한하면 꼬임점 전체가 부분군이므로 $n \cdot P$도 꼬임점이고, (2)에 의해 $n \cdot P$는 $\mathbf{o}$이거나 두 좌표가 모두 정수이다. 이것의 대우가 둘째 문장이다.
:::

## 예시와 반례

:::example[y² = x³ + x + 1 의 점 (0, 1)의 위수]
$P = (0, 1)$에서 접선의 기울기는 $\frac{3 \cdot 0 + 1}{2 \cdot 1} = \frac12$이고, $2 \cdot P$의 $x$좌표는 $\frac14$, $y$좌표는 $-1 - \frac12 \cdot \frac14 = -\frac98$입니다. $2 \cdot P = \left(\frac14, -\frac98\right)$의 좌표가 정수가 아니므로 (3)에 의해 $P$의 위수는 무한합니다. 두 배 한 번으로 $P$의 배수가 모두 서로 다르다는 것을 알았습니다.
:::

:::counterexample[정수점이지만 꼬임점이 아닌 점]
(2)의 역은 성립하지 않습니다. $y^2 = x^3 - 2$의 점 $(3, 5)$는 두 좌표가 정수이지만, [[group-law-examples|타원곡선의 덧셈의 예]]의 (2)에 의해 $2 \cdot (3, 5) = \left(\frac{129}{100}, -\frac{383}{1000}\right)$이므로 (3)에 의해 위수가 무한합니다.
:::

:::counterexample[계수가 정수가 아닌 곡선 y² = x³ + 1/64 의 꼬임점]
$y^2 = x^3 + 1$의 점 $(2, 3)$의 위수는 $6$입니다([[small-torsion-examples|위수가 작은 점의 예]]의 (1)). $u = \frac12$로 [[change-of-coordinates-on-elliptic-curve|타원곡선의 좌표 바꾸기]]의 (2), (3)을 쓰면 $\theta_u(2, 3) = \left(\frac12, \frac38\right)$은 타원곡선 $y^2 = x^3 + \frac{1}{64}$의 점이고 위수가 $6$입니다. 꼬임점이지만 좌표가 정수가 아닙니다. 깨진 것은 계수가 정수라는 가정입니다.
:::

## 확인 질문

:::check[P 와 Q 가 정수 좌표를 갖는 꼬임점이고 Q ≠ −P 이면 P + Q 의 좌표도 정수인가?]
그렇습니다. 꼬임점 전체는 부분군이므로 $P + Q$도 꼬임점이고, $Q \ne -P$이므로 $\mathbf{o}$가 아닙니다. (2)에 의해 좌표는 정수입니다. 꼬임점이 아닌 정수점에서는 그렇지 않을 수 있습니다. $(3, 5)$를 자신과 더하면 좌표가 정수가 아닙니다.
:::

:::check[(1)의 증명에서 5r 대신 r + 1 만큼만 나누어떨어진다는 것을 알았다면 모순이 나오는가?]
나오지 않습니다. $\ell = p$이면 $\ell\,t(Q)$에서 $p$의 지수가 정확히 $r + 1$이어서 어긋남이 없습니다. $\ell \ne p$이면 지수가 $r$이므로 $r + 1$만으로도 모순이 나옵니다. $5r > r + 1$이라는 여유는 $\ell = p$인 경우에 필요합니다.
:::
