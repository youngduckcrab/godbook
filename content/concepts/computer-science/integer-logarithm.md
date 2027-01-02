---
title: 정수 로그
title_en: The Integer Logarithm
aliases: [정수 로그 L(n), 밑이 b 인 정수 로그, 천장, 천장 기호, 로그의 바닥, integer logarithm, floor of the logarithm, ceiling]
kind: theorem
field: computer-science
msc: ["68W40", "11A99"]
level: undergrad
summary: 자연수 n 을 밑 b 의 이웃한 두 거듭제곱 사이에 끼우는 지수를 n 의 정수 로그라 한다. 곱하기 b 에 하나 늘고 b 로 나누기에 하나 준다는 것, 곱과 밑 바꾸기, 1 부터 n 까지의 합을 정수의 부등식만으로 증명하고, 천장 기호와의 관계를 적는다.
requires: [division-theorem, divisibility, prime-number, well-ordering-principle, mathematical-induction, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, bernoulli-inequality, floor-function, finite-sum-of-reals, asymptotic-notation]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "An Analysis of the Binary Search Algorithm, src/S84.xml:37–117; 로그의 성질로 다시 적은 글, src/S84.xml:173–198; 8.4절 연습문제 2번, src/S84.xml:392–404, 3번의 (c), src/S84.xml:408–417, 4번, src/S84.xml:419–433"
    checked: original
    note: "출처는 자연수 n 마다 2^{r−1} ≤ n < 2^r 인 정수 r 이 있다고 적고, n 의 이진 표현의 자릿수가 r 이라는 것과 ⌊n/2⌋ 의 자릿수가 r − 1 이라는 것을 쓴다. 이 항목의 L(n) 은 그 r 보다 1 작다. 그 r 을 밑이 2 인 로그로 적어 ⌊log₂ n⌋ + 1 = ⌊log₂ 2n⌋ 이라고도 적는데, 이것이 (2)의 첫 식의 b = 2 인 경우이다. 연습문제 2번은 (7)의 (iii)과 같은 등식이고, 4번의 답은 ⌊n/2⌋ 로 갈 때 r 이 1 준다는 것((2)의 둘째 식)을 쓴다. 3번의 (c)는 8 로 나누기를 되풀이한 횟수를 밑이 8 인 로그의 바닥으로 적는다. 밑이 일반 b 인 꼴과, (3), (4), (6)의 진술과 증명은 이 사이트가 적은 것이다."
  - ref: morin-open-data-structures
    loc: "Exponentials and Logarithms, latex/intro.tex:407–471"
    checked: original
    note: "출처는 밑이 b 인 로그를 b 로 몇 번 나누어야 1 이하가 되는지로 생각하는 법을 설명한다. 실수 로그로 적은 글이고, 이 항목의 (2)와 (4)가 이 생각을 정수로 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이고(정수의 거듭제곱은 그 (7)에 의해 정수이다), 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다.

**천장.** $n \ge 0$과 $b \ge 1$이 정수일 때
$$
\left\lceil \frac{n}{b} \right\rceil = \left\lfloor \frac{n + b - 1}{b} \right\rfloor
$$
로 정하고 $n/b$의 **천장**(ceiling)이라 한다. 이 강의에서 천장은 이런 분수에만 쓴다.

**정수 로그.** $b \ge 2$가 정수이고 $n \ge 1$이 정수일 때, 아래 (1)에 의해
$$
b^r \le n < b^{r+1}
$$
인 정수 $r \ge 0$이 정확히 하나 있다. 이 $r$을 밑이 $b$인 $n$의 **정수 로그**(integer logarithm)라 하고 $L_b(n)$으로 쓴다. $b = 2$이면 $L(n) = L_2(n)$으로 줄여 쓴다.

다음이 성립한다. $b \ge 2$, $m \ge 1$, $n \ge 1$은 정수이다.

1. (존재, 유일성, 단조) 위의 $r$은 정확히 하나 있다. 정수 $k \ge 0$에 대하여 $b^k \le n$인 것은 정확히 $k \le L_b(n)$일 때이다. 특히 $L_b(b^k) = k$이고, $L_b(n) = 0$인 것은 정확히 $n < b$일 때이다. $m \le n$이면 $L_b(m) \le L_b(n)$이다.
2. ($b$를 곱하고 나누기) $L_b(bn) = L_b(n) + 1$이다. $n \ge b$이면 $L_b\bigl(\lfloor n/b \rfloor\bigr) = L_b(n) - 1$이다.
3. (곱) $L_b(m) + L_b(n) \le L_b(mn) \le L_b(m) + L_b(n) + 1$이다.
4. (위에서 누르는 지수) $n \le b^c$인 가장 작은 정수 $c \ge 0$을 $c_b(n)$이라 하자. $c_b(1) = 0$이고, $n \ge 2$이면 $c_b(n) = L_b(n - 1) + 1$이며 $c_b\bigl(\lceil n/b \rceil\bigr) = c_b(n) - 1$이다. 언제나 $L_b(n) \le c_b(n) \le L_b(n) + 1$이고, $c_b(n) = L_b(n)$인 것은 정확히 $n = b^{L_b(n)}$일 때이다.
5. (밑 바꾸기)
   $$
   \begin{aligned}
   &L(b)\,L_b(n) \le L(n) \\
   &\quad < (L(b) + 1)(L_b(n) + 1)
   \end{aligned}
   $$
   이다. 따라서 $L_b \in \Theta(L)$이다([[asymptotic-notation|큰 O, Ω, Θ]]).
6. (합)
   $$
   \begin{aligned}
   &\sum_{k=1}^{n} L(k) \\
   &\quad = (n + 1)L(n) - 2^{L(n)+1} + 2
   \end{aligned}
   $$
   이다.
7. (천장과 바닥) $N \ge 0$과 $a \ge 1$이 정수라 하자.
   - (i) 정수 $k$에 대하여 $\lceil N/a \rceil \le k$인 것은 정확히 $N \le ka$일 때이다. 따라서 $N \le N'$이면 $\lceil N/a \rceil \le \lceil N'/a \rceil$이다.
   - (ii) $a \mid N$이면 $\lceil N/a \rceil = \lfloor N/a \rfloor = N/a$이고, 아니면 $\lceil N/a \rceil = \lfloor N/a \rfloor + 1$이다.
   - (iii) $\lfloor N/2 \rfloor + \lceil N/2 \rceil = N$이다.
   - (iv) $n \ge b$이면 $1 \le \lfloor n/b \rfloor \le \lceil n/b \rceil < n$이다.
:::

:::english
Powers are those of the entry on powers of a real number (by its (7), powers of integers are integers), and the floor $\lfloor x \rfloor$ is that of the entry on the floor function.

**Ceiling.** For integers $n \ge 0$ and $b \ge 1$ we put
$$
\left\lceil \frac{n}{b} \right\rceil = \left\lfloor \frac{n + b - 1}{b} \right\rfloor
$$
and call it the **ceiling** of $n/b$. In this course the ceiling is used only for such fractions.

**Integer logarithm.** Let $b \ge 2$ and $n \ge 1$ be integers. By (1) below there is exactly one integer $r \ge 0$ with
$$
b^r \le n < b^{r+1}.
$$
This $r$ is called the **integer logarithm** of $n$ to the base $b$ and is written $L_b(n)$. For $b = 2$ we abbreviate $L(n) = L_2(n)$.

The following hold, where $b \ge 2$, $m \ge 1$, $n \ge 1$ are integers.

1. (Existence, uniqueness, monotonicity) There is exactly one $r$ as above. For an integer $k \ge 0$ we have $b^k \le n$ exactly when $k \le L_b(n)$. In particular $L_b(b^k) = k$, and $L_b(n) = 0$ exactly when $n < b$. If $m \le n$, then $L_b(m) \le L_b(n)$.
2. (Multiplying and dividing by $b$) We have $L_b(bn) = L_b(n) + 1$. If $n \ge b$, then $L_b\bigl(\lfloor n/b \rfloor\bigr) = L_b(n) - 1$.
3. (Products) $L_b(m) + L_b(n) \le L_b(mn) \le L_b(m) + L_b(n) + 1$.
4. (The exponent that bounds from above) Let $c_b(n)$ be the least integer $c \ge 0$ with $n \le b^c$. Then $c_b(1) = 0$, and for $n \ge 2$ we have $c_b(n) = L_b(n - 1) + 1$ and $c_b\bigl(\lceil n/b \rceil\bigr) = c_b(n) - 1$. We always have $L_b(n) \le c_b(n) \le L_b(n) + 1$, and $c_b(n) = L_b(n)$ exactly when $n = b^{L_b(n)}$.
5. (Change of base)
   $$
   \begin{aligned}
   &L(b)\,L_b(n) \le L(n) \\
   &\quad < (L(b) + 1)(L_b(n) + 1).
   \end{aligned}
   $$
   Hence $L_b \in \Theta(L)$.
6. (Sum)
   $$
   \begin{aligned}
   &\sum_{k=1}^{n} L(k) \\
   &\quad = (n + 1)L(n) - 2^{L(n)+1} + 2.
   \end{aligned}
   $$
7. (Ceiling and floor) Let $N \ge 0$ and $a \ge 1$ be integers.
   - (i) For an integer $k$ we have $\lceil N/a \rceil \le k$ exactly when $N \le ka$. Hence $N \le N'$ implies $\lceil N/a \rceil \le \lceil N'/a \rceil$.
   - (ii) If $a \mid N$, then $\lceil N/a \rceil = \lfloor N/a \rfloor = N/a$; otherwise $\lceil N/a \rceil = \lfloor N/a \rfloor + 1$.
   - (iii) $\lfloor N/2 \rfloor + \lceil N/2 \rceil = N$.
   - (iv) If $n \ge b$, then $1 \le \lfloor n/b \rfloor \le \lceil n/b \rceil < n$.
:::

## 직관

종이 $100$장을 반으로 나누어 한쪽만 남기는 일을 되풀이한다고 합시다. 남는 장수를 $100, 50, 25, 12, 6, 3, 1$로 적으면(홀수이면 작은 쪽을 남깁니다) 여섯 번 만에 한 장이 됩니다. $2^6 = 64 \le 100 < 128 = 2^7$이므로 $L(100) = 6$입니다. 정수 로그는 "$b$로 몇 번 나눌 수 있는가"를 세는 수이고, (2)가 그 말을 적은 것입니다. 한 번 나눌 때마다 정확히 $1$씩 줍니다.

표로 보면 $L$은 계단 모양입니다.

| $n$ | $L(n)$ |
|---|---|
| $1$ | $0$ |
| $2, 3$ | $1$ |
| $4$부터 $7$ | $2$ |
| $8$부터 $15$ | $3$ |
| $16$부터 $31$ | $4$ |

계단 하나의 폭이 앞 계단의 두 배이므로 $L$은 아주 느리게 자랍니다. $2^{10} = 1024$이고 $2^{20} = 1048576$이므로, $n$이 백만이어도 $L(n) = 19$입니다.

보통의 로그 대신 정수 로그를 쓰는 까닭은 셀 것이 정수이기 때문입니다. 거듭제곱과 부등식만 있으면 정의되고, 반올림의 오차를 따로 다룰 필요가 없습니다.

(4)의 $c_b(n)$은 큰 쪽을 남길 때 필요한 횟수입니다. 종이 $5$장에서 큰 쪽을 남기면 $5, 3, 2, 1$로 세 번이고, 작은 쪽을 남기면 $5, 2, 1$로 두 번입니다. 두 수는 많아야 $1$ 차이 납니다.

:::figure{name="integer-logarithm" alt="n에 밑이 2인 정수 로그를 대응시킨 계단 모양의 그래프. 계단의 폭이 오른쪽으로 갈수록 두 배씩 넓어진다. n = 100은 64부터 127까지인 높이 6의 계단 위에 있다."}
$n$이 놓인 계단을 파랑으로 칠했습니다. 왼쪽 실선이 $b^r$, 오른쪽 점선이 $b^{r+1}$이고, $b^{r+1}$은 다음 계단의 첫 수이므로 이 계단에 들지 않습니다($b^{r+1}$이 그림 밖이면 점선이 없습니다). $n$을 움직여 계단이 바뀌는 곳을 찾고, $b$를 키워 계단의 수가 어떻게 줄어드는지 보십시오. 아래에는 (2)처럼 $b$로 나누어 바닥을 취하기를 되풀이한 수를 적었습니다.
:::

## 증명

:::idea
$b$의 거듭제곱은 $1$에서 시작해 한없이 커지므로, $n$을 처음으로 넘는 거듭제곱이 있다. 그 바로 앞의 지수가 $L_b(n)$이다. 나머지는 모두 $b^r \le n < b^{r+1}$이라는 두 부등식을 곱하고 나누는 계산이고, (6)은 $n$에 대한 귀납법이다.
:::

:::hint
$b^k > k$인 것을 먼저 보이면 $n$을 넘는 거듭제곱이 있다는 것을 알 수 있다.
:::

:::hint
"$b^k \le n$인 것은 정확히 $k \le L_b(n)$일 때"를 한 번 보여 두면 (2), (3), (4)는 지수의 범위를 읽는 일이 된다.
:::

:::hint
(6)에서 $n$이 $n + 1$로 갈 때, $n + 1$이 $2$의 거듭제곱인 경우와 아닌 경우를 나눈다.
:::

:::proof
정수의 순서는 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7)로 다룬다. 지수법칙과 거듭제곱의 순서는 실수의 거듭제곱의 (2), (6)이다. $b > 1$이므로 그 (6)(iv)에 의해 $i \ge 1$이면 $b^i > b^{i-1} \ge 1$이다. 따라서 $0 \le j < k$이면 $b^k = b^j\,b^{k-j} > b^j$이다. 이것을 (가)라 하자. $b^0 = 1$이다.

**(7)** $q = \lfloor N/a \rfloor$라 하면 바닥 함수의 (4)에 의해 $N = qa + s$, $0 \le s < a$인 정수 $s$가 있다. 바닥 함수의 (1)에 의해 정수 $k$에 대하여 $\lceil N/a \rceil \le k$인 것은 정확히 $\lfloor (N + a - 1)/a \rfloor < k + 1$일 때, 곧 $(N + a - 1)/a < k + 1$일 때, 곧 $N - 1 < ka$일 때이다. $N$과 $ka$가 정수이므로 (Z1)에 의해 이것은 $N \le ka$와 같다. (i)의 첫 문장이 나왔다. $N \le N'$이면 $k = \lceil N'/a \rceil$에서 $N \le N' \le ka$이므로 $\lceil N/a \rceil \le k$이다.

$a \mid N$이면 나눗셈 정리의 유일성에 의해 $s = 0$이고 $N = qa$이다. 이때 $N \le ka$인 것은 정확히 $q \le k$일 때이므로 (i)에 의해 $\lceil N/a \rceil = q$이다. $a \nmid N$이면 $s \ne 0$이므로 $qa < N < (q + 1)a$이다. 따라서 $N \le ka$인 것은 정확히 $q + 1 \le k$일 때이고 $\lceil N/a \rceil = q + 1$이다. 이것이 (ii)이다. $a = 2$이면 $s$는 $0$이거나 $1$이다. $s = 0$이면 두 수의 합은 $q + q = N$이고, $s = 1$이면 $q + (q + 1) = N$이다. 이것이 (iii)이다.

(iv)에서 $n \ge b$이면 $1 \le n/b$이므로 바닥 함수의 (1)에 의해 $1 \le \lfloor n/b \rfloor$이고, 가운데 부등식은 (ii)이다. $n \ge b \ge 2$이므로 $(n - 1)b \ge 2(n - 1) = n + (n - 2) \ge n$이고, (i)에 의해 $\lceil n/b \rceil \le n - 1$이다.

**(1)** $k \ge 1$이면 [[bernoulli-inequality|베르누이 부등식]]에 의해 $b^k = (1 + (b - 1))^k \ge 1 + k(b - 1) \ge 1 + k > k$이다. 따라서 집합 $\{k \in \mathbb{N} : n < b^k\}$는 $n$을 원소로 가져 공집합이 아니고, 정렬 원리에 의해 최소 원소 $k_0$을 갖는다. $r = k_0 - 1 \ge 0$으로 두자. $n < b^{r+1}$이다. $r = 0$이면 $b^0 = 1 \le n$이고, $r \ge 1$이면 $r$이 그 집합에 속하지 않으므로 $b^r \le n$이다. 이런 $r$이 있다.

$r \ge 0$이 $b^r \le n < b^{r+1}$을 만족하는 정수이고 $k \ge 0$이 정수라 하자. $k \le r$이면 (가)에 의해 $b^k \le b^r \le n$이다. $k > r$이면 $k \ge r + 1$이므로 $b^k \ge b^{r+1} > n$이다. 따라서 $b^k \le n$인 것은 정확히 $k \le r$일 때이다. $r$은 $b^k \le n$인 가장 큰 $k$이므로 하나뿐이고, 둘째 문장이 성립한다.

$b^j \le b^k$인 것은 (가)에 의해 정확히 $j \le k$일 때이므로 $L_b(b^k) = k$이다. $L_b(n) = 0$인 것은 정확히 $1 \le L_b(n)$이 아닐 때, 곧 $b^1 \le n$이 아닐 때이다. $m \le n$이면 $b^{L_b(m)} \le m \le n$이므로 $L_b(m) \le L_b(n)$이다.

**(2)** $r = L_b(n)$이라 하자. $b^r \le n < b^{r+1}$에 $b$를 곱하면 $b^{r+1} \le bn < b^{r+2}$이므로 $L_b(bn) = r + 1$이다. $n \ge b$이면 (1)에 의해 $r \ge 1$이다. $b$로 나누면 $b^{r-1} \le n/b < b^r$이다. $b^{r-1}$과 $b^r$은 정수이므로 바닥 함수의 (1)에 의해 $b^{r-1} \le \lfloor n/b \rfloor < b^r$이다. 따라서 $L_b(\lfloor n/b \rfloor) = r - 1$이다.

**(3)** $r = L_b(m)$, $s = L_b(n)$이라 하면 $b^{r+s} = b^r b^s \le mn < b^{r+1} b^{s+1} = b^{r+s+2}$이다. 왼쪽 부등식과 (1)에 의해 $r + s \le L_b(mn)$이다. 오른쪽 부등식과 (1)에 의해 $r + s + 2 \le L_b(mn)$이 아니므로 $L_b(mn) \le r + s + 1$이다.

**(4)** $n < b^{L_b(n)+1}$이므로 $n \le b^c$인 $c \ge 0$이 있고, 정렬 원리에 의해 가장 작은 것이 있으며 그것은 $L_b(n) + 1$ 이하이다. $1 \le b^0$이므로 $c_b(1) = 0$이다. $n \ge 2$이면, $n \le b^c$인 것은 정확히 $n - 1 < b^c$일 때, 곧 (1)에 의해 $c \le L_b(n - 1)$이 아닐 때이다. 따라서 $c_b(n) = L_b(n - 1) + 1 \ge 1$이다. 또 (7)(i)에 의해 $\lceil n/b \rceil \le b^c$인 것은 정확히 $n \le b^{c+1}$일 때, 곧 $c_b(n) \le c + 1$일 때이다($n \le b^{c_b(n)}$이고 (가)가 있으므로 $n \le b^e$인 것은 정확히 $c_b(n) \le e$일 때이다). 그런 $c \ge 0$ 가운데 가장 작은 것은 $c_b(n) - 1$이다.

$b^{L_b(n)} \le n \le b^{c_b(n)}$이므로 (가)에 의해 $L_b(n) \le c_b(n)$이다. 등호이면 이 줄의 세 수가 같으므로 $n = b^{L_b(n)}$이다. 거꾸로 $n = b^{L_b(n)}$이면 $c_b(n) \le L_b(n)$이므로 등호이다.

**(5)** $r = L_b(n)$, $t = L(b)$라 하자. $b \ge 2$이므로 $t \ge 1$이다. $2^t \le b$와 $b^r \le n$에서 $2^{tr} = (2^t)^r \le b^r \le n$이므로 (1)에 의해 $tr \le L(n)$이다. 또 $b < 2^{t+1}$에서 $n < b^{r+1} < 2^{(t+1)(r+1)}$이므로 (1)에 의해 $L(n) < (t + 1)(r + 1)$이다. $t \ge 1$이므로 모든 $n \ge 1$에서 $L_b(n) \le L(n)$이다. $n \ge b$이면 $r \ge 1$이어서 $r + 1 \le 2r$이므로 $L(n) \le 2(t + 1) L_b(n)$이다. 두 함수의 값은 $0$ 이상이므로 $L_b \in \Theta(L)$이다.

**(6)** $L(k)$는 $k$마다 하나로 정해지므로 [[finite-sum-of-reals|실수의 유한 합]]의 수열을 이룬다. 오른쪽을 $S(n)$이라 하고 $n$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $n = 1$이면 $L(1) = 0$이고 $S(1) = 2 \cdot 0 - 2 + 2 = 0$이다. $n$에서 참이라 하자. $S(n+1) - S(n) = L(n+1)$을 보이면 된다. $r = L(n)$이라 하자. $2^r \le n < 2^{r+1}$이므로 $2^r \le n + 1 \le 2^{r+1}$이다.

$n + 1 < 2^{r+1}$이면 $L(n+1) = r$이고 $S(n+1) - S(n) = (n + 2)r - (n + 1)r = r$이다.

$n + 1 = 2^{r+1}$이면 $L(n+1) = r + 1$이고
$$
\begin{aligned}
&S(n+1) - S(n) \\
&\quad = (n + 2)(r + 1) - (n + 1)r \\
&\qquad - 2^{r+2} + 2^{r+1} \\
&\quad = (n + 2) + r - 2^{r+1} \\
&\quad = (n + 2) + r - (n + 1) \\
&\quad = r + 1
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[$n = 100$을 $2$와 $3$으로 재기]
$64 \le 100 < 128$이므로 $L(100) = 6$이고, $81 = 3^4 \le 100 < 243 = 3^5$이므로 $L_3(100) = 4$입니다. $L(3) = 1$이므로 (5)는 $1 \cdot 4 \le 6 < 2 \cdot 5$라고 말합니다.

$3$으로 나누어 바닥을 취하면 $100, 33, 11, 3, 1$이고 네 번 만에 $1$이 됩니다. 천장을 취하면 $100, 34, 12, 4, 2, 1$이고 다섯 번입니다. $81 < 100 \le 243$이므로 $c_3(100) = 5$이고, (4)의 $L_3(99) + 1 = 4 + 1$과 맞습니다.
:::

:::example[합 공식을 $n = 10$에서 확인하기]
$L(1), \dots, L(10)$은 $0, 1, 1, 2, 2, 2, 2, 3, 3, 3$이고 합은 $19$입니다. (6)의 오른쪽은 $11 \cdot 3 - 2^4 + 2 = 33 - 16 + 2 = 19$입니다.
:::

:::counterexample[곱의 정수 로그가 정수 로그의 합이 아닌 예]
$L(3) = 1$인데 $L(3 \cdot 3) = L(9) = 3$이므로 $L(3) + L(3) = 2$와 다릅니다. 실수의 로그는 곱을 합으로 바꾸지만 정수 로그는 소수 부분을 버리므로 $1$만큼 어긋날 수 있습니다. $L(4 \cdot 3) = L(12) = 3 = L(4) + L(3)$처럼 맞는 때도 있습니다. (3)이 말하는 것은 어긋나더라도 $1$이라는 것입니다.
:::

## 확인 질문

:::check[$L(1000)$, $L(1024)$, $L_{10}(1000)$을 구하고, $1000$의 십진법 자릿수와 견주어 보세요.]
$2^9 = 512 \le 1000 < 1024 = 2^{10}$이므로 $L(1000) = 9$이고 $L(1024) = 10$입니다. $10^3 = 1000$이므로 $L_{10}(1000) = 3$입니다. $1000$은 십진법으로 네 자리이고 이것은 $L_{10}(1000) + 1$입니다. 자릿수가 $d$인 자연수는 $10^{d-1}$ 이상 $10^d$ 미만인 수이므로, 어떤 자연수이든 십진법 자릿수는 $L_{10}(n) + 1$입니다.
:::

:::check[$n$개를 반씩 나눌 때 큰 쪽이 늘 $\lceil n/2 \rceil$개입니다. $n = 1000$에서 큰 쪽만 남기면 몇 번 만에 한 개가 됩니까?]
(4)에 의해 한 번에 $c_2$가 $1$씩 줄고, $c_2(n) = 0$인 것은 $n \le 1$일 때이므로 $c_2(1000)$번입니다. $512 < 1000 \le 1024$이므로 $c_2(1000) = 10$, 곧 열 번입니다. 실제로 $1000, 500, 250, 125, 63$, $32, 16, 8, 4, 2, 1$입니다.
:::
