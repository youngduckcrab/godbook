---
title: 로저스–라마누잔 항등식
title_en: The Rogers–Ramanujan Identities
aliases: ["로저스-라마누잔 등식", "로저스–라마누잔 등식", "Rogers–Ramanujan identities"]
kind: theorem
field: combinatorics
msc: ["11P84", "05A30", "33D15"]
level: undergrad
summary: "지수가 제곱수인 두 q-급수가 5로 나눈 나머지로 인수를 고른 무한곱과 같다는 로저스–라마누잔 항등식을 형식적 멱급수의 등식으로 증명한다. 유한한 꼴에서 항마다 극한을 취하고 남은 교대합을 야코비 삼중곱으로 곱으로 바꾼다."
requires: [ring, formal-power-series, summable-family-of-power-series, q-shifted-factorial, q-binomial-coefficient, coefficientwise-limit, limits-of-q-binomial-coefficients, jacobi-triple-product, finite-rogers-ramanujan-identities, euler-q-exponential-identities]
proof: full
sources:
  - ref: cigler-rogers-ramanujan-polynomial-versions
    loc: "(13), (14), p. 4"
    checked: original
    note: "(1)이 (13), (14)이다. 출처는 유한한 꼴에서 n 을 무한대로 보내면 얻는다고만 하고 다른 문헌을 가리키며, 극한과 합의 순서는 적지 않는다. 출처는 오른쪽을 교대합인 채로 두고 이 두 식을 첫째, 둘째 로저스–라마누잔 항등식이라 부른다. (2)와 (3)의 곱으로 바꾸는 단계는 그 자리에 적혀 있지 않다."
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.5. References, p. 274"
    checked: original
    note: "(3)의 두 등식을 증명 없이 진술한다. 법 5 로 ±1 이나 ±2 와 합동인 항으로 된 분할을 세는 데 쓸 수 있다고 적고, q-이항계수의 극한(Proposition 4.4.28)과 야코비 삼중곱 등식으로 증명할 수 있다며 다른 글을 가리킨다."
  - ref: gasper-q-series-lecture-notes
    loc: "4.2 Expansion, summation and transformation formulas, (4.2.11), (4.2.12), p. 29"
    checked: original
    note: "|q| < 1 인 수렴하는 급수로 적은 두 등식이다. 오른쪽은 (2)의 세 무한곱을 (q; q)_∞ 로 나눈 꼴이다. 출처는 왓슨이 자신의 변환 공식의 극한과 야코비 삼중곱으로 비교적 간단한 증명을 주었다고 적고, 초기의 역사는 하디의 책을 가리킨다."
  - ref: afp-partitions-and-q-series
    loc: "rogers_ramanujan_aux, Rogers_Ramanujan/Rogers_Ramanujan.thy:90; rogers_ramanujan_complex, 같은 파일:192"
    checked: original
    note: "192 행이 |q| < 1 인 복소수 q 에 대한 (3)의 두 등식이고, 90 행이 야코비 삼중곱으로 (2)에 해당하는 교대합을 곱으로 바꾸는 보조정리이다. 768 행은 실수 q 의 경우이다."
  - ref: bal-bhatnagar-partition-frequency
    loc: "Example 4.1, pp. 15–16"
    checked: original
    note: "이웃한 항의 차가 2 이상인 분할의 개수를 처음 몇 개 적고, 그것을 1 − q^k 의 거듭제곱의 곱으로 쓸 때의 지수를 차례로 구해 (3)의 첫째 등식의 곱을 추측하는 예이다. 증명은 아니다. 예시 '낮은 차수의 계수'의 수열이 그 처음 여덟 값이고, 반례 '지수를 $k^2 + 2k$로 한 번 더 밀기'도 낮은 차수부터 곱의 지수를 차례로 정한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$은 단위원을 갖는 가환환([[ring|환]]의 뜻)이고, $R[[{q}]]$는 부정원을 $q$로 쓴 [[formal-power-series|형식적 멱급수환]]이다. 무한합은 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 합이고, $(q; q)_k$와 $(q^r; q^5)_{\infty}$는 [[q-shifted-factorial|q-포흐하머 기호]]의 것이다. $\frac{g}{f}$는 가역인 $f$에 대하여 $g f^{-1}$이다. 아래의 분모는 모두 가역이고 나오는 족은 모두 합산 가능하다. $j$가 정수이면 $j(5j-1)/2$와 $j(5j-3)/2$는 $0$ 이상인 정수이다. $R[[{q}]]$에서 다음이 성립한다.

1. (교대합의 꼴)
   $$
   \begin{aligned}
   &\sum_{k \ge 0} \frac{q^{k^2}}{(q; q)_k} \\
   &\quad = \frac{1}{(q; q)_{\infty}} \sum_{j \in \mathbb{Z}} (-1)^j q^{j(5j-1)/2} \\
   &\sum_{k \ge 0} \frac{q^{k^2+k}}{(q; q)_k} \\
   &\quad = \frac{1}{(q; q)_{\infty}} \sum_{j \in \mathbb{Z}} (-1)^j q^{j(5j-3)/2}
   \end{aligned}
   $$
2. (교대합을 곱으로)
   $$
   \begin{aligned}
   &\sum_{j \in \mathbb{Z}} (-1)^j q^{j(5j-1)/2} \\
   &\quad = (q^2; q^5)_{\infty} (q^3; q^5)_{\infty} (q^5; q^5)_{\infty} \\
   &\sum_{j \in \mathbb{Z}} (-1)^j q^{j(5j-3)/2} \\
   &\quad = (q; q^5)_{\infty}\, (q^4; q^5)_{\infty}\, (q^5; q^5)_{\infty}
   \end{aligned}
   $$
3. (로저스–라마누잔 항등식)
   $$
   \begin{aligned}
   \sum_{k \ge 0} \frac{q^{k^2}}{(q; q)_k} &= \frac{1}{(q; q^5)_{\infty}\, (q^4; q^5)_{\infty}} \\
   \sum_{k \ge 0} \frac{q^{k^2+k}}{(q; q)_k} &= \frac{1}{(q^2; q^5)_{\infty}\, (q^3; q^5)_{\infty}}
   \end{aligned}
   $$
:::

:::english
$R$ is a commutative ring with unity (in the sense of the entry on rings), and $R[[{q}]]$ is the ring of formal power series with the indeterminate written $q$. Infinite sums are sums of summable families of power series, and $(q; q)_k$ and $(q^r; q^5)_{\infty}$ are as in the entry on the $q$-Pochhammer symbol. $\frac{g}{f}$ means $g f^{-1}$ for a unit $f$. All denominators below are units, and all families that occur are summable. If $j$ is an integer, then $j(5j-1)/2$ and $j(5j-3)/2$ are integers that are at least $0$. The following hold in $R[[{q}]]$.

1. (The form with alternating sums)
   $$
   \begin{aligned}
   &\sum_{k \ge 0} \frac{q^{k^2}}{(q; q)_k} \\
   &\quad = \frac{1}{(q; q)_{\infty}} \sum_{j \in \mathbb{Z}} (-1)^j q^{j(5j-1)/2} \\
   &\sum_{k \ge 0} \frac{q^{k^2+k}}{(q; q)_k} \\
   &\quad = \frac{1}{(q; q)_{\infty}} \sum_{j \in \mathbb{Z}} (-1)^j q^{j(5j-3)/2}
   \end{aligned}
   $$
2. (The alternating sums as products)
   $$
   \begin{aligned}
   &\sum_{j \in \mathbb{Z}} (-1)^j q^{j(5j-1)/2} \\
   &\quad = (q^2; q^5)_{\infty} (q^3; q^5)_{\infty} (q^5; q^5)_{\infty} \\
   &\sum_{j \in \mathbb{Z}} (-1)^j q^{j(5j-3)/2} \\
   &\quad = (q; q^5)_{\infty}\, (q^4; q^5)_{\infty}\, (q^5; q^5)_{\infty}
   \end{aligned}
   $$
3. (The Rogers–Ramanujan identities)
   $$
   \begin{aligned}
   \sum_{k \ge 0} \frac{q^{k^2}}{(q; q)_k} &= \frac{1}{(q; q^5)_{\infty}\, (q^4; q^5)_{\infty}} \\
   \sum_{k \ge 0} \frac{q^{k^2+k}}{(q; q)_k} &= \frac{1}{(q^2; q^5)_{\infty}\, (q^3; q^5)_{\infty}}
   \end{aligned}
   $$
:::

## 직관

[[euler-q-exponential-identities|오일러의 두 q-급수]]에서 $z = 1$로 두면 분자가 $q^k$인 급수와 $q^{k(k+1)/2}$인 급수는 모두 무한곱입니다. 앞의 것은 $\frac{1}{(q; q)_{\infty}}$, 뒤의 것은 $(-q; q)_{\infty}$입니다. 이번에는 분자가 $q^{k^2}$이나 $q^{k^2+k}$인 급수입니다. 이것도 무한곱이 되고, 그 곱에는 뜻밖에 $5$로 나눈 나머지가 나타납니다.

$5$가 어디에서 오는지는 지수에서 볼 수 있습니다. 두 q-이항계수의 곱의 교대합에 있던 지수 $j(3j-1)/2$에, $k^2$을 $(k-j)(k+j)$와 $j^2$으로 나눌 때 나온 $j^2$이 더해져 $j(5j-1)/2$이 되었습니다. [[jacobi-triple-product|야코비 삼중곱]]에서 이차항의 계수가 $\frac{5}{2}$인 합은 밑이 $q^5$인 세 무한곱의 곱입니다.

$(q; q)_{\infty}$의 인수를 $5$로 나눈 나머지에 따라 다섯 곱으로 나누면, (2)의 세 곱이 그 가운데 셋을 지웁니다. 첫째 등식에서는 나머지가 $1$과 $4$인 것이 분모에 남고, 둘째 등식에서는 $2$와 $3$인 것이 남습니다.

## 증명

:::idea
[[finite-rogers-ramanujan-identities|유한한 꼴]]의 오른쪽에서 $j$번째 항의 q-이항계수는 $n$이 커질 때 $j$와 무관한 극한 $\frac{1}{(q; q)_{\infty}}$로 간다. 극한을 취한 뒤 분모를 밖으로 꺼내고 삼중곱을 쓴다.
:::

:::hint
항별 극한을 쓰려면 $|j|$가 클 때 $q$의 지수가 $n$과 상관없이 커야 한다. $j(5j-3)/2 \ge |j|$를 확인하라.
:::

:::hint
삼중곱에서 $k = 5$, $u = -1$로 두고 $l$을 $-2$와 $-1$로 잡는다.
:::

:::proof
극한은 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 것이고 q-이항계수의 값은 [[q-binomial-coefficient|q-이항계수]]의 것이다.

**지수의 어림.** 모든 정수 $j$에서 $j(5j-1)/2 \ge |j|$이고 $j(5j-3)/2 \ge |j|$이다. $j = 0$이면 모두 $0$이다. $j \ge 1$이면 $(5j-1)/2 \ge 2$이고 $(5j-3)/2 \ge 1$이다. $j \le -1$이면 $j(5j-1)/2 = |j|(5|j|+1)/2 \ge 3|j|$이고 $j(5j-3)/2 = |j|(5|j|+3)/2 \ge 4|j|$이다.

**1의 증명.** $n \ge 0$인 정수마다 유한한 꼴의 (1), (2)를 $R[[{q}]]$에서 $Q = q$에 쓴다. 왼쪽은 $k > n$이면 $\genfrac{[}{]}{0pt}{}{n}{k}_{q} = 0$이므로 $k \ge 0$ 전체에 걸친 합이다. 양쪽에서 $n \to \infty$로 갈 때 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (7)을 쓴다.

왼쪽: $k$를 고정하면 [[limits-of-q-binomial-coefficients|q-이항계수의 계수별 극한]]의 (2)의 (i)에 의해 $q^{k^2} \genfrac{[}{]}{0pt}{}{n}{k}_{q}$는 $\frac{q^{k^2}}{(q; q)_k}$로 수렴한다. $N \ge 0$이고 $k > N$이면 $k^2 \ge k > N$이므로 모든 $n$에서 $k$번째 항의 $N$차까지의 계수가 $0$이다. 그러므로 (1)의 첫째 급수는 합산 가능하고 왼쪽은 그 합으로 수렴한다. $q^{k^2+k}$에서도 같다.

오른쪽: $j$를 고정하면 같은 항목의 (3)에 의해
$$
\begin{aligned}
\lim_{n \to \infty} \genfrac{[}{]}{0pt}{}{2n}{n-2j}_{q} &= \frac{1}{(q; q)_{\infty}}, \\
\lim_{n \to \infty} \genfrac{[}{]}{0pt}{}{2n+1}{n+1-2j}_{q} &= \frac{1}{(q; q)_{\infty}}
\end{aligned}
$$
이다. 앞의 것은 $r = 0$이고 가운데에서의 거리가 $-2j$인 경우이고, 뒤의 것은 $r = 1$이고 거리가 $1 - 2j$인 경우이다. $N \ge 0$이면 $E = \{j \in \mathbb{Z} : |j| \le N\}$으로 둔다. $|j| > N$이면 지수의 어림에 의해 모든 $n$에서 $j$번째 항의 $N$차까지의 계수가 $0$이다. 그러므로 첫째 등식의 오른쪽은
$$
\sum_{j \in \mathbb{Z}} (-1)^j q^{j(5j-1)/2} \cdot \frac{1}{(q; q)_{\infty}}
$$
로 수렴한다. 지수의 어림에 의해 $\bigl( (-1)^j q^{j(5j-1)/2} \bigr)_{j \in \mathbb{Z}}$도 합산 가능하므로(합산 가능한 족의 (2)의 (i)), 같은 항목의 (5)의 (ii)에 의해 $\frac{1}{(q; q)_{\infty}}$을 밖으로 꺼낼 수 있다. 둘째 등식에서도 같다. 계수별 극한은 하나뿐이므로 (1)이다.

**2의 증명.** 야코비 삼중곱의 (3)을 $k = 5$, $u = -1$에 쓴다. $l = -2$이면
$$
\begin{aligned}
&(q^5; q^5)_{\infty}\, (q^3; q^5)_{\infty}\, (q^2; q^5)_{\infty} \\
&\quad = \sum_{n \in \mathbb{Z}} (-1)^n q^{5n(n+1)/2 - 2n}
\end{aligned}
$$
이고 지수는 $n(5n+1)/2$이다. 합의 $n$을 $-j$로 바꾸면 첫째 등식이다. $l = -1$이면 왼쪽은 $(q^5; q^5)_{\infty} (q^4; q^5)_{\infty} (q; q^5)_{\infty}$이고 지수는 $5n(n+1)/2 - n = n(5n+3)/2$이다. 다시 $n$을 $-j$로 바꾸면 둘째 등식이다.

**3의 증명.** q-포흐하머 기호의 (4)에 의해 $(q; q)_{\infty} = \prod_{r=1}^{5} (q^r; q^5)_{\infty}$이고, 다섯 인수는 모두 가역이다(같은 항목의 (3)). (2)를 (1)에 넣고 세 인수를 지우면 (3)이다.
:::

## 예시와 반례

:::example[낮은 차수의 계수]
첫째 급수의 처음 세 항은 $1$, $\frac{q}{1-q} = q + q^2 + q^3 + \cdots$, $\frac{q^4}{(1-q)(1-q^2)} = q^4 + q^5 + 2q^6 + 2q^7 + \cdots$이고 넷째 항은 $q^9$의 배수입니다. 더하면
$$
\begin{aligned}
&1 + q + q^2 + q^3 + 2q^4 \\
&\quad + 2q^5 + 3q^6 + 3q^7 + \cdots
\end{aligned}
$$
입니다. 오른쪽은 $\frac{1}{(1-q)(1-q^4)(1-q^6) \cdots}$이고, $6$차 계수는 $1$, $4$, $6$만 항으로 쓰는 $6$의 분할 $(6)$, $(4, 1, 1)$, $(1^6)$의 개수 $3$입니다.
:::

:::example[교대합의 처음 몇 항]
(2)의 두 합은 다음과 같이 시작합니다.
$$
\begin{aligned}
&1 - q^2 - q^3 + q^9 + q^{11} - q^{21} - \cdots \\
&1 - q - q^4 + q^7 + q^{13} - q^{18} - \cdots
\end{aligned}
$$
첫째 합과 $\frac{1}{(q; q)_{\infty}} = 1 + q + 2q^2 + 3q^3 + 5q^4 + \cdots$의 곱에서 $4$차 계수는 $5 - 2 - 1 = 2$입니다. 앞의 예시의 계수와 같습니다.
:::

:::counterexample[지수를 $k^2 + 2k$로 한 번 더 밀기]
$\sum_{k \ge 0} \frac{q^{k^2+2k}}{(q; q)_k} = 1 + q^3 + q^4 + q^5 + q^6 + q^7 + 2q^8 + \cdots$은 자연수의 집합 $A$로 $\prod_{i \in A} \frac{1}{1 - q^i}$ 꼴로 쓸 수 없습니다. 그런 $A$가 있다면 낮은 차수부터 비교해 $A$의 원소가 차례로 정해집니다. $14$ 이하에서는 $3, 4, 5, 10, 11, 12$가 $A$에 속하고 나머지는 속하지 않아야 합니다. 그런데 이 여섯 수만 항으로 쓰는 $15$의 분할은 $(12, 3)$, $(11, 4)$, $(10, 5)$, $(5^3)$, $(5, 4, 3, 3)$, $(4^3, 3)$, $(3^5)$의 $7$개이고, 왼쪽의 $15$차 계수는 $6$입니다. $A$에 $15$를 넣어도 개수는 늘기만 합니다.
:::

## 확인 질문

:::check[증명에서 $q$에 수를 넣거나 수렴을 따진 곳이 있는가?]
없습니다. 유한한 등식은 $\mathbb{Z}[q]$의 다항식의 등식이고, 극한은 계수마다 어느 번호부터 값이 바뀌지 않는다는 뜻의 극한입니다. 항별 극한을 정당화한 것은 지수 $k^2$과 $j(5j-3)/2$이 커져서 정해진 차수의 계수에 유한 개의 항만 영향을 준다는 것입니다.
:::

:::check[(1)의 첫째 식에서 $j = 1$과 $j = -1$인 항의 지수는 얼마이고, 둘째 식에서는 얼마인가?]
첫째 식의 $j(5j-1)/2$은 $j = 1$에서 $2$, $j = -1$에서 $3$입니다. 둘째 식의 $j(5j-3)/2$은 $j = 1$에서 $1$, $j = -1$에서 $4$입니다. 이 지수들은 (2)의 곱에서 가장 먼저 나오는 인수 $1 - q^2$, $1 - q^3$과 $1 - q$, $1 - q^4$의 지수와 같습니다.
:::
