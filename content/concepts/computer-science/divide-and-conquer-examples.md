---
title: 분할 정복 점화식의 예
title_en: Examples of Divide-and-Conquer Recurrences
aliases: [점화식 풀기의 예, 마스터 정리의 예, 마스터 정리를 쓸 수 없는 점화식, 크기가 고르지 않은 분할, recurrences with unequal subproblems]
kind: theorem
field: computer-science
msc: ["68W40", "39B12"]
level: undergrad
summary: 마스터 정리로 푸는 여섯 점화식과 처음 값이 0인 점화식을 풀고, 정리가 적용되지 않는 두 점화식을 직접 푼다. 나누고 모으는 비용에 정수 로그가 곱해진 것과, 나눈 크기가 고르지 않지만 크기의 합이 줄어드는 것이다.
requires: [master-theorem, divide-and-conquer-recurrence, asymptotic-notation, integer-logarithm, growth-of-powers-and-exponentials, floor-function, strong-induction, mathematical-induction, prime-number, well-ordering-principle, order-properties-of-reals, power-of-a-real-number, finite-sum-of-reals]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "1.7절 Recursion Trees, p.33–34; 1.8절 Linear-Time Selection, p.38–39; Exercises, Recursion Trees, p.49 (6–8번); 1.9절 Fast Multiplication, p.41; 1.10절 Exponentiation, p.43"
    checked: original
    note: "(1)의 점화식들은 연습문제 6과 같은 꼴이고, 그 가운데 (v)는 연습문제 6의 H(n), (iii)은 p.33 의 병합 정렬, (iv)는 p.41 의 카라추바 곱셈의 점화식에 해당한다. p.43 의 거듭제곱 T(n) ≤ T(n/2) + 2 는 (i)과 같은 꼴이다. (3)은 연습문제 8의 (m) M(n) = 2M(n/2) + O(n log n) 과 같은 꼴을 바닥과 천장으로 적은 것이다. (4)는 p.38 의 점화식 T(n) ≤ T(n/5) + T(7n/10) + O(n) 을 일반 비율로 적은 것이고, 출처는 깊이별 합이 등비수열로 줄어든다는 것으로 푼다. p.39 는 마지막 항이 8n/5 일 때 같은 방법으로 상한 16n 을 얻는데, (4)의 상수에 c = 8/5 를 넣은 값과 같다. 예시 '오분의 일과 십분의 칠'은 p.38 의 점화식에서 마지막 항을 n 으로 둔 것이다. 크기의 합이 줄지 않는 p.33 과 p.39 의 T(n) ≤ T(n/3) + T(2n/3) + O(n) 은 반례 '크기의 합이 줄지 않으면 (4)의 결론이 깨지는 예'와 같은 발상이다. (3)의 상수와, (3)과 (4)의 귀납법에 의한 증명은 이 사이트가 적은 것이다."
  - ref: erickson-algorithms
    loc: "9.7절 Funny Matrix Multiplication, p.317"
    checked: original
    note: "슈트라센의 방법에 관한 역사 서술의 근거이다. (1)의 (vi)의 작은 문제 일곱 개가 여기서 나오고, 출처는 실행 시간을 O(n^{lg 7}) 으로 적는다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "An Analysis of the Binary Search Algorithm, src/S84.xml:46–117; Analysis of Bubble Sort and Merge Sort, src/S84.xml:262–289; 8.4절 연습문제 7번의 (b), src/S84.xml:449–468, 8번과 그 답, src/S84.xml:470–493; 5.1절, src/S51.xml:185–186"
    checked: original
    note: "이진 탐색의 T(n) = 1 + T(⌊n/2⌋) 은 (1)의 (i), 병합 정렬의 T(n) = n + T(⌊n/2⌋) + T(⌈n/2⌉) 은 (iii)의 점화식이고, 연습문제 7번의 (b)는 (ii)를 바닥으로 적은 꼴이다. 8번의 답은 합치기의 비교가 n − 1 번이라는 것을 넣은 점화식을 적는데, 나누는 시간 0.1 을 빼면 (2)와 같다. 5.1절은 행렬의 곱을 정의대로 구하면 곱셈이 n³ 번이라고 적고 슈트라센의 방법을 더 적은 연산의 예로 든다."
  - ref: morin-open-data-structures
    loc: "Merge-Sort, latex/sorting.tex:88–89, 120–169"
    checked: original
    note: "길이의 합이 n 인 두 목록을 합치는 비교가 많아야 n − 1 번이라는 것에서 병합 정렬의 비교가 많아야 n log n 번임을 n 에 대한 귀납법으로 보인다. (2)의 점화식에서 위쪽을 얻는 것과 같은 내용이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
아래의 $T$는 자연수마다 $0$ 이상인 실수를 정하는 함수이고, $T(1) \ge 0$은 아무 수이며 식은 $n \ge 2$에서 성립한다([[divide-and-conquer-recurrence|분할 정복 점화식]]). $L$은 밑이 $2$인 [[integer-logarithm|정수 로그]]이다.

1. (마스터 정리로 푸는 것)
   - (i) $T(n) = T(\lfloor n/2 \rfloor) + 1$이면 $T(n) = L(n) + T(1)$이고 $T \in \Theta(L(n))$이다.
   - (ii) $T(n) = T(\lceil n/2 \rceil) + n$이면 $T \in \Theta(n)$이다.
   - (iii) $T(n) = T(\lfloor n/2 \rfloor) + T(\lceil n/2 \rceil) + n$이면 $T \in \Theta(nL(n))$이다.
   - (iv) $T(n) = 3T(\lfloor n/2 \rfloor) + n$이면 $T \in \Theta(3^{L(n)})$이다.
   - (v) $T(n) = 4T(\lfloor n/2 \rfloor) + n$이면 $T \in \Theta(n^2)$이다.
   - (vi) $T(n) = 7T(\lfloor n/2 \rfloor) + n^2$이면 $T \in \Theta(7^{L(n)})$이다.
2. (처음 값이 $0$인 것) $T(1) = 0$이고
   $$
   \begin{aligned}
   T(n) &= T(\lfloor n/2 \rfloor) + T(\lceil n/2 \rceil) \\
   &\quad + n - 1
   \end{aligned}
   $$
   이면 $T \in \Theta(nL(n))$이다.
3. ($f$가 거듭제곱의 크기가 아닌 것) $T(1) = 1$이고
   $$
   \begin{aligned}
   T(n) &= T(\lfloor n/2 \rfloor) + T(\lceil n/2 \rceil) \\
   &\quad + nL(n)
   \end{aligned}
   $$
   이면, $nL(n) \in \Theta(n^d)$인 정수 $d \ge 0$이 없어 [[master-theorem|마스터 정리]]의 가정이 성립하지 않는다. $n \ge 2$인 모든 정수 $n$에서
   $$
   \tfrac14\,nL(n)^2 \le T(n) \le 8\,nL(n)^2
   $$
   이고, 따라서 $T \in \Theta(nL(n)^2)$이다.
4. (크기가 고르지 않은 것) $\alpha, \beta \ge 0$이 $\alpha + \beta < 1$인 실수이고 $c > 0$이 실수라 하자. 함수 $S : \{0, 1, 2, \dots\} \to \mathbb{R}$가 $S(0) = 0$이고 모든 정수 $n \ge 1$에서
   $$
   S(n) \le S(\lfloor \alpha n \rfloor) + S(\lfloor \beta n \rfloor) + cn
   $$
   이면, 모든 정수 $n \ge 0$에서
   $$
   S(n) \le \frac{c}{1 - \alpha - \beta}\,n
   $$
   이다.
:::

:::english
Below, $T$ is a function from the natural numbers to the nonnegative reals, $T(1) \ge 0$ is arbitrary, and the equations hold for $n \ge 2$ (divide-and-conquer recurrences). $L$ is the integer logarithm to the base $2$.

1. (Solved by the master theorem)
   - (i) If $T(n) = T(\lfloor n/2 \rfloor) + 1$, then $T(n) = L(n) + T(1)$ and $T \in \Theta(L(n))$.
   - (ii) If $T(n) = T(\lceil n/2 \rceil) + n$, then $T \in \Theta(n)$.
   - (iii) If $T(n) = T(\lfloor n/2 \rfloor) + T(\lceil n/2 \rceil) + n$, then $T \in \Theta(nL(n))$.
   - (iv) If $T(n) = 3T(\lfloor n/2 \rfloor) + n$, then $T \in \Theta(3^{L(n)})$.
   - (v) If $T(n) = 4T(\lfloor n/2 \rfloor) + n$, then $T \in \Theta(n^2)$.
   - (vi) If $T(n) = 7T(\lfloor n/2 \rfloor) + n^2$, then $T \in \Theta(7^{L(n)})$.
2. (Initial value $0$) If $T(1) = 0$ and
   $$
   \begin{aligned}
   T(n) &= T(\lfloor n/2 \rfloor) + T(\lceil n/2 \rceil) \\
   &\quad + n - 1,
   \end{aligned}
   $$
   then $T \in \Theta(nL(n))$.
3. (When $f$ is not of the size of a power) If $T(1) = 1$ and
   $$
   \begin{aligned}
   T(n) &= T(\lfloor n/2 \rfloor) + T(\lceil n/2 \rceil) \\
   &\quad + nL(n),
   \end{aligned}
   $$
   then there is no integer $d \ge 0$ with $nL(n) \in \Theta(n^d)$, so the hypothesis of the master theorem fails. For all integers $n \ge 2$
   $$
   \tfrac14\,nL(n)^2 \le T(n) \le 8\,nL(n)^2,
   $$
   and hence $T \in \Theta(nL(n)^2)$.
4. (Unequal sizes) Let $\alpha, \beta \ge 0$ be real numbers with $\alpha + \beta < 1$ and let $c > 0$ be a real number. If a function $S : \{0, 1, 2, \dots\} \to \mathbb{R}$ satisfies $S(0) = 0$ and, for all integers $n \ge 1$,
   $$
   S(n) \le S(\lfloor \alpha n \rfloor) + S(\lfloor \beta n \rfloor) + cn,
   $$
   then for all integers $n \ge 0$
   $$
   S(n) \le \frac{c}{1 - \alpha - \beta}\,n.
   $$
:::

## 직관

마스터 정리를 쓸 때 할 일은 세 수를 읽는 것입니다. 작은 문제가 몇 개인가($a$), 몇 분의 $1$로 줄어드는가($b$), 나누고 모으는 데 $n$의 몇 제곱이 드는가($d$). 여섯 점화식은 모두 $b = 2$이므로 $a$와 $2^d$만 견주면 됩니다.

| | $a$ | $2^d$ | 경우 |
|---|---|---|---|
| (i) | $1$ | $1$ | 비긴다 |
| (ii) | $1$ | $2$ | 맨 위가 정한다 |
| (iii) | $2$ | $2$ | 비긴다 |
| (iv) | $3$ | $2$ | 맨 아래가 정한다 |
| (v) | $4$ | $2$ | 맨 아래가 정한다 |
| (vi) | $7$ | $4$ | 맨 아래가 정한다 |

정리가 적용되지 않을 때도 생각은 그대로 쓸 수 있습니다. (3)에서는 깊이 $i$의 비용이 대략 $n(r - i)$입니다($r = L(n)$). 깊이마다 같지는 않지만 $r, r - 1, \dots, 1$로 고르게 줄어서, 더하면 $n$에 $r^2/2$쯤을 곱한 것이 됩니다. 등비수열이 아니라 등차수열의 합입니다.

(4)는 케이크를 떠올리면 됩니다. 크기 $n$인 일을 하고 나면 크기의 합이 처음의 $\alpha + \beta$배로 줄어든 두 일이 남습니다. 둘의 크기가 얼마나 다르든 상관없습니다. 깊이마다 남은 일의 합이 $\alpha + \beta < 1$배 이하로 줄므로, 전부 더해도 처음 일의 상수배입니다.

## 증명

:::idea
(1)과 (2)는 $a$, $b$, $d$를 읽어 마스터 정리에 넣는다. (3)은 그 증명의 방법을 그대로 따라, 깊이마다 크기의 범위를 쓰되 $L(m)$이 $r - i$나 $r - i + 1$이라는 것을 더한다. (4)는 답을 알고 나면 귀납법 한 줄이다.
:::

:::hint
(2)에서 $n \ge 2$이면 $n/2 \le n - 1 \le n$이다.
:::

:::hint
(4)에서 $s = \alpha + \beta$로 두고 귀납 가정을 넣으면 $\dfrac{c}{1-s}\,sn + cn$이 나온다.
:::

:::proof
정수의 순서는 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 것을, 실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 것을 쓴다.

**(1)** 모두 $b = 2$이고, $f(n)$은 $n^d$과 같다. $a$와 $d$는 차례로 $(1, 0)$, $(1, 1)$, $(2, 1)$, $(3, 1)$, $(4, 1)$, $(7, 2)$이다. 마스터 정리에 의해 (i)과 (iii)은 $a = 2^d$인 경우, (ii)는 $a < 2^d$인 경우, 나머지는 $a > 2^d$인 경우이다. (i)의 등식은 $n$에 대한 [[strong-induction|강한 귀납법]]으로 나온다. $n = 1$이면 $L(1) = 0$이고, $n \ge 2$이면 정수 로그의 (2)에 의해 $L(\lfloor n/2 \rfloor) + 1 = L(n)$이다. (v)에서 얻는 것은 $\Theta(4^{L(n)})$이다. $2^{L(n)} \le n < 2^{L(n)+1}$을 제곱하면 $4^{L(n)} \le n^2 \le 4 \cdot 4^{L(n)}$이므로 [[asymptotic-notation|큰 O, Ω, Θ]]의 (7)과 (1)에 의해 $T \in \Theta(n^2)$이다.

**(2)** $n \ge 2$이면 $\tfrac12 n \le n - 1 \le n$이므로 $f(n) = n - 1$은 $\Theta(n)$에 속한다. $a = 2$, $b = 2$, $d = 1$인 마스터 정리의 (2)이다.

**(3)** $nL(n) \in \Theta(n^d)$이라 하자. [[growth-of-powers-and-exponentials|거듭제곱, 지수, 계승의 크기]]의 (1), (6)과 추이성을 쓴다. $d \le 1$이면 $nL(n) \in O(n^d)$이고 $n^d \in O(n)$이므로 $nL(n) \in O(n)$인데, 이것은 거짓이다. $d \ge 2$이면 $n^2 \in O(n^d)$이고 $n^d \in O(nL(n))$이므로 $n^2 \in O(nL(n))$인데, 이것도 거짓이다.

$n \ge 2$를 정하고 $r = L(n) \ge 1$이라 하자. $M_i(n)$은 분할 정복 점화식의 (5)의 집합이다. $0 \le i \le r$이고 $m \in M_i(n)$이면
$$
r - i \le L(m) \le r - i + 1
$$
이다. 실제로 $2^{r-i} \le n/2^i < 2^{r-i+1}$이고 양 끝이 정수이므로 바닥은 $2^{r-i}$ 이상, 천장은 $2^{r-i+1}$ 이하이고, 정수 로그의 (1)에 의해 이 부등식이 나온다.

**위쪽.** $T(2) = 1 + 1 + 2 = 4$이므로 $\max\{T(1), T(2)\} = 4$이다. $0 \le i \le r$에 대하여
$$
\begin{aligned}
U_i &= 2^{r-i} \cdot 4 \\
&\quad + \frac{2n}{2^i} \sum_{k=1}^{r-i} (k + 1)
\end{aligned}
$$
로 둔다([[finite-sum-of-reals|실수의 유한 합]]). $U_r = 4$이고, $i < r$이면 $k = r - i$인 항을 떼어 $U_i = 2U_{i+1} + \dfrac{2n}{2^i}(r - i + 1)$이다. 모든 $m \in M_i(n)$에서 $T(m) \le U_i$임을 $i = r$에서 시작해 $i$를 줄이는 [[mathematical-induction|귀납법]]으로 보인다. $i = r$이면 분할 정복 점화식의 (5)(iii)에 의해 $1 \le m \le 2$이다. $i < r$이면 그 (5)(ii), (i), (iv)에 의해 $m \ge 2$이고 $\lfloor m/2 \rfloor, \lceil m/2 \rceil \in M_{i+1}(n)$이며 $m \le 2n/2^i$이므로
$$
\begin{aligned}
T(m) &\le 2U_{i+1} + m\,L(m) \\
&\le 2U_{i+1} + \frac{2n}{2^i}(r - i + 1) = U_i
\end{aligned}
$$
이다. $i = 0$으로 두고 $\sum_{k=1}^{r}(k + 1) = \tfrac12 r(r + 3)$과 $2^r \le n$, $r \ge 1$을 쓰면
$$
\begin{aligned}
T(n) &\le 4 \cdot 2^r + nr(r + 3) \\
&\le n(r^2 + 3r + 4) \le 8nr^2
\end{aligned}
$$
이다.

**아래쪽.** $0 \le i \le r$에 대하여
$$
V_i = \frac{n}{2^{i+1}} \sum_{k=1}^{r-i} k
$$
로 둔다. $V_r = 0$이고 $i < r$이면 $V_i = 2V_{i+1} + \dfrac{n}{2^{i+1}}(r - i)$이다. 같은 귀납법으로 모든 $m \in M_i(n)$에서 $T(m) \ge V_i$이다. $i = r$이면 $T(m) \ge 0$이고, $i < r$이면 $m \ge n/2^{i+1}$과 $L(m) \ge r - i$를 쓴다. $i = 0$으로 두면
$$
T(n) \ge \frac n2 \cdot \frac{r(r + 1)}{2} \ge \frac14\,nr^2
$$
이다. 큰 O, Ω, Θ의 (7)에 의해 $T \in \Theta(nL(n)^2)$이다.

**(4)** $s = \alpha + \beta$, $D = c/(1 - s) > 0$으로 두고 $S(n) \le Dn$을 $n$에 대한 강한 귀납법으로 보인다. $n = 0$이면 양변이 $0$이다. $n \ge 1$이고 $n$보다 작은 $0$ 이상의 정수에서 참이라 하자. $0 \le \alpha n < n$이므로 [[floor-function|바닥]] $\lfloor \alpha n \rfloor$은 $0$ 이상 $n$ 미만인 정수이고, $\lfloor \beta n \rfloor$도 그렇다. 따라서
$$
\begin{aligned}
S(n) &\le D\alpha n + D\beta n + cn \\
&= (Ds + c)\,n = Dn
\end{aligned}
$$
이다. 끝의 등식은 $D(1 - s) = c$이다.
:::

## 예시와 반례

:::example[오분의 일과 십분의 칠]
$S(0) = 0$이고 $n \ge 1$에서 $S(n) = S(\lfloor n/5 \rfloor) + S(\lfloor 7n/10 \rfloor) + n$이라 합시다. $\alpha = 1/5$, $\beta = 7/10$, $c = 1$이고 $1 - \alpha - \beta = 1/10$이므로 (4)에 의해 $S(n) \le 10n$입니다. 작은 쪽부터 구하면 다음과 같습니다.

| $n$ | 나눈 크기 | $S(n)$ |
|---|---|---|
| $1$ | $0, 0$ | $1$ |
| $2$ | $0, 1$ | $3$ |
| $3$ | $0, 2$ | $6$ |
| $4$ | $0, 2$ | $7$ |
| $5$ | $1, 3$ | $12$ |
| $7$ | $1, 4$ | $15$ |
| $10$ | $2, 7$ | $28$ |

$S(10) = S(2) + S(7) + 10 = 3 + 15 + 10 = 28$입니다. 정렬하지 않고 가운데 크기의 값을 찾는 한 방법의 비용이 이런 점화식을 따릅니다.
:::

:::example[로그가 두 번 나오는 점화식을 열여섯까지]
(3)의 $T$는 $T(1) = 1$, $T(2) = 1 + 1 + 2 = 4$, $T(4) = 4 + 4 + 4 \cdot 2 = 16$, $T(8) = 16 + 16 + 8 \cdot 3 = 56$, $T(16) = 56 + 56 + 16 \cdot 4 = 176$입니다. $nL(n)^2$은 $n = 16$에서 $256$이므로 $T(16)$은 그 $0.6875$배입니다. (3)이 말하는 $1/4$과 $8$ 사이에 있습니다.
:::

:::counterexample[크기의 합이 줄지 않으면 (4)의 결론이 깨지는 예]
$S(0) = 0$, $S(1) = 1$이고 $n \ge 2$에서 $S(n) = S(\lfloor n/2 \rfloor) + S(\lceil n/2 \rceil) + n$이면 (1)의 (iii)에 의해 $S \in \Theta(nL(n))$입니다. [[growth-of-powers-and-exponentials|거듭제곱, 지수, 계승의 크기]]의 (6)에 의해 $nL(n) \notin O(n)$이므로 $S \notin O(n)$입니다. 크기의 합이 $n$으로 그대로입니다. $n$이 짝수일 때의 식이 $\alpha = \beta = 1/2$인 경우이고, $1 - \alpha - \beta = 0$이어서 (4)의 상수도 뜻을 잃습니다.
:::

## 역사와 맥락

(1)의 (vi)은 행렬의 곱셈에서 나옵니다. Erickson 의 책은 1969년에 Volker Strassen 이 $n \times n$ 행렬 두 개의 곱을 절반 크기의 행렬의 곱 일곱 번으로 줄이는 방법을 보였다고 적습니다. [[matrix-product|행렬의 곱]]의 정의대로 절반 크기의 블록으로 나누면 곱이 여덟 번이고, 점화식에 $8$이 들어가 $n^3$의 크기가 됩니다. [[karatsuba-multiplication|카라추바 곱셈]]에서 넷을 셋으로 줄인 것과 같은 종류의 절약입니다.

## 확인 질문

:::check[$n \ge 2$에서 $T(n) = 8T(\lfloor n/2 \rfloor) + n^2$이면 $T \in \Theta(n^3)$임을 보이세요.]
$a = 8 > 4 = 2^2$이므로 마스터 정리의 (3)에 의해 $T \in \Theta(8^{L(n)})$입니다. $2^{L(n)} \le n < 2^{L(n)+1}$을 세제곱하면 $8^{L(n)} \le n^3 \le 8 \cdot 8^{L(n)}$이므로 $8^{L(n)} \in \Theta(n^3)$입니다.
:::

:::check[$S(0) = 0$이고 $n \ge 1$에서 $S(n) \le S(\lfloor n/4 \rfloor) + S(\lfloor n/2 \rfloor) + 3n$이면 $S(n)$은 얼마 이하입니까?]
$\alpha + \beta = 3/4$이고 $c = 3$이므로 $S(n) \le \dfrac{3}{1/4}\,n = 12n$입니다.
:::
