---
title: 이산로그의 예
title_en: Examples of Discrete Logarithms
aliases: [법 11의 이산로그, 법 26의 세제곱 잉여, examples of discrete logarithms]
kind: proposition
field: number-theory
msc: ["11A07", "11A15"]
level: undergrad
summary: 법 11에서 2는 원시근이고 1부터 10까지의 밑이 2인 이산로그는 0, 1, 8, 2, 4, 9, 7, 3, 6, 5의 동치류이다. 이 표로 x⁴ ≡ 5와 x³ ≡ 7 (mod 11)을 풀고, 밑을 6으로 바꾸면 값이 달라짐을 본다. 법 26에서 7은 원시근이고, 0 이상 25 이하의 세제곱 잉여는 1, 5, 21, 25의 넷이며 x³ ≡ 5 (mod 26)의 해는 7, 11, 21이다.
requires: [even-and-odd, prime-number, well-ordering-principle, divisibility, greatest-common-divisor, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, residues-modulo-n, coprime-to-modulus, euler-phi-function, prime-power-divisors, order-of-a-power, order-modulo-n, primitive-root-modulo-n, number-of-primitive-roots, linear-congruence-solution-count, unique-kth-roots-modulo-n, discrete-logarithm, power-residue-criterion]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "2.5절 The Structure of (Z/pZ)*, SAGE Example 2.5.2, p.40; 2.5.2절, Example 2.5.9, p.43; 3.2.1절 The Discrete Log Problem, 법 23 의 예, p.53; 3.5절 Exercises, 연습문제 3.4, pp.67–68, 연습문제 3.5, p.68; 4.2절 Euler's Criterion, Example 4.2.4, pp.74–75"
    checked: original
    note: "출처 SAGE Example 2.5.2(p.40)는 20 보다 작은 소수의 가장 작은 원시근을 내고 법 11 에서 2 를 낸다. (1)은 같은 대상(법 11 의 원시근 2)이다. (1)과 (4)에서 거듭제곱을 차례로 늘어놓아 원시근임을 확인하는 것은 출처 Example 2.5.9(p.43, 법 13 에서 2 의 거듭제곱)와 같은 발상이고, 그 표에서 이산로그를 읽는 것은 출처 3.2.1절(p.53)이 법 23 에서 5 의 거듭제곱을 차례로 구해 5¹² ≡ 18 을 얻는 것, 연습문제 3.4(p = 3793, g = 7)와 3.5(p = 97, g = 5, gⁿ ≡ 3, gᵐ ≡ 7 의 n, m 을 무식하게 구하라)와 같은 발상이다. 출처 Example 4.2.4(pp.74–75)는 같은 법 11 에서 제곱 잉여 {1, 3, 4, 5, 9} 와 a⁵ 의 값을 늘어놓고, 그 표의 3⁵ = 1 은 반례 '원시근이 아닌 밑 3'의 3⁵ ≡ 1 (mod 11) 과 같다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(일차 합동식의 해의 개수가 출처에 없다는 것을 출처 2.1.1·2.3절 검색으로 대조). 독립 검토 없음"
added: 2026-12-01
---

:::statement
이산로그 $\log_g$와 법 $N$의 동치류 $[k]_N$은 [[discrete-logarithm|이산로그]]의 것이고, 법 $n$의 $k$제곱 잉여는 [[power-residue-criterion|거듭제곱 잉여 판정법]]의 것이다. $\varphi$는 [[euler-phi-function|오일러 피 함수]], $\operatorname{ord}_n$은 [[order-modulo-n|법 n에서의 위수]], 원시근은 [[primitive-root-modulo-n|법 n의 원시근]]의 것이다.

1. (법 $11$, 밑 $2$) $1 \le x \le 10$인 모든 정수 $x$는 $11$과 서로소이고 $\varphi(11) = 10$이다. $2$는 법 $11$의 원시근이고, $x = 1, 2, \dots, 10$의 밑이 $2$인 이산로그는 차례로
   $$
   \begin{aligned}
   &[0]_{10},\ [1]_{10},\ [8]_{10},\ [2]_{10},\ [4]_{10}, \\
   &[9]_{10},\ [7]_{10},\ [3]_{10},\ [6]_{10},\ [5]_{10}
   \end{aligned}
   $$
   이다.
2. (지수의 합동식으로 풀기) 정수 $x$가 $x^4 \equiv 5 \pmod{11}$을 만족하는 것은 정확히 $x \equiv 2$이거나 $x \equiv 9 \pmod{11}$일 때이다. 정수 $x$가 $x^3 \equiv 7 \pmod{11}$을 만족하는 것은 정확히 $x \equiv 6 \pmod{11}$일 때이다.
3. (밑 바꾸기) $6$도 법 $11$의 원시근이고, $\log_6 2 = [9]_{10}$이다. 한편 $\log_2 2 = [1]_{10}$이다.
4. (법 $26$, 밑 $7$) $\varphi(26) = 12$이고 $7$은 법 $26$의 원시근이다. $k = 0, 1, \dots, 11$에서 $7^k$를 $26$으로 나눈 나머지는 차례로 $1, 7, 23, 5, 9, 11, 25, 19, 3, 21, 17, 15$이다.
5. (법 $26$의 세제곱 잉여) $0 \le a \le 25$인 정수 $a$ 가운데 법 $26$의 $3$제곱 잉여는 정확히 $1, 5, 21, 25$이다. 정수 $x$가 $x^3 \equiv 5 \pmod{26}$을 만족하는 것은 정확히 $x$가 $7$, $11$, $21$ 가운데 하나와 법 $26$으로 합동일 때이다.
:::

:::english
The discrete logarithm $\log_g$ and the classes $[k]_N$ modulo $N$ are those of the entry on the discrete logarithm, and $k$-th power residues modulo $n$ are those of the entry on the criterion for power residues. The function $\varphi$ is Euler's phi function, $\operatorname{ord}_n$ is the order modulo $n$, and primitive roots are those of the entry on primitive roots modulo $n$.

1. (Modulus $11$, base $2$) Every integer $x$ with $1 \le x \le 10$ is coprime to $11$, and $\varphi(11) = 10$. The integer $2$ is a primitive root modulo $11$, and the discrete logarithms to the base $2$ of $x = 1, 2, \dots, 10$ are, in order,
   $$
   \begin{aligned}
   &[0]_{10},\ [1]_{10},\ [8]_{10},\ [2]_{10},\ [4]_{10}, \\
   &[9]_{10},\ [7]_{10},\ [3]_{10},\ [6]_{10},\ [5]_{10}.
   \end{aligned}
   $$
2. (Solving through a congruence in the exponent) An integer $x$ satisfies $x^4 \equiv 5 \pmod{11}$ exactly when $x \equiv 2$ or $x \equiv 9 \pmod{11}$. An integer $x$ satisfies $x^3 \equiv 7 \pmod{11}$ exactly when $x \equiv 6 \pmod{11}$.
3. (Changing the base) The integer $6$ is also a primitive root modulo $11$, and $\log_6 2 = [9]_{10}$, whereas $\log_2 2 = [1]_{10}$.
4. (Modulus $26$, base $7$) $\varphi(26) = 12$ and $7$ is a primitive root modulo $26$. For $k = 0, 1, \dots, 11$ the remainders of $7^k$ on division by $26$ are, in order, $1, 7, 23, 5, 9, 11, 25, 19, 3, 21, 17, 15$.
5. (Cubic residues modulo $26$) Among the integers $a$ with $0 \le a \le 25$, the $3$rd power residues modulo $26$ are exactly $1, 5, 21, 25$. An integer $x$ satisfies $x^3 \equiv 5 \pmod{26}$ exactly when $x$ is congruent modulo $26$ to one of $7$, $11$, $21$.
:::

## 직관

이산로그의 표가 있으면 곱셈은 지수의 덧셈이 되고 $k$제곱은 지수의 $k$배가 되므로, $x^k \equiv a$처럼 거듭제곱이 들어간 합동식이 지수에 대한 일차 합동식 $ky \equiv t \pmod{\varphi(n)}$으로 바뀝니다((2), (5)). 일차 합동식은 [[linear-congruence-solution-count|일차 합동식의 해의 개수]]로 풀고 셀 수 있습니다. 실수의 로그가 곱셈을 덧셈으로 바꾸는 것과 같은 생각입니다.

표를 만드는 일은 원시근의 거듭제곱을 차례로 늘어놓는 것뿐이지만, $\varphi(n)$이 크면 늘어놓을 거듭제곱이 많아집니다. 이 항목의 두 법은 손으로 다 늘어놓을 수 있는 크기입니다. 이산로그의 값은 밑에 따라 달라질 수 있습니다((3)). 법 $11$에서 $2$의 밑이 $2$인 이산로그는 $[1]_{10}$이지만, 밑이 $6$이면 $[9]_{10}$입니다.

## 증명

:::idea
거듭제곱을 차례로 늘어놓아 위수와 $\varphi(n)$을 함께 얻고, 그 표에서 이산로그를 읽는다. 합동식은 해를 $g^y$로 쓰고 지수의 일차 합동식으로 바꾼다.
:::

:::hint
$x^4 \equiv 5$이면 $x$는 $11$과 서로소이므로 $x \equiv 2^y$($0 \le y \le 9$)이고, $2^{4y} \equiv 2^4$는 $4y \equiv 4 \pmod{10}$과 같다.
:::

:::proof
아래에서 "위수의 ($k$)"는 [[order-modulo-n|법 n에서의 위수]]의 ($k$), "원시근의 ($k$)"는 [[primitive-root-modulo-n|법 n의 원시근]]의 ($k$), "이산로그의 ($k$)"는 [[discrete-logarithm|이산로그]]의 ($k$), "거듭제곱의 ($k$)"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 ($k$), "해의 개수의 ($k$)"는 [[linear-congruence-solution-count|일차 합동식의 해의 개수]]의 ($k$)이다. 합동의 반사성·대칭성·추이성은 [[congruence-is-an-equivalence-relation|합동은 동치관계이다]]의 것이고, 정수끼리의 합·차·곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실이다. 거듭제곱을 차례로 구할 때 각 단계는 거듭제곱의 (1)의 (i) $g^{k+1} = g^k \cdot g$와 [[congruence-arithmetic|합동의 계산]]의 (2)이다.

**(1)** $2$의 거듭제곱을 $11$로 나눈 나머지는
$$
\begin{aligned}
&2^0 \equiv 1,\ 2^1 \equiv 2,\ 2^2 \equiv 4,\ 2^3 \equiv 8, \\
&2^4 \equiv 5,\ 2^5 \equiv 10,\ 2^6 \equiv 9,\ 2^7 \equiv 7, \\
&2^8 \equiv 3,\ 2^9 \equiv 6,\ 2^{10} \equiv 1
\end{aligned}
$$
이다($16 = 11 + 5$, $20 = 11 + 9$, $18 = 11 + 7$, $14 = 11 + 3$, $12 = 11 + 1$). $2^{10} - 1 = 11q$인 정수 $q$가 있으므로 $1 = 2 \cdot 2^9 - 11q$이고, $2$와 $11$의 양의 공약수는 $1$을 나누므로 [[prime-number|소수]]의 진술에 의해 $1$이어서 $\gcd(2, 11) = 1$이다. $1 \le x \le 10$인 정수 $x$는 위 표에서 어떤 $2^k$($0 \le k \le 9$)와 합동이므로, 위수의 (6)과 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 1에 의해 $\gcd(x, 11) = 1$이다. [[euler-phi-function|오일러 피 함수]]의 (3)에 의해 $11 \notin P_{11}$이므로 $P_{11} = \{1, \dots, 10\}$이고 $\varphi(11) = 10$이다.

$1 \le k \le 9$에서 나머지 $2, 4, \dots, 6$은 $1$이 아니고 $0$ 이상 $10$ 이하이므로, 법과 서로소인 수의 성질의 5에 의해 $2^k \not\equiv 1 \pmod{11}$이다. 따라서 $2^m \equiv 1$인 모든 자연수 $m$은 $10$ 이상이고, 위수의 (1)의 거꾸로 문장에 의해 $\operatorname{ord}_{11}(2) = 10 = \varphi(11)$이다. $2$는 법 $11$의 원시근이다. 표에서 $x \equiv 2^k$($0 \le k \le 9$)인 $k$를 읽으면 이산로그의 (2)에 의해 $\log_2 x = [k]_{10}$이고, 이것이 진술의 목록이다.

**(2)** 넷제곱. $x^4 \equiv 5 \pmod{11}$이라 하자. (1)에 의해 $\gcd(5, 11) = 1$이므로 법과 서로소인 수의 성질의 1과 [[unique-kth-roots-modulo-n|지수가 φ(n)과 서로소인 거듭제곱근]]의 (1)에 의해 $\gcd(x, 11) = 1$이다. 원시근의 (3)의 (ii)에 의해 $x \equiv 2^y \pmod{11}$이고 $0 \le y \le 9$인 정수 $y$가 있다. 합동의 계산의 (5)와 거듭제곱의 (1)의 (iii)에 의해 $x^4 \equiv 2^{4y}$이고, $2^4 \equiv 5 \equiv x^4$이므로 대칭성과 추이성에 의해 $2^{4y} \equiv 2^4 \pmod{11}$이다. 위수의 (3)에 의해 $4y \equiv 4 \pmod{10}$이다.

$4$와 $10$의 공약수는 $10 - 2 \cdot 4 = 2$를 나누므로 $2$ 이하이고 $2 \mid 4$, $2 \mid 10$이므로 $\gcd(4, 10) = 2$이다. $10 = 2 \cdot 5$, $4 = 2 \cdot 2$이므로 해의 개수의 (2)에 의해 $4y \equiv 4 \pmod{10}$은 $2y \equiv 2 \pmod 5$와 같고, $y = 1$이 그 해이므로 해의 개수의 (3)에 의해 $y \equiv 1 \pmod 5$이다. $0 \le y \le 9$에서 해의 개수의 (4)에 의해 그런 $y$는 $1$과 $6$의 둘이다. 따라서 $x \equiv 2^1 = 2$이거나 $x \equiv 2^6 \equiv 9 \pmod{11}$이다.

거꾸로 $x \equiv 2$이면 합동의 계산의 (5)에 의해 $x^4 \equiv 2^4 \equiv 5$이고, $x \equiv 9 \equiv -2$이면 $x^4 \equiv (-2)^4 = 16 \equiv 5 \pmod{11}$이다.

세제곱. $x^3 \equiv 7 \pmod{11}$이면 같은 방법으로 $\gcd(x, 11) = 1$이고 $x \equiv 2^y$($0 \le y \le 9$)이며, $2^7 \equiv 7$이므로 $2^{3y} \equiv 2^7$이고 위수의 (3)에 의해 $3y \equiv 7 \pmod{10}$이다. $10 - 3 \cdot 3 = 1$이므로 $\gcd(3, 10) = 1$이고, $3 \cdot 9 - 7 = 20$이므로 $y = 9$가 해이다. 해의 개수의 (5)와 (4)에 의해 $0 \le y \le 9$에서 해는 $9$ 하나뿐이고, $x \equiv 2^9 \equiv 6 \pmod{11}$이다. 거꾸로 $x \equiv 6$이면 $x^3 \equiv 6^3 = 216 = 11 \cdot 19 + 7$이므로 $x^3 \equiv 7 \pmod{11}$이다.

**(3)** $\gcd(9, 10) = 1$이므로([[greatest-common-divisor|최대공약수]]: 공약수는 $10 - 9 = 1$을 나눈다) [[number-of-primitive-roots|원시근의 개수]]의 (2)에 의해 $2^9$는 법 $11$의 원시근이다. $2^9 \equiv 6 \pmod{11}$이므로 원시근의 (4)에 의해 $6$도 법 $11$의 원시근이다. 합동의 계산의 (5)와 거듭제곱의 (1)의 (iii)에 의해 $6^9 \equiv (2^9)^9 = 2^{81} \pmod{11}$이고, $81 - 1 = 80 = 10 \cdot 8$이므로 위수의 (3)에 의해 $2^{81} \equiv 2^1 = 2$이다. 추이성에 의해 $6^9 \equiv 2 \pmod{11}$이고, 이산로그의 (1)에 의해 $\log_6 2 = [9]_{10}$이다. $2^1 = 2$이므로 이산로그의 (1)에 의해 $\log_2 2 = [1]_{10}$이다.

**(4)** $7$의 거듭제곱을 $26$으로 나눈 나머지는 진술의 열이고, $7^{12} \equiv 1$이다($49 = 26 + 23$, $161 = 156 + 5$, $35 = 26 + 9$, $63 = 52 + 11$, $77 = 52 + 25$, $175 = 156 + 19$, $133 = 130 + 3$, $21$, $147 = 130 + 17$, $119 = 104 + 15$, $105 = 104 + 1$). (1)에서처럼 $7^{12} \equiv 1$에서 $\gcd(7, 26) = 1$을 얻는다. 열의 $12$개 나머지는 $1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25$이고, 위수의 (6)과 법과 서로소인 수의 성질의 1에 의해 모두 $26$과 서로소이다. $1$ 이상 $26$ 이하의 나머지 수 가운데 짝수는 $2$를, $13$은 $13$을 $26$과 공약수로 가지므로 $26$과 서로소가 아니다. 따라서 $P_{26}$은 이 $12$개이고 $\varphi(26) = 12$이다. $1 \le k \le 11$에서 나머지가 $1$이 아니므로 (1)에서처럼 $\operatorname{ord}_{26}(7) = 12 = \varphi(26)$이고, $7$은 법 $26$의 원시근이다.

**(5)** [[power-residue-criterion|거듭제곱 잉여 판정법]]을 $n = 26$, $g = 7$, $k = 3$에 쓴다. $3 \mid 12$이므로 [[order-of-a-power|거듭제곱의 위수]]의 (1)과 최대공약수의 (ii)에 의해 $d = \gcd(3, 12) = 3$이고, $12 = 3 \cdot 4$이므로 판정법의 $m$은 $4$이다.

$0 \le a \le 25$인 $3$제곱 잉여 $a$는 $26$과 서로소이고, 그 대표 정수 $t$는 판정법의 (1)에 의해 $3 \mid t$를 만족한다. $t = 3s$인 정수 $s$가 있고, $s \le -1$이면 $t \le -3 < 0$이며 $s \ge 4$이면 $t \ge 12$이므로([[prime-number|소수]]의 (Z1), (Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5), (Z6)) $0 \le t \le 11$에서 $0 \le s \le 3$이다. 따라서 $t$는 $0, 3, 6, 9$ 가운데 하나이고, $a \equiv 7^t$는 (4)의 열에서 $1, 5, 25, 21$ 가운데 하나와 합동이다. $a$와 그 수는 둘 다 $0$ 이상 $25$ 이하이므로 법과 서로소인 수의 성질의 5에 의해 같다. 거꾸로 $1, 5, 25, 21$은 (4)에 의해 $26$과 서로소이고 각각 $7^0, 7^3, 7^6, 7^9$와 합동이므로, 이산로그의 (2)에 의해 대표 정수가 $0, 3, 6, 9$이고 판정법의 (1)에 의해 $3$제곱 잉여이다.

$x^3 \equiv 5 \pmod{26}$이라 하자. (2)에서처럼 $\gcd(x, 26) = 1$이고 $x \equiv 7^y$($0 \le y \le 11$)이며, $7^3 \equiv 5$이므로 $7^{3y} \equiv 7^3$이고 위수의 (3)에 의해 $3y \equiv 3 \pmod{12}$이다. $\gcd(3, 12) = 3$, $12 = 3 \cdot 4$, $3 = 3 \cdot 1$이므로 해의 개수의 (2)와 (3)에 의해 이것은 $y \equiv 1 \pmod 4$와 같고, 해의 개수의 (4)에 의해 $0 \le y \le 11$에서 $y$는 $1, 5, 9$이다. (4)의 열에서 $x \equiv 7$, $11$, $21$ 가운데 하나이다. 거꾸로 $x \equiv 7^y$($y = 1, 5, 9$)이면 합동의 계산의 (5)에 의해 $x^3 \equiv 7^{3y}$이고, $3y - 3 = 0, 12, 24$는 $12$의 배수이므로 위수의 (3)에 의해 $7^{3y} \equiv 7^3 \equiv 5 \pmod{26}$이다.
:::

## 예시와 반례

:::example[법 11에서 곱을 이산로그로 계산하기]
(1)의 목록에서 $\log_2 3 = [8]_{10}$, $\log_2 7 = [7]_{10}$이므로 [[discrete-logarithm|이산로그]]의 (3)의 (ii)에 의해 $\log_2 21 = [8]_{10} + [7]_{10} = [15]_{10} = [5]_{10}$입니다. (1)의 목록에서 이산로그가 $[5]_{10}$인 $1$ 이상 $10$ 이하의 수는 $10$이고, 이산로그의 (3)의 (iv)에 의해 $21 \equiv 10 \pmod{11}$입니다. 실제로 $21 - 10 = 11$입니다.
:::

:::counterexample[원시근이 아닌 밑 3]
$3^5 = 243 = 11 \cdot 22 + 1$이므로 $3^5 \equiv 1 \pmod{11}$이고, $3^0, \dots, 3^4$를 $11$로 나눈 나머지는 $1, 3, 9, 5, 4$입니다($27 = 22 + 5$, $15 = 11 + 4$). $1 = 3 \cdot 3^4 - 11 \cdot 22$이므로 $\gcd(3, 11) = 1$이고, $3^1, \dots, 3^4$가 $1$과 합동이 아니므로 [[order-modulo-n|법 n에서의 위수]]의 (1)에 의해 $\operatorname{ord}_{11}(3) = 5$입니다. $0$ 이상인 정수 $k$를 $5$로 나눈 나머지를 $r$이라 하면 위수의 (3)에 의해 $3^k \equiv 3^r$이고, $3^r$은 $1, 3, 9, 5, 4$ 가운데 하나와 합동이어서 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)에 의해 $2$와 합동이 아닙니다. 그래서 $3^k \equiv 2 \pmod{11}$인 $0$ 이상의 정수 $k$는 없고, "$3$을 몇 번 곱하면 $2$가 되는가"에는 답이 없습니다. $\operatorname{ord}_{11}(3) = 5 \ne 10 = \varphi(11)$이어서 $3$은 법 $11$의 원시근이 아니고, [[discrete-logarithm|이산로그]]는 밑이 원시근일 때만 정의됩니다.
:::

## 확인 질문

:::check[(1)의 목록으로 $45$를 $11$로 나눈 나머지를 구하라.]
$1$입니다. $45 = 5 \cdot 9$이고 (1)에서 $\log_2 5 = [4]_{10}$, $\log_2 9 = [6]_{10}$이므로 [[discrete-logarithm|이산로그]]의 (3)의 (ii)에 의해 $\log_2 45 = [10]_{10} = [0]_{10} = \log_2 1$입니다. 이산로그의 (3)의 (iv)에 의해 $45 \equiv 1 \pmod{11}$이고, 실제로 $45 = 44 + 1$입니다.
:::

:::check[$x^3 \equiv 3 \pmod{26}$인 정수 $x$가 있는가?]
없습니다. (4)의 열에서 $7^8 \equiv 3 \pmod{26}$이므로 $3$의 대표 정수는 $t = 8$이고, $d = 3$은 $8$을 나누지 않습니다. [[power-residue-criterion|거듭제곱 잉여 판정법]]의 (1)에 의해 $3$은 법 $26$의 $3$제곱 잉여가 아닙니다. 판정법의 (1)의 (iii)으로 보아도 $3^4 = 81 = 78 + 3$이어서 $3^4 \not\equiv 1 \pmod{26}$입니다. (5)의 목록에 $3$이 없는 것과 맞습니다.
:::
