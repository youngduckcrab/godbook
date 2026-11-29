---
title: 단조함수의 연속과 상
title_en: Continuity and Image of Monotone Functions
aliases: [단조함수의 연속, 단조함수의 불연속, monotone function continuity]
kind: theorem
field: real-analysis
msc: ["26A48"]
level: undergrad
summary: 단조함수는 한 점에서 두 한쪽 극한이 함숫값과 같을 때 정확히 연속이고, 불연속점에서는 한쪽 극한과 함숫값 사이의 값을 갖지 않는다. 구간 위의 상수가 아닌 단조함수는 상이 구간일 때 정확히 연속이다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, interval, real-valued-function, image-and-preimage, cluster-point, continuous-function, continuity-of-sum-and-product, intermediate-value-theorem, derivative-and-monotonicity, inverse-of-strictly-monotone-function, one-sided-limit, limit-and-one-sided-limits, limits-of-monotone-functions]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 3.6.1절 Continuity of monotone functions, Proposition 3.6.2 뒤 문단, Corollary 3.6.3 과 그 증명 (p.150); 3.6.3절 Exercise 3.6.3, 3.6.8 (p.153)
    checked: original
    note: "출처는 Proposition 3.6.2 뒤 문단(p.150)에서 증가하는 f 가 c 에서 연속인 것은 정확히 두 한쪽 극한이 서로 같을(따라서 f(c) 와 같을) 때라고 적는다. 이 항목의 (1)이다. 출처의 Corollary 3.6.3(p.150)은 구간 I 위의 단조이고 상수가 아닌 f 에 대하여 f(I) 가 구간인 것은 정확히 f 가 연속일 때라는 것이고 이 항목의 (3)이다. 출처는 ⇒ 를 사잇값 정리로, ⇐ 를 대우로 증명하며, 안쪽 점에서 a = lim_{x→c−} < b = lim_{x→c+} 이면 (a, b) − {f(c)} 의 점이 상에 없다고 적는다. 이 항목의 (2)가 그 사실을 한쪽마다 나누어 적은 것이고, 예시 '$1$에서 뛰는 증가함수의 상'은 이 논법(그림 3.11)을 한 함수에 쓴 것과 같은 발상이다. 출처는 불연속점이 끝점인 경우를 Exercise 3.6.3 으로 둔다. 이 항목의 (3)의 증명은 안쪽 점과 끝점을 나누지 않고 한쪽 극한이 f(c) 와 다른 쪽을 잡는다. 출처는 '상수가 아니다'를 f(I) 가 한 점이 되는 것을 피하려는 가정이라고 적는다. Exercise 3.6.8(p.153)은 구간에서 구간으로 가는 연속 전단사가 순단조라는 것으로, 이 항목이 다루지 않는다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 지휘자 확인에서 '충분히 작은 x' 의 정의 중복을 고쳤고, 수열 판정의 역방향 대신 코시 판정법으로 증명했다"
added: 2026-11-29
---

:::statement
단조증가·단조감소·순증가·순감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이고, 구간은 [[interval]], 상 $f(S)$는 [[image-and-preimage]], 연속은 [[continuous-function]]의 것이다. 집합 $S_{<c}$, $S_{>c}$와 한쪽 극한의 기호는 [[one-sided-limit|한쪽 극한]]의 것이고, [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (4)에 의해 아래의 한쪽 극한은 있다. $S$를 $\mathbb{R}$의 부분집합, $f : S \to \mathbb{R}$를 단조증가이거나 단조감소인 함수, $c$를 $S$의 원소라 하자.

1. (한 점에서의 연속)
   - (i) $c$가 $S_{<c}$와 $S_{>c}$의 집적점이면, $f$가 $c$에서 연속인 것은 정확히 $\lim_{x \to c^-} f(x) = \lim_{x \to c^+} f(x)$일 때이고, 이때 두 한쪽 극한은 $f(c)$와 같다.
   - (ii) $c$가 $S_{<c}$의 집적점이고 $S_{>c}$의 집적점이 아니면, $f$가 $c$에서 연속인 것은 정확히 $\lim_{x \to c^-} f(x) = f(c)$일 때이다. 왼쪽과 오른쪽을 바꾼 것도 성립한다.
   - (iii) $c$가 두 집합 어느 것의 집적점도 아니면 $f$는 $c$에서 연속이다.
2. (불연속점에서 빠지는 값) $f$가 단조증가라 하자. $c$가 $S_{<c}$의 집적점이고 $L^- = \lim_{x \to c^-} f(x)$이면 $L^- \le f(c)$이고, $L^- < y < f(c)$인 실수 $y$는 $f(S)$의 원소가 아니다. $c$가 $S_{>c}$의 집적점이고 $L^+ = \lim_{x \to c^+} f(x)$이면 $f(c) \le L^+$이고, $f(c) < y < L^+$인 실수 $y$는 $f(S)$의 원소가 아니다. $f$가 단조감소이면 같은 문장에서 부등호의 방향을 모두 바꾼 것이 성립한다.
3. (구간 위의 단조함수와 상) $I$를 구간이라 하고 $S = I$라 하자.
   - (i) $f$가 상수함수가 아니면, $f(I)$가 구간인 것은 정확히 $f$가 연속함수일 때이다.
   - (ii) $f$가 상수함수이면 $f$는 연속함수이고 $f(I)$는 원소가 하나인 집합이어서 구간이 아니다.
4. (순단조함수) $I$가 구간이고 $f : I \to \mathbb{R}$가 순단조이면, $f$는 상수함수가 아니고, $f(I)$가 구간인 것은 정확히 $f$가 연속함수일 때이다. 연속이면 $f(I)$가 구간이라는 쪽은 [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (4)와 같다.
:::

:::english
Increasing, decreasing, strictly increasing and strictly decreasing are as in the entry on derivatives and monotonicity; intervals, images $f(S)$ and continuity are as in their entries. The sets $S_{<c}$, $S_{>c}$ and the notation for one-sided limits are as in the entry on one-sided limits, and by (4) of the entry on limits of monotone functions the one-sided limits below exist. Let $S$ be a subset of $\mathbb{R}$, $f : S \to \mathbb{R}$ an increasing or decreasing function, and $c$ an element of $S$.

1. (Continuity at a point)
   - (i) If $c$ is a cluster point of both $S_{<c}$ and $S_{>c}$, then $f$ is continuous at $c$ exactly when $\lim_{x \to c^-} f(x) = \lim_{x \to c^+} f(x)$, and then both one-sided limits equal $f(c)$.
   - (ii) If $c$ is a cluster point of $S_{<c}$ but not of $S_{>c}$, then $f$ is continuous at $c$ exactly when $\lim_{x \to c^-} f(x) = f(c)$. The same holds with left and right exchanged.
   - (iii) If $c$ is a cluster point of neither set, then $f$ is continuous at $c$.
2. (Values skipped at a discontinuity) Suppose $f$ is increasing. If $c$ is a cluster point of $S_{<c}$ and $L^- = \lim_{x \to c^-} f(x)$, then $L^- \le f(c)$, and no real number $y$ with $L^- < y < f(c)$ is an element of $f(S)$. If $c$ is a cluster point of $S_{>c}$ and $L^+ = \lim_{x \to c^+} f(x)$, then $f(c) \le L^+$, and no real number $y$ with $f(c) < y < L^+$ is an element of $f(S)$. If $f$ is decreasing, the same holds with all inequalities reversed.
3. (Monotone functions on intervals and their images) Let $I$ be an interval and $S = I$.
   - (i) If $f$ is not a constant function, then $f(I)$ is an interval exactly when $f$ is a continuous function.
   - (ii) If $f$ is a constant function, then $f$ is continuous and $f(I)$ is a one-element set, which is not an interval.
4. (Strictly monotone functions) If $I$ is an interval and $f : I \to \mathbb{R}$ is strictly monotone, then $f$ is not constant, and $f(I)$ is an interval exactly when $f$ is a continuous function. The direction "continuous implies $f(I)$ is an interval" is (4) of the entry on inverses of strictly monotone functions.
:::

## 직관

단조증가하는 함수의 그래프는 오르기만 하므로, 끊어지는 곳이 있다면 위로 "뛰는" 꼴밖에 없습니다. 계단을 오르는 사람은 한 칸을 건너뛸 수는 있어도 내려갈 수는 없는 것과 같습니다. 뛴 자리에서 왼쪽 극한과 오른쪽 극한 사이의 높이는 함숫값으로 나타나지 않으므로(단, 그 점의 함숫값 하나는 그 사이에 있을 수 있다) 상에 빈틈이 생깁니다. 그것이 (2)이고, 그래서 상이 구간이면 뛰는 곳이 없어 연속입니다((3)).

단조가 아닌 함수에서는 이 말이 맞지 않습니다(반례 '단조가 아니고 상이 구간인 불연속함수'). 뛰어오른 뒤 다시 내려와 빈틈을 메울 수 있기 때문입니다. 상수함수는 연속이지만 상이 한 점이어서 사이트의 정의로 구간이 아니므로 (3)에서 따로 둡니다.

## 증명

:::idea
단조증가이면 $c$보다 왼쪽의 값은 모두 왼쪽 극한 이하이고, $c$ 이상의 점에서의 값은 모두 $f(c)$ 이상이다. 그래서 둘 사이의 수는 상에 없다.
:::

:::hint
(3)의 "연속이면 상이 구간"은 상의 두 값 사이의 수를 사잇값 정리로 얻는다.
:::

:::proof
"순서 성질 (n)", "절댓값 (n)"은 [[order-properties-of-reals]], [[absolute-value]]의 번호이고, "단조 극한 (n)"은 [[limits-of-monotone-functions]]의 번호이다.

**1의 증명.** (iii) [[limit-and-one-sided-limits|극한과 두 한쪽 극한]]의 (1)에 의해 $c$는 $S$의 집적점이 아니고, [[continuous-function]]의 (2)에 의해 $f$는 $c$에서 연속이다. (i), (ii)에서는 같은 항목의 (1)에 의해 $c$가 $S$의 집적점이다. 그 (5)에 의해 $f$가 $c$에서 연속인 것은 정확히, $c$가 집적점인 쪽마다 그쪽 극한이 $f(c)$일 때이다. 따라서 (ii)가 나온다. (i): 연속이면 두 한쪽 극한이 모두 $f(c)$이므로 같다. 거꾸로 $L^- = L^+$라 하자. $f$가 단조증가이면 단조 극한 (4)에 의해 $L^- \le f(c) \le L^+ = L^-$이고 순서 성질 (1)의 (ii)에 의해 두 극한은 $f(c)$와 같으므로 $f$는 연속이다. 단조감소이면 단조 극한 (4)에 의해 $L^+ \le f(c) \le L^-$이고 같은 결론이다.

**2의 증명.** $f$가 단조증가라 하자. $f(c)$는 $f(S_{<c})$의 상계이므로 단조 극한 (1)의 (i)에 의해 $L^- = \sup f(S_{<c})$이고, 단조 극한 (4)에 의해 $L^- \le f(c)$이다. $L^- < y < f(c)$라 하고 $x \in S$를 잡는다. $x < c$이면 $f(x) \in f(S_{<c})$이므로 $f(x) \le L^- < y$이고, $c \le x$이면 $c = x$이거나 단조증가에 의해 $f(c) \le f(x)$이므로 $y < f(c) \le f(x)$이다. 어느 경우든 순서 성질 (1)의 (i)에 의해 $f(x) \ne y$이므로 $y \notin f(S)$이다. 오른쪽은 단조 극한 (2)의 (i)에 의해 $L^+ = \inf f(S_{>c})$이고, $c < x$이면 $L^+ \le f(x)$, $x \le c$이면 $f(x) \le f(c)$로 같다. $f$가 단조감소이면 $-f$는 단조증가이고(순서 성질 (3)의 (iii)), $-f$의 한쪽 극한은 $-L^-$, $-L^+$이며([[one-sided-limit|한쪽 극한]]의 (5)의 (ii)를 $k = -1$에 쓴다), $y \in f(S)$인 것은 정확히 $-y \in (-f)(S)$일 때이다. 증가함수의 결과를 $-f$에 쓰고 순서 성질 (3)의 (iii)으로 부등호를 바꾼다.

**3의 증명.** (ii) [[continuous-function]]의 (4)에 의해 상수함수는 연속이고, 그 값을 $k$라 하면 $f(I) = \{k\}$는 서로 다른 두 원소를 갖지 않으므로 [[interval]]의 정의 (i)에 의해 구간이 아니다.

(i) **연속이면 상이 구간.** $f$가 상수함수가 아니므로 $f(x_1) \ne f(x_2)$인 $x_1, x_2 \in I$가 있고, $f(I)$는 서로 다른 두 원소를 갖는다. $y_1, y_2 \in f(I)$, $y_1 < y < y_2$라 하고 $y_1 = f(u)$, $y_2 = f(v)$인 $u, v \in I$를 잡는다. $y_1 \ne y_2$이므로 $u \ne v$이고, [[real-order-axioms]]의 (W1)에 의해 $u < v$이거나 $v < u$이다. 작은 쪽을 $p$, 큰 쪽을 $q$라 하면 [[interval]]의 (4)에 의해 $[p, q] \subseteq I$이고 $f$는 $[p, q]$에서 연속이다. [[intermediate-value-theorem|사잇값 정리]]의 (3)과 (1)에 의해 $f(w) = y$인 $w \in (p, q) \subseteq I$가 있다. 따라서 $y \in f(I)$이고, $f(I)$는 구간이다.

**상이 구간이면 연속.** 대우를 보인다. $f$가 어떤 $c \in I$에서 연속이 아니라 하자. (1)의 (iii)에 의해 $c$는 $I_{<c}$나 $I_{>c}$의 집적점이고, (1)의 (i), (ii)에 의해 집적점인 쪽 가운데 그쪽 극한이 $f(c)$와 다른 쪽이 있다. $f$가 단조증가이고 그쪽이 왼쪽이라 하자. $L^- \le f(c)$이고 $L^- \ne f(c)$이므로 $L^- < f(c)$이다. $I_{<c}$는 공집합이 아니므로 $x_1 \in I_{<c}$를 잡으면 $f(x_1) \le L^-$이다. $y = (L^- + f(c))2^{-1}$로 두면 순서 성질 (8)에 의해 $L^- < y < f(c)$이므로 $f(x_1) < y < f(c)$이다. $f(x_1)$과 $f(c)$는 $f(I)$의 원소이지만 (2)에 의해 $y \notin f(I)$이므로, [[interval]]의 정의 (ii)에 의해 $f(I)$는 구간이 아니다. 그쪽이 오른쪽이면 $f(c) < L^+$이고, $x_2 \in I_{>c}$에서 $L^+ \le f(x_2)$이며, $y = (f(c) + L^+)2^{-1}$이 $f(c) < y < f(x_2)$이고 $y \notin f(I)$이다. 단조감소이면 (2)의 감소판으로 같은 꼴의 $y$를 얻는다.

**4의 증명.** $I$는 서로 다른 두 원소 $x < x'$을 가지며([[interval]]의 정의 (i)과 (W1)), 순단조이면 $f(x) \ne f(x')$이므로 상수함수가 아니다. 순증가·순감소는 단조증가·단조감소이므로 (3)의 (i)이 성립한다. $\blacksquare$
:::

## 예시와 반례

:::example[$1$에서 뛰는 증가함수의 상]
$x < 1$이면 $f(x) = x$, $1 \le x$이면 $f(x) = x + 1$로 정한 $f : \mathbb{R} \to \mathbb{R}$는 단조증가입니다. [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (1)의 (i)과 (2)의 (i)에 의해 $1$에서의 왼쪽 극한은 $\sup\{x : x < 1\} = 1$, 오른쪽 극한은 $\inf\{x + 1 : 1 < x\} = 2 = f(1)$입니다($c < 1$이면 [[order-properties-of-reals|순서 성질]]의 (8)에 의해 $c < (c + 1)2^{-1} < 1$이므로 $c$는 상계가 아니고, 하한도 같은 꼴입니다). (1)의 (i)에 의해 $f$는 $1$에서 연속이 아니고, (2)에 의해 $1 < y < 2$인 $y$는 $f(\mathbb{R})$에 없습니다. 실제로 $f(\mathbb{R}) = \{y : y < 1\} \cup \{y : 2 \le y\}$이고, $0$과 $2$가 상에 있는데 $3/2$는 없으므로 상은 구간이 아닙니다.
:::

:::counterexample[단조가 아니고 상이 구간인 불연속함수]
$0 \le x \le 1$이면 $g(x) = x$, $1 < x \le 2$이면 $g(x) = x - 1$로 정한 $g : [0, 2] \to \mathbb{R}$를 생각합니다. $g([0, 1]) = [0, 1]$이고 $g((1, 2]) = (0, 1]$이므로 $g([0, 2]) = [0, 1]$은 구간입니다. 그러나 $g$는 $1$에서 연속이 아닙니다. $1 < x < 1 + \delta$이면 $g(x) = x - 1 < \delta$이므로, $\varepsilon = 2^{-1}$에 대하여 어떤 $\delta > 0$을 잡아도 $x = 1 + \min\{\delta, 1\}4^{-1}$에서 $|x - 1| < \delta$이고 $|g(x) - g(1)| = 1 - (x - 1) \ge 1 - 4^{-1} > 2^{-1}$입니다. $g(1) = 1 > g(3/2) = 2^{-1}$이고 $g(1/2) < g(1)$이므로 $g$는 단조가 아니고, (3)의 가정이 깨져 있습니다.
:::

## 확인 질문

:::check[$f : [0, 1] \to \mathbb{R}$가 단조증가이고 $f([0, 1]) = [0, 1]$이면 $f$는 연속인가?]
연속입니다. $f(0)$과 $f(1)$은 $[0, 1]$의 원소이고 상에 $0$과 $1$이 모두 있으므로 $f$는 상수함수가 아닙니다. 상 $[0, 1]$은 구간이므로 (3)의 (i)에 의해 $f$는 연속함수입니다.
:::

:::check[단조증가인 $f$가 $c$에서 왼쪽 극한과 오른쪽 극한이 모두 $f(c)$와 같지 않을 수 있는가?]
그럴 수 있습니다. 예시의 함수를 바꾸어 $f(1) = 3/2$로 두면($x < 1$에서 $x$, $1 < x$에서 $x + 1$) 여전히 단조증가이고, $1$에서 왼쪽 극한 $1$과 오른쪽 극한 $2$는 둘 다 $f(1) = 3/2$와 다릅니다. (2)의 두 문장이 모두 쓰여 $1 < y < 3/2$와 $3/2 < y < 2$인 $y$가 상에 없습니다.
:::
