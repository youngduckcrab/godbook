---
title: 타원곡선의 계수와 합동수
title_en: The Rank of an Elliptic Curve and Congruent Numbers
aliases: [타원곡선의 계수, rank of an elliptic curve, Mordell–Weil rank, 합동수의 계수 판정]
kind: corollary
field: number-theory
msc: ["11G05", "11D25"]
level: undergrad
proof: full
summary: 유리점의 군이 유한생성인 타원곡선의 계수를, 그 군을 유한군과 정수의 덧셈군 몇 개의 직곱으로 쓸 때 정수의 덧셈군의 개수로 정한다. 자연수 n 이 합동수인 것은 타원곡선 y² = x³ − n²x 의 계수가 1 이상일 때이고, n 이 제곱수이면 그 계수는 0 이다.
requires: [finite-set, quotient-group, polynomial-ring, evaluation-homomorphism, rational-numbers-field, group-isomorphism, order-of-an-element, external-direct-product, direct-sum-of-modules, finitely-generated-abelian-group, torsion-free-finitely-generated-module-is-free, fundamental-theorem-of-finitely-generated-abelian-groups, squarefree-number, irrationality-of-square-root-of-nonsquare, elliptic-curve, points-of-an-elliptic-curve, group-law-on-elliptic-curve, points-of-order-two, congruent-number, congruent-number-curve, one-is-not-a-congruent-number, torsion-of-congruent-number-curve, mordell-theorem-with-rational-two-torsion]
sources:
  - ref: stein-elementary-number-theory
    loc: "6.5.1절 The Torsion Subgroup of E(Q), 첫 문단, p.140–141; 6.5.2절 The Rank of E(Q), p.141–142; 6.5.3절 The Congruent Number Problem, p.142, Proposition 6.5.10 과 Example 6.5.12, p.144, SAGE Example 6.5.13, p.144–145, Theorem 6.5.14 뒤의 문단, p.145; 6.6절 Exercises, 연습문제 6.6, p.146, 연습문제 6.11, p.147, 연습문제 6.6 의 답, p.153–154"
    checked: original
    note: "출처는 E(Q)/E(Q)_tor 가 유한생성 자유 아벨군이므로 어떤 정수 r 에서 Z^r 와 동형이라 하고 그 r 를 'the rank of E(Q)' 라 부른다. 이 항목의 계수와 같은 수이다. p.141–142 에서 y² = x³ − 5x + 4, y² = x³ + 1 등의 계수를 Sage 로 계산하여 1, 0, 2, 3, 4 를 얻은 예를 보인다. (3)은 Proposition 6.5.10 과 꼬임 부분군에 관한 p.145 의 문장을 합친 것에 해당한다. (2)의 첫 문장의 유한성은 연습문제 6.6 이 아무 유한생성 아벨군에서 묻는 것이고, p.140 은 이것으로 E(Q)_tor 가 유한하다고 한다. SAGE Example 6.5.13 의 함수는 E_n 에 쓴 Sage 의 gens() 가 빈 목록이면 False 를 돌려주며, n = 1 이 그 경우이다. 계수가 0 인지로 합동수를 가리는 (3)과 같은 발상이다. 예시 '계수가 1 이상인 곡선'의 두 삼각형은 p.142 와 p.145 에 있다. 예시 '계수가 0 인 곡선의 모든 유리점'은 Example 6.5.12 와 연습문제 6.11 과 같은 곡선이다. 연습문제 6.11 에는 유리수해가 (0, ±1) 과 (0, 0) 으로 적혀 있는데, 이 곡선의 점은 (±1, 0) 과 (0, 0) 이다. 확인 질문 'n = 24 와 n = 6 의 곡선의 계수는 어떤 관계인가요?'의 두 수는 p.142 의 50 까지의 합동수 목록에 함께 들어 있다."
  - ref: dalawat-congruent-numbers
    loc: "§1 Congruent numbers, 첫 문단, p.2, Theorem 3, p.4, Corollary 9, p.7; §6 Elliptic curves : results and conjectures, p.14 의 마지막 문단, Theorem 18 과 그 뒤의 문단, p.15"
    checked: original
    note: "출처는 주어진 E 에서 E(Q) 의 계수를 정하는, 추측에 기대지 않는 방법이 알려져 있지 않다고 적고, 계수가 0 인지 0 보다 큰지를 정하는 문제에 집중한다. Corollary 9 는 제곱 인수가 없는 α 가 합동수인 것과 αy² = x³ − x 의 유리수해가 무한히 많은 것이 같다는 진술이며, (2)의 (iii)과 (3)을 합친 것에 해당한다. (4)의 제곱 인수 떼기는 p.2 의 첫 문단이 삼각형의 변에 유리수를 곱해 넓이를 제곱 인수가 없는 정수로 바꾸는 것에 대응한다. (3)의 꼬임점이 네 개라는 것은 p.14 에 αy² = x³ − x 의 꼬임 부분군이 O 와 위수가 2 인 세 점으로 되어 있다는 문장으로 증명 없이 나온다. y² = x³ − x 의 계수가 0 이라는 것은 Theorem 3 의 1 이 합동수가 아니라는 것에 해당한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$E_{a,b}(\mathbb{Q})$와 $\mathbf{o}$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것, 그 덧셈군은 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것, 위수가 유한한 점 전체의 부분군 $E_{a,b}(\mathbb{Q})_{\mathrm{tor}}$는 [[finitely-generated-abelian-group|유한생성 아벨군]]의 (2)의 것이다. 위수가 유한한 점을 꼬임점이라 한다. $\mathbb{Z}^r$은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이고, $\cong$은 [[group-isomorphism|군의 동형]], $\times$는 [[external-direct-product|두 군의 직곱]]의 것이다.

**정의.** $(a, b)$가 [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 [[elliptic-curve|타원곡선]]이고 $E_{a,b}(\mathbb{Q})$가 [[finitely-generated-abelian-group|유한생성 아벨군]]이라 하자. [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (3)을 $E_{a,b}(\mathbb{Q})$에 써서 얻는 $0$ 이상인 정수 $r$를 **타원곡선의 계수**(rank)라 한다. 곧 유한생성 아벨군 $E_{a,b}(\mathbb{Q})$의 [[torsion-free-finitely-generated-module-is-free|자유 계수]]이고, $E_{a,b}(\mathbb{Q})$로 정해진다. 방정식의 $a$, $b$를 가리키는 계수(coefficient)와는 다른 말이다.

다음이 성립한다.

1. (계수가 정의되는 곡선) [[polynomial-ring|다항식환]] $\mathbb{Q}[X]$의 $X^3 + aX + b$의 [[evaluation-homomorphism|근]]이 $\mathbb{Q}$ 안에 셋 있으면 타원곡선 $(a, b)$의 계수가 정의된다.
2. (계수가 말하는 것) 타원곡선 $(a, b)$의 계수 $r$가 정의된다고 하자. 그러면 $E_{a,b}(\mathbb{Q})_{\mathrm{tor}}$는 유한군이고
   $$
   \begin{aligned}
   &E_{a,b}(\mathbb{Q}) \\
   &\quad \cong E_{a,b}(\mathbb{Q})_{\mathrm{tor}} \times \mathbb{Z}^r
   \end{aligned}
   $$
   이다. 다음 셋은 서로 동치이다. (i) $r \ge 1$이다. (ii) $E_{a,b}(\mathbb{Q})$에 [[order-of-an-element|위수]]가 무한한 점이 있다. (iii) $E_{a,b}(\mathbb{Q})$는 [[finite-set|무한집합]]이다.
3. (합동수의 판정) $n$이 자연수이면 타원곡선 $(-n^2, 0)$의 계수 $r$가 정의되고 $|E_{-n^2,0}(\mathbb{Q})_{\mathrm{tor}}| = 4$이다. $n$이 [[congruent-number|합동수]]인 것은 정확히 $r \ge 1$일 때이다. 따라서 $n$이 합동수가 아닌 것은 정확히 $r = 0$일 때이다.
4. (제곱 인수 떼기) $n$이 자연수이고 $a(n)$이 [[squarefree-number|제곱 인수가 없는 수]]의 (2)의 것이면, 타원곡선 $(-n^2, 0)$의 계수와 $(-a(n)^2, 0)$의 계수는 같다. $n$이 [[irrationality-of-square-root-of-nonsquare|제곱수]]이면 $(-n^2, 0)$의 계수는 $0$이다. 특히 $y^2 = x^3 - x$의 계수는 $0$이다.
:::

:::english
$E_{a,b}(\mathbb{Q})$ and $\mathbf{o}$ are as in the entry on the points of an elliptic curve, the additive group is as in the entry on the group law, and the subgroup $E_{a,b}(\mathbb{Q})_{\mathrm{tor}}$ of all points of finite order is as in (2) of the entry on finitely generated abelian groups. A point of finite order is called a torsion point. $\mathbb{Z}^r$ is as in the entry on finite direct sums of modules, $\cong$ is isomorphism of groups, and $\times$ is the direct product of two groups.

**Definition.** Let $(a, b)$ be an elliptic curve over the field $\mathbb{Q}$ of rational numbers such that $E_{a,b}(\mathbb{Q})$ is a finitely generated abelian group. The nonnegative integer $r$ obtained by applying (3) of the fundamental theorem of finitely generated abelian groups to $E_{a,b}(\mathbb{Q})$ is called the **rank** of the elliptic curve. It is the free rank of the finitely generated abelian group $E_{a,b}(\mathbb{Q})$ and is determined by $E_{a,b}(\mathbb{Q})$. (In Korean the same word is also used for the coefficients $a$, $b$ of the equation; these are different notions.)

The following hold.

1. (Curves whose rank is defined) If $X^3 + aX + b$ in the polynomial ring $\mathbb{Q}[X]$ has three roots in $\mathbb{Q}$, then the rank of the elliptic curve $(a, b)$ is defined.
2. (What the rank says) Suppose that the rank $r$ of the elliptic curve $(a, b)$ is defined. Then $E_{a,b}(\mathbb{Q})_{\mathrm{tor}}$ is a finite group and
   $$
   \begin{aligned}
   &E_{a,b}(\mathbb{Q}) \\
   &\quad \cong E_{a,b}(\mathbb{Q})_{\mathrm{tor}} \times \mathbb{Z}^r.
   \end{aligned}
   $$
   The following three are equivalent. (i) $r \ge 1$. (ii) $E_{a,b}(\mathbb{Q})$ has a point of infinite order. (iii) $E_{a,b}(\mathbb{Q})$ is an infinite set.
3. (Criterion for congruent numbers) If $n$ is a natural number, then the rank $r$ of the elliptic curve $(-n^2, 0)$ is defined and $|E_{-n^2,0}(\mathbb{Q})_{\mathrm{tor}}| = 4$. The number $n$ is a congruent number exactly when $r \ge 1$. Hence $n$ is not a congruent number exactly when $r = 0$.
4. (Removing square factors) If $n$ is a natural number and $a(n)$ is as in (2) of the entry on squarefree numbers, then the rank of the elliptic curve $(-n^2, 0)$ equals the rank of $(-a(n)^2, 0)$. If $n$ is a perfect square, then the rank of $(-n^2, 0)$ is $0$. In particular the rank of $y^2 = x^3 - x$ is $0$.
:::

## 직관

유한생성 아벨군은 유한한 부분과 $\mathbb{Z}$ 몇 개로 나뉩니다. 타원곡선의 유리점에서 유한한 부분은 꼬임점이고, $\mathbb{Z}$의 개수가 타원곡선의 계수입니다. 계수가 $r$이면, 서로 독립인 방향이 $r$개 있어서 점 $r$개의 정수배를 더하고 꼬임점을 하나 더하는 것으로 모든 유리점이 정확히 한 번씩 나옵니다.

합동수 곡선에서는 꼬임점이 언제나 네 개이고, 이 네 점은 삼각형을 주지 않습니다. 그래서 삼각형이 있는지는 $\mathbb{Z}$가 하나라도 있는지에 달려 있습니다. "넓이가 $n$인 유리수 직각삼각형이 있는가"라는 오래된 물음이 "이 군에 $\mathbb{Z}$가 들어 있는가"로 바뀐 것입니다.

판정을 이렇게 바꾸었다고 답이 저절로 나오지는 않습니다. 앞의 정리는 계수가 있다는 것을 증명하지만 계수를 계산하는 방법을 주지 않습니다. 점을 하나 찾으면 계수가 $1$ 이상임을 알지만, 점을 찾지 못했다고 계수가 $0$이라고 할 수는 없습니다. $n = 1$에서 계수가 $0$이라는 것은 페르마의 하강 논법이 따로 알려 준 것입니다.

## 증명

:::idea
(1)은 모델 정리의 한 경우이고, (2)는 유한생성 아벨군의 기본정리를 읽은 것이다. (3)은 (2)를 합동수 곡선의 꼬임점과 판정에 합친 것이다.
:::

:::hint
유한생성 아벨군이 유한군인 것은 정확히 자유 계수가 $0$일 때이고, 또 정확히 모든 원소의 위수가 유한할 때입니다.
:::

:::proof
기본정리의 (3)에 의해 $r$는 $E_{a,b}(\mathbb{Q})$로 하나로 정해지고 자유 계수와 같으므로, 정의가 뜻을 갖는다.

**(1)의 증명.** [[mordell-theorem-with-rational-two-torsion|모델 정리의 한 경우]]의 (2)에 의해 $E_{a,b}(\mathbb{Q})$는 유한생성 아벨군이다.

**(2)의 증명.** 첫 문장은 기본정리의 (6)이다. 기본정리의 (5)에 의해 $r = 0$인 것과 $E_{a,b}(\mathbb{Q})$가 유한집합인 것과 모든 점의 위수가 유한한 것은 서로 동치이다. 세 조건을 각각 부정하면, $r \ge 0$이므로 차례로 (i), (iii), (ii)이다.

**(3)의 증명.** [[points-of-order-two|위수가 2인 점]]의 (3)에 의해 $X^3 - n^2X$의 근은 $0$, $n$, $-n$의 셋이므로 (1)에 의해 계수가 정의된다. [[torsion-of-congruent-number-curve|합동수 곡선의 꼬임점]]의 (1)과 (2)에 의해 꼬임점은 $\mathbf{o}$, $(0, 0)$, $(n, 0)$, $(-n, 0)$이고, $n \ne 0$이므로 이 넷은 서로 다르다. 같은 항목의 (4)에 의해 $n$이 합동수인 것은 정확히 $E_{-n^2,0}(\mathbb{Q})$에 위수가 무한한 점이 있을 때이고, (2)에 의해 이것은 $r \ge 1$과 동치이다. $r$는 $0$ 이상인 정수이므로 마지막 문장이 나온다.

**(4)의 증명.** 합동수 곡선의 꼬임점의 (2)에 의해 $E_{-a(n)^2,0}(\mathbb{Q}) \cong E_{-n^2,0}(\mathbb{Q})$이고, 동형인 유한생성 아벨군의 자유 계수는 같다([[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 (2)). $n$이 제곱수이면 [[one-is-not-a-congruent-number|1 은 합동수가 아니다]]의 (2)에 의해 $n$은 합동수가 아니므로 (3)에 의해 계수는 $0$이다. $n = 1$이면 $y^2 = x^3 - x$이다.
:::

## 예시와 반례

:::example[계수가 1 이상인 곡선]
$6$은 $(3, 4, 5)$의 넓이이므로 $y^2 = x^3 - 36x$의 계수는 $1$ 이상입니다. $5$는 $(3/2, 20/3, 41/6)$의 넓이이므로 $y^2 = x^3 - 25x$의 계수도 $1$ 이상입니다. 계수가 정확히 얼마인지는 이 항목의 결과만으로는 알 수 없습니다.
:::

:::example[계수가 0 인 곡선의 모든 유리점]
$y^2 = x^3 - x$의 계수는 $0$이므로 $E_{-1,0}(\mathbb{Q})$는 유한군이고, 모든 유리점이 꼬임점입니다. (3)에 의해 유리점은 $\mathbf{o}$, $(0, 0)$, $(1, 0)$, $(-1, 0)$의 네 개입니다.
:::

:::counterexample[유한생성이 아닌 아벨군 ℚ/ℤ]
(2)의 동치에는 $E_{a,b}(\mathbb{Q})$가 유한생성 아벨군이라는 가정이 들어 있습니다. 일반적인 아벨군에서는 무한집합이어도 위수가 무한한 원소가 없을 수 있습니다. [[quotient-group|몫군]] $\mathbb{Q}/\mathbb{Z}$에서 $c/d$의 잉여류는 $d$를 곱하면 $0$이 되므로 모든 원소의 위수가 유한하지만, $1/2$, $1/3$, $1/4$, …의 잉여류가 모두 달라 무한집합입니다. 이 군은 유한생성 아벨군이 아닙니다.
:::

:::counterexample[계수와 위수가 무한한 점의 개수]
계수는 위수가 무한한 점의 개수가 아닙니다. 계수가 $1$이면 위수가 무한한 점은 무한히 많습니다. 덧셈군 $\mathbb{Z}$의 자유 계수는 $1$이지만 $0$이 아닌 정수는 모두 위수가 무한합니다.
:::

## 확인 질문

:::check[n = 24 와 n = 6 의 곡선의 계수는 어떤 관계인가요?]
$24 = 6 \cdot 2^2$이므로 $a(24) = 6$이고, (4)에 의해 $y^2 = x^3 - 576x$와 $y^2 = x^3 - 36x$의 계수는 같습니다. $(3, 4, 5)$의 변을 두 배 한 $(6, 8, 10)$의 넓이가 $24$라는 것과 맞습니다.
:::

:::check[y² = x³ − n²x 에서 y 가 0 이 아닌 유리점을 하나 찾았습니다. 계수에 대해 무엇을 알 수 있나요?]
[[congruent-number-curve|합동수와 타원곡선]]의 (2)에 의해 $n$이 합동수이므로 (3)에 의해 계수는 $1$ 이상입니다. 계수가 $2$ 이상인지는 그 점 하나로 알 수 없습니다.
:::
