---
title: 야코비 기호의 상호법칙
title_en: Reciprocity for the Jacobi Symbol
aliases: [야코비 상호법칙, Jacobi reciprocity, 야코비 기호의 보충 법칙]
kind: theorem
field: number-theory
msc: ["11A15"]
level: undergrad
summary: 홀수인 자연수 n = 2k + 1 에 대하여 −1 의 야코비 기호가 (−1)ᵏ 이고 2 의 야코비 기호가 n 을 8 로 나눈 나머지로 정해진다는 것, 서로소인 홀수 자연수 a = 2j + 1 과 n 에 대하여 (a/n)(n/a) = (−1)^(jk) 라는 것을, 홀수의 곱이 법 4 와 법 8 에서 어떻게 움직이는지와 르장드르 기호의 상호법칙에서 강한 귀납으로 보인다.
requires: [jacobi-symbol, legendre-symbol, euclids-lemma, legendre-symbol-of-minus-one, legendre-symbol-of-two, quadratic-reciprocity, quadratic-residue, prime-number, prime-power-divisors, strong-induction, divisibility, divisibility-is-transitive, even-and-odd, well-ordering-principle, integer-cancellation, greatest-common-divisor, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, residues-modulo-n, division-theorem]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 4.6절 Exercises, 연습문제 4.9 (b) 의 ii–iv (p.91). 4.1절 Statement of the Quadratic Reciprocity Law, Theorem 4.1.7 (p.72). 4.2절 Euler's Criterion, Example 4.2.4 앞 문단 (p.74)
    checked: original
    note: "(3), (4), (5)는 출처 연습문제 4.9(b)(p.91, PDF 98쪽 그림으로 확인)의 ii '(−1/n) ≡ n (mod 4)', iii '(2/n) = 1 if n ≡ ±1 (mod 8) and −1 otherwise', iv 'Assume a is positive and odd. Then (a/n) = (−1)^(((a−1)/2)·((n−1)/2)) (n/a)' 이다. 출처는 증명을 연습문제로 두고, 답(p.153)의 9번은 (a)의 예만 든다. ii 의 합동은 양변이 ±1 과 n 이라 (−1/n) 이 n 을 4 로 나눈 나머지에 따라 ±1 이라는 뜻이고, 이 항목의 (3)은 그것을 (−1/n) = (−1)^k 로, 출처의 (n − 1)/2 를 n = 2k + 1 의 k 로 썼다. iv 는 a 와 n 이 서로소라는 가정을 두지 않는다(공약수가 있으면 두 기호가 0 이라 등식이 0 = 0 이 된다). 이 항목의 (5)는 출처의 등식의 양변에 (n/a) 를 곱한 꼴이고, 서로소를 가정에 두었다. 출처 Theorem 4.1.7(p.72)은 홀수 소수끼리의 상호법칙과 (−1/p), (2/p) 의 공식이고, 이 항목은 그 세 가지를 홀수인 자연수로 넓힌 것이다. 증명은 출처에 없으며, 이 항목은 야코비 기호의 (3)의 '소인수 하나 떼기'와 강한 귀납으로 증명했다. (1), (2)는 그 귀납 단계에 쓰는 홀수의 곱의 성질이다. 예시 '법 167에서 91'은 출처 Example 4.1.8(p.73)이 (69/389) 를 소인수로 쪼개어 계산하는 것과 같은 물음을 소인수분해 없이 계산한 것이다. 출처 4.2절(p.74)은 Theorem 4.1.7 로 (a/p) 를 구하려면 a 를 인수분해해야 해서 a 와 p 가 클 때 실용적이지 않다고 적고 Corollary 4.2.3 을 그 대안으로 드는데, 이 예시는 같은 물음에 야코비 기호로 답한 것이다. 확인 질문 '$\\left(\\frac{-1}{21}\\right)$을 구하라. $x^2 \\equiv -1 \\pmod{21}$인 정수 $x$가 있는가?'의 뒷부분은 출처 연습문제 4.9(a)(p.91)와 같은 물음(야코비 기호가 1 이어도 법 n 의 제곱이 아닌 예)이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(4x + 1 꼴 소수가 출처에 없다는 것과 연습문제 4.9 답의 (19/5) 오류를 원문으로 대조, (2/15) 재계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
야코비 기호 $\left(\frac{a}{n}\right)$은 [[jacobi-symbol|야코비 기호]]의 것이고, 정수 $(-1)^t$($t \ge 0$)는 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 진술의 것이다. 합동 $x \equiv \pm 1 \pmod 8$은 "$x \equiv 1 \pmod 8$이거나 $x \equiv -1 \pmod 8$"을, $x \equiv \pm 3 \pmod 8$은 "$x \equiv 3 \pmod 8$이거나 $x \equiv -3 \pmod 8$"을 뜻한다.

1. (홀수의 곱과 법 $4$) $x$가 홀수인 자연수이면 $x = 2s + 1$인 정수 $s \ge 0$이 정확히 하나 있고, $x \equiv 1 \pmod 4$인 것은 정확히 $s$가 짝수일 때이며, $x \equiv 3 \pmod 4$인 것은 정확히 $s$가 홀수일 때이다. 홀수인 자연수 $x = 2s + 1$, $y = 2t + 1$($s, t \ge 0$)에 대하여 $xy = 2u + 1$이면 $u = 2st + s + t$이고 $(-1)^u = (-1)^s (-1)^t$이다.
2. (홀수의 곱과 법 $8$) 홀수 $x$는 $x \equiv \pm 1 \pmod 8$, $x \equiv \pm 3 \pmod 8$ 가운데 정확히 하나를 만족한다. 홀수 $x$, $y$에 대하여 $xy \equiv \pm 1 \pmod 8$인 것은 정확히 $x$, $y$가 둘 다 $\pm 1$과 합동이거나 둘 다 $\pm 3$과 합동일 때이다.

아래에서 $n = 2k + 1$, $a = 2j + 1$은 홀수인 자연수이고 $k, j \ge 0$은 (1)의 정수이다.

3. ($-1$의 기호) $\left(\frac{-1}{n}\right) = (-1)^k$이다. 따라서 $\left(\frac{-1}{n}\right) = 1$인 것은 정확히 $n \equiv 1 \pmod 4$일 때이다.
4. ($2$의 기호) $n \equiv \pm 1 \pmod 8$이면 $\left(\frac{2}{n}\right) = 1$이고, $n \equiv \pm 3 \pmod 8$이면 $\left(\frac{2}{n}\right) = -1$이다.
5. (상호법칙) $\gcd(a, n) = 1$이면
   $$
   \left(\frac{a}{n}\right)\left(\frac{n}{a}\right) = (-1)^{jk}
   $$
   이다. 따라서 이때 $a \equiv 1 \pmod 4$이거나 $n \equiv 1 \pmod 4$이면 $\left(\frac{a}{n}\right) = \left(\frac{n}{a}\right)$이고, $a \equiv n \equiv 3 \pmod 4$이면 $\left(\frac{a}{n}\right) = -\left(\frac{n}{a}\right)$이다.
:::

:::english
The Jacobi symbol $\left(\frac{a}{n}\right)$ is as in the entry on the Jacobi symbol, and the integer $(-1)^t$ ($t \ge 0$) is the one in the statement of the entry on the Legendre symbol of $-1$. The congruence $x \equiv \pm 1 \pmod 8$ means "$x \equiv 1 \pmod 8$ or $x \equiv -1 \pmod 8$", and $x \equiv \pm 3 \pmod 8$ means "$x \equiv 3 \pmod 8$ or $x \equiv -3 \pmod 8$".

1. (Products of odd numbers modulo $4$) If $x$ is an odd natural number, there is exactly one integer $s \ge 0$ with $x = 2s + 1$; $x \equiv 1 \pmod 4$ exactly when $s$ is even, and $x \equiv 3 \pmod 4$ exactly when $s$ is odd. For odd natural numbers $x = 2s + 1$, $y = 2t + 1$ ($s, t \ge 0$), if $xy = 2u + 1$ then $u = 2st + s + t$ and $(-1)^u = (-1)^s (-1)^t$.
2. (Products of odd numbers modulo $8$) An odd integer $x$ satisfies exactly one of $x \equiv \pm 1 \pmod 8$ and $x \equiv \pm 3 \pmod 8$. For odd integers $x$, $y$, we have $xy \equiv \pm 1 \pmod 8$ exactly when $x$ and $y$ are both congruent to $\pm 1$ or both congruent to $\pm 3$.

Below, $n = 2k + 1$ and $a = 2j + 1$ are odd natural numbers, where $k, j \ge 0$ are the integers of (1).

3. (The symbol of $-1$) $\left(\frac{-1}{n}\right) = (-1)^k$. Hence $\left(\frac{-1}{n}\right) = 1$ exactly when $n \equiv 1 \pmod 4$.
4. (The symbol of $2$) If $n \equiv \pm 1 \pmod 8$ then $\left(\frac{2}{n}\right) = 1$, and if $n \equiv \pm 3 \pmod 8$ then $\left(\frac{2}{n}\right) = -1$.
5. (Reciprocity) If $\gcd(a, n) = 1$, then
   $$
   \left(\frac{a}{n}\right)\left(\frac{n}{a}\right) = (-1)^{jk}.
   $$
   Hence, in this case, if $a \equiv 1 \pmod 4$ or $n \equiv 1 \pmod 4$ then $\left(\frac{a}{n}\right) = \left(\frac{n}{a}\right)$, and if $a \equiv n \equiv 3 \pmod 4$ then $\left(\frac{a}{n}\right) = -\left(\frac{n}{a}\right)$.
:::

## 직관

르장드르 기호의 세 법칙, 곧 $\left(\frac{-1}{p}\right) = (-1)^m$, $2$의 기호의 법 $8$ 판정, [[quadratic-reciprocity|이차 상호법칙]]이 홀수인 자연수 전체로 그대로 넓어진다는 정리입니다. 야코비 기호는 소인수마다의 르장드르 기호의 곱이므로, 각 소인수에서 성립하는 공식을 곱했을 때 같은 꼴이 남는지가 문제입니다. 그것을 보장하는 것이 (1)과 (2)입니다. 예를 들어 $(-1)^s$는 $x = 2s + 1$을 $4$로 나눈 나머지만 보고 정해지는데, 홀수끼리 곱하면 나머지 $1$, $3$이 부호 $1$, $-1$처럼 곱해지므로 $(-1)^u = (-1)^s(-1)^t$가 됩니다.

이 정리의 쓸모는 계산입니다. 르장드르 기호 $\left(\frac{a}{p}\right)$를 상호법칙으로 계산하려면 윗수 $a$를 소수로 쪼개야 했습니다. 야코비 기호로 보면 $a$가 법과 서로소인 홀수이기만 하면 소인수분해 없이 뒤집을 수 있고, 짝수 인수 $2$만 (4)로 떼어 내면 됩니다. 끝에 나온 값은 $p$가 소수이므로 [[jacobi-symbol|야코비 기호]]의 (2)에 의해 르장드르 기호의 값입니다.

$\gcd(a, n) = 1$이라는 가정은 $\left(\frac{n}{a}\right) \ne 0$이어서 등식이 $\pm 1$ 사이의 것이 되게 하고, 증명에서는 떼어 낸 소인수가 $n$을 나누지 않아 르장드르 상호법칙을 쓸 수 있게 하고, 남은 인수 $a'$도 $n$과 서로소여서 귀납 가정을 쓸 수 있게 하는 데 쓰입니다.

## 증명

:::idea
(1), (2)는 법 $4$, 법 $8$의 나머지의 계산이다. (3), (4)는 $n$에 대한 강한 귀납으로, 야코비 기호의 (3)으로 소수 $\ell$을 떼어 내 $\ell$에는 르장드르 기호의 공식을, 나머지에는 귀납 가정을 쓰고 (1), (2)로 합친다. (5)는 먼저 $a$가 소수 $\ell$일 때를 $n$에 대한 귀납으로 보이고(각 단계에 이차 상호법칙), 그다음 $a$에 대한 귀납으로 일반의 $a$를 보인다.
:::

:::hint
$x = 2s + 1$, $y = 2t + 1$이면 $xy = 4st + 2s + 2t + 1$입니다. $u$를 $s$, $t$로 쓰고 $(-1)^{2st} = 1$을 쓰세요.
:::

:::hint
(5)에서 $a = \ell a'$로 떼면 $\left(\frac{a}{n}\right) = \left(\frac{\ell}{n}\right)\left(\frac{a'}{n}\right)$이고 $\left(\frac{n}{a}\right) = \left(\frac{n}{\ell}\right)\left(\frac{n}{a'}\right)$입니다. 앞의 것과 뒤의 것은 각각 야코비 기호의 몇 번 성질인가요?
:::

:::proof
아래에서 "야코비의 ($k$)"는 [[jacobi-symbol|야코비 기호]]의 ($k$), "기호의 ($k$)"는 [[legendre-symbol|르장드르 기호]]의 ($k$), "−1의 기호의 ($k$)"는 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 ($k$), "$2$의 기호의 ($k$)"는 [[legendre-symbol-of-two|2의 르장드르 기호]]의 ($k$), "상호법칙의 ($k$)"는 [[quadratic-reciprocity|이차 상호법칙]]의 ($k$), "나머지의 ($k$)"는 [[residues-modulo-n|법 n에 대한 나머지]]의 ($k$)이다. 짝수와 홀수는 [[even-and-odd|짝수와 홀수]]의 것이고, 그 항목에서 받아들인 사실에 의해 모든 정수는 짝수이거나 홀수이며 둘 다인 정수는 없다. (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z7)과 (L1)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수의 계산 법칙도 정렬 원리의 진술의 것을 쓴다. 합동의 대칭성·추이성은 [[congruence-is-an-equivalence-relation|합동은 동치관계이다]]의 것이다. $(-1)^t$의 계산에는 −1의 기호의 (1)(지수가 $0$ 이상일 때 $(-1)^i(-1)^t = (-1)^{i+t}$, 짝수 지수이면 $1$)을 쓴다.

**귀납의 틀.** (3), (4)와 아래 (가)는 $n$에 대하여, (5)는 $a$에 대하여 [[strong-induction|강한 귀납법]]을 시작점 $1$, $r = 0$으로 쓴다. 명제는 "$t$가 홀수이면 …"의 꼴이고, 귀납 단계의 $t + 1$이 짝수이면 보일 것이 없으며, 홀수이면 $t + 1 \ge 3$이므로 야코비의 (3)의 (i)로 $t + 1$을 나누는 소수 $\ell$을 잡고 $t + 1 = \ell n''$으로 써서, 야코비의 (3)의 (ii)에 의해 $n''$이 $t + 1$보다 작은 홀수인 자연수, 곧 $n'' \le t$이므로 귀납 가정을 $n''$에 쓴다.

**(1)** $x$가 홀수이면 $x = 2s + 1$인 정수 $s$가 있고, $2s + 1 = 2s' + 1$이면 $2s = 2s'$에서 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $s = s'$이다. $s \le -1$이면 (Z3)과 (Z7)에 의해 $x \le -1$이 되어 $x \ge 1$에 어긋나므로, (Z5)와 (Z1)에 의해 $s \ge 0$이다. $s$가 짝수이면 $s = 2c$이고 $x - 1 = 4c$이므로 $x \equiv 1 \pmod 4$이다. $s$가 홀수이면 $s = 2c + 1$이고 $x - 3 = 4c$이므로 $x \equiv 3 \pmod 4$이다. $0 \le 1, 3 \le 3$이고 $1 \ne 3$이므로 나머지의 (1)의 유일성에 의해 두 합동은 함께 성립하지 않고, 따라서 $x \equiv 1$이면 $s$는 홀수가 아니어서 짝수이고, $x \equiv 3$이면 $s$는 짝수가 아니어서 홀수이다.

$xy = (2s + 1)(2t + 1) = 2(2st + s + t) + 1$이므로 $2u = 2(2st + s + t)$이고 소거 법칙의 (2)에 의해 $u = 2st + s + t$이다. $s, t \ge 0$이므로 $2st \ge 0$이고 짝수이며, −1의 기호의 (1)에 의해 $(-1)^u = (-1)^{2st}(-1)^{s+t} = (-1)^s(-1)^t$이다.

**(2)** 홀수 $x$를 $8$로 나눈 나머지 $e$는 [[division-theorem|나눗셈 정리]]의 뜻으로 $x = 8c + e$, $0 \le e \le 7$이고, $e$가 짝수이면 $x = 2(4c + f)$($e = 2f$)가 짝수가 되므로 $e \in \{1, 3, 5, 7\}$이다. $7 \equiv -1$, $5 \equiv -3 \pmod 8$이므로, 나머지의 (2)에 의해 $x \equiv \pm 1$인 것은 정확히 $e \in \{1, 7\}$일 때이고 $x \equiv \pm 3$인 것은 정확히 $e \in \{3, 5\}$일 때이다. $e$는 하나뿐이므로 진술의 첫 문장이 나온다.

$x$, $y$의 나머지를 $e$, $f$라 하면 [[congruence-arithmetic|합동의 계산]]의 (2)에 의해 $xy \equiv ef \pmod 8$이다. $e, f \in \{1, 3, 5, 7\}$의 곱을 $8$로 나눈 나머지는
$$
\begin{aligned}
&1 \cdot 1 = 1, \ 7 \cdot 7 = 49 \equiv 1, \ 1 \cdot 7 = 7, \\
&3 \cdot 3 = 9 \equiv 1, \ 5 \cdot 5 = 25 \equiv 1, \\
&3 \cdot 5 = 15 \equiv 7, \\
&1 \cdot 3 = 3, \ 1 \cdot 5 = 5, \\
&7 \cdot 3 = 21 \equiv 5, \ 7 \cdot 5 = 35 \equiv 3
\end{aligned}
$$
이다(곱셈의 교환법칙으로 나머지 순서쌍도 이 가운데 하나와 같다). 처음 세 줄에서 $e$, $f$가 둘 다 $\{1, 7\}$에 있거나 둘 다 $\{3, 5\}$에 있으면 $ef$의 나머지는 $\{1, 7\}$에 있고, 마지막 두 줄에서 하나는 $\{1, 7\}$, 다른 하나는 $\{3, 5\}$에 있으면 $\{3, 5\}$에 있다. 첫 문장의 "정확히 하나"에 의해 둘째 문장의 "정확히"가 나온다.

**(3)** $n$에 대한 귀납이다. $n = 1$이면 $k = 0$이고 야코비 기호의 정의에 의해 $\left(\frac{-1}{1}\right) = 1 = (-1)^0$이다. $n \ge 3$이면 귀납의 틀대로 $n = \ell n''$으로 쓰고, $\ell = 2s + 1$, $n'' = 2t + 1$($s, t \ge 0$)이라 하자. 야코비의 (3)의 (ii), −1의 기호의 (2)와 귀납 가정에 의해 $\left(\frac{-1}{n}\right) = \left(\frac{-1}{\ell}\right)\left(\frac{-1}{n''}\right) = (-1)^s(-1)^t$이고, $n = \ell n'' = 2k + 1$이므로 (1)에 의해 이것은 $(-1)^k$이다. 둘째 문장은 −1의 기호의 (1)과 (1)에 의해 $(-1)^k = 1$, $k$가 짝수, $n \equiv 1 \pmod 4$가 서로 같은 조건이라는 데서 나온다.

**(4)** $n$에 대한 귀납이다. $n = 1$이면 $\left(\frac{2}{1}\right) = 1$이고 $1 \equiv 1 \pmod 8$이며 (2)에 의해 $1 \not\equiv \pm 3$이므로 진술이 맞다. $n \ge 3$이면 $n = \ell n''$으로 쓴다. 야코비의 (3)의 (ii)에 의해 $\left(\frac{2}{n}\right) = \left(\frac{2}{\ell}\right)\left(\frac{2}{n''}\right)$이다. $2$의 기호의 (3)과 (2)에 의해 $\left(\frac{2}{\ell}\right)$은 $\ell \equiv \pm 1$이면 $1$, $\ell \equiv \pm 3$이면 $-1$이고, 귀납 가정에 의해 $\left(\frac{2}{n''}\right)$도 $n''$에 대하여 그렇다. (2)에 의해 $\ell$, $n''$이 둘 다 $\pm 1$과 합동이거나 둘 다 $\pm 3$과 합동이면 곱은 $1$이고 $n \equiv \pm 1$이며, 하나씩이면 곱은 $-1$이고 $n \equiv \pm 3$이다. 어느 경우든 진술이 맞다.

**(가) $a$가 소수일 때.** 홀수인 소수 $\ell = 2s + 1$과 $\ell \nmid n$인 홀수인 자연수 $n = 2k + 1$에 대하여 $\left(\frac{\ell}{n}\right)\left(\frac{n}{\ell}\right) = (-1)^{sk}$임을 $n$에 대한 귀납으로 보인다. $n = 1$이면 두 기호가 $1$이고($\left(\frac{1}{\ell}\right) = 1$은 기호의 (5)) $k = 0$이다. $n \ge 3$이면 $n = q n''$으로 쓰고($q$는 소수), $q = 2r + 1$, $n'' = 2t + 1$이라 하자. $q = \ell$이면 $\ell \mid n$이 되므로 $q \ne \ell$이고, $n'' \mid n$이므로 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $\ell \nmid n''$이다. 야코비의 (3)의 (ii)에 의해 $\left(\frac{\ell}{n}\right) = \left(\frac{\ell}{q}\right)\left(\frac{\ell}{n''}\right)$이고, 야코비의 (2)에 의해 $\left(\frac{n}{\ell}\right)$은 르장드르 기호이므로 기호의 (4)에 의해 $\left(\frac{n}{\ell}\right) = \left(\frac{q}{\ell}\right)\left(\frac{n''}{\ell}\right)$이다. 상호법칙의 (3)(서로 다른 홀수인 소수 $\ell$, $q$)과 귀납 가정에 의해
$$
\begin{aligned}
&\left(\frac{\ell}{n}\right)\left(\frac{n}{\ell}\right) \\
&\quad = \left(\frac{\ell}{q}\right)\left(\frac{q}{\ell}\right) \\
&\qquad \cdot \left(\frac{\ell}{n''}\right)\left(\frac{n''}{\ell}\right) \\
&\quad = (-1)^{sr}(-1)^{st} \\
&\quad = (-1)^{s(r + t)}
\end{aligned}
$$
이다(야코비의 (2)에 의해 $\left(\frac{\ell}{q}\right)$, $\left(\frac{q}{\ell}\right)$은 르장드르 기호이다). (1)에 의해 $k = 2rt + r + t$이므로 $sk = 2(srt) + s(r + t)$이고, $2(srt) \ge 0$은 짝수이므로 $(-1)^{sk} = (-1)^{s(r + t)}$이다.

**(5)** $n$을 고정하고 $a$에 대한 귀납으로 "$\gcd(a, n) = 1$이면 등식이 성립한다"를 보인다. $a = 1$이면 $j = 0$이고 야코비의 (5)의 (iv)와 정의에 의해 $\left(\frac{1}{n}\right)\left(\frac{n}{1}\right) = 1 \cdot 1 = (-1)^0$이다. $a \ge 3$이면 귀납의 틀대로 $a = \ell a'$으로 쓰고($\ell$은 홀수인 소수), $\ell = 2s + 1$, $a' = 2t + 1$이라 하자.

$\ell \mid n$이면 $\ell$은 $a$와 $n$의 공약수이므로 [[greatest-common-divisor|최대공약수]]의 정의의 2에 의해 $\ell \le 1$이 되어 (Z1)에 의한 $\ell \ge 2$와 어긋난다. 따라서 $\ell \nmid n$이다. 또 $a'$과 $n$의 공약수는 추이성에 의해 $a$와 $n$의 공약수이므로 $1$ 이하이고, $1$은 공약수이므로 $\gcd(a', n) = 1$이다. 야코비의 (5)의 (ii)와 (3)의 (ii)에 의해
$$
\begin{aligned}
&\left(\frac{a}{n}\right)\left(\frac{n}{a}\right) \\
&\quad = \left(\frac{\ell}{n}\right)\left(\frac{a'}{n}\right) \\
&\qquad \cdot \left(\frac{n}{\ell}\right)\left(\frac{n}{a'}\right) \\
&\quad = (-1)^{sk}(-1)^{tk} \\
&\quad = (-1)^{(s + t)k}
\end{aligned}
$$
이다(가운데 등식은 (가)와 귀납 가정). (1)에 의해 $j = 2st + s + t$이므로 $jk = 2(stk) + (s + t)k$이고, $(-1)^{jk} = (-1)^{(s + t)k}$이다.

마지막 문장: 야코비의 (5)의 (iii)에 의해 $\left(\frac{n}{a}\right) \ne 0$이므로 $\left(\frac{n}{a}\right)$은 $\pm 1$이고 $\left(\frac{n}{a}\right)\left(\frac{n}{a}\right) = 1$이다. 등식의 양변에 $\left(\frac{n}{a}\right)$을 곱하면 $\left(\frac{a}{n}\right) = (-1)^{jk}\left(\frac{n}{a}\right)$이다. (1)에 의해 $a \equiv 1$이면 $j$가, $n \equiv 1 \pmod 4$이면 $k$가 짝수이고, 그러면 $jk$가 짝수이므로 $(-1)^{jk} = 1$이다. $a \equiv n \equiv 3 \pmod 4$이면 (1)에 의해 $j = 2c + 1$, $k = 2d + 1$이고 $jk = 2(2cd + c + d) + 1$은 홀수이므로 $(-1)^{jk} = -1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 167에서 91]
$\left(\frac{91}{167}\right)$을 소인수분해 없이 구합니다. 먼저 $\gcd(91, 167) = 1$입니다. $91 = 7 \cdot 13$이고 $7$, $13$은 소수이므로($7 = 2 \cdot 3 + 1$, $3^2 > 7$; $13 = 2 \cdot 6 + 1 = 3 \cdot 4 + 1$, $4^2 > 13$; 이차잉여의 (8)) $91$을 나누는 소수는 [[euclids-lemma|유클리드 보조정리]]에 의해 $7$이나 $13$을 나누어 그 자신과 같고, $167 = 7 \cdot 23 + 6 = 13 \cdot 12 + 11$이므로 [[quadratic-residue|이차잉여]]의 (8)의 (i)에 의해 둘 다 $167$을 나누지 않습니다. 따라서 $91$과 $167$을 모두 나누는 소수가 없고, [[jacobi-symbol|야코비 기호]]의 (5)의 (iii)의 둘째 동치에 의해 $\gcd(91, 167) = 1$입니다. $91 = 4 \cdot 22 + 3$, $167 = 4 \cdot 41 + 3$이므로 (5)에 의해 $\left(\frac{91}{167}\right) = -\left(\frac{167}{91}\right)$이고, [[jacobi-symbol|야코비 기호]]의 (5)의 (i)에 의해 $\left(\frac{167}{91}\right) = \left(\frac{76}{91}\right)$입니다. $76 = 2^2 \cdot 19$이고 $91 = 8 \cdot 11 + 3$이므로 (4)에 의해 $\left(\frac{2}{91}\right) = -1 \ne 0$이고, 야코비 기호의 (5)의 (iv)에 의해 $\left(\frac{76}{91}\right) = \left(\frac{19}{91}\right)$입니다. $19$는 소수이고($19 = 2 \cdot 9 + 1 = 3 \cdot 6 + 1 = 4 \cdot 4 + 3$, $5^2 > 19$이므로 이차잉여의 (8)) $91 = 19 \cdot 4 + 15$, $15 = 0 \cdot 19 + 15$이므로 $19$는 $91$과 $15$를 나누지 않아, 앞에서와 같이 $\gcd(19, 91) = \gcd(15, 19) = 1$입니다. $19 \equiv 91 \equiv 3 \pmod 4$이므로 $\left(\frac{19}{91}\right) = -\left(\frac{91}{19}\right) = -\left(\frac{15}{19}\right)$이고, 다시 $15 \equiv 19 \equiv 3 \pmod 4$이므로 $\left(\frac{15}{19}\right) = -\left(\frac{19}{15}\right) = -\left(\frac{4}{15}\right)$입니다. $15 = 8 \cdot 1 + 7$이므로 (4)에 의해 $\left(\frac{2}{15}\right) = 1 \ne 0$이고, 야코비 기호의 (5)의 (iv)에 의해 $\left(\frac{4}{15}\right) = \left(\frac{2^2 \cdot 1}{15}\right) = \left(\frac{1}{15}\right) = 1$이므로 $\left(\frac{15}{19}\right) = -1$입니다. 따라서 $\left(\frac{19}{91}\right) = 1$, $\left(\frac{91}{167}\right) = -1$이고, 야코비 기호의 (5)의 (v)에 의해 $x^2 \equiv 91 \pmod{167}$인 정수 $x$는 없습니다. 중간의 $91$, $15$는 소수가 아니지만 뒤집기는 그대로 됩니다.
:::

:::counterexample[공약수가 있는 3과 15]
(5)의 가정 $\gcd(a, n) = 1$을 빼면 등식이 성립하지 않을 수 있습니다. $a = 3$, $n = 15$이면 $3$이 둘을 모두 나누므로 [[jacobi-symbol|야코비 기호]]의 (5)의 (iii)에 의해 $\left(\frac{3}{15}\right) = \left(\frac{15}{3}\right) = 0$이고, 곱 $0$은 $(-1)^{1 \cdot 7} = -1$과 다릅니다.
:::

## 확인 질문

:::check[$\left(\frac{2}{35}\right)$을 (4)로 구하고, 정의로도 구해 맞춰 보라.]
$35 = 8 \cdot 4 + 3$이므로 (4)에 의해 $\left(\frac{2}{35}\right) = -1$입니다. 정의로는 $35 = 5 \cdot 7$이므로 $\left(\frac{2}{35}\right) = \left(\frac{2}{5}\right)\left(\frac{2}{7}\right)$이고, $5 = 8 \cdot 0 + 5$, $7 = 8 \cdot 0 + 7$이므로 [[legendre-symbol-of-two|2의 르장드르 기호]]의 (3)에 의해 $(-1) \cdot 1 = -1$입니다.
:::

:::check[$\left(\frac{-1}{21}\right)$을 구하라. $x^2 \equiv -1 \pmod{21}$인 정수 $x$가 있는가?]
$21 = 2 \cdot 10 + 1$이므로 (3)에 의해 $\left(\frac{-1}{21}\right) = (-1)^{10} = 1$입니다. 그러나 그런 $x$는 없습니다. $x^2 \equiv -1 \pmod{21}$이면 $3 \mid 21$이므로 $x^2 \equiv -1 \pmod 3$이고, $3 = 4 \cdot 0 + 3$이므로 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)의 마지막 문장에 어긋납니다. 기호가 $1$이어도 제곱과 합동이라는 보장이 없는 예입니다.
:::
