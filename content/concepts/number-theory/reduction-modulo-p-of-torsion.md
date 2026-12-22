---
title: 꼬임점을 법 p로 줄이기
title_en: Reduction of Torsion Points Modulo p
aliases: [꼬임점의 법 p 환원, 법 p로 줄이기와 꼬임점, reduction of torsion modulo p, injectivity of torsion under reduction]
kind: theorem
field: number-theory
msc: ["11G05", "11G20"]
level: undergrad
proof: full
summary: 정수 a, b 에 대한 타원곡선과, 2 도 3 도 아니고 4a³ + 27b² 을 나누지 않는 소수 p 에 대하여, 유리 꼬임점의 좌표를 법 p 로 줄이는 것은 원소가 p 개인 체 위의 점의 군으로 가는 단사 준동형이다. 그래서 꼬임점의 개수는 그 군의 원소의 개수를 나눈다.
requires: [prime-number, common-divisor-divides-gcd, evaluation-homomorphism, integers-modulo-n, finite-integral-domain-is-a-field, characteristic-of-a-ring, rational-numbers-field, exponent-of-a-prime-in-a-rational-number, subgroup, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, order-of-an-element, lagrange-theorem, elliptic-curve, points-of-an-elliptic-curve, points-of-elliptic-curves-examples, addition-on-elliptic-curve, three-points-on-a-line-sum-to-zero, group-law-on-elliptic-curve, group-law-examples, small-torsion-examples, torsion-points-are-integral]
sources:
  - ref: stein-elementary-number-theory
    loc: "6.5.1절 The Torsion Subgroup of E(Q), 첫 문단, p.140–141; 6.4.3절 The Elliptic Curve Discrete Logarithm Problem, p.139; 6.6절 Exercises, 연습문제 6.2–6.4, p.146; Answers and Hints, 6장의 2번과 3번, p.153"
    checked: original
    note: "출처는 E(Q)_tor 가 유한하다는 것을 단사인 'reduction homomorphism' E(Q)_tor → E(Z/pZ) 가 있는 소수 p 가 있다는 것으로도 보일 수 있다고 증명 없이 적는다. 이 항목은 정수 계수의 곡선에서 그런 p 의 조건을 밝히고 증명한다. 증명은 이 사이트가 앞 항목들로 썼다. 예시 'y² = x³ + x + 1 의 유리 꼬임점'이 쓰는 두 개수 가운데 Z/5Z 위의 9 는 연습문제 6.3 과 그 답에, Z/7Z 위의 다섯 점은 6.4.3절에 있다. 반례 '꼬임점이 아닌 점을 법 p로 줄이려 할 때'의 곡선과 점 (3, 5) 는 연습문제 6.2 의 것이다. 반례 'p = 2 나 p = 3 으로 줄일 때'의 곡선 y² = x³ + 1 은 연습문제 6.4 가 p ≥ 5 에서 다룬다."
  - ref: dalawat-congruent-numbers
    loc: "§6 Elliptic curves : results and conjectures, good reduction 을 정의하는 문단, p.15"
    checked: original
    note: "출처는 p 진수체 위의 타원곡선이 good reduction 을 가지면 E(ℚ_p) → E_p(𝔽_p) 인 준동형이 있다고 증명 없이 적는다. 그 준동형은 좌표 하나 이상이 p 로 나누어떨어지지 않게 고른 사영 좌표를 법 p 로 줄인다. 이 항목은 꼬임점만 다루므로 정수인 좌표 (x, y) 를 그대로 줄인다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$a$, $b$가 정수이고 $(a, b)$가 [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 [[elliptic-curve|타원곡선]]이라 하자. $p$는
$$
\begin{gathered}
p \ne 2, \qquad p \ne 3, \\
p \nmid 4a^3 + 27b^2
\end{gathered}
$$
인 [[prime-number|소수]]이다. $[k]$는 [[integers-modulo-n|법 p의 정수]] $\mathbb{Z}_p$에서 정수 $k$의 동치류이다. 점의 집합과 무한원점은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것, 덧셈군은 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것이고, 꼬임점과 $E_{a,b}(\mathbb{Q})_{\mathrm{tor}}$는 [[torsion-points-are-integral|꼬임점의 좌표는 정수]]의 것이다.

1. (줄인 곡선) $\mathbb{Z}_p$는 표수가 $2$도 $3$도 아닌 체이고 $([a], [b])$는 $\mathbb{Z}_p$ 위의 타원곡선이다.
2. (줄이기) $E_{a,b}(\mathbb{Q})$의 무한원점에 $\mathbb{Z}_p$의 무한원점을, 좌표를 갖는 꼬임점 $(x, y)$에 $([x], [y])$를 대응시키는 것은 함수
   $$
   \begin{aligned}
   &\operatorname{red}_p : E_{a,b}(\mathbb{Q})_{\mathrm{tor}} \\
   &\qquad\qquad \to E_{[a],[b]}(\mathbb{Z}_p)
   \end{aligned}
   $$
   이고, 이것은 단사인 [[group-homomorphism|군 준동형]]이다. 이것을 꼬임점을 **법 $p$로 줄이기**(reduction modulo $p$)라 한다.
3. (개수와 위수) $|E_{a,b}(\mathbb{Q})_{\mathrm{tor}}|$는 $|E_{[a],[b]}(\mathbb{Z}_p)|$를 나눈다. $P \in E_{a,b}(\mathbb{Q})_{\mathrm{tor}}$의 [[order-of-an-element|위수]]와 $\operatorname{red}_p(P)$의 위수는 같다.
:::

:::english
Let $a$, $b$ be integers such that $(a, b)$ is an elliptic curve over the field $\mathbb{Q}$ of rational numbers. Let $p$ be a prime with
$$
\begin{gathered}
p \ne 2, \qquad p \ne 3, \\
p \nmid 4a^3 + 27b^2.
\end{gathered}
$$
Here $[k]$ is the class of the integer $k$ in the integers $\mathbb{Z}_p$ modulo $p$. The sets of points and the points at infinity are as in the entry on the points of an elliptic curve, the groups are as in the entry on the group law, and torsion points and $E_{a,b}(\mathbb{Q})_{\mathrm{tor}}$ are as in the entry on the integrality of torsion points.

1. (The reduced curve) $\mathbb{Z}_p$ is a field whose characteristic is neither $2$ nor $3$, and $([a], [b])$ is an elliptic curve over $\mathbb{Z}_p$.
2. (Reduction) Sending the point at infinity of $E_{a,b}(\mathbb{Q})$ to the point at infinity for $\mathbb{Z}_p$, and a torsion point $(x, y)$ with coordinates to $([x], [y])$, defines a function
   $$
   \begin{aligned}
   &\operatorname{red}_p : E_{a,b}(\mathbb{Q})_{\mathrm{tor}} \\
   &\qquad\qquad \to E_{[a],[b]}(\mathbb{Z}_p),
   \end{aligned}
   $$
   and it is an injective group homomorphism. It is called **reduction modulo $p$** of torsion points.
3. (Number of points and orders) $|E_{a,b}(\mathbb{Q})_{\mathrm{tor}}|$ divides $|E_{[a],[b]}(\mathbb{Z}_p)|$. For $P \in E_{a,b}(\mathbb{Q})_{\mathrm{tor}}$ the orders of $P$ and $\operatorname{red}_p(P)$ are equal.
:::

## 직관

유리수점은 무한히 많을 수 있지만, 원소가 $p$개인 체 위의 점은 유한 개라서 하나씩 셀 수 있습니다. 두 세계를 잇는 다리가 좌표를 법 $p$로 줄이는 것입니다. 보통의 유리수점은 분모가 $p$로 나누어떨어지면 이렇게 줄일 수 없지만, 꼬임점의 좌표는 정수이므로 언제나 줄일 수 있습니다.

줄이기가 덧셈을 지키는 까닭은 "세 점의 합이 무한원점"이 "세 점이 한 직선 위에 있다"는 말이고, 직선의 식도 법 $p$로 줄일 수 있기 때문입니다. 이때 기울기가 정수여야 하는데, 기울기의 제곱이 세 $x$좌표의 합, 곧 정수라는 데서 나옵니다.

단사라는 것은 거의 저절로 얻습니다. 준동형에서는 무한원점으로 가는 점만 보면 되는데, 좌표를 갖는 꼬임점은 좌표를 갖는 점으로 갑니다. 그래서 꼬임점의 개수는 법 $p$로 센 점의 개수의 약수입니다. 소수 두 개로 세어 보면 두 수의 공약수로 좁혀집니다.

## 증명

:::idea
꼬임점의 좌표가 정수이므로 법 $p$로 줄일 수 있다. 합이 $\mathbf{o}$인 꼬임점 셋은 기울기와 절편이 정수인 직선 위에 있고, 그 직선의 다항식 등식을 법 $p$로 줄이면 줄인 세 점의 합도 무한원점이다.
:::

:::hint
$(P_1 + P_2) + P_3 = \mathbf{o}$이면 $\lambda^2 = x_1 + x_2 + x_3$입니다. 유리수의 제곱이 정수이면 그 유리수는 어떤 수인가요?
:::

:::hint
단사인지는 핵으로 확인합니다. 좌표를 갖는 점이 무한원점으로 갈 수 있나요?
:::

:::proof
$\mathbb{Q}$의 무한원점을 $\mathbf{o}$로, $\mathbb{Z}_p$의 무한원점을 $\mathbf{o}'$으로 쓴다. 정수 $k$를 $[k]$로 보내는 함수 $\rho : \mathbb{Z} \to \mathbb{Z}_p$는 [[evaluation-homomorphism|대입 준동형]]의 (10)에 의해 $1$을 $1$로 보내는 환 준동형이다.

**(1)의 증명.** [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_p$는 체이고, [[characteristic-of-a-ring|환의 표수]]의 (4)에 의해 표수는 $p$이므로 $2$도 $3$도 아니다. $4[a]^3 + 27[b]^2 = [4a^3 + 27b^2]$이고 $p \nmid 4a^3 + 27b^2$이므로 이것은 $[0]$이 아니다.

**(2)의 증명.** *함수.* $(x, y)$가 좌표를 갖는 꼬임점이면 [[torsion-points-are-integral|꼬임점의 좌표는 정수]]의 (2)에 의해 $x$, $y$는 정수이다. $y^2 = x^3 + ax + b$에 $\rho$를 쓰면 $[y]^2 = [x]^3 + [a][x] + [b]$이므로 $([x], [y]) \in E_{[a],[b]}(\mathbb{Z}_p)$이다. 따라서 $\operatorname{red}_p$는 함수이다. $-(x, y) = (x, -y)$이고 $[-y] = -[y]$이므로 모든 꼬임점 $P$에서
$$
\operatorname{red}_p(-P) = -\operatorname{red}_p(P)
$$
이다.

*준동형.* $P_1$, $P_2$가 꼬임점이라 하자. $P_1 = \mathbf{o}$이면 $\operatorname{red}_p(P_1 + P_2) = \operatorname{red}_p(P_2) = \mathbf{o}' + \operatorname{red}_p(P_2)$이고, $P_2 = \mathbf{o}$일 때도 같다. $P_2 = -P_1$이면 $P_1 + P_2 = \mathbf{o}$이고 $\operatorname{red}_p(P_1) + \operatorname{red}_p(P_2) = \operatorname{red}_p(P_1) - \operatorname{red}_p(P_1) = \mathbf{o}'$이다.

$P_1$, $P_2$가 좌표를 갖고 $P_2 \ne -P_1$이라 하자. $P_3 = -(P_1 + P_2)$라 하면, 꼬임점 전체는 부분군이므로 $P_3$은 꼬임점이고, [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 (3)에 의해 $\mathbf{o}$가 아니다. $k = 1, 2, 3$에서 $P_k = (x_k, y_k)$라 하자. 좌표는 모두 정수이다. $(P_1 + P_2) + P_3 = \mathbf{o}$이므로 [[three-points-on-a-line-sum-to-zero|한 직선 위의 세 점의 합]]의 (2)에 의해 $\lambda, \nu \in \mathbb{Q}$로서 $k = 1, 2, 3$에서 $y_k = \lambda x_k + \nu$이고 $\mathbb{Q}[X]$에서
$$
\begin{aligned}
&X^3 + aX + b - (\lambda X + \nu)^2 \\
&\ = (X - x_1) \\
&\qquad \cdot (X - x_2)(X - x_3)
\end{aligned}
\quad (*)
$$
이며 $\lambda^2 = x_1 + x_2 + x_3$인 것이 있다. $\lambda^2$이 정수이므로 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (5)의 (ii)에 의해 $\lambda$는 정수이고, $\nu = y_1 - \lambda x_1$도 정수이다. 그러므로 $(*)$의 양변은 $\mathbb{Z}[X]$에서 계산한 것과 같고(유리수체의 (4)), $\mathbb{Z}[X]$의 등식이다. 여기에 $\rho$의 계수 사상을 쓰면 대입 준동형의 (3)에 의해 $\mathbb{Z}_p[X]$에서
$$
\begin{aligned}
&X^3 + [a]X + [b] - ([\lambda]X + [\nu])^2 \\
&\ = (X - [x_1])(X - [x_2])(X - [x_3])
\end{aligned}
$$
이다. 또 $[y_k] = [\lambda][x_k] + [\nu]$이다. 따라서 한 직선 위의 세 점의 합의 (1)을 체 $\mathbb{Z}_p$에 쓰면
$$
\begin{aligned}
&\bigl(\operatorname{red}_p(P_1) + \operatorname{red}_p(P_2)\bigr) \\
&\qquad + \operatorname{red}_p(P_3) = \mathbf{o}'
\end{aligned}
$$
이다. $P_1 + P_2 = -P_3$이므로
$$
\begin{aligned}
&\operatorname{red}_p(P_1 + P_2) \\
&\ = -\operatorname{red}_p(P_3) \\
&\ = \operatorname{red}_p(P_1) + \operatorname{red}_p(P_2)
\end{aligned}
$$
이다.

*단사.* 좌표를 갖는 꼬임점 $(x, y)$의 상 $([x], [y])$는 좌표를 갖는 점이므로 $\mathbf{o}'$이 아니다. 따라서 핵은 $\{\mathbf{o}\}$이고, [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 $\operatorname{red}_p$는 단사이다.

**(3)의 증명.** [[group-isomorphism|군의 동형]]의 (4)에 의해 $E_{a,b}(\mathbb{Q})_{\mathrm{tor}}$는 $\operatorname{red}_p$의 상과 동형이다. 상은 준동형의 핵과 상의 (4)에 의해 유한군 $E_{[a],[b]}(\mathbb{Z}_p)$의 [[subgroup|부분군]]이므로 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 그 원소의 개수는 $|E_{[a],[b]}(\mathbb{Z}_p)|$를 나눈다. 군의 동형의 (3)의 (iii)에 의해 두 원소의 개수는 같다. 또 자연수 $n$에 대하여 $\operatorname{red}_p(n \cdot P) = n \cdot \operatorname{red}_p(P)$이고 $\operatorname{red}_p$가 단사이므로, $n \cdot P = \mathbf{o}$인 것은 정확히 $n \cdot \operatorname{red}_p(P) = \mathbf{o}'$일 때이다. 따라서 두 위수는 같다.
:::

## 예시와 반례

:::example[y² = x³ + x + 1 의 유리 꼬임점]
$4 + 27 = 31$이므로 $p = 5$와 $p = 7$을 쓸 수 있습니다. [[points-of-elliptic-curves-examples|타원곡선의 점의 예]]의 (1), (2)에 의해 $|E_{[1],[1]}(\mathbb{Z}_5)| = 9$, $|E_{[1],[1]}(\mathbb{Z}_7)| = 5$입니다. (3)에 의해 유리 꼬임점의 개수는 $9$와 $5$를 모두 나누므로 $1$이고([[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]), 꼬임점은 $\mathbf{o}$뿐입니다. 따라서 $(0, 1)$의 위수는 무한합니다.
:::

:::counterexample[꼬임점이 아닌 점을 법 p로 줄이려 할 때]
$y^2 = x^3 - 2$의 점 $(3, 5)$의 두 배는 $\left(\frac{129}{100}, -\frac{383}{1000}\right)$입니다([[group-law-examples|타원곡선의 덧셈의 예]]의 (2)). $p = 5$는 $108$을 나누지 않는 소수이지만 분모가 $5$로 나누어떨어지므로 이 점의 좌표는 법 $5$로 줄일 수 없습니다. 꼬임점으로 정의역을 좁힌 까닭입니다.
:::

:::counterexample[p = 2 나 p = 3 으로 줄일 때]
$y^2 = x^3 + 1$의 꼬임점 $(0, 1)$과 $(0, -1)$은 법 $2$로 줄이면 좌표가 같아집니다. 또 꼬임점 $(-1, 0)$과 $(2, 3)$([[small-torsion-examples|위수가 작은 점의 예]]의 (1))은 $-1 \equiv 2$, $0 \equiv 3 \pmod 3$이므로 법 $3$으로 줄이면 좌표가 같아집니다. $4a^3 + 27b^2 = 27$은 $2$로 나누어떨어지지 않으므로, $p \ne 2$라는 가정은 $p \nmid 4a^3 + 27b^2$과 따로 필요합니다. $3$은 $27$을 나누므로 $p = 3$은 이 곡선에서 셋째 가정도 깨뜨립니다. $p \ne 3$을 언제나 가정하는 것은 이 강의가 덧셈을 표수가 $2$도 $3$도 아닌 체에서만 정의했기 때문입니다.
:::

## 확인 질문

:::check[증명에서 λ 가 정수라는 것은 어디에 쓰이는가?]
직선의 식과 다항식의 등식 $(*)$를 법 $p$로 줄일 때 쓰입니다. $\lambda$의 분모가 $p$로 나누어떨어지면 $[\lambda]$를 말할 수 없습니다. $\lambda$는 두 정수의 비로 정해지는 유리수이지만, $\lambda^2 = x_1 + x_2 + x_3$이 정수이므로 정수입니다.
:::

:::check[유리 꼬임점의 개수가 법 p로 센 점의 개수와 같다고 할 수 있는가?]
할 수 없습니다. (3)은 약수라는 것만 말합니다. $y^2 = x^3 + x + 1$에서 꼬임점은 하나이지만 $\mathbb{Z}_5$ 위의 점은 $9$개입니다.
:::
