---
title: 걸음 수를 세는 예
title_en: Examples of Counting Steps
aliases: [호너의 방법, 최댓값 찾기, 다항식의 값과 곱셈 횟수, 호제법의 걸음 수의 상한, Horner's method, finding the maximum]
kind: proposition
field: computer-science
msc: ["68W40"]
level: undergrad
summary: 가장 큰 수 찾기, 다항식의 값을 정의대로 구하기와 호너의 방법, 유클리드 호제법, 정수 로그 구하기를 상태와 다음 상태로 적고, 저마다 멈춘다는 것과 답이 맞다는 것, 비교나 곱셈의 횟수를 증명한다.
requires: [algorithm-and-step-count, asymptotic-notation, integer-logarithm, prime-number, well-ordering-principle, mathematical-induction, strong-induction, division-theorem, greatest-common-divisor, euclidean-algorithm, floor-function, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, absolute-value, maximum-of-finite-set, finite-sum-of-reals]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "Polynomials and Their Evaluation, src/S81.xml:43–86; The Euclidean Algorithm, src/S114.xml:77–124; 부록 The Invariant Relation Theorem 의 연습문제 2번, src/App-Alg2.xml:86–107"
    checked: original
    note: "출처는 삼차식을 정의대로 계산하면 곱셈이 5번이고(거듭제곱을 이어서 쓴다) 호너의 방법으로는 3번임을 예로 센다. 이 항목의 (2)는 거듭제곱을 항마다 처음부터 다시 곱하는 방법이어서 삼차식에서 6번이다. (3)은 출처의 호너의 방법을 상태로 적은 것이다. 11.4절은 (a, b) 를 (b, r) 로 바꾸어 가는 호제법의 표를 (99, 53) 에서 적는데, 예시 '호제법을 $119$와 $45$에서'와 같은 방법이다. 몫이 늘 1 이면 가장 오래 걸린다는 것도 적는다. 부록의 연습문제 2번은 호제법을 반복문으로 적고 gcd(r0, r1) = gcd(a, b) 를 불변식으로 하여 맞다는 것을 보이게 한다. (4)와 같은 불변식이다."
  - ref: erickson-algorithms
    loc: "0.6절 Analyzing Algorithms, p.15; 1장 연습문제 25, p.57–58"
    checked: original
    note: "출처 p.15 는 노래에서 한 낱말이 몇 번 나오는지를 세는 것으로 걸음을 세는 법을 설명한다. 연습문제 25 는 나머지를 쓰는 호제법이 최대공약수를 구한다는 것의 증명과 실행 시간을 묻는다. (4)는 나눗셈의 횟수만 센다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Finding Greatest Common Divisors, source/s_induction_recursion.ptx:157–258"
    checked: original
    note: "출처는 나머지로 바꾸어도 최대공약수가 같다는 정리와 그것을 재귀로 적은 짧은 프로그램을 싣는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
상태, 끝난 상태, 다음 상태, 비용, 걸음 수, 멈춘 상태는 [[algorithm-and-step-count|알고리즘과 걸음 수]]의 것이고, $L(n)$은 밑이 $2$인 [[integer-logarithm|정수 로그]]이다.

1. (가장 큰 수 찾기) $n \ge 1$이 정수이고 $a_1, \dots, a_n$이 실수라 하자. 상태는 $1 \le i \le n$인 정수 $i$와 실수 $m$의 순서쌍 $(i, m)$이고, $i = n$이면 끝난 상태이다. 다음 상태는 $(i + 1, \max\{m, a_{i+1}\})$이고 두 수의 비교 한 번을 비용 $1$로 센다. $(1, a_1)$에서 시작하면 멈추고, 멈춘 상태는 $(n, \max\{a_1, \dots, a_n\})$이며, 비교는 정확히 $n - 1$번이다.
2. (다항식의 값을 정의대로) $d \ge 0$이 정수이고 $p_0, \dots, p_d$, $t$가 실수라 하자. $p(t) = p_0 + p_1 t + \cdots + p_d t^d$으로 쓴다. 상태는 $0 \le j \le i \le d$인 정수 $i$, $j$와 실수 $u$, $s$를 묶은 $(i, j, u, s)$이고, $i = j = d$이면 끝난 상태이다. 다음 상태는
   - $j < i$이면 $(i, j + 1, ut, s)$이고 곱셈 한 번을 비용 $1$로 센다.
   - $j = i < d$이면 $(i + 1, 0, p_{i+1}, s + u)$이고 비용은 $0$이다.

   $(0, 0, p_0, 0)$에서 시작하면 멈추고, 멈춘 상태 $(d, d, u, s)$에서 $s + u = p(t)$이며, 곱셈은 정확히 $d(d + 1)/2$번이다.
3. (호너의 방법) (2)와 같은 수들에 대하여 상태는 $0 \le i \le d$인 정수 $i$와 실수 $h$의 순서쌍 $(i, h)$이고, $i = 0$이면 끝난 상태이다. 다음 상태는 $(i - 1, ht + p_{i-1})$이고 곱셈 한 번을 비용 $1$로 센다. $(d, p_d)$에서 시작하면 멈추고, 멈춘 상태는 $(0, p(t))$이며, 곱셈은 정확히 $d$번이다.
4. (유클리드 호제법) 상태는 $0$ 이상인 정수의 순서쌍 $(a, b)$이고, $b = 0$이면 끝난 상태이다. $b \ge 1$일 때 $r$을 $a$를 $b$로 나눈 나머지라 하면 다음 상태는 $(b, r)$이고 나눗셈 한 번을 비용 $1$로 센다. $a \ge 0$, $b \ge 1$인 $(a, b)$에서 시작하면 멈추고, 멈춘 상태는 $(\gcd(a, b), 0)$이며, 나눗셈은 $2L(b) + 1$번 이하이다.
5. (정수 로그 구하기) $n \ge 1$이 정수라 하자. 상태는 정수 $r \ge 0$과 자연수 $q$의 순서쌍 $(r, q)$이고, $2q > n$이면 끝난 상태이다. 다음 상태는 $(r + 1, 2q)$이고 두 배 하기 한 번을 비용 $1$로 센다. $(0, 1)$에서 시작하면 멈추고, 멈춘 상태는 $(L(n), 2^{L(n)})$이며, 두 배 하기는 정확히 $L(n)$번이다.
:::

:::english
States, final states, next states, cost, number of steps and the halting state are those of the entry on algorithms and counting steps, and $L(n)$ is the integer logarithm to the base $2$.

1. (Finding the largest number) Let $n \ge 1$ be an integer and $a_1, \dots, a_n$ real numbers. The states are the ordered pairs $(i, m)$ of an integer $i$ with $1 \le i \le n$ and a real number $m$, and the state is final if $i = n$. The next state is $(i + 1, \max\{m, a_{i+1}\})$, and one comparison of two numbers is counted as cost $1$. Starting from $(1, a_1)$, the algorithm halts, the halting state is $(n, \max\{a_1, \dots, a_n\})$, and the number of comparisons is exactly $n - 1$.
2. (The value of a polynomial, from the definition) Let $d \ge 0$ be an integer and $p_0, \dots, p_d$, $t$ real numbers, and write $p(t) = p_0 + p_1 t + \cdots + p_d t^d$. The states are the tuples $(i, j, u, s)$ of integers $i$, $j$ with $0 \le j \le i \le d$ and real numbers $u$, $s$, and the state is final if $i = j = d$. The next state is
   - $(i, j + 1, ut, s)$ if $j < i$, where one multiplication is counted as cost $1$;
   - $(i + 1, 0, p_{i+1}, s + u)$ if $j = i < d$, with cost $0$.

   Starting from $(0, 0, p_0, 0)$, the algorithm halts, in the halting state $(d, d, u, s)$ we have $s + u = p(t)$, and the number of multiplications is exactly $d(d + 1)/2$.
3. (Horner's method) For the same numbers as in (2), the states are the ordered pairs $(i, h)$ of an integer $i$ with $0 \le i \le d$ and a real number $h$, and the state is final if $i = 0$. The next state is $(i - 1, ht + p_{i-1})$, and one multiplication is counted as cost $1$. Starting from $(d, p_d)$, the algorithm halts, the halting state is $(0, p(t))$, and the number of multiplications is exactly $d$.
4. (The Euclidean algorithm) The states are the ordered pairs $(a, b)$ of integers $\ge 0$, and the state is final if $b = 0$. If $b \ge 1$ and $r$ is the remainder of $a$ on division by $b$, the next state is $(b, r)$, and one division is counted as cost $1$. Starting from $(a, b)$ with $a \ge 0$, $b \ge 1$, the algorithm halts, the halting state is $(\gcd(a, b), 0)$, and the number of divisions is at most $2L(b) + 1$.
5. (Computing the integer logarithm) Let $n \ge 1$ be an integer. The states are the ordered pairs $(r, q)$ of an integer $r \ge 0$ and a natural number $q$, and the state is final if $2q > n$. The next state is $(r + 1, 2q)$, and one doubling is counted as cost $1$. Starting from $(0, 1)$, the algorithm halts, the halting state is $(L(n), 2^{L(n)})$, and the number of doublings is exactly $L(n)$.
:::

## 직관

다섯 예는 모두 같은 세 물음에 답합니다. 멈추는가, 답이 맞는가, 몇 번인가입니다.

가장 큰 수를 찾을 때 사람은 목록을 훑으며 "지금까지 본 것 가운데 가장 큰 것"을 기억합니다. 이 말이 그대로 불변식입니다. $i$번째까지 보았을 때 기억하는 수 $m$은 앞의 $i$개 가운데 가장 큰 수입니다. 끝까지 보면 전체에서 가장 큰 수가 됩니다.

다항식의 값을 구하는 두 방법은 답이 같지만 곱셈의 횟수가 다릅니다. 정의대로 하면 $p_i t^i$마다 $t$를 $i$번 곱하므로 모두 $0 + 1 + \cdots + d$번입니다. 호너의 방법은 식을 안쪽부터 묶습니다. 삼차식이면
$$
\begin{aligned}
&p_0 + p_1 t + p_2 t^2 + p_3 t^3 \\
&\quad = ((p_3 t + p_2)t + p_1)t + p_0
\end{aligned}
$$
이고 곱셈은 세 번입니다. 차수가 $100$이면 $5050$번과 $100$번의 차이입니다. [[asymptotic-notation|큰 O, Ω, Θ]]로 적으면 $\Theta(d^2)$과 $\Theta(d)$입니다.

호제법에서는 한 걸음마다 둘째 수가 줄기는 하지만, 그것만으로는 $b$번 이하라는 말밖에 못 합니다. 두 걸음을 묶어 보면 둘째 수가 절반보다 작아집니다. 그래서 횟수가 $b$가 아니라 $b$의 정수 로그로 눌립니다. 피보나치 수로 더 날카롭게 어림한 것은 [[euclidean-algorithm-step-count|유클리드 호제법의 걸음 수]]에 있습니다.

## 증명

:::idea
예마다 불변식을 하나 적고, 한 걸음에 그것이 유지되는지 확인한다. 걸음 수는 처음 번호와 끝 번호의 차이로 센다. 호제법만 걸음 수가 입력마다 다르고, 둘째 수가 두 걸음에 절반보다 작아진다는 것으로 어림한다.
:::

:::hint
(3)의 불변식은 "$h$는 $p_i + p_{i+1} t + \cdots + p_d t^{d-i}$이다"이다.
:::

:::hint
(4)에서 $b$를 $r$로 나눈 나머지를 $r'$이라 하면 $b \ge r + r'$이고 $r' < r$이다.
:::

:::proof
불변식과 멈춤은 알고리즘과 걸음 수의 (1), (2)를 쓴다. 정수의 순서는 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 것을 쓴다.

**(1)** $n - i$는 $0$ 이상인 정수이고 한 걸음에 $1$ 줄므로 멈춘다. $m = \max\{a_1, \dots, a_i\}$인 상태 $(i, m)$의 집합을 $P$라 하자. $(1, a_1) \in P$이다. $(i, m) \in P$이고 $i < n$이면, [[maximum-of-finite-set|유한집합의 최댓값]]의 (4)에 의해 $\max\{m, a_{i+1}\} = \max\{a_1, \dots, a_{i+1}\}$이므로 다음 상태도 $P$에 속한다. 따라서 멈춘 상태는 $(n, \max\{a_1, \dots, a_n\})$이다. $i$는 $1$에서 시작해 한 걸음에 $1$씩 늘어 처음으로 $n$이 될 때 멈추므로 걸음 수는 $n - 1$이고, 걸음마다 비용이 $1$이다.

**(2)** $0 \le i \le d$인 정수 $i$에 대하여 $s_i = \sum_{k=1}^{i} p_{k-1} t^{k-1}$이라 하자([[finite-sum-of-reals|실수의 유한 합]]). 곧 $s_i$는 $p_0 + \cdots + p_{i-1} t^{i-1}$이고 $s_0 = 0$이다. 상태 $(i, 0, p_i, s_i)$에서 시작하면 첫째 규칙이 $i$번 쓰여 $(i, i, p_i t^i, s_i)$에 이른다. $j$걸음 뒤의 상태가 $(i, j, p_i t^j, s_i)$라는 것이 $j$에 대한 귀납법으로 나오기 때문이다. 이 $i$걸음의 비용은 $i$이다. $i < d$이면 둘째 규칙에 의해 다음 상태는 $(i + 1, 0, p_{i+1}, s_i + p_i t^i) = (i + 1, 0, p_{i+1}, s_{i+1})$이고 비용은 $0$이다. 처음 상태는 $(0, 0, p_0, s_0)$이므로, $i$에 대한 귀납법에 의해 $i = 0, 1, \dots, d$에서 차례로 $(i, 0, p_i, s_i)$를 지나 $(d, d, p_d t^d, s_d)$에서 처음으로 끝난 상태가 된다. 이때 $s_d + p_d t^d = p(t)$이다. 비용의 합은 $0 + 1 + \cdots + d = d(d + 1)/2$이다. 이 등식은 $d = 0$일 때 $0 = 0$이고, $d$에서 참이면 $d(d+1)/2 + (d + 1) = (d + 1)(d + 2)/2$이므로 귀납법으로 성립한다.

**(3)** $i$는 $0$ 이상인 정수이고 한 걸음에 $1$ 줄므로 멈춘다. $0 \le i \le d$에 대하여 $h_i = p_i + p_{i+1} t + \cdots + p_d t^{d-i}$이라 하고, $h = h_i$인 상태 $(i, h)$의 집합을 $P$라 하자. $h_d = p_d$이므로 $(d, p_d) \in P$이다. $i \ge 1$이면
$$
\begin{aligned}
h_i\,t + p_{i-1} &= p_{i-1} + p_i t + \cdots \\
&\quad + p_d t^{d-i+1} = h_{i-1}
\end{aligned}
$$
이므로 다음 상태도 $P$에 속한다. 멈춘 상태는 $(0, h_0) = (0, p(t))$이다. $i$가 $d$에서 $0$까지 $1$씩 줄므로 걸음 수와 비용은 $d$이다.

**(4)** $b$는 $0$ 이상인 정수이고 나머지 $r$은 $r < b$이므로 멈춘다. 처음의 두 수를 $a_0 \ge 0$, $b_0 \ge 1$이라 하고 $g = \gcd(a_0, b_0)$이라 하자. 둘 다 $0$은 아니고 $\gcd(a, b) = g$인 상태 $(a, b)$의 집합이 불변식이다. $b \ge 1$이면 [[euclidean-algorithm|유클리드 호제법]]의 (가)에 의해 $\gcd(a, b) = \gcd(b, r)$이고 $b \ne 0$이기 때문이다. 멈춘 상태 $(a, 0)$에서는 $a \ge 1$이고 [[greatest-common-divisor|최대공약수]]의 (iv)에 의해 $g = \gcd(a, 0) = a$이다.

$a \ge 0$, $b \ge 1$인 $(a, b)$에서의 나눗셈 횟수를 $T(a, b)$라 하고, $T(a, b) \le 2L(b) + 1$을 $b$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. 첫 걸음을 떼는 것은 알고리즘과 걸음 수의 (5)이다. $b \ge 1$이라 하고 $b$보다 작은 자연수를 둘째 수로 갖는 모든 상태에서 참이라 하자. $a$를 $b$로 나눈 나머지를 $r$이라 하자. $r = 0$이면 $T(a, b) = 1 \le 2L(b) + 1$이다. $r \ge 1$이라 하자. $r < b$이므로 $b \ge 2$이고 $L(b) \ge 1$이다. $b$를 $r$로 나누어 $b = q r + r'$, $0 \le r' < r$로 쓴다. $r' = 0$이면 $T(a, b) = 2 \le 2L(b) + 1$이다. $r' \ge 1$이라 하자. $q \le 0$이면 $b \le r' < r$이 되어 $r < b$와 어긋나므로 $q \ge 1$이다. 따라서
$$
b \ge r + r' > 2r'
$$
이고 $r' \le \lfloor b/2 \rfloor$이다. 정수 로그의 (1), (2)에 의해 $L(r') \le L(\lfloor b/2 \rfloor) = L(b) - 1$이다. $T(a, b) = 2 + T(r, r')$이고 $1 \le r' < b$이므로 귀납 가정에 의해
$$
\begin{aligned}
T(a, b) &\le 2 + 2(L(b) - 1) + 1 \\
&= 2L(b) + 1
\end{aligned}
$$
이다.

**(5)** $q = 2^r \le n$인 상태 $(r, q)$의 집합을 $P$라 하자. $(0, 1) \in P$이다. $(r, q) \in P$이고 끝난 상태가 아니면 $2q \le n$이고 $2q = 2^{r+1}$이므로 다음 상태도 $P$에 속한다. $P$의 상태에서는 정수 로그의 (1)에 의해 $r \le L(n)$이므로 $r$은 한없이 커질 수 없다. 곧 $(r, q) \in P$에서 $L(n) - r$은 $0$ 이상인 정수이고 한 걸음에 $1$ 줄므로 멈춘다($P$ 밖의 상태에서는 아무 값이나, 예컨대 $0$으로 두면 된다). 멈춘 상태에서는 $2^r \le n < 2^{r+1}$이므로 $r = L(n)$이다. $r$이 $0$에서 $1$씩 늘므로 걸음 수는 $L(n)$이다.
:::

## 예시와 반례

:::example[호너의 방법으로 $3t^3 + 2t + 5$의 $t = 2$에서의 값]
계수는 $p_3 = 3$, $p_2 = 0$, $p_1 = 2$, $p_0 = 5$입니다.

| 걸음 | $i$ | $h$ |
|---|---|---|
| 처음 | $3$ | $3$ |
| $1$ | $2$ | $3 \cdot 2 + 0 = 6$ |
| $2$ | $1$ | $6 \cdot 2 + 2 = 14$ |
| $3$ | $0$ | $14 \cdot 2 + 5 = 33$ |

직접 계산하면 $3 \cdot 8 + 2 \cdot 2 + 5 = 33$입니다. 곱셈은 호너의 방법으로 $3$번, (2)의 방법으로 $0 + 1 + 2 + 3 = 6$번입니다. 계수가 $0$인 항에서도 곱셈을 하는 것으로 셌습니다.
:::

:::example[가장 큰 수 찾기를 $4, 7, 7, 2, 9$에서]

| 걸음 | $i$ | $m$ |
|---|---|---|
| 처음 | $1$ | $4$ |
| $1$ | $2$ | $7$ |
| $2$ | $3$ | $7$ |
| $3$ | $4$ | $7$ |
| $4$ | $5$ | $9$ |

비교는 $5 - 1 = 4$번입니다. 가장 큰 수가 처음에 있든 끝에 있든 횟수는 같습니다. 이 방법은 끝까지 보기 때문입니다.
:::

:::example[호제법을 $119$와 $45$에서]
상태는 차례로 $(119, 45)$, $(45, 29)$, $(29, 16)$, $(16, 13)$, $(13, 3)$, $(3, 1)$, $(1, 0)$입니다. 나눗셈은 $6$번이고 최대공약수는 $1$입니다. $32 \le 45 < 64$이므로 $L(45) = 5$이고, (4)의 상한은 $11$입니다. 둘째 수를 두 걸음마다 보면 $45, 16, 3, 0$으로 매번 절반보다 작아집니다.
:::

:::counterexample[계수 때문에 작은 입력에서 순서가 바뀌는 예]
같은 일을 하는 두 방법의 걸음 수가 하나는 $100n$, 하나는 $n^2$이라 합시다. $n < 100$이면 $n^2 < 100n$이고, $n = 100$에서 같아지며, $n > 100$이면 $100n < n^2$입니다. $100n \in O(n^2)$이고 $n^2 \notin O(100n)$이라는 것만 보고 $n = 20$인 문제에 앞의 방법을 고르면, $400$번이면 될 일을 $2000$번 하게 됩니다.
:::

## 확인 질문

:::check[(1)에서 비교를 $n - 2$번만 하고도 늘 가장 큰 수를 맞히도록 고칠 수 있습니까? $n = 2$에서 생각해 보세요.]
$n = 2$이면 비교를 한 번도 하지 않고 답해야 하므로, 두 수가 무엇이든 늘 첫째가 크다고 답하거나 늘 둘째가 크다고 답하게 됩니다. 앞의 것은 $1, 2$에서, 뒤의 것은 $2, 1$에서 틀립니다. 그래서 $n = 2$에서는 고칠 수 없습니다. (1)은 $n - 1$번이면 된다는 것만 말합니다.
:::

:::check[(5)에서 $n = 20$일 때 상태를 차례로 적어 보세요.]
$(0, 1)$, $(1, 2)$, $(2, 4)$, $(3, 8)$, $(4, 16)$입니다. $2 \cdot 16 = 32 > 20$이므로 마지막이 끝난 상태이고, 두 배 하기는 $4$번이며 $L(20) = 4$입니다.
:::
