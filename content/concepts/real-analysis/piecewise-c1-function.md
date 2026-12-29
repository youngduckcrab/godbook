---
title: 조각마다 연속미분가능한 함수
title_en: Piecewise Continuously Differentiable Function
aliases: [조각마다 연속인 함수, 조각마다 연속, 조각마다 매끄러운 함수, 꺾인 점, 구분적으로 매끄러운 함수, piecewise continuous function, piecewise C1 function, piecewise smooth function, corner point]
kind: definition
field: real-analysis
msc: ["26A24", "26A42"]
level: undergrad
summary: 닫힌구간을 유한 개로 나누면 조각마다 연속미분가능해지는 함수와 그 꺾인 점을 정의한다. 꺾인 점에서 도함수의 값을 정하지 않아도 미적분의 기본정리, 부분적분, 치환, 코시–슈바르츠 부등식이 그대로 성립함을 보인다.
requires: [finite-set, square-root-exists, interval, maximum-of-finite-set, one-sided-limit, limit-and-one-sided-limits, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, continuous-on-closed-interval-is-bounded, derivative, one-sided-derivative, continuously-differentiable, derivative-and-monotonicity, inverse-of-strictly-monotone-function, derivative-of-inverse-function, finite-sum-of-reals, partition-of-an-interval, refinement-of-a-partition, riemann-integral, monotonicity-of-the-integral, linearity-of-the-integral, additivity-of-the-integral, finitely-many-discontinuities, changing-finitely-many-values, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, change-of-variables, continuity-agrees-with-analysis, composition-of-continuous-maps, continuity-of-maps-into-rn, curves-and-mean-value-inequality, curve-on-a-closed-interval, piecewise-continuously-differentiable-curve, jacobian-matrix, continuously-differentiable-map, chain-rule-along-a-curve]
sources:
  - ref: mardanov-melikov-malik-sufficient-conditions
    loc: "§1 Introduction and problem statement, 조각마다 매끄러운 함수의 정의 (p.2)"
    checked: original
    note: "출처는 값이 ℝⁿ 의 원소인 함수에 대해, 연속이고 도함수가 유한 개의 안쪽 점을 뺀 모든 점에서 연속이며 그 점들에서 도함수가 제일종 불연속인 함수를 piecewise-smooth 라 하고, 그 점들을 corner points 라 부른다. 끝점의 도함수는 한쪽 도함수로 읽는다. 이 항목은 실숫값 함수를 다루고, 구간의 분할을 하나 잡아 작은 구간마다의 제한이 연속미분가능하다는 말로 정의한다. 꺾인 점은 미분가능하지 않은 점으로 정의한다. 출처의 같은 자리에는 (1)–(13)에 해당하는 진술이 없고 정의만 있다."
  - ref: soga-tonelli-calculus-of-variations
    loc: "§2, 조각마다 C¹ 인 곡선의 정의 (p.4)"
    checked: original
    note: "출처의 정의도 구간을 유한 개로 나누어 닫힌 작은 구간마다 C¹ 이라는 꼴이다. 출처는 이런 곡선이 립시츠 연속이라는 것을 함께 적는다. 이 항목의 (5)의 (iv)가 그에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$[a, b]$의 분할과 그 점, $i$번째 작은 구간은 [[partition-of-an-interval|구간의 분할]]의 것이고, 유한 합의 기호는 [[finite-sum-of-reals|실수의 유한 합]]의 것이며, 세분은 [[refinement-of-a-partition|분할의 세분]]의 것이며, 유한집합은 [[finite-set|유한집합]]의 것이다. 연속미분가능은 [[continuously-differentiable|연속미분가능한 함수]]의 것이고, 한쪽 극한은 [[one-sided-limit|한쪽 극한]]의 것, 한쪽 미분계수 $y'_-(c)$, $y'_+(c)$는 [[one-sided-derivative|한쪽 미분계수]]의 것이다. 아래에서 $a$, $b$는 $a < b$인 실수이다. $[a, b]$의 점에 관한 조건이 **유한 개의 점을 빼고** 성립한다는 것은 어떤 유한집합 $S$가 있어 $[a, b] - S$의 모든 점에서 성립한다는 뜻이다. $S$는 공집합이어도 되고, 조건에 나오는 함수의 값이 없는 점은 $S$에 넣는다.

**조각마다 연속인 함수.** $F$가 $[a, b]$의 유한 부분집합이고 $D = [a, b] - F$라 하자. 함수 $f : D \to \mathbb{R}$와 점이 $x_0, \dots, x_m$인 $[a, b]$의 분할 $P$가 있다고 하자. $1 \le i \le m$인 $i$마다 [[continuous-function|연속함수]] $f_i : [x_{i-1}, x_i] \to \mathbb{R}$가 있어, $x_{i-1} < x < x_i$인 모든 $x \in D$에서 $f(x) = f_i(x)$일 때 $f$가 **$P$에 대해 조각마다 연속**이라 한다. 어떤 분할에 대해 조각마다 연속인 함수를 $[a, b]$ 위의 **조각마다 연속**(piecewise continuous)인 함수라 한다. $f$는 $F$의 점에서 값이 없고, $P$의 점에서는 값이 있더라도 $f_i$와 무관하다. $[a, b]$ 위의 연속함수는 $F = \emptyset$, $P = \{a, b\}$로 조각마다 연속이다.

**한쪽 값.** 조각마다 연속인 $f$에 대하여 아래 (1)에 의해 $a \le c < b$이면 오른쪽 극한이, $a < c \le b$이면 왼쪽 극한이 있다. 이것을
$$
\begin{aligned}
f(c+) &= \lim_{x \to c^+} f(x), \\
f(c-) &= \lim_{x \to c^-} f(x)
\end{aligned}
$$
로 쓴다. $f(b+)$와 $f(a-)$는 쓰지 않는다. $f(c\pm)$에 관한 조건은 둘 가운데 정해진 것마다 성립한다는 뜻이다.

**조각마다 연속미분가능한 함수.** 함수 $y : [a, b] \to \mathbb{R}$와 점이 $x_0, \dots, x_m$인 $[a, b]$의 분할 $P$가 있다고 하자. $1 \le i \le m$인 모든 $i$에서 제한 $y|_{[x_{i-1}, x_i]}$가 연속미분가능할 때 $y$가 **$P$에 대해 조각마다 연속미분가능하다**고 한다. 어떤 분할에 대해 그런 $y$를 **조각마다 연속미분가능한 함수**(piecewise continuously differentiable function)라 하고, 그런 함수 전체의 집합을 $\mathsf{PC}^1[a, b]$로 쓴다. $y(a) = y(b) = 0$인 $y \in \mathsf{PC}^1[a, b]$ 전체의 집합을 $\mathsf{PC}^1_0[a, b]$로 쓴다.

**꺾인 점.** $y \in \mathsf{PC}^1[a, b]$가 미분가능하지 않은 $[a, b]$의 점을 $y$의 **꺾인 점**(corner point)이라 한다. 도함수 $y'$은 $[a, b]$에서 꺾인 점을 뺀 집합 위의 함수이고, 꺾인 점에서 $y'$의 값은 정하지 않는다.

다음이 성립한다. 아래에서 $f$, $g$는 $[a, b]$ 위의 조각마다 연속인 함수이고 $y$, $z \in \mathsf{PC}^1[a, b]$이며, 점 $x_0, \dots, x_m$은 그 자리에서 말하는 분할 $P$의 점이다.

1. (한쪽 값과 연속인 점) $f$가 $P$에 대해 조각마다 연속이라 하자.
   - (i) $x_{i-1} \le c < x_i$이면 $f(c+) = f_i(c)$이고, $x_{i-1} < c \le x_i$이면 $f(c-) = f_i(c)$이다. 따라서 $f_i$는 $f$와 $P$로 정해진다.
   - (ii) $f$는 유계이고, $P$에 들지 않는 $D$의 모든 점에서 연속이다. $c \in D$에서 $f$가 연속인 것은 정확히 $f(c)$가 $f(c\pm)$와 같을 때이다.
   - (iii) $f$는 $P$의 모든 세분에 대해서도 조각마다 연속이다.
2. (연산) $k$가 실수이면 $kf$, $|f|$와, $f$와 $g$의 정의역의 교집합에서 정한 $f + g$, $fg$는 조각마다 연속이다. 한쪽 값은 $(f + g)(c\pm) = f(c\pm) + g(c\pm)$처럼 같은 연산으로 얻는다. $a \le c < d \le b$이면 $f$를 $[c, d]$에 든 정의역의 점으로 제한한 것은 $[c, d]$ 위의 조각마다 연속인 함수이다.
3. (적분) $[a, b]$ 위의 실함수 $h$가 $f$의 정의역의 모든 점에서 $h(x) = f(x)$이면 $h$는 리만 적분가능하고, $\int_a^b h$는 그런 $h$에 무관하다. 이 수를 $\int_a^b f$ 또는 $\int_a^b f(x)\,dx$로 쓴다. $f$가 $[a, b]$ 위의 함수이면 이것은 [[riemann-integral|리만 적분]]의 $\int_a^b f$이다. $a \le c < d \le b$이면 $\int_c^d f$는 (2)의 제한의 적분이고, $\int_c^c f = 0$이다. 다음이 성립한다.
   - (i) $f$가 $P$에 대해 조각마다 연속이면 $\int_a^b f = \sum_{i=1}^{m} \int_{x_{i-1}}^{x_i} f_i$이다.
   - (ii) $\int_a^b (kf + g) = k\int_a^b f + \int_a^b g$이고, $a \le c \le b$이면 $\int_a^b f = \int_a^c f + \int_c^b f$이다.
   - (iii) 유한 개의 점을 빼고 $f(x) \le g(x)$이면 $\int_a^b f \le \int_a^b g$이다. 유한 개의 점을 빼고 $f(x) = g(x)$이면 두 적분은 같다.
   - (iv) $\bigl|\int_a^b f\bigr| \le \int_a^b |f|$이고, 유한 개의 점을 빼고 $|f(x)| \le M$이면 $\int_a^b |f| \le M(b - a)$이다.
4. (적분이 $0$인 함수) 유한 개의 점을 빼고 $0 \le f(x)$이고 $\int_a^b f = 0$이면, 모든 한쪽 값 $f(c\pm)$가 $0$이고, $f$가 연속인 모든 점에서 $f(c) = 0$이다.
5. (도함수와 꺾인 점) $y$가 $P$에 대해 조각마다 연속미분가능하다고 하자.
   - (i) $y$는 연속이다. $y$의 꺾인 점은 유한 개이고 모두 $a$, $b$가 아닌 $P$의 점이다.
   - (ii) $y'$은 $P$에 대해 조각마다 연속이고 그 $i$번째 연속함수는 $(y|_{[x_{i-1}, x_i]})'$이다. $y'(c+) = y'_+(c)$, $y'(c-) = y'_-(c)$이다. $a < c < b$일 때 $c$가 꺾인 점인 것은 정확히 $y'(c-) \ne y'(c+)$일 때이고, 꺾인 점이 아니면 $y'(c) = y'(c-) = y'(c+)$이다. 또 $y'(a) = y'(a+)$이고 $y'(b) = y'(b-)$이다.
   - (iii) $y$가 꺾인 점을 갖지 않는 것은 정확히 $y$가 $[a, b]$에서 연속미분가능할 때이다.
   - (iv) 꺾인 점이 아닌 모든 점에서 $|y'(x)| \le M$인 실수 $M$이 있고, 그런 $M$에 대하여 모든 $x$, $x' \in [a, b]$에서 $|y(x) - y(x')| \le M|x - x'|$이다.
   - (v) $y$는 $P$의 모든 세분에 대해서도 조각마다 연속미분가능하다. 따라서 $\mathsf{PC}^1[a, b]$의 유한 개의 함수에는 모두가 조각마다 연속미분가능해지는 분할이 있다.
6. (도함수의 적분) $a \le c \le d \le b$이면 $\int_c^d y' = y(d) - y(c)$이다. 유한 개의 점을 빼고 $y'(x) = z'(x)$이면 $y - z$는 상수함수이다. 특히 유한 개의 점을 빼고 $y'(x) = 0$이면 $y$는 상수함수이다.
7. (적분으로 만든 함수) $A$가 실수이고 $f$가 $P$에 대해 조각마다 연속이면, $w(x) = A + \int_a^x f$로 정한 $w : [a, b] \to \mathbb{R}$는 $P$에 대해 조각마다 연속미분가능하고 $w'(c\pm) = f(c\pm)$이다. $f$가 연속인 모든 점 $c$에서 $w'(c) = f(c)$이다. 유한 개의 점을 빼고 $y'(x) = f(x)$이고 $y(a) = A$이면 $y = w$이다.
8. (연산과 합성) 다음 함수는 모두 $\mathsf{PC}^1[a, b]$에 든다. 도함수의 식은 $y$의 꺾인 점도 $z$의 꺾인 점도 아닌 모든 $x$에서, 또 $x$를 $c\pm$로 바꾸어 한쪽 값에서도 성립한다.
   - (i) 실수 $k$에 대한 $ky + z$이고, $(ky + z)' = ky' + z'$이다.
   - (ii) $yz$이고, $(yz)' = yz' + y'z$이다.
   - (iii) $I$가 [[interval|구간]]이고 $\varphi : I \to \mathbb{R}$가 연속미분가능하며 모든 $x$에서 $y(x) \in I$일 때의 $\varphi \circ y$이고, $(\varphi \circ y)'(x) = \varphi'(y(x))\,y'(x)$이다.
   - (iv) $G$가 $\mathbb{R}^2$의 열린집합이고 $h : G \to \mathbb{R}$가 [[continuously-differentiable-map|연속미분가능]]하며 모든 $x$에서 $(x, y(x)) \in G$일 때, $x$에서의 값이 $h(x, y(x))$인 함수이다. 그 도함수의 $x$에서의 값은 $\partial_1 h(x, y(x)) + \partial_2 h(x, y(x))\,y'(x)$이다.
9. (제한, 이어 붙이기, $0$으로 넓히기)
   - (i) $a \le c < d \le b$이면 $y|_{[c, d]} \in \mathsf{PC}^1[c, d]$이다.
   - (ii) $a < c < b$이고 $u \in \mathsf{PC}^1[a, c]$, $v \in \mathsf{PC}^1[c, b]$이며 $u(c) = v(c)$이면, $[a, c]$에서 $u$, $[c, b]$에서 $v$인 함수는 $\mathsf{PC}^1[a, b]$에 든다.
   - (iii) $a \le c < d \le b$이고 $\eta \in \mathsf{PC}^1_0[c, d]$이면, $[c, d]$에서 $\eta$이고 $[a, b]$의 나머지 점에서 $0$인 함수는 $\mathsf{PC}^1_0[a, b]$에 든다.
10. (부분적분) 다음이 성립한다. 특히 $y$나 $z$가 $\mathsf{PC}^1_0[a, b]$에 들면 $\int_a^b y z' = -\int_a^b y' z$이다.
    $$
    \begin{aligned}
    \int_a^b y z' &= y(b)z(b) - y(a)z(a) \\
    &\quad - \int_a^b y' z
    \end{aligned}
    $$
11. (코시–슈바르츠 부등식) $\bigl(\int_a^b fg\bigr)^2 \le \int_a^b f^2 \int_a^b g^2$이다. $\int_a^b f^2 > 0$이면, 등호가 성립하는 것은 정확히 어떤 실수 $s$가 있어 유한 개의 점을 빼고 $g(x) = s f(x)$일 때이다. 또 $y(a) = 0$이면 모든 $x \in [a, b]$에서
    $$
    \begin{gathered}
    y(x)^2 \le (x - a)\int_a^b (y')^2, \\
    \int_a^b y^2 \le \frac{(b - a)^2}{2}\int_a^b (y')^2
    \end{gathered}
    $$
    이다.
12. (치환) $h \in \mathsf{PC}^1[a, b]$이고 모든 한쪽 값에서 $h'(c\pm) > 0$이라 하자. 그러면 $h$는 순증가이고 $h([a, b]) = [h(a), h(b)]$이다. 역함수 $h^{-1}$은 $\mathsf{PC}^1[h(a), h(b)]$에 들고 $(h^{-1})'(h(c)\pm) = 1/h'(c\pm)$이며, $y \circ h^{-1}$도 $\mathsf{PC}^1[h(a), h(b)]$에 든다. $q$가 $[h(a), h(b)]$ 위의 조각마다 연속인 함수이면 $x$에서의 값이 $q(h(x))\,h'(x)$인 함수는 $[a, b]$ 위의 조각마다 연속인 함수이고
    $$
    \int_{h(a)}^{h(b)} q = \int_a^b q(h(x))\,h'(x)\,dx
    $$
    이다.
13. (곡선과의 관계) $n$이 자연수이고 $\gamma : [a, b] \to \mathbb{R}^n$의 성분 함수가 $\gamma_1, \dots, \gamma_n$이라 하자. $\gamma$가 $P$에 대해 [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]]인 것은 정확히 모든 $\gamma_k$가 $P$에 대해 조각마다 연속미분가능할 때이다. 특히 $x$에서의 값이 $(x, y(x))$인 곡선은 조각마다 연속미분가능하다.
:::

:::english
Let $a<b$. A function $f$ defined on $[a,b]$ minus a finite set is piecewise continuous if there are a partition $a=x_0<\dots<x_m=b$ and continuous functions $f_i$ on $[x_{i-1},x_i]$ with $f=f_i$ on the open subintervals. A function $y:[a,b]\to\mathbb{R}$ is piecewise continuously differentiable, written $y\in\mathsf{PC}^1[a,b]$, if for some partition its restriction to each closed subinterval is continuously differentiable. The corner points of $y$ are the finitely many interior points where $y$ is not differentiable, equivalently where $y'(c-)\neq y'(c+)$; no value is assigned to $y'$ there. The fundamental theorem of calculus, integration by parts, the substitution rule and the Cauchy–Schwarz inequality hold for such functions.
:::

## 직관

꺾은선의 그래프를 떠올리면 됩니다. 꺾은선은 끊어지지 않고, 꺾인 곳 몇 군데를 빼면 매끄럽습니다. 꺾인 곳에서는 왼쪽에서 본 기울기와 오른쪽에서 본 기울기가 다르므로 기울기를 하나로 정하지 않습니다. 그 대신 양쪽의 기울기 $y'(c-)$와 $y'(c+)$를 따로 씁니다.

적분은 유한 개의 점에서 값이 무엇이든 달라지지 않습니다. 그래서 $y'$의 값이 몇 점에서 비어 있어도 $\int_a^b y'$은 뜻이 있습니다. (6)–(12)는 연속미분가능한 함수에서 쓰던 계산이 작은 구간마다 성립하고, 그것을 더하면 전체에서도 성립한다는 것입니다. 더할 때 안쪽 점에서의 값이 서로 지워지는 것은 $y$가 연속이기 때문입니다.

꺾인 점은 함수 $y$만으로 정해집니다. 분할 $P$는 그렇지 않습니다. 같은 $y$에 점을 더 많이 넣은 분할을 써도 되고, $P$의 점이 모두 꺾인 점일 필요도 없습니다.

## 성질의 증명

:::proof
작은 구간 위의 함수를 $y_i = y|_{[x_{i-1}, x_i]}$로 줄여 쓴다.

**(1).** $x_{i-1} \le c < x_i$라 하자. $F$는 유한집합이고 $c$의 오른쪽에 아무리 가까이 잡은 열린구간에도 실수가 무한히 많으므로, $c$는 $D$의 $c$보다 큰 점들의 집적점이다. $c < x < x_i$인 $x \in D$에서 $f(x) = f_i(x)$이고 $f_i$는 $c$에서 연속이므로 [[limit-and-one-sided-limits|극한과 한쪽 극한]]의 (5)와 [[one-sided-limit|한쪽 극한]]의 (6), (8)에 의해 $f$는 $c$에서 오른쪽에서 $f_i(c)$로 수렴한다. 왼쪽도 같다. $[x_{i-1}, x_i]$의 모든 점은 두 경우 가운데 적어도 하나에 들므로 $f_i$의 값이 모두 정해진다. 이것이 (i)이다.

[[continuous-on-closed-interval-is-bounded|닫힌구간 위의 연속함수의 유계]]의 (1)에 의해 각 $|f_i|$는 어떤 실수 $B_i$ 이하이다. $P \cap D$는 유한집합이므로 $B_1, \dots, B_m$과 $P \cap D$의 점에서의 $|f|$의 값 가운데 [[maximum-of-finite-set|최댓값]]이 있고, 이것이 $|f|$의 상계이다. $D$에 든 점은 $D$의 집적점이므로, $c \in D$에서의 연속은 극한과 한쪽 극한의 (5)에 의해 $f(c)$가 한쪽 값과 같다는 것이다. $c \notin P$이면 $x_{i-1} < c < x_i$인 $i$가 있고 $f(c) = f_i(c) = f(c\pm)$이다. 이것이 (ii)이다.

$Q$가 $P$의 세분이면 $Q$의 작은 구간마다 그것을 품는 $P$의 작은 구간 $[x_{i-1}, x_i]$가 있다. $f_i$를 $Q$의 작은 구간으로 제한하면 (iii)이다.

**(2).** $P$와 $Q$가 각각 $f$와 $g$의 분할이면 (1)의 (iii)에 의해 둘 다 공통 세분 $P \cup Q$에 대해 조각마다 연속이다. 연속함수의 합, 곱, 상수배는 [[continuity-of-sum-and-product|연속함수의 연산]]의 (3)에 의해 연속이고 $|f_i|$도 절댓값 함수와의 [[composition-of-continuous-functions|합성]]이므로 연속이다. 두 정의역의 교집합은 $[a, b]$에서 유한집합을 뺀 것이다. 한쪽 값의 식은 (1)의 (i)이다. 제한은 $P$에 $c$, $d$를 더한 분할에서 $[c, d]$에 든 점만 남겨([[refinement-of-a-partition|분할의 세분]]의 (5)) 얻는다.

**(3).** $h$는 $f$의 값과 유한 개의 다른 값만 가지므로 유계이다. $c$가 $F$에도 $P$에도 들지 않으면 $c$ 가까이에서 $h$는 어떤 $f_i$와 같으므로 $h$는 $c$에서 연속이다. [[finitely-many-discontinuities|불연속점이 유한 개인 함수의 적분가능성]]의 (3)에 의해 $h$는 적분가능하다. 그런 두 $h$는 $F$ 밖에서 같으므로 [[changing-finitely-many-values|유한 개의 값을 바꾼 함수의 적분]]의 (1)에 의해 적분이 같다.

$[x_{i-1}, x_i]$에서 $h$와 $f_i$는 유한 개의 점을 빼고 같으므로 [[additivity-of-the-integral|적분의 구간 덧셈]]의 (3)에 의해 (i)이다. (ii)는 $f$와 $g$를 빈 점에서 $0$으로 채운 함수에 [[linearity-of-the-integral|적분의 선형성]]의 (4)와 적분의 구간 덧셈의 (1)을 쓴 것이다. $c$가 끝점이면 분명하다. (iii)과 (iv)는 유한 개의 점에서 두 함수의 값을 모두 $0$으로 바꾼 뒤 [[monotonicity-of-the-integral|적분의 단조성]]의 (3)과 (5)를 쓴 것이다.

**(4).** $f(c+) \ne 0$인 $a \le c < b$가 있다고 하자. 유한 개의 점을 빼고 $0 \le f$이므로 한쪽 극한의 (5)에 의해 $f(c+) > 0$이다. $r = f(c+)/2$로 두면 같은 번호에 의해 $0 < \delta \le b - c$인 $\delta$가 있어 $c < x < c + \delta$인 정의역의 모든 $x$에서 $r < f(x)$이다. (3)의 (ii), (iii)에 의해
$$
\begin{aligned}
\int_a^b f &\ge \int_c^{c + \delta} f \\
&\ge r\delta > 0
\end{aligned}
$$
이므로 가정에 어긋난다. 왼쪽도 같다. $f$가 $c$에서 연속이면 (1)의 (ii)에 의해 $f(c) = f(c\pm) = 0$이다.

**(5).** $x_{i-1} \le c < x_i$라 하자. $c < x < x_i$에서 $y$와 $y_i$의 차분몫이 같으므로 한쪽 극한의 (6)과 [[one-sided-derivative|한쪽 미분계수]]의 (4)에 의해 $y'_+(c) = y_i'(c)$이다. 같은 까닭으로 $x_{i-1} < c \le x_i$이면 $y'_-(c) = y_i'(c)$이다. 특히 $x_{i-1} < c < x_i$이면 두 한쪽 미분계수가 같으므로 한쪽 미분계수의 (2)에 의해 $y$는 $c$에서 미분가능하고 $y'(c) = y_i'(c)$이다. 끝점 $a$와 $b$에서는 같은 항목의 (3)에 의해 미분가능하다. 그러므로 꺾인 점은 $a$, $b$가 아닌 $P$의 점이고 유한 개이다. $y$는 모든 점에서 한쪽 미분가능하므로 한쪽 미분계수의 (6)에 의해 양쪽에서 $y(c)$로 수렴하고, 극한과 한쪽 극한의 (5)에 의해 연속이다. 이것이 (i)이다.

$y'$은 꺾인 점을 뺀 집합에서 정해지고, $x_{i-1} < x < x_i$이면 $y'(x) = y_i'(x)$이며 $y_i'$은 연속이다. 따라서 $y'$은 $P$에 대해 조각마다 연속이고, (1)의 (i)과 앞 문단에 의해 $y'(c\pm) = y'_\pm(c)$이다. 나머지는 한쪽 미분계수의 (2), (3)이다. 이것이 (ii)이다. 꺾인 점이 없으면 $y'$은 $[a, b]$에서 정해지고 (ii)와 (1)의 (ii)에 의해 모든 점에서 연속이다. 거꾸로는 정의이다. 이것이 (iii)이다. (v)의 첫 문장은 연속미분가능한 함수의 (2)이고, 둘째 문장은 유한 개의 분할의 합집합을 쓴 것이다. (iv)에서 $M$이 있다는 것은 (1)의 (ii)이고, 부등식은 (6)과 (3)의 (iv)에서 나온다. (6)의 증명에 (iv)를 쓰지 않는다.

**(6).** $c = d$이면 분명하다. $c < d$이면 $y'$의 빈 값을 $0$으로 채운 함수는 (3)에 의해 $[c, d]$에서 적분가능하고, $y$는 연속이며 유한 개의 점을 빼고 미분가능하므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (3)에 의해 등식이 성립한다. $y' = z'$이 유한 개의 점을 빼고 성립하면 모든 $x$에서 $y(x) - y(a) = \int_a^x y' = \int_a^x z' = z(x) - z(a)$이다. 마지막 문장은 $z = 0$인 경우이다.

**(7).** $x_{i-1} \le x \le x_i$이면 (3)에 의해
$$
w(x) = w(x_{i-1}) + \int_{x_{i-1}}^x f_i
$$
이고, $f_i$가 연속이므로 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $w$를 $[x_{i-1}, x_i]$로 제한한 함수는 연속미분가능하고 도함수는 $f_i$이다. 따라서 $w$는 $P$에 대해 조각마다 연속미분가능하고, (5)의 (ii)와 (1)의 (i)에 의해 $w'(c\pm) = f(c\pm)$이다. $f$가 $c$에서 연속이면 두 쪽의 값이 $f(c)$로 같으므로 $w'(c) = f(c)$이다. 마지막 문장은 (6)에 의해 $y - w$가 상수함수이고 $y(a) = w(a)$인 데서 나온다.

**(8).** (5)의 (v)에 의해 $y$와 $z$에 함께 쓸 분할 $P$를 잡는다. (i), (ii), (iii)은 작은 구간마다 연속미분가능한 함수의 (3)과 (5)를 쓴 것이다. (iv)에서는 $x$에서의 값이 $(x, y_i(x))$인 $\beta_i : [x_{i-1}, x_i] \to \mathbb{R}^2$를 생각한다. [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (8)에 의해 $\beta_i$는 연속미분가능한 곡선이고 $\beta_i'(x) = (1, y_i'(x))$이다. [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)와 [[jacobian-matrix|야코비 행렬]]의 (4)에 의해 $h \circ \beta_i$는 미분가능하고 도함수는
$$
\partial_1 h(\beta_i(x)) + \partial_2 h(\beta_i(x))\,y_i'(x)
$$
이다. [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $\partial_1 h$, $\partial_2 h$는 연속이고, 연속 사상의 합성은 [[composition-of-continuous-maps|연속 사상의 합성]]의 (1)에 의해 연속이므로([[continuity-agrees-with-analysis|두 뜻의 연속]]의 (3)) 이 도함수는 연속이다. 한쪽 값의 식은 작은 구간의 끝점에서 읽은 것이다.

**(9).** (i)은 $P$에 $c$, $d$를 더한 분할을 $[c, d]$로 제한한 것이다. (ii)는 $u$의 분할과 $v$의 분할을 이어 붙인 분할([[refinement-of-a-partition|분할의 세분]]의 (5)의 (i))을 쓴다. $u(c) = v(c)$이므로 함수가 잘 정해지고, 작은 구간마다의 제한은 $u$나 $v$의 제한이다. (iii)은 $[a, c]$와 $[d, b]$의 상수함수 $0$과 $\eta$를 (ii)로 이어 붙인 것이다. $c = a$나 $d = b$이면 그쪽은 붙이지 않는다.

**(10).** (8)의 (ii)와 (6)에 의해 $y(b)z(b) - y(a)z(a) = \int_a^b (yz)' = \int_a^b y z' + \int_a^b y' z$이다.

**(11).** $\alpha = \int_a^b f^2$, $\beta = \int_a^b fg$, $\kappa = \int_a^b g^2$으로 쓴다. 모든 실수 $s$에서 (3)에 의해
$$
\begin{aligned}
0 &\le \int_a^b (g - sf)^2 \\
&= \kappa - 2s\beta + s^2\alpha
\end{aligned}
$$
이다. $\alpha = 0$이면 (4)에 의해 유한 개의 점을 빼고 $f(x) = 0$이므로 $\beta = 0$이고 부등식이 성립한다. $\alpha > 0$이면 $s = \beta/\alpha$에서 오른쪽은 $\kappa - \beta^2/\alpha$이므로 $\beta^2 \le \alpha\kappa$이다. 이때 등호가 성립하면 그 $s$에서 $\int_a^b (g - sf)^2 = 0$이고, (4)와 (1)의 (ii)에 의해 유한 개의 점을 빼고 $g(x) = sf(x)$이다. 거꾸로 유한 개의 점을 빼고 $g = sf$이면 $\beta = s\alpha$, $\kappa = s^2\alpha$이므로 등호이다.

$y(a) = 0$이고 $a < x \le b$이면 (6)과 방금 보인 부등식을 $[a, x]$에서 상수함수 $1$과 $y'$에 써서
$$
\begin{aligned}
y(x)^2 &= \Bigl(\int_a^x y'\Bigr)^2 \\
&\le (x - a)\int_a^x (y')^2 \\
&\le (x - a)\int_a^b (y')^2
\end{aligned}
$$
을 얻는다. $x = a$이면 양쪽이 $0$이다. $[a, b]$에서 적분하면 $\int_a^b (x - a)\,dx = (b - a)^2/2$이므로 마지막 부등식이다.

**(12).** $P$를 $h$와 $y$에 함께 쓸 분할이라 하고 $h_i = h|_{[x_{i-1}, x_i]}$로 쓴다. (5)의 (ii)에 의해 $h_i'$의 모든 값은 $h'$의 한쪽 값이므로 양수이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $h_i$는 순증가이고, 작은 구간이 끝점을 공유하므로 $h$는 순증가이다. [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (4)에 의해 $h$의 상은 구간이고 $h(a)$와 $h(b)$가 그 최솟값과 최댓값이므로 $[h(a), h(b)]$이다. 같은 까닭으로 $h_i$의 상은 $[h(x_{i-1}), h(x_i)]$이고, $h(x_0), \dots, h(x_m)$은 $[h(a), h(b)]$의 분할의 점이다. [[derivative-of-inverse-function|역함수의 미분]]의 (2)에 의해 $h_i$의 역함수는 연속미분가능하고 $h_i(x)$에서의 도함수의 값은 $1/h_i'(x)$이다. 그러므로 $h^{-1}$은 조각마다 연속미분가능하고 한쪽 값의 식이 성립한다($h$가 순증가이므로 왼쪽은 왼쪽으로 간다). $y \circ h^{-1}$은 작은 구간마다 연속미분가능한 함수의 (5)를 쓴 것이다.

$q$의 분할과 $\{h(x_0), \dots, h(x_m)\}$의 공통 세분의 점을 $h^{-1}$로 옮기면 $P$의 세분이다. 이것을 다시 $P$로 쓰고 $q$의 $i$번째 연속함수를 $q_i$라 하자. $q(h(x))h'(x)$는 유한 개의 점을 빼고 정해지고, $x_{i-1} < x < x_i$이면 $q_i(h_i(x))h_i'(x)$와 같으므로 $P$에 대해 조각마다 연속이다. [[change-of-variables|치환적분]]의 (1)에 의해
$$
\begin{aligned}
&\int_{x_{i-1}}^{x_i} q_i(h_i(x))\,h_i'(x)\,dx \\
&\quad = \int_{h(x_{i-1})}^{h(x_i)} q_i
\end{aligned}
$$
이고, $i$에 대해 더하면 (3)의 (i)에 의해 원하는 식이다.

**(13).** 곡선의 미분가능과 도함수는 성분마다 정해지고([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 정의), 곡선이 연속미분가능한 것은 그 항목의 (5)에 의해 미분가능하고 도함수가 연속일 때이다. $\mathbb{R}^n$으로 가는 함수의 연속은 [[continuity-of-maps-into-rn|ℝⁿ 값 함수의 연속]]의 (1)에 의해 성분마다의 연속이다. 이것을 작은 구간마다 쓰면 된다. 마지막 문장은 성분이 항등함수와 $y$인 경우이다.
:::

## 예시와 반례

:::example[꺾인 점이 하나인 $|x|$]
$[-1, 1]$에서 $y(x) = |x|$이면 분할 $\{-1, 0, 1\}$의 두 작은 구간에서 $y$는 $-x$와 $x$입니다. 그래서 $y \in \mathsf{PC}^1[-1, 1]$이고 $y'(0-) = -1$, $y'(0+) = 1$이므로 $0$이 꺾인 점입니다. $y'(0)$은 정하지 않지만 $\int_{-1}^1 y' = -1 + 1 = 0 = y(1) - y(-1)$입니다.
:::

:::example[꺾인 점이 없는 이어 붙이기]
$[-1, 1]$에서 $x \le 0$이면 $y(x) = 0$, $x > 0$이면 $y(x) = x^2$으로 정합니다. $0$에서 이어 붙인 함수이지만 $y'(0-) = 0 = y'(0+)$이므로 $0$은 꺾인 점이 아닙니다. (5)의 (iii)에 의해 $y$는 $[-1, 1]$에서 연속미분가능합니다. 분할에 넣은 점이 꺾인 점이라는 보장은 없다는 예입니다.
:::

:::counterexample[도함수가 끝점에서 커지는 $\sqrt{x}$]
$[0, 1]$에서 [[square-root-exists|제곱근]]을 주는 $y(x) = \sqrt{x}$는 연속이고 $0$을 뺀 모든 점에서 미분가능하며 도함수도 거기서 연속입니다. 그러나 $\mathsf{PC}^1[0, 1]$에 들지 않습니다. 든다면 (5)의 (iv)에 의해 $\sqrt{x} \le Mx$인 $M$이 있어야 하는데, $x > 0$이면 $1 \le M\sqrt{x}$가 되어 $x$가 작을 때 거짓입니다. 정의가 닫힌 작은 구간의 **끝점까지** 연속미분가능하기를 요구하기 때문입니다.
:::

:::counterexample[끊어진 계단함수]
$[-1, 1]$에서 $x < 0$이면 $0$, $x \ge 0$이면 $1$인 함수 $s$는 조각마다 연속이고 $0$이 아닌 모든 점에서 미분계수가 $0$입니다. 그러나 상수함수가 아니므로 (6)의 결론이 성립하지 않습니다. $s$는 $0$에서 연속이 아니어서 $\mathsf{PC}^1[-1, 1]$에 들지 않습니다. 유한 개의 점에서 도함수를 묻지 않아도 되는 것은 $y$가 연속이기 때문입니다.
:::

## 확인 질문

:::check[$[0, 2]$에서 $y(x) = |x - 1|$과 $z(x) = -|x - 1|$의 꺾인 점은 어디이고, $y + z$의 꺾인 점은 어디인가?]
$y$와 $z$는 모두 $1$에서만 꺾입니다. $y + z$는 상수함수 $0$이므로 꺾인 점이 없습니다. 합의 꺾인 점은 두 함수의 꺾인 점 가운데 있지만 그보다 적을 수 있습니다. 그래서 (8)의 도함수의 식은 어느 쪽의 꺾인 점도 아닌 곳에서 말합니다.
:::

:::check[$f$가 조각마다 연속이고 $f \ge 0$이며 $\int_a^b f = 0$이면 $f$는 정의역의 모든 점에서 $0$인가?]
아닙니다. 한 점에서만 값이 $1$이고 나머지에서 $0$인 함수도 조각마다 연속이고 적분이 $0$입니다. (4)는 $f$가 연속인 점에서만 $f = 0$이라고 말합니다.
:::
