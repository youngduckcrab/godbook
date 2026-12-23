---
title: 구간의 덮음 보조정리
title_en: Covering Lemma for Intervals
aliases: [덮음 보조정리, f-덮는다, 구간의 사슬, 첫 해와 마지막 해, covering lemma, covering relation, chain of intervals, itinerary lemma]
kind: lemma
field: dynamical-systems
msc: ["37E05", "26A18", "37C25"]
level: undergrad
summary: 닫힌구간 위의 연속함수가 어떤 값을 가지면 그 값을 갖는 첫 점과 마지막 점이 있고, 첫 점 앞에서는 함숫값이 그 값의 한쪽에 머문다. 구간의 상이 다른 구간을 품을 때 정확히 그 구간으로 가는 부분구간이 있음을 보이고, 이것을 이어 붙여 정해진 구간들을 차례로 지나 제자리로 돌아오는 점을 얻는다.
requires: [set, subset, function, image-and-preimage, function-composition, mathematical-induction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, upper-bound-and-supremum, least-upper-bound-property, infimum-exists, interval, real-valued-function, continuous-function, continuity-of-sum-and-product, intermediate-value-theorem, iterates-of-a-map, monotone-interval-maps, logistic-map]
sources:
  - ref: du-sharkovsky-proofs
    loc: "2절 Preliminary results, Lemma 2, Lemma 4, Lemma 5 (pp.3–4)"
    checked: original
    note: "출처 Lemma 4 가 (5)이고, 끝점을 '마지막 점 c 와 그 뒤의 첫 점 d' 로 잡는 증명도 같다. Lemma 5 가 (6)의 둘째 문장이다. 출처는 마지막 구간에서 거꾸로 부분구간을 잡아 가고, 이 항목은 앞에서부터 줄여 가는 귀납법을 쓴다. 출처는 닫힌 부분구간 위의 최솟값과 최댓값이 있다는 것을 따로 적지 않고 쓰며, 이 항목은 그것을 (1)–(3)으로 진술하고 증명한다."
  - ref: teschl-ode-dynamical-systems
    loc: "11.2절 Sarkovskii's theorem, Lemma 11.1 의 증명의 (i), (ii) (p.294), Problem 11.2 (p.295); 11.1절 Period doubling, (11.6) (p.293)"
    checked: original
    note: "출처의 (i)이 (5), (ii)가 (4)의 앞부분이다. 출처는 두 사실의 증명을 Problem 11.2 로 남긴다. 예시 '로지스틱 사상의 두 반쪽'의 두 점은 출처 (11.6)의 두 점에 μ = 4 를 넣은 것이다."
  - ref: ruette-chaos-on-the-interval
    loc: "1.4절 Chains of intervals and periodic points, Lemma 1.11, Definition 1.12, Lemma 1.13 과 그 증명 (pp.7–8)"
    checked: original
    note: "출처 Lemma 1.11 이 (4), Definition 1.12 의 'cover' 가 '덮는다', Lemma 1.13 의 (i), (ii)가 (6)이다. 출처의 귀납법도 앞에서부터 줄여 간다. 출처의 구간은 한 점일 수 있고, 이 항목의 닫힌구간은 [a, b] (a < b) 뿐이다."
  - ref: lebl-basic-analysis
    loc: "3.3.3소절 Exercises, Exercise 3.3.10 (p.137)"
    checked: original
    note: "연속함수 f : [0, 1] → [0, 1] 에 고정점이 있음을 보이라는 연습문제이다. (4)에서 J = [0, 1] 이고 f(J) ⊆ J 인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
proof: full
---

:::statement
닫힌구간은 [[interval|구간]]의 것, 곧 $a < b$인 실수 $a$, $b$의 $[a, b]$이다. 연속함수는 [[continuous-function]]의 것, $\min$과 $\max$는 [[upper-bound-and-supremum]]의 집합의 최솟값과 최댓값이고, 반복 $f^n$과 구간 사상은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이다.

**덮는다.** $f$가 $\mathbb{R}$의 부분집합 $S$ 위의 실함수이고 $J$, $K$가 닫힌구간이며 $J \subseteq S$라 하자. $J$가 $K$를 **$f$-덮는다**($J$ $f$-covers $K$)는 것은 정확히 $K \subseteq f(J)$일 때이다.

**같은 쪽.** $c$가 실수일 때, 두 실수가 **$c$의 같은 쪽에 있다**는 것은 둘 다 $c$보다 작거나 둘 다 $c$보다 크다는 뜻이다.

$a < b$이고 $F : [a, b] \to \mathbb{R}$가 연속함수, $c$가 실수이며 $E = \{x \in [a, b] : F(x) = c\}$라 하자.

1. (첫 해와 마지막 해) $E \ne \emptyset$이면 $\min E$와 $\max E$가 있다.
2. (해가 없는 곳의 부호)
   - (i) $E = \emptyset$이면 $F(x)$($x \in [a, b]$)는 모두 $c$의 같은 쪽에 있다.
   - (ii) $F(a) < c < F(b)$이거나 $F(b) < c < F(a)$이면 $E \ne \emptyset$이고 $a < \min E \le \max E < b$이다.
   - (iii) $E \ne \emptyset$이라 하자. $a \le x < \min E$이면 $F(x)$와 $F(a)$는 $c$의 같은 쪽에 있고, $\max E < x \le b$이면 $F(x)$와 $F(b)$는 $c$의 같은 쪽에 있다.
3. (첫 고정점과 마지막 고정점) $G : [a, b] \to \mathbb{R}$가 연속함수이면, (1)과 (2)는 $F(x) = G(x) - x$, $c = 0$으로 쓸 수 있다. 곧 $E = \{x \in [a, b] : G(x) = x\}$가 공집합이 아니면 $\min E$와 $\max E$가 있고, $G(a) - a$와 $G(b) - b$ 가운데 하나가 양수이고 다른 하나가 음수이면 $E \ne \emptyset$이고 $a < \min E \le \max E < b$이다. $\min E$ 앞에서 $G(x) - x$의 부호는 $G(a) - a$의 부호와 같고, $\max E$ 뒤에서는 $G(b) - b$의 부호와 같다.
4. (고정점) $J$가 닫힌구간이고 $f : J \to \mathbb{R}$가 연속함수이며, $J$가 $J$를 $f$-덮거나 $f(J) \subseteq J$이면, $f(x) = x$인 $x \in J$가 있다.
5. (부분구간으로 줄이기) $J$가 닫힌구간이고 $f : J \to \mathbb{R}$가 연속함수이며 $J$가 닫힌구간 $K = [c, d]$를 $f$-덮으면, 닫힌구간 $J_1 = [a_1, b_1] \subseteq J$이 있어 $f(J_1) = K$이고 $\{f(a_1), f(b_1)\} = \{c, d\}$이다.
6. (사슬) $f$가 구간 $I$ 위의 구간 사상이고 $n$이 자연수이며, $J_0, J_1, \dots, J_n$이 $I$에 포함되는 닫힌구간들이고 $0 \le k \le n - 1$인 모든 $k$에서 $J_k$가 $J_{k+1}$을 $f$-덮는다고 하자. 그러면 닫힌구간 $L \subseteq J_0$이 있어 $f^n(L) = J_n$이고 $0 \le k \le n$인 모든 $k$에서 $f^k(L) \subseteq J_k$이다. 특히 $J_n = J_0$이면, $f^n(x) = x$이고 $0 \le k \le n - 1$인 모든 $k$에서 $f^k(x) \in J_k$인 $x \in J_0$이 있다.

(6)의 $x$는 $f^n(x) = x$를 만족할 뿐이고, 가장 작은 주기가 $n$이라는 말은 아니다.
:::

:::english
Closed intervals are the sets $[a, b]$ with $a < b$. A closed interval $J$ **$f$-covers** a closed interval $K$ if $K \subseteq f(J)$. Let $F : [a, b] \to \mathbb{R}$ be continuous, $c \in \mathbb{R}$, $E = \{x : F(x) = c\}$. (1) If $E \ne \emptyset$, then $\min E$ and $\max E$ exist. (2) If $E = \emptyset$, all values of $F$ lie on the same side of $c$; if $c$ lies strictly between $F(a)$ and $F(b)$, then $a < \min E \le \max E < b$; before $\min E$ the values stay on the side of $F(a)$, after $\max E$ on the side of $F(b)$. (3) The same holds for $G(x) - x$ and $0$, i.e. for the first and last fixed points of $G$. (4) If $J$ $f$-covers itself, or $f(J) \subseteq J$, then $f$ has a fixed point in $J$. (5) If $J$ $f$-covers $K = [c, d]$, there is a closed interval $J_1 \subseteq J$ with $f(J_1) = K$ whose endpoints are mapped onto $\{c, d\}$. (6) If $f : I \to I$ is an interval map and $J_k$ $f$-covers $J_{k+1}$ for $0 \le k < n$, there is a closed interval $L \subseteq J_0$ with $f^n(L) = J_n$ and $f^k(L) \subseteq J_k$ for all $k$. If moreover $J_n = J_0$, there is $x \in J_0$ with $f^n(x) = x$ and $f^k(x) \in J_k$ for $0 \le k < n$.
:::

## 직관

연속함수의 그래프가 높이 $c$의 수평선을 지난다면, 왼쪽에서부터 훑어 가다가 처음 만나는 점이 있습니다. 당연해 보이지만 닫힌구간과 연속이 모두 필요합니다. 만나는 점들이 어떤 점으로 끝없이 다가가기만 하고 그 점 자신은 만나는 점이 아닐 수도 있기 때문입니다. 연속이면 다가간 점에서도 높이가 $c$이고, 닫힌구간이면 그 점이 정의역 안에 있습니다. 처음 만나기 전까지는 그래프가 수평선의 한쪽에만 있습니다. 건너가려면 만나야 하니까요. (1)–(3)은 이 이야기이고, 이 단원의 증명들은 "첫 점"과 "마지막 점"을 거듭 잡으면서 나아갑니다.

"$J$가 $K$를 $f$-덮는다"는 $J$를 $f$로 늘이거나 접어 옮긴 모양이 $K$를 빠짐없이 가린다는 뜻입니다. 옮긴 모양은 $K$ 밖으로 비어져 나올 수 있습니다. (5)는 비어져 나온 부분을 $J$ 쪽에서 미리 잘라 내어 딱 $K$만 가리게 만들 수 있다는 말입니다. 양 끝이 $c$와 $d$로 가는 구간 가운데 가장 짧게 자르면 중간에 넘치지 않습니다.

(6)은 이 자르기를 이어 붙인 것입니다. $J_0$에서 출발해 $J_1$로, 다시 $J_2$로 가는 점들만 남기며 $J_0$을 조금씩 줄여 갑니다. 끝까지 살아남은 구간 $L$은 $n$걸음 뒤에 $J_n$ 전체를 가립니다. $J_n = J_0$이면 $L$은 자기 자신보다 큰 구간을 가리므로, (4)에 의해 $n$걸음 만에 제자리로 돌아오는 점이 $L$ 안에 있습니다. 방문할 구간의 차례표를 먼저 적어 놓으면, 그 차례대로 다니다가 돌아오는 점이 있다는 것입니다.

## 증명

:::idea
(1)은 하한과 상한이 해라는 것을 연속으로 보인다. (2)는 사잇값 정리이다. (5)는 값 $c$를 갖는 마지막 점과 그 뒤에서 값 $d$를 갖는 첫 점 사이를 잡는다. (6)은 (5)를 $f^{n+1}$에 쓰는 귀납법이다.
:::

:::hint
$s = \inf E$라 하고 $F(s) \ne c$라고 가정해 보라. $s$ 가까이에서 $F$의 값은 어떠한가?
:::

:::hint
(5)에서 $f(p) = c$, $f(q) = d$, $p < q$라 하자. $[p, q]$에서 값이 $c$인 마지막 점 $u$를 잡고, $[u, q]$에서 값이 $d$인 첫 점 $v$를 잡아라.
:::

:::hint
(6)에서 $f^n(L) = J_n$이면 $f^{n+1}(L) = f(J_n)$이다. (5)를 $L$ 위의 함수 $f^{n+1}$에 써라.
:::

:::proof
**1의 증명.** $E$는 공집합이 아니고 $a$가 하계, $b$가 상계이므로 [[infimum-exists|하한의 존재]]의 (4)와 [[least-upper-bound-property|최소상계 성질]]에 의해 $s = \inf E$와 $t = \sup E$가 있다. $E$의 원소 $x$를 하나 잡으면 $a \le s \le x \le t \le b$이므로 $s, t \in [a, b]$이다.

$F(s) \ne c$라 하자. [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)과 [[continuous-function]]의 (4)에 의해 $F(x) - c$로 정한 함수는 연속이므로, [[continuous-function]]의 (7)에 의해 $x \in [a, b]$, $|x - s| < \delta$인 모든 $x$에서 $F(x) \ne c$인 양의 실수 $\delta$가 있다. 그런데 [[upper-bound-and-supremum]]의 (4)에 의해 $s \le x < s + \delta$인 $x \in E$가 있고, 이 $x$에서 $F(x) = c$이므로 모순이다. 따라서 $s \in E$이고 같은 항목의 (3)에 의해 $s = \min E$이다. $t - \delta < x \le t$인 $x \in E$가 있다는 것을 쓰면 같은 방법으로 $t = \max E$이다.

**2의 증명.** (i) $F(x_1) < c < F(x_2)$인 $x_1, x_2 \in [a, b]$가 있으면 $x_1 \ne x_2$이고, $x_1$과 $x_2$를 끝점으로 하는 닫힌구간에 [[intermediate-value-theorem|사잇값 정리]]의 (1)과 (3)을 쓰면 $F(x) = c$인 $x$가 있어 $E \ne \emptyset$이다. $E = \emptyset$이면 모든 $F(x)$는 $c$가 아니고 이런 $x_1$, $x_2$가 없으므로 모두 $c$의 같은 쪽에 있다.

(ii) 사잇값 정리의 (1)에 의해 $E \ne \emptyset$이다. $F(a) \ne c$이고 $F(b) \ne c$이므로 $a, b \notin E$이고, 따라서 $a < \min E$이고 $\max E < b$이다.

(iii) $a \le x < \min E$라 하자. $x = a$이면 분명하다($F(a) \ne c$이다). $a < x$이면 $[a, x]$에는 $F$의 값이 $c$인 점이 없으므로, $F$를 $[a, x]$로 제한한 연속함수([[continuous-function]]의 (5))에 (i)을 쓰면 $F(x)$와 $F(a)$는 $c$의 같은 쪽에 있다. $\max E < x \le b$일 때는 $[x, b]$에 대하여 같다.

**3의 증명.** 항등함수는 연속이고([[continuous-function]]의 (4)) 연속함수의 차는 연속이므로 $F(x) = G(x) - x$로 정한 $F$는 연속함수이다. $G(x) = x$인 것은 정확히 $F(x) = 0$일 때이다.

**4의 증명.** $J = [a, b]$라 하자. $f(J) \subseteq J$이면 $f$는 $J$ 위의 구간 사상이므로 [[monotone-interval-maps|단조인 함수의 반복]]의 (1)에 의해 고정점이 있다. $J \subseteq f(J)$라 하자. $f(p) = a$, $f(q) = b$인 $p, q \in J$가 있고, $f(p) - p = a - p \le 0$이고 $f(q) - q = b - q \ge 0$이다. 둘 가운데 하나가 $0$이면 그 점이 고정점이다. 그렇지 않으면 $f(p) - p < 0 < f(q) - q$이므로 $p \ne q$이고, $p$와 $q$를 끝점으로 하는 닫힌구간에 (3)을 쓰면 $f(x) = x$인 $x$가 있다.

**5의 증명.** $c, d \in K \subseteq f(J)$이므로 $f(p) = c$, $f(q) = d$인 $p, q \in J$가 있고 $c < d$이므로 $p \ne q$이다.

*($p < q$인 경우.)* (1)에 의해 $u = \max\{x \in [p, q] : f(x) = c\}$가 있고 $f(q) = d \ne c$이므로 $u < q$이다. 다시 (1)에 의해 $v = \min\{x \in [u, q] : f(x) = d\}$가 있고 $f(u) = c \ne d$이므로 $u < v$이다. $J_1 = [u, v]$로 둔다. $f(u) = c$, $f(v) = d$이므로 사잇값 정리의 (2)에 의해 $K \subseteq f(J_1)$이다. 거꾸로 $x \in J_1$이라 하자. $x = u$이면 $f(x) = c$이고, $u < x \le v \le q$이면 (2)의 (iii)에 의해 $f(x)$는 $f(q) = d$와 함께 $c$의 같은 쪽에 있어 $f(x) > c$이다. $x = v$이면 $f(x) = d$이고, $u \le x < v$이면 (2)의 (iii)에 의해 $f(x)$는 $f(u) = c$와 함께 $d$의 같은 쪽에 있어 $f(x) < d$이다. 따라서 $f(x) \in [c, d]$이고 $f(J_1) = K$이다.

*($q < p$인 경우.)* $-f(x)$로 정한 연속함수 $-f$는 $(-f)(q) = -d$, $(-f)(p) = -c$이고 $-d < -c$이므로, 앞의 경우를 $-f$와 $[-d, -c]$에 쓰면 $(-f)(J_1) = [-d, -c]$이고 끝점이 $-d$와 $-c$로 가는 닫힌구간 $J_1 \subseteq J$이 있다. 부호를 바꾸면 $f(J_1) = [c, d]$이고 끝점은 $d$와 $c$로 간다.

**6의 증명.** $0$ 이상인 정수 $n$에 대하여, 조건을 만족하는 모든 $J_0, \dots, J_n$에 첫째 결론의 $L$이 있다는 것을 $n$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $n = 0$이면 $L = J_0$이다($f^0$은 항등함수이다). $n$에서 성립한다고 하고 $J_0, \dots, J_{n+1}$이 조건을 만족한다고 하자. 앞의 $J_0, \dots, J_n$에 대하여 $f^n(L) = J_n$이고 $f^k(L) \subseteq J_k$ ($0 \le k \le n$)인 닫힌구간 $L \subseteq J_0$이 있다. $f^{n+1}(L) = f(f^n(L)) = f(J_n)$은 $J_{n+1}$을 포함하고, $f^{n+1}$은 [[iterates-of-a-map|함수의 반복과 궤도]]의 (3)에 의해 연속이므로, $f^{n+1}$을 $L$로 제한한 함수에 (5)를 쓰면 $f^{n+1}(L') = J_{n+1}$인 닫힌구간 $L' \subseteq L$이 있다. $0 \le k \le n$이면 $f^k(L') \subseteq f^k(L) \subseteq J_k$이므로 $L'$이 $n + 1$일 때의 구간이다.

$J_n = J_0$이라 하자. $L \subseteq J_0 = f^n(L)$이므로 $L$은 $L$을 $f^n$-덮는다. (4)를 $L$ 위의 함수 $f^n$에 쓰면 $f^n(x) = x$인 $x \in L$이 있고, $f^k(x) \in f^k(L) \subseteq J_k$이다.
:::

## 예시와 반례

:::example[로지스틱 사상의 두 반쪽]
[[logistic-map|로지스틱 사상]] $f(x) = 4x(1 - x)$는 $[0, 1]$ 위의 구간 사상입니다. $J = \left[0, \frac12\right]$과 $K = \left[\frac12, 1\right]$에서 $f(0) = 0$, $f\left(\frac12\right) = 1$, $f(1) = 0$이므로, $J$와 $K$는 저마다 $[0, 1]$ 전체를 $f$-덮습니다. $J_0 = J$, $J_1 = K$, $J_2 = J$에 (6)을 쓰면 $f^2(x) = x$이고 $x \le \frac12 \le f(x)$인 $x$가 있습니다. 실제로 $x = \dfrac{5 - \sqrt5}{8}$이고 $f(x) = \dfrac{5 + \sqrt5}{8}$입니다. 두 수의 합은 $\frac54$, 곱은 $\frac{20}{64} = \frac{5}{16}$이므로
$$
\begin{aligned}
4x(1 - x) &= 4x\left(f(x) - \tfrac14\right) \\
&= \tfrac54 - x = f(x)
\end{aligned}
$$
이고, $x$와 $f(x)$의 자리를 바꾸어도 같은 계산이 됩니다.
:::

:::example[남는 부분을 잘라 내기]
같은 $f(x) = 4x(1 - x)$에서 $J = \left[0, \frac12\right]$은 $K = \left[\frac34, 1\right]$을 $f$-덮지만 $f(J) = [0, 1]$은 $K$보다 큽니다. $f(x) = \frac34$인 $J$의 점은 $\frac14$ 하나이고 $f(x) = 1$인 점은 $\frac12$ 하나이므로, (5)의 증명은 $J_1 = \left[\frac14, \frac12\right]$을 줍니다. $f$는 여기서 순증가하므로 $f(J_1) = \left[\frac34, 1\right]$입니다.
:::

:::counterexample[끝점의 함숫값만 맞춘 부분구간]
(5)에서 $f(a_1)$과 $f(b_1)$이 $c$와 $d$이기만 하면 되는 것은 아닙니다. $f(x) = 4x(1 - x)$와 $K = \left[0, \frac34\right]$에서 $f\left(\frac14\right) = \frac34$이고 $f(1) = 0$이지만, $\left[\frac14, 1\right]$의 상은 $f\left(\frac12\right) = 1$을 품으므로 $K$가 아닙니다. 값이 $\frac34$인 마지막 점 $\frac34$에서 출발하면 $f\left(\left[\frac34, 1\right]\right) = K$가 됩니다.
:::

:::counterexample[정의역이 닫힌구간이 아닐 때의 첫 해]
$0 < x \le 1$에서 $F(x) = 0$으로 정한 함수는 연속이지만, $F(x) = 0$의 해 전체는 $(0, 1]$이고 여기에는 최솟값이 없습니다. (1)은 정의역이 $[a, b]$일 때의 말입니다.
:::

:::counterexample[불연속일 때 사라지는 고정점]
$0 \le x < \frac12$이면 $f(x) = x + \frac12$, $\frac12 \le x \le 1$이면 $f(x) = x - \frac12$로 정한 $f$는 $[0, 1]$을 $[0, 1]$ 안으로 보냅니다. 그러나 $x \pm \frac12 = x$인 $x$는 없으므로 고정점이 없습니다. $f$는 $\frac12$에서 연속이 아니므로 (4)에 어긋나지 않습니다.
:::

## 확인 질문

:::check[차례표가 K, K 뿐일 때]
$f(x) = 4x(1 - x)$에서 $K = \left[\frac12, 1\right]$은 자기 자신을 $f$-덮습니다. $J_0 = J_1 = J_2 = K$에 (6)을 쓰면 어떤 점이 나올까요? 그 점은 주기 $2$인 점일까요?

---

$f^2(x) = x$이고 $x$와 $f(x)$가 모두 $K$에 있는 점입니다. $f$의 고정점은 $0$과 $\frac34$이고, 주기 $2$인 점은 앞의 예시의 $\frac{5 \pm \sqrt5}{8}$ 둘뿐입니다. $f^2(x) = x$는 $4$차방정식이라 해가 많아야 $4$개이기 때문입니다. $\frac{5 - \sqrt5}{8} < \frac12$이므로 주기 $2$인 두 점은 이 차례표를 따르지 않고, 나오는 점은 고정점 $\frac34$입니다. 차례표가 같은 구간의 되풀이이면 (6)의 $n$이 가장 작은 주기가 아닐 수 있습니다.
:::

:::check[x³ − x 의 첫 해와 마지막 해]
$[-2, 2]$ 위의 $F(x) = x^3 - x$와 $c = 0$에서 $\min E$와 $\max E$를 구하고, (2)의 (iii)이 말하는 부호를 확인해 보세요. $\min E$와 $\max E$ 사이에서도 부호가 정해질까요?

---

$x^3 - x = x(x - 1)(x + 1)$이므로 $E = \{-1, 0, 1\}$이고 $\min E = -1$, $\max E = 1$입니다. $F(-2) = -6 < 0$이고 $-2 \le x < -1$에서 $F(x) < 0$입니다. $F(2) = 6 > 0$이고 $1 < x \le 2$에서 $F(x) > 0$입니다. 두 점 사이에서는 정해지지 않습니다. $(-1, 0)$에서는 양수이고 $(0, 1)$에서는 음수입니다. (2)는 첫 해의 앞과 마지막 해의 뒤에 대해서만 말합니다.
:::
