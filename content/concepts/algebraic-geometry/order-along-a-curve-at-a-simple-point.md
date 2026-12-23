---
title: 단순점에서 곡선을 따라 잰 차수
title_en: Order Along a Curve at a Simple Point
aliases: [단순점에서의 교점의 중복도, 곡선을 따라 사라지는 차수, 단순점에서의 매개변수, order of vanishing along a curve, intersection multiplicity at a simple point, local parameter at a simple point]
kind: theorem
field: algebraic-geometry
msc: ["14H50", "14H20"]
level: undergrad
summary: 곡선 F의 단순점 P에서는 F로 나눈 잘라 낸 환의 원소가 한 식 q의 거듭제곱 하나로 정해진다. 그래서 F와 H의 교점의 중복도는 H가 F를 따라 P에서 몇 차로 0이 되는지를 재는 수이고, 이 수로 H가 P에서 F와 G의 결합인지를 판정할 수 있다.
requires: [field, truncated-polynomials-at-points, intersection-multiplicity, total-degree-and-homogeneous-polynomials, local-membership-at-a-point, multiplicity-of-a-point-on-a-curve, basis-extension-over-a-field, plane-algebraic-curve, properties-of-intersection-multiplicity, linear-maps-over-a-field, rank-nullity-over-a-field]
proof: full
sources:
  - ref: hilmar-smyth-euclid-meets-bezout
    loc: "5절 Appendix: Intersection multiplicity of algebraic curves, p.12–13, Lemma 3 (c)의 증명"
    checked: original
    note: "출처는 한 점에서 분수의 환을 A 로 나누는 셈을 (c)의 증명에서 쓴다. 이 항목은 A 의 자리에 있는 F 가 그 점에서 단순점일 때 이런 몫의 원소가 q 의 거듭제곱으로 정리된다는 것을 증명한다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "4절 Hilbert polynomial. Statement of Bezout's Theorem on intersections of plane curves, p.17, 직선 x₂ = 0 과 곡선 x₀x₂ − x₁² = 0 의 예"
    checked: original
    note: "출처는 먼저 직선의 식으로 나누어 한 변수의 유리식의 환을 얻고 거기서 y₁² 으로 다시 나누어 차원 2 를 얻는다. 직선 대신 단순점을 갖는 곡선으로 먼저 나누는 것이 이 항목이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]라 하자. $A = k[X, Y]$, $S = k[X, Y, Z]$, $\mathfrak{m}^N$은 [[truncated-polynomials-at-points|여러 점에서 잘라 낸 다항식을 한꺼번에 맞추기]]의 것이고, $\mathsf{h}_N$, $M$으로 본 식, "정해진다"와 $\mathsf{i}_P(F, G)$는 [[intersection-multiplicity|교점의 중복도]]의 것이다. $S_d$는 $d$차 [[total-degree-and-homogeneous-polynomials|동차다항식]] 전체에 영다항식을 넣은 집합이고, "점 $P$에서 $F$와 $G$의 결합"은 [[local-membership-at-a-point|한 점에서 두 다항식의 결합이 될 조건]]의 것이다.

$P$가 곡선 $F$의 [[multiplicity-of-a-point-on-a-curve|단순점]]이고 $M \in GL_3(k)$이며 $M[0 : 0 : 1] = P$라 하자. $M$으로 본 $P$에서의 $F$의 식을 $f$라 하고, $H \in S_d$에 대하여 $h = (H \circ M)(X, Y, 1)$로 쓴다. $f$의 $1$차 부분을 $f_1$이라 하면 $f_1 \ne 0$이다. $q = \alpha X + \beta Y$($\alpha, \beta \in k$)가 $f_1$의 상수배가 아니라고 하자. 곧 $0$도 아니다. 예컨대 $P$에서 $F$의 접선이 직선 $y = 0$을 $M$으로 옮긴 것이면 $q = X$로 둘 수 있다.

1. (곡선으로 나눈 잘라 낸 환) $N \ge 0$이 정수라 하자.
   - (i) $\mathsf{h}_N(fA) = N$이고, $1, q, \dots, q^{N-1}$의 잉여류는 $A/(fA + \mathfrak{m}^N)$의 기저이다.
   - (ii) $0 \le j \le N$이면 $fA + \mathfrak{m}^j = fA + q^jA + \mathfrak{m}^N$이다.
   - (iii) $0 \le j < N$이고 $a \in fA + \mathfrak{m}^j$, $a \notin fA + \mathfrak{m}^{j+1}$이면, $v(0, 0) \ne 0$이고 $a - q^jv \in fA + \mathfrak{m}^N$인 $v \in A$가 있다.
2. (곡선을 따라 잰 차수) $H \in S$가 $0$이 아닌 동차다항식이고 $j \ge 0$이 정수라 하자. $\mathsf{i}_P(F, H)$가 정해지고 $j$와 같은 것은 정확히 $h \in fA + \mathfrak{m}^j$이고 $h \notin fA + \mathfrak{m}^{j+1}$일 때이다.
3. (정해지지 않을 때) $F$의 기약인수 가운데 $P$를 지나는 것은 상수배를 빼고 하나뿐이다. 이것을 $F_1$이라 하면 $P$는 $F_1$의 단순점이다. $H \in S$가 $0$이 아닌 동차다항식일 때 다음이 성립한다.
   - (i) $\mathsf{i}_P(F, H)$가 정해지지 않는 것은 정확히 $F_1 \mid H$일 때이고, 정확히 모든 $N \ge 0$에서 $h \in fA + \mathfrak{m}^N$일 때이다.
   - (ii) $F_1 \nmid H$이면 $\mathsf{i}_P(F, H) = \mathsf{i}_P(F_1, H)$이다.
4. (몇 이상일 조건) $d \ge 0$, $j \ge 0$이 정수이고 $H \in S_d$라 하자. $h \in fA + \mathfrak{m}^j$인 것은 정확히 $F_1 \mid H$이거나 $\mathsf{i}_P(F, H) \ge j$일 때이다. 이런 $H \in S_d$ 전체의 집합은 $S_d$의 부분공간이고, 그 차원은 $\dim_k S_d - j$ 이상이며, $d \ge j - 1$이면 $\dim_k S_d - j$이다.
5. (합) $H, H' \in S_d$이고 $H$, $H'$, $H + H'$이 모두 $F_1$로 나누어떨어지지 않는다고 하자. $\mathsf{i}_P(F, H + H')$은 $\mathsf{i}_P(F, H)$와 $\mathsf{i}_P(F, H')$ 가운데 크지 않은 쪽 이상이다. 두 수가 서로 다르면 작은 쪽과 같다.
6. (결합의 판정) $G \in S$가 $0$이 아닌 동차다항식이고 $\mathsf{i}_P(F, G)$가 정해진다고 하고 $e = \mathsf{i}_P(F, G)$라 하자. $N \ge e$이고 $g$가 $M$으로 본 $P$에서의 $G$의 식이면 $fA + gA + \mathfrak{m}^N = fA + \mathfrak{m}^e$이다. $H \in S_d$에 대하여 다음 세 조건은 서로 동치이다.
   - (가) $H$는 점 $P$에서 $F$와 $G$의 결합이다.
   - (나) $h \in fA + \mathfrak{m}^e$이다.
   - (다) $F_1 \mid H$이거나 $\mathsf{i}_P(F, H) \ge \mathsf{i}_P(F, G)$이다.
:::

:::english
Let $k$ be a field. The rings $A = k[X, Y]$ and $S = k[X, Y, Z]$ and $\mathfrak{m}^N$ are those of the entry on prescribing truncated polynomials at several points; $\mathsf{h}_N$, the equations seen through $M$, the phrase "is defined" and $\mathsf{i}_P(F, G)$ are those of the entry on intersection multiplicity. $S_d$ is the set of all homogeneous polynomials of degree $d$ together with the zero polynomial, and "a combination of $F$ and $G$ at the point $P$" is that of the entry on local membership at a point.

Let $P$ be a simple point of the curve $F$, and let $M \in GL_3(k)$ with $M[0 : 0 : 1] = P$. Let $f$ be the equation of $F$ at $P$ seen through $M$, and for $H \in S_d$ write $h = (H \circ M)(X, Y, 1)$. If $f_1$ is the part of $f$ of degree $1$, then $f_1 \ne 0$. Let $q = \alpha X + \beta Y$ ($\alpha, \beta \in k$) not be a constant multiple of $f_1$. In particular it is not $0$. For example, if the tangent line of $F$ at $P$ is the image of the line $y = 0$ under $M$, then we may take $q = X$.

1. (The truncated ring modulo the curve) Let $N \ge 0$ be an integer.
   - (i) $\mathsf{h}_N(fA) = N$, and the residue classes of $1, q, \dots, q^{N-1}$ form a basis of $A/(fA + \mathfrak{m}^N)$.
   - (ii) If $0 \le j \le N$, then $fA + \mathfrak{m}^j = fA + q^jA + \mathfrak{m}^N$.
   - (iii) If $0 \le j < N$ and $a \in fA + \mathfrak{m}^j$, $a \notin fA + \mathfrak{m}^{j+1}$, then there is $v \in A$ with $v(0, 0) \ne 0$ and $a - q^jv \in fA + \mathfrak{m}^N$.
2. (Order along the curve) Let $H \in S$ be a nonzero homogeneous polynomial and $j \ge 0$ an integer. Then $\mathsf{i}_P(F, H)$ is defined and equals $j$ exactly when $h \in fA + \mathfrak{m}^j$ and $h \notin fA + \mathfrak{m}^{j+1}$.
3. (When it is not defined) Among the irreducible factors of $F$, only one passes through $P$, up to constant multiples. If it is denoted by $F_1$, then $P$ is a simple point of $F_1$. For a nonzero homogeneous polynomial $H \in S$ the following hold.
   - (i) $\mathsf{i}_P(F, H)$ is not defined exactly when $F_1 \mid H$, and exactly when $h \in fA + \mathfrak{m}^N$ for all $N \ge 0$.
   - (ii) If $F_1 \nmid H$, then $\mathsf{i}_P(F, H) = \mathsf{i}_P(F_1, H)$.
4. (Condition for being at least a given number) Let $d \ge 0$ and $j \ge 0$ be integers and $H \in S_d$. Then $h \in fA + \mathfrak{m}^j$ exactly when $F_1 \mid H$ or $\mathsf{i}_P(F, H) \ge j$. The set of all such $H \in S_d$ is a subspace of $S_d$, its dimension is at least $\dim_k S_d - j$, and it is $\dim_k S_d - j$ if $d \ge j - 1$.
5. (Sums) Let $H, H' \in S_d$ and suppose that none of $H$, $H'$, $H + H'$ is divisible by $F_1$. Then $\mathsf{i}_P(F, H + H')$ is at least the smaller of $\mathsf{i}_P(F, H)$ and $\mathsf{i}_P(F, H')$. If the two numbers are different, it equals the smaller one.
6. (Criterion for combinations) Let $G \in S$ be a nonzero homogeneous polynomial such that $\mathsf{i}_P(F, G)$ is defined, and put $e = \mathsf{i}_P(F, G)$. If $N \ge e$ and $g$ is the equation of $G$ at $P$ seen through $M$, then $fA + gA + \mathfrak{m}^N = fA + \mathfrak{m}^e$. For $H \in S_d$ the following three conditions are equivalent.
   - (a) $H$ is a combination of $F$ and $G$ at the point $P$.
   - (b) $h \in fA + \mathfrak{m}^e$.
   - (c) $F_1 \mid H$ or $\mathsf{i}_P(F, H) \ge \mathsf{i}_P(F, G)$.
:::

## 직관

단순점 가까이에서 곡선은 접선과 닮은 길 하나입니다. 길 위의 자리는 수 하나로 나타낼 수 있고, 접선을 가로지르는 방향의 일차식 $q$가 그 수의 구실을 합니다. 접선이 $y = 0$이면 $x$좌표를 쓰면 됩니다. 곡선 위에서 보면 $y$는 $x^2$ 이상의 항으로 바뀌므로 어떤 다항식 $h$도 $x$만의 식처럼 보이고, 그 식이 $x^j$부터 시작하면 $h$는 곡선을 따라 $P$에서 $j$차로 $0$이 된다고 할 수 있습니다. (2)는 이 $j$가 교점의 중복도라는 것입니다.

이렇게 수 하나로 정리되는 것이 단순점의 좋은 점입니다. 특이점에서는 $h$가 $\mathfrak{m}^j$에 들어 있는지만으로는 $F$와 $G$의 결합인지 알 수 없습니다. 단순점에서는 $F$를 따라 $H$가 $G$만큼 깊이 $0$이 되기만 하면 $H$는 $F$와 $G$의 결합입니다. (6)이 이것이고, $x$만의 식에서 $x^j$의 배수라는 조건이 $j$ 하나로 정해지는 것과 같은 이치입니다.

$F_1 \mid H$라는 경우를 늘 따로 적은 까닭은, 이때 $H$를 $F_1$로 나눈 나머지가 $0$이어서, 곡선을 따라 몇 차까지 보아도 $H$가 $0$이고 차수를 말할 수 없기 때문입니다.

## 증명

:::idea
$X$와 $Y$는 $q$와 $f_1$의 일차결합이고 $f_1$은 $f$와 $\mathfrak{m}^2$의 원소의 차이므로, $f$로 나누면 $\mathfrak{m} = qA + \mathfrak{m}^2$이다. 이것을 거듭 쓰면 $\mathfrak{m}^j$이 $q^j$ 하나로 생성된다. 차원이 $N$ 이상이라는 것은 교점의 중복도의 어림에서 나오므로 $1, q, \dots, q^{N-1}$이 기저이다. $h = q^j \cdot (\text{가역원})$이면 $h$로 더 나눈 몫의 차원은 $j$이다.
:::

:::hint
$\mathfrak{m}$의 원소 $j$개의 곱에서 각 인수를 $q$의 배수, $f$의 배수, $\mathfrak{m}^2$의 원소의 합으로 바꾸어 펼치면 어떤 항이 남습니까?
:::

:::hint
$h = q^jc$에서 $c(0, 0) = 0$이면 $h$는 $\mathfrak{m}$의 몇 제곱에 들어갑니까?
:::

:::proof
"중복도"는 [[intersection-multiplicity|교점의 중복도]]를 가리킨다. $f$의 상수항은 $0$이고 $\mathsf{m}_P(F) = 1$이므로 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도]]의 정의에 의해 $f_1 \ne 0$이다. $P$에서 $F$의 접선이 $y = 0$을 $M$으로 옮긴 것이면 그 항목의 (5)의 (i)에 의해 $Y \mid f_1$이므로 $f_1$은 $Y$의 상수배이고 $q = X$로 둘 수 있다.

**(1)** $q$와 $f_1$은 두 $1$차 동차다항식의 공간에서 서로 상수배가 아니고 $0$이 아니므로 일차독립이고, 이 공간은 $X$, $Y$를 기저로 하는 $2$차원 공간이므로 $q$와 $f_1$은 그 기저이다([[basis-extension-over-a-field|기저로 늘리기]]의 (3)). 따라서 $X$와 $Y$는 $q$와 $f_1$의 일차결합이다. $f - f_1 \in \mathfrak{m}^2$이고 $\mathfrak{m} = XA + YA$이므로
$$
\mathfrak{m} \subseteq qA + fA + \mathfrak{m}^2
$$
이다. 이제 다음을 귀납으로 보인다.

(ㄱ) 모든 $j \ge 0$에서 $\mathfrak{m}^j \subseteq q^jA + fA + \mathfrak{m}^{j+1}$이다.

 $j = 0$이면 $q^0A = A$이다. $j$에서 성립하면 $\mathfrak{m}^{j+1} = \mathfrak{m}\,\mathfrak{m}^j$의 원소는 $ab$($a \in \mathfrak{m}$, $b \in \mathfrak{m}^j$)의 합이고, $b = q^jb' + fb'' + c$($c \in \mathfrak{m}^{j+1}$), $a = qa' + fa'' + c'$($c' \in \mathfrak{m}^2$)로 쓰면
$$
\begin{aligned}
ab &= q^jab' + fab'' + ac, \\
q^jab' &= q^{j+1}a'b' + fq^ja''b' \\
&\quad + q^jc'b'
\end{aligned}
$$
이다. $ac \in \mathfrak{m}^{j+2}$이고 $q^jc' \in \mathfrak{m}^{j+2}$이므로 $ab \in q^{j+1}A + fA + \mathfrak{m}^{j+2}$이다.

(ii) $q^j \in \mathfrak{m}^j$이고 $\mathfrak{m}^N \subseteq \mathfrak{m}^j$이므로 오른쪽은 왼쪽에 포함된다. 거꾸로 $\mathfrak{m}^j \subseteq fA + q^jA + \mathfrak{m}^L$임을 $L$이 $j$부터 $N$까지일 때 귀납으로 보인다. $L = j$이면 오른쪽이 $\mathfrak{m}^j$을 포함하고, $L$에서 성립하면 (ㄱ)에 의해 $\mathfrak{m}^L \subseteq q^LA + fA + \mathfrak{m}^{L+1}$이고 $q^L \in q^jA$이므로 $L + 1$에서도 성립한다.

(i) $N = 0$이면 몫은 $\{0\}$이고 열은 빈 열이다. $N \ge 1$이라 하자. $0 \le j < N$이면 (ii)에 의해 $\mathfrak{m}^j \subseteq fA + q^jA + \mathfrak{m}^N$이다. $b \in A$를 $b = b(0, 0) + b'$($b' \in \mathfrak{m}$)로 쓰면 $q^jb \in kq^j + \mathfrak{m}^{j+1}$이므로, $\mathfrak{m}^j$의 원소는 $kq^j$의 원소와 $fA + \mathfrak{m}^{j+1}$의 원소의 합이다. $j = 0, 1, \dots, N - 1$에서 차례로 쓰면 $A = \mathfrak{m}^0$의 원소는 $1, q, \dots, q^{N-1}$의 일차결합과 $fA + \mathfrak{m}^N$의 원소의 합이다. 따라서 이 $N$개의 잉여류가 몫을 생성하고 $\mathsf{h}_N(fA) \le N$이다. $f \in \mathfrak{m}$이므로 중복도의 (1)의 (ii)에 의해 $\mathsf{h}_N(fA) \ge N$이다. 그러므로 $\mathsf{h}_N(fA) = N$이고, 기저로 늘리기의 (3)에 의해 이 열은 기저이다.

(iii) (ii)에 의해 $a - q^jv \in fA + \mathfrak{m}^N$인 $v \in A$가 있다. $v(0, 0) = 0$이면 $q^jv \in \mathfrak{m}^{j+1}$이고 $N \ge j + 1$이므로 $a \in fA + \mathfrak{m}^{j+1}$이 되어 가정과 어긋난다.

**(2)** 먼저 다음을 보인다.

(ㄴ) $h \in fA + \mathfrak{m}^j$이고 $h \notin fA + \mathfrak{m}^{j+1}$이면, 모든 $N \ge j$에서 $fA + hA + \mathfrak{m}^N = fA + \mathfrak{m}^j$이고 $\mathsf{h}_N(fA + hA) = j$이다.

$N = j$이면 $h \in fA + \mathfrak{m}^j$이므로 첫 등식이 성립한다. $N > j$이면 (1)의 (iii)의 $v$에 대하여 $h - q^jv \in fA + \mathfrak{m}^N$이므로 $fA + hA + \mathfrak{m}^N = fA + q^jvA + \mathfrak{m}^N$이다. 중복도의 (1)의 (iii)에 의해 $q^j$이 이 아이디얼에 속하므로 이것은 $fA + q^jA + \mathfrak{m}^N$이고, (1)의 (ii)에 의해 $fA + \mathfrak{m}^j$이다. 차원은 (1)의 (i)에 의해 $\mathsf{h}_j(fA) = j$이다.

(ㄴ)의 가정이 성립하면 $\mathsf{h}_N(I_M(F, H))$가 $j$ 이하이므로 중복도의 (2)에 의해 $\mathsf{i}_P(F, H)$가 정해지고, 그 값은 $\mathsf{h}_j(I_M(F, H)) = \mathsf{h}_{j+1}(I_M(F, H)) = j$이다. 거꾸로 $\mathsf{i}_P(F, H)$가 정해진다고 하자. 모든 $N$에서 $h \in fA + \mathfrak{m}^N$이면 $\mathsf{h}_N(fA + hA) = \mathsf{h}_N(fA) = N$이어서 중복도의 (2)의 (ii)와 어긋난다. 그러므로 $h \notin fA + \mathfrak{m}^N$인 $N$이 있다. 가장 작은 그런 $N$은 $\mathfrak{m}^0 = A$이므로 $1$ 이상이고, 이것을 $j' + 1$로 쓰면 $h \in fA + \mathfrak{m}^{j'}$이다. 앞에서 보인 것에 의해 $\mathsf{i}_P(F, H) = j'$이다. $\mathsf{i}_P(F, H) = j$이면 $j = j'$이다.

**(3)** $F$를 기약원의 곱으로 쓰면 점에서 곡선의 중복도의 (2)의 (ii)에 의해 $\mathsf{m}_P(F) = 1$은 인수들의 $P$에서의 중복도의 합이다. 따라서 중복도가 $1$인 인수가 정확히 하나이고 나머지는 $0$이다. 그 항목의 (2)의 (i)에 의해 $P$를 지나는 인수는 하나이고, $P$는 그 단순점이다. $F$의 기약인수는 모두 이 인수들의 상수배이다([[plane-algebraic-curve|사영평면의 대수곡선]]의 (3)의 (ii)).

(i) $F_1 \mid H$이면 공통인수 $F_1$이 $P$를 지나므로 정해지지 않는다. 거꾸로 공통인수 $D$가 $P$를 지나면 $P$를 지나는 $D$의 기약인수는 $F$의 기약인수이므로 $F_1$의 상수배이고, $F_1 \mid H$이다. 둘째 조건은, (2)의 증명에서 본 대로 정해지면 $h \notin fA + \mathfrak{m}^N$인 $N$이 있고, 그런 $N$이 있으면 (ㄴ)의 가정을 만족하는 $j$가 있어 정해진다는 것에서 나온다. (ii) $F = F_1U$이고 $U(P) \ne 0$이므로 [[properties-of-intersection-multiplicity|교점의 중복도의 성질]]의 (5)이다.

**(4)** $H = 0$이면 $h = 0$이고 $F_1 \mid H$이므로 두 조건이 모두 성립한다. $H \ne 0$이라 하자. $F_1 \mid H$이면 (3)의 (i)이다. $F_1 \nmid H$이면 $\mathsf{i}_P(F, H) = j'$이 정해지고 (2)에 의해 $h \in fA + \mathfrak{m}^{j'}$, $h \notin fA + \mathfrak{m}^{j'+1}$이다. $\mathfrak{m}^N$은 $N$이 커질수록 작아지므로 $h \in fA + \mathfrak{m}^j$인 것은 정확히 $j \le j'$일 때이다.

$H$를 $h + fA + \mathfrak{m}^j$으로 보내는 함수 $S_d \to A/(fA + \mathfrak{m}^j)$는 [[linear-maps-over-a-field|선형사상]]이고 그 핵이 문제의 집합이다. 공역은 (1)의 (i)에 의해 $j$차원이므로 [[rank-nullity-over-a-field|차원 정리]]의 (2)의 (i)에 의해 핵의 차원은 $\dim_k S_d - j$ 이상이다. $d \ge j - 1$이면 여러 점에서 잘라 낸 다항식을 한꺼번에 맞추기의 (3)의 (v)에 의해 이 사상은 전사이므로 등호가 성립한다.

**(5)** $H$, $H'$, $H + H'$의 값을 차례로 $j$, $j'$, $j''$이라 하고 $j \le j'$이라 하자. (3)의 (i)에 의해 셋이 모두 정해진다. $h, h' \in fA + \mathfrak{m}^j$이므로 $h + h'$도 그러하고 (4)에 의해 $j'' \ge j$이다. $j < j'$이면 $h' \in fA + \mathfrak{m}^{j+1}$이고 $h \notin fA + \mathfrak{m}^{j+1}$이므로 $h + h' \notin fA + \mathfrak{m}^{j+1}$이고 $j'' = j$이다.

**(6)** (2)에 의해 $g \in fA + \mathfrak{m}^e$, $g \notin fA + \mathfrak{m}^{e+1}$이므로 첫 문장은 (ㄴ)이다. 한 점에서 두 다항식의 결합이 될 조건의 (3)에 의해 (가)는 $h \in fA + gA + \mathfrak{m}^e$과 동치이고, 이것은 첫 문장에 의해 (나)이다. (나)와 (다)는 (4)에 의해 동치이다.
:::

## 예시와 반례

:::example[포물선을 따라 잰 차수]
$F = YZ - X^2$이고 $P = [0 : 0 : 1]$이면 $f = Y - X^2$이고 접선은 $y = 0$이므로 $q = X$입니다. $f$로 나누면 $Y$는 $X^2$으로 바뀝니다. $H = Y^2 - X^2$에서는 $h = Y^2 - X^2$이 $X^4 - X^2 = X^2(X^2 - 1)$로 바뀌어 $\mathsf{i}_P(F, H) = 2$입니다. $H = Y^2$이면 $X^4$이므로 $4$이고, $H = XY$이면 $X^3$이므로 $3$입니다.
:::

:::example[변곡점에서의 접선]
$F = YZ^2 - X^3$이고 $P = [0 : 0 : 1]$이면 $f = Y - X^3$이고 $q = X$입니다. 접선 $H = Y$에서 $h$는 $X^3$으로 바뀌므로 $\mathsf{i}_P(F, Y) = 3$입니다. (4)에 의해 $\mathsf{i}_P(F, H) \ge 3$인 $H \in S_2$와 $F_1 = F$로 나누어떨어지는 $H \in S_2$를 모은 부분공간의 차원은 $6 - 3 = 3$입니다. $S_2$에서 $F$로 나누어떨어지는 것은 $0$뿐입니다. $h = c_1 + c_2X + c_3Y + c_4X^2 + c_5XY + c_6Y^2$의 $1$, $X$, $X^2$의 계수가 $0$이어야 하므로 이 부분공간의 기저는 $YZ$, $XY$, $Y^2$입니다.
:::

:::counterexample[특이점에서의 (나)와 (가)]
$F = Y^2Z - X^3$, $G = XZ$이고 $P = [0 : 0 : 1]$이면 $P$는 $F$의 특이점입니다. $fA + gA = Y^2A + XA$이므로 $\mathsf{i}_P(F, G) = 2$이고, $H = Y$에서 $h = Y$는 $\mathsf{i}_P(F, Y) = 3 \ge 2$를 만족하지만 $Y \notin Y^2A + XA + \mathfrak{m}^2$입니다. 그래서 $H$는 $P$에서 $F$와 $G$의 결합이 아닙니다. (6)에서 $P$가 단순점이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$q$를 다른 것으로 바꾸면 (2)의 $j$가 달라집니까?]
달라지지 않습니다. (2)의 조건 $h \in fA + \mathfrak{m}^j$에는 $q$가 나오지 않습니다. $q$는 몫의 기저를 쓰기 위한 것이고, (1)의 (ii)에 의해 어느 $q$를 써도 $fA + \mathfrak{m}^j$은 같은 아이디얼입니다.
:::

:::check[$F$가 직선의 식이면 (2)는 무엇을 말합니까?]
직선의 점은 모두 단순점입니다. $f$가 $Y$의 상수배가 되게 $M$을 잡으면 $q = X$이고, $h$를 $YA$로 나눈 것은 $h(X, 0)$입니다. $h(X, 0)$이 $X^j$으로 나누어떨어지고 $X^{j+1}$로는 나누어떨어지지 않는 $j$가 교점의 중복도이므로, [[properties-of-intersection-multiplicity|교점의 중복도의 성질]]의 (6)의 (i)과 같은 말입니다.
:::
