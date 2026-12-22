---
title: p진 전개의 예
title_en: Examples of p-adic Expansions
aliases: [음의 정수의 p진 전개, p-adic digits of negative integers]
kind: proposition
field: number-theory
msc: ["11S99", "11A63"]
level: undergrad
summary: p진 정수의 부호를 바꾸면 자릿수가 어떻게 바뀌는지 밝히고, −1 의 자릿수가 모두 p − 1 이라는 것과 p진 정수가 음의 정수인 것은 어느 자리부터 자릿수가 모두 p − 1 일 때라는 것을 보인다. 1/2, 1/3, 1/7 같은 분수의 자릿수를 몇 소수에서 구하고, 제곱수 자리에만 1 이 있는 전개가 유리수가 아님을 확인한다.
requires: [function, prime-number, even-and-odd, finite-sums-in-a-ring, continuity-of-field-operations, p-adic-numbers, completeness-of-p-adic-numbers, p-adic-integers, p-adic-expansion, periodic-p-adic-expansion]
proof: full
sources:
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Algebraic perspective 절, Constructing ℚ_p 소절의 예 [We have −½ = …1111₃ ∈ ℤ₃], tex/calculus/p-adic.tex:217–233; Base p expansion 소절의 음의 정수에 관한 문단, 182–184; Definition of ℤ_p 소절의 예 [Some 3-adic integers], 129–143"
    checked: original
    note: "217–233행은 (3)의 −1/2 를 p = 3 에서 다루고, 맞물린 열에 −2 를 곱해 확인한다. 182–184행은 음의 정수의 전개도 무한하다고 하고 −4 의 3진 자릿수를 적는다. (2)의 한 경우이고, 확인 질문 '3진 정수환에서 −10 의 자릿수는?'이 같은 종류의 계산이다. 129–143행의 둘째 열은 자릿수가 모두 1 인 3진 정수이고 (3)의 c = 1 인 경우이다."
  - ref: caruso-p-adic-computations
    loc: "1.1.1절 Down-to-earth definition (p.4)과 Figure 1.2 (p.4); Figure 1.6 (p.14)"
    checked: original
    note: "출처는 음의 정수도 p진 정수이고 n 의 덧셈 역원은 0 에서 n 을 빼는 뺄셈의 결과라고 적으며, 자릿수의 꼴은 적지 않는다. Figure 1.2 는 받아올림으로 하는 7진 정수의 덧셈과 곱셈이다. 예시 '5진수 1/2 을 두 번 더하기'가 같은 방식의 덧셈이다. Figure 1.6 은 909/5 의 3진 전개와 7진 전개의 끝자리를 적는다. (4)와 같은 종류의 전개이다."
  - ref: stein-algebraic-number-theory
    loc: "15.1절 Finite Residue Field Case, Example 15.1.3 (p.158); 14.2.1절의 The 10-adic Numbers 소절 (p.150–151); 20장 Exercises 의 둘째 묶음, 연습문제 8 (p.209)"
    checked: original
    note: "Example 15.1.3 은 3진 정수 둘을 받아올림으로 더하는 계산이다. p.151 은 1/7 의 10진(N = 10 인 N-adic) 전개가 여섯 자리를 되풀이하는 것을 보인다. (4)의 (v)는 같은 분수를 p = 3 에서 전개한 것이다. 연습문제 8 은 13/2, 1/389, 17/19 의 10진 전개의 처음 다섯 자리를 구하는 문제이고, (4)와 같은 종류의 계산이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진 정수환 $\widehat{\mathbb{Z}}_p$는 [[p-adic-integers|p진 정수환]], $p$진 전개와 $p^k$의 자리의 자릿수 $d_k$는 [[p-adic-expansion|p진 전개]]의 것이다. 자릿수는 낮은 자리부터 적고, 되풀이되는 마디에 윗줄을 긋는 표기는 [[periodic-p-adic-expansion|유리수의 p진 전개]]의 것이다.

1. (부호 바꾸기) $x \in \widehat{\mathbb{Z}}_p$, $x \ne 0$의 $p$진 전개를 $(d_k)_{k \ge 0}$이라 하고 $x$에서 $p$의 지수를 $h$라 하자. $-x$의 $p^k$의 자리의 자릿수는
   - $k < h$이면 $0$,
   - $k = h$이면 $p - d_h$,
   - $k > h$이면 $p - 1 - d_k$이다.
2. (정수의 전개)
   - (i) $-1$의 자릿수는 모두 $p - 1$이다. 곧 $\overline{p - 1}$이다.
   - (ii) $x \in \widehat{\mathbb{Z}}_p$가 음의 정수인 것은 정확히 어떤 정수 $m \ge 0$이 있어 $k \ge m$인 모든 $k$에서 $d_k = p - 1$일 때이다. 여기서 $d_k$는 $x$의 자릿수이다. 따라서 $x$가 정수인 것은 정확히 어느 자리부터 자릿수가 모두 $0$이거나 어느 자리부터 자릿수가 모두 $p - 1$일 때이다.
3. (한 자릿수의 되풀이) $c \in \{0, 1, \dots, p - 1\}$이면 자릿수가 $\overline{c}$인 $p$진 정수는 $-\dfrac{c}{p - 1}$이다. 특히 $p$가 홀수이고 $p = 2q + 1$이면 $-\dfrac{1}{2}$의 자릿수는 $\overline{q}$이고 $\dfrac{1}{2}$의 자릿수는 $q + 1, \overline{q}$이다.
4. (몇 분수의 자릿수)
   - (i) $\widehat{\mathbb{Z}}_2$에서 $-\dfrac{1}{7}$의 자릿수는 $\overline{1, 0, 0}$이다.
   - (ii) $\widehat{\mathbb{Z}}_5$에서 $\dfrac{1}{3}$의 자릿수는 $2, \overline{3, 1}$이다.
   - (iii) $\widehat{\mathbb{Z}}_5$에서 $\dfrac{5}{6}$의 자릿수는 $0, 1, \overline{4, 0}$이다.
   - (iv) $\widehat{\mathbb{Z}}_2$에서 $\dfrac{2}{3}$의 자릿수는 $0, 1, \overline{1, 0}$이다.
   - (v) $\widehat{\mathbb{Z}}_3$에서 $\dfrac{1}{7}$의 자릿수는 $1, \overline{1, 0, 2, 1, 2, 0}$이다.
5. (주기적이지 않은 전개) $k$가 자연수의 제곱이면 $d_k = 1$, 아니면 $d_k = 0$인 자릿수열은 $n$번째 항이 $\sum_{j=1}^{n} p^{j^2}$인 수열의 극한의 $p$진 전개이다. 이 자릿수열은 어느 자리부터도 주기적이지 않고, 그 극한은 유리수가 아니다.
:::

:::english
Let $p$ be a prime. The ring $\widehat{\mathbb{Z}}_p$ of $p$-adic integers is as in the entry on that ring, and $p$-adic expansions and the digit $d_k$ in the $p^k$ place are as in the entry on $p$-adic expansions. Digits are listed from the lowest place, and the overline marking a repeating block is as in the entry on the $p$-adic expansion of a rational number.

1. (Changing the sign) Let $x \in \widehat{\mathbb{Z}}_p$, $x \ne 0$, have $p$-adic expansion $(d_k)_{k \ge 0}$, and let $h$ be the exponent of $p$ in $x$. The digit of $-x$ in the $p^k$ place is
   - $0$ if $k < h$,
   - $p - d_h$ if $k = h$,
   - $p - 1 - d_k$ if $k > h$.
2. (Expansions of integers)
   - (i) All digits of $-1$ are $p - 1$; that is, they are $\overline{p - 1}$.
   - (ii) $x \in \widehat{\mathbb{Z}}_p$ is a negative integer exactly when there is an integer $m \ge 0$ with $d_k = p - 1$ for all $k \ge m$. Here $d_k$ are the digits of $x$. Hence $x$ is an integer exactly when its digits are all $0$ from some place on or all $p - 1$ from some place on.
3. (Repeating one digit) If $c \in \{0, 1, \dots, p - 1\}$, the $p$-adic integer with digits $\overline{c}$ is $-\dfrac{c}{p - 1}$. In particular, if $p$ is odd and $p = 2q + 1$, the digits of $-\dfrac{1}{2}$ are $\overline{q}$ and the digits of $\dfrac{1}{2}$ are $q + 1, \overline{q}$.
4. (Digits of some fractions)
   - (i) In $\widehat{\mathbb{Z}}_2$ the digits of $-\dfrac{1}{7}$ are $\overline{1, 0, 0}$.
   - (ii) In $\widehat{\mathbb{Z}}_5$ the digits of $\dfrac{1}{3}$ are $2, \overline{3, 1}$.
   - (iii) In $\widehat{\mathbb{Z}}_5$ the digits of $\dfrac{5}{6}$ are $0, 1, \overline{4, 0}$.
   - (iv) In $\widehat{\mathbb{Z}}_2$ the digits of $\dfrac{2}{3}$ are $0, 1, \overline{1, 0}$.
   - (v) In $\widehat{\mathbb{Z}}_3$ the digits of $\dfrac{1}{7}$ are $1, \overline{1, 0, 2, 1, 2, 0}$.
5. (An expansion that is not periodic) The digit sequence with $d_k = 1$ if $k$ is the square of a natural number and $d_k = 0$ otherwise is the $p$-adic expansion of the limit of the sequence with $n$th term $\sum_{j=1}^{n} p^{j^2}$. This digit sequence is not eventually periodic, and the limit is not a rational number.
:::

## 직관

보통의 $p$진법에는 음의 부호가 따로 필요합니다. $p$진 전개에는 필요하지 않습니다. $-1$은 자릿수가 모두 $p - 1$인 수입니다. 여기에 $1$을 더하면 가장 낮은 자리가 $p$가 되어 $0$으로 바뀌고 $1$이 올라가며, 올라간 $1$이 다음 자리를 또 $p$로 만듭니다. 받아올림이 끝없이 높은 자리로 밀려나고 남는 것은 $0$뿐입니다. $p$진 거리로는 높은 자리일수록 작으므로 밀려난 것이 $0$으로 사라집니다.

(1)도 같은 계산입니다. $x$와 $-x$의 자릿수를 더하면 처음으로 $0$이 아닌 자리에서 $p$가 되고, 그 뒤의 모든 자리에서 $p - 1$이 됩니다. 받아올림을 하면 모두 $0$이 됩니다.

(2)의 (ii)는 자릿수만 보고 정수를 알아보는 방법입니다. 끝이 모두 $0$이면 $0$ 이상인 정수, 끝이 모두 $p - 1$이면 음의 정수이고, 그 밖의 것은 정수가 아닙니다.

(5)의 수는 [[completeness-of-p-adic-numbers|p진수체는 유리수체의 완비화이다]]의 (4)에서 만든 $p$진수와 같습니다. 거기서는 극한이 분수 $a/b$라고 하고 크기를 어림해 모순을 얻었고, 여기서는 자릿수만 보고 압니다.

## 증명

:::idea
(1)은 $x$와 그 후보의 부분합을 더해 $0$으로 수렴하는 것을 보인다. (2)는 (1)에서, (3)은 주기적인 전개의 값에서 나온다. (4)는 남은 분자 $s_n$을 차례로 구해 같은 값이 다시 나오는 곳을 찾는다.
:::

:::hint
$k \ge h$에서 두 자릿수의 합은 $p, p - 1, p - 1, \dots$이다. $p^{h+1} + \sum_{k=h+1}^{n-1} (p - 1)p^k$을 계산한다.
:::

:::hint
(5)에서는 이웃한 두 제곱수 $t^2$과 $(t+1)^2$의 차가 $2t + 1$이라는 것을 쓴다.
:::

:::proof
**(1)의 증명.** [[p-adic-expansion|p진 전개]]의 (3)의 (ii)에 의해 $k < h$이면 $d_k = 0$이고 $1 \le d_h \le p - 1$이다. 진술의 값을 $e_k$라 하면 모두 $0$ 이상 $p - 1$ 이하이므로 $(e_k)_{k \ge 0}$은 자릿수열이다. 두 자릿수열의 부분합을 $A_n$, $B_n$이라 하면 $n > h$일 때
$$
\begin{aligned}
A_n + B_n &= p \cdot p^h + \sum_{k=h+1}^{n-1} (p - 1)\,p^k \\
&= p^{h+1} + (p^n - p^{h+1}) = p^n
\end{aligned}
$$
이다. 가운데의 합은 망원 합이다([[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (vi)). $(A_n)$은 $x$로 수렴하고, $n$번째 항이 $p^n$인 수열은 $\mathbb{Q}_p$에서 $0$으로 수렴한다([[continuity-of-field-operations|절댓값과 극한]]의 (5)). $n > h$인 모든 $n$에서 $B_n = p^n - A_n$이므로 $(B_n)$은 $-x$로 수렴한다. 곧 $(e_k)_{k \ge 0}$은 $-x$의 $p$진 전개이다.

**(2)의 증명.** (i) $1$의 자릿수는 $1, 0, 0, \dots$이고 $h = 0$이므로 (1)에 의해 $-1$의 자릿수는 모두 $p - 1$이다.

(ii) $x = 0$이면 자릿수가 모두 $0$이고 $p - 1 \ne 0$이므로 두 조건이 모두 거짓이다. $x \ne 0$이라 하자. $x$가 음의 정수인 것은 $-x$가 $0$ 이상인 정수인 것이고, [[p-adic-expansion|p진 전개]]의 (5)에 의해 이것은 $-x$의 자릿수가 어느 자리부터 모두 $0$인 것이다. (1)에 의해 $k > h$에서 $-x$의 자릿수가 $0$인 것은 정확히 $d_k = p - 1$일 때이므로, 이것은 $x$의 자릿수가 어느 자리부터 모두 $p - 1$인 것과 같다. 마지막 문장은 여기에 같은 (5)를 더한 것이다.

**(3)의 증명.** [[periodic-p-adic-expansion|유리수의 p진 전개]]의 (2)를 $m = 0$, $L = 1$, $C = c$에 쓰면 값은 $c/(1 - p) = -c/(p - 1)$이다. $p = 2q + 1$이고 $c = q$이면 $-q/(2q) = -1/2$이다. $q \ge 1$이므로 $-\dfrac{1}{2}$의 첫 자릿수는 $0$이 아니고, (1)을 $h = 0$에 쓰면 $\dfrac{1}{2}$의 자릿수는 $p - q = q + 1$ 다음에 $p - 1 - q = q$가 되풀이된다.

**(4)의 증명.** [[periodic-p-adic-expansion|유리수의 p진 전개]]의 (1)의 방법으로 $s_n$과 $d_n$을 구한다. $s_{n+1} = (s_n - b\,d_n)/p$이다.

- (i) $a = -1$, $b = 7$, $p = 2$. $s_n$은 $-1, -4, -2, -1$이고 $d_0, d_1, d_2$는 $1, 0, 0$이다. $s_3 = s_0$이다.
- (ii) $a = 1$, $b = 3$, $p = 5$. $s_n$은 $1, -1, -2, -1$이고 $d_0, d_1, d_2$는 $2, 3, 1$이다. $s_3 = s_1$이다.
- (iii) $a = 5$, $b = 6$, $p = 5$. $s_n$은 $5, 1, -1, -5, -1$이고 $d_0, \dots, d_3$은 $0, 1, 4, 0$이다. $s_4 = s_2$이다.
- (iv) $a = 2$, $b = 3$, $p = 2$. $s_n$은 $2, 1, -1, -2, -1$이고 $d_0, \dots, d_3$은 $0, 1, 1, 0$이다. $s_4 = s_2$이다.
- (v) $a = 1$, $b = 7$, $p = 3$. $s_n$은 $1, -2, -3, -1, -5, -4, -6, -2$이고 $d_0, \dots, d_6$은 $1, 1, 0, 2, 1, 2, 0$이다. $s_7 = s_1$이다.

같은 (1)의 (iv)에 의해 $s_i = s_j$이면 $p^i$의 자리부터 주기 $j - i$를 가지므로 진술의 자릿수가 나온다.

**(5)의 증명.** 진술의 자릿수열의 부분합을 $A_n$이라 하고, 이것을 전개로 갖는 $p$진 정수를 $x$라 하자([[p-adic-expansion|p진 전개]]의 (2)). 자연수 $n$에 대하여 $A_{n^2+1} = \sum_{j=1}^{n} p^{j^2}$이고
$$
|x - A_{n^2+1}|_p \le p^{-(n^2+1)} \le p^{-n}
$$
이므로 $n$번째 항이 $\sum_{j=1}^{n} p^{j^2}$인 수열은 $x$로 수렴한다. 정수 $m \ge 0$과 자연수 $L$이 주어졌다고 하자. $t = m + L$로 두면 $t^2 \ge t \ge m$이고 $2t + 1 > L$이므로
$$
t^2 < t^2 + L < (t + 1)^2
$$
이다. 따라서 $d_{t^2} = 1$이고 $d_{t^2+L} = 0$이어서 이 자릿수열은 $p^m$의 자리부터 주기 $L$을 갖지 않는다. [[periodic-p-adic-expansion|유리수의 p진 전개]]의 (3)에 의해 $x$는 유리수가 아니다. $\blacksquare$
:::

## 예시와 반례

:::example[5진수 1/2 을 두 번 더하기]
$p = 5$이면 $q = 2$이므로 $\dfrac{1}{2}$의 자릿수는 $3, \overline{2}$입니다. 두 번 더해 봅시다. 가장 낮은 자리는 $3 + 3 = 6 = 1 + 5$이므로 $1$을 적고 $1$을 올립니다. 그 다음 자리부터는 $2 + 2 + 1 = 5$이므로 $0$을 적고 $1$을 올리는 일이 되풀이됩니다. 결과는 $1, 0, 0, \dots$, 곧 $1$입니다.
:::

:::example[부호를 바꾸어 −1/7 과 1/7 의 2진 자릿수를 잇기]
$\widehat{\mathbb{Z}}_2$에서 $-\dfrac{1}{7}$의 자릿수가 $\overline{1, 0, 0}$이므로 (1)에 의해 $\dfrac{1}{7}$의 자릿수는 첫 자리가 $2 - 1 = 1$이고, 그 뒤는 $0$과 $1$을 서로 바꾼 것입니다. 곧 $1, \overline{1, 1, 0}$입니다. 처음 여섯 자리로 만든 부분합은 $1 + 2 + 4 + 16 + 32 = 55$이고 $7 \cdot 55 = 385 = 6 \cdot 64 + 1$이므로 법 $64$에서 $\dfrac{1}{7}$과 맞습니다.
:::

:::counterexample[모든 자릿수를 p − 1 에서 빼면]
$x$의 자릿수 $d_k$를 모두 $p - 1 - d_k$로 바꾼 수는 $-x$가 아니라 $-1 - x$입니다. 부분합을 더하면 $p^n - 1$이 되고 이 수열은 $-1$로 수렴하기 때문입니다. $p = 3$, $x = 1$이면 $1, 0, 0, \dots$이 $1, \overline{2}$로 바뀌는데 이것은 $-2$입니다. $-1$의 자릿수는 $\overline{2}$입니다.
:::

:::counterexample[자릿수가 되풀이된다고 정수인 것은 아니다]
(2)의 (ii)에서 되풀이되는 자릿수가 $0$이나 $p - 1$이라는 것은 뺄 수 없는 조건입니다. $p = 5$이면 자릿수가 $\overline{1}$인 수는 (3)에 의해 $-\dfrac{1}{4}$이고 정수가 아닙니다. $p = 2$이면 자릿수가 $0$과 $1$뿐이므로 처음부터 한 자릿수만 되풀이되는 수는 $0$과 $-1$뿐입니다.
:::

## 확인 질문

:::check[3진 정수환에서 −10 의 자릿수는?]
$10 = 1 + 0 \cdot 3 + 1 \cdot 3^2$이므로 $10$의 자릿수는 $1, 0, 1, \overline{0}$입니다. (1)을 $h = 0$에 쓰면 $-10$의 자릿수는 $2, 2, 1, \overline{2}$입니다. 처음 세 자리의 부분합 $2 + 6 + 9 = 17$이 $27 - 10$과 같다는 것으로 확인할 수 있습니다.
:::

:::check[2진수체에서 1/2 은 어떻게 쓰는가?]
$\left|\dfrac{1}{2}\right|_2 = 2$이므로 $2$진 정수가 아니고, (3)의 $\dfrac{1}{2}$에 관한 문장도 $p$가 홀수일 때의 것입니다. [[p-adic-expansion|p진 전개]]의 (6)의 꼴로는 $h = -1$이고 자릿수가 $1, 0, 0, \dots$입니다.
:::
