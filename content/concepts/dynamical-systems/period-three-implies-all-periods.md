---
title: 주기 3이 있으면 모든 주기가 있다
title_en: Period Three Implies All Periods
aliases: [주기 3 정리, 리–요크 정리의 주기 부분, 주기 3, period three theorem, period three implies all periods, period three implies chaos]
kind: theorem
field: dynamical-systems
msc: ["37E05", "37E15", "26A18"]
level: undergrad
summary: 구간에서 자기 자신으로 가는 연속함수에 주기 3인 점이 하나라도 있으면 모든 자연수 n 에 대하여 주기 n인 점이 있다. 세 번 반복한 점이 처음 자리나 그 너머로 되돌아온다는 부등식만으로도 같은 결론이 나온다는 것을, 두 구간을 정해진 차례로 지나는 점을 찾아 증명한다.
requires: [set, subset, image-and-preimage, even-and-odd, divisibility, real-number-arithmetic, order-properties-of-reals, interval, continuous-function, intermediate-value-theorem, iterates-of-a-map, periodic-point-of-a-map, logistic-map, interval-covering-lemma]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "11.2절 Sarkovskii's theorem, Lemma 11.1 과 그 증명 (pp.294–295), (11.7) 과 그 아래 문단 (p.295)"
    checked: original
    note: "출처 Lemma 11.1 이 (2)이고, [a, b] 와 [b, c] 를 I₀, I₁ 로 두어 I₁ 에 머물다가 (n − 1)번째 걸음에 I₀ 을 지나는 점을 찾는 증명도 같다. 출처는 주기 3인 궤도에서 바로 시작하고, 이 항목은 부등식 f³(a) ≤ a < f(a) < f²(a) 만 가정한 (1)을 먼저 증명한다. 출처의 'prime period' 가 이 사이트의 가장 작은 주기이다. (3)과 관련해 출처 p.295 는 로지스틱 사상이 μ ≥ 1 + 2√2 ≈ 3.828 에서 모든 주기의 궤도를 갖는다고 컴퓨터 대수 계산을 근거로 적는다. (3)의 μ = 3.9 는 이 범위에 들고, 이 항목은 (1)의 부등식을 손으로 확인해 얻는다."
  - ref: du-sharkovsky-proofs
    loc: "2절 Preliminary results, Lemma 6 (p.4)"
    checked: original
    note: "출처 Lemma 6 은 고정점 z 와 점 c 가 f(c) < c < z ≤ f^k(c) 를 만족할 때 모든 주기가 있다는 다른 꼴의 판정이다. 이 항목은 이 판정을 쓰지 않는다."
  - ref: ruette-chaos-on-the-interval
    loc: "3.3절 Sharkovsky's Theorem, Sharkovsky's order and type, Theorem 3.13 아래의 문단과 3.2절 끝의 Remarks on graph maps (p.41), Example 3.21 과 Figure 4 (p.47)"
    checked: original
    note: "출처는 주기 3 이면 모든 주기가 있다는 것을 리와 요크가 샤르콥스키의 결과를 모르는 채 다시 증명했다고 적는다. 예시 '세 점을 잇는 꺾은선'의 함수는 출처 Example 3.21 의 n = 1 인 함수(0 → 2 → 1 → 0)의 좌우와 위아래를 함께 뒤집고 1 만큼 옮긴 것이다. '원을 3분의 1바퀴 돌리기'처럼 원의 1/n 바퀴 회전에서 모든 점이 주기 n 이라는 것은 출처 p.41 에도 있다."
  - ref: dionne-numerical-analysis
    loc: "부록 Logistic Map, discrete_dyn.tex:630–647"
    checked: original
    note: "출처는 μ = 3.839… 에서 로지스틱 사상의 주기 3 인 궤도의 수치를 주고, 샤르콥스키 정리에 의해 모든 주기의 궤도가 있다고 적는다. (3)과 같은 결론을 다른 μ 에서 말한 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
proof: full
---

:::statement
반복 $f^n$과 구간 사상은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이고, 주기 $n$인 점은 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 것, 곧 가장 작은 주기가 정확히 $n$인 점이다. $I$가 [[interval|구간]]이고(닫힌구간이 아니어도 된다) $f : I \to I$가 연속함수라 하자.

1. (되돌아오는 부등식) $a \in I$가
   $$
   \begin{gathered}
   f^3(a) \le a < f(a) < f^2(a) \\
   \text{또는} \\
   f^3(a) \ge a > f(a) > f^2(a)
   \end{gathered}
   $$
   를 만족하면, 모든 자연수 $n$에 대하여 $f$는 주기 $n$인 점을 갖는다.
2. (주기 $3$) $f$가 주기 $3$인 점을 가지면, 모든 자연수 $n$에 대하여 $f$는 주기 $n$인 점을 갖는다.
3. (예) [[logistic-map|로지스틱 사상]] $\operatorname{lgs}_{39/10} : [0, 1] \to [0, 1]$은 모든 자연수 $n$에 대하여 주기 $n$인 점을 갖는다.
:::

:::english
Let $I$ be an interval and $f : I \to I$ continuous. "A point of period $n$" means a point of least period exactly $n$. (1) If some $a \in I$ satisfies $f^3(a) \le a < f(a) < f^2(a)$, or $f^3(a) \ge a > f(a) > f^2(a)$, then $f$ has a point of period $n$ for every $n \in \mathbb{N}$. (2) If $f$ has a point of period $3$, then $f$ has a point of period $n$ for every $n \in \mathbb{N}$. (3) The logistic map $\operatorname{lgs}_{39/10}$ on $[0, 1]$ has points of every period.
:::

## 직관

세 점 $a < b < c$가 $a \to b \to c \to a$로 돈다고 합시다. 왼쪽 토막 $[a, b]$는 $f$를 거치면 양 끝이 $b$와 $c$로 가므로 오른쪽 토막 $[b, c]$를 덮습니다. 오른쪽 토막은 양 끝이 $c$와 $a$로 가므로 두 토막을 모두 덮습니다. 그래서 오른쪽 토막에 있는 점은 다음 걸음에 오른쪽에 남을지 왼쪽으로 갈지를 고를 수 있고, 왼쪽에 간 점은 오른쪽으로 돌아올 수 있습니다.

이 규칙만 지키면 어떤 차례표든 따라가는 점이 있다는 것이 [[interval-covering-lemma|구간의 덮음 보조정리]]입니다. 주기 $n$을 만들려면 "오른쪽에 $n - 1$번, 왼쪽에 한 번"이라는 차례표를 씁니다. $n$걸음 만에 돌아오고, 왼쪽에 가는 것은 $n$걸음에 한 번뿐이니 더 일찍 돌아올 수가 없습니다. 더 일찍 돌아온다면 왼쪽에 있어야 할 때 오른쪽에도 있어야 합니다. 두 토막이 함께 갖는 점은 $b$ 하나인데, $b$에서 출발하면 두 걸음 뒤에 두 토막의 바깥이거나 왼쪽 끝에 떨어져 차례표에 어긋납니다. 증명에서 가장 조심할 곳이 여기입니다.

되돌아온 점 $f^3(a)$가 정확히 $a$일 필요는 없습니다. $a$이거나 $a$보다 더 왼쪽이면 $[b, c]$가 두 토막을 덮는 데 충분합니다. 그래서 주기 $3$인 점을 정확히 찾지 않아도, 부등식 하나를 확인하면 모든 주기가 있다는 것을 알 수 있습니다. (3)이 그 예입니다.

연속과 구간은 모두 사잇값 정리를 통해 쓰입니다. 세 점짜리 집합에서 자리를 돌리거나 원을 $\frac13$바퀴 돌리면, 주기 $3$이 있어도 다른 주기는 없습니다.

## 증명

:::idea
$b = f(a)$, $c = f^2(a)$로 두고 $a$와 $b$ 사이의 구간을 $J$, $b$와 $c$ 사이의 구간을 $K$라 한다. $J$는 $K$를, $K$는 $J$와 $K$를 $f$-덮는다. $K$를 $n - 1$번, $J$를 한 번 지나는 사슬에 덮음 보조정리를 쓰고, 가장 작은 주기가 $n$인지 확인한다.
:::

:::hint
$f(K)$는 $f(b) = c$와 $f(c) = f^3(a)$를 품는다. 그러면 $f(K)$는 어떤 구간을 포함하는가?
:::

:::hint
가장 작은 주기가 $n$보다 작으면 $f^{n-1}(x)$는 $x, f(x), \dots, f^{n-2}(x)$ 가운데 하나와 같다. $f^{n-1}(x) \in J \cap K$가 됨을 보여라.
:::

:::proof
**1의 증명.** $b = f(a)$, $c = f^2(a)$로 둔다. 첫째 부등식이 성립하면 $a < b < c$이고 $J = [a, b]$, $K = [b, c]$로, 둘째 부등식이 성립하면 $c < b < a$이고 $J = [b, a]$, $K = [c, b]$로 둔다. $J$와 $K$는 닫힌구간이고 $I$에 포함되며, 두 경우 모두 다음이 성립한다.

- (가) $J \cap K = \{b\}$이다.
- (나) $f(b) = c$이고, $f(c) = f^3(a) \notin K$이다. 첫째 경우에는 $f(c) \le a < b$이고 둘째 경우에는 $f(c) \ge a > b$이기 때문이다.
- (다) $J$는 $K$를 $f$-덮는다. $f(a) = b$, $f(b) = c$이므로 [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $b$와 $c$ 사이의 모든 값이 $f(J)$에 속한다.
- (라) $K$는 $J$와 $K$를 모두 $f$-덮는다. $f(b) = c$이고 $f(c) = f^3(a)$이므로 $f(K)$는 $c$와 $f^3(a)$ 사이의 모든 값을 품는다. $a$는 $f^3(a)$와 같거나 $f^3(a)$와 $c$ 사이에 있으므로, $f(K)$는 $a$와 $c$를 끝점으로 하는 닫힌구간 $J \cup K$를 포함한다.

*($n = 1$.)* (라)에 의해 $K$는 $K$를 $f$-덮으므로 [[interval-covering-lemma|구간의 덮음 보조정리]]의 (4)에 의해 $K$에 고정점, 곧 주기 $1$인 점이 있다.

*($n = 2$.)* $J$는 $K$를, $K$는 $J$를 $f$-덮으므로, 덮음 보조정리의 (6)을 $J, K, J$에 쓰면 $f^2(x) = x$이고 $x \in J$, $f(x) \in K$인 $x$가 있다. [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 (1)에 의해 $x$의 가장 작은 주기는 $1$이거나 $2$이다. $1$이면 $x = f(x) \in J \cap K$이므로 (가)에 의해 $x = b$이고 $f(b) = b$인데, $f(b) = c \ne b$이므로 모순이다. 따라서 $x$는 주기 $2$인 점이다.

*($n \ge 3$.)* $J_0 = J_1 = \dots = J_{n-2} = K$, $J_{n-1} = J$, $J_n = K$로 두면, (다)와 (라)에 의해 $0 \le k \le n - 1$인 모든 $k$에서 $J_k$는 $J_{k+1}$을 $f$-덮는다. 덮음 보조정리의 (6)에 의해
$$
\begin{gathered}
f^n(x) = x, \qquad f^{n-1}(x) \in J, \\
f^k(x) \in K \quad (0 \le k \le n - 2)
\end{gathered}
$$
인 $x \in K$가 있다. $x$의 가장 작은 주기를 $k$라 하고 $k < n$이라 하자. $0 \le n - 1 - k \le n - 2$이고 $f^{n-1}(x) = f^{n-1-k}(f^k(x)) = f^{n-1-k}(x) \in K$이다. 따라서 $f^{n-1}(x) \in J \cap K$이고 (가)에 의해 $f^{n-1}(x) = b$이다. 그러면 $x = f^n(x) = f(b) = c$이고 $f(x) = f(c)$이다. (나)에 의해 $f(x) \notin K$이다. 그런데 $n \ge 3$이므로 $1 \le n - 2$이고 $f(x) \in K$이어야 하므로 모순이다. 따라서 $k \ge n$이고, $f^n(x) = x$이므로 $k = n$이다.

**2의 증명.** $P$를 주기 $3$인 주기 궤도라 하자. [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 (2)에 의해 $P$는 정확히 세 점 $p < q < r$로 되어 있고 모두 주기 $3$인 점이다. $f(q) \ne q$이므로 $f(q) = r$이거나 $f(q) = p$이다.

$f(q) = r$이면, $f^2(q) = f(r)$은 (2)에 의해 $q$와도 $f(q) = r$과도 다르므로 $p$이고, $f(p) = f^3(q) = q$이다. $a = p$로 두면 $f(a) = q$, $f^2(a) = r$, $f^3(a) = p$이므로 $f^3(a) \le a < f(a) < f^2(a)$이다. $f(q) = p$이면 같은 까닭으로 $f(p) = r$, $f(r) = q$이고, $a = r$로 두면 $f(a) = q$, $f^2(a) = p$, $f^3(a) = r$이므로 $f^3(a) \ge a > f(a) > f^2(a)$이다. 두 경우 모두 (1)을 쓴다.

**3의 증명.** $f = \operatorname{lgs}_{39/10}$은 [[logistic-map|로지스틱 사상]]의 (2)에 의해 $[0, 1]$ 위의 구간 사상이다. $a = \frac{3}{20}$으로 두면
$$
\begin{aligned}
f(a) &= \tfrac{39}{10} \cdot \tfrac{3}{20} \cdot \tfrac{17}{20} \\
&= \tfrac{1989}{4000} = 0.49725, \\
f^2(a) &= \tfrac{39}{10} \cdot \tfrac{1989}{4000} \cdot \tfrac{2011}{4000} \\
&= \tfrac{155995281}{160000000} = 0.97497050625
\end{aligned}
$$
이다. 따라서 $a < f(a) < f^2(a)$이다. $0 \le 1 - f^2(a) < 0.0251$이고 $f^2(a) < 1$이므로 $f^3(a) < 3.9 \cdot 0.0251 < 0.1 < a$이다. (1)에 의해 결론이 성립한다.
:::

## 예시와 반례

:::example[세 점을 잇는 꺾은선]
$[1, 3]$에서 $1 \le x \le 2$이면 $f(x) = x + 1$, $2 \le x \le 3$이면 $f(x) = 7 - 2x$로 정합시다. 두 식은 $x = 2$에서 모두 $3$이므로 $f$는 연속이고 $[1, 3]$을 $[1, 3]$으로 보냅니다. $1 \to 2 \to 3 \to 1$이므로 (2)에 의해 모든 주기가 있습니다. 작은 주기는 직접 찾을 수 있습니다.

- 주기 $1$: $7 - 2x = x$에서 $\frac73$입니다.
- 주기 $2$: $1 \le x \le 2$에서 $f^2(x) = 7 - 2(x + 1) = 5 - 2x$이므로 $x = \frac53$이고 $\frac53 \to \frac83 \to \frac53$입니다.
:::

:::counterexample[원을 3분의 1바퀴 돌리기]
복소평면의 원 $\{z : |z| = 1\}$을 $\frac13$바퀴 돌리는 함수는 연속이고 모든 점이 주기 $3$입니다. 다른 주기는 하나도 없습니다. 원 위에는 구간과 같은 순서가 없어, 두 점의 상 사이를 어느 쪽 호로 채우는지가 정해지지 않습니다. (2)는 구간에서만 하는 말입니다.
:::

:::counterexample[이어지지 않은 구간 함수]
$[0, 1)$에서 $0 \le x < \frac23$이면 $f(x) = x + \frac13$, $\frac23 \le x < 1$이면 $f(x) = x - \frac23$으로 정합시다. $f$는 $[0, 1)$을 $[0, 1)$로 보내고 모든 점에서 $f^3(x) = x$, $f(x) \ne x$이므로, 모든 점이 주기 $3$인 점이고 다른 주기는 없습니다. $f$는 $\frac23$에서 연속이 아닙니다.
:::

:::remark[증명이 주는 점과 주기 3인 점]
(1)의 가정만으로는 $a$ 자신이 주기점이라는 말이 나오지 않습니다. (3)의 $a = \frac{3}{20}$에서 $f^3(a)$는 $0.1$보다 작으므로 $a$로 돌아오지 않습니다. 그래도 $n = 3$일 때의 결론이 주기 $3$인 점을 줍니다.
:::

## 확인 질문

:::check[꺾은선에서 주기 4인 점]
예시의 꺾은선 함수에서, 증명의 차례표 "$[2, 3]$에 세 번, $[1, 2]$에 한 번"을 따르는 주기 $4$인 점을 구해 보세요.

---

$x$, $f(x)$, $f^2(x)$가 $[2, 3]$에 있으면
$$
\begin{aligned}
f(x) &= 7 - 2x, \\
f^2(x) &= 7 - 2(7 - 2x) = 4x - 7, \\
f^3(x) &= 7 - 2(4x - 7) = 21 - 8x
\end{aligned}
$$
이고, $f^3(x)$가 $[1, 2]$에 있으면 $f^4(x) = 22 - 8x$입니다. $22 - 8x = x$에서 $x = \frac{22}{9}$입니다. 실제로 $\frac{22}{9} \to \frac{19}{9} \to \frac{25}{9} \to \frac{13}{9} \to \frac{22}{9}$이고, 앞의 세 점은 $[2, 3]$에, $\frac{13}{9}$는 $[1, 2]$에 있습니다. 네 점이 서로 다르므로 주기 $4$입니다.
:::

:::check[되돌아오지 않는 증가]
$a < f(a) < f^2(a)$이기만 하고 $f^3(a) > a$이면 어떨까요? $[0, 1]$에서 $f(x) = \dfrac{x + 1}{2}$을 살펴보세요.

---

$x < 1$이면 $x < f(x) < 1$이므로 $0 < f(0) < f^2(0) < f^3(0) < \cdots$이고 결코 되돌아오지 않습니다. $f$의 주기점은 고정점 $1$뿐입니다. (1)의 부등식 $f^3(a) \le a$는 버릴 수 없습니다.
:::
