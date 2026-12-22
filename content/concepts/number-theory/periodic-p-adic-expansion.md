---
title: 유리수의 p진 전개
title_en: The p-adic Expansion of a Rational Number
aliases: [주기적인 p진 전개, eventually periodic p-adic expansion, rational p-adic numbers]
kind: theorem
field: number-theory
msc: ["11S99", "11A63"]
level: undergrad
summary: p진 정수가 유리수인 것은 정확히 그 p진 전개가 어느 자리부터 주기적일 때이다. 분모가 p 로 나누어떨어지지 않는 분수의 자릿수를 나머지를 이용해 하나씩 구하는 방법과, 주기적인 전개가 나타내는 유리수를 구하는 식을 함께 증명한다. 처음부터 주기적인 것은 정확히 −1 이상 0 이하의 유리수일 때이다.
requires: [function, recursion-theorem, prime-number, divisibility, division-theorem, congruence-modulo-n, congruence-cancellation, inverse-modulo-n, prime-power-divisors, euler-theorem, euler-phi-function, finite-set, pigeonhole-principle, absolute-value, rational-numbers-field, finite-sums-in-a-ring, continuity-of-field-operations, p-adic-numbers, p-adic-integers, p-adic-expansion]
proof: full
sources:
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Algebraic perspective 절, Constructing ℚ_p 소절의 연습문제 [Unimportant but tricky], tex/calculus/p-adic.tex:244–248"
    checked: original
    note: "출처의 연습문제는 유리수가 어느 자리부터 주기적인 p진법 전개와 정확히 대응한다는 (3)의 내용을 풀이 없이 적는다. 이 항목의 증명은 이 사이트가 썼다. 한 방향은 나머지의 열이 유계라는 것과 비둘기집 원리로, 다른 방향은 되풀이되는 부분이 만족하는 일차방정식으로 한다. 같은 장의 217–233행이 자릿수가 모두 1 인 3진 정수에 −2 를 곱해 그것이 −1/2 임을 보이는 예이고, (2)에서 되풀이되는 마디가 한 자리인 경우이다. 확인 질문 'x 의 5진 자릿수가 낮은 자리부터 2 만 되풀이되면 x 는 얼마인가?'의 답도 −1/2 이며, 출처의 예와 소수만 다른 같은 발상이다."
  - ref: caruso-p-adic-computations
    loc: "1.1.1절 Down-to-earth definition, p진법 전개를 구하는 방법 (p.3–4)과 Figure 1.1 (p.4)"
    checked: original
    note: "출처는 양의 정수의 자릿수를 p 로 나눈 나머지와 몫으로 차례로 구한다. (1)의 나머지의 열은 b = 1 이고 a 가 양의 정수이면 이 방법이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진 자릿수열, $p^k$의 자리의 자릿수, 부분합 $A_n = \sum_{k=0}^{n-1} d_k p^k$, $p$진 전개는 [[p-adic-expansion|p진 전개]]의 것이고, 자릿수는 낮은 자리부터 적는다. $\widehat{\mathbb{Z}}_p$는 [[p-adic-integers|p진 정수환]], "$x$는 유리수이다"는 [[p-adic-numbers|p진수체]]의 읽는 약속의 것이다.

**주기적인 자릿수열.** $m \ge 0$이 정수이고 $L$이 자연수라 하자. $p$진 자릿수열 $(d_k)_{k \ge 0}$이 **$p^m$의 자리부터 주기 $L$을 갖는다**는 것은 정확히 $k \ge m$인 모든 정수 $k$에서 $d_{k+L} = d_k$일 때이다. 그런 $m$과 $L$이 있으면 **어느 자리부터 주기적**(eventually periodic)이라 하고, $m = 0$으로 그런 $L$이 있으면 **처음부터 주기적**(purely periodic)이라 한다. $L$이 가장 작을 것은 요구하지 않는다. 어느 자리부터 모든 자릿수가 $0$인 자릿수열도 주기 $1$을 가지므로 어느 자리부터 주기적이다. $p^m$의 자리부터 주기 $L$을 갖는 자릿수열을
$$
d_0, \dots, d_{m-1}, \overline{d_m, \dots, d_{m+L-1}}
$$
로 적는다. 윗줄을 그은 마디가 되풀이되는 부분이다.

다음이 성립한다.

1. (나머지로 자릿수 구하기) $a$, $b$가 정수이고 $b \ge 1$, $p \nmid b$라 하자.
   - (i) 모든 정수 $s$에 대하여 $s \equiv b\,\delta \pmod p$이고 $0 \le \delta < p$인 정수 $\delta$가 정확히 하나 있다. 따라서 $s_0 = a$이고, 모든 정수 $n \ge 0$에서
     $$
     \begin{gathered}
     s_n \equiv b\,d_n \pmod p, \\
     0 \le d_n < p, \\
     s_{n+1} = \frac{s_n - b\,d_n}{p}
     \end{gathered}
     $$
     인 정수의 열 $(s_n)_{n \ge 0}$과 자릿수열 $(d_n)_{n \ge 0}$이 정확히 한 쌍 있다.
   - (ii) $(d_n)_{n \ge 0}$은 $a/b$의 $p$진 전개이고, 모든 정수 $n \ge 0$에서 $a/b = A_n + p^n \cdot (s_n/b)$이다.
   - (iii) 모든 $n \ge 0$에서 $|s_n| \le |a| + b$이다. 여기서 $|\cdot|$은 정수의 보통 [[absolute-value|절댓값]]이다.
   - (iv) $0 \le i < j$이고 $s_i = s_j$이면 $(d_n)_{n \ge 0}$은 $p^i$의 자리부터 주기 $j - i$를 갖는다. 그런 $i$, $j$로서 $j \le 2(|a| + b) + 1$인 것이 있다.
2. (주기적인 전개의 값) $x \in \widehat{\mathbb{Z}}_p$의 $p$진 전개 $(d_k)_{k \ge 0}$이 $p^m$의 자리부터 주기 $L$을 가지면
   $$
   \begin{gathered}
   x = A_m + p^m \cdot \frac{C}{1 - p^L}, \\
   C = \sum_{k=0}^{L-1} d_{m+k}\,p^k
   \end{gathered}
   $$
   이다. $C$는 $0 \le C \le p^L - 1$인 정수이고 $x$는 유리수이다.
3. (유리수의 판정) $x \in \widehat{\mathbb{Z}}_p$가 유리수인 것은 정확히 $x$의 $p$진 전개가 어느 자리부터 주기적일 때이다. $x \in \mathbb{Q}_p$이고 $h$가 $p^h x \in \widehat{\mathbb{Z}}_p$인 정수이면, $x$가 유리수인 것은 정확히 $p^h x$의 $p$진 전개가 어느 자리부터 주기적일 때이다.
4. (처음부터 주기적인 전개) $x \in \widehat{\mathbb{Z}}_p$의 $p$진 전개가 처음부터 주기적인 것은 정확히 $x$가 $-1 \le x \le 0$인 유리수일 때이다. $x = a/b$이고 $b \ge 1$, $p \nmid b$, $-b \le a \le 0$인 정수 $a$, $b$에 대하여, $b \mid p^L - 1$인 모든 자연수 $L$은 $p^0$의 자리부터의 주기이다. $L = \varphi(b)$는 그런 자연수이다. $\varphi$는 [[euler-phi-function|오일러 피 함수]]이다.
:::

:::english
Let $p$ be a prime. $p$-adic digit sequences, the digit in the $p^k$ place, the partial sums $A_n = \sum_{k=0}^{n-1} d_k p^k$ and $p$-adic expansions are those of the entry on $p$-adic expansions, and digits are listed from the lowest place. $\widehat{\mathbb{Z}}_p$ is as in the entry on the ring of $p$-adic integers, and "$x$ is rational" is as in the reading convention of the entry on the field of $p$-adic numbers.

**Periodic digit sequences.** Let $m \ge 0$ be an integer and $L$ a natural number. A $p$-adic digit sequence $(d_k)_{k \ge 0}$ **has period $L$ from the $p^m$ place** exactly when $d_{k+L} = d_k$ for all integers $k \ge m$. If there are such $m$ and $L$, the sequence is called **eventually periodic**; if there is such an $L$ with $m = 0$, it is called **purely periodic**. We do not require $L$ to be least. A digit sequence all of whose digits are $0$ from some place on also has period $1$, so it is eventually periodic. A digit sequence with period $L$ from the $p^m$ place is written
$$
d_0, \dots, d_{m-1}, \overline{d_m, \dots, d_{m+L-1}} .
$$
The overlined block is the part that repeats.

The following hold.

1. (Finding digits from remainders) Let $a$, $b$ be integers with $b \ge 1$ and $p \nmid b$.
   - (i) For every integer $s$ there is exactly one integer $\delta$ with $s \equiv b\,\delta \pmod p$ and $0 \le \delta < p$. Hence there is exactly one pair of a sequence of integers $(s_n)_{n \ge 0}$ and a digit sequence $(d_n)_{n \ge 0}$ such that $s_0 = a$ and, for all integers $n \ge 0$,
     $$
     \begin{gathered}
     s_n \equiv b\,d_n \pmod p, \\
     0 \le d_n < p, \\
     s_{n+1} = \frac{s_n - b\,d_n}{p}.
     \end{gathered}
     $$
   - (ii) $(d_n)_{n \ge 0}$ is the $p$-adic expansion of $a/b$, and $a/b = A_n + p^n \cdot (s_n/b)$ for every integer $n \ge 0$.
   - (iii) $|s_n| \le |a| + b$ for every $n \ge 0$. Here $|\cdot|$ is the ordinary absolute value of integers.
   - (iv) If $0 \le i < j$ and $s_i = s_j$, then $(d_n)_{n \ge 0}$ has period $j - i$ from the $p^i$ place. There are such $i$, $j$ with $j \le 2(|a| + b) + 1$.
2. (Value of a periodic expansion) If the $p$-adic expansion $(d_k)_{k \ge 0}$ of $x \in \widehat{\mathbb{Z}}_p$ has period $L$ from the $p^m$ place, then
   $$
   \begin{gathered}
   x = A_m + p^m \cdot \frac{C}{1 - p^L}, \\
   C = \sum_{k=0}^{L-1} d_{m+k}\,p^k .
   \end{gathered}
   $$
   Here $C$ is an integer with $0 \le C \le p^L - 1$, and $x$ is rational.
3. (Criterion for rationality) $x \in \widehat{\mathbb{Z}}_p$ is rational exactly when the $p$-adic expansion of $x$ is eventually periodic. If $x \in \mathbb{Q}_p$ and $h$ is an integer with $p^h x \in \widehat{\mathbb{Z}}_p$, then $x$ is rational exactly when the $p$-adic expansion of $p^h x$ is eventually periodic.
4. (Purely periodic expansions) The $p$-adic expansion of $x \in \widehat{\mathbb{Z}}_p$ is purely periodic exactly when $x$ is a rational number with $-1 \le x \le 0$. For integers $a$, $b$ with $x = a/b$, $b \ge 1$, $p \nmid b$ and $-b \le a \le 0$, every natural number $L$ with $b \mid p^L - 1$ is a period from the $p^0$ place. $L = \varphi(b)$ is such a natural number. Here $\varphi$ is Euler's phi function.
:::

## 직관

분수 $a/b$의 자릿수를 구하는 일은 필산의 나눗셈과 비슷합니다. 다만 높은 자리가 아니라 낮은 자리부터 떼어 냅니다. $s_n$은 처음 $n$개의 자릿수를 떼고 남은 분자입니다. 남은 분자를 법 $p$에서 보면 다음 자릿수가 정해지고, 그 자릿수의 몫을 빼면 $p$로 나누어떨어집니다. $p$로 한 번 나눈 것이 다음 분자입니다.

매번 $p$로 나누므로 남은 분자의 절댓값은 정해진 한도 $|a| + b$를 넘지 않습니다. 그러면 정수인 $s_n$이 가질 수 있는 값은 유한 개이고, 언젠가 앞에 나온 값이 다시 나옵니다. 다음 자릿수와 다음 분자는 지금의 분자만으로 정해지므로, 같은 값이 나온 뒤로는 모든 것이 되풀이됩니다. $p \nmid b$라는 가정은 자릿수 $d_n$을 정할 때 쓰입니다. $p \mid b$이면 $b\,d$가 $d$와 상관없이 법 $p$에서 $0$이라 $d$를 하나로 정할 수가 없습니다.

거꾸로 되풀이되는 전개 $y$는 "처음 $L$자리를 떼고 $p^L$로 나누면 다시 $y$"라는 성질을 가집니다. 이것은 $y$에 대한 일차방정식 $y = C + p^L y$이고, 그 답이 유리수입니다.

(4)는 부호와 전개의 모양이 이어져 있음을 보여 줍니다. 처음부터 되풀이되는 전개의 값은 $-C/(p^L - 1)$이므로 $-1$ 이상 $0$ 이하입니다. $\dfrac{1}{3}$ 같은 양의 유리수가 처음부터 되풀이될 수 없는 까닭입니다.

"주기"라는 말은 [[periodic-continued-fraction|주기 연분수]]에서도 썼습니다. 그쪽은 연분수의 항이 되풀이된다는 뜻이고 이차 무리수와 이어지지만, 여기서는 $p$진 자릿수가 되풀이된다는 뜻이고 유리수와 이어집니다.

## 증명

:::idea
$a/b$에서 자릿수를 하나씩 떼어 내고 남은 분자 $s_n$을 추적한다. $s_n$은 유계인 정수의 열이고 다음 항이 지금의 항만으로 정해지므로 같은 값이 다시 나오면 그 뒤가 되풀이된다. 거꾸로 되풀이되는 부분의 값 $y$는 $y = C + p^L y$를 만족한다.
:::

:::hint
$p\,|s_{n+1}| \le |s_n| + b\,(p - 1)$이다. $|s_n| \le |a| + b$이면 오른쪽은 $|a| + pb$ 이하이다.
:::

:::hint
(2)에서는 $p^k$의 자리의 자릿수가 $d_{m+k}$인 $y$를 생각하고 [[p-adic-expansion|p진 전개]]의 (4)의 (i)을 두 번 쓴다.
:::

:::hint
(4)에서 $b \mid p^L - 1$이면 $C = -x(p^L - 1)$은 $0 \le C \le p^L - 1$인 정수이다. $C$의 자릿수 $L$개를 되풀이한 전개의 값을 계산한다.
:::

:::proof
**(1)의 증명.** (i) $p \nmid b$이고 $p$는 소수이므로 $\gcd(b, p) = 1$이다([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (4)). [[inverse-modulo-n|법 n에 대한 역원]]의 (1)에 의해 $bc \equiv 1 \pmod p$인 정수 $c$가 있다. $cs$를 $p$로 나눈 나머지를 $\delta$라 하면([[division-theorem|나눗셈 정리]]) $b\,\delta \equiv bcs \equiv s \pmod p$이다. $\delta'$도 조건을 만족하면 $b\,\delta \equiv b\,\delta' \pmod p$이므로 [[congruence-cancellation|합동식의 소거 법칙]]에 의해 $\delta \equiv \delta' \pmod p$이고, 둘 다 $0$ 이상 $p$ 미만이므로 $\delta = \delta'$이다. 이 하나뿐인 정수를 $\delta(s)$라 하자. $s - b\,\delta(s)$는 $p$로 나누어떨어지므로 $g(s) = (s - b\,\delta(s))/p$는 정수이고 $g : \mathbb{Z} \to \mathbb{Z}$는 함수이다. [[recursion-theorem|재귀 정리]]를 번호를 하나 옮겨 쓰면 $s_0 = a$, $s_{n+1} = g(s_n)$인 정수의 열이 정확히 하나 있다. 진술의 조건은 $d_n = \delta(s_n)$이고 $s_{n+1} = g(s_n)$이라는 것과 같다.

(ii) 등식을 $n$에 대한 귀납으로 보인다. $n = 0$이면 $a/b = 0 + s_0/b$이다. $s_n = b\,d_n + p\,s_{n+1}$이므로 $s_n/b = d_n + p\,(s_{n+1}/b)$이고
$$
\begin{aligned}
&A_n + p^n \cdot \frac{s_n}{b} \\
&\quad = A_n + d_n p^n + p^{n+1} \cdot \frac{s_{n+1}}{b} \\
&\quad = A_{n+1} + p^{n+1} \cdot \frac{s_{n+1}}{b}
\end{aligned}
$$
이다. $p \nmid b$이므로 [[p-adic-integers|p진 정수환]]의 (6)의 (i)에 의해 $a/b$와 $s_n/b$는 $\widehat{\mathbb{Z}}_p$의 원소이다. 따라서 $|a/b - A_n|_p \le p^{-n}$이다. $|p|_p < 1$이므로 [[continuity-of-field-operations|절댓값과 극한]]의 (5)와 (1)에 의해 $n$번째 항이 $|p^n|_p = p^{-n}$인 실수열은 $0$으로 수렴하고, 따라서 $(A_n)$은 $a/b$로 수렴한다.

(iii) $n = 0$이면 $|a| \le |a| + b$이다. $|s_n| \le |a| + b$이면
$$
\begin{aligned}
p\,|s_{n+1}| &= |s_n - b\,d_n| \\
&\le |a| + b + b\,(p - 1) \\
&= |a| + pb \le p\,(|a| + b)
\end{aligned}
$$
이므로 $|s_{n+1}| \le |a| + b$이다.

(iv) $s_i = s_j$이면 $s_{n+1} = g(s_n)$이므로 귀납에 의해 모든 $r \ge 0$에서 $s_{i+r} = s_{j+r}$이고, 따라서 $d_{i+r} = \delta(s_{i+r}) = \delta(s_{j+r}) = d_{j+r}$이다. $k = i + r$로 쓰면 $k \ge i$인 모든 $k$에서 $d_{k + (j - i)} = d_k$이다. $B = |a| + b$라 하자. (iii)에 의해 $s_0, s_1, \dots, s_{2B+1}$은 모두 $-B$ 이상 $B$ 이하인 정수이고, 그런 정수는 $2B + 1$개이다. 번호는 $2B + 2$개이므로 [[pigeonhole-principle|비둘기집 원리]]의 2에 의해 $0 \le i < j \le 2B + 1$이고 $s_i = s_j$인 $i$, $j$가 있다.

**(2)의 증명.** $p^k$의 자리의 자릿수가 $d_{m+k}$인 자릿수열을 $p$진 전개로 갖는 $p$진 정수를 $y$라 하자. [[p-adic-expansion|p진 전개]]의 (4)의 (i)에 의해 $x = A_m + p^m y$이다. $y$의 처음 $L$개의 자릿수로 만든 부분합은 $C$이고, $k \ge 0$이면 $d_{m+L+k} = d_{m+k}$이므로 $y$의 자릿수를 $L$자리 옮긴 자릿수열은 $y$ 자신의 전개이다. 같은 (4)의 (i)을 $y$와 $L$에 쓰면 $y = C + p^L y$, 곧 $(1 - p^L)\,y = C$이다. $L \ge 1$이므로 $p^L \ne 1$이고 $y = C/(1 - p^L)$이다. $C$는 $L$개의 자릿수로 만든 부분합이므로 [[p-adic-expansion|p진 전개]]의 (1)의 (ii)에 의해 $0 \le C < p^L$이다. $x$는 정수와 유리수의 합과 곱이므로 유리수이다.

**(3)의 증명.** $x$의 전개가 어느 자리부터 주기적이면 (2)에 의해 $x$는 유리수이다. $x \in \widehat{\mathbb{Z}}_p$가 유리수이면 [[p-adic-integers|p진 정수환]]의 (6)의 (i)에 의해 $x = a/b$이고 $p \nmid b$인 정수 $a$, $b$가 있다. $b \ne 0$이고, $b < 0$이면 $a$, $b$를 $-a$, $-b$로 바꾸어 $b \ge 1$이라 해도 된다. (1)의 (iv)에 의해 $x$의 전개는 어느 자리부터 주기적이다. 둘째 문장은 $p^h$이 $0$이 아닌 유리수이므로 $x$가 유리수인 것과 $p^h x$가 유리수인 것이 같다는 것에서 나온다.

**(4)의 증명.** 전개가 $p^0$의 자리부터 주기 $L$을 가지면 (2)에서 $m = 0$으로 두어 $x = -C/(p^L - 1)$이고 $0 \le C \le p^L - 1$이다. $p^L - 1 \ge 1$이므로 $-1 \le x \le 0$이다.

거꾸로 $x \in \widehat{\mathbb{Z}}_p$가 $-1 \le x \le 0$인 유리수라 하자. (3)의 증명에서처럼 $x = a/b$, $b \ge 1$, $p \nmid b$로 쓰면 $-b \le a \le 0$이다. $\gcd(p, b) = 1$이므로 [[euler-theorem|오일러 정리]]에 의해 $b \mid p^{\varphi(b)} - 1$이다. $L$을 $b \mid p^L - 1$인 아무 자연수라 하고
$$
C = -a \cdot \frac{p^L - 1}{b}
$$
라 하자. $C$는 정수이고 $0 \le -a \le b$이므로 $0 \le C \le p^L - 1$이다. $C$의 $p$진 전개를 $(c_k)_{k \ge 0}$이라 하면 [[p-adic-expansion|p진 전개]]의 (5)에 의해 $k \ge L$에서 $c_k = 0$이고 $C = \sum_{k=0}^{L-1} c_k p^k$이다. $k$를 $L$로 나눈 나머지를 $t$라 할 때 $p^k$의 자리의 자릿수가 $c_t$인 자릿수열은 $p^0$의 자리부터 주기 $L$을 갖는다. 이것을 전개로 갖는 $p$진 정수는 (2)에 의해
$$
\frac{C}{1 - p^L} = \frac{a}{b} = x
$$
이다. 따라서 $x$의 전개는 $p^0$의 자리부터 주기 $L$을 갖는다. $\blacksquare$
:::

## 예시와 반례

:::example[2진수 1/5 의 자릿수]
$a = 1$, $b = 5$, $p = 2$입니다. $s_n$이 짝수이면 $d_n = 0$, 홀수이면 $d_n = 1$입니다. 남은 분자는 차례로
$$
1,\ -2,\ -1,\ -3,\ -4,\ -2
$$
입니다. 예를 들어 $s_0 = 1$에서 $s_1 = (1 - 5)/2 = -2$입니다. $s_1 = s_5$이므로 $2^1$의 자리부터 주기 $4$를 갖고, 자릿수는
$$
1, \overline{0, 1, 1, 0}
$$
입니다. (2)로 되돌려 보면 $C = 2 + 4 = 6$이고 $1 + 2 \cdot \dfrac{6}{1 - 16} = 1 - \dfrac{4}{5} = \dfrac{1}{5}$입니다.
:::

:::example[5진 자릿수가 4 다음에 1, 3 을 되풀이하는 수]
자릿수가 $4, \overline{1, 3}$인 $5$진 정수는 $m = 1$, $L = 2$, $A_1 = 4$, $C = 1 + 3 \cdot 5 = 16$이므로
$$
\begin{aligned}
4 + 5 \cdot \frac{16}{1 - 25} &= 4 - \frac{10}{3} \\
&= \frac{2}{3}
\end{aligned}
$$
입니다. $\dfrac{2}{3}$은 양수이므로 (4)에 의해 처음부터 되풀이될 수는 없습니다. 실제로 첫 자릿수 $4$는 되풀이되는 부분에 나오지 않습니다.
:::

:::counterexample[2 의 거듭제곱의 자리에만 1 이 있는 전개]
$k = 2^i$($i \ge 0$)이면 $d_k = 1$, 아니면 $d_k = 0$인 자릿수열은 어느 자리부터도 주기적이지 않습니다. $m \ge 0$과 $L \ge 1$이 주어지면 $2^i \ge m$이고 $2^i > L$인 $i$를 잡습니다. $2^i < 2^i + L < 2^{i+1}$이므로 $d_{2^i} = 1$이고 $d_{2^i + L} = 0$입니다. (3)에 의해 이 자릿수열이 주는 $p$진 정수는 유리수가 아닙니다. 자릿수에 규칙이 있다는 것과 주기적이라는 것은 다른 말입니다.
:::

:::counterexample[분모가 p 로 나누어떨어지는 분수에 같은 방법을 쓰면]
$p = 3$, $a = 1$, $b = 3$이면 $1 \equiv 3\delta \pmod 3$인 $\delta$가 없어 첫 자릿수부터 정해지지 않습니다. $\dfrac{1}{3}$은 $3$진 정수가 아니므로 당연한 일입니다. 이런 수는 (3)의 둘째 문장처럼 $3$의 거듭제곱을 곱해 $3$진 정수로 만든 뒤에 전개합니다.
:::

## 확인 질문

:::check[x 의 5진 자릿수가 낮은 자리부터 2 만 되풀이되면 x 는 얼마인가?]
$m = 0$, $L = 1$, $C = 2$이므로 $x = \dfrac{2}{1 - 5} = -\dfrac{1}{2}$입니다. $-2x = 1$이 되는지 자릿수로 확인해도 됩니다. $2x$의 자릿수는 모두 $4$이고, 여기에 $1$을 더하면 받아올림이 끝없이 이어져 $0$이 됩니다.
:::

:::check[p진 정수 x 가 유리수이고 0 < x < 1 이면 전개는 어떤 꼴인가?]
(3)에 의해 어느 자리부터 주기적이고, (4)에 의해 처음부터 주기적이지는 않습니다. $x - 1$은 $-1$과 $0$ 사이의 유리수이므로 처음부터 주기적입니다. 예를 들어 $\dfrac{1}{5} - 1 = -\dfrac{4}{5}$의 $2$진 자릿수는 $\overline{0, 0, 1, 1}$이고, 여기에 $1$을 더하면 첫 자릿수만 $1$로 바뀌어 위의 예시의 $1, \overline{0, 1, 1, 0}$이 됩니다.
:::
