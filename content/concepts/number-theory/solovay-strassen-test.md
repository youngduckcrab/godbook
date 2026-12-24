---
title: 솔로베이–슈트라센 판정
title_en: The Solovay–Strassen Test
aliases: [솔로바이-슈트라센 판정, 솔로베이-스트라센 소수 판정, 야코비 기호의 계산, Solovay-Strassen primality test, computing the Jacobi symbol]
kind: method
field: number-theory
msc: ["11Y11", "11A15"]
level: undergrad
summary: 밑 a 를 하나 골라 야코비 기호와 a 의 거듭제곱(지수는 n − 1 의 절반)을 따로 구해 견주는 절차이다. 소수는 언제나 통과하고, 합성수가 고르게 고른 밑 t 개를 모두 통과할 확률은 1/2 의 t 제곱 이하이다. 야코비 기호는 n 의 인수를 몰라도 나눗셈의 나머지를 되풀이해 구할 수 있고, 그 횟수를 n 의 이진 자릿수로 어림한다.
requires: [prime-number, congruence-modulo-n, greatest-common-divisor, prime-power-divisors, division-theorem, residues-modulo-n, congruence-arithmetic, group-of-units-modulo-n, euler-phi-function, coprime-to-modulus, jacobi-symbol, jacobi-reciprocity, korselt-criterion, power-by-repeated-squaring-in-a-ring, double-and-add, uniform-distribution, product-probability-space, fermat-liars-subgroup, euler-liars-subgroup]
sources:
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "4.5.1소절 The Solovay-Strassen primality test, Theorem 4.6, p.139; Algorithm 7, Algorithm 8, Proposition 4.2, p.140; Lemma 4.6, p.144; 4.2절 Lucas theorem, Theorem 4.3, pp.131–132; 4.7.6소절, Proposition 4.9, pp.162–164"
    checked: original
    note: "Algorithm 7 은 밑 하나로, Algorithm 8 은 밑 t 개로 판정한다. 출처는 밑을 {2, 3, …, n − 2} 에서 고르고 최대공약수를 먼저 보며, 이 항목은 밑을 {1, …, n − 1} 에서 고르고 야코비 기호가 0 인지를 본다. (나)는 Proposition 4.2 의 어림이다. 출처는 Algorithm 8 이 합성수라고 답할 확률이 1 − 2^{−t} 이상이라고 적고, 이 항목은 확률공간을 밝혀 모두 통과할 확률로 적는다. Lemma 4.6 은 실행 시간을 O 기호로 말한다. 이 항목은 그 대신 곱셈과 나머지 구하기의 횟수를 (다)와 (라)에서 센다. Theorem 4.3 은 n > 5 인 홀수 합성수에서, 서로소인 모든 a 에서 a^{(n−1)/2} ≡ ±1 인 것이 n 이 제곱 인수가 없고 소인수 p 마다 p − 1 | (n − 1)/2 인 것과 같다고 진술한다. 반례 'a의 거듭제곱만 보는 판정'의 1729 가 이 조건을 만족하는 수이다. Proposition 4.9 는 n 이 소수일 확률을 1/ln n 으로 두고 t 번 통과했을 때 합성수일 확률을 (ln n − 1)/2^t 이하로 어림한다. (나)는 n 을 정해 둔 확률이고 이 어림과 다른 확률이다."
  - ref: planetmath-dynamical-systems
    loc: "Solovay-Strassen test, 11Y11-SolovayStrassenTest.tex:62–67; calculating the Jacobi symbol, 11A07-CalculatingTheJacobiSymbol.tex:42–58"
    checked: original
    note: "첫 문서는 밑을 고르고, 최대공약수를 보고, 합동식을 확인하는 세 단계로 절차를 적고 t 번 되풀이하면 틀릴 확률이 2^{−t} 이하라고 한다. 둘째 문서는 (라)와 같이 나머지로 바꾸고, 2 의 거듭제곱을 떼고, 상호법칙으로 위아래를 바꾸어 야코비 기호를 구한다. 되풀이하는 횟수는 세지 않는다. 출처의 예는 107 과 23 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
합성수는 [[prime-number|소수]], 나머지는 [[residues-modulo-n|법 n에 대한 나머지]], $\left(\frac{a}{n}\right)$은 [[jacobi-symbol|야코비 기호]], $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이다. "밑 $a$의 오일러 판정을 통과한다"와 $E(n)$은 [[euler-liars-subgroup|오일러 판정을 통과하는 밑의 군]]의 것이다. 균등 확률공간은 [[uniform-distribution|균등 분포]], 곱 확률공간과 $\operatorname{Seq}$는 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 것이다. 자연수 $j$에 대하여 $2^r \le j < 2^{r+1}$인 $0$ 이상인 정수 $r$은 [[double-and-add|두 배와 더하기로 스칼라배 구하기]]의 (가)의 것이다.

**솔로베이–슈트라센 판정**(Solovay–Strassen test)은 다음 절차이다.

1. (입력) 홀수 $n \ge 3$과 $1 \le a \le n - 1$인 정수 $a$를 받는다. $m$을 $n = 2m + 1$인 자연수라 한다.
2. (기호) $J = \left(\frac{a}{n}\right)$을 아래 (라)의 방법으로 구한다. $J = 0$이면 "합성수"를 출력하고 끝낸다.
3. (거듭제곱) $a^m$을 $n$으로 나눈 나머지 $b$를 [[power-by-repeated-squaring-in-a-ring|환에서 반복 제곱으로 거듭제곱 구하기]]의 (라)로 구한다.
4. (비교) $J = 1$이고 $b = 1$이거나, $J = -1$이고 $b = n - 1$이면 "통과"를, 아니면 "합성수"를 출력한다.

이 절차는 다음 성질을 가진다.

- (가) (출력의 뜻) "통과"를 출력하는 것은 정확히 $n$이 밑 $a$의 오일러 판정을 통과할 때이다. $n$이 소수이면 언제나 "통과"를 출력한다. 따라서 "합성수"를 출력하면 $n$은 합성수이다.
- (나) (합성수가 통과할 확률) $n$이 홀수인 합성수이고 $\Omega = \{1, \dots, n - 1\}$이라 하자. $\Omega$ 위의 균등 확률공간에서 "통과"가 출력되는 밑의 사건 $A$의 확률은
  $$
  \begin{aligned}
  \frac{|E(n)|}{n - 1} &\le \frac{\varphi(n)}{2(n - 1)} \\
  &< \frac{1}{2}
  \end{aligned}
  $$
  이다. $t$가 자연수일 때, $\Omega$ 위의 균등 확률공간 $t$개의 곱 확률공간에서 밑 $t$개에 모두 "통과"가 출력되는 사건 $\operatorname{Seq}(A, \dots, A)$의 확률은 $\left(\dfrac{1}{2}\right)^t$ 이하이다.
- (다) (곱셈의 횟수) $2^r \le m < 2^{r+1}$이면 3단계에서 법 $n$의 곱셈을 하는 횟수는 $2r$번을 넘지 않는다.
- (라) (야코비 기호 구하기) $n_0 = n$, $a_0 = a$로 두고 $i = 0, 1, 2, \dots$에서 차례로 다음을 한다. $a_i = 2^{j_i} n_{i+1}$이고 $j_i \ge 0$, $n_{i+1}$은 홀수인 자연수라 하자. $n_{i+1} = 1$이면 멈춘다. $n_{i+1} \ge 3$이면 $n_i$를 $n_{i+1}$로 나눈 나머지를 $a_{i+1}$이라 하고, $a_{i+1} = 0$이면 멈추고 아니면 $i + 1$로 넘어간다. 그러면
  - (i) 모든 단계에서 $n_i \ge 3$은 홀수이고 $1 \le a_i < n_i$이며, 멈출 때까지
    $$
    \left(\frac{a_i}{n_i}\right) = \left(\frac{2}{n_i}\right)^{j_i} \left(\frac{n_{i+1}}{n_i}\right)
    $$
    이다. $n_{i+1} = 1$로 멈추면 오른쪽 둘째 인수는 $1$이다. $a_{i+1} = 0$으로 멈추면 $\left(\frac{a_i}{n_i}\right) = 0$이다. 멈추지 않으면
    $$
    \left(\frac{a_i}{n_i}\right) = \varepsilon_i \left(\frac{2}{n_i}\right)^{j_i} \left(\frac{a_{i+1}}{n_{i+1}}\right)
    $$
    이고, $\varepsilon_i$는 $n_i$와 $n_{i+1}$이 둘 다 $4$로 나눈 나머지가 $3$이면 $-1$, 아니면 $1$이다. 그래서 $J$는 처음 값에서 부호를 바꾸는 일만으로 정해진다.
  - (ii) $2^R \le n < 2^{R+1}$이면 절차는 멈추고, 나머지를 구하는 횟수는 $2R - 1$번을 넘지 않는다.
:::

:::english
Composite numbers are those of the entry on prime numbers, remainders are those of the entry on residues modulo $n$, $\left(\frac{a}{n}\right)$ is the Jacobi symbol, and $\varphi$ is Euler's phi function. "Passes the Euler test to base $a$" and $E(n)$ are those of the entry on the group of bases passing the Euler test. Uniform probability spaces are those of the entry on the uniform distribution, and product probability spaces and $\operatorname{Seq}$ are those of the entry on product probability spaces and Bernoulli trials. For a natural number $j$, the integer $r \ge 0$ with $2^r \le j < 2^{r+1}$ is that of (a) of the entry on double-and-add.

The **Solovay–Strassen test** is the following procedure.

1. (Input) Take an odd $n \ge 3$ and an integer $a$ with $1 \le a \le n - 1$. Let $m$ be the natural number with $n = 2m + 1$.
2. (Symbol) Compute $J = \left(\frac{a}{n}\right)$ by the method of (d) below. If $J = 0$, output "composite" and stop.
3. (Power) Compute the remainder $b$ of $a^m$ on division by $n$ by (d) of the entry on powers by repeated squaring in a ring.
4. (Comparison) If $J = 1$ and $b = 1$, or $J = -1$ and $b = n - 1$, output "pass"; otherwise output "composite".

This procedure has the following properties.

- (a) (Meaning of the output) The output is "pass" exactly when $n$ passes the Euler test to base $a$. If $n$ is prime, the output is always "pass". Hence if the output is "composite", then $n$ is composite.
- (b) (Probability that a composite number passes) Let $n$ be an odd composite number and $\Omega = \{1, \dots, n - 1\}$. In the uniform probability space on $\Omega$, the event $A$ of bases for which the output is "pass" has probability
  $$
  \begin{aligned}
  \frac{|E(n)|}{n - 1} &\le \frac{\varphi(n)}{2(n - 1)} \\
  &< \frac{1}{2}.
  \end{aligned}
  $$
  If $t$ is a natural number, then in the product probability space of $t$ copies of the uniform probability space on $\Omega$, the event $\operatorname{Seq}(A, \dots, A)$ that the output is "pass" for all $t$ bases has probability at most $\left(\dfrac{1}{2}\right)^t$.
- (c) (Number of multiplications) If $2^r \le m < 2^{r+1}$, then step 3 uses at most $2r$ multiplications modulo $n$.
- (d) (Computing the Jacobi symbol) Put $n_0 = n$, $a_0 = a$, and for $i = 0, 1, 2, \dots$ in turn do the following. Write $a_i = 2^{j_i} n_{i+1}$ with $j_i \ge 0$ and $n_{i+1}$ an odd natural number. If $n_{i+1} = 1$, stop. If $n_{i+1} \ge 3$, let $a_{i+1}$ be the remainder of $n_i$ on division by $n_{i+1}$; if $a_{i+1} = 0$, stop, and otherwise go on to $i + 1$. Then
  - (i) At every stage $n_i \ge 3$ is odd and $1 \le a_i < n_i$, and until the procedure stops
    $$
    \left(\frac{a_i}{n_i}\right) = \left(\frac{2}{n_i}\right)^{j_i} \left(\frac{n_{i+1}}{n_i}\right).
    $$
    If it stops with $n_{i+1} = 1$, the second factor on the right is $1$. If it stops with $a_{i+1} = 0$, then $\left(\frac{a_i}{n_i}\right) = 0$. If it does not stop, then
    $$
    \left(\frac{a_i}{n_i}\right) = \varepsilon_i \left(\frac{2}{n_i}\right)^{j_i} \left(\frac{a_{i+1}}{n_{i+1}}\right),
    $$
    where $\varepsilon_i$ is $-1$ if both $n_i$ and $n_{i+1}$ leave the remainder $3$ on division by $4$, and $1$ otherwise. Thus $J$ is determined by sign changes alone.
  - (ii) If $2^R \le n < 2^{R+1}$, then the procedure stops, and remainders are computed at most $2R - 1$ times.
:::

## 직관

오일러 판정은 한 수를 두 가지로 구해 견주는 일입니다. 하나는 $a^m$이고 다른 하나는 야코비 기호입니다. $n$이 소수이면 둘은 같아야 합니다. 다르면 $n$은 합성수입니다. 이때 $n$의 인수는 하나도 나오지 않을 수 있습니다.

야코비 기호의 정의에는 $n$의 소인수분해가 들어 있습니다. 소인수를 모르는 $n$을 판정하려는데 정의대로 구할 수는 없습니다. (라)가 이 어려움을 없앱니다. 상호법칙으로 위아래를 바꾸고 나머지를 구하는 일을 되풀이하면 수가 유클리드 호제법처럼 작아집니다. 다른 점은 단계마다 $2$를 모두 떼어 낸다는 것뿐입니다.

확률은 밑을 고르는 일에 관한 것입니다. (나)는 정해진 합성수 $n$ 하나를 두고 밑을 $t$번 고르게 고를 때 모두 통과할 확률을 어림합니다. 판정을 $t$번 통과한 $n$이 소수일 확률을 말하지 않습니다.

페르마 판정에서는 같은 어림에 "$F(n)$이 $U(n)$ 전체가 아니면"이라는 가정이 붙었습니다. 여기에는 그런 가정이 없습니다. 홀수인 합성수 모두에서 성립합니다.

## 왜 올바른가

**(가) 출력의 뜻.** [[jacobi-symbol|야코비 기호]]의 (5)의 (iii)에 의해 $J = 0$인 것은 정확히 $\gcd(a, n) \ne 1$일 때이고, 이때 $n$은 밑 $a$의 오일러 판정을 통과하지 않습니다. $J \ne 0$이면 $\gcd(a, n) = 1$이고 $J$는 $1$이거나 $-1$입니다. $a^m \equiv b \pmod n$이고 $0 \le b \le n - 1$이므로, $a^m \equiv 1$인 것은 정확히 $b = 1$일 때이고 $a^m \equiv -1$인 것은 정확히 $b = n - 1$일 때입니다([[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)). 따라서 4단계의 조건은 $a^m \equiv J \pmod n$과 같습니다.

$n$이 소수이면 $1 \le a \le n - 1$이므로 $\gcd(a, n) = 1$이고, 오일러 판정을 통과하는 밑의 군의 (3)에 의해 "통과"가 나옵니다.

**(나) 합성수가 통과할 확률.** (가)에 의해 $A = \{a \in \Omega : [a] \in E(n)\}$입니다. [[fermat-liars-subgroup|페르마 판정을 통과하는 밑의 군]]의 (4)의 (i)을 $T = E(n)$에 쓰면 $A$의 확률은 $|E(n)|/(n - 1)$입니다. 오일러 판정을 통과하는 밑의 군의 (4)에 의해 $2|E(n)| \le \varphi(n)$이므로 첫 부등식이 나오고, 같은 (4)의 (ii)와 (iii)에서 $t$개의 경우가 나옵니다. $n$이 합성수이면 $1 < d < n$인 양의 약수 $d$가 있고 $\gcd(d, n) = d \ne 1$입니다. [[euler-phi-function|오일러 피 함수]]의 (3)에 의해 $P_n \subseteq \{1, \dots, n - 1\}$이고 $d \notin P_n$이므로 $\varphi(n) < n - 1$이고, 둘째 부등식이 나옵니다.

**(다) 곱셈의 횟수.** 반복 제곱의 (나)와 (라)입니다.

**(라) 야코비 기호 구하기.** (i) $i$에 대한 귀납법으로 $n_i \ge 3$이 홀수이고 $1 \le a_i < n_i$임을 봅니다. $i = 0$에서는 입력의 조건입니다. $i$에서 참이면 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (5)에 의해 $a_i = 2^{j_i} n_{i+1}$인 $j_i$와 홀수 $n_{i+1}$이 하나씩 정해집니다. 멈추지 않았으면 $n_{i+1} \ne 1$이므로 $n_{i+1} \ge 3$이고, $a_{i+1}$은 $0$이 아닌 나머지이므로 $1 \le a_{i+1} < n_{i+1}$입니다.

첫 등식은 야코비 기호의 (5)의 (ii)입니다. $n_{i+1} = 1$이면 $\left(\frac{1}{n_i}\right) = 1$입니다. $n_{i+1} \ge 3$이고 $a_{i+1} = 0$이면 $n_{i+1}$이 $n_i$와 $a_i$를 모두 나누므로 $\gcd(a_i, n_i) \ne 1$이고 기호는 $0$입니다. $a_{i+1} \ne 0$이라 합시다. $n_i \equiv a_{i+1} \pmod{n_{i+1}}$이므로 $\left(\frac{n_i}{n_{i+1}}\right) = \left(\frac{a_{i+1}}{n_{i+1}}\right)$입니다. $\gcd(n_i, n_{i+1}) = 1$이면 [[jacobi-reciprocity|야코비 기호의 상호법칙]]의 (5)에 의해
$$
\begin{aligned}
\left(\frac{n_{i+1}}{n_i}\right) &= \varepsilon_i \left(\frac{n_i}{n_{i+1}}\right) \\
&= \varepsilon_i \left(\frac{a_{i+1}}{n_{i+1}}\right)
\end{aligned}
$$
입니다. $\gcd(n_i, n_{i+1}) \ne 1$이면 양쪽이 모두 $0$이어서 역시 성립합니다. 홀수를 $4$로 나눈 나머지는 $1$이거나 $3$이므로 $\varepsilon_i$의 두 경우가 그 (5)의 두 경우입니다. 이것을 첫 등식에 넣으면 셋째 등식입니다. $\left(\frac{2}{n_i}\right)$은 같은 항목의 (4)에 의해 $n_i$를 $8$로 나눈 나머지로 정해집니다.

(ii) $n_{i+2}$가 정해졌다고 합시다. 그러면 $1 \le a_{i+1} < n_{i+1}$입니다. $n_i = q n_{i+1} + a_{i+1}$에서 $n_i > n_{i+1}$이므로 $q \ge 1$이고
$$
\begin{aligned}
n_i &\ge n_{i+1} + a_{i+1} \\
&> 2a_{i+1} \ge 2n_{i+2}
\end{aligned}
$$
입니다. 따라서 $n_{2j}$가 정해졌으면 $2^j n_{2j} \le n < 2^{R+1}$입니다. 나머지를 $D$번 구했다고 합시다. $D$번째 나머지는 $n_{D-1}$을 $n_D$로 나눈 것이고 $n_D \ge 3$입니다. $D = 2j$이거나 $D = 2j + 1$이라 하면 $n_{2j} \ge n_D \ge 3 > 2$이므로 $2^{j+1} < 2^j n_{2j} < 2^{R+1}$이고, $j < R$입니다. 그래서 $j \le R - 1$이고 $D \le 2j + 1 \le 2R - 1$입니다. $D$가 이 수를 넘지 못하므로 절차는 멈춥니다.

## 예시와 반례

:::example[n = 45, a = 8]
$45 = 2 \cdot 22 + 1$이므로 $m = 22$입니다. 먼저 (라)로 기호를 구합니다. $8 = 2^3 \cdot 1$이므로 $j_0 = 3$, $n_1 = 1$이고 바로 멈춥니다. $45 \equiv 5 \equiv -3 \pmod 8$이므로 $\left(\frac{2}{45}\right) = -1$이고 $J = (-1)^3 = -1$입니다.

거듭제곱은 $8^2 = 64 \equiv 19$, $8^4 \equiv 361 \equiv 1 \pmod{45}$이므로 $8^{22} = (8^4)^5 \cdot 8^2 \equiv 19$입니다. $b = 19 \ne 44$이므로 "합성수"를 출력합니다. $3$이나 $5$로 나누어 보지 않고 $45$가 합성수임을 알았습니다.
:::

:::example[나머지를 여러 번 구하는 기호]
$n = 1729$, $a = 1001$에서 (라)를 해 봅니다. $1001$은 홀수이므로 $n_1 = 1001$이고, $1729 = 1 \cdot 1001 + 728$이므로 $a_1 = 728 = 2^3 \cdot 91$, $n_2 = 91$입니다. $1001 = 11 \cdot 91$이므로 $a_2 = 0$이고 기호는 $0$입니다. $2$단계에서 "합성수"가 출력됩니다. 이때 멈춘 자리의 $91$은 $1001$과 $728$의 공약수이고, 따라서 $1729 = 1001 + 728$의 약수이기도 합니다.
:::

:::counterexample[a의 거듭제곱만 보는 판정]
기호를 구하지 않고 "$b = 1$이거나 $b = n - 1$"인지만 보면 (나)의 어림이 성립하지 않습니다. $n = 1729 = 7 \cdot 13 \cdot 19$에서 $m = 864$입니다. $6$, $12$, $18$이 모두 $864$를 나누므로 $1729$와 서로소인 모든 $a$에서 $a^{864} \equiv 1 \pmod{1729}$입니다([[korselt-criterion|코르셀트의 판정법]]의 (2)). 그래서 이렇게 바꾼 판정은 서로소인 밑 $\varphi(1729) = 1296$개를 모두 통과시키고, $1296 > 864 = 1728/2$이므로 통과할 확률이 $1/2$보다 큽니다. 기호까지 견주면 (나)에 의해 $1/2$보다 작습니다.
:::

:::counterexample[흔한 실수: 통과를 소수라고 읽기]
"통과"는 $n$이 소수라는 출력이 아닙니다. $n = 9$, $a = 8$이면 $m = 4$이고 $8^4 \equiv (-1)^4 = 1 \pmod 9$, $\left(\frac{8}{9}\right) = \left(\frac{8}{3}\right)^2 = 1$이므로 "통과"가 출력되지만 $9$는 합성수입니다.
:::

## 확인 질문

:::check[밑 a = 1 과 a = n − 1 은 판정에 도움이 됩니까?]
되지 않습니다. $a = 1$이면 $J = 1$이고 $b = 1$입니다. $a = n - 1$이면 $a \equiv -1$이므로 $b \equiv (-1)^m$이고, [[jacobi-reciprocity|야코비 기호의 상호법칙]]의 (3)에 의해 $J = (-1)^m$입니다. 두 밑은 모든 홀수 $n \ge 3$에서 "통과"를 줍니다. 그래서 합성수를 드러내려고 고를 밑에서는 두 밑을 빼도 됩니다.
:::

:::check[n = 3 에서 (라)의 (ii)의 횟수의 한계는 얼마이고 실제 횟수는 얼마입니까?]
$2 \le 3 < 4$이므로 $R = 1$이고 한계는 $2R - 1 = 1$번입니다. 밑은 $1$과 $2$뿐입니다. $1 = 2^0 \cdot 1$, $2 = 2^1 \cdot 1$이므로 두 경우 모두 $n_1 = 1$이고 나머지를 한 번도 구하지 않습니다.
:::
