---
title: 서로소인 분해 들어 올리기
title_en: Lifting Coprime Factorizations
aliases: [헨젤 보조정리 (멱급수), 분해 올리기, 상수항에서의 분해, Hensel's lemma for power series, lifting of factorizations]
kind: theorem
field: field-theory
msc: ["13F25", "12E05"]
level: undergrad
summary: 계수가 형식적 멱급수인 모닉 다항식에서 계수의 상수항만 남긴 다항식이 서로소인 두 모닉의 곱이면, 그 분해가 원래 다항식의 모닉 분해로 꼭 하나 들어 올려진다. 상수항만 남긴 다항식의 단순근은 근으로 꼭 하나 들어 올려진다.
requires: [field, formal-power-series, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, coprime-polynomials-and-bezout, division-algorithm-for-polynomials, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, ring-homomorphism, integral-domain, mathematical-induction, hensel-lemma-simple-roots]
proof: full
sources:
  - ref: markwig-generalised-puiseux-series
    loc: "Theorem 6의 증명 앞의 설명 (p.5)"
    checked: original
    note: "출처는 실수 지수 급수체가 대수적으로 닫혀 있다는 것을 보일 때 바이어슈트라스 준비 정리로 다항식을 줄인다. 이 항목의 들어 올리기는 그 자리에서 쓸 수 있는 다른 도구이고, 진술과 증명은 표준적인 것을 이 사이트에서 다시 썼다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$k$가 [[field|체]]이고 $R = k[[X]]$가 [[formal-power-series|형식적 멱급수환]]이라 하자. $R$ 위의 다항식환의 부정원은 $Y$로 쓴다. 다항식환, 차수, 모닉은 [[polynomial-ring|다항식환]]과 [[degree-of-a-polynomial|다항식의 차수]]의 것이고, 서로소는 [[coprime-polynomials-and-bezout|다항식의 서로소와 베주 항등식]]의 것이며, 근은 [[evaluation-homomorphism|대입 준동형]]의 것이다.

$R$의 원소에 그 상수항을 대응시키는 함수 $R \to k$는 $1$을 $1$로 보내는 [[ring-homomorphism|환 준동형]]이다. $f \in R[Y]$의 계수를 상수항으로 바꾼 $k[Y]$의 다항식을 $\bar f$로 쓴다. $f$가 모닉이면 $\bar f$는 차수가 같은 모닉이다.

1. (분해 들어 올리기) $f \in R[Y]$가 모닉이고, $g_0, h_0 \in k[Y]$가 서로소인 모닉 다항식이며 $\bar f = g_0h_0$이라 하자. 그러면
   $$
   \begin{aligned}
   &f = gh, \\
   &\bar g = g_0, \quad \bar h = h_0
   \end{aligned}
   $$
   인 모닉 다항식 $g, h \in R[Y]$가 정확히 한 쌍 있다. $\deg g = \deg g_0$이고 $\deg h = \deg h_0$이다.
2. (단순근 들어 올리기) $f \in R[Y]$가 모닉이고 $c \in k$이며, $\bar f = (Y - c)h_0$이고 $h_0(c) \ne 0$인 $h_0 \in k[Y]$가 있다고 하자. 그러면 상수항이 $c$인 $f$의 근 $z \in R$이 정확히 하나 있다.
:::

:::english
Let $k$ be a field and $R = k[[X]]$ the ring of formal power series. The indeterminate of polynomial rings over $R$ is written $Y$. Degree, monic, coprime and root have their usual meaning.

Assigning to an element of $R$ its constant term is a ring homomorphism $R \to k$ sending $1$ to $1$. For $f \in R[Y]$ let $\bar f \in k[Y]$ be the polynomial obtained by replacing the coefficients of $f$ by their constant terms. If $f$ is monic, then $\bar f$ is monic of the same degree.

1. (Lifting factorizations) Let $f \in R[Y]$ be monic, and let $g_0, h_0 \in k[Y]$ be coprime monic polynomials with $\bar f = g_0h_0$. Then there is exactly one pair of monic polynomials $g, h \in R[Y]$ with $f = gh$, $\bar g = g_0$ and $\bar h = h_0$. Moreover $\deg g = \deg g_0$ and $\deg h = \deg h_0$.
2. (Lifting simple roots) Let $f \in R[Y]$ be monic and $c \in k$, and suppose that $\bar f = (Y - c)h_0$ for some $h_0 \in k[Y]$ with $h_0(c) \ne 0$. Then $f$ has exactly one root $z \in R$ with constant term $c$.
:::

## 직관

$R$의 원소는 $X$의 거듭제곱마다 계수를 하나씩 적은 목록입니다. 계수가 멱급수인 다항식 $f(Y)$도 $X$의 거듭제곱마다 $k[Y]$의 다항식을 하나씩 적은 목록으로 볼 수 있습니다. $\bar f$는 그 첫 장입니다. 정리는 첫 장이 서로소인 두 조각으로 나뉘면 나머지 장도 차례로, 그것도 한 가지 방법으로만 나뉜다고 말합니다.

두꺼운 책을 두 권으로 나누는 일에 견주면, 첫 장을 나눈 자리가 나머지 장을 나눌 자리를 모두 정해 주는 셈입니다. $m$번째 장에서 풀 문제는 $g_0b + h_0a = e$ 꼴의 일차방정식입니다. $e$는 앞의 장들이 정한 다항식이고, $a$와 $b$가 새 장에 적을 것입니다. $g_0$과 $h_0$이 서로소라는 가정은 이 방정식이 차수를 넘기지 않는 해를 꼭 하나 갖게 합니다.

서로소라는 가정이 없으면 첫 장이 나뉘어도 전체는 나뉘지 않을 수 있습니다. 아래 반례 '첫 장이 완전제곱인 다항식'을 보세요.

:::remark[p진수의 헨젤 보조정리]
(2)는 [[hensel-lemma-simple-roots|단순근에 대한 헨젤 보조정리]]와 같은 모양입니다. 거기서는 $p$의 거듭제곱마다, 여기서는 $X$의 거듭제곱마다 한 자리씩 근을 정합니다. 그 항목에서 법 $p$의 정수환이 있던 자리에 $k$가, $p$진 정수환이 있던 자리에 $k[[X]]$가 있습니다.
:::

## 증명

:::idea
$f$, $g$, $h$를 $X$의 거듭제곱마다 $k[Y]$의 다항식으로 나누어 적고, $f = gh$를 $X^m$의 자리마다 비교한다. $m \ge 1$에서 새로 나타나는 미지수에 대한 식은 $g_0b + h_0a = e$이고 해가 정확히 하나이다.
:::

:::hint
$ug_0 + vh_0 = 1$인 $u, v \in k[Y]$를 써서 $g_0b + h_0a = e$의 해를 하나 찾고, $a$를 $g_0$으로 나눈 나머지로 바꾸라.
:::

:::hint
해가 하나뿐인 것은 $g_0b = -h_0a$이면 $g_0 \mid a$라는 데에서 나온다.
:::

:::proof
**층.** $u = \sum_{i} u_iY^i \in R[Y]$와 정수 $m \ge 0$에 대하여
$$
u^{[m]} = \sum_{i} \operatorname{coef}_m(u_i)\,Y^i \in k[Y]
$$
로 쓰자. $u^{[0]} = \bar u$이다. $u$는 모든 $m$에서의 $u^{[m]}$으로 정해진다. $u, w \in R[Y]$이면
$$
(uw)^{[m]} = \sum_{j=0}^{m} u^{[j]}w^{[m-j]}
$$
이다. 양변의 $Y^i$의 계수가 모두 $\operatorname{coef}_j(u_a)\operatorname{coef}_{m-j}(w_{i-a})$를 $0 \le a \le i$, $0 \le j \le m$에 걸쳐 더한 것이고, 더하는 순서는 바꾸어도 되기 때문이다([[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]의 (9)). $m = 0$이면 이 식은 $\overline{uw} = \bar u\,\bar w$이다.

$u$가 차수가 $r$인 모닉이면 $u^{[0]}$은 차수가 $r$인 모닉이고, $m \ge 1$에서 $u^{[m]}$은 $0$이거나 차수가 $r$보다 작다. $Y^r$의 계수 $1$의 $X^m$의 계수가 $0$이기 때문이다. 거꾸로 차수가 $r$인 모닉 $u_0 \in k[Y]$와, $m \ge 1$마다 $0$이거나 차수가 $r$보다 작은 $u_m \in k[Y]$가 정해져 있으면, 모든 $m$에서 $u^{[m]} = u_m$인 $u \in R[Y]$가 하나 있고 $u$는 차수가 $r$인 모닉이다.

**보조 사실.** $r = \deg g_0$, $s = \deg h_0$이라 하자. $e \in k[Y]$가 $0$이거나 $\deg e < r + s$이면
$$
g_0b + h_0a = e
$$
이고, $a$가 $0$이거나 $\deg a < r$이며 $b$가 $0$이거나 $\deg b < s$인 $a, b \in k[Y]$가 정확히 한 쌍 있다.

(있다) [[coprime-polynomials-and-bezout|다항식의 서로소와 베주 항등식]]의 (1)에 의해 $ug_0 + vh_0 = 1$인 $u, v \in k[Y]$가 있다. $ve = g_0q + a$이고 $a = 0$이거나 $\deg a < r$이 되게 나눈다([[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (1)). $b = ue + h_0q$라 하면
$$
\begin{aligned}
g_0b + h_0a &= g_0ue + h_0(g_0q + a) \\
&= (ug_0 + vh_0)e = e
\end{aligned}
$$
이다. $g_0b = e - h_0a$는 $0$이거나 차수가 $r + s$보다 작다. $g_0$이 모닉이므로 $b \ne 0$이면 $\deg(g_0b) = r + \deg b$이고([[degree-of-a-polynomial|다항식의 차수]]의 (5)), 따라서 $\deg b < s$이다.

(하나뿐이다) 두 쌍의 차를 $a'$, $b'$이라 하면 $g_0b' = -h_0a'$이므로 $g_0 \mid h_0a'$이다. 서로소에 관한 항목의 (4)의 (i)에 의해 $g_0 \mid a'$이다. $a' \ne 0$이면 $\deg a' \ge r$이 되어 $\deg a' < r$에 어긋난다. 따라서 $a' = 0$이고 $g_0b' = 0$이다. $k[Y]$는 [[integral-domain|정역]]이므로 $b' = 0$이다.

**(1)** $g$, $h$가 조건을 만족하는 모닉이면 $\deg g = \deg \bar g = r$, $\deg h = s$이다. $f$는 차수가 $r + s$인 모닉이므로 $m \ge 1$에서 $f^{[m]}$은 $0$이거나 차수가 $r + s$보다 작다. $g_m = g^{[m]}$, $h_m = h^{[m]}$으로 쓰면, $\bar g = g_0$, $\bar h = h_0$, $f = gh$인 것은 정확히 모든 $m \ge 1$에서
$$
\begin{aligned}
&g_0h_m + h_0g_m = e_m, \\
&e_m = f^{[m]} - \sum_{j=1}^{m-1} g_jh_{m-j}
\end{aligned}
$$
일 때이다. $m = 0$의 식 $\bar f = g_0h_0$은 가정이다.

$e_m$은 $1 \le j \le m - 1$인 $g_j$, $h_j$로 정해지고, 이들이 $0$이거나 차수가 각각 $r$, $s$보다 작으면 $e_m$은 $0$이거나 차수가 $r + s$보다 작다. 그러면 보조 사실에 의해 위 식을 만족하고 차수의 조건을 지키는 $(g_m, h_m)$이 정확히 하나 있다. 따라서 $M$에 대한 [[mathematical-induction|귀납법]]으로, $1 \le m \le M$에서 위의 식과 차수의 조건을 만족하는 $(g_1, h_1), \dots, (g_M, h_M)$이 정확히 하나 있다. 유일하므로 $M$을 늘려도 앞의 항은 바뀌지 않고, 모든 $m \ge 1$에서 $(g_m, h_m)$이 정해진다. 앞에서 본 것처럼 이것은 모닉 다항식 $g$, $h$를 하나씩 정하고, 이 쌍이 조건을 만족하는 하나뿐인 쌍이다.

**(2)** $\bar f$와 $Y - c$가 모닉이므로 $h_0$도 모닉이다. $h_0(c) \ne 0$이므로 서로소에 관한 항목의 (2)의 (iv)에 의해 $Y - c$와 $h_0$은 서로소이다. (1)에 의해 $f = gh$, $\bar g = Y - c$, $\bar h = h_0$인 모닉 $g, h$가 있다. $\deg g = 1$이므로 $g = Y - z$이고 $z$의 상수항은 $c$이다. $f(z) = g(z)h(z) = 0$이다. $z' \in R$도 상수항이 $c$인 $f$의 근이라 하자. $h(z')$의 상수항은 $\bar h(c) = h_0(c) \ne 0$이므로(대입 준동형의 (5)) $h(z') \ne 0$이다. $(z' - z)h(z') = 0$이고 $R$은 정역이므로 $z' = z$이다. $R$이 정역인 것은 $0$이 아닌 두 급수의 곱에서 가장 낮은 차수의 두 계수의 곱이 $0$이 아닌 계수로 남기 때문이다.
:::

## 예시와 반례

:::example[두 단순근이 있는 이차식]
$k = \mathbb{Q}$, $f = Y^2 - (3 + X)Y + 2$라 합시다. $\bar f = (Y - 1)(Y - 2)$이고 두 인수는 서로소입니다. $g = Y - 1 - aX - \cdots$, $h = Y - 2 - bX - \cdots$로 두고 $X$의 자리를 비교하면 $a + b = 1$, $2a + b = 0$입니다. 따라서 $a = -1$, $b = 2$이고, 두 근은 $1 - X + \cdots$과 $2 + 2X + \cdots$입니다. $X^2$의 자리도 같은 두 식의 왼쪽을 갖는 연립방정식으로 정해집니다.
:::

:::example[단순근과 중근이 섞인 경우]
$\bar f = Y^2(Y - 1)$이면 $g_0 = Y^2$, $h_0 = Y - 1$로 (1)을 쓸 수 있습니다. $f = Y^3 - Y^2 + X$이면 $f = gh$이고 $g$는 $\bar g = Y^2$인 이차식, $h = Y - z$이며 $z$는 상수항이 $1$인 근입니다. $g$를 더 나누는 일에는 이 정리를 쓸 수 없습니다. $Y^2$은 서로소인 두 일차식의 곱이 아닙니다.
:::

:::counterexample[첫 장이 완전제곱인 다항식]
$k$가 체이고 $f = Y^2 - X$이면 $\bar f = Y \cdot Y$이지만 $f$는 $R[Y]$에서 두 모닉 일차식의 곱이 아닙니다. 그런 분해가 있으면 $z^2 = X$인 $z \in R$이 있습니다. $z$의 상수항의 제곱이 $0$이므로 상수항이 $0$이고, 그러면 $z^2$의 $1$차 계수는 $0$이 되어 $X$와 다릅니다. $Y$와 $Y$는 서로소가 아닙니다.
:::

:::counterexample[서로소가 아닌데 분해가 여럿인 경우]
$f = Y^2 - X^2$에서 $\bar f = Y \cdot Y$입니다. $g = Y - X$, $h = Y + X$와 $g = Y + X$, $h = Y - X$가 모두 $\bar g = \bar h = Y$를 만족합니다. $k$에서 $1 \ne -1$이면 두 쌍은 다릅니다. 서로소라는 가정이 없으면 유일성도 보장되지 않습니다.
:::

## 확인 질문

:::check[g₀ = 1 이면 정리는 무엇을 말할까요?]
$h_0 = \bar f$이고 $1$과 $\bar f$는 서로소입니다. $g$는 차수가 $0$인 모닉이므로 $g = 1$이고 $h = f$입니다. 아무것도 새로 나누지 않는 분해이고, 유일하다는 말도 맞습니다.
:::

:::check[첫 장을 상수항이 아니라 X 에 1 을 넣은 값으로 바꾸어도 될까요?]
안 됩니다. 형식적 멱급수에는 $X = 1$을 넣을 수 없습니다. 상수항을 취하는 것은 유한한 계산만으로 정해지고 합과 곱을 보존하므로 쓸 수 있습니다.
:::
