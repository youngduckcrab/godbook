---
title: 더 긴 주기에서 나오는 주기 2
title_en: Period Two from Longer Periods
aliases: [주기 2의 존재, 주기 3 이상이면 주기 2가 있다, period two points of interval maps, longer periods imply period two]
kind: proposition
field: dynamical-systems
msc: ["37E05", "37E15"]
level: undergrad
summary: 구간에서 자기 자신으로 가는 연속함수에 주기가 3 이상인 점이 있으면 주기 2인 점이 있다. 주기 궤도에서 오른쪽으로 가는 마지막 점과 그다음 점 사이에서 시작해, 고정점 왼쪽에 놓이는 주기 2인 점을 직접 찾는다. 이때 얻는 점들의 자리와 부등식을 함께 진술한다.
requires: [set, subset, divisibility, real-number-arithmetic, order-properties-of-reals, upper-bound-and-supremum, interval, continuous-function, intermediate-value-theorem, finite-set, maximum-of-finite-set, iterates-of-a-map, periodic-point-of-a-map, interval-covering-lemma]
sources:
  - ref: du-sharkovsky-proofs
    loc: "3절 A non-directed graph proof of (a), (b) and (c), 둘째 문단 (p.4); 같은 절 Remarks (1) (p.5)"
    checked: original
    note: "출처의 (a)가 (1)이고 증명의 길이 같다. 점 v, b, z, y 의 이름도 출처를 따랐다. b 를 a₁ 다음의 점으로 잡는 것은 Remarks (1)이 말하는 두 가지 가운데 첫째이다. 출처는 v 를 [a₁, b] 에서 f(v) = b 인 점 가운데 아무것으로 두고, 이 항목은 그 가운데 첫 점으로 둔다. f²(v) < v 의 등호가 빠지는 까닭과 [y, v] 에서 f(x) > z 인 까닭은 출처에 적혀 있지 않아 이 항목이 채웠다."
  - ref: ruette-chaos-on-the-interval
    loc: "3.3.2소절 Proof of Sharkovsky's Theorem, (3.8) (p.45); 3.2절 첫 문단 (p.36)과 끝의 Remarks on graph maps (p.41); Example 3.22 (pp.48–49)"
    checked: original
    note: "출처의 (3.8)이 (1)이다. 출처는 주기 궤도의 유향그래프에서 짧은 순환을 찾아 증명한다. 예시 '1 → 3 → 2 → 4 → 1 인 꺾은선'의 함수는 출처 Example 3.22 의 square root 구성을 [0, 1] 위의 1 − x 에 δ = 1 로 쓴 함수의 좌우와 위아래를 함께 뒤집고 1 만큼 옮긴 것이다. 원의 1/n 바퀴 회전에서 모든 점이 주기 n 이라는 것은 출처 p.41 에도 있다. 반례 '주기 2에서 거꾸로 가기'의 함수 1 − x 는 출처 p.36 에도 다른 물음의 예로 나온다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
proof: full
---

:::statement
반복 $f^n$과 구간 사상은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이고, 주기 $n$인 점과 주기 궤도는 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 것이다(주기는 가장 작은 주기이다). $I$가 [[interval|구간]]이고 $f : I \to I$가 연속함수이며, $n \ge 3$이고 $P$가 $f$의 주기 $n$인 주기 궤도라 하자. $P$는 원소가 $n$개인 유한집합이므로 $\min P$와 $\max P$가 있다.

1. (주기 $2$) $f$는 주기 $2$인 점을 갖는다.
2. (주기 $2$인 점의 자리) $b \in P$와 실수 $y$, $v$, $z$가 있어
   $$
   \min P < y < v < z < b
   $$
   이고 다음이 모두 성립한다.
   - (i) $f(v) = b$이고 $f(z) = z$이다.
   - (ii) $f^2(v) = f(b) < v$이다.
   - (iii) $f^2(y) = y$이고 $f(y) > z$이며, $y$는 $f$의 주기 $2$인 점이다.
   - (iv) $y < x \le v$인 모든 $x$에서 $f^2(x) < x$이다.
   - (v) $y \le x \le v$인 모든 $x$에서 $f(x) > z$이다.
:::

:::english
Let $I$ be an interval, $f : I \to I$ continuous, $n \ge 3$, and let $P$ be a periodic orbit of (least) period $n$. (1) $f$ has a point of period $2$. (2) More precisely, there are $b \in P$ and real numbers $y, v, z$ with $\min P < y < v < z < b$ such that (i) $f(v) = b$ and $f(z) = z$; (ii) $f^2(v) = f(b) < v$; (iii) $f^2(y) = y$, $f(y) > z$, and $y$ has least period $2$; (iv) $f^2(x) < x$ for $y < x \le v$; (v) $f(x) > z$ for $y \le x \le v$.
:::

## 직관

주기 궤도의 점들을 크기순으로 늘어놓으면, 가장 왼쪽 점은 오른쪽으로 가고 가장 오른쪽 점은 왼쪽으로 갑니다. 그러니 오른쪽으로 가는 마지막 점 $a_1$과 바로 다음 점 $b$ 사이에서 방향이 바뀝니다. $f$의 그래프는 여기서 대각선을 위에서 아래로 가로지르고, 가로지르는 곳이 고정점 $z$입니다.

두 걸음을 한 걸음으로 보고 $f^2(x)$와 $x$를 견주어 봅시다. 궤도의 가장 왼쪽 점에서는 두 걸음 뒤에 오른쪽에 있습니다. 가장 왼쪽 점보다 왼쪽에 있는 궤도의 점은 없고, 주기가 $3$ 이상이라 두 걸음으로는 제자리에 못 오기 때문입니다. 반면 $z$의 조금 왼쪽에 있는 점 $v$에서는 두 걸음 뒤에 왼쪽에 있습니다. $v$는 한 걸음에 $b$로 가고, $b$는 $a_1$이나 그 왼쪽으로 가기 때문입니다. 부호가 바뀌었으니 그 사이에 $f^2(y) = y$인 $y$가 있습니다.

남은 걱정은 $y$가 그저 고정점일 수 있다는 것입니다. 그래서 $v$에 가장 가까운 $y$, 곧 마지막 해를 고릅니다. $y$에서 $v$까지 $f$의 값은 줄곧 $z$보다 큽니다. 만약 $z$와 같아지는 점이 있다면 그 점은 두 걸음 뒤에도 $z$에 있으므로 오른쪽으로 간 셈인데, $y$와 $v$ 사이의 점은 두 걸음 뒤에 오른쪽으로 갈 수 없습니다. 따라서 $f(y)$는 $z$의 오른쪽, $y$는 $z$의 왼쪽에 있어 둘은 다른 점입니다.

(2)는 증명에서 얻은 점들의 배치를 적어 둔 것입니다. 홀수인 주기에서 더 긴 주기를 찾는 [[odd-periods-force-longer-periods|다음 항목]]이 이 배치에서 출발합니다.

## 증명

:::idea
$a_1 = \max\{x \in P : f(x) > x\}$, $b$를 $P$에서 $a_1$ 바로 다음 점으로 두고, $v$, $z$, $y$를 차례로 첫 해, 첫 고정점, $f^2$의 마지막 고정점으로 잡는다.
:::

:::hint
$f(b) \le a_1$이고 $f(a_1) \ge b$임을 보이고, $[a_1, b]$에서 $f(x) = b$인 첫 점을 $v$라 하라.
:::

:::hint
$f^2(\min P) > \min P$이고 $f^2(v) < v$이다. $[\min P, v]$에서 $f^2(x) = x$인 마지막 점은 어떤 점인가?
:::

:::proof
[[interval-covering-lemma|구간의 덮음 보조정리]]를 "덮음 보조정리"라 부른다. $P$의 모든 점은 주기 $n$인 점이고([[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 (2)) $n \ge 3$이므로, $x \in P$이면 $f(x) \ne x$이고 $f^2(x) \ne x$이다. 앞으로 나오는 닫힌구간은 모두 $\min P$와 $\max P$ 사이에 있으므로 $I$에 포함된다. (2)를 보인다. (1)은 (2)의 (iii)에서 나온다.

**1단계: $a_1$과 $b$.** $P_+ = \{x \in P : f(x) > x\}$라 하자. $f(\min P) \in P$이고 $f(\min P) \ne \min P$이므로 $\min P \in P_+$이다. $f(\max P) \le \max P$이므로 $\max P \notin P_+$이다. $P_+$는 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값]]의 (1)에 의해 $a_1 = \max P_+$가 있고 $a_1 < \max P$이다. $\{x \in P : a_1 < x\}$도 공집합이 아닌 유한집합이므로 최솟값 $b$가 있다. $a_1 < b$이고, $a_1$과 $b$ 사이에는 $P$의 점이 없다.

$b > a_1$이므로 $b \notin P_+$이고 $f(b) \ne b$이므로 $f(b) < b$이다. $f(b) \in P$이므로 $f(b) \le a_1$이다. $a_1 \in P_+$이므로 $f(a_1) > a_1$이고, $f(a_1) \in P$이므로 $f(a_1) \ge b$이다.

**2단계: $v$.** $[a_1, b]$에서 $f(b) < b \le f(a_1)$이므로 [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $f(x) = b$인 $x \in [a_1, b]$가 있고, 덮음 보조정리의 (1)에 의해 그런 $x$ 가운데 가장 작은 것 $v$가 있다. $f(b) \ne b$이므로 $v < b$이다. $f^2(v) = f(b) \le a_1 \le v$이다. $f^2(v) = v$라면 $v = a_1$이고 $f(b) = a_1$이므로 $f^2(a_1) = f(b) = a_1$인데, $a_1 \in P$이므로 모순이다. 따라서 $f^2(v) = f(b) < v$이다.

**3단계: $z$.** $[v, b]$에서 $f(v) - v = b - v > 0$이고 $f(b) - b < 0$이므로, 덮음 보조정리의 (3)에 의해 $f(x) = x$인 가장 작은 $x \in [v, b]$가 있다. 이것을 $z$라 하면 $v < z < b$이다.

**4단계: $y$.** $f^2(\min P) \in P$이고 $f^2(\min P) \ne \min P$이므로 $f^2(\min P) > \min P$이다. 2단계에서 $f^2(v) < v$이므로 $v \ne \min P$이고, $\min P \le a_1 \le v$이므로 $\min P < v$이다. $f^2$은 연속이므로([[iterates-of-a-map|함수의 반복과 궤도]]의 (3)) $[\min P, v]$에서 $f^2$에 덮음 보조정리의 (3)을 쓰면, $f^2(x) = x$인 가장 큰 $x \in [\min P, v]$가 있다. 이것을 $y$라 하면 $\min P < y < v$이고, $y < x \le v$에서 $f^2(x) - x$의 부호는 $f^2(v) - v$의 부호와 같으므로 $f^2(x) < x$이다. 이것이 (iv)이다.

**5단계: $[y, v]$에서 $f(x) > z$.** $f(v) = b > z$이다. $f(x) \le z$인 $x \in [y, v]$가 있다고 하자. 그러면 $f(x') = z$인 $x' \in [y, v]$가 있다($f(x) = z$이면 $x' = x$이고, $f(x) < z$이면 $x < v$이므로 $[x, v]$에서 사잇값 정리를 쓴다). $f^2(x') = f(z) = z$이고 $x' \le v < z$이므로 $f^2(x') > x'$이다. 그런데 $x' = y$이면 $f^2(x') = x'$이고 $y < x' \le v$이면 4단계에 의해 $f^2(x') < x'$이므로 모순이다. 이것이 (v)이다.

**6단계: $y$의 주기.** (v)에 의해 $f(y) > z > v > y$이므로 $f(y) \ne y$이다. $f^2(y) = y$이므로 $y$의 가장 작은 주기는 $2$의 약수이고([[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 (1)) $1$이 아니다. 따라서 $y$는 주기 $2$인 점이다.
:::

## 예시와 반례

:::example[1 → 3 → 2 → 4 → 1 인 꺾은선]
$[1, 4]$에서 $f(1) = 3$, $f(2) = 4$, $f(3) = 2$, $f(4) = 1$이고 이웃한 정수 사이에서 일차식인 연속함수 $f$를 봅시다. 식으로 쓰면
$$
f(x) = \begin{cases} x + 2 & (1 \le x \le 2) \\ 8 - 2x & (2 \le x \le 3) \\ 5 - x & (3 \le x \le 4) \end{cases}
$$
입니다. $P = \{1, 2, 3, 4\}$는 주기 $4$인 주기 궤도입니다. 증명을 따라가면 다음과 같습니다.

- 오른쪽으로 가는 점은 $1$과 $2$이므로 $a_1 = 2$, $b = 3$입니다.
- $8 - 2v = 3$에서 $v = \frac52$이고, $8 - 2z = z$에서 $z = \frac83$입니다. $f^2(v) = f(3) = 2 < v$입니다.
- $1 \le x \le 2$에서 $f^2(x) = 5 - (x + 2) = 3 - x$이고, $2 \le x \le \frac52$에서 $f^2(x) = 5 - (8 - 2x) = 2x - 3 < x$입니다. 그래서 $y = \frac32$입니다.

실제로 $\frac32 \to \frac72 \to \frac32$입니다.
:::

:::counterexample[원을 4분의 1바퀴 돌리기]
원을 $\frac14$바퀴 돌리는 함수는 연속이고 모든 점이 주기 $4$이지만, 주기 $2$인 점은 없습니다. 원에는 "가장 왼쪽 점"과 "오른쪽으로 가는 마지막 점"이 없어 증명의 첫 단계를 시작할 수 없습니다.
:::

:::counterexample[주기 2에서 거꾸로 가기]
주기 $2$인 점이 있다고 해서 더 긴 주기가 있는 것은 아닙니다. $[0, 1]$의 $f(x) = 1 - x$에서는 $f^2$이 항등함수이므로, $\frac12$을 뺀 모든 점이 주기 $2$이고 그보다 긴 주기는 없습니다.
:::

## 확인 질문

:::check[n = 2 에서 멈추는 단계]
$P$가 주기 $2$인 주기 궤도이면 증명의 어느 단계가 처음으로 깨질까요?

---

2단계의 끝입니다. $P = \{a_1, b\}$이면 $f(a_1) = b$, $f(b) = a_1$이므로 $f(x) = b$인 첫 점은 $v = a_1$이고 $f^2(v) = v$입니다. $f^2(v) < v$를 얻으려면 $P$의 점이 두 걸음 만에 돌아오지 않아야 합니다. 물론 이때는 $P$ 자신이 주기 $2$인 주기 궤도이므로 (1)의 결론은 따로 증명할 필요가 없습니다.
:::

:::check[꺾은선에서 주기 3 찾기]
위 예시의 꺾은선 함수에 주기 $3$인 점이 있을까요? $[1, 2]$와 $[3, 4]$가 서로를 어떻게 보내는지 보세요.

---

없습니다. $f$는 $[1, 2]$를 $[3, 4]$로, $[3, 4]$를 $[1, 2]$로 보냅니다. 그래서 이 두 구간에 한 번 들어간 점의 주기는 짝수입니다. 주기점의 궤도가 두 구간에 전혀 들어가지 않는다면 모든 점이 $(2, 3)$에 있고, 거기서 $f(x) - \frac83 = -2\left(x - \frac83\right)$이므로 한 걸음마다 $\frac83$까지의 거리가 두 배가 됩니다. 궤도가 유한집합이려면 $x = \frac83$이어야 하고, 이것은 고정점입니다. 따라서 주기 $4$인 점은 주기 $3$을 끌고 오지 않습니다.
:::
