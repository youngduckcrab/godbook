---
title: 재귀를 푼 합
title_en: Unrolling a Divide-and-Conquer Recurrence
aliases: [점화식 풀어 쓰기, 재귀 나무, 재귀 나무의 깊이별 합, 깊이마다의 비용, recursion tree, unrolling a recurrence, level-by-level sum]
kind: theorem
field: computer-science
msc: ["68W40", "39B12"]
level: undergrad
summary: 분할 정복 점화식에서 나누고 모으는 비용이 n 의 d 제곱과 같은 크기이면, 전체 비용은 깊이마다의 비용을 더한 등비수열의 합과 같은 크기라는 것을 바닥과 천장을 그대로 둔 채 상수를 적어 증명한다. 위쪽과 아래쪽 부등식을 따로 쓸 수 있다.
requires: [divide-and-conquer-recurrence, asymptotic-notation, integer-logarithm, sum-over-a-finite-set, maximum-of-finite-set, mathematical-induction, prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "1.7절 Recursion Trees, p.31–33 (깊이별 합의 식 (Σ)는 p.32)"
    checked: original
    note: "출처는 깊이 i 에 마디가 r^i 개 있고 그 값이 f(n/c^i) 인 나무를 그려 T(n) 을 깊이별 합으로 적는다(출처의 r, c 가 이 항목의 a, b 이다). n 이 c 의 거듭제곱이라고 생각해도 된다고 하고, 바닥과 천장은 뒤의 절에서 변수를 옮겨 없앤다. 처음 값은 크기에 영향을 주지 않는다는 것도 적는다((4)의 끝, p.32). 이 항목은 나무 대신 깊이에 대한 귀납법을 쓰고, 바닥과 천장을 섞은 점화식에서 상수를 적는다. (1)–(4)의 상수와 증명은 이 사이트가 적은 것이다."
  - ref: morin-open-data-structures
    loc: "Merge-Sort, latex/sorting.tex:91–118"
    checked: original
    note: "출처는 병합 정렬에서 n 이 2 의 거듭제곱일 때 깊이마다 드는 시간이 같은 크기라는 것을 재귀 나무로 설명한다. a = b = 2, d = 1 인 경우이다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "8.4절, src/S84.xml:207–241, 연습문제 7번의 (b), src/S84.xml:449–468"
    checked: original
    note: "출처는 T(n) = a + bT(⌊n/2⌋), T(0) = c 를 풀어 T(n) = Σ_{0≤k≤r} a·b^k + c·b^{r+1} (r = ⌊log₂ n⌋)을 얻는다(출처의 b 가 이 항목의 a 이다). 바닥만 있고 d = 0 인 경우를 어림 없이 푼 것이다. 연습문제 7번의 (b)는 R(n) = n + R(⌊n/2⌋) 이 약 2n 이라고 답한다. T(n) ≤ 4n 을 보이게 하는 확인 질문은 천장으로 적은 같은 꼴의 점화식이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$b \ge 2$, $a_1, a_2 \ge 0$, $a = a_1 + a_2 \ge 1$은 [[divide-and-conquer-recurrence|분할 정복 점화식]]의 정수이고, $d \ge 0$은 정수이다. $q = a/b^d$으로 두고, 자연수 $n$에 대하여
$$
G(n) = n^d \sum_{0 \le i \le L_b(n)} q^i
$$
로 정한다. $L_b$는 [[integer-logarithm|정수 로그]]이고, 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다. $S$는 자연수마다 $0$ 이상인 실수를 정하는 함수이고, $S$가 점화식의 $T$인 경우도 들어 있다.

1. (위쪽) $c_2 > 0$이 실수이고 $n \ge b$인 모든 정수 $n$에서
   $$
   \begin{aligned}
   S(n) &\le a_1\,S\!\left(\left\lfloor \tfrac{n}{b} \right\rfloor\right) \\
   &\quad + a_2\,S\!\left(\left\lceil \tfrac{n}{b} \right\rceil\right) + c_2\,n^d
   \end{aligned}
   $$
   이라 하자. $P = \max\{S(1), \dots, S(b)\}$, $C_2 = \max\{P, 2^d c_2\}$로 두면, 모든 자연수 $n$에서 $r = L_b(n)$이라 할 때
   $$
   \begin{aligned}
   S(n) &\le a^r P + 2^d c_2\,n^d \sum_{0 \le i < r} q^i \\
   &\le C_2\,G(n)
   \end{aligned}
   $$
   이다.
2. (아래쪽) $c_1 > 0$이 실수이고 $n \ge b$인 모든 정수 $n$에서
   $$
   \begin{aligned}
   S(n) &\ge a_1\,S\!\left(\left\lfloor \tfrac{n}{b} \right\rfloor\right) \\
   &\quad + a_2\,S\!\left(\left\lceil \tfrac{n}{b} \right\rceil\right) + c_1\,n^d
   \end{aligned}
   $$
   이라 하자. $C_1 = \dfrac{c_1}{2^d (1 + q)}$로 두면 $n \ge b$인 모든 정수 $n$에서 $S(n) \ge C_1\,G(n)$이다.
3. (늦게 시작하는 아래쪽) $n_0 \ge b$가 정수이고 (2)의 부등식이 $n \ge n_0$에서만 성립한다고 하자. $s \ge 1$이 $b^s \ge 2n_0$인 정수이면, $n \ge b^s$인 모든 정수 $n$에서
   $$
   S(n) \ge \frac{c_1}{2^d \sum_{0 \le k \le s} q^k}\,G(n)
   $$
   이다.
4. ($O$와 $\Omega$로) $T$가 분할 정복 점화식의 (1)의 함수라 하자. $f \in O(n^d)$이면 $T \in O(G)$이고, $f \in \Omega(n^d)$이면 $T \in \Omega(G)$이다. 따라서 $f \in \Theta(n^d)$이면 $T \in \Theta(G)$이다([[asymptotic-notation|큰 O, Ω, Θ]]). 처음 값은 $0$ 이상이기만 하면 무엇이든 좋다.
:::

:::english
Let $b \ge 2$, $a_1, a_2 \ge 0$, $a = a_1 + a_2 \ge 1$ be the integers of the entry on divide-and-conquer recurrences, and let $d \ge 0$ be an integer. Put $q = a/b^d$ and, for natural numbers $n$,
$$
G(n) = n^d \sum_{0 \le i \le L_b(n)} q^i,
$$
where $L_b$ is the integer logarithm and the sum is a sum over a finite set. Let $S$ be a function from the natural numbers to the nonnegative reals; the case where $S$ is the function $T$ of the recurrence is included.

1. (Upper bound) Let $c_2 > 0$ be a real number and suppose that for all integers $n \ge b$
   $$
   \begin{aligned}
   S(n) &\le a_1\,S\!\left(\left\lfloor \tfrac{n}{b} \right\rfloor\right) \\
   &\quad + a_2\,S\!\left(\left\lceil \tfrac{n}{b} \right\rceil\right) + c_2\,n^d.
   \end{aligned}
   $$
   Put $P = \max\{S(1), \dots, S(b)\}$ and $C_2 = \max\{P, 2^d c_2\}$. Then for all natural numbers $n$, with $r = L_b(n)$,
   $$
   \begin{aligned}
   S(n) &\le a^r P + 2^d c_2\,n^d \sum_{0 \le i < r} q^i \\
   &\le C_2\,G(n).
   \end{aligned}
   $$
2. (Lower bound) Let $c_1 > 0$ be a real number and suppose that for all integers $n \ge b$
   $$
   \begin{aligned}
   S(n) &\ge a_1\,S\!\left(\left\lfloor \tfrac{n}{b} \right\rfloor\right) \\
   &\quad + a_2\,S\!\left(\left\lceil \tfrac{n}{b} \right\rceil\right) + c_1\,n^d.
   \end{aligned}
   $$
   Put $C_1 = \dfrac{c_1}{2^d (1 + q)}$. Then $S(n) \ge C_1\,G(n)$ for all integers $n \ge b$.
3. (Lower bound with a late start) Let $n_0 \ge b$ be an integer and suppose that the inequality of (2) holds only for $n \ge n_0$. If $s \ge 1$ is an integer with $b^s \ge 2n_0$, then for all integers $n \ge b^s$
   $$
   S(n) \ge \frac{c_1}{2^d \sum_{0 \le k \le s} q^k}\,G(n).
   $$
4. (In terms of $O$ and $\Omega$) Let $T$ be the function of (1) of the entry on divide-and-conquer recurrences. If $f \in O(n^d)$, then $T \in O(G)$, and if $f \in \Omega(n^d)$, then $T \in \Omega(G)$. Hence $f \in \Theta(n^d)$ implies $T \in \Theta(G)$. The initial values may be any nonnegative numbers.
:::

## 직관

$T(1) = 1$이고 $n \ge 2$에서 $T(n) = 3\,T(\lfloor n/2 \rfloor) + n$이라 합시다. $n = 16$에서 식을 계속 풀어 봅니다. 크기 $16$인 문제 하나에 $16$이 들고, 그것이 크기 $8$인 문제 $3$개를 낳아 $3 \cdot 8 = 24$가 들고, 크기 $4$인 문제 $9$개에 $36$, 크기 $2$인 문제 $27$개에 $54$가 듭니다. 마지막에 크기 $1$인 문제가 $81$개 남아 $81$이 듭니다.
$$
16 + 24 + 36 + 54 + 81 = 211
$$
문제의 수는 깊이마다 $a$배가 되고, 문제 하나의 비용 $n^d$은 $b^d$분의 $1$이 됩니다. 그래서 깊이 $i$에서 드는 비용을 모으면
$$
a^i \left(\frac{n}{b^i}\right)^{\!d} = n^d\,q^i, \qquad q = \frac{a}{b^d}
$$
입니다. 위에서는 $q = 3/2$여서 깊이마다 $1.5$배로 커졌습니다. 전체 비용은 이 등비수열의 합이고, 그것이 $G(n)$입니다.

회사의 조직도를 떠올리면 좋습니다. 한 사람이 일을 $a$명에게 나누어 주고, 그 사람들이 다시 나누어 줍니다. 전체 인건비는 직급마다 모아서 더하면 됩니다. 아래로 갈수록 사람은 늘고 한 사람의 몫은 줄어듭니다. 직급별 합계가 커지는지 작아지는지를 정하는 것이 $q$입니다.

실제 점화식에는 바닥과 천장이 섞여 크기가 $n/b^i$에서 조금 어긋납니다. 어긋남은 많아야 두 배이므로 $d$제곱한 비용은 많아야 $2^d$배 달라집니다. 상수 $C_1$, $C_2$에 들어 있는 $2^d$이 그 몫입니다.

위쪽과 아래쪽을 따로 적은 것은 쓸모가 있습니다. 비용의 상한만 아는 알고리즘에는 (1)만 쓰면 됩니다. (3)은 작은 $n$에서 $f(n) = 0$인 것처럼 처음 얼마 동안 부등식이 깨져도 괜찮다는 말입니다.

:::figure{name="unrolling-divide-and-conquer" alt="a = 3, b = 2, n = 16일 때 깊이 0부터 4까지의 비용을 나타낸 가로 막대 다섯 개. 길이는 차례로 16, 24, 36, 54, 81이고 깊이 4의 막대가 가장 길다."}
$d = 1$일 때 깊이 $i$마다 크기 $n/b^i$인 문제 $a^i$개의 비용을 모은 막대입니다. 길이는 $a^i (n/b^i) = n\,q^i$이고, 칸막이로 나눈 한 칸이 문제 하나의 몫입니다(너무 좁으면 칸막이를 그리지 않았습니다). $a$를 $b$보다 작게, 같게, 크게 바꾸면 가장 긴 막대(주황)가 맨 위에 있다가, 모두 같아졌다가, 맨 아래로 갑니다. 막대의 길이는 그때마다 가장 긴 것에 맞추었습니다. $n$이 $b$의 거듭제곱이 아니면 $n/b^i$은 실제 문제의 크기와 조금 다르고, 정수가 아닌 값은 반올림해 적었습니다.
:::

## 증명

:::idea
$n$을 정해 놓고, 깊이 $i$에 나올 수 있는 모든 크기 $m \in M_i(n)$에서 $S(m)$을 한꺼번에 누르는 수 $U_i$를 둔다. 깊이 $r$에서 시작해 깊이 $0$까지 거슬러 올라온다. 깊이 $0$의 크기는 $n$ 하나이므로 그때의 부등식이 원하는 것이다.
:::

:::hint
$U_r = P$이고 $U_i = a\,U_{i+1} + c_2 (2n/b^i)^d$이 되게 한다. $U_0$을 풀어 적으면 (1)의 오른쪽이다.
:::

:::hint
아래쪽에서는 깊이 $r$의 값을 $0$ 이상이라고만 어림한다. 그러면 합이 $i < r$에서 끝나므로, 빠진 항 $q^r$을 바로 앞의 항 $q^{r-1}$로 메운다.
:::

:::proof
$M_i(n)$과 그 성질은 분할 정복 점화식의 (5)의 것이다. 그 번호를 (5)(i)–(iv)로 부른다. 정수의 순서는 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 것을, 지수법칙과 거듭제곱의 순서는 [[power-of-a-real-number|실수의 거듭제곱]]의 (2), (6)을, 합의 계산은 유한집합 위의 합의 (1), (4), (5)를 쓴다. 자연수 $n$을 정하고 $r = L_b(n)$이라 하자. $b^r \le n$이다. $q > 0$이다.

**(1)** [[maximum-of-finite-set|유한집합의 최댓값]] $P$는 $0$ 이상이다. $0 \le i \le r$인 정수 $i$에 대하여
$$
\begin{aligned}
U_i &= a^{r-i} P \\
&\quad + 2^d c_2\,n^d \sum_{i \le j < r} \frac{a^{j-i}}{b^{jd}}
\end{aligned}
$$
로 둔다. $U_r = P$이다. $i < r$이면 합에서 $j = i$인 항 $1/b^{id}$을 떼고 나머지에서 $a$를 묶어
$$
U_i = a\,U_{i+1} + c_2 \left(\frac{2n}{b^i}\right)^{\!d}
$$
을 얻는다. 이제 $0 \le i \le r$인 모든 $i$에서
$$
\text{모든 } m \in M_i(n) \text{에서 } S(m) \le U_i
$$
임을 $i = r$에서 시작해 $i$를 하나씩 줄이는 [[mathematical-induction|귀납법]]($r - i$에 대한 귀납법)으로 보인다.

$i = r$이면 (5)(iii)에 의해 $1 \le m \le b$이므로 $S(m) \le P = U_r$이다. $i < r$이고 $i + 1$에서 참이라 하자. $m \in M_i(n)$이면 (5)(ii)에 의해 $m \ge b$이므로 가정의 부등식을 $m$에 쓸 수 있다. (5)(i)에 의해 $\lfloor m/b \rfloor$과 $\lceil m/b \rceil$은 $M_{i+1}(n)$에 속하고, (5)(iv)에 의해 $m \le 2n/b^i$이다. 따라서
$$
\begin{aligned}
S(m) &\le a_1 U_{i+1} + a_2 U_{i+1} + c_2\,m^d \\
&\le a\,U_{i+1} + c_2 \left(\frac{2n}{b^i}\right)^{\!d} = U_i
\end{aligned}
$$
이다.

$M_0(n) = \{n\}$이므로 $S(n) \le U_0$이다. $a^j / b^{jd} = q^j$이므로 $U_0$은 진술의 가운데 식이다. 또 $b^r \le n$에서
$$
a^r = q^r\,(b^r)^d \le q^r n^d
$$
이므로, 가운데 식은 $C_2 n^d q^r + C_2 n^d \sum_{0 \le i < r} q^i = C_2\,G(n)$ 이하이다.

**(2)와 (3)** 두 경우를 함께 다룬다. (2)의 가정 아래서는 $n \ge b$이고 $s = 1$로, (3)의 가정 아래서는 $n \ge b^s$이고 $s$는 진술의 것으로 둔다. 어느 쪽이든 $b^s \le n$이므로 정수 로그의 (1)에 의해 $s \le r$이다. 먼저 다음을 보인다.

(나) $0 \le i \le r - s$이고 $m \in M_i(n)$이면, $S(m) \ge a_1 S(\lfloor m/b \rfloor) + a_2 S(\lceil m/b \rceil) + c_1 m^d$이다.

(2)의 경우 $i \le r - 1$이므로 (5)(ii)에 의해 $m \ge b$이고 가정을 쓸 수 있다. (3)의 경우 (5)(iv)에 의해
$$
m \ge \frac{n}{2b^i} \ge \frac{b^{r-i}}{2} \ge \frac{b^s}{2} \ge n_0
$$
이므로 가정을 쓸 수 있다.

$0 \le i \le r - s + 1$인 정수 $i$에 대하여
$$
V_i = \frac{c_1\,n^d}{2^d} \sum_{i \le j \le r - s} \frac{a^{j-i}}{b^{jd}}
$$
으로 둔다. $V_{r-s+1} = 0$이고, $i \le r - s$이면 $V_i = a\,V_{i+1} + c_1 \bigl(n/(2b^i)\bigr)^d$이다. 모든 $m \in M_i(n)$에서 $S(m) \ge V_i$임을 $i = r - s + 1$에서 시작해 $i$를 줄이는 귀납법으로 보인다. $i = r - s + 1$이면 $S(m) \ge 0$이다. 여기서 $i \le r$이므로 (5)(iii)과 (ii)에 의해 $m \ge 1$이어서 $S(m)$이 정해져 있다. $i \le r - s$이고 $i + 1$에서 참이면, (나)와 (5)(i), (5)(iv)에 의해
$$
\begin{aligned}
S(m) &\ge a\,V_{i+1} + c_1\,m^d \\
&\ge a\,V_{i+1} + c_1 \left(\frac{n}{2b^i}\right)^{\!d} = V_i
\end{aligned}
$$
이다. $i = 0$으로 두면
$$
S(n) \ge \frac{c_1}{2^d}\,n^d \sum_{0 \le j \le r - s} q^j
$$
이다. 이것을 (다)라 하자.

끝으로 $0 \le i \le r$인 정수 $i$마다 $j$를 $i$와 $r - s$ 가운데 작은 것, $k = i - j$로 두면 $0 \le j \le r - s$, $0 \le k \le s$이고 $q^i = q^j q^k$이다. 서로 다른 $i$에는 서로 다른 쌍 $(j, k)$가 대응하고 모든 항이 양수이므로
$$
\begin{aligned}
&\sum_{0 \le i \le r} q^i \\
&\quad \le \Bigl( \sum_{0 \le j \le r - s} q^j \Bigr) \Bigl( \sum_{0 \le k \le s} q^k \Bigr)
\end{aligned}
$$
이다(유한집합 위의 합의 (3), (5)(iii), (8)). 이것과 (다)에서 (3)이 나온다. $s = 1$이면 둘째 괄호가 $1 + q$이므로 (2)가 나온다.

**(4)** $f \in O(n^d)$이면 실수 $c > 0$과 정수 $n_0 \ge b$가 있어 $n \ge n_0$에서 $f(n) \le c\,n^d$이다. $c_2 = c + \sum_{b \le m < n_0} f(m)$으로 두면 $b \le n < n_0$에서도 $f(n) \le c_2 \le c_2\,n^d$이므로($n^d \ge 1$), $n \ge b$인 모든 $n$에서 $f(n) \le c_2\,n^d$이다. $T$에 (1)을 쓰면 $T(n) \le C_2\,G(n)$이고 $C_2 > 0$이다.

$f \in \Omega(n^d)$이면 실수 $c > 0$과 정수 $n_0 \ge b$가 있어 $n \ge n_0$에서 $n^d \le c\,f(n)$이다. $c_1 = 1/c$로 두고, $s = L_b(2n_0) + 1$로 두면 $b^s > 2n_0$이다. $T$에 (3)을 쓰면 $n \ge b^s$에서 $G(n)$은 $T(n)$의 상수배 이하이다. 곧 $T \in \Omega(G)$이다. 마지막 문장은 둘을 합친 것이다.
:::

## 예시와 반례

:::example[열여섯에서 깊이마다의 비용]
$T(1) = 1$로 두고 $n = 16$에서 세 점화식의 깊이별 비용을 적습니다. 마지막 깊이 $4$의 값은 크기 $1$인 문제의 수입니다.

| 깊이 | $2T + n$ | $3T + n$ | $3T + n^2$ |
|---|---|---|---|
| $0$ | $16$ | $16$ | $256$ |
| $1$ | $16$ | $24$ | $192$ |
| $2$ | $16$ | $36$ | $144$ |
| $3$ | $16$ | $54$ | $108$ |
| $4$ | $16$ | $81$ | $81$ |
| 합 | $80$ | $211$ | $781$ |

$T$는 모두 $T(\lfloor n/2 \rfloor)$을 줄인 것입니다. 이웃한 깊이의 비 $q$는 차례로 $1$, $3/2$, $3/4$입니다. $16$은 $2$의 거듭제곱이고 $T(1) = 1$이어서 이 합은 $G(16)$과 꼭 같습니다.
:::

:::example[열셋에서 상수 확인하기]
$T(1) = 1$이고 $n \ge 2$에서 $T(n) = T(\lfloor n/2 \rfloor) + T(\lceil n/2 \rceil) + n$이라 합시다. $a = b = 2$, $d = 1$, $q = 1$, $c_1 = c_2 = 1$입니다. $T(2) = 4$이므로 $P = 4$이고 $C_2 = \max\{4, 2\} = 4$, $C_1 = 1/(2 \cdot 2) = 1/4$입니다.

$n = 13$이면 $r = 3$, $G(13) = 13 \cdot 4 = 52$입니다. (1)의 가운데 식은 $2^3 \cdot 4 + 2 \cdot 13 \cdot 3 = 110$이고, 진술은
$$
13 \le T(13) \le 110 \le 208
$$
이라고 말합니다. 작은 쪽부터 차례로 구하면 $T(3) = 8$, $T(4) = 12$, $T(6) = 22$, $T(7) = 27$이고 $T(13) = 62$입니다. 상수는 너그럽지만 $n$이 커져도 바뀌지 않습니다.
:::

:::counterexample[$n < b$에서 아래쪽이 깨지는 예]
앞의 예시의 점화식에서 처음 값만 $T(1) = 0$으로 바꾸면 $G(1) = 1 \cdot q^0 = 1$인데 $T(1) = 0$입니다. 어떤 양의 상수 $C_1$로도 $T(1) \ge C_1\,G(1)$일 수 없습니다. (2)가 $n \ge b$에서만 말하는 까닭입니다. $\Theta$는 큰 $n$만 보므로 결론에는 지장이 없습니다.
:::

## 확인 질문

:::check[$T(1) = 0$이고 $n \ge 2$에서 $T(n) = T(\lceil n/2 \rceil) + n$입니다. (1)의 상수로 $T(n) \le 4n$을 보이고 $n = 20$에서 확인하세요.]
$a = 1$, $b = 2$, $d = 1$이므로 $q = 1/2$입니다. $T(2) = 2$여서 $P = 2$이고 $C_2 = \max\{2, 2\} = 2$입니다. $1 + \tfrac12 + \cdots + \tfrac1{2^r} = 2 - \tfrac1{2^r} < 2$이므로 $G(n) < 2n$이고 $T(n) \le 2\,G(n) < 4n$입니다. $n = 20$이면 $20 + 10 + 5 + 3 + 2 + 0 = 40$이고 $80$보다 작습니다.
:::

:::check[$f(n)$이 $n < 10$에서 $0$이고 $n \ge 10$에서 $n$이면, (2)를 쓸 수 있습니까? (4)는 어떻습니까?]
$b \le 9$이면 (2)는 쓸 수 없습니다. 점화식에서 $n = b$일 때 $c_1 n^d \le f(n) = 0$인 $c_1 > 0$이 없기 때문입니다. (4)는 쓸 수 있습니다. $n \ge 10$에서 $f(n) = n$이므로 $f \in \Theta(n)$입니다.
:::
