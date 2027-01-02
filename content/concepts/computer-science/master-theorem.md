---
title: 마스터 정리
title_en: The Master Theorem
aliases: [마스터 정리의 세 경우, 분할 정복의 세 경우, master theorem, master method]
kind: theorem
field: computer-science
msc: ["68W40", "39B12"]
level: undergrad
summary: 문제를 b 분의 1 크기의 문제 a 개로 나누고 나누고 모으는 데 n 의 d 제곱만큼 드는 방법의 전체 비용을, a 와 b 의 d 제곱을 견주어 세 경우로 나누어 정한다. 바닥과 천장을 그대로 둔 점화식에서 상수를 적어 증명한다.
requires: [divide-and-conquer-recurrence, unrolling-divide-and-conquer, tower-of-hanoi, asymptotic-notation, integer-logarithm, growth-of-powers-and-exponentials, sum-over-a-finite-set, mathematical-induction, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "1.7절 Recursion Trees, p.33 (Decreasing, Equal, Increasing 의 세 경우); Exercises, Recursion Trees, p.49 (6, 8번); 색인, p.436"
    checked: original
    note: "출처는 깊이별 합이 줄 때, 같을 때, 늘 때로 나누어 O(f(n)), O(f(n) log n), O(n^{log_c r}) 를 적는다(출처의 r, c 가 이 항목의 a, b 이다). 본문에서는 마스터 정리라는 이름을 쓰지 않고, 색인에서 이 이름이 재귀 나무로 안내한다. 이 항목은 f 가 n^d (d 는 0 이상인 정수) 크기인 경우로 좁히고, 위쪽과 아래쪽을 모두, 바닥과 천장이 섞인 점화식에서 상수와 함께 증명한다. 예시의 점화식은 출처의 연습문제 6 (p.49)과 같은 꼴이다. 확인 질문의 점화식 T(n) = 4T(⌊n/2⌋) + n 은 그 연습문제의 H(n) 을 바닥으로 적은 것이다. 반례 '$f$가 $n^d$의 크기가 아닌 점화식'은 연습문제 8 의 (m) M(n) = 2M(n/2) + O(n log n) 과 같은 꼴이고, 예시 '두 배로 나누는 점화식의 상수'는 p.33 의 병합 정렬의 점화식을 바닥과 천장으로 적은 것이다."
  - ref: barak-introduction-tcs
    loc: "lec_00_1_math_background.md:1150–1153"
    checked: original
    note: "연습문제는 S_n ≤ 5S_{⌊n/5⌋} + 2n 인 수열이 S_n ≤ 100 n log n 을 만족한다는 것을 귀납법으로 보이게 한다. 부등식으로 주어진 점화식에서 위쪽만 얻는 (5)의 둘째 문장을 a = b = 5, d = 1 에서 적은 꼴이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$b \ge 2$, $a_1, a_2 \ge 0$, $d \ge 0$은 정수이고 $a = a_1 + a_2 \ge 1$이다. $T$는 [[divide-and-conquer-recurrence|분할 정복 점화식]]의 함수, 곧 처음 값 $T(1), \dots, T(b - 1) \ge 0$과 $n \ge b$에서의 식
$$
\begin{aligned}
T(n) &= a_1\,T\!\left(\left\lfloor \tfrac{n}{b} \right\rfloor\right) \\
&\quad + a_2\,T\!\left(\left\lceil \tfrac{n}{b} \right\rceil\right) + f(n)
\end{aligned}
$$
으로 정해지는 함수이고 $f(n) \ge 0$이다. $L_b$와 $L = L_2$는 [[integer-logarithm|정수 로그]]이다.

**마스터 정리.** $f \in \Theta(n^d)$이라 하자([[asymptotic-notation|큰 O, Ω, Θ]]).

1. $a < b^d$이면 $T \in \Theta(n^d)$이다.
2. $a = b^d$이면 $T \in \Theta\bigl(n^d L(n)\bigr)$이다.
3. $a > b^d$이면 $T \in \Theta\bigl(a^{L_b(n)}\bigr)$이다.

더 나아가 다음이 성립한다.

4. (상수) $c_1, c_2 > 0$이 실수이고 $n \ge b$인 모든 정수 $n$에서 $c_1 n^d \le f(n) \le c_2 n^d$이라 하자. $C_1$, $C_2$를 [[unrolling-divide-and-conquer|재귀를 푼 합]]에서 $S = T$로 둔 상수, 곧
   $$
   \begin{aligned}
   C_1 &= \frac{c_1}{2^d + a\,(2/b)^d}, \\
   C_2 &= \max\{T(1), \dots, T(b), 2^d c_2\}
   \end{aligned}
   $$
   라 하자. 왼쪽 부등식은 $n \ge b$인 정수, 오른쪽 부등식은 모든 자연수 $n$에서 성립한다.
   - (i) $a < b^d$이면
     $$
     C_1\,n^d \le T(n) \le \frac{b^d\,C_2}{b^d - a}\,n^d
     $$
   - (ii) $a = b^d$이면 $r = L_b(n)$으로 쓸 때
     $$
     \begin{aligned}
     C_1\,n^d (r + 1) &\le T(n) \\
     &\le C_2\,n^d (r + 1)
     \end{aligned}
     $$
   - (iii) $a > b^d$이면 $r = L_b(n)$으로 쓸 때
     $$
     C_1\,a^r \le T(n) \le \frac{a\,b^d\,C_2}{a - b^d}\,a^r
     $$
5. (한쪽만 알 때) $f \in O(n^d)$만 가정하면 (1)–(3)에서 $\Theta$를 $O$로 바꾼 것이 성립하고, $f \in \Omega(n^d)$만 가정하면 $\Omega$로 바꾼 것이 성립한다. 또 $S$가 자연수마다 $0$ 이상인 실수를 정하는 함수이고 실수 $c_2 > 0$이 있어 $n \ge b$인 모든 정수 $n$에서
   $$
   \begin{aligned}
   S(n) &\le a_1\,S\!\left(\left\lfloor \tfrac{n}{b} \right\rfloor\right) \\
   &\quad + a_2\,S\!\left(\left\lceil \tfrac{n}{b} \right\rceil\right) + c_2\,n^d
   \end{aligned}
   $$
   이면, (4)의 오른쪽 부등식들이 $T$ 자리에 $S$를 넣고 성립한다.
:::

:::english
Let $b \ge 2$, $a_1, a_2 \ge 0$, $d \ge 0$ be integers with $a = a_1 + a_2 \ge 1$. Let $T$ be the function of a divide-and-conquer recurrence, that is, the function determined by initial values $T(1), \dots, T(b - 1) \ge 0$ and, for $n \ge b$, by
$$
\begin{aligned}
T(n) &= a_1\,T\!\left(\left\lfloor \tfrac{n}{b} \right\rfloor\right) \\
&\quad + a_2\,T\!\left(\left\lceil \tfrac{n}{b} \right\rceil\right) + f(n),
\end{aligned}
$$
where $f(n) \ge 0$. Here $L_b$ and $L = L_2$ are integer logarithms.

**Master theorem.** Suppose that $f \in \Theta(n^d)$.

1. If $a < b^d$, then $T \in \Theta(n^d)$.
2. If $a = b^d$, then $T \in \Theta\bigl(n^d L(n)\bigr)$.
3. If $a > b^d$, then $T \in \Theta\bigl(a^{L_b(n)}\bigr)$.

Moreover, the following hold.

4. (Constants) Let $c_1, c_2 > 0$ be real numbers with $c_1 n^d \le f(n) \le c_2 n^d$ for all integers $n \ge b$. Let $C_1$, $C_2$ be the constants of the entry on unrolling a divide-and-conquer recurrence with $S = T$, that is,
   $$
   \begin{aligned}
   C_1 &= \frac{c_1}{2^d + a\,(2/b)^d}, \\
   C_2 &= \max\{T(1), \dots, T(b), 2^d c_2\}.
   \end{aligned}
   $$
   The left-hand inequalities hold for integers $n \ge b$ and the right-hand inequalities for all natural numbers $n$.
   - (i) If $a < b^d$, then
     $$
     C_1\,n^d \le T(n) \le \frac{b^d\,C_2}{b^d - a}\,n^d.
     $$
   - (ii) If $a = b^d$, then, writing $r = L_b(n)$,
     $$
     \begin{aligned}
     C_1\,n^d (r + 1) &\le T(n) \\
     &\le C_2\,n^d (r + 1).
     \end{aligned}
     $$
   - (iii) If $a > b^d$, then, writing $r = L_b(n)$,
     $$
     C_1\,a^r \le T(n) \le \frac{a\,b^d\,C_2}{a - b^d}\,a^r.
     $$
5. (One-sided information) If only $f \in O(n^d)$ is assumed, then (1)–(3) hold with $\Theta$ replaced by $O$; if only $f \in \Omega(n^d)$ is assumed, they hold with $\Theta$ replaced by $\Omega$. Further, let $S$ be a function from the natural numbers to the nonnegative reals, and suppose there is a real number $c_2 > 0$ such that for all integers $n \ge b$
   $$
   \begin{aligned}
   S(n) &\le a_1\,S\!\left(\left\lfloor \tfrac{n}{b} \right\rfloor\right) \\
   &\quad + a_2\,S\!\left(\left\lceil \tfrac{n}{b} \right\rceil\right) + c_2\,n^d.
   \end{aligned}
   $$
   Then the right-hand inequalities of (4) hold with $S$ in place of $T$.
:::

## 직관

세 방법을 견주어 봅시다. 모두 크기 $n$인 문제를 절반 크기의 문제로 나누고, 나누고 모으는 데 $n$이 듭니다. 첫째는 작은 문제 하나만 풀면 되고, 둘째는 둘, 셋째는 셋을 풉니다. $n = 16$에서 깊이마다 드는 비용을 적으면 다음과 같습니다. 크기 $1$인 문제의 비용은 $1$로 둡니다.

- 하나: $16, 8, 4, 2, 1$. 처음 것이 전체의 절반이 넘습니다.
- 둘: $16, 16, 16, 16, 16$. 모든 깊이가 같습니다.
- 셋: $16, 24, 36, 54, 81$. 마지막 것이 가장 큽니다.

등비수열의 합은 공비가 $1$보다 작으면 첫 항이, 크면 끝 항이 크기를 정합니다. 공비가 $1$이면 항의 개수를 곱해야 합니다. 마스터 정리의 세 경우가 이것입니다.

공비는 $q = a/b^d$입니다. 한 번 나눌 때 문제의 수는 $a$배로 늘고 문제 하나의 비용은 $b^d$분의 $1$로 줍니다. $a$와 $b^d$의 줄다리기에서 누가 이기는지만 보면 됩니다.

- $b^d$이 이기면 전체가 맨 위에서 한 일의 상수배를 넘지 않으므로 $n^d$입니다.
- 비기면 깊이마다 $n^d$씩 $L_b(n) + 1$번 더합니다.
- $a$가 이기면 전체가 맨 아래의 작은 문제의 수 $a^{L_b(n)}$의 상수배를 넘지 않습니다.

셋째 경우의 $a^{L_b(n)}$이 낯설다면 $n = b^k$을 넣어 보십시오. $a^k$, 곧 $k$번 나누었을 때의 문제의 수입니다. 다른 책에서는 흔히 이것을 $n^{\log_b a}$으로 적습니다. 정수 로그로 적으면 실수의 로그 없이도 정리 전체를 증명할 수 있습니다.

처음 값이 결론에 나오지 않는 것도 눈여겨볼 만합니다. 처음 값은 상수 $C_2$에만 영향을 줍니다.

## 증명

:::idea
재귀를 푼 합이 $T$와 $G(n) = n^d(1 + q + \cdots + q^r)$이 같은 크기라는 것을 이미 보였다. 남은 일은 등비수열의 합을 $q < 1$, $q = 1$, $q > 1$의 세 경우에 어림하는 것뿐이다.
:::

:::hint
$(1 - q)(1 + q + \cdots + q^r) = 1 - q^{r+1}$이다.
:::

:::hint
셋째 경우에 나오는 $n^d q^r$을 $a^r$과 견주려면 $b^r \le n < b^{r+1}$을 $d$제곱한다.
:::

:::proof
$q = a/b^d > 0$, $r = L_b(n)$, $g = \sum_{0 \le i \le r} q^i$으로 두면 재귀를 푼 합의 $G(n)$은 $n^d g$이다. 지수법칙과 거듭제곱의 순서는 [[power-of-a-real-number|실수의 거듭제곱]]의 (2), (6), 합의 계산은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4), (5)이다.

**등비수열의 합.** $(1 - q)g = 1 - q^{r+1}$이다. $r = 0$이면 양변이 $1 - q$이고, $r$에서 참이면 $(1 - q)q^{r+1}$을 더해 $1 - q^{r+2}$을 얻기 때문이다([[mathematical-induction|귀납법]]). 따라서 다음이 성립한다.

- (가) $q < 1$이면 $1 \le g \le \dfrac{1}{1 - q}$이다. 왼쪽은 $i = 0$인 항이 $1$이고 나머지가 양수라는 것이고, 오른쪽은 $1 - q^{r+1} < 1$을 $1 - q > 0$으로 나눈 것이다.
- (나) $q = 1$이면 항이 모두 $1$이므로 $g = r + 1$이다.
- (다) $q > 1$이면 $q^r \le g \le \dfrac{q}{q - 1}\,q^r$이다. 왼쪽은 $i = r$인 항이고, 오른쪽은 $g = \dfrac{q^{r+1} - 1}{q - 1}$에서 $-1$을 버린 것이다.

또 $b^r \le n < b^{r+1}$을 $d$제곱하고 $q^r = a^r/b^{rd}$을 곱하면
$$
a^r \le n^d q^r \le b^d a^r
$$
이다. 이것을 (라)라 하자.

**(4)** $T$는 재귀를 푼 합의 (1), (2)의 가정을 만족한다. $C_1$의 분모는 $2^d(1 + q) = 2^d + a\,2^d/b^d = 2^d + a(2/b)^d$이므로 그 항목의 $C_1$과 같고, $C_2$도 같다. 따라서 $n \ge b$이면 $C_1 n^d g \le T(n)$이고, 모든 $n$에서 $T(n) \le C_2 n^d g$이다.

(i) $a < b^d$이면 $q < 1$이고 $\dfrac{1}{1 - q} = \dfrac{b^d}{b^d - a}$이므로 (가)에서 나온다. (ii) $q = 1$이므로 (나)에서 나온다. (iii) $q > 1$이고 $\dfrac{q}{q - 1} = \dfrac{a}{a - b^d}$이다. (다)와 (라)에 의해 왼쪽은 $n^d g \ge n^d q^r \ge a^r$이고, 오른쪽은
$$
n^d g \le \frac{a}{a - b^d}\,n^d q^r \le \frac{a\,b^d}{a - b^d}\,a^r
$$
이다.

**(5)의 끝 문장** 재귀를 푼 합의 (1)이 $S$에 대해 $S(n) \le C_2 n^d g$를 준다. 여기서 $C_2 = \max\{S(1), \dots, S(b), 2^d c_2\}$이다. 이 뒤의 계산은 (4)의 오른쪽과 같다.

**(1)–(3)과 (5)의 첫 문장** 재귀를 푼 합의 (4)에 의해, $f \in O(n^d)$이면 $T \in O(G)$이고 $f \in \Omega(n^d)$이면 $T \in \Omega(G)$이다. 그러므로 큰 O, Ω, Θ의 (1)(추이성)에 의해 세 경우에 $G$가 각각 $\Theta(n^d)$, $\Theta(n^d L(n))$, $\Theta(a^{L_b(n)})$에 속한다는 것을 보이면 된다. 모든 자연수 $n$에서 (가)는 $n^d \le G(n) \le \frac{1}{1-q} n^d$을, (다)와 (라)는 $a^{L_b(n)} \le G(n) \le \frac{q b^d}{q-1} a^{L_b(n)}$을 주므로 큰 O, Ω, Θ의 (7)에 의해 첫째와 셋째가 나온다.

$q = 1$이면 $G(n) = n^d(L_b(n) + 1)$이다. $n \ge b$이면 $L_b(n) \ge 1$이므로 $L_b(n) \le L_b(n) + 1 \le 2L_b(n)$이고, 정수 로그의 (5)에 의해 $L_b \in \Theta(L)$이다. 따라서 큰 O, Ω, Θ의 (1), (2)(iii)에 의해 $G \in \Theta(n^d L(n))$이다.
:::

## 예시와 반례

:::example[절반 대신 사분의 일로 나누기]
$n \ge 4$에서 다음 식을 만족하는 세 함수를 봅시다. 처음 값은 $0$ 이상인 아무 수입니다.

| 점화식 | $a$ | $b^d$ | 크기 |
|---|---|---|---|
| $8T(\lfloor n/4 \rfloor) + n$ | $8$ | $4$ | $8^{L_4(n)}$ |
| $8T(\lfloor n/4 \rfloor) + n^2$ | $8$ | $16$ | $n^2$ |
| $16T(\lfloor n/4 \rfloor) + n^2$ | $16$ | $16$ | $n^2 L(n)$ |

$n = 4^k$이면 $8^{L_4(n)} = 8^k$이고 $(8^k)^2 = 64^k = n^3$입니다. 곧 첫째는 $n$과 $n^2$ 사이의 크기입니다.
:::

:::example[두 배로 나누는 점화식의 상수]
$T(1) = 1$이고 $n \ge 2$에서 $T(n) = T(\lfloor n/2 \rfloor) + T(\lceil n/2 \rceil) + n$이면 $a = 2 = b^d$인 둘째 경우입니다. $c_1 = c_2 = 1$, $T(2) = 4$이므로 $C_1 = 1/(2 + 2) = 1/4$, $C_2 = \max\{1, 4, 2\} = 4$이고, $n \ge 2$에서
$$
\begin{aligned}
\tfrac14\,n(L(n) + 1) &\le T(n) \\
&\le 4n(L(n) + 1)
\end{aligned}
$$
입니다. $n = 8$이면 $T(4) = 12$, $T(8) = 32$이고 이것은 $8$과 $128$ 사이에 있습니다. 여기서는 $T(8)$이 $8(L(8) + 1) = 32$와 꼭 같습니다.
:::

:::counterexample[$f$가 $n^d$의 크기가 아닌 점화식]
$n \ge 2$에서 $T(n) = 2T(\lfloor n/2 \rfloor) + nL(n)$이면 마스터 정리를 바로 쓸 수 없습니다. [[growth-of-powers-and-exponentials|거듭제곱, 지수, 계승의 크기]]의 (6)에 의해 $nL(n)$은 $O(n)$에 속하지 않고 $n^2$은 $O(nL(n))$에 속하지 않으므로, $nL(n) \in \Theta(n^d)$인 정수 $d \ge 0$이 없습니다. (5)를 쓰면 한쪽씩은 말할 수 있습니다. $nL(n) \in \Omega(n)$에서 $T \in \Omega(nL(n))$이고, $nL(n) \in O(n^2)$에서 $T \in O(n^2)$입니다. 둘 사이의 틈은 이 정리로 메워지지 않습니다.
:::

:::counterexample[크기가 하나씩 주는 점화식]
[[tower-of-hanoi|하노이의 탑]]의 $H(n) = 2H(n - 1) + 1$에는 마스터 정리를 쓸 수 없습니다. 작은 문제의 크기가 $n$을 나눈 것이 아니라 $n$에서 뺀 것이기 때문입니다. 깊이가 정수 로그가 아니라 $n$이어서 $H(n) = 2^n - 1$로 훨씬 커집니다.
:::

## 확인 질문

:::check[$n \ge 3$에서 $T(n) = 2T(\lfloor n/3 \rfloor) + T(\lceil n/3 \rceil) + 5n$입니다. $T$의 크기는 무엇입니까? $5n$을 $5$로 바꾸면 어떻습니까?]
$a = 3$, $b = 3$입니다. $5n \in \Theta(n^1)$이므로 $d = 1$이고 $a = b^d$이어서 $\Theta(nL(n))$입니다. $5$로 바꾸면 $d = 0$이고 $a = 3 > 1 = b^0$이므로 $\Theta(3^{L_3(n)})$입니다. $3^{L_3(n)} \le n < 3 \cdot 3^{L_3(n)}$이므로 이것은 $\Theta(n)$과 같습니다.
:::

:::check[$T(1) = 0$이고 $n \ge 2$에서 $T(n) = 4T(\lfloor n/2 \rfloor) + n$입니다. 크기 $1$인 문제의 비용이 $0$인데도 $T \in \Theta(4^{L(n)})$입니까? $n = 2^k$에서 확인하세요.]
그렇습니다. 정리는 처음 값이 $0$인 것을 허락합니다. $T(2) = 2$, $T(4) = 12$, $T(8) = 56$이고, $T(2^k) = 4^k - 2^k$입니다. 실제로 $4(4^k - 2^k) + 2^{k+1} = 4^{k+1} - 2^{k+1}$이기 때문입니다. $k \ge 1$이면 $2^k \le \tfrac12 4^k$이므로 $T(2^k)$은 $4^k$의 절반 이상입니다. 비용은 크기 $1$인 문제가 아니라 그 바로 위의 크기 $2$인 문제들이 냅니다.
:::
