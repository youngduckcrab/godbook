---
title: 폴라드의 ρ 방법
title_en: Pollard's Rho Method
aliases: [폴라드 로 방법, 폴라드 로 알고리즘, 폴라드의 rho 방법, Pollard rho, Pollard's rho algorithm, rho method]
kind: method
field: number-theory
msc: ["11Y05", "11A51"]
level: undergrad
summary: 2 이상인 정수 n 의 약수를 찾으려고 x² + c 를 n 으로 나눈 나머지를 주는 함수를 되풀이한 수열에서 x_i 와 x_{2i} 의 차와 n 의 최대공약수를 차례로 구하는 절차이다. n 의 소인수 p 마다 법 p 로 줄인 수열이 되풀이되는 자리에서 p 가 그 최대공약수를 나누므로, 절차는 가장 작은 소인수 이하의 번호에서 멈춘다. 약수를 얻지 못하고 멈추는 것은 정확히 모든 소인수에서 그 자리가 같을 때이다.
requires: [prime-number, divisibility, divisibility-is-transitive, greatest-common-divisor, common-divisor-divides-gcd, euclidean-algorithm, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, residues-modulo-n, coprime-to-modulus, squarefree-number, well-ordering-principle, mathematical-induction, eventually-periodic-iteration, random-function-first-repeat]
sources:
  - ref: oi-wiki-primality-and-factoring
    loc: "引入, pollard-rho.md:1–7; 朴素算法, pollard-rho.md:9–36; Pollard Rho 算法, 引入, pollard-rho.md:40–46; 利用最大公约数求出一个约数, pollard-rho.md:90–113; 实现, Floyd 判环, pollard-rho.md:119–125; 复杂度, pollard-rho.md:165–169"
    checked: original
    note: "출처는 f(x) = (x^2 + c) mod N 으로 수열을 만들고, x ≡ y (mod p) 이면 f(x) ≡ f(y) (mod p) 이므로 이 함수가 Z_p 위의 자기 사상을 준다는 것을 보인다(줄 104–107). 이것이 (나)의 법 p 로 줄인 수열이다. 줄 109 는 x_i ≡ x_j (mod p) 인 되풀이를 gcd(|x_i − x_j|, N) 이 1 보다 큰 것으로 알아챈다고 적는다. 줄 111 은 그 최대공약수가 N 이 되어 실패하는 것을, 법 p 의 수열이 처음 되풀이될 때 {x_n} 도 마침 되풀이되는 경우라고 설명하고, c 를 바꾸어 다시 분해하라고 적는다. (다)가 이것을 번호 ν 로 적은 것이다. 실제로는 c ≠ 0, −2 인 x^2 + c 를 쓴다고 적는다(줄 113). 반례 '$c = -2$, $x_0 = 2$인 경우'가 빼는 값 가운데 하나를 다룬다. 줄 94–98 은 N = 50, c = 6, x_1 = 1 의 수열을 적고, 예시 '짝수인 $n$'은 같은 수에서 절차를 한다. 앞의 소절 朴素算法 은 2 부터 √N 까지 나누어 보는 방법이고, 확인 질문 '(나)의 어림 \"가장 작은 소인수 $q$ 이하\"는 $n$을 $2, 3, 4, \\dots$로 나누어 보는 것보다 나은 말입니까?'가 견주는 상대이다. Floyd 판정의 절에서는 d = gcd(|x_i − x_j|, N) 이 1 < d < N 이면 d 를, d = N 이면 N 을 돌려준다(줄 125). 기대 반복 횟수가 O(√p)(p 는 N 의 가장 작은 소인수)라고 하면서(줄 42, 167), 줄 169 에서 이 분석이 완전한 무작위 자기 사상에 근거한 것이고 실제로 쓰는 함수는 의사 무작위 함수이므로 '该算法并没有严格的复杂度分析' 라고 적는다. 이 항목은 기대 횟수를 진술하지 않고, (나)에서 멈추는 번호가 가장 작은 소인수 이하라는 것을 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n \ge 2$가 정수라 하자. 소수와 양의 약수는 [[prime-number|소수]]의 것이고, $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이며 $\gcd(0, n) = n$이다. 되풀이한 수열과 그 번호 $\nu$는 [[eventually-periodic-iteration|유한집합에서 함수를 되풀이한 수열]]의 것이다. **폴라드의 $\rho$ 방법**(Pollard's rho method)은 $n$의 약수 가운데 $1$과 $n$이 아닌 것을 찾아보는 다음 절차이다. 찾지 못하고 멈출 수도 있다.

1. (고르기) 정수 $c$와 $0 \le x_0 \le n - 1$인 정수 $x_0$을 고른다. $S = \{0, 1, \dots, n - 1\}$이고 $f : S \to S$는 $f(x)$가 $x^2 + c$를 $n$으로 나눈 나머지인 함수이다. $x_0, x_1, x_2, \dots$는 $x_0$에서 $f$를 되풀이한 수열이다.
2. (되풀이) $i = 1, 2, 3, \dots$에서 차례로 $x_i = f(x_{i-1})$과 $x_{2i} = f(f(x_{2i-2}))$를 구하고, [[euclidean-algorithm|유클리드 호제법]]으로 $d_i = \gcd(x_{2i} - x_i, n)$을 구한다. $d_i = 1$이면 다음 $i$로 간다. $1 < d_i < n$이면 $d_i$를 출력하고 끝낸다. $d_i = n$이면 출력 없이 멈춘다.

출력 없이 멈추면 다른 $c$나 $x_0$으로 다시 해 볼 수 있다. $n$을 나누는 소수 $p$마다, $x_i$를 $p$로 나눈 나머지를 $y_i^{(p)}$라 하자. 이 절차는 다음 성질을 가진다.

- (가) (출력은 약수) 출력이 있으면 그것은 $1$보다 크고 $n$보다 작은 $n$의 약수이다.
- (나) (법 $p$의 수열과 멈추는 번호) $n$을 나누는 소수 $p$마다 $y_0^{(p)}, y_1^{(p)}, \dots$는 $f_p(y)$가 $y^2 + c$를 $p$로 나눈 나머지인 함수 $f_p : \{0, \dots, p - 1\} \to \{0, \dots, p - 1\}$를 $y_0^{(p)}$에서 되풀이한 수열이다. 그 번호 $\nu$를 $\nu_p$라 하면 $\nu_p \le p$이고, 자연수 $i$에서 $p \mid d_i$인 것은 정확히 $y_i^{(p)} = y_{2i}^{(p)}$일 때이며 $p \mid d_{\nu_p}$이다. 절차는 $\nu_p$ 가운데 가장 작은 것을 번호로 하는 $i$에서 멈춘다. 따라서 $n$의 가장 작은 소인수를 $q$라 하면 멈추는 번호는 $q$ 이하이고, 그때까지 $f$의 값을 많아야 $3q$번 구하고 최대공약수를 많아야 $q$번 구한다.
- (다) (출력 없이 멈추는 때) $n$의 수열 $x_0, x_1, \dots$의 번호 $\nu$를 $\nu_n$이라 하자. $n$을 나누는 모든 소수 $p$에서 $\nu_p \le \nu_n$이다. 절차가 출력 없이 멈추는 것은 정확히 $n$을 나누는 모든 소수 $p$에서 $\nu_p = \nu_n$일 때이고, 그때 멈추는 번호는 $\nu_n$이다. 특히 $n$이 소수이면 절차는 언제나 출력 없이 멈춘다.
:::

:::english
Let $n \ge 2$ be an integer. Primes and positive divisors are those of the entry on prime numbers, $\gcd$ is that of the entry on the greatest common divisor, and $\gcd(0, n) = n$. Iterated sequences and their index $\nu$ are those of the entry on iterating a function on a finite set. **Pollard's rho method** is the following procedure, which tries to find a divisor of $n$ other than $1$ and $n$. It may stop without finding one.

1. (Choice) Choose an integer $c$ and an integer $x_0$ with $0 \le x_0 \le n - 1$. Let $S = \{0, 1, \dots, n - 1\}$ and let $f : S \to S$ be the function with $f(x)$ the remainder of $x^2 + c$ on division by $n$. Let $x_0, x_1, x_2, \dots$ be the sequence obtained by iterating $f$ from $x_0$.
2. (Loop) For $i = 1, 2, 3, \dots$ in turn compute $x_i = f(x_{i-1})$ and $x_{2i} = f(f(x_{2i-2}))$, and compute $d_i = \gcd(x_{2i} - x_i, n)$ by the Euclidean algorithm. If $d_i = 1$, go on to the next $i$. If $1 < d_i < n$, output $d_i$ and stop. If $d_i = n$, stop without output.

After stopping without output one may try again with another $c$ or $x_0$. For each prime $p$ dividing $n$, let $y_i^{(p)}$ be the remainder of $x_i$ on division by $p$. The procedure has the following properties.

- (a) (The output is a divisor) If there is an output, it is a divisor of $n$ greater than $1$ and less than $n$.
- (b) (Sequences modulo $p$ and the stopping index) For each prime $p$ dividing $n$, the sequence $y_0^{(p)}, y_1^{(p)}, \dots$ is obtained by iterating from $y_0^{(p)}$ the function $f_p : \{0, \dots, p - 1\} \to \{0, \dots, p - 1\}$ with $f_p(y)$ the remainder of $y^2 + c$ on division by $p$. Writing $\nu_p$ for its index $\nu$, we have $\nu_p \le p$; for a natural number $i$, $p \mid d_i$ exactly when $y_i^{(p)} = y_{2i}^{(p)}$; and $p \mid d_{\nu_p}$. The procedure stops at $i$ equal to the least of the $\nu_p$. Hence if $q$ is the least prime factor of $n$, the stopping index is at most $q$, and up to then at most $3q$ values of $f$ and at most $q$ greatest common divisors are computed.
- (c) (Stopping without output) Let $\nu_n$ be the index $\nu$ of the sequence $x_0, x_1, \dots$ of $n$. For every prime $p$ dividing $n$ we have $\nu_p \le \nu_n$. The procedure stops without output exactly when $\nu_p = \nu_n$ for every prime $p$ dividing $n$, and then the stopping index is $\nu_n$. In particular, if $n$ is prime, the procedure always stops without output.
:::

## 직관

$n$의 소인수 $p$를 모르더라도, $x_i$를 $p$로 나눈 나머지들은 저절로 $\{0, \dots, p - 1\}$ 안에서 (나)의 함수 $f_p$를 되풀이한 수열을 이룹니다. 이 수열은 원소가 $p$개뿐인 집합 안에서 움직이므로 늦어도 $p$번째 항까지는 되풀이되고, 되풀이를 알아채는 플로이드의 방법은 $p$를 몰라도 쓸 수 있습니다. 법 $p$에서 $x_i$와 $x_{2i}$가 같아지는 순간 $p$가 $x_{2i} - x_i$를 나누고, 최대공약수가 $p$를 잡아냅니다. 이것이 (나)입니다. 법 $p$의 수열을 그리면 꼬리 뒤에 순환이 붙은 그리스 문자 $\rho$ 모양이 되어 이름이 붙었습니다.

(나)가 보장하는 것은 가장 작은 소인수 $q$ 이하의 번호에서 멈춘다는 것뿐이고, $1$부터 $q$까지 나누어 보는 것과 같은 크기입니다. OI Wiki 는 무작위 자기 사상이라면 [[random-function-first-repeat|고르게 고른 함수를 되풀이할 때 겹치지 않을 확률]]과 같은 생일 문제의 셈으로 기대 반복 횟수가 $O(\sqrt{p})$라고 적으면서, 실제로 쓰는 함수는 의사 무작위 함수라서 이 알고리즘에는 엄밀한 분석이 없다고 적습니다. 이 항목은 그 기대를 정리로 적지 않습니다.

출력 없이 멈추는 것은 모든 소인수의 수열이 같은 번호에서 한꺼번에 되풀이를 들키는 경우입니다((다)). 그때는 $x_{2i} - x_i$가 $n$ 전체로 나누어져 약수를 가를 수 없습니다.

## 왜 올바른가

정수를 자연수 $m$으로 나눈 나머지는 그 정수와 법 $m$으로 합동이고, $0$ 이상 $m - 1$ 이하인 두 정수가 법 $m$으로 합동이면 같습니다([[residues-modulo-n|법 n에 대한 나머지]]의 1, [[coprime-to-modulus|법과 서로소인 수의 성질]]의 5). 이것을 "나머지의 성질"이라 부르며 씁니다.

**(가) 출력은 약수.** $d_i$는 $x_{2i} - x_i$와 $n$의 최대공약수이므로 $n$의 양의 약수입니다. 출력은 $1 < d_i < n$일 때만 있습니다.

**(나) 법 $p$의 수열과 멈추는 번호.** $p \mid n$이라 합시다. $x_{i+1}$은 $x_i^2 + c$를 $n$으로 나눈 나머지이므로 $n \mid x_{i+1} - (x_i^2 + c)$이고, [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $x_{i+1} \equiv x_i^2 + c \pmod p$입니다. $x_i \equiv y_i^{(p)} \pmod p$이므로 [[congruence-arithmetic|합동의 계산]]에 의해 $x_i^2 + c \equiv (y_i^{(p)})^2 + c \pmod p$입니다. 따라서 $y_{i+1}^{(p)}$와 $f_p(y_i^{(p)})$는 둘 다 $0$ 이상 $p - 1$ 이하이고 법 $p$로 $x_{i+1}$과 합동이므로 나머지의 성질에 의해 같습니다. 곧 $y^{(p)}$는 $f_p$를 되풀이한 수열입니다. 유한집합에서 함수를 되풀이한 수열의 (3)을 원소가 $p$개인 집합에 쓰면 $\nu_p \le p$입니다.

자연수 $i$에서 $p \mid d_i$이면 $d_i \mid x_{2i} - x_i$이므로 추이성에 의해 $p \mid x_{2i} - x_i$입니다. 거꾸로 $p \mid x_{2i} - x_i$이면 $p$는 $x_{2i} - x_i$와 $n$의 공약수이므로 [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]에 의해 $p \mid d_i$입니다. $p \mid x_{2i} - x_i$인 것은 $x_{2i} \equiv x_i \pmod p$인 것이고, 나머지의 성질에 의해 이것은 정확히 $y_{2i}^{(p)} = y_i^{(p)}$일 때입니다. 유한집합에서 함수를 되풀이한 수열의 (3)에 의해 $y_{\nu_p}^{(p)} = y_{2\nu_p}^{(p)}$이므로 $p \mid d_{\nu_p}$입니다.

절차는 $d_i \ne 1$인 가장 작은 $i$에서 멈춥니다. $d_i \ge 2$이면 [[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)에 의해 $d_i$를 나누는 소수 $p$가 있고, 그 $p$는 $n$을 나눕니다. 따라서 $d_i \ne 1$인 것은 정확히 $n$을 나누는 어떤 소수 $p$에서 $p \mid d_i$, 곧 $y_i^{(p)} = y_{2i}^{(p)}$일 때입니다. 같은 항목의 (3)에 의해 $y_i^{(p)} = y_{2i}^{(p)}$인 가장 작은 자연수 $i$는 $\nu_p$이므로, $d_i \ne 1$인 가장 작은 $i$는 $\nu_p$들 가운데 가장 작은 것입니다. 그것은 $\nu_q$ 이하이고 $\nu_q \le q$입니다. 횟수는 같은 항목의 (4)와 같이 셉니다.

**(다) 출력 없이 멈추는 때.** 같은 항목의 (3)에 의해 $x_{\nu_n} = x_{2\nu_n}$이므로 $n \mid x_{2\nu_n} - x_{\nu_n}$이고, 추이성과 나머지의 성질에 의해 모든 $p$에서 $y_{\nu_n}^{(p)} = y_{2\nu_n}^{(p)}$입니다. 따라서 $\nu_p \le \nu_n$입니다. 멈추는 번호를 $i^*$라 하면 (나)에 의해 $i^* \le \nu_n$입니다. 출력 없이 멈추는 것은 $d_{i^*} = n$, 곧 $n \mid x_{2i^*} - x_{i^*}$일 때이고, 나머지의 성질에 의해 이것은 $x_{i^*} = x_{2i^*}$일 때입니다. $\nu_n$은 그런 가장 작은 자연수이고 $i^* \le \nu_n$이므로 이것은 정확히 $i^* = \nu_n$일 때입니다. $i^*$는 $\nu_p$들 가운데 가장 작은 것이고 모든 $\nu_p$가 $\nu_n$ 이하이므로, $i^* = \nu_n$인 것은 정확히 모든 $\nu_p$가 $\nu_n$일 때입니다. $n$이 소수이면 $1 < d < n$인 약수가 없으므로 (가)에 의해 출력이 없습니다.

## 예시와 반례

:::example[$n = 8051$, $c = 1$, $x_0 = 2$]
$x_1 = 5$, $x_2 = 26$, $x_3 = 677$, $x_4 = 677^2 + 1 = 458330$을 $8051$로 나눈 나머지 $7474$, $x_6 = 871$입니다. $d_1 = \gcd(21, 8051) = 1$, $d_2 = \gcd(7448, 8051) = 1$, $d_3 = \gcd(194, 8051) = 97$이므로 $97$을 출력합니다. $8051 = 83 \cdot 97$입니다. 법 $97$의 수열은 $2, 5, 26, 95, 5, \dots$이어서 꼬리의 길이 $1$, 주기 $3$이고 $\nu_{97} = 3$입니다. 법 $83$의 수열은 $\nu_{83} = 5$이므로 더 늦습니다. 가장 작은 소인수가 $83$이지만 먼저 잡힌 것은 $97$입니다.
:::

:::example[짝수인 $n$]
$n = 50$, $c = 6$, $x_0 = 1$이면 $x_1 = 7$, $x_2 = 55 - 50 = 5$이고 $d_1 = \gcd(-2, 50) = 2$를 출력합니다. 법 $2$의 수열은 $1, 1, \dots$이어서 $\nu_2 = 1$입니다.
:::

:::counterexample[모든 소인수가 같은 번호에서 잡히는 경우]
$n = 8051$, $c = 5$, $x_0 = 2$이면 $d_1, \dots, d_{13}$은 모두 $1$이고 $x_{14} = x_{28} = 4852$여서 $d_{14} = 8051$입니다. 법 $83$의 수열은 꼬리의 길이 $14$, 주기 $1$이고 법 $97$의 수열은 꼬리의 길이 $0$, 주기 $14$여서 $\nu_{83} = \nu_{97} = 14$입니다. (다)의 경우이고, 출력 없이 멈춥니다.
:::

:::counterexample[$c = -2$, $x_0 = 2$인 경우]
$2^2 - 2 = 2$이므로 수열은 $2, 2, 2, \dots$이고, $n$이 무엇이든 $d_1 = \gcd(0, n) = n$이어서 첫 번에 출력 없이 멈춥니다. 모든 $p$에서 $\nu_p = 1$이기 때문입니다. 출처는 실제로 $c$로 $0$과 $-2$를 쓰지 않는다고 적습니다.
:::

## 확인 질문

:::check[$n = 91$, $c = 1$, $x_0 = 2$이면 무엇이 출력됩니까?]
$x_1 = 5$, $x_2 = 26$이고 $d_1 = \gcd(21, 91) = 7$이므로 $7$이 출력됩니다. 법 $7$의 수열은 $2, 5, 5, \dots$이어서 $\nu_7 = 1$이고, 법 $13$의 수열은 $\nu_{13} = 4$입니다.
:::

:::check[(나)의 어림 "가장 작은 소인수 $q$ 이하"는 $n$을 $2, 3, 4, \dots$로 나누어 보는 것보다 나은 말입니까?]
아닙니다. $2, 3, \dots, q$로 차례로 나누어 보아도 $q - 1$번째 나눗셈에서 $q$를 찾습니다. (나)는 이 방법이 끝없이 돌지 않고 그만큼 안에 멈춘다는 것만 보장합니다. 이 방법을 쓰는 까닭은 그보다 훨씬 일찍 멈추리라는 기대이고, 그 기대는 이 항목이 증명하지 않습니다.
:::
