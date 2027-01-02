---
title: 분할 정복 점화식
title_en: Divide-and-Conquer Recurrences
aliases: [분할 정복, 점화식과 바닥·천장, 바닥과 천장을 되풀이하기, 점화식의 비교와 단조, divide and conquer, divide-and-conquer recurrence]
kind: theorem
field: computer-science
msc: ["68W40", "39B12"]
level: undergrad
summary: 크기 n 의 문제를 크기가 약 b 분의 n 인 문제들로 나눌 때의 비용을 적는 점화식이 함수를 꼭 하나 정한다는 것을 보인다. 바닥과 천장을 되풀이해 나온 크기들이 깊이마다 n 을 b 의 거듭제곱으로 나눈 값의 절반과 두 배 사이에 있고, 정수 로그만큼 내려가면 b 이하가 된다는 것을 증명한다.
requires: [function, algorithm-and-step-count, integer-logarithm, floor-function, strong-induction, prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "1.4절 Mergesort 의 Analysis, p.28; 1.6절 The Pattern, p.31; 1.7절 Recursion Trees 의 Ignoring Floors and Ceilings Is Okay, Honest, p.34–35"
    checked: original
    note: "출처는 크기가 ⌈n/2⌉ 과 ⌊n/2⌋ 인 두 문제로 나누는 병합 정렬의 점화식을 적고, 함수의 변수를 옮겨 새 함수를 만드는 방법(domain transformation)으로 바닥과 천장을 없앤다. 이 항목은 그 대신 깊이마다 크기의 범위를 정수의 부등식으로 정해 바닥과 천장을 그대로 둔 채 다룬다. (1)–(5)의 진술과 증명은 이 사이트가 적은 것이다. 나누고, 맡기고, 모으는 세 단계를 분할 정복이라 부르는 설명은 1.6절에 있다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "An Analysis of the Binary Search Algorithm, src/S84.xml:46–117; Analysis of Bubble Sort and Merge Sort, src/S84.xml:262–289"
    checked: original
    note: "출처는 이진 탐색에서 T(n) = 1 + T(⌊n/2⌋) 을, 병합 정렬에서 T(n) = n + T(⌊n/2⌋) + T(⌈n/2⌉), T(1) = 0 을 바닥과 천장을 그대로 둔 채 적는다. 둘째 것은 예시 '열셋을 반씩 나누며 비용 더하기'의 점화식에서 처음 값만 다르다. 첫째 것은 T(20) 을 묻는 확인 질문에서 천장을 바닥으로 바꾼 점화식과 처음 값만 다르다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
바닥 $\lfloor \cdot \rfloor$은 [[floor-function|바닥 함수]], 천장 $\lceil \cdot \rceil$과 $L_b(n)$은 [[integer-logarithm|정수 로그]]의 것이다. $b \ge 2$, $a_1 \ge 0$, $a_2 \ge 0$은 정수이고 $a = a_1 + a_2 \ge 1$이다. $f$는 $n \ge b$인 정수 $n$마다 실수 $f(n) \ge 0$을 정하는 [[function|함수]]이고, $t_1, \dots, t_{b-1}$은 $0$ 이상인 실수이다.

1. (하나로 정해진다) 자연수마다 $0$ 이상인 실수를 정하는 함수 $T$로서, $1 \le n < b$이면 $T(n) = t_n$이고 $n \ge b$이면
   $$
   \begin{aligned}
   T(n) &= a_1\,T\!\left(\left\lfloor \tfrac{n}{b} \right\rfloor\right) \\
   &\quad + a_2\,T\!\left(\left\lceil \tfrac{n}{b} \right\rceil\right) + f(n)
   \end{aligned}
   $$
   인 것이 정확히 하나 있다. 이 식을 **분할 정복 점화식**(divide-and-conquer recurrence), $t_1, \dots, t_{b-1}$을 **처음 값**이라 한다.
2. (견주기) $T$가 (1)의 함수이고, $S$가 자연수마다 $0$ 이상인 실수를 정하는 함수라 하자. $n < b$이면 $S(n) \le T(n)$이고 $n \ge b$이면
   $$
   \begin{aligned}
   S(n) &\le a_1\,S\!\left(\left\lfloor \tfrac{n}{b} \right\rfloor\right) \\
   &\quad + a_2\,S\!\left(\left\lceil \tfrac{n}{b} \right\rceil\right) + f(n)
   \end{aligned}
   $$
   이면, 모든 자연수 $n$에서 $S(n) \le T(n)$이다. 세 부등호를 모두 $\ge$로 바꾸어도 성립한다.
3. (단조) $T$가 (1)의 함수이고 $t_1 \le \cdots \le t_{b-1} \le T(b)$이며, $b \le m \le n$이면 $f(m) \le f(n)$이라 하자. 그러면 $m \le n$인 모든 자연수 $m$, $n$에서 $T(m) \le T(n)$이다. $b = 2$이면 $t_1 \le T(2)$는 늘 성립한다.
4. (바닥과 천장을 되풀이하기) 정수 $N \ge 0$, $c \ge 1$, $d \ge 1$에 대하여
   $$
   \begin{aligned}
   \left\lfloor \frac{\lfloor N/c \rfloor}{d} \right\rfloor &= \left\lfloor \frac{N}{cd} \right\rfloor, \\
   \left\lceil \frac{\lceil N/c \rceil}{d} \right\rceil &= \left\lceil \frac{N}{cd} \right\rceil
   \end{aligned}
   $$
   이다.
5. (깊이마다의 크기) 정수 $i \ge 0$과 자연수 $n$에 대하여
   $$
   \begin{aligned}
   M_i(n) = \Bigl\{ m \in \mathbb{Z} : {} &\left\lfloor \tfrac{n}{b^i} \right\rfloor \le m \\
   &\le \left\lceil \tfrac{n}{b^i} \right\rceil \Bigr\}
   \end{aligned}
   $$
   이라 하자. $M_0(n) = \{n\}$이고, 이 집합은 연속한 정수 하나나 둘로 이루어진다. $r = L_b(n)$이라 하자.
   - (i) $m \in M_i(n)$이면 $\lfloor m/b \rfloor$과 $\lceil m/b \rceil$은 $M_{i+1}(n)$에 속한다.
   - (ii) $0 \le i < r$이고 $m \in M_i(n)$이면 $m \ge b$이다.
   - (iii) $m \in M_r(n)$이면 $1 \le m \le b$이다.
   - (iv) $0 \le i \le r$이고 $m \in M_i(n)$이면 $\dfrac{n}{2b^i} \le m \le \dfrac{2n}{b^i}$이다.
:::

:::english
The floor $\lfloor \cdot \rfloor$ is that of the entry on the floor function; the ceiling $\lceil \cdot \rceil$ and $L_b(n)$ are those of the entry on the integer logarithm. Let $b \ge 2$, $a_1 \ge 0$, $a_2 \ge 0$ be integers with $a = a_1 + a_2 \ge 1$. Let $f$ be a function assigning a real number $f(n) \ge 0$ to each integer $n \ge b$, and let $t_1, \dots, t_{b-1}$ be nonnegative real numbers.

1. (Uniquely determined) There is exactly one function $T$ from the natural numbers to the nonnegative reals with $T(n) = t_n$ for $1 \le n < b$ and, for $n \ge b$,
   $$
   \begin{aligned}
   T(n) &= a_1\,T\!\left(\left\lfloor \tfrac{n}{b} \right\rfloor\right) \\
   &\quad + a_2\,T\!\left(\left\lceil \tfrac{n}{b} \right\rceil\right) + f(n).
   \end{aligned}
   $$
   This equation is called a **divide-and-conquer recurrence**, and $t_1, \dots, t_{b-1}$ are its **initial values**.
2. (Comparison) Let $T$ be the function of (1) and let $S$ be a function from the natural numbers to the nonnegative reals. If $S(n) \le T(n)$ for $n < b$ and, for $n \ge b$,
   $$
   \begin{aligned}
   S(n) &\le a_1\,S\!\left(\left\lfloor \tfrac{n}{b} \right\rfloor\right) \\
   &\quad + a_2\,S\!\left(\left\lceil \tfrac{n}{b} \right\rceil\right) + f(n),
   \end{aligned}
   $$
   then $S(n) \le T(n)$ for all natural numbers $n$. The same holds with all three inequalities replaced by $\ge$.
3. (Monotonicity) Let $T$ be the function of (1), and suppose that $t_1 \le \cdots \le t_{b-1} \le T(b)$ and that $f(m) \le f(n)$ whenever $b \le m \le n$. Then $T(m) \le T(n)$ for all natural numbers $m \le n$. For $b = 2$ the condition $t_1 \le T(2)$ always holds.
4. (Iterating floors and ceilings) For integers $N \ge 0$, $c \ge 1$, $d \ge 1$ we have
   $$
   \begin{aligned}
   \left\lfloor \frac{\lfloor N/c \rfloor}{d} \right\rfloor &= \left\lfloor \frac{N}{cd} \right\rfloor, \\
   \left\lceil \frac{\lceil N/c \rceil}{d} \right\rceil &= \left\lceil \frac{N}{cd} \right\rceil.
   \end{aligned}
   $$
5. (Sizes at each depth) For an integer $i \ge 0$ and a natural number $n$ put
   $$
   \begin{aligned}
   M_i(n) = \Bigl\{ m \in \mathbb{Z} : {} &\left\lfloor \tfrac{n}{b^i} \right\rfloor \le m \\
   &\le \left\lceil \tfrac{n}{b^i} \right\rceil \Bigr\}.
   \end{aligned}
   $$
   Then $M_0(n) = \{n\}$, and this set consists of one integer or two consecutive integers. Let $r = L_b(n)$.
   - (i) If $m \in M_i(n)$, then $\lfloor m/b \rfloor$ and $\lceil m/b \rceil$ belong to $M_{i+1}(n)$.
   - (ii) If $0 \le i < r$ and $m \in M_i(n)$, then $m \ge b$.
   - (iii) If $m \in M_r(n)$, then $1 \le m \le b$.
   - (iv) If $0 \le i \le r$ and $m \in M_i(n)$, then $\dfrac{n}{2b^i} \le m \le \dfrac{2n}{b^i}$.
:::

## 직관

설문지 $13$장을 분류하는 일을 둘이 나누어 맡는다고 합시다. 반으로 정확히 나눌 수 없으므로 $6$장과 $7$장입니다. 각자 다시 둘에게 나누어 주면 $6$은 $3$과 $3$으로, $7$은 $3$과 $4$로 나뉩니다. 한 번 더 나누면 $1$장이나 $2$장입니다. 깊이마다 나오는 크기를 모으면 $\{13\}$, $\{6, 7\}$, $\{3, 4\}$, $\{1, 2\}$입니다.

이렇게 큰 일을 같은 종류의 작은 일로 나누어 맡기고 결과를 모으는 방법을 **분할 정복**(divide and conquer)이라 합니다. 비용은 나누어 맡긴 일들의 비용과 나누고 모으는 데 드는 비용 $f(n)$의 합입니다. 크기가 $\lfloor n/b \rfloor$인 일이 $a_1$개, $\lceil n/b \rceil$인 일이 $a_2$개이면 (1)의 식이 됩니다.

나눌 때마다 반올림이 생기니 깊이 내려가면 크기가 제멋대로일 것 같지만 그렇지 않습니다. (4)가 말하는 것은 한 번에 $b^i$으로 나누어 바닥을 취한 것과 $b$로 나누어 바닥을 취하기를 $i$번 한 것이 같다는 것입니다. 천장도 그렇습니다. 그래서 바닥과 천장을 아무렇게나 섞어도 깊이 $i$의 크기는 $n/b^i$의 바닥이나 천장, 곧 많아야 두 가지입니다. 위의 $\{3, 4\}$는 $13/4$의 바닥과 천장입니다.

(5)의 (iv)는 반올림의 영향이 많아야 두 배라는 것입니다. 이 너그러운 부등식만 있으면 뒤에서 비용의 크기를 구하기에 충분합니다.

## 증명

:::idea
(1)은 크기에 대한 재귀, (2)와 (3)은 강한 귀납법이다. (4)는 바닥과 천장을 "정수 $k$와 견주었을 때의 답"으로 바꾸어 보면 나눗셈 두 번이 한 번으로 합쳐진다. (5)는 (4)와 단조에서 나온다.
:::

:::hint
두 정수 $u$, $v$가 같다는 것은 모든 정수 $k$에서 "$k \le u$인 것은 정확히 $k \le v$일 때"와 같다. 바닥에 이것을 써 본다.
:::

:::hint
(5)의 (iv)에서 $x = n/b^i \ge 1$로 두고, $\lfloor x \rfloor \ge x/2$를 $x < 2$인 경우와 $x \ge 2$인 경우로 나누어 본다.
:::

:::proof
정수의 순서는 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 것을, 실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 것을 쓴다. 정수 로그의 (7)(iv)에 의해 $n \ge b$이면
$$
1 \le \left\lfloor \tfrac{n}{b} \right\rfloor \le \left\lceil \tfrac{n}{b} \right\rceil < n
$$
이다. 이것을 (가)라 하자.

**(1)** [[algorithm-and-step-count|알고리즘과 걸음 수]]의 (4)에서 $\mathcal{X}$를 자연수 전체의 집합, $|n| = n$, $Y$를 $0$ 이상인 실수 전체의 집합으로 잡는다. 규칙 $R(n, h)$는 $n < b$이면 $t_n$이고, $n \ge b$이면 $a_1 h(\lfloor n/b \rfloor) + a_2 h(\lceil n/b \rceil) + f(n)$이다. (가)에 의해 $h$는 그 두 수에서 정해져 있고, $a_1$, $a_2$, $h$의 값, $f(n)$이 모두 $0$ 이상이므로 규칙의 값은 $Y$에 속한다. 이 규칙으로 정한 함수가 $T$이다.

**(2)** $n$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. $n < b$이면 가정이다. $n \ge b$이고 $n$보다 작은 모든 자연수에서 참이라 하자. (가)에 의해 $\lfloor n/b \rfloor$과 $\lceil n/b \rceil$에서 $S$의 값은 $T$의 값 이하이고 $a_1, a_2 \ge 0$이므로
$$
\begin{aligned}
S(n) &\le a_1\,T\!\left(\left\lfloor \tfrac{n}{b} \right\rfloor\right) + a_2\,T\!\left(\left\lceil \tfrac{n}{b} \right\rceil\right) \\
&\quad + f(n) = T(n)
\end{aligned}
$$
이다. 부등호를 모두 뒤집은 것도 같은 계산이다. 이 증명에서 부등호의 방향은 가정과 귀납 가정과 결론에 똑같이 나타나기 때문이다.

**(3)** 모든 자연수 $n$에서 $T(n) \le T(n + 1)$임을 강한 귀납법으로 보인다. $n + 1 < b$이거나 $n + 1 = b$이면 가정이다. $n \ge b$이고 $n$보다 작은 모든 자연수에서 참이라 하자. 그러면 $n$ 이하인 자연수들 사이에서는 큰 쪽의 값이 작은 쪽의 값 이상이다. $n/b \le (n + 1)/b$이므로 바닥 함수의 (2)와 정수 로그의 (7)(i)에 의해 $\lfloor n/b \rfloor \le \lfloor (n+1)/b \rfloor$이고 $\lceil n/b \rceil \le \lceil (n+1)/b \rceil$이다. (가)를 $n + 1$에 쓰면 이 네 수는 모두 $1$ 이상 $n$ 이하이다. 따라서 네 값을 짝지어 견줄 수 있고, $f(n) \le f(n+1)$이므로 $T(n) \le T(n + 1)$이다.

$b = 2$이면 $\lfloor 2/2 \rfloor = \lceil 2/2 \rceil = 1$이므로 $T(2) = a\,t_1 + f(2)$이고, $a \ge 1$, $t_1 \ge 0$, $f(2) \ge 0$이므로 $T(2) \ge t_1$이다.

**(4)** $k$가 정수라 하자. 바닥 함수의 (1)(i)에 의해 정수 $k$가 $\lfloor x \rfloor$ 이하인 것은 정확히 $k \le x$일 때이다. 따라서 다음 조건들은 차례로 서로 같다: $k \le \lfloor \lfloor N/c \rfloor / d \rfloor$, $kd \le \lfloor N/c \rfloor$, $kdc \le N$, $k \le \lfloor N/(cd) \rfloor$. 가운데에서 $kd$가 정수라는 것을 썼다. $k$에 양쪽의 수를 차례로 넣으면 두 수가 서로 이하이므로 같다.

천장은 정수 로그의 (7)(i)에 의해, $\lceil \lceil N/c \rceil / d \rceil \le k$, $\lceil N/c \rceil \le kd$, $N \le kdc$, $\lceil N/(cd) \rceil \le k$가 차례로 서로 같다. 역시 $k$에 양쪽의 수를 넣는다.

**(5)** $b^0 = 1$이므로 $\lfloor n/b^0 \rfloor = \lceil n/b^0 \rceil = n$이고 $M_0(n) = \{n\}$이다. 정수 로그의 (7)(ii)에 의해 천장은 바닥과 같거나 $1$ 크므로 $M_i(n)$은 연속한 정수 하나나 둘이다.

(i) $\lfloor n/b^i \rfloor \le m \le \lceil n/b^i \rceil$이라 하자. 바닥과 천장의 단조와 (4)에 의해
$$
\begin{aligned}
\left\lfloor \tfrac{n}{b^{i+1}} \right\rfloor &= \left\lfloor \tfrac{\lfloor n/b^i \rfloor}{b} \right\rfloor \le \left\lfloor \tfrac{m}{b} \right\rfloor \\
&\le \left\lceil \tfrac{m}{b} \right\rceil \le \left\lceil \tfrac{\lceil n/b^i \rceil}{b} \right\rceil \\
&= \left\lceil \tfrac{n}{b^{i+1}} \right\rceil
\end{aligned}
$$
이다.

(ii) $b^r \le n$이므로 $n/b^i \ge b^{r-i} \ge b$이다($r - i \ge 1$). $b$가 정수이므로 $m \ge \lfloor n/b^i \rfloor \ge b$이다.

(iii) $b^r \le n < b^{r+1}$이다. $n/b^r \ge 1$이므로 $m \ge \lfloor n/b^r \rfloor \ge 1$이고, $n \le b \cdot b^r$이므로 정수 로그의 (7)(i)에 의해 $m \le \lceil n/b^r \rceil \le b$이다.

(iv) $x = n/b^i$으로 두면 $i \le r$이므로 $x \ge 1$이다. 바닥 함수의 (1)에 의해 $\lfloor x \rfloor > x - 1$이고 $\lfloor x \rfloor \ge 1$이다. $x < 2$이면 $\lfloor x \rfloor \ge 1 > x/2$이고, $x \ge 2$이면 $x - 1 \ge x/2$이므로 $\lfloor x \rfloor > x/2$이다. 또 정수 로그의 (7)(ii)에 의해 $\lceil x \rceil \le \lfloor x \rfloor + 1 \le x + 1 \le 2x$이다. 따라서 $x/2 \le m \le 2x$이다.
:::

## 예시와 반례

:::example[열셋을 반씩 나누며 비용 더하기]
$b = 2$, $a_1 = a_2 = 1$, $f(n) = n$, $T(1) = 1$이라 합시다. $T(13)$을 구하는 데 필요한 값만 아래에서 위로 구하면 다음과 같습니다.

| $n$ | 나눈 크기 | $T(n)$ |
|---|---|---|
| $1$ | | $1$ |
| $2$ | $1, 1$ | $1 + 1 + 2 = 4$ |
| $3$ | $1, 2$ | $1 + 4 + 3 = 8$ |
| $4$ | $2, 2$ | $4 + 4 + 4 = 12$ |
| $6$ | $3, 3$ | $8 + 8 + 6 = 22$ |
| $7$ | $3, 4$ | $8 + 12 + 7 = 27$ |
| $13$ | $6, 7$ | $22 + 27 + 13 = 62$ |

나타난 크기는 $M_1(13) = \{6, 7\}$, $M_2(13) = \{3, 4\}$, $M_3(13) = \{1, 2\}$에 들어 있습니다. $L(13) = 3$입니다.
:::

:::example[셋으로 나눌 때의 크기]
$b = 3$, $n = 100$이면 $L_3(100) = 4$입니다. 바닥을 되풀이하면 $100, 33, 11, 3, 1$이고 천장을 되풀이하면 $100, 34, 12, 4, 2$입니다. 섞어서 $100 \to 34 \to 11 \to 4 \to 1$로 가도 깊이마다 이 두 수열의 사이에 있습니다. 깊이 $2$에서 $100/9$의 절반은 $5.5\cdots$, 두 배는 $22.2\cdots$이고 $11$과 $12$가 그 사이에 있습니다.
:::

:::counterexample[깊이 $r$에서 처음 값에 닿지 않는 크기]
$b = 2$, $n = 3$이면 $r = L(3) = 1$이고 $M_1(3) = \{1, 2\}$입니다. 크기 $2$인 문제는 아직 $b$ 이상이므로 한 번 더 나눌 수 있습니다. 그래서 (5)의 (iii)은 $m < b$가 아니라 $m \le b$라고 말합니다. 뒤에서 깊이 $r$까지만 내려가고 멈출 때, 처음 값뿐 아니라 $T(b)$도 함께 상수로 다루는 까닭이 이것입니다.
:::

:::counterexample[$f$가 줄었다 늘었다 하면 단조가 깨지는 예]
$b = 2$, $a_1 = 1$, $a_2 = 0$, $T(1) = 0$이고 $f(2) = 5$, $n \ge 3$에서 $f(n) = 0$이라 합시다. $T(2) = T(1) + 5 = 5$인데 $T(3) = T(1) + 0 = 0$입니다. (3)에서 $f$가 줄지 않는다는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$T(1) = 0$이고 $n \ge 2$에서 $T(n) = T(\lceil n/2 \rceil) + 1$일 때 $T(20)$을 구하세요. 천장을 바닥으로 바꾸면 얼마입니까?]
천장이면 크기가 $20, 10, 5, 3, 2, 1$로 줄어 다섯 번 만에 $1$이 되므로 $T(20) = 5$입니다. 바닥이면 $20, 10, 5, 2, 1$이므로 $4 = L(20)$입니다.
:::

:::check[$b = 3$일 때 $T(1) = 0$, $T(2) = 9$, $n \ge 3$에서 $T(n) = T(\lfloor n/3 \rfloor) + 1$이면 $T$는 단조입니까?]
아닙니다. $T(3) = T(1) + 1 = 1$이 $T(2) = 9$보다 작습니다. $f$는 상수함수여서 줄지 않지만, (3)의 조건 $t_2 \le T(3)$이 깨졌습니다.
:::
