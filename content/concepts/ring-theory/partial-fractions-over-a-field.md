---
title: 체 위의 부분분수 분해
title_en: Partial Fractions over a Field
aliases: [부분분수, 부분분수 분해, 유리함수의 분모, partial fractions, partial fraction decomposition]
kind: theorem
field: ring-theory
msc: ["12E05"]
level: undergrad
summary: 아무 체 위의 유리함수는 다항식 하나와, 분모가 기약 다항식의 거듭제곱이고 분자의 차수가 그 기약 다항식보다 작은 분수들의 합으로 정확히 한 가지로 쓰인다. 분모가 서로 다른 일차식의 곱이면 분자를 대입한 값으로 바로 구한다.
requires: [field, derivations-on-a-rational-function-field, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, substitution-in-several-variables, irreducible-polynomial, irreducible-polynomial-and-maximal-ideal, coprime-polynomials-and-bezout, squarefree-polynomial-test, division-algorithm-for-polynomials, formal-derivative, product-over-a-finite-set-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, finite-sums-in-a-ring]
proof: full
sources:
  - ref: chen-kauers-koutschan-creative-telescoping
    loc: "1.2절 Rational Integration: Ostrogradsky–Hermite reduction, pp. 9–10, 12"
    checked: original
    note: "출처는 표수가 0 인 체 위에서, 분모를 서로소인 다항식의 곱으로 쓴 것에 맞추어 분해가 있다는 것을 증명 없이 적는다. 이 항목은 체의 표수를 가정하지 않고, 분자를 기약 다항식의 거듭제곱마다 다시 나눈 꼴로 진술하며, 존재와 유일성을 증명한다. (3)의 계수의 식은 출처가 p. 12 에서 제곱 인수가 없는 분모의 근마다 적는 식과 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 표수와 p∤p' 의 가정이 빠졌던 직관을 고치고 유일성 증명의 끝 경우를 보충했다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$K$가 [[field|체]]이고 $K(t)$가 $K$ 위의 $t$의 [[derivations-on-a-rational-function-field|유리함수체]]라 하자. $K[t]$는 그 항목의 것이다.

**$K[t]$의 원소를 다항식으로 읽기.** $t$가 $K$ 위에서 대수적으로 독립이므로, $f \in K[X]$를 $f(t)$로 보내는 함수 $K[X] \to K[t]$는 환 동형사상이다. $a = f(t) \in K[t]$에 대하여 차수, 최고차계수, 모닉([[degree-of-a-polynomial|다항식의 차수]]), 기약([[irreducible-polynomial|기약 다항식]]), 나누어떨어짐([[polynomial-ring|다항식환]]), 서로소([[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]), 모닉 최대공약원 $\gcd$와 제곱 인수가 없다는 것([[squarefree-polynomial-test|제곱 인수가 없는 다항식의 판정]])은 $f$의 것을 뜻한다. $K$가 체 $E$의 부분체이고 $\alpha \in E$이면 $a(\alpha)$는 [[evaluation-homomorphism|대입한 값]] $f(\alpha)$이다. $K$의 원소는 상수 다항식에 해당한다. 그래서 $K[X]$에 대한 정리를 $K[t]$에 그대로 쓴다.

유한집합 위의 합과 곱은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]과 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이고, $\emptyset$ 위의 합은 $0$, 곱은 $1$이다. 다음이 성립한다.

1. (분모) $f \in K(t)$이면 $f = \dfrac{A}{B}$이고 $B$가 모닉이며 $A$와 $B$가 서로소인 $A, B \in K[t]$가 정확히 한 쌍 있다. $B$를 $f$의 **분모**(denominator), $A$를 **분자**라 한다. $f = 0$이면 $A = 0$, $B = 1$이다. $A_1, B_1 \in K[t]$, $B_1 \ne 0$이고 $f = \dfrac{A_1}{B_1}$이면 $B \mid B_1$이다.
2. (부분분수 분해) $S$가 $K[t]$의 모닉 기약인 원소의 유한집합이고, $p \in S$마다 자연수 $e_p$가 정해져 있으며 $B = \prod_{p \in S} p^{e_p}$라 하자. $A \in K[t]$이면
   $$
   \frac{A}{B} = P + \sum_{p \in S} \sum_{j=1}^{e_p} \frac{a_{p,j}}{p^j}
   $$
   이고, $P \in K[t]$이며, 모든 $a_{p,j} \in K[t]$가 $0$이거나 차수가 $\deg p$보다 작은 $P$와 $a_{p,j}$들이 정확히 하나 있다. 이것을 $\dfrac{A}{B}$의 **부분분수 분해**(partial fraction decomposition)라 한다.
   - (i) $P = 0$인 것은 정확히 $A = 0$이거나 $\deg A < \deg B$일 때이다.
   - (ii) $p \in S$이고 $p \nmid A$이면 $a_{p,e_p} \ne 0$이다.
3. (서로 다른 일차식의 곱) $m \ge 0$이고 $\alpha_1, \dots, \alpha_m$이 $K$의 서로 다른 원소이며 $g = (X - \alpha_1) \cdots (X - \alpha_m) \in K[X]$, $B = g(t)$라 하자. $g'$은 [[formal-derivative|형식적 도함수]]이다. $A \in K[t]$가 $0$이거나 차수가 $m$보다 작으면, 모든 $i$에서 $g'(\alpha_i) \ne 0$이고
   $$
   \frac{A}{B} = \sum_{i=1}^{m} \frac{A(\alpha_i)}{g'(\alpha_i)} \cdot \frac{1}{t - \alpha_i}
   $$
   이다.
:::

:::english
Let $K$ be a field and $K(t)$ a field of rational functions in $t$ over $K$, with $K[t]$ as in the item on derivations on a field of rational functions.

**Reading elements of $K[t]$ as polynomials.** Since $t$ is algebraically independent over $K$, the function $K[X] \to K[t]$ sending $f$ to $f(t)$ is a ring isomorphism. For $a = f(t) \in K[t]$, the degree, the leading coefficient, and the properties of being monic, irreducible, divisible, coprime and squarefree, as well as the monic greatest common divisor $\gcd$, are those of $f$. If $K$ is a subfield of a field $E$ and $\alpha \in E$, then $a(\alpha)$ is the value $f(\alpha)$. The elements of $K$ correspond to the constant polynomials. Thus theorems about $K[X]$ are applied to $K[t]$ as they stand.

Sums and products over finite sets have their usual meaning; over $\emptyset$ the sum is $0$ and the product is $1$. The following hold.

1. (Denominator) If $f \in K(t)$, there is exactly one pair $A, B \in K[t]$ such that $f = \dfrac{A}{B}$, $B$ is monic, and $A$ and $B$ are coprime. We call $B$ the **denominator** and $A$ the **numerator** of $f$. If $f = 0$, then $A = 0$ and $B = 1$. If $A_1, B_1 \in K[t]$, $B_1 \ne 0$ and $f = \dfrac{A_1}{B_1}$, then $B \mid B_1$.
2. (Partial fractions) Let $S$ be a finite set of monic irreducible elements of $K[t]$, let a natural number $e_p$ be given for each $p \in S$, and let $B = \prod_{p \in S} p^{e_p}$. If $A \in K[t]$, there are exactly one $P \in K[t]$ and exactly one family of $a_{p,j} \in K[t]$, each of them $0$ or of degree less than $\deg p$, such that
   $$
   \frac{A}{B} = P + \sum_{p \in S} \sum_{j=1}^{e_p} \frac{a_{p,j}}{p^j}.
   $$
   This is the **partial fraction decomposition** of $\dfrac{A}{B}$.
   - (i) $P = 0$ exactly when $A = 0$ or $\deg A < \deg B$.
   - (ii) If $p \in S$ and $p \nmid A$, then $a_{p,e_p} \ne 0$.
3. (Products of distinct linear polynomials) Let $m \ge 0$, let $\alpha_1, \dots, \alpha_m$ be distinct elements of $K$, and let $g = (X - \alpha_1) \cdots (X - \alpha_m) \in K[X]$ and $B = g(t)$. Let $g'$ be the formal derivative. If $A \in K[t]$ is $0$ or has degree less than $m$, then $g'(\alpha_i) \ne 0$ for every $i$ and
   $$
   \frac{A}{B} = \sum_{i=1}^{m} \frac{A(\alpha_i)}{g'(\alpha_i)} \cdot \frac{1}{t - \alpha_i}.
   $$
:::

## 직관

분수 $\frac{5}{6}$는 $\frac{1}{2} + \frac{1}{3}$로 쪼개집니다. 분모 $6$이 서로소인 $2$와 $3$의 곱이기 때문입니다. 유리함수의 분모도 기약 다항식의 거듭제곱들의 곱이고, 거듭제곱마다 하나씩 분수를 떼어 낼 수 있습니다. 분모가 $p^e$인 분수는 분자를 $p$로 거듭 나누어 $\frac{a_1}{p} + \frac{a_2}{p^2} + \cdots$로 더 쪼갭니다. 십진법으로 수의 자릿수를 적는 것과 같은 일이고, 자릿수가 $10$보다 작듯이 $a_j$의 차수는 $p$의 차수보다 작습니다.

이렇게 쪼개면 적분할 것이 단순한 조각으로 나뉩니다. 조각마다 기약 다항식이 하나만 있고, 그 분자는 하나로 정해집니다. 하나로 정해진다는 것이 뒤에서 자주 쓰입니다. 두 식이 같은 유리함수이면 조각끼리 비교해도 된다는 뜻이기 때문입니다.

(3)의 식은 분모의 근 $\alpha_i$에서 값을 비교한 것입니다. 양변에 $t - \alpha_i$를 곱하고 $\alpha_i$를 대입하면 $i$번째 조각의 분자만 남습니다.

## 증명

:::idea
있다는 것은 두 단계이다. 서로소인 두 다항식의 베주 항등식으로 분모를 기약 다항식마다 떼고, 나눗셈 정리로 분자를 $p$의 거듭제곱마다 뗀다. 하나뿐이라는 것은 분모를 없앤 뒤 $p$로 나누어떨어지는지 보아 증명한다.
:::

:::hint
$up^e + vB_0 = 1$이면 $\frac{1}{p^eB_0}$을 두 분수의 합으로 쓸 수 있습니다.
:::

:::hint
유일성에서는 두 분해의 차가 $0$일 때를 봅니다. $a_{p,m} \ne 0$인 가장 큰 $m$을 잡고 $p^m$과 다른 분모들을 곱하면 $a_{p,m}$이 든 항만 $p$로 나누어떨어지지 않습니다.
:::

:::proof
$f$를 $f(t)$로 보내는 함수가 환 동형사상이라는 것은, 이 함수가 [[substitution-in-several-variables|대입 준동형]]이고 $K[t]$의 정의에 의해 전사이며 대수적 독립의 정의에 의해 단사이기 때문이다. $K(t)$의 원소는 $A_1B_1^{-1}$($A_1, B_1 \in K[t]$, $B_1 \ne 0$)의 꼴이다.

**1.** $f = \frac{A_1}{B_1}$이라 하고 $d = \gcd(A_1, B_1)$로 두자. 제곱 인수가 없는 다항식의 판정의 (1)의 (i)에 의해 $A_1 = dA_0$, $B_1 = dB_0$이고 $d = aA_1 + bB_1$인 $A_0, B_0, a, b \in K[t]$가 있다. $d \ne 0$으로 나누면 $1 = aA_0 + bB_0$이므로 $A_0$과 $B_0$은 서로소이다(서로소인 다항식과 베주 항등식의 (1)). $B_0 \ne 0$이므로 그 최고차계수 $c$로 나누어 $A = c^{-1}A_0$, $B = c^{-1}B_0$으로 두면 $B$는 모닉이고 $A$와 $B$는 서로소이며 $f = \frac{A}{B}$이다.

이런 $A$, $B$와 $f = \frac{A_2}{B_2}$인 $A_2, B_2 \in K[t]$, $B_2 \ne 0$에서 $AB_2 = A_2B$이므로 $B \mid AB_2$이고, 같은 항목의 (4)의 (i)에 의해 $B \mid B_2$이다. $B_2$도 모닉이고 $A_2$와 서로소이면 $B_2 \mid B$이기도 하다. $B_2 = Bh$, $B = B_2h_1$이면 $hh_1 = 1$이므로 $h$는 영이 아닌 상수이고(다항식의 차수의 (7)), 두 최고차계수가 $1$이므로 $h = 1$이다. 따라서 $B_2 = B$이고 $A_2 = A$이다. $f = 0$이면 $A = 0$, $B = 1$이 조건을 만족한다.

**2.** *있다.* 먼저 $p$가 모닉 기약이고 $e \ge 1$이며 $c \in K[t]$이면
$$
\frac{c}{p^e} = Q + \sum_{j=1}^{e} \frac{a_j}{p^j}
$$
이고 $Q \in K[t]$이며 모든 $a_j$가 $0$이거나 차수가 $\deg p$보다 작은 $Q$, $a_j$가 있음을 $e$에 대한 귀납법으로 보인다. [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]에 의해 $c = pq + r$이고 $r = 0$이거나 $\deg r < \deg p$이다. $a_e = r$로 두면 $\frac{c}{p^e} = \frac{q}{p^{e-1}} + \frac{a_e}{p^e}$이다. $e = 1$이면 $Q = q$이고, $e \ge 2$이면 $\frac{q}{p^{e-1}}$에 귀납 가정을 쓴다.

이제 $|S|$에 대한 귀납법을 쓴다. $S = \emptyset$이면 $B = 1$이고 $P = A$이다. $p \in S$이고 $B_0 = \prod_{q \in S - \{p\}} q^{e_q}$라 하자. $q \in S$, $q \ne p$이면 기약 다항식의 (3)의 (iv)에 의해 $p \nmid q$이므로 [[irreducible-polynomial-and-maximal-ideal|기약 다항식과 극대 아이디얼]]의 (6)과 베주 항등식의 (1)에 의해 $p$와 $q$는 서로소이다. 베주 항등식의 (3)을 거듭 쓰면 $p^{e_p}$와 $B_0$은 서로소이고, $up^{e_p} + vB_0 = 1$인 $u, v \in K[t]$가 있다. 그러면
$$
\frac{A}{B} = \frac{Au}{B_0} + \frac{Av}{p^{e_p}}
$$
이다. 첫째 분수에는 귀납 가정을, 둘째에는 앞 문단을 쓰고 다항식들을 더하면 된다.

*하나뿐.* 두 분해의 차를 생각하면, 다항식의 차수의 (3)에 의해 차수의 조건이 유지되므로,
$$
0 = P + \sum_{p \in S} \sum_{j=1}^{e_p} \frac{a_{p,j}}{p^j}
$$
이고 모든 $a_{p,j}$가 $0$이거나 차수가 $\deg p$보다 작을 때 $P$와 모든 $a_{p,j}$가 $0$임을 보이면 된다. 어떤 $p$에서 $a_{p,j} \ne 0$인 $j$가 있다고 하고 그 가운데 가장 큰 것을 $m$이라 하자. $B_0$을 위와 같이 두고 양변에 $p^mB_0$을 곱하면, $a_{p,m}B_0$이 아닌 항은 모두 $p$와 $K[t]$의 원소의 곱이다. 따라서 $p \mid a_{p,m}B_0$이다. $a_{p,m} \ne 0$이고 $\deg a_{p,m} < \deg p$이므로 $p \nmid a_{p,m}$이고, 기약 다항식과 극대 아이디얼의 (5)에 의해 $p \mid B_0$이다. 그런데 $p$와 $B_0$은 서로소이고 $\deg p \ge 1$이므로 이것은 모순이다. 그러므로 모든 $a_{p,j} = 0$이고 $P = 0$이다.

(i) $N = \sum_{p \in S} \sum_{j} a_{p,j}\frac{B}{p^j}$로 두면 $A = PB + N$이다. $\frac{B}{p^j} \in K[t]$의 차수는 $\deg B - j\deg p$이므로 $N$은 $0$이거나 차수가 $\deg B$보다 작다. $P = 0$이면 $A = N$이다. $P \ne 0$이면 $\deg PB \ge \deg B$이므로 $A \ne 0$이고 $\deg A = \deg PB \ge \deg B$이다(다항식의 차수의 (3), (6)).

(ii) $a_{p,e_p} = 0$이면 $A = PB + N$의 모든 항이 $p$로 나누어떨어진다. $j < e_p$이면 $p \mid \frac{B}{p^j}$이고, $q \ne p$이면 $p \mid \frac{B}{q^j}$이기 때문이다. 따라서 $p \mid A$이다.

**3.** $i$마다 $h_i$를 $g$의 인수 가운데 $X - \alpha_i$를 뺀 나머지의 곱이라 하자. $g = (X - \alpha_i)h_i$이므로 형식적 도함수의 (3)에 의해 $g' = h_i + (X - \alpha_i)h_i'$이고
$$
g'(\alpha_i) = h_i(\alpha_i) = \prod_{l \ne i} (\alpha_i - \alpha_l) \ne 0
$$
이다($l$은 $1$부터 $m$까지의 번호이다). 기약 다항식의 (3)의 (ii)에 의해 $t - \alpha_i$는 모닉 기약이고 서로 다르다. (2)와 (2)의 (i)에 의해 $\frac{A}{B} = \sum_{i=1}^{m} \frac{a_i}{t - \alpha_i}$인 $a_i \in K$가 있다. $B$를 곱하면 $A = \sum_{i=1}^{m} a_ih_i(t)$이고, $l \ne i$이면 $h_l(\alpha_i) = 0$이므로 $\alpha_i$를 대입하면 $A(\alpha_i) = a_ih_i(\alpha_i) = a_ig'(\alpha_i)$이다. $m = 0$이면 $A = 0$이고 양변이 $0$이다.
:::

## 예시와 반례

:::example[분모에 거듭제곱이 있는 분해]
$K = \mathbb{Q}$이고 $f = \dfrac{t^2 + 1}{t^2(t - 1)}$이라 합시다. $S = \{t, t - 1\}$이고 $e_t = 2$, $e_{t-1} = 1$입니다. 분자의 차수가 분모보다 작으므로 다항식 부분은 $0$입니다. $\frac{a}{t} + \frac{b}{t^2} + \frac{c}{t - 1}$로 놓고 분모를 없애면
$$
\begin{aligned}
t^2 + 1 &= at(t - 1) \\
&\quad + b(t - 1) + ct^2
\end{aligned}
$$
입니다. $0$을 대입하면 $b = -1$, $1$을 대입하면 $c = 2$이고, $t^2$의 계수에서 $a + c = 1$이므로 $a = -1$입니다. 따라서 $f = -\dfrac{1}{t} - \dfrac{1}{t^2} + \dfrac{2}{t - 1}$입니다.
:::

:::example[체에 따라 달라지는 분해]
$f = \dfrac{t}{t^2 - 2}$라 합시다. $\mathbb{Q}$ 위에서 $t^2 - 2$는 기약이므로 $f$는 더 쪼개지지 않고, 그 자신이 부분분수 분해입니다. $\mathbb{R}$ 위에서는 $t^2 - 2 = (t - \sqrt{2})(t + \sqrt{2})$이고 $g' = 2X$이므로 (3)에 의해
$$
f = \frac{1}{2} \cdot \frac{1}{t - \sqrt{2}} + \frac{1}{2} \cdot \frac{1}{t + \sqrt{2}}
$$
입니다.
:::

:::counterexample[분자의 차수를 제한하지 않은 분해]
$a_{p,j}$의 차수가 $\deg p$보다 작다는 조건이 없으면 분해가 하나로 정해지지 않습니다. $\dfrac{1}{t(t - 1)}$은 $\dfrac{1}{t - 1} - \dfrac{1}{t}$이지만, $\dfrac{t}{t - 1} - \dfrac{t + 1}{t}$이기도 합니다. 두 분자에 $t$가 들어 있어 조건에 맞지 않는 식입니다.
:::

## 확인 질문

:::check[(3)의 식에서 분자가 상수 1 이고 근이 둘이면 두 조각의 분자는 어떤 관계입니까?]
$g = (X - \alpha_1)(X - \alpha_2)$이면 $g'(\alpha_1) = \alpha_1 - \alpha_2$이고 $g'(\alpha_2) = \alpha_2 - \alpha_1$입니다. 두 조각의 분자는 $\frac{1}{\alpha_1 - \alpha_2}$와 $-\frac{1}{\alpha_1 - \alpha_2}$이므로 더하면 $0$입니다.
:::

:::check[분수 (t³ + 1)/(t² + 1) 의 다항식 부분은 무엇입니까?]
$t^3 + 1 = t(t^2 + 1) + (1 - t)$이므로 $\dfrac{t^3 + 1}{t^2 + 1} = t + \dfrac{1 - t}{t^2 + 1}$이고 다항식 부분은 $t$입니다. $\mathbb{Q}$나 $\mathbb{R}$ 위에서는 $t^2 + 1$이 기약이므로 이것이 부분분수 분해입니다.
:::
