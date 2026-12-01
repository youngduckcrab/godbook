---
title: 야코비 기호
title_en: Jacobi Symbol
aliases: [자코비 기호, Jacobi symbol, 합성수 법의 르장드르 기호]
kind: definition
field: number-theory
msc: ["11A15"]
level: undergrad
summary: 홀수인 자연수 n 과 정수 a 에 대하여 야코비 기호를 n 을 작은 것부터 늘어놓은 소수들의 곱으로 쓴 뒤 각 소수에서의 르장드르 기호를 곱한 값으로 정의하고(n = 1 이면 1), n 이 소수이면 르장드르 기호와 같다는 것, n 의 아무 소인수로나 떼어 낼 수 있다는 것, a 와 n 에 대한 곱셈성, 0 이 되는 조건을 보이며, 기호가 1 이어도 a 가 법 n 의 제곱과 합동이 아닐 수 있음을 보인다.
requires: [legendre-symbol, quadratic-residue, mathematical-induction, legendre-symbol-of-two, fundamental-theorem-of-arithmetic, prime-factorization-exists, finite-product, rearranging-a-finite-product, euclids-lemma, strong-induction, prime-number, divisibility, divisibility-is-transitive, even-and-odd, well-ordering-principle, integer-cancellation, greatest-common-divisor, congruence-modulo-n, congruence-arithmetic]
sources:
  - ref: stein-elementary-number-theory
    loc: 4.1절 Statement of the Quadratic Reciprocity Law, Remark 4.1.10 (p.73). 4.6절 Exercises, 연습문제 4.9 (p.91). Answers and Hints 의 4장 9번 (p.153)
    checked: original
    note: "출처는 Remark 4.1.10(p.73)에서 야코비 기호가 르장드르 기호를 합성수 법으로 넓힌 것이라고만 하고, 정의는 연습문제 4.9(p.91)에 둔다. 출처의 정의는 홀수인 양의 정수 n 을 ∏ p_i^(e_i) 로 소인수분해해 (a/n) = ∏ (a/p_i)^(e_i) 로 정하고, n = 1 인 경우를 따로 말하지 않는다. 이 항목은 지수 e_i 와 곱 기호 대신 산술의 기본정리의 작은 것부터 늘어놓인 소수의 열 p₁ ≤ ⋯ ≤ p_k 로 (a/n) = (a/p₁)⋯(a/p_k) 라 정의하고(같은 소수가 e_i 번 되풀이되므로 출처의 값과 같다), n = 1 이면 1 로 정했다. (3)의 '아무 소인수로나 떼기'는 출처에 없는 정리로, 뒤의 성질을 모두 n 에 대한 강한 귀납으로 증명하는 데 쓴다. (4)와 (5)의 (ii)는 연습문제 4.9(b)의 i((a/n)(b/n) = (ab/n), 'Thus a ↦ (a/n) induces a homomorphism from (Z/nZ)* to {±1}')와 같은 내용이고, 출처는 증명을 연습문제로 둔다. (6)은 연습문제 4.9(a)(p.91, '(a/n) = 1 need not imply that a is a perfect square modulo n' 인 예를 들라)의 답이 되는 예이다. 출처의 답(p.153)은 a = 19, n = 20 을 들고 (19/20) = (19/5)·(19/4) = (−1)(−1) = 1 이라고 적는데(PDF 160쪽 그림으로 확인), 20 은 홀수가 아니어서 정의 밖이고, 4 는 소수가 아니어서 (19/4) 는 르장드르 기호가 아니며, 19 ≡ 4 = 2² (mod 5) 이어서 (19/5) = 1 이다. 이 항목의 (6)은 n = 15, a = 2 로 같은 물음에 답했다. 확인 질문 '$\\left(\\frac{10}{21}\\right)$을 구하고, $10$이 법 $21$의 제곱과 합동인지 판정하라.'도 연습문제 4.9(a)와 같은 대상(야코비 기호와 법 n 의 제곱)을 다룬다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(4x + 1 꼴 소수가 출처에 없다는 것과 연습문제 4.9 답의 (19/5) 오류를 원문으로 대조, (2/15) 재계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
작은 것부터 늘어놓인 소수의 열과 그 곱은 [[fundamental-theorem-of-arithmetic|산술의 기본정리]]의 것이고, 홀수인 소수 $p$에 대한 $\left(\frac{a}{p}\right)$는 [[legendre-symbol|르장드르 기호]]이다. 기호 $\left(\frac{a}{n}\right)$은 분수가 아니라 정수이다.

$n$이 홀수인 자연수이고 $a$가 정수라 하자. $n = 1$이면 $\left(\frac{a}{1}\right) = 1$로 정한다. $n \ge 3$이면 산술의 기본정리의 (1), (2)에 의해 $n = p_1 p_2 \cdots p_k$인 작은 것부터 늘어놓인 소수의 열 $p_1, \dots, p_k$($k \ge 1$)가 하나뿐이고, 각 $p_i$는 홀수인 소수이다(아래 (3)의 (i)). 이때
$$
\left(\frac{a}{n}\right) = \left(\frac{a}{p_1}\right)\left(\frac{a}{p_2}\right) \cdots \left(\frac{a}{p_k}\right)
$$
로 정한다. 오른쪽은 각 항이 르장드르 기호인 길이 $k$의 정수의 열의 [[finite-product|유한 곱]]이다. 이 정수를 $a$와 $n$의 **야코비 기호**(Jacobi symbol)라 한다. 아래 (2)에 의해 $n$이 홀수인 소수이면 이 값은 르장드르 기호와 같으므로 같은 기호를 쓴다.

아래에서 $n$, $m$은 홀수인 자연수이고 $a$, $b$는 정수이다.

1. (값) $\left(\frac{a}{n}\right)$은 $-1$, $0$, $1$ 가운데 하나이다.
2. (소수일 때) $n$이 홀수인 소수이면 야코비 기호 $\left(\frac{a}{n}\right)$은 르장드르 기호 $\left(\frac{a}{n}\right)$과 같다.
3. (소인수로 떼기) $n \ge 3$이라 하자.
   - (i) $n$을 나누는 소수가 있고, $n$을 나누는 소수는 모두 홀수이다.
   - (ii) 소수 $\ell$과 정수 $n''$이 $n = \ell n''$을 만족하면 $n''$은 $n$보다 작은 홀수인 자연수이고
   $$
   \left(\frac{a}{n}\right) = \left(\frac{a}{\ell}\right)\left(\frac{a}{n''}\right)
   $$
   이다.
4. ($n$에 대한 곱셈성) $\left(\frac{a}{mn}\right) = \left(\frac{a}{m}\right)\left(\frac{a}{n}\right)$이다.
5. ($a$에 대한 성질)
   - (i) $a \equiv b \pmod n$이면 $\left(\frac{a}{n}\right) = \left(\frac{b}{n}\right)$이다.
   - (ii) $\left(\frac{ab}{n}\right) = \left(\frac{a}{n}\right)\left(\frac{b}{n}\right)$이다.
   - (iii) $\left(\frac{a}{n}\right) = 0$인 것은 정확히 $a$와 $n$을 모두 나누는 소수가 있을 때이고, 이것은 정확히 $\gcd(a, n) \ne 1$일 때이다.
   - (iv) $\left(\frac{1}{n}\right) = 1$이다. $\left(\frac{a}{n}\right) \ne 0$이면 $\left(\frac{a^2}{n}\right) = 1$이고 $\left(\frac{a^2 b}{n}\right) = \left(\frac{b}{n}\right)$이다.
   - (v) $\left(\frac{a}{n}\right) \ne 0$이고 $x^2 \equiv a \pmod n$인 정수 $x$가 있으면 $\left(\frac{a}{n}\right) = 1$이다.
6. ((v)의 역은 성립하지 않는다) $\left(\frac{2}{15}\right) = 1$이지만 $x^2 \equiv 2 \pmod{15}$인 정수 $x$는 없다.
:::

:::english
Sorted sequences of primes and their products are as in the entry on the fundamental theorem of arithmetic, and for an odd prime $p$, $\left(\frac{a}{p}\right)$ is the Legendre symbol. The symbol $\left(\frac{a}{n}\right)$ is not a fraction but an integer.

Let $n$ be an odd natural number and $a$ an integer. If $n = 1$, set $\left(\frac{a}{1}\right) = 1$. If $n \ge 3$, then by items (1) and (2) of the fundamental theorem of arithmetic there is exactly one sorted sequence of primes $p_1, \dots, p_k$ ($k \ge 1$) with $n = p_1 p_2 \cdots p_k$, and each $p_i$ is an odd prime (item (3)(i) below). In this case set
$$
\left(\frac{a}{n}\right) = \left(\frac{a}{p_1}\right)\left(\frac{a}{p_2}\right) \cdots \left(\frac{a}{p_k}\right),
$$
where the right-hand side is the finite product of the sequence of integers of length $k$ whose terms are Legendre symbols. This integer is called the **Jacobi symbol** of $a$ and $n$. By (2) below, when $n$ is an odd prime this value equals the Legendre symbol, so the same notation is used.

Below, $n$ and $m$ are odd natural numbers and $a$, $b$ are integers.

1. (Values) $\left(\frac{a}{n}\right)$ is one of $-1$, $0$, $1$.
2. (Prime case) If $n$ is an odd prime, the Jacobi symbol $\left(\frac{a}{n}\right)$ equals the Legendre symbol $\left(\frac{a}{n}\right)$.
3. (Splitting off a prime factor) Let $n \ge 3$.
   - (i) Some prime divides $n$, and every prime dividing $n$ is odd.
   - (ii) If a prime $\ell$ and an integer $n''$ satisfy $n = \ell n''$, then $n''$ is an odd natural number smaller than $n$, and
   $$
   \left(\frac{a}{n}\right) = \left(\frac{a}{\ell}\right)\left(\frac{a}{n''}\right).
   $$
4. (Multiplicativity in $n$) $\left(\frac{a}{mn}\right) = \left(\frac{a}{m}\right)\left(\frac{a}{n}\right)$.
5. (Properties in $a$)
   - (i) If $a \equiv b \pmod n$, then $\left(\frac{a}{n}\right) = \left(\frac{b}{n}\right)$.
   - (ii) $\left(\frac{ab}{n}\right) = \left(\frac{a}{n}\right)\left(\frac{b}{n}\right)$.
   - (iii) $\left(\frac{a}{n}\right) = 0$ exactly when some prime divides both $a$ and $n$, and this happens exactly when $\gcd(a, n) \ne 1$.
   - (iv) $\left(\frac{1}{n}\right) = 1$. If $\left(\frac{a}{n}\right) \ne 0$, then $\left(\frac{a^2}{n}\right) = 1$ and $\left(\frac{a^2 b}{n}\right) = \left(\frac{b}{n}\right)$.
   - (v) If $\left(\frac{a}{n}\right) \ne 0$ and there is an integer $x$ with $x^2 \equiv a \pmod n$, then $\left(\frac{a}{n}\right) = 1$.
6. (The converse of (v) fails) $\left(\frac{2}{15}\right) = 1$, but there is no integer $x$ with $x^2 \equiv 2 \pmod{15}$.
:::

## 직관

르장드르 기호는 법이 홀수인 소수일 때만 정의되었습니다. 야코비 기호는 법을 홀수인 자연수 전체로 넓히되, 법을 소수들로 쪼개어 각 소수에서의 르장드르 기호를 곱합니다. 소수의 순서를 작은 것부터로 정해 두면 쪼개는 방법이 하나뿐이어서 값이 하나로 정해집니다.

이렇게 넓히는 까닭은 계산에 있습니다. 다음 항목 [[jacobi-reciprocity|야코비 기호의 상호법칙]]에서 보듯 야코비 기호도 르장드르 기호와 같은 상호법칙을 만족하므로, 윗수에서 인수 $2$만 떼어 내면 나머지를 소인수분해하지 않고 뒤집고 줄이기만 해서 르장드르 기호를 계산할 수 있습니다. 대신 잃는 것도 있습니다. 법이 합성수이면 기호가 $1$이어도 $a$가 법 $n$의 제곱과 합동이라는 보장이 없습니다((6)). 기호가 $-1$이면 (v)에 의해 제곱과 합동이 아니라는 것은 여전히 말할 수 있습니다.

모든 성질은 (3)의 "소인수 하나를 떼어 내기"로 증명합니다. $n$을 나누는 소수 $\ell$ 하나를 떼면 $n'' = n/\ell$은 더 작은 홀수이므로, $n$에 대한 강한 귀납에서 귀납 가정을 $n''$에 쓰고 $\ell$에서는 르장드르 기호의 성질을 씁니다. (3)은 떼어 내는 소수가 가장 작은 소수가 아니어도 되게 진술되어 있어서, 곱 $mn$이나 $a$의 인수처럼 쓰기 편한 소수를 골라 뗄 수 있습니다.

:::remark[(1)–(6)의 증명]
아래에서 "기호의 ($k$)"는 [[legendre-symbol|르장드르 기호]]의 ($k$), "기본정리의 ($k$)"는 [[fundamental-theorem-of-arithmetic|산술의 기본정리]]의 ($k$), "곱의 ($k$)"는 [[finite-product|유한 곱]]의 ($k$)이다. 짝수와 홀수는 [[even-and-odd|짝수와 홀수]]의 것이고 그 항목에서 받아들인 사실에 의해 모든 정수는 짝수이거나 홀수이며 둘 다인 정수는 없다. (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z7)과 (L1)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수의 계산 법칙도 정렬 원리의 진술에서 받아들인 것을 쓴다.

**작은 사실.** (가) 소수 $\ell$이 소수 $p$를 나누면 $\ell = p$이다. $\ell$은 $p$의 양의 약수이고 $\ell \ne 1$이기 때문이다(소수의 정의). (나) 홀수 $c$를 나누는 정수는 홀수이다. $d$가 짝수이고 $c = de$이면 $d = 2s$에서 $c = 2(se)$가 짝수이기 때문이다. (다) $-1$, $0$, $1$ 가운데 하나인 정수끼리의 곱은 $-1$, $0$, $1$ 가운데 하나이고, $0$인 것은 정확히 한 인수가 $0$일 때이다(곱셈의 계산과 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (1)).

**귀납의 틀.** (4), (5)는 $m$이나 $n$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $1$ 이상인 정수 $t$마다 명제 $S_t$를 "$t$가 홀수이면 …이다"로 두고 시작점 $1$, $r = 0$으로 쓴다. 기초 단계는 $t = 1$이다. 귀납 단계에서 $S_1, \dots, S_t$를 가정하고 $S_{t+1}$을 보일 때, $t + 1$이 짝수이면 보일 것이 없고, 홀수이면 $t + 1 \ge 3$이므로 (3)으로 소수 $\ell$을 떼어 낸 $n'' < t + 1$, 곧 $n'' \le t$에 귀납 가정을 쓴다.

**(3)의 (i)** $n \ge 2$이므로 [[prime-factorization-exists|소인수분해의 존재]]와 곱의 (P4)에 의해 $n$을 나누는 소수가 있다. $n$은 홀수이므로 (나)에 의해 $n$을 나누는 소수는 홀수이다. 특히 정의의 $p_i$는 곱의 (P4)에 의해 $n$을 나누므로 홀수인 소수이고, 르장드르 기호 $\left(\frac{a}{p_i}\right)$가 정해진다.

**(1)** $n = 1$이면 값은 $1$이다. $n \ge 3$이면 각 항이 기호의 (1)에 의해 $-1$, $0$, $1$ 가운데 하나이다. 곱의 길이에 대한 [[mathematical-induction|수학적 귀납법]]으로, 이런 항으로 된 열의 곱은 $-1$, $0$, $1$ 가운데 하나이다. 길이 $1$이면 곱은 첫 항이고, 길이 $j$인 곱이 그렇다면 길이 $j + 1$인 곱은 곱의 정의에 의해 (길이 $j$인 곱)$\cdot$(마지막 항)이므로 (다)에 의해 그렇다.

**(2)** $n$이 홀수인 소수이면 길이 $1$인 열 $n$은 작은 것부터 늘어놓인 소수의 열이고 곱이 $n$이다. 기본정리의 (2)에 의해 그런 열은 이것뿐이므로, 정의의 곱은 길이 $1$인 곱, 곧 르장드르 기호 $\left(\frac{a}{n}\right)$ 자신이다.

**(3)의 (ii)** *$n''$.* $n = \ell n''$이고 $n > 0$, $\ell > 0$이므로 $n'' \le 0$이면 (Z2)에 의해 $n \le 0$이 되어 어긋나고, (Z5)와 (Z1)에 의해 $n'' \ge 1$이다. $n'' \mid n$이므로 (나)에 의해 $n''$은 홀수이다. $\ell \ge 2$이므로 (Z3)에 의해 $n = \ell n'' \ge 2n'' = n'' + n'' > n''$이다((Z7), $n'' > 0$).

*$\ell$은 열의 한 항이다.* $p_1, \dots, p_k$를 $n$의 작은 것부터 늘어놓인 소수의 열이라 하자. $\ell \mid n = p_1 \cdots p_k$이므로 [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 어떤 $j$에서 $\ell \mid p_j$이고, (가)에 의해 $\ell = p_j$이다.

*$k = 1$이면.* $n = p_1 = \ell$이므로 $\ell \cdot 1 = \ell n''$이고 정수 곱셈의 소거 법칙의 (2)에 의해 $n'' = 1$이다. 정의에 의해 $\left(\frac{a}{n}\right) = \left(\frac{a}{\ell}\right) = \left(\frac{a}{\ell}\right) \cdot 1 = \left(\frac{a}{\ell}\right)\left(\frac{a}{1}\right)$이다.

*$k \ge 2$이면.* 길이 $k - 1$인 열 $c_1, \dots, c_{k-1}$을 $c_i = p_i$($i < j$), $c_i = p_{i+1}$($j \le i \le k - 1$)로 정한다. $i \le i'$이면 $c_i = p_s$, $c_{i'} = p_{s'}$인 $s \le s'$이 있으므로 $c_i \le c_{i'}$이고, $c$는 작은 것부터 늘어놓인 소수의 열이다. [[rearranging-a-finite-product|유한 곱의 재배열]]의 (1)을 $b = p$, $k = j$에 쓰면 $p_1 \cdots p_k = (c_1 \cdots c_{k-1}) \cdot p_j$이므로 $\ell n'' = n = \ell \cdot (c_1 \cdots c_{k-1})$이고, 소거 법칙의 (2)에 의해 $n'' = c_1 \cdots c_{k-1}$이다. 곱의 (P5)에 의해 $n'' \ge c_1 \ge 3$이므로, 기본정리의 (2)에 의해 $c$는 $n''$의 작은 것부터 늘어놓인 소수의 열이다. 따라서 정의에 의해 $\left(\frac{a}{n''}\right) = \left(\frac{a}{c_1}\right) \cdots \left(\frac{a}{c_{k-1}}\right)$이다. 이제 재배열의 (1)을 정수의 열 $b_i = \left(\frac{a}{p_i}\right)$($1 \le i \le k$)와 $j$에 쓰면, 그 항목의 열 $c$는 $\left(\frac{a}{c_i}\right)$의 열이므로
$$
\left(\frac{a}{n}\right) = b_1 \cdots b_k = \left(\frac{a}{n''}\right) \cdot \left(\frac{a}{\ell}\right)
$$
이다.

**(4)** $n$을 고정하고 $m$에 대한 귀납의 틀로 보인다. $m = 1$이면 $\left(\frac{a}{n}\right) = 1 \cdot \left(\frac{a}{n}\right) = \left(\frac{a}{1}\right)\left(\frac{a}{n}\right)$이다. $m \ge 3$이 홀수이면 (3)의 (i)에 의해 $m = \ell m'$인 소수 $\ell$과 정수 $m'$이 있고, (3)의 (ii)에 의해 $m'$은 $m$보다 작은 홀수인 자연수이며 $\left(\frac{a}{m}\right) = \left(\frac{a}{\ell}\right)\left(\frac{a}{m'}\right)$이다. $mn$은 홀수이고($m = 2s + 1$, $n = 2u + 1$이면 $mn = 2(2su + s + u) + 1$) $mn \ge m \ge 3$이며 $mn = \ell (m' n)$이므로, (3)의 (ii)와 귀납 가정에 의해
$$
\begin{aligned}
\left(\frac{a}{mn}\right) &= \left(\frac{a}{\ell}\right)\left(\frac{a}{m'n}\right) \\
&= \left(\frac{a}{\ell}\right)\left(\frac{a}{m'}\right)\left(\frac{a}{n}\right) \\
&= \left(\frac{a}{m}\right)\left(\frac{a}{n}\right)
\end{aligned}
$$
이다.

**(5)** 각 성질을 $n$에 대한 귀납의 틀로 보인다. $n \ge 3$일 때는 (3)의 (i)로 소수 $\ell$과 $n = \ell n''$을 잡고, (3)의 (ii)로 $\left(\frac{c}{n}\right) = \left(\frac{c}{\ell}\right)\left(\frac{c}{n''}\right)$(모든 정수 $c$)을 쓴다.

*(i)* $n = 1$이면 두 값이 $1$이다. $n \ge 3$이면 $n \mid a - b$이고 $\ell \mid n$, $n'' \mid n$이므로 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $a \equiv b$는 법 $\ell$과 법 $n''$으로도 성립한다([[congruence-modulo-n|합동]]의 정의). 기호의 (2)에 의해 $\left(\frac{a}{\ell}\right) = \left(\frac{b}{\ell}\right)$이고, 귀납 가정에 의해 $\left(\frac{a}{n''}\right) = \left(\frac{b}{n''}\right)$이다.

*(ii)* $n = 1$이면 $1 = 1 \cdot 1$이다. $n \ge 3$이면 기호의 (4)와 귀납 가정에 의해 $\left(\frac{ab}{n}\right) = \left(\frac{a}{\ell}\right)\left(\frac{b}{\ell}\right)\left(\frac{a}{n''}\right)\left(\frac{b}{n''}\right)$이고, 곱의 순서를 바꾸면 $\left(\frac{a}{n}\right)\left(\frac{b}{n}\right)$이다.

*(iii) 첫째 동치.* $n = 1$이면 값은 $1 \ne 0$이고, $1$을 나누는 소수는 없다(소수 $q$가 $1$을 나누면 소수의 진술에 의해 $q \le 1$인데 (Z1)에 의해 $q \ge 2$이다). $n \ge 3$이라 하자. (다)에 의해 $\left(\frac{a}{n}\right) = 0$인 것은 정확히 $\left(\frac{a}{\ell}\right) = 0$이거나 $\left(\frac{a}{n''}\right) = 0$일 때이다. 기호의 (1)에 의해 앞의 것은 $\ell \mid a$와 같고, 귀납 가정에 의해 뒤의 것은 $a$와 $n''$을 모두 나누는 소수가 있다는 것과 같다. 이 둘 가운데 하나가 성립하면 $\ell \mid n$, $n'' \mid n$과 추이성에 의해 $a$와 $n$을 모두 나누는 소수가 있다. 거꾸로 소수 $q$가 $a$와 $n = \ell n''$을 나누면 유클리드 보조정리의 (1)에 의해 $q \mid \ell$이거나 $q \mid n''$이고, 앞의 경우 (가)에 의해 $q = \ell$이어서 $\ell \mid a$이며, 뒤의 경우 $q$는 $a$와 $n''$을 모두 나눈다.

*(iii) 둘째 동치.* $n \ne 0$이므로 $\gcd(a, n)$이 정해진다. 소수 $q$가 $a$와 $n$을 모두 나누면 $q$는 공약수이므로 [[greatest-common-divisor|최대공약수]]의 정의의 2에 의해 $2 \le q \le \gcd(a, n)$이고 $\gcd(a, n) \ne 1$이다. 거꾸로 $g = \gcd(a, n) \ne 1$이면 최대공약수의 (i)에 의해 $g \ge 1$이므로 (Z1)에 의해 $g \ge 2$이고, 소인수분해의 존재와 곱의 (P4)에 의해 $g$를 나누는 소수 $q$가 있다. 정의의 1에 의해 $g$는 $a$와 $n$을 나누므로 추이성에 의해 $q$도 둘을 나눈다.

*(iv)* $n = 1$이면 정의에 의해 $\left(\frac{1}{1}\right) = 1$이다. $n \ge 3$이면 기호의 (5)와 귀납 가정에 의해 $\left(\frac{1}{n}\right) = 1 \cdot 1 = 1$이다. $\left(\frac{a}{n}\right) \ne 0$이면 (1)에 의해 $\left(\frac{a}{n}\right)$은 $1$이거나 $-1$이므로, (ii)에 의해 $\left(\frac{a^2}{n}\right) = \left(\frac{a}{n}\right)\left(\frac{a}{n}\right) = 1$이고 $\left(\frac{a^2 b}{n}\right) = \left(\frac{a^2}{n}\right)\left(\frac{b}{n}\right) = \left(\frac{b}{n}\right)$이다.

*(v)* $n = 1$이면 값은 $1$이다. $n \ge 3$이면 (다)에 의해 $\left(\frac{a}{\ell}\right) \ne 0$이고 $\left(\frac{a}{n''}\right) \ne 0$이다. $x^2 \equiv a$는 (i)에서와 같이 법 $\ell$과 법 $n''$으로도 성립한다. 기호의 (1)에 의해 $\ell \nmid a$이므로 [[quadratic-residue|이차잉여]]의 정의에 의해 $a$는 법 $\ell$의 이차잉여이고 $\left(\frac{a}{\ell}\right) = 1$이다. 귀납 가정에 의해 $\left(\frac{a}{n''}\right) = 1$이므로 $\left(\frac{a}{n}\right) = 1$이다.

**(6)** $3 = 2 \cdot 1 + 1$, $5 = 2 \cdot 2 + 1$은 홀수이고 소수이며(이차잉여의 (8): $2^2 > 3$, $5 = 2 \cdot 2 + 1$, $3^2 > 5$), $15 = 3 \cdot 5$이고 열 $3, 5$는 작은 것부터 늘어놓인 소수의 열이다. $3 = 8 \cdot 0 + 3$, $5 = 8 \cdot 0 + 5$이므로 [[legendre-symbol-of-two|2의 르장드르 기호]]의 (3)에 의해 $\left(\frac{2}{3}\right) = \left(\frac{2}{5}\right) = -1$이고, 정의에 의해 $\left(\frac{2}{15}\right) = (-1)(-1) = 1$이다. $x^2 \equiv 2 \pmod{15}$인 정수 $x$가 있다면 $3 \mid 15$이므로 $x^2 \equiv 2 \pmod 3$이고, $3 \nmid 2$(이차잉여의 (8)의 (i): $2 = 0 \cdot 3 + 2$)이므로 $2$는 법 $3$의 이차잉여가 되어 기호의 (1)에 의해 $\left(\frac{2}{3}\right) = 1$이 된다. 이는 $\left(\frac{2}{3}\right) = -1$에 어긋나므로 그런 $x$는 없다. $\blacksquare$
:::

## 예시와 반례

:::example[법 45에서 7]
$45 = 3 \cdot 3 \cdot 5$이고 열 $3, 3, 5$는 작은 것부터 늘어놓인 소수의 열입니다. 정의에 의해
$$
\left(\frac{7}{45}\right) = \left(\frac{7}{3}\right)\left(\frac{7}{3}\right)\left(\frac{7}{5}\right)
$$
입니다. $7 \equiv 1 \pmod 3$이므로 [[legendre-symbol|르장드르 기호]]의 (2), (5)에 의해 $\left(\frac{7}{3}\right) = 1$이고, $7 \equiv 2 \pmod 5$이고 $5 = 8 \cdot 0 + 5$이므로 [[legendre-symbol-of-two|2의 르장드르 기호]]의 (3)에 의해 $\left(\frac{7}{5}\right) = \left(\frac{2}{5}\right) = -1$입니다. 따라서 $\left(\frac{7}{45}\right) = -1$이고, (v)에 의해 $x^2 \equiv 7 \pmod{45}$인 정수 $x$는 없습니다. 같은 소수 $3$이 두 번 나오면 그 기호도 두 번 곱해집니다.
:::

## 확인 질문

:::check[$\left(\frac{10}{21}\right)$을 구하고, $10$이 법 $21$의 제곱과 합동인지 판정하라.]
$21 = 3 \cdot 7$이고 열 $3, 7$은 작은 것부터 늘어놓인 소수의 열입니다. $10 \equiv 1 \pmod 3$이고 $10 \equiv 3 \pmod 7$이므로 정의와 [[legendre-symbol|르장드르 기호]]의 (2), (5)에 의해 $\left(\frac{10}{21}\right) = \left(\frac{1}{3}\right)\left(\frac{3}{7}\right) = \left(\frac{3}{7}\right)$입니다. [[quadratic-residue|이차잉여]]의 (6)의 (ii)에 의해 법 $7$의 이차잉여는 $1^2, 2^2, 3^2$과 합동인 $1, 4, 2$뿐이므로 $3$은 이차비잉여이고 $\left(\frac{3}{7}\right) = -1$입니다. 따라서 $\left(\frac{10}{21}\right) = -1$이고, (v)에 의해 $x^2 \equiv 10 \pmod{21}$인 정수 $x$는 없습니다.
:::

:::check[$\left(\frac{0}{1}\right)$과 $\left(\frac{0}{3}\right)$을 구하고 (5)의 (iii)과 맞춰 보라.]
정의에 의해 $\left(\frac{0}{1}\right) = 1$입니다. $1$을 나누는 소수는 없고 $\gcd(0, 1) = 1$이므로 (iii)과 맞습니다. 한편 $3$은 홀수인 소수이므로 (2)에 의해 $\left(\frac{0}{3}\right)$은 르장드르 기호이고, $3 \mid 0$이므로 $0$입니다. 소수 $3$이 $0$과 $3$을 모두 나누고 $\gcd(0, 3) = 3 \ne 1$이므로 역시 (iii)과 맞습니다.
:::
