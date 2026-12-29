---
title: 선분 위의 격자점
title_en: Lattice Points on a Segment
aliases: [격자점, 여러 정수의 최대공약수, 선분의 격자 길이, lattice points on a segment, lattice length, greatest common divisor of several integers]
kind: lemma
field: number-theory
msc: ["11A05", "11H06"]
level: undergrad
summary: "두 격자점 a ≠ b 를 잇는 선분 위의 격자점은 정확히 g + 1 개이고 선분을 g 등분한다. 여기서 g 는 b − a 의 좌표 전체의 최대공약수이다. 0 이 아닌 정수점의 좌표 전체의 최대공약수도 함께 정한다."
proof: full
requires: [function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, divisibility, greatest-common-divisor, prime-number, well-ordering-principle, even-and-odd, floor-function, real-number-arithmetic, order-properties-of-reals, absolute-value, real-function-space, convex-set]
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.4절 Counting lattice points: Ehrhart theory, 격자 다포체의 정규화한 부피를 정하는 문단과 그 뒤의 예 (p.90)"
    checked: original
    note: "출처는 점 (1, 1) 과 (4, 7) 을 잇는 선분의 정규화한 부피, 곧 격자 길이(lattice length)가 3 이라고 적고, (4, 7) − (1, 1) = 3(1, 2) 임을 까닭으로 든다. 이 항목의 g 가 그 격자 길이이다. 출처는 이 예만 들고, 이 항목은 격자점의 개수를 (1)과 (2)에서 증명한다. 예시 '공간의 선분'은 이 예와 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$d$는 자연수이고 $\mathbb{R}^d$는 [[real-function-space|실숫값 함수의 공간]]의 것이다. $c \in \mathbb{R}^d$의 $k$에서의 값을 $c_k$로 쓴다. 값이 모두 정수인 $\mathbb{R}^d$의 점을 **격자점**(lattice point)이라 하고, 그 전체의 집합을 $\mathbb{Z}^d$로 쓴다. 두 점을 잇는 선분은 [[convex-set|볼록집합]]의 것이고, 약수와 $e \mid m$은 [[divisibility|나누어떨어짐]]의 것이다.

**좌표 전체의 최대공약수.** $c \in \mathbb{Z}^d$이고 $c \ne 0$이라 하자. 모든 $k \in \{1, \dots, d\}$에서 $e \mid c_k$인 정수 $e$ 가운데 가장 큰 것을 $\gcd(c_1, \dots, c_d)$로 쓴다. 아래 (1)에 의해 이 정수는 있다. $d = 2$이면 이것은 [[greatest-common-divisor|최대공약수]]의 $\gcd(c_1, c_2)$이고, $d = 1$이면 $|c_1|$이다.

다음이 성립한다.

1. (최대공약수) $c \in \mathbb{Z}^d$이고 $c \ne 0$이면 $g = \gcd(c_1, \dots, c_d)$가 있고 자연수이다. 또 다음이 성립한다.
   - (i) 정수 $e$가 모든 $k$에서 $e \mid c_k$인 것은 정확히 $e \mid g$일 때이다.
   - (ii) 실수 $t$에 대하여 $tc \in \mathbb{Z}^d$인 것은 정확히 $tg$가 정수일 때이다.
   - (iii) $n$이 자연수이면 $nc$의 좌표 전체의 최대공약수는 $ng$이다.
2. (선분 위의 격자점) $a, b \in \mathbb{Z}^d$이고 $a \ne b$라 하자. $b - a$의 좌표 전체의 최대공약수를 $g$라 하면, $a$와 $b$를 잇는 선분 위의 격자점은 정확히
   $$
   a + \frac{k}{g}(b - a) \qquad (k = 0, 1, \dots, g)
   $$
   이고, 이 점들은 서로 다르다. 따라서 이 선분 위의 격자점은 $g + 1$개이고, 그 가운데 $b$가 아닌 것은 $g$개이다. 격자점이 두 끝점 $a$, $b$뿐인 것은 정확히 $g = 1$일 때이다.
3. (늘린 선분) (2)에서 $n$이 자연수이면, $na$와 $nb$를 잇는 선분 위의 격자점은 $ng + 1$개이다.
:::

:::english
Let $d$ be a natural number and let $\mathbb{R}^d$ be as in the entry on spaces of real-valued functions. Write $c_k$ for the value of $c \in \mathbb{R}^d$ at $k$. A point of $\mathbb{R}^d$ all of whose values are integers is called a **lattice point**, and the set of all of them is written $\mathbb{Z}^d$. The segment joining two points is as in the entry on convex sets, and divisors and $e \mid m$ are as in the entry on divisibility.

**Greatest common divisor of all coordinates.** Let $c \in \mathbb{Z}^d$ with $c \ne 0$. Among the integers $e$ with $e \mid c_k$ for every $k \in \{1, \dots, d\}$, the greatest one is written $\gcd(c_1, \dots, c_d)$. It exists by (1) below. For $d = 2$ it is the $\gcd(c_1, c_2)$ of the entry on the greatest common divisor, and for $d = 1$ it is $|c_1|$.

The following hold.

1. (Greatest common divisor) If $c \in \mathbb{Z}^d$ and $c \ne 0$, then $g = \gcd(c_1, \dots, c_d)$ exists and is a natural number. Moreover:
   - (i) an integer $e$ satisfies $e \mid c_k$ for every $k$ exactly when $e \mid g$;
   - (ii) for a real number $t$, $tc \in \mathbb{Z}^d$ exactly when $tg$ is an integer;
   - (iii) if $n$ is a natural number, the greatest common divisor of all coordinates of $nc$ is $ng$.
2. (Lattice points on a segment) Let $a, b \in \mathbb{Z}^d$ with $a \ne b$, and let $g$ be the greatest common divisor of all coordinates of $b - a$. The lattice points on the segment joining $a$ and $b$ are exactly
   $$
   a + \frac{k}{g}(b - a) \qquad (k = 0, 1, \dots, g),
   $$
   and these points are distinct. Hence there are $g + 1$ lattice points on this segment, and $g$ of them are different from $b$. The two endpoints $a$, $b$ are the only lattice points exactly when $g = 1$.
3. (Dilated segments) In (2), if $n$ is a natural number, there are $ng + 1$ lattice points on the segment joining $na$ and $nb$.
:::

## 직관

모눈종이의 한 교점에서 다른 교점까지 곧은 실을 팽팽하게 당겼다고 합시다. 실이 중간에 지나는 교점들은 실을 같은 길이로 나눕니다. 처음 만난 교점까지의 걸음을 그대로 되풀이하면 다음 교점이 나오기 때문입니다. 걸음의 수가 (2)의 $g$이고, 교점의 수는 양 끝을 모두 세므로 하나 더 많은 $g + 1$입니다.

걸음의 수가 최대공약수인 까닭은 이렇습니다. 가로로 $6$, 세로로 $9$만큼 가는 길을 같은 걸음 $g$번으로 나누고 걸음마다 교점을 밟으려면 $g$가 $6$과 $9$를 함께 나누어야 합니다. 걸음을 가장 잘게 나눈 것이 최대공약수 $3$이고, 한 걸음은 가로 $2$, 세로 $3$입니다.

(1)의 (ii)는 이것을 한꺼번에 말합니다. 벡터 $c$를 $t$배 하여 다시 정수점이 되는 $t$는 $\frac{1}{g}$의 정수배뿐입니다.

## 증명

:::idea
$tc \in \mathbb{Z}^d$인 실수 $t$ 전체는 가장 작은 양수 $t_0$의 정수배 전체이다. $1$이 여기에 들므로 $t_0 = \frac{1}{g}$이고, 이 $g$가 최대공약수이다.
:::

:::hint
$tc \in \mathbb{Z}^d$인 양수 $t$에 $0$이 아닌 좌표의 절댓값을 곱하면 자연수가 됩니다. 정렬 원리를 쓸 수 있습니다.
:::

:::hint
$t$에서 $t_0$의 정수배를 빼서 $0$ 이상 $t_0$ 미만으로 만들어 보십시오.
:::

:::proof
정수의 합·차·곱이 정수라는 것([[even-and-odd]]에서 받아들임)과 양의 정수는 $1$ 이상이라는 것([[prime-number|소수]]의 (Z1))을 쓴다. 정수의 순서와 실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 같게 읽는다.

**1의 증명.** $M = \{t \in \mathbb{R} : tc \in \mathbb{Z}^d\}$라 하자. $c \in \mathbb{Z}^d$이므로 $1 \in M$이다. $t, u \in M$이고 $q$가 정수이면 $(t - qu)c = tc - q(uc) \in \mathbb{Z}^d$이므로 $t - qu \in M$이다.

$c \ne 0$이므로 $c_j \ne 0$인 $j$가 있다. 그런 $j$ 가운데 가장 작은 것을 잡는다. $t \in M$이고 $t > 0$이면 $tc_j$는 $0$이 아닌 정수이므로 $t|c_j| = |tc_j|$는 자연수이다. $1 \in M$이므로 자연수의 집합 $\{t|c_j| : t \in M,\ t > 0\}$은 공집합이 아니고, [[well-ordering-principle|정렬 원리]]에 의해 최소 원소를 갖는다. $|c_j| > 0$이므로 이것을 $|c_j|$로 나눈 수 $t_0$은 $M$의 양수 가운데 가장 작다.

$t \in M$이라 하고 $q = \lfloor t/t_0 \rfloor$로 두자. [[floor-function|바닥 함수]]의 (3)에 의해 $0 \le t/t_0 - q < 1$이므로 $0 \le t - qt_0 < t_0$이다. $t - qt_0 \in M$이고 $t_0$은 $M$의 가장 작은 양수이므로 $t - qt_0 = 0$이다. 따라서 $M$의 원소는 모두 $t_0$의 정수배이다. 거꾸로 $0 \in M$이므로 정수 $q$마다 $qt_0 = 0 - (-q)t_0 \in M$이다.

$1 \in M$이므로 $1 = g t_0$인 정수 $g$가 있고, $t_0 > 0$이므로 $g > 0$이다. 곧 $g$는 자연수이고 $t_0 = \frac{1}{g}$이다. 그러면 $t \in M$인 것은 정확히 $t = \frac{q}{g}$인 정수 $q$가 있을 때, 곧 $tg$가 정수일 때이다. 이제 이 $g$가 모든 $c_k$를 나누는 정수 가운데 가장 큰 것임을 보이면 (ii)가 증명된다.

$\frac{1}{g} \in M$이므로 모든 $k$에서 $\frac{c_k}{g}$는 정수이고 $g \mid c_k$이다. 따라서 $e \mid g$이면 모든 $k$에서 $e \mid c_k$이다. 거꾸로 정수 $e$가 모든 $k$에서 $e \mid c_k$라 하자. $c_j \ne 0$이므로 $e \ne 0$이고, 모든 $k$에서 $\frac{c_k}{e}$가 정수이므로 $\frac{1}{e} \in M$이다. 따라서 $\frac{g}{e}$는 정수이고 $e \mid g$이다. 이것으로 (i)의 두 방향이 이 $g$에서 성립한다.

$e \mid g$라 하고 $g = ef$($f$는 정수)로 쓰자. $e > 0$이면 $f > 0$이므로 $f \ge 1$이고 $g = ef \ge e$이다. $e \le 0$이면 $e < g$이다. 따라서 모든 $c_k$를 나누는 정수는 모두 $g$ 이하이고, $g$ 자신도 그런 정수이다. 곧 $g = \gcd(c_1, \dots, c_d)$이다. $d = 2$일 때 이 정의는 최대공약수의 정의와 같은 문장이다. $d = 1$이면 $|c_1|$은 $c_1$을 나누는 자연수이므로 (i)에 의해 $g = |c_1| f$인 정수 $f$가 있고, $g \mid c_1$이므로 $|c_1| = g f'$인 정수 $f'$이 있다. $f$와 $f'$은 양수이고 $ff' = 1$이므로 둘 다 $1$이고 $g = |c_1|$이다.

(iii) $nc \in \mathbb{Z}^d$이고 $nc \ne 0$이다. 그 좌표 전체의 최대공약수를 $g'$이라 하자. 실수 $t$에 대하여 $t(nc) = (tn)c$이므로, (ii)를 $nc$와 $c$에 쓰면 $tg'$이 정수인 것은 정확히 $tng$가 정수일 때이다. $t = \frac{1}{g'}$과 $t = \frac{1}{ng}$을 넣으면 $\frac{ng}{g'}$과 그 역수 $\frac{g'}{ng}$이 모두 정수이다. 둘은 양수이므로 $1$ 이상이고, 곱이 $1$이므로 둘 다 $1$이다. 따라서 $g' = ng$이다.

**2의 증명.** $c = b - a$로 두면 $c \in \mathbb{Z}^d$이고 $c \ne 0$이다. 선분의 점은 $0 \le t \le 1$인 실수 $t$로 $(1 - t)a + tb = a + tc$로 쓰인다. $a \in \mathbb{Z}^d$이므로 $a + tc \in \mathbb{Z}^d$인 것은 정확히 $tc \in \mathbb{Z}^d$일 때이고, (1)의 (ii)에 의해 정확히 $k = tg$가 정수일 때이다. $g > 0$이므로 $0 \le t \le 1$은 $0 \le k \le g$와 같다. 따라서 격자점은 정확히 진술의 점들이다. $c \ne 0$이므로 $\frac{k}{g}c = \frac{k'}{g}c$이면 $k = k'$이고, 점들은 서로 다르다.

$i \in \{1, \dots, g + 1\}$을 $a + \frac{i - 1}{g}c$로 보내는 함수는 $\{1, \dots, g + 1\}$에서 격자점 전체의 집합으로의 전단사이므로 격자점은 $g + 1$개이다([[finite-set]]). $k = g$인 점이 $b$이므로 이 함수를 $\{1, \dots, g\}$로 제한하면 $b$가 아닌 격자점 전체로의 전단사이고, 그 수는 $g$이다. $a$와 $b$는 서로 다른 격자점이므로 격자점이 $a$, $b$뿐인 것은 정확히 $g + 1 = 2$일 때이다([[number-of-elements-is-unique]]).

**3의 증명.** $n > 0$이므로 $na \ne nb$이고 $nb - na = n(b - a)$이다. (1)의 (iii)에 의해 이 점의 좌표 전체의 최대공약수는 $ng$이므로 (2)에서 나온다.
:::

## 예시와 반례

:::example[공간의 선분]
$a = (-2, 1, 0)$, $b = (4, 10, 3)$이면 $b - a = (6, 9, 3)$이고 세 수를 함께 나누는 가장 큰 정수는 $3$입니다. 한 걸음은 $\frac{1}{3}(b - a) = (2, 3, 1)$이고, 선분 위의 격자점은
$$
\begin{gathered}
(-2, 1, 0), \quad (0, 4, 1), \\
(2, 7, 2), \quad (4, 10, 3)
\end{gathered}
$$
의 네 개입니다.
:::

:::example[삼각형의 둘레에 있는 격자점]
세 꼭짓점이 $(0, 0)$, $(6, 0)$, $(0, 4)$인 삼각형의 둘레를 한 바퀴 돌며 격자점을 셉시다. 변마다 도착하는 끝점을 빼고 세면 꼭짓점이 꼭 한 번씩 세어집니다. (2)에 의해 세 변에서 세는 수는 $\gcd(6, 0) = 6$, $\gcd(-6, 4) = 2$, $\gcd(0, -4) = 4$이므로 둘레의 격자점은 $6 + 2 + 4 = 12$개입니다.
:::

:::counterexample[끝점이 격자점이 아닌 선분]
$\left(\frac{1}{2}, 0\right)$과 $\left(\frac{5}{2}, 0\right)$을 잇는 선분은 $(0, 0)$과 $(2, 0)$을 잇는 선분을 평행이동한 것입니다. 뒤의 선분에는 격자점이 $\gcd(2, 0) + 1 = 3$개 있지만, 앞의 선분에는 $(1, 0)$과 $(2, 0)$의 두 개뿐입니다. 두 끝점의 차가 정수점이라는 것만으로는 (2)의 개수가 나오지 않습니다.
:::

## 확인 질문

:::check[$(3, -1)$과 $(3, -8)$을 잇는 선분 위의 격자점은 몇 개인가요?]
차는 $(0, -7)$입니다. $0$은 모든 정수의 배수이므로 두 좌표를 함께 나누는 가장 큰 정수는 $7$이고, (2)에 의해 격자점은 $8$개입니다. 실제로 $(3, -1), (3, -2), \dots, (3, -8)$입니다.
:::

:::check[두 끝점 말고는 격자점이 없는 선분을 $5$배로 늘리면 격자점은 몇 개인가요?]
(2)에 의해 $g = 1$이고, (3)에 의해 $5 \cdot 1 + 1 = 6$개입니다.
:::
