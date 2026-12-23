---
title: 컵과 캡
title_en: Cups and Caps
aliases: [컵–캡 정리, 에르되시–세케레시의 컵–캡 정리, k-컵, l-캡, cups–caps theorem, Erdős–Szekeres cups-caps theorem]
kind: theorem
field: combinatorics
msc: ["52C10", "05D10"]
level: undergrad
summary: "첫째 좌표의 순서로 늘어놓은 점들의 이웃한 기울기가 커지면 컵, 작아지면 캡이라 한다. 컵과 캡은 볼록 위치에 있고, 첫째 좌표가 모두 다른 일반 위치의 점이 C(k + l − 4, k − 2) + 1 개 이상이면 k-컵이나 l-캡이 있다."
requires: [disjoint-union-count, prime-number, well-ordering-principle, mathematical-induction, real-number-arithmetic, order-properties-of-reals, linear-map, extreme-point, binomial-coefficient, convex-position]
proof: full
sources:
  - ref: suk-erdos-szekeres-convex-polygon
    loc: "2 Notation and tools, Theorem 2.2 와 그 앞 문단, Theorem 2.3, p.2"
    checked: original
    note: "Theorem 2.2 는 일반 위치의 점이 k-컵이나 ℓ-캡을 갖게 하는 가장 작은 개수 f(k, ℓ) 이 C(k + ℓ − 4, k − 2) + 1 과 같다는 진술이고, 출처는 증명을 싣지 않고 1935년 논문을 가리킨다. (5)는 그 가운데 상한이다. 출처는 컵과 캡을 볼록 위치에 있고 볼록 껍질이 한쪽에서 한 변으로 막힌 집합으로 정하며, 점마다 나머지 점이 모두 위(아래)에 놓이는 직선이 있다는 말로 바꾸어 적는다. 이 항목은 이웃한 기울기로 정하고, 출처의 직선 조건과 같은 말임을 (3)에서 증명한다. Theorem 2.3 은 Theorem 2.2 를 {1, …, N} 의 세 원소 부분집합의 추이적인 두 색 색칠로 바꾸어 적은 것이다."
  - ref: moshkovitz-shapira-erdos-szekeres
    loc: "1.1 Some historical background, p.2; 1.3 Erdős-Szekeres generalized, (5)와 그 뒤 문단, p.4–5; 2.1 A new proof of the Erdős-Szekeres Theorem, p.8"
    checked: original
    note: "p.2 가 첫째 좌표가 모두 다른 일반 위치의 점에서 이웃한 기울기가 커지는 a 점이나 작아지는 b 점을 갖게 하는 가장 작은 개수 g(a, b) 를 정한다. 이 항목의 정의가 이 꼴이다. (5)의 k = l = n 인 경우를 진술하고, 원래 증명이 점화식 g(a + 1, b + 1) ≤ g(a, b + 1) + g(a + 1, b) − 1 을 세우는 것이었다고 적는다. (5)의 증명이 주는 점화식이 그것이다. 점화식의 증명은 적지 않는다. p.4–5 와 p.8 은 점의 세 개짜리 부분집합을 두 색으로 칠하는 문제로 바꾸어 비둘기집 원리로 증명한다. 그 증명은 여기에 싣지 않았다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
점 $p \in \mathbb{R}^2$의 첫째 좌표와 둘째 좌표를 이 항목에서 $\xi(p)$, $\eta(p)$로 쓴다. 곧 $p = (\xi(p), \eta(p))$이다. 한 직선 위에 있다는 것, 일반 위치, 볼록 위치는 [[convex-position|일반 위치와 볼록 위치]]의 것이고, 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다. $\xi(p) \ne \xi(q)$인 두 점 $p$, $q$에 대하여
$$
\operatorname{sl}(p, q) = \frac{\eta(q) - \eta(p)}{\xi(q) - \xi(p)}
$$
를 두 점을 잇는 **기울기**(slope)라 한다. $\operatorname{sl}(p, q) = \operatorname{sl}(q, p)$이다.

**컵과 캡.** $k \ge 2$가 정수이고 $p_1, \dots, p_k$가 $\xi(p_1) < \xi(p_2) < \cdots < \xi(p_k)$인 $\mathbb{R}^2$의 점들이라 하자.

- $1 \le i \le k - 2$인 모든 정수 $i$에서 $\operatorname{sl}(p_i, p_{i+1}) < \operatorname{sl}(p_{i+1}, p_{i+2})$이면 $p_1, \dots, p_k$를 **$k$-컵**($k$-cup)이라 한다.
- $1 \le i \le k - 2$인 모든 정수 $i$에서 $\operatorname{sl}(p_i, p_{i+1}) > \operatorname{sl}(p_{i+1}, p_{i+2})$이면 $p_1, \dots, p_k$를 **$k$-캡**($k$-cap)이라 한다.

$P \subseteq \mathbb{R}^2$이고 $p_1, \dots, p_k \in P$이면 $P$에 이 $k$-컵(또는 $k$-캡)이 있다고 한다.

다음이 성립한다. $k$와 $l$은 $2$ 이상인 정수이다.

1. (작은 경우, 이어 붙이기, 뒤집기)
   - (i) $\xi(p) < \xi(q)$인 두 점 $p, q$는 $2$-컵이면서 $2$-캡이다.
   - (ii) $p_1, \dots, p_k$가 $k$-컵이고 $\xi(p_k) < \xi(q)$이며 $\operatorname{sl}(p_{k-1}, p_k) < \operatorname{sl}(p_k, q)$이면 $p_1, \dots, p_k, q$는 $(k + 1)$-컵이다. $p_1, \dots, p_k$가 $k$-캡이고 $\xi(q) < \xi(p_1)$이며 $\operatorname{sl}(q, p_1) > \operatorname{sl}(p_1, p_2)$이면 $q, p_1, \dots, p_k$는 $(k + 1)$-캡이다.
   - (iii) $R(p) = (\xi(p), -\eta(p))$로 두면, $p_1, \dots, p_k$가 $k$-캡인 것은 정확히 $R(p_1), \dots, R(p_k)$가 $k$-컵일 때이다.
2. (세 점) $\xi(p) < \xi(q) < \xi(r)$이면, $p$, $q$, $r$이 한 직선 위에 있는 것은 정확히 $\operatorname{sl}(p, q) = \operatorname{sl}(q, r)$일 때이다. 따라서 한 직선 위에 있지 않은 이런 세 점 $p, q, r$은 $3$-컵이거나 $3$-캡이고, 둘 다는 아니다.
3. (받치는 직선) $\xi(p_1) < \cdots < \xi(p_k)$일 때, $p_1, \dots, p_k$가 $k$-컵인 것은 정확히 다음이 성립할 때이다. 모든 $i \in \{1, \dots, k\}$에 대하여, $j \ne i$인 모든 $j \in \{1, \dots, k\}$에서
   $$
   \eta(p_j) > \eta(p_i) + \sigma\,(\xi(p_j) - \xi(p_i))
   $$
   인 실수 $\sigma$가 있다. 부등호 $>$를 $<$로 바꾸면 $k$-캡에 대하여 같은 말이 성립한다.
4. (볼록 위치) $p_1, \dots, p_k$가 $k$-컵이거나 $k$-캡이면 $\{p_1, \dots, p_k\}$는 원소를 $k$개 갖고, 볼록 위치에 있으며, 일반 위치에 있다.
5. (컵–캡 정리) $P$가 $\mathbb{R}^2$의 유한 부분집합이고, 일반 위치에 있으며, $P$의 서로 다른 두 점의 첫째 좌표가 언제나 다르다고 하자.
   $$
   |P| \ge C(k + l - 4, k - 2) + 1
   $$
   이면 $P$에 $k$-컵이 있거나 $l$-캡이 있다.
:::

:::english
In this entry the first and second coordinates of a point $p \in \mathbb{R}^2$ are written $\xi(p)$ and $\eta(p)$; that is, $p = (\xi(p), \eta(p))$. Lying on a line, general position and convex position are as in the entry on general position and convex position, and the binomial coefficient $C(n, k)$ is as in the entry on binomial coefficients. For two points $p$, $q$ with $\xi(p) \ne \xi(q)$,
$$
\operatorname{sl}(p, q) = \frac{\eta(q) - \eta(p)}{\xi(q) - \xi(p)}
$$
is called the **slope** between the two points. We have $\operatorname{sl}(p, q) = \operatorname{sl}(q, p)$.

**Cups and caps.** Let $k \ge 2$ be an integer and let $p_1, \dots, p_k$ be points of $\mathbb{R}^2$ with $\xi(p_1) < \xi(p_2) < \cdots < \xi(p_k)$.

- If $\operatorname{sl}(p_i, p_{i+1}) < \operatorname{sl}(p_{i+1}, p_{i+2})$ for all integers $i$ with $1 \le i \le k - 2$, then $p_1, \dots, p_k$ is called a **$k$-cup**.
- If $\operatorname{sl}(p_i, p_{i+1}) > \operatorname{sl}(p_{i+1}, p_{i+2})$ for all integers $i$ with $1 \le i \le k - 2$, then $p_1, \dots, p_k$ is called a **$k$-cap**.

If $P \subseteq \mathbb{R}^2$ and $p_1, \dots, p_k \in P$, we say that $P$ has this $k$-cup (or $k$-cap).

The following hold. Here $k$ and $l$ are integers $\ge 2$.

1. (Small cases, extension, reflection)
   - (i) Two points $p, q$ with $\xi(p) < \xi(q)$ are both a $2$-cup and a $2$-cap.
   - (ii) If $p_1, \dots, p_k$ is a $k$-cup, $\xi(p_k) < \xi(q)$ and $\operatorname{sl}(p_{k-1}, p_k) < \operatorname{sl}(p_k, q)$, then $p_1, \dots, p_k, q$ is a $(k + 1)$-cup. If $p_1, \dots, p_k$ is a $k$-cap, $\xi(q) < \xi(p_1)$ and $\operatorname{sl}(q, p_1) > \operatorname{sl}(p_1, p_2)$, then $q, p_1, \dots, p_k$ is a $(k + 1)$-cap.
   - (iii) Put $R(p) = (\xi(p), -\eta(p))$. Then $p_1, \dots, p_k$ is a $k$-cap exactly when $R(p_1), \dots, R(p_k)$ is a $k$-cup.
2. (Three points) If $\xi(p) < \xi(q) < \xi(r)$, then $p$, $q$, $r$ lie on a line exactly when $\operatorname{sl}(p, q) = \operatorname{sl}(q, r)$. Hence three such points $p, q, r$ not lying on a line are a $3$-cup or a $3$-cap, and not both.
3. (Supporting lines) When $\xi(p_1) < \cdots < \xi(p_k)$, the points $p_1, \dots, p_k$ are a $k$-cup exactly when the following holds. For every $i \in \{1, \dots, k\}$ there is a real number $\sigma$ such that
   $$
   \eta(p_j) > \eta(p_i) + \sigma\,(\xi(p_j) - \xi(p_i))
   $$
   for all $j \in \{1, \dots, k\}$ with $j \ne i$. With $<$ in place of $>$, the same holds for $k$-caps.
4. (Convex position) If $p_1, \dots, p_k$ is a $k$-cup or a $k$-cap, then $\{p_1, \dots, p_k\}$ has $k$ elements, is in convex position, and is in general position.
5. (Cups–caps theorem) Let $P$ be a finite subset of $\mathbb{R}^2$ in general position such that any two distinct points of $P$ have different first coordinates. If
   $$
   |P| \ge C(k + l - 4, k - 2) + 1,
   $$
   then $P$ has a $k$-cup or an $l$-cap.
:::

## 직관

점들을 왼쪽에서 오른쪽으로 차례로 선분으로 잇습니다. 선분이 점점 가팔라지면 아래로 불룩한 잔 모양이고, 점점 완만해지다가 내려가면 위로 불룩한 모자 모양입니다. 앞의 것이 컵이고 뒤의 것이 캡입니다. 두 점으로는 꺾이는 곳이 없으므로 컵이라 해도 되고 캡이라 해도 됩니다.

컵의 어느 점에서든 그 점만 지나고 나머지 점을 모두 위에 두는 직선을 그을 수 있습니다. 왼쪽 선분과 오른쪽 선분의 중간 기울기로 그으면 됩니다. 이런 직선이 있으면 그 점은 볼록 껍질의 모서리입니다. 그래서 컵과 캡을 찾으면 볼록 위치에 있는 점들을 찾은 것입니다.

(5)의 증명은 파스칼 삼각형을 따라 내려갑니다. 큰 컵이 없다고 할 때, $(k-1)$-컵의 오른쪽 끝이 되는 점만 모읍니다. 이 점들 사이에서 $(l-1)$-캡을 찾으면 그 캡의 왼쪽 끝은 어떤 $(k-1)$-컵의 오른쪽 끝이기도 합니다. 컵과 캡이 한 점에서 만납니다. 만나는 점에서 들어오는 기울기와 나가는 기울기를 견주면, 나가는 쪽이 더 가파를 때는 컵이 한 점 늘고 덜 가파를 때는 캡이 한 점 늡니다. 두 기울기가 같을 수는 없습니다. 같으면 세 점이 한 직선 위에 놓이기 때문입니다.

## 증명

:::idea
(3)은 이웃한 두 기울기 사이의 수 $\sigma$를 잡고 $\eta - \sigma\xi$의 값이 $p_i$까지 줄어들다가 $p_i$부터 늘어난다는 것을 본다. (4)는 (3)에서 바로 나온다. (5)는 $k + l$에 대한 귀납법이고, $(k-1)$-컵의 오른쪽 끝이 되는 점들의 집합에 귀납 가정을 쓴다.
:::

:::hint
$k$-컵도 $l$-캡도 없는 $P$에서 $(k-1)$-컵의 오른쪽 끝이 되는 점을 모두 뺍니다. 남은 점은 몇 개까지 될 수 있습니까?
:::

:::hint
뺀 점들 사이에 $(l-1)$-캡이 있으면, 그 캡의 첫 점에서 끝나는 $(k-1)$-컵이 있습니다. 컵의 끝에서 둘째 점, 만나는 점, 캡의 둘째 점의 세 점을 보세요.
:::

:::proof
실수의 계산과 부등식은 [[real-number-arithmetic]]과 [[order-properties-of-reals|실수의 순서의 성질]]을, 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술의 계산 법칙, (Z5)–(Z7)을 쓴다. "볼록 위치의 (n)"은 [[convex-position|일반 위치와 볼록 위치]]의 번호이다.

**(1)의 증명.** (i) $k = 2$이면 $1 \le i \le k - 2$인 정수 $i$가 없으므로 두 조건이 모두 성립한다. (ii) 첫째 좌표의 부등식은 가정에 들어 있고, 새로 따질 이웃한 기울기의 부등식은 하나뿐이며 그것도 가정이다. (iii) $\operatorname{sl}(R(p), R(q)) = -\operatorname{sl}(p, q)$이고 $R$는 첫째 좌표를 바꾸지 않는다.

**(2)의 증명.** $u = \xi(q) - \xi(p) > 0$, $v = \xi(r) - \xi(q) > 0$, $\lambda = \operatorname{sl}(p, q)$, $\mu = \operatorname{sl}(q, r)$로 두자. $\eta(q) - \eta(p) = \lambda u$이고 $\eta(r) - \eta(p) = \lambda u + \mu v$, $\xi(r) - \xi(p) = u + v$이다. $p \ne q$이므로 볼록 위치의 (1)에 의해 세 점이 한 직선 위에 있는 것은 정확히
$$
u(\lambda u + \mu v) = \lambda u(u + v)
$$
일 때이다. 이것은 $uv\mu = uv\lambda$와 같고, $uv \ne 0$이므로 $\lambda = \mu$와 같다. 한 직선 위에 있지 않으면 $\lambda \ne \mu$이므로 $\lambda < \mu$와 $\lambda > \mu$ 가운데 정확히 하나가 성립한다.

**(3)의 증명.** $1 \le j \le k - 1$에서 $\lambda_j = \operatorname{sl}(p_j, p_{j+1})$로 두자.

$p_1, \dots, p_k$가 $k$-컵이라 하면 $\lambda_1 < \lambda_2 < \cdots < \lambda_{k-1}$이다. $i \in \{1, \dots, k\}$에 대하여
$$
\sigma =
\begin{cases}
\lambda_1 - 1 & (i = 1), \\
\frac{1}{2}(\lambda_{i-1} + \lambda_i) & (1 < i < k), \\
\lambda_{k-1} + 1 & (i = k)
\end{cases}
$$
로 둔다. $k \ge 2$이므로 $\lambda_1$과 $\lambda_{k-1}$이 있다. $i \le j \le k - 1$이면 $\lambda_j \ge \lambda_i > \sigma$이고, $1 \le j \le i - 1$이면 $\lambda_j \le \lambda_{i-1} < \sigma$이다. $f(p) = \eta(p) - \sigma\,\xi(p)$로 두면
$$
\begin{aligned}
&f(p_{j+1}) - f(p_j) \\
&\quad = (\lambda_j - \sigma)(\xi(p_{j+1}) - \xi(p_j))
\end{aligned}
$$
이므로 $j \ge i$이면 $f(p_{j+1}) > f(p_j)$이고 $j \le i - 1$이면 $f(p_{j+1}) < f(p_j)$이다. 따라서
$$
\begin{gathered}
f(p_1) > \cdots > f(p_{i-1}) > f(p_i), \\
f(p_i) < f(p_{i+1}) < \cdots < f(p_k)
\end{gathered}
$$
이고($i = 1$이면 윗줄에, $i = k$이면 아랫줄에 부등식이 없다), $j \ne i$이면 $f(p_j) > f(p_i)$이다. 이것이 구하는 부등식이다.

거꾸로 모든 $i$에서 그런 $\sigma$가 있다고 하자. $2 \le i \le k - 1$이라 하고 $i$에 대한 $\sigma$를 쓴다. $j = i + 1$에서의 부등식을 $\xi(p_{i+1}) - \xi(p_i) > 0$으로 나누면 $\lambda_i > \sigma$이다. $j = i - 1$에서의 부등식은 $\eta(p_i) - \eta(p_{i-1}) < \sigma(\xi(p_i) - \xi(p_{i-1}))$이므로 $\lambda_{i-1} < \sigma$이다. 따라서 $\lambda_{i-1} < \lambda_i$이고, $p_1, \dots, p_k$는 $k$-컵이다.

캡에 대한 말은 (1)의 (iii)에 의해 $R(p_1), \dots, R(p_k)$에 컵의 경우를 쓰고 $\sigma$를 $-\sigma$로 바꾸면 나온다.

**(4)의 증명.** 첫째 좌표가 서로 다르므로 $p_1, \dots, p_k$는 서로 다른 $k$개의 점이다. $S = \{p_1, \dots, p_k\}$로 두자. $p_1, \dots, p_k$가 $k$-컵이고 $i \in \{1, \dots, k\}$라 하고 (3)의 $\sigma$를 잡자. $g(p) = \sigma\,\xi(p) - \eta(p)$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$는 [[linear-map|선형사상]]이고, $j \ne i$이면 $g(p_j) < g(p_i)$이다. [[extreme-point|볼록집합의 극점]]의 (5)의 (ii)에 의해 $p_i \in \operatorname{ext}(\operatorname{conv} S)$이다. $i$는 임의이므로 $S$는 볼록 위치에 있다. $k$-캡이면 $R(p_1), \dots, R(p_k)$가 $k$-컵이고 $R$는 단사인 선형사상이므로 볼록 위치의 (6)에 의해 같은 결론을 얻는다. 볼록 위치에 있으면 일반 위치에 있다는 것은 볼록 위치의 (4)의 (ii)이다.

**(5)의 증명.** (5)의 가정 가운데 "유한하고, 일반 위치에 있으며, 서로 다른 두 점의 첫째 좌표가 언제나 다르다"를 조건 (D)라 하자. $P$가 (D)를 만족하면 볼록 위치의 (3)에 의해 $P$의 부분집합도 (D)를 만족한다. $N \ge 4$인 정수 $N$에 대하여 명제 "$k + l = N$인 $2$ 이상의 모든 정수 $k$, $l$과 (D)를 만족하는 모든 $P$에 대하여 (5)가 성립한다"를 [[mathematical-induction|수학적 귀납법]]으로 보인다.

*$k = 2$이거나 $l = 2$인 경우.* $k = 2$이면 [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(l - 2, 0) + 1 = 2$이고, $l = 2$이면 $C(k - 2, k - 2) + 1 = 2$이다. 따라서 $|P| \ge 2$이고, $P$의 서로 다른 두 점은 (1)의 (i)에 의해 $2$-컵이면서 $2$-캡이다. 특히 $N = 4$이면 $k = l = 2$이므로 명제가 성립한다.

*귀납 단계.* $N \ge 5$이고 $N - 1$에 대한 명제가 성립한다고 하자. $k + l = N$이다. 앞의 경우에 의해 $k \ge 3$, $l \ge 3$이라 해도 된다. $P$가 (D)를 만족하고 $|P| \ge C(k + l - 4, k - 2) + 1$인데 $P$에 $k$-컵도 $l$-캡도 없다고 가정하고 모순을 이끌어 낸다.

$k - 1 \ge 2$이다. $P$에 있는 $(k - 1)$-컵 $p_1, \dots, p_{k-1}$의 마지막 점 $p_{k-1}$이 되는 $P$의 점 전체의 집합을 $Y$라 하자. $P - Y$에는 $(k - 1)$-컵이 없다. 있다면 그 마지막 점이 $Y$에 들기 때문이다. $P - Y$에는 $l$-캡도 없다. $(k - 1) + l = N - 1$이므로 귀납 가정에 의해
$$
|P - Y| \le C(k + l - 5, k - 3)
$$
이다. $k + l - 5 \ge 1$이므로 이항계수의 파스칼 규칙에 의해
$$
\begin{aligned}
&C(k + l - 4, k - 2) \\
&\quad = C(k + l - 5, k - 3) \\
&\qquad + C(k + l - 5, k - 2)
\end{aligned}
$$
이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|Y| = |P| - |P - Y|$이므로
$$
|Y| \ge C(k + l - 5, k - 2) + 1
$$
이다. $k + (l - 1) = N - 1$, $l - 1 \ge 2$이고 $k + (l - 1) - 4 = k + l - 5$이므로 귀납 가정에 의해 $Y$에 $k$-컵이 있거나 $(l - 1)$-캡이 있다. $Y \subseteq P$이므로 $k$-컵은 없다. 따라서 $Y$에 $(l - 1)$-캡 $q_1, \dots, q_{l-1}$이 있다.

$q_1 \in Y$이므로 $P$에 $p_{k-1} = q_1$인 $(k - 1)$-컵 $p_1, \dots, p_{k-1}$이 있다. $k - 2 \ge 1$이고 $l - 1 \ge 2$이므로 $p_{k-2}$와 $q_2$가 있고 $\xi(p_{k-2}) < \xi(q_1) < \xi(q_2)$이다.

- $\operatorname{sl}(p_{k-2}, q_1) < \operatorname{sl}(q_1, q_2)$이면 (1)의 (ii)에 의해 $p_1, \dots, p_{k-1}, q_2$는 $P$에 있는 $k$-컵이다.
- $\operatorname{sl}(p_{k-2}, q_1) > \operatorname{sl}(q_1, q_2)$이면 (1)의 (ii)에 의해 $p_{k-2}, q_1, \dots, q_{l-1}$은 $P$에 있는 $l$-캡이다.
- $\operatorname{sl}(p_{k-2}, q_1) = \operatorname{sl}(q_1, q_2)$이면 (2)에 의해 $P$의 서로 다른 세 점 $p_{k-2}$, $q_1$, $q_2$가 한 직선 위에 있다. 이것은 $P$가 일반 위치에 있다는 것에 어긋난다.

앞의 두 경우는 $P$에 $k$-컵도 $l$-캡도 없다는 가정에 어긋난다. 따라서 $N$에 대한 명제가 성립한다.
:::

## 예시와 반례

:::example[4-컵 하나]
$(0, 2), (1, 0), (3, -1), (4, 0)$의 이웃한 기울기는 $-2$, $-\frac{1}{2}$, $1$입니다. 커지기만 하므로 $4$-컵입니다. 셋째 점 $(3, -1)$에서는 $\sigma = \frac{1}{2}\bigl(-\frac{1}{2} + 1\bigr) = \frac{1}{4}$이고, $\eta - \frac{1}{4}\xi$의 값은 차례로 $2$, $-\frac{1}{4}$, $-\frac{7}{4}$, $-1$입니다. 셋째 점에서 가장 작습니다.
:::

:::example[k = 3 인 경우]
$k = 3$이면 (5)의 개수는 $C(l - 1, 1) + 1 = l$입니다. 직접 볼 수도 있습니다. 조건을 만족하는 점 $l$개를 왼쪽부터 늘어놓았을 때 $3$-컵이 하나도 없으면, (2)에 의해 이웃한 세 점은 모두 $3$-캡이고 그래서 전체가 $l$-캡입니다. $l = 3$이면 세 점이 $3$-컵이나 $3$-캡이라는 (2)와 같은 말입니다.
:::

:::counterexample[4-컵도 4-캡도 없는 여섯 점]
$k = l = 4$이면 (5)의 개수는 $C(4, 2) + 1 = 7$입니다. 다음 여섯 점은 일반 위치에 있고 첫째 좌표가 모두 다르지만 $4$-컵도 $4$-캡도 없습니다.
$$
\begin{gathered}
(0, 0), \ (1, 1), \ (2, 1), \\
(3, 5), \ (4, 5), \ (5, 6)
\end{gathered}
$$
앞의 세 점은 $3$-캡이고(기울기 $1$, $0$) 뒤의 세 점은 $3$-컵입니다(기울기 $0$, $1$). 앞의 점과 뒤의 점을 잇는 기울기는 가장 작은 것이 $\operatorname{sl}((0, 0), (5, 6)) = \frac{6}{5}$으로 모두 $1$보다 크고, 앞의 점끼리나 뒤의 점끼리의 기울기는 모두 $1$ 이하입니다. 앞의 점과 뒤의 점을 함께 쓰는 컵은 건너간 뒤에 기울기가 더 커질 수 없으므로 뒤의 점을 하나만 쓰고, 앞의 세 점은 컵이 아니므로 앞의 점을 둘까지 씁니다. 그래서 점이 셋 이하입니다. 앞의 점과 뒤의 점을 함께 쓰는 캡은 같은 까닭으로 앞의 점을 하나만, 뒤의 점을 둘까지 씁니다. 한쪽의 점만 쓰면 점이 셋까지입니다.
:::

:::counterexample[볼록 위치에 있지만 컵도 캡도 아닌 네 점]
$(0, 0), (1, -1), (2, 1), (3, 0)$의 이웃한 기울기는 $-1$, $2$, $-1$이므로 컵도 캡도 아닙니다. 그러나 이 네 점은 볼록 위치에 있습니다. 네 점에서 차례로 $-x_1$, $-x_2$, $x_2$, $x_1$이 다른 세 점에서보다 큰 값을 갖기 때문입니다. (4)의 역은 성립하지 않습니다.
:::

## 역사와 맥락

Suk 은 컵–캡 정리를 Erdős 와 Szekeres 의 1935년 논문의 결과로 소개하고, 모든 $k$, $l$에서 $C(k + l - 4, k - 2) + 1$을 더 작은 수로 바꿀 수 없다는 것까지 진술에 넣습니다. 이 항목은 그 부분을 일반으로 증명하지 않고 $k = l = 4$인 예만 보였습니다. Moshkovitz 와 Shapira 는 원래의 증명이 점화식을 세우는 것이었다고 적고, 비둘기집 원리를 쓰는 다른 증명을 줍니다.

## 확인 질문

:::check[(5)에서 첫째 좌표가 모두 다르다는 가정을 빼면 진술이 어떻게 되는가?]
$P = \{(0, 0), (0, 1)\}$이면 $k = l = 2$에서 필요한 개수 $2$를 채우지만, 두 점의 첫째 좌표가 같아 $2$-컵도 $2$-캡도 아닙니다. 그래서 가정을 그냥 뺄 수는 없습니다. [[convex-position|일반 위치와 볼록 위치]]의 (7)로 점들을 옆으로 밀면 이 가정을 만족하게 만들 수 있습니다.
:::

:::check[점이 1000 개이면 k = l = 7 에 (5)를 쓸 수 있는가?]
쓸 수 있습니다. $C(10, 5) + 1 = 253 \le 1000$입니다. $k = l = 8$이면 $C(12, 6) + 1 = 925 \le 1000$이므로 역시 되고, $k = l = 9$이면 $C(14, 7) + 1 = 3433$이므로 (5)만으로는 말할 수 없습니다.
:::

:::check[증명에서 Y 가 공집합일 수 있는가?]
없습니다. $|Y| \ge C(k + l - 5, k - 2) + 1$이고 이항계수는 $0$ 이상이므로 $Y$에는 원소가 있습니다. 귀납 단계에서 $k, l \ge 3$이면 $0 \le k - 2 \le k + l - 5$이므로 이 이항계수는 $1$ 이상이고, $Y$의 원소는 둘 이상입니다.
:::
