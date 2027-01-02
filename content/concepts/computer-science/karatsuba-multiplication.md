---
title: 카라추바 곱셈
title_en: Karatsuba Multiplication
aliases: [카라추바 알고리즘, 큰 수의 빠른 곱셈, 자리마다 곱하기, Karatsuba algorithm, fast integer multiplication]
kind: theorem
field: computer-science
msc: ["68W40", "68W30", "11Y16"]
level: undergrad
summary: n 자리 두 수를 반으로 잘라 절반 길이의 곱 네 번 대신 세 번으로 곱하는 카라추바의 방법이 옳다는 것을 증명하고, 한 자리 곱셈의 횟수를 점화식으로 구한다. 덧셈과 뺄셈까지 세어도 자리마다 곱하는 방법보다 크기가 작다.
requires: [divide-and-conquer-recurrence, master-theorem, algorithm-and-step-count, integer-logarithm, asymptotic-notation, division-theorem, absolute-value, strong-induction, mathematical-induction, prime-number, well-ordering-principle, order-properties-of-reals, power-of-a-real-number, bernoulli-inequality, sum-over-a-finite-set]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "1.9절 Fast Multiplication, p.40–42 (항등식과 FastMultiply 는 p.41); 0.2절 Multiplication, p.3–4"
    checked: original
    note: "항등식과 재귀는 출처의 것이다. 출처는 위쪽 절반의 길이도 ⌈n/2⌉ 로 보아 T(n) ≤ 3T(⌈n/2⌉) + O(n) 을 적고 O(n^{log_2 3}) 이라고 푼다. 이 항목은 위쪽 절반이 ⌊n/2⌋ 자리라는 것을 써서 K(n) = 2K(⌈n/2⌉) + K(⌊n/2⌋) 를 얻고, 두 차의 부호를 따로 떼어 음이 아닌 수만 곱한다. 횟수의 상한과 하한, 덧셈과 뺄셈을 세는 법과 그 상수는 이 사이트가 적은 것이다. 반례 '네 곱을 모두 구하면 이득이 없는 예'는 p.40 의 SplitMultiply 와 같은 방법이고, 출처도 이 방법이 x 의 각 자리와 y 의 각 자리를 모두 곱하는 것이라고 적는다. (3)의 자리마다 곱하는 방법은 0.2절의 격자 곱셈(lattice algorithm)의 식과 같다. 역사 절은 p.40–42 를 따른다."
  - ref: barak-introduction-tcs
    loc: "Extended example: Addition and Multiplication, lec_03a_computing_every_function.md:364–369, 연습문제 #eff-multiplication-ex, lec_03a_computing_every_function.md:858–859"
    checked: original
    note: "출처는 이진수의 곱을 학교에서 배우는 방법으로 n² 의 상수배 줄의 NAND 프로그램으로 계산할 수 있다고 적고, 카라추바의 방법을 쓰면 O(n^{log₂ 3}) 줄이면 된다고 증명 없이 적는다. 연습문제는 n^{1.9} 의 상수배 줄 이하인 프로그램을 만들게 한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
자연수 $n$에 대하여 $0 \le x < 10^n$인 정수 $x$를 **$n$자리 이하의 수**라 한다. 바닥, 천장과 $L = L_2$는 [[integer-logarithm|정수 로그]]의 것이다. 두 한 자리 수의 곱을 구하는 일을 **한 자리 곱셈**이라 하고, 그 횟수를 센다.

**방법.** $x$, $y$가 $n$자리 이하의 수일 때 수 $\kappa_n(x, y)$를 $n$에 대한 재귀([[algorithm-and-step-count|알고리즘과 걸음 수]]의 (4))로 정한다. $n = 1$이면 $\kappa_1(x, y) = xy$이고 한 자리 곱셈을 한 번 한다. $n \ge 2$이면 $m = \lceil n/2 \rceil$로 두고 [[division-theorem|나눗셈 정리]]에 의해
$$
\begin{gathered}
x = 10^m a + b, \quad y = 10^m c + d, \\
0 \le b < 10^m, \quad 0 \le d < 10^m
\end{gathered}
$$
으로 쓴다. 세 곱
$$
\begin{aligned}
p_1 &= \kappa_{n-m}(a, c), \\
p_2 &= \kappa_m(b, d), \\
p_3 &= \kappa_m(|a - b|, |c - d|)
\end{aligned}
$$
를 구하고, $(a - b)(c - d) \ge 0$이면 $\sigma = 1$, 아니면 $\sigma = -1$로 두어
$$
\begin{aligned}
&\kappa_n(x, y) \\
&\quad = 10^{2m} p_1 \\
&\qquad + 10^m (p_1 + p_2 - \sigma p_3) \\
&\qquad + p_2
\end{aligned}
$$
로 정한다.

다음이 성립한다.

1. (정당성) 위의 $a$, $c$는 $n - m = \lfloor n/2 \rfloor$자리 이하의 수이고, $b$, $d$, $|a - b|$, $|c - d|$는 $m$자리 이하의 수이다. 모든 $n$자리 이하의 수 $x$, $y$에서 $\kappa_n(x, y) = xy$이다.
2. (한 자리 곱셈의 횟수) $\kappa_n(x, y)$를 구할 때의 한 자리 곱셈의 횟수는 $n$만으로 정해진다. 그것을 $K(n)$이라 하면 $K(1) = 1$이고 $n \ge 2$에서
   $$
   K(n) = 2K\!\left(\left\lceil \tfrac{n}{2} \right\rceil\right) + K\!\left(\left\lfloor \tfrac{n}{2} \right\rfloor\right)
   $$
   이다. $K(2^k) = 3^k$이고($k \ge 0$), $n \le n'$이면 $K(n) \le K(n')$이며, 모든 자연수 $n$에서
   $$
   3^{L(n)} \le K(n) \le 3^{L(n)+1}
   $$
   이다.
3. (자리마다 곱하기와 견주기) $x = \sum_{0 \le i < n} x_i 10^i$, $y = \sum_{0 \le j < n} y_j 10^j$($0 \le x_i, y_j \le 9$)에서 모든 $x_i y_j$를 구하여 $10^{i+j}$배로 더하는 방법의 한 자리 곱셈은 $n^2$번이다. 모든 자연수 $n$에서
   $$
   K(n) \le 3 \left(\tfrac34\right)^{L(n)} n^2
   $$
   이고, $K \in O(n^2)$이지만 $n^2 \notin O(K)$이다.
4. (덧셈까지 세기) $\ell$자리 이하인 두 수의 덧셈, 뺄셈, 크기 비교를 각각 $\ell$번의 일로 세고, 한 자리 곱셈은 한 번의 일로 세며, $10$의 거듭제곱을 곱하느라 $0$을 붙이는 것과 자리를 나누고 잇는 것은 세지 않는다. $n \ge 2$일 때 세 곱 말고 하는 일은 $a$와 $b$, $c$와 $d$의 비교와 뺄셈($m$자리로 센다), $p_1 + p_2$($2m$자리), 거기에서 $p_3$을 빼거나 더하기($2m + 1$자리), 끝의 덧셈 한 번($2n$자리)이면 된다. 이렇게 셀 때 $\kappa_n$을 구하는 일의 횟수를 $W(n)$이라 하면 $W(1) = 1$이고 $n \ge 2$에서
   $$
   \begin{aligned}
   W(n) &= 2W\!\left(\left\lceil \tfrac{n}{2} \right\rceil\right) + W\!\left(\left\lfloor \tfrac{n}{2} \right\rfloor\right) \\
   &\quad + 8 \left\lceil \tfrac{n}{2} \right\rceil + 2n + 1
   \end{aligned}
   $$
   이다. 모든 자연수 $n$에서 $W(n) \le 108 \cdot 3^{L(n)}$이고, $n^2 \notin O(W)$이다.
:::

:::english
For a natural number $n$, an integer $x$ with $0 \le x < 10^n$ is called a **number with at most $n$ digits**. Floors, ceilings and $L = L_2$ are those of the entry on the integer logarithm. Finding the product of two one-digit numbers is called a **one-digit multiplication**, and we count these.

**Method.** For numbers $x$, $y$ with at most $n$ digits we define a number $\kappa_n(x, y)$ by recursion on $n$ (statement (4) of the entry on algorithms and counting steps). If $n = 1$, then $\kappa_1(x, y) = xy$, found with one one-digit multiplication. If $n \ge 2$, put $m = \lceil n/2 \rceil$ and use the division theorem to write
$$
\begin{gathered}
x = 10^m a + b, \quad y = 10^m c + d, \\
0 \le b < 10^m, \quad 0 \le d < 10^m.
\end{gathered}
$$
Find the three products
$$
\begin{aligned}
p_1 &= \kappa_{n-m}(a, c), \\
p_2 &= \kappa_m(b, d), \\
p_3 &= \kappa_m(|a - b|, |c - d|),
\end{aligned}
$$
let $\sigma = 1$ if $(a - b)(c - d) \ge 0$ and $\sigma = -1$ otherwise, and put
$$
\begin{aligned}
&\kappa_n(x, y) \\
&\quad = 10^{2m} p_1 \\
&\qquad + 10^m (p_1 + p_2 - \sigma p_3) \\
&\qquad + p_2.
\end{aligned}
$$

The following hold.

1. (Correctness) Above, $a$ and $c$ have at most $n - m = \lfloor n/2 \rfloor$ digits, and $b$, $d$, $|a - b|$, $|c - d|$ have at most $m$ digits. We have $\kappa_n(x, y) = xy$ for all numbers $x$, $y$ with at most $n$ digits.
2. (Number of one-digit multiplications) The number of one-digit multiplications used in finding $\kappa_n(x, y)$ depends only on $n$. Calling it $K(n)$, we have $K(1) = 1$ and, for $n \ge 2$,
   $$
   K(n) = 2K\!\left(\left\lceil \tfrac{n}{2} \right\rceil\right) + K\!\left(\left\lfloor \tfrac{n}{2} \right\rfloor\right).
   $$
   Moreover $K(2^k) = 3^k$ for $k \ge 0$, $K(n) \le K(n')$ for $n \le n'$, and for all natural numbers $n$
   $$
   3^{L(n)} \le K(n) \le 3^{L(n)+1}.
   $$
3. (Comparison with digit-by-digit multiplication) Writing $x = \sum_{0 \le i < n} x_i 10^i$, $y = \sum_{0 \le j < n} y_j 10^j$ ($0 \le x_i, y_j \le 9$), the method that finds all $x_i y_j$ and adds them with the factors $10^{i+j}$ uses $n^2$ one-digit multiplications. For all natural numbers $n$
   $$
   K(n) \le 3 \left(\tfrac34\right)^{L(n)} n^2,
   $$
   and $K \in O(n^2)$ but $n^2 \notin O(K)$.
4. (Counting additions as well) Count an addition, a subtraction or a comparison of two numbers with at most $\ell$ digits as $\ell$ operations each, count a one-digit multiplication as one operation, and do not count appending zeros to multiply by powers of $10$ or splitting and joining digit strings. For $n \ge 2$ the work besides the three products can be done with the comparisons and subtractions of $a$ and $b$ and of $c$ and $d$ (counted with $m$ digits), the sum $p_1 + p_2$ ($2m$ digits), subtracting $p_3$ from it or adding $p_3$ to it ($2m + 1$ digits), and one final addition ($2n$ digits). If $W(n)$ is the number of operations for $\kappa_n$ counted in this way, then $W(1) = 1$ and, for $n \ge 2$,
   $$
   \begin{aligned}
   W(n) &= 2W\!\left(\left\lceil \tfrac{n}{2} \right\rceil\right) + W\!\left(\left\lfloor \tfrac{n}{2} \right\rfloor\right) \\
   &\quad + 8 \left\lceil \tfrac{n}{2} \right\rceil + 2n + 1.
   \end{aligned}
   $$
   We have $W(n) \le 108 \cdot 3^{L(n)}$ for all natural numbers $n$, and $n^2 \notin O(W)$.
:::

## 직관

$47 \times 82$를 해 봅시다. 학교에서 배운 방법은 $4 \cdot 8$, $4 \cdot 2$, $7 \cdot 8$, $7 \cdot 2$의 네 곱을 구합니다. 십의 자리에 들어가는 것은 가운데 두 곱의 합 $8 + 56 = 64$입니다. 둘을 따로 알 필요는 없고 합만 알면 됩니다.

그 합을 곱셈 한 번으로 얻는 방법이 있습니다. 이미 구한 $4 \cdot 8 = 32$와 $7 \cdot 2 = 14$를 씁니다. $(4 - 7)(8 - 2) = -18$을 펼치면 $32 + 14$에서 가운데 두 곱의 합을 뺀 것이므로, 가운데는 $32 + 14 + 18 = 64$입니다. 곱셈은 $32$, $14$, $18$을 구할 때의 세 번입니다.
$$
\begin{aligned}
47 \times 82 &= 3200 + 640 + 14 \\
&= 3854
\end{aligned}
$$

두 자리 수에서 네 번이 세 번이 된 것은 작은 절약입니다. 큰 차이는 되풀이에서 나옵니다. $2^k$자리의 수를 반으로 자르면 $2^{k-1}$자리의 곱 세 개가 되고, 그 하나하나가 다시 세 개가 됩니다. 한 번 반으로 자를 때마다 횟수가 $4$분의 $3$으로 줄어드는 셈이어서, $4^k$번이 $3^k$번이 됩니다.

대신 덧셈과 뺄셈이 늘어납니다. 그래서 (4)에서 덧셈까지 셉니다. 나누고 모으는 일은 자릿수의 상수배이고, [[master-theorem|마스터 정리]]로 보면 $3 > 2^1$인 셋째 경우이므로 전체의 크기를 바꾸지 못합니다. 다만 상수가 커지므로, 자릿수가 적을 때도 이득이라는 말은 아닙니다.

:::figure{name="karatsuba-multiplication" alt="자릿수 n이 1부터 16까지일 때 n²과 K(n)의 그래프. 점선인 n²은 256까지, 실선인 K(n)은 81까지 올라간다."}
자리마다 곱할 때의 한 자리 곱셈 $n^2$번(파랑 점선)과 이 방법의 $K(n)$번(주황 실선)입니다. 막대로 정한 자릿수까지 그리며, 눈금은 그때마다 맞춥니다. $n$을 $2, 4, 8, \dots, 128$로 두 배씩 늘리면 $n^2$에 대한 $K(n)$의 비가 그때마다 $\tfrac34$배가 됩니다. 덧셈과 뺄셈은 세지 않은 횟수입니다.
:::

## 증명

:::idea
항등식 $ac + bd - (a - b)(c - d) = ad + bc$가 정당성의 전부이다. 횟수는 $n$이 $2$의 거듭제곱일 때 $3^k$으로 정확히 구하고, 나머지는 줄지 않는다는 성질로 이웃한 두 거듭제곱 사이에 끼운다.
:::

:::hint
두 수가 모두 $0$ 이상 $10^m$ 미만이면 그 차의 절댓값도 $10^m$ 미만이다.
:::

:::hint
(2)의 위쪽에서 $n < 2^{L(n)+1}$을 쓴다.
:::

:::proof
정수의 순서는 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 것을, 거듭제곱의 계산은 [[power-of-a-real-number|실수의 거듭제곱]]의 (2), (6)을 쓴다. $n \ge 2$이면 정수 로그의 (7)(iv)와 (iii)에 의해 $1 \le \lfloor n/2 \rfloor \le \lceil n/2 \rceil = m < n$이고 $n - m = \lfloor n/2 \rfloor$이다.

**(1)** $10^m a \le x < 10^n$이므로 $a < 10^{n-m}$이고, $x \ge 0$이고 $b < 10^m$이므로 $a \ge 0$이다($a \le -1$이면 $x \le -10^m + b < 0$이다). $c$도 그렇다. $n - m \le m$이므로 $a$, $b$, $c$, $d$는 모두 $0$ 이상 $10^m$ 미만이고, $-10^m < -b \le a - b \le a < 10^m$에서 $|a - b| < 10^m$이다([[absolute-value|절댓값]]). $|c - d|$도 그렇다. 그러므로 재귀가 쓰는 세 값은 크기가 더 작은 입력에서 정해져 있다.

$\kappa_n(x, y) = xy$를 $n$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $n = 1$이면 정의이다. $n \ge 2$이고 $n$보다 작은 자릿수에서 참이면 $p_1 = ac$, $p_2 = bd$, $p_3 = |a - b|\,|c - d|$이고, $\sigma$의 정의에 의해 $\sigma p_3 = (a - b)(c - d)$이다. 따라서
$$
\begin{aligned}
&p_1 + p_2 - \sigma p_3 \\
&\quad = ac + bd - (ac - ad - bc + bd) \\
&\quad = ad + bc
\end{aligned}
$$
이고
$$
\begin{aligned}
&\kappa_n(x, y) \\
&\quad = 10^{2m} ac + 10^m(ad + bc) + bd \\
&\quad = (10^m a + b)(10^m c + d) = xy
\end{aligned}
$$
이다.

**(2)** 횟수가 $n$만으로 정해진다는 것과 점화식은 $n$에 대한 강한 귀납법으로 나온다. $n \ge 2$이면 한 자리 곱셈은 $p_1$, $p_2$, $p_3$을 구할 때만 하고, 그 횟수는 차례로 $K(n - m)$, $K(m)$, $K(m)$이다.

이것은 그 항목의 글자로 $b = 2$, $a_1 = 1$, $a_2 = 2$, $f = 0$, 처음 값 $K(1) = 1$인 [[divide-and-conquer-recurrence|분할 정복 점화식]]이다. $f$가 상수함수이므로 그 (3)에 의해 $n \le n'$이면 $K(n) \le K(n')$이다. $K(2^0) = 1$이고 $K(2^{k+1}) = 3K(2^k)$이므로 [[mathematical-induction|귀납법]]에 의해 $K(2^k) = 3^k$이다. $r = L(n)$이면 $2^r \le n \le 2^{r+1}$이므로 $3^r = K(2^r) \le K(n) \le K(2^{r+1}) = 3^{r+1}$이다.

**(3)** 쌍 $(i, j)$가 $n^2$개이고 쌍마다 한 자리 곱셈을 한 번 한다([[sum-over-a-finite-set|유한집합 위의 합]]의 (7), (8)). $r = L(n)$이면 $4^r = (2^r)^2 \le n^2$이므로
$$
\begin{aligned}
K(n) &\le 3 \cdot 3^r = 3 \left(\tfrac34\right)^r 4^r \\
&\le 3 \left(\tfrac34\right)^r n^2 \le 3n^2
\end{aligned}
$$
이다. 따라서 $K \in O(n^2)$이다. $n^2 \in O(K)$라 하면 실수 $C > 0$이 있어 큰 $n$에서 $n^2 \le C\,K(n)$이다. $n = 2^r$을 넣으면 큰 $r$에서 $4^r \le C\,3^r$, 곧 $(4/3)^r \le C$이다. 그런데 [[bernoulli-inequality|베르누이 부등식]]에 의해 $(4/3)^r \ge 1 + r/3$이므로 $r > 3C$에서 모순이다.

**(4)** $n \ge 2$에서 진술에 적은 자릿수로 충분하다는 것을 확인하며 센다. 괄호 안은 일의 횟수이다.

- $a$와 $b$, $c$와 $d$의 크기 비교($2m$)와 큰 쪽에서 작은 쪽을 빼기($2m$). $\sigma$는 두 비교의 결과로 정해진다.
- $p_1 + p_2$($2m$). $p_1$, $p_2$는 $10^m$ 미만인 수의 곱이므로 $2m$자리 이하이다.
- 거기에서 $p_3$을 빼거나 거기에 더하기($2m + 1$). $p_1 + p_2 < 2 \cdot 10^{2m} < 10^{2m+1}$이고 $p_3 < 10^{2m}$이다. 결과는 (1)에 의해 $ad + bc \ge 0$이다.
- $10^{2m} p_1 + p_2$는 $p_2 < 10^{2m}$이므로 자리를 잇는 것이고 세지 않는다. 거기에 $10^m(p_1 + p_2 - \sigma p_3)$을 더하기($2n$). 둘 다 $0$ 이상이고 합이 $xy < 10^{2n}$이므로 $2n$자리 이하이다.

모두 더하면 $8m + 1 + 2n$이고 점화식이 나온다.

$n$이 홀수이면 $8m = 4(n + 1)$, 짝수이면 $8m = 4n$이므로 $8m + 2n + 1 \le 6n + 5$이다. $n \ge 2$이면 $3n \ge 6 > 5$이므로 이것은 $9n$ 이하이다. 마스터 정리의 (5)를 그 정리의 글자로 $b = 2$, $a_1 = 1$, $a_2 = 2$, $d = 1$, $c_2 = 9$로 쓴다. $W(2) = 3 + 8 + 4 + 1 = 16$이므로 $C_2 = \max\{1, 16, 18\} = 18$이고, $a = 3 > 2 = b^d$이므로
$$
W(n) \le \frac{3 \cdot 2 \cdot 18}{3 - 2}\,3^{L(n)} = 108 \cdot 3^{L(n)}
$$
이다. 이것과 (2)에 의해 $W(n) \le 108\,K(n)$, 곧 $W \in O(K)$이다. [[asymptotic-notation|큰 O, Ω, Θ]]의 (1)에 의해 $n^2 \in O(W)$이면 $n^2 \in O(K)$가 되어 (3)과 모순이다.
:::

## 예시와 반례

:::example[$1234 \times 5678$을 아홉 번의 곱셈으로]
$n = 4$, $m = 2$이고 $a = 12$, $b = 34$, $c = 56$, $d = 78$입니다. 세 곱은 두 자리 수의 곱이고, 각각 한 자리 곱셈 세 번으로 구합니다.

| 곱 | 한 자리 곱 | 가운데 | 값 |
|---|---|---|---|
| $12 \cdot 56$ | $5,\ 12,\ 1$ | $16$ | $672$ |
| $34 \cdot 78$ | $21,\ 32,\ 1$ | $52$ | $2652$ |
| $22 \cdot 22$ | $4,\ 4,\ 0$ | $8$ | $484$ |

첫 줄은 $1 \cdot 5 = 5$, $2 \cdot 6 = 12$, $|1 - 2| \cdot |5 - 6| = 1$이고 가운데가 $5 + 12 - 1 = 16$이므로 $500 + 160 + 12 = 672$입니다. $12 - 34$와 $56 - 78$은 둘 다 $-22$여서 $\sigma = 1$입니다. 가운데는 $672 + 2652 - 484 = 2840$이고
$$
\begin{aligned}
&6720000 + 284000 + 2652 \\
&\quad = 7006652
\end{aligned}
$$
입니다. 한 자리 곱셈은 아홉 번입니다. 자리마다 곱하면 열여섯 번입니다.
:::

:::example[횟수의 표]
점화식을 차례로 쓰면 $K(3) = 2K(2) + K(1) = 7$, $K(5) = 2K(3) + K(2) = 17$입니다.

| $n$ | $K(n)$ | $n^2$ |
|---|---|---|
| $1$ | $1$ | $1$ |
| $2$ | $3$ | $4$ |
| $3$ | $7$ | $9$ |
| $4$ | $9$ | $16$ |
| $5$ | $17$ | $25$ |
| $8$ | $27$ | $64$ |
| $16$ | $81$ | $256$ |
| $1000$ | $58779$ | $1000000$ |
:::

:::counterexample[네 곱을 모두 구하면 이득이 없는 예]
반으로 자르되 $ac$, $ad$, $bc$, $bd$를 모두 재귀로 구하면 횟수는 $n = 2^k$에서 $Q(2^{k+1}) = 4Q(2^k)$, $Q(1) = 1$을 만족하여 $Q(2^k) = 4^k = n^2$입니다. 반으로 나누는 것만으로는 자리마다 곱하는 것과 똑같은 횟수입니다. 줄어드는 까닭은 나누기가 아니라 넷을 셋으로 만든 데 있습니다.
:::

## 역사와 맥락

Erickson 의 책에 따르면, 콜모고로프는 $n$자리 두 수를 $n^2$보다 작은 크기의 시간에 곱하는 방법이 없다고 추측했고, 1960년 모스크바 대학의 세미나에서 그 추측을 다시 말했습니다. 약 일주일 뒤 스물세 살의 학생 카라추바가 반례가 되는 방법을 보였습니다. 같은 책은 카라추바가 처음 쓴 식이 $(a + b)(c + d) - ac - bd = bc + ad$이고, 차를 쓰는 꼴은 Donald Knuth 가 간단하게 한 것이라고 적습니다. 합 $a + b$는 $m + 1$자리가 될 수 있지만 차는 $m$자리를 넘지 않습니다.

빠른 곱셈은 그 뒤로도 계속 나왔습니다. 그 책은 2019년에 Harvey 와 van der Hoeven 이 $O(n \log n)$ 시간에 곱하는 방법을 발표했다고 적습니다. 기계가 이런 셈을 다항 시간에 한다는 것을 튜링 기계로 엄밀하게 다루는 것은 [[polynomial-time-binary-arithmetic|이진 표기의 다항 시간 셈]]입니다.

## 확인 질문

:::check[$123 \times 45$를 $n = 3$으로 보고 이 방법의 첫 단계를 적어 보세요.]
$m = 2$이고 $123 = 100 \cdot 1 + 23$, $45 = 100 \cdot 0 + 45$입니다. $p_1 = 1 \cdot 0 = 0$, $p_2 = 23 \cdot 45 = 1035$, $p_3 = |1 - 23| \cdot |0 - 45| = 22 \cdot 45 = 990$입니다. 두 차가 모두 음수이므로 $\sigma = 1$이고 가운데는 $0 + 1035 - 990 = 45$입니다. 답은 $100 \cdot 45 + 1035 = 5535$입니다.
:::

:::check[$K(6)$과 $K(7)$을 구하고 (2)의 부등식과 견주세요.]
$K(6) = 3K(3) = 21$이고 $K(7) = 2K(4) + K(3) = 18 + 7 = 25$입니다. $L(6) = L(7) = 2$이므로 (2)는 두 수가 $9$ 이상 $27$ 이하라고 말합니다.
:::
