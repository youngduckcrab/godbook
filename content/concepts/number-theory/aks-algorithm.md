---
title: AKS 판정
title_en: The AKS Primality Test
aliases: [AKS 알고리즘, 아그라왈–카얄–삭세나 판정, AKS algorithm, Agrawal-Kayal-Saxena primality test]
kind: method
field: number-theory
msc: ["11Y11", "11Y16"]
level: undergrad
summary: "2 이상인 아무 정수 n 이나 받아 소수인지 합성수인지를 언제나 맞게 내놓는 절차이다. 완전 거듭제곱인지 보고, 작은 수로 나누면서 법 r 에서 n 의 위수가 큰 소수 r 을 찾은 뒤, 1의 r제곱근을 붙인 환에서 r − 2개의 등식을 확인한다. 절차가 끝난다는 것과 답이 맞다는 것을 보이고, r 과 곱셈의 횟수를 n 의 이진 자릿수의 식으로 어림한다."
requires: [divisibility, prime-number, division-theorem, congruence-modulo-n, congruence-arithmetic, laws-of-exponents-for-integers, fermats-little-theorem, order-modulo-n, natural-logarithm, laws-of-logarithm, power-of-a-real-number, double-and-add, power-by-repeated-squaring-in-a-ring, perfect-power-test, well-ordering-principle, aks-modulus-exists, aks-cyclotomic-quotient-ring, aks-theorem, legendre-symbol, legendre-symbol-of-two, quadratic-reciprocity]
sources:
  - ref: schoof-four-primality-testing-algorithms
    loc: "2절 A deterministic polynomial time primality test, Algorithm 2.2와 Proof of correctness, p.8, Running time analysis, pp.8–9"
    checked: original
    note: "출처의 절차는 홀수인 n 에서 (i) 완전 거듭제곱이 아닌지 보고, (ii) n 과 n^i − 1 (i ≤ (log n/ log 2)²) 을 나누지 않는 가장 작은 소수 r 을 찾고, (iii) 0 ≤ j < r − 1 에서 등식을 확인하는 세 단계이다. 이 사이트의 2, 3, 4단계가 차례로 여기에 해당한다. 출처의 증명은 'By definition of r, the number n has no prime divisors ≤ r.' 라고 하지만, r 을 정하는 조건은 r 이 n 을 나누지 않는다는 것이고 r 보다 작은 소수가 n 을 나누는 경우를 막지 않는다. 그래서 이 사이트는 3단계에서 작은 약수를 함께 본다(반례 '$r$의 조건만으로는 작은 소인수가 없다고 할 수 없는 $n = 561$'). 문턱도 (log n/ log 2)² 대신 이진 자릿수 b 의 제곱으로 바꾸어 정수의 셈만으로 확인할 수 있게 했다. 출처는 곱셈의 횟수를 O 기호로 어림한 뒤 보통의 곱셈을 쓰면 전체가 많아야 O((log n)^18) 번의 기본 연산으로 끝난다고 적고, r 의 크기에는 소수 정리의 약한 꼴을 인용해 O((log n)^5) 을 얻는다. (라)는 환의 곱셈과 정수의 곱셈의 횟수만 식으로 센 것이다."
  - ref: menon-understanding-the-aks-algorithm
    loc: "3.2절 The Algorithm, pp.11–12; 3.3절 Proof of Correctness, 첫머리와 Lemma 3.3.1, p.12, Lemma 3.3.8, pp.17–18; 4장 Implementation, pp.19–21; Chapter 6 Conclusions, p.25"
    checked: original
    note: "출처의 절차는 위수가 log² n 보다 큰 가장 작은 r (소수가 아니어도 된다)을 찾은 뒤 r 이하의 a 와 n 의 최대공약수를 보고, n ≤ r 이면 소수라고 출력하는 단계를 둔다. 3.2절의 뒷부분은 (n, r) > 1 인 r 을 만나도 찾기를 멈추도록 고쳐 최대공약수를 보는 일을 r 을 찾는 일과 합치고, 4장의 프로그램은 r 을 2 부터 하나씩 늘린다. 이 사이트의 3단계도 그 일들을 함께 한다. 출처의 등식은 X^r − 1 을 법으로 한 것이고 a 의 범위도 다르다. Conclusions 는 이 판정이 'still nowhere near to being practical' 이라고 적는다."
  - ref: stein-elementary-number-theory
    loc: "2.4절 Primality Testing, SAGE Example 2.4.5 앞 문단, p.38"
    checked: original
    note: "출처는 자릿수의 다항식으로 눌리는 시간에 소수인지를 정하는 첫 판정을 아그라왈, 카얄, 삭세나가 찾았다고 소개하고, 절차는 다루지 않는다. 참고문헌의 표시는 [AKS02] 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n \ge 2$가 정수라 하자. **AKS 판정**(AKS primality test)은 $n$이 [[prime-number|소수]]인지를 정하는 다음 절차이다. 환 $A_{n,r}$과 $\zeta$는 [[aks-cyclotomic-quotient-ring|법 n의 정수에 1의 r제곱근을 붙인 환]]의 것이다.

1. (자릿수) $2^{b-1} \le n < 2^b$인 자연수 $b$를 구한다. 곧 $b$는 $n$의 [[double-and-add|이진 자릿수]]이고, $n \ge 2$이므로 $b \ge 2$이다.
2. (완전 거듭제곱) [[perfect-power-test|완전 거듭제곱의 판정]]의 (4)로 $n$이 완전 거듭제곱인지 본다. 완전 거듭제곱이면 '합성수'를 출력하고 끝낸다.
3. ($r$ 찾기) $a = 2, 3, 4, \dots$에서 차례로 다음을 한다.
   - $a \mid n$이면, $a = n$일 때 '소수'를, $a < n$일 때 '합성수'를 출력하고 끝낸다.
   - $a \nmid n$이면, $2 \le c < a$인 정수 $c$로 $a$를 나누어 $a$가 소수인지 보고, 소수이면 $1 \le i \le b^2$인 모든 정수 $i$에서 $n^i \not\equiv 1 \pmod a$인지 본다. 둘 다 그러면 $r = a$로 두고 4단계로 간다. 그렇지 않으면 다음 $a$로 간다.
4. (등식) $j = 1, 2, \dots, r - 2$에서 차례로 $A_{n,r}$에서 $(\zeta + j)^n = \zeta^n + j$인지 본다. 하나라도 아니면 '합성수'를 출력하고 끝낸다.
5. (끝내기) '소수'를 출력한다.

$L = \dfrac{\ln n}{\ln 2}$이라 하자($\ln$은 [[natural-logarithm|자연로그]]). 그러면 $1 \le L < b \le L + 1$이다. 이 절차는 다음 성질을 가진다.

- (가) (끝난다) 모든 $n \ge 2$에서 유한 번의 셈으로 끝난다. 3단계에서 보는 $a$는 모두 $n$ 이하이다.
- (나) (답이 맞다) '소수'를 출력하는 것은 정확히 $n$이 소수일 때이고, '합성수'를 출력하는 것은 정확히 $n$이 소수가 아닐 때이다.
- (다) ($r$의 크기) $q \nmid n$이고 $\operatorname{ord}_q(n) > b^2$인 소수 $q$가 있다. 그 가운데 가장 작은 것을 $r_0$이라 하면
  $$
  b^2 < r_0 \le (2L)^7 < (2b)^7
  $$
  이다. $\operatorname{ord}_q(n)$은 [[order-modulo-n|법 q에서 n의 위수]]이다. 3단계에서 보는 $a$는 모두 $r_0$ 이하이고, 4단계로 가면 $r = r_0$이며 $L^2 < b^2 < r < n$이다.
- (라) (셈의 횟수)
  - 2단계에서 거듭제곱을 $n$과 견주는 일은 $(b-1)(b-2)$번을 넘지 않는다.
  - 3단계에서 나눗셈의 나머지를 구하는 일은 $2r_0^2$번보다 적다.
  - 4단계에서 $A_{n,r}$의 곱셈은 $2(b-1)(r-2)$번을 넘지 않는다. $A_{n,r}$의 원소를 $\zeta^0, \dots, \zeta^{r-2}$의 계수가 $0$ 이상 $n - 1$ 이하인 꼴로 적을 때, 곱셈 하나는 계수끼리의 정수 곱셈 $(r-1)^2$번과, 덧셈·뺄셈, 그리고 $n$으로 나눈 나머지 구하기 $r - 1$번으로 할 수 있다. 그러면 4단계 전체에서 하는 계수끼리의 정수 곱셈은 $2br^3$번보다 적고, 따라서 $(2b)^{22}$번보다 적다.
:::

:::english
Let $n \ge 2$ be an integer. The **AKS primality test** is the following procedure, which decides whether $n$ is prime. The ring $A_{n,r}$ and $\zeta$ are as in the entry on adjoining an $r$th root of $1$ to the integers modulo $n$.

1. (Number of digits) Find the natural number $b$ with $2^{b-1} \le n < 2^b$. That is, $b$ is the number of binary digits of $n$, and $b \ge 2$ since $n \ge 2$.
2. (Perfect powers) Decide by (4) of the entry on testing for perfect powers whether $n$ is a perfect power. If it is, output 'composite' and finish.
3. (Finding $r$) For $a = 2, 3, 4, \dots$ in turn, do the following.
   - If $a \mid n$, output 'prime' when $a = n$ and 'composite' when $a < n$, and finish.
   - If $a \nmid n$, decide whether $a$ is prime by dividing $a$ by the integers $c$ with $2 \le c < a$, and, if $a$ is prime, decide whether $n^i \not\equiv 1 \pmod a$ for every integer $i$ with $1 \le i \le b^2$. If both hold, put $r = a$ and go to step 4. Otherwise go on to the next $a$.
4. (Equalities) For $j = 1, 2, \dots, r - 2$ in turn, decide whether $(\zeta + j)^n = \zeta^n + j$ in $A_{n,r}$. If one of these fails, output 'composite' and finish.
5. (Finishing) Output 'prime'.

Let $L = \dfrac{\ln n}{\ln 2}$, where $\ln$ is the natural logarithm. Then $1 \le L < b \le L + 1$. The procedure has the following properties.

- (a) (It terminates) For every $n \ge 2$ it finishes after finitely many computations. Every $a$ considered in step 3 is at most $n$.
- (b) (The answer is correct) The output is 'prime' exactly when $n$ is prime, and 'composite' exactly when $n$ is not prime.
- (c) (The size of $r$) There is a prime $q$ with $q \nmid n$ and $\operatorname{ord}_q(n) > b^2$. If $r_0$ is the smallest such prime, then
  $$
  b^2 < r_0 \le (2L)^7 < (2b)^7.
  $$
  Here $\operatorname{ord}_q(n)$ is the order of $n$ modulo $q$. Every $a$ considered in step 3 is at most $r_0$, and if the procedure reaches step 4, then $r = r_0$ and $L^2 < b^2 < r < n$.
- (d) (Counting the computations)
  - In step 2 a power is compared with $n$ at most $(b-1)(b-2)$ times.
  - In step 3 the remainder of a division is computed fewer than $2r_0^2$ times.
  - In step 4 at most $2(b-1)(r-2)$ multiplications in $A_{n,r}$ are carried out. If the elements of $A_{n,r}$ are written with coefficients of $\zeta^0, \dots, \zeta^{r-2}$ between $0$ and $n - 1$, then one multiplication can be done with $(r-1)^2$ integer multiplications of coefficients, additions and subtractions, and $r - 1$ computations of a remainder on division by $n$. Then the whole of step 4 uses fewer than $2br^3$, and hence fewer than $(2b)^{22}$, integer multiplications of coefficients.
:::

## 직관

[[aks-theorem|AKS 정리]]는 세 조건 (i), (ii), (iii)과 "완전 거듭제곱이 아니다"를 가정합니다. 절차는 이 가정을 하나씩 확인하는 일을 순서대로 적은 것입니다. 2단계는 완전 거듭제곱을 걸러 내고, 3단계는 (i)과 (ii)를 만족하는 $r$을 마련하며, 4단계는 (iii)을 확인합니다. 2단계나 4단계에서 확인이 어긋나거나 3단계에서 $n$보다 작은 약수가 나오면 $n$은 합성수입니다. 4단계의 등식까지 모두 맞으면 정리가 소수라고 말해 줍니다.

3단계는 두 가지 일을 함께 합니다. $a$를 하나씩 늘리면서 $n$이 $a$로 나누어지는지 보면, $r$에 이르렀을 때 $r$ 이하의 약수가 없다는 것까지 확인한 셈입니다. $n$이 작은 소수이면 $r$을 만나기 전에 $a$가 $n$에 이르러 끝납니다. 이때는 그냥 하나씩 나누어 본 것과 같습니다.

위수의 문턱을 실수 $L^2$이 아니라 정수 $b^2$으로 둔 것은 정수의 셈만으로 확인하기 위해서입니다. $L < b$이므로 문턱이 조금 높아질 뿐 정리의 가정은 그대로 채워집니다. 문턱을 높인 만큼 $r$이 커질 수 있는데, (다)는 [[aks-modulus-exists|n의 위수가 큰 작은 소수]]를 $n$ 대신 $n^2$에 써서 그래도 $(2L)^7$을 넘지 않는다는 것을 보입니다.

$j = 0$의 등식 $\zeta^n = \zeta^n$은 확인할 것이 없으므로 4단계는 $j = 1$에서 시작합니다.

## 왜 올바른가

먼저 $L$과 $b$를 견줍니다. $2 \le n < 2^b$이고 $2^{b-1} \le n$이므로, 자연로그의 (3)과 [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $\ln 2 \le \ln n < b \ln 2$이고 $(b - 1) \ln 2 \le \ln n$입니다. $\ln 2 > 0$으로 나누면 $1 \le L < b \le L + 1$입니다. 특히 $b \le 2L$입니다.

**(가)** 1단계의 $b$는 두 배와 더하기의 (가)에 의해 있고, 2단계는 완전 거듭제곱의 판정의 (4)와 (3)에 의해 유한 번의 셈입니다. 3단계에서 $a$ 하나에 하는 일은 유한하고, $a$가 $n$에 이르면 $n \mid n$이므로 거기에서 끝납니다. 따라서 $a \le n$입니다. 4단계에서 보는 등식은 $r - 2$개이고, $A_{n,r}$의 원소의 꼴은 하나뿐이므로(법 $n$의 정수에 $1$의 $r$제곱근을 붙인 환의 (1)) 계수를 견주어 같은지 정할 수 있습니다.

**(나)** 절차는 끝날 때 둘 가운데 하나를 출력하므로, '합성수'를 출력하면 $n$이 소수가 아니고 '소수'를 출력하면 $n$이 소수라는 것을 보이면 됩니다.

2단계에서 끝났다면 $n = c^k$이고 $c, k \ge 2$이므로 $c$는 $1 < c < n$인 약수이고 $n$은 소수가 아닙니다. 3단계에서 $a < n$인 약수 $a \ge 2$를 만나 끝났다면 역시 소수가 아닙니다. 3단계에서 $a = n$으로 끝났다면 $2 \le c < n$인 정수 $c$는 모두 앞에서 $c \nmid n$으로 확인되었으므로 $n$은 소수입니다.

4단계로 갔다고 합시다. 2단계를 지났으므로 $n$은 완전 거듭제곱이 아닙니다. $2 \le a \le r$인 정수 $a$는 모두 $a \nmid n$이므로 [[aks-theorem|AKS 정리]]의 (i)이 성립합니다. $r$은 소수이고 $1 \le i \le b^2$인 모든 $i$에서 $r \nmid n^i - 1$이므로, [[aks-modulus-exists|n의 위수가 큰 작은 소수]]의 (1)을 $m = b^2$에 쓰면 $\operatorname{ord}_r(n) > b^2 > L^2$이어서 (ii)가 성립합니다. 그러므로 AKS 정리의 (3)에 의해 $n$이 소수인 것은 정확히 (iii)이 성립할 때입니다. $j = 0$의 등식은 언제나 성립하므로 (iii)은 4단계의 등식이 모두 맞다는 것과 같습니다. 따라서 4단계의 '합성수'와 5단계의 '소수'는 모두 맞습니다.

**(다)** $n^2 \ge 4$이고 [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $\dfrac{\ln(n^2)}{\ln 2} = 2L$입니다. n의 위수가 큰 작은 소수의 (2)와 (3)을 $n^2$에 쓰면, $q \nmid n^2$이고 $\operatorname{ord}_q(n^2) > (2L)^2$이며 $q \le (2L)^7$인 소수 $q$가 있습니다. $q \nmid n^2$이므로 $q \nmid n$입니다. $e = \operatorname{ord}_q(n)$이라 하면 [[laws-of-exponents-for-integers|정수의 지수법칙]]의 (3)에 의해 $(n^2)^e = (n^e)^2 \equiv 1 \pmod q$이고, 법 n에서의 위수의 (1)에 의해 $\operatorname{ord}_q(n^2) \le e$입니다. $b \le 2L$이었으므로
$$
b^2 \le (2L)^2 < \operatorname{ord}_q(n^2) \le \operatorname{ord}_q(n)
$$
입니다. 곧 (다)에서 말한 소수가 있으므로 [[well-ordering-principle|정렬 원리]]에 의해 가장 작은 것 $r_0$이 있고, $r_0 \le q \le (2L)^7 < (2b)^7$입니다. 또 $r_0 \nmid n$이므로 [[fermats-little-theorem|페르마의 소정리]]의 (1)과 위수의 (1)에 의해 $\operatorname{ord}_{r_0}(n) \le r_0 - 1$이고, 따라서 $b^2 < r_0$입니다.

3단계가 $a = r_0$에 이르렀다면, $r_0 \nmid n$이고 $r_0$은 소수이며 위수가 $b^2$보다 크므로 $r = r_0$으로 두고 4단계로 갑니다. 그러므로 3단계에서 보는 $a$는 모두 $r_0$ 이하입니다. 거꾸로 4단계로 갔다면 $r$은 $r \nmid n$이고 $\operatorname{ord}_r(n) > b^2$인 소수이므로 $r \ge r_0$이고, 합쳐서 $r = r_0$입니다. 이때 $r$ 이하의 $a$ 가운데 $n$은 없었으므로 $r < n$이고, $L < b$에서 $L^2 < b^2$입니다.

**(라)** *2단계.* 완전 거듭제곱의 판정의 $r$은 여기에서 $b - 1$입니다. $b \ge 3$이면 그 (4)에 의해 견주는 횟수는 $(b-1)(b-2)$번을 넘지 않습니다. $b = 2$이면 볼 지수가 없어 $0$번입니다.

*3단계.* $a$ 하나에서 구하는 나머지는, $n$을 $a$로 나누는 것 하나, $a$를 $2 \le c < a$인 $c$로 나누는 것 $a - 2$개 이하, 그리고 $n^2, n^3, \dots, n^{b^2}$을 $a$로 나누는 것 $b^2 - 1$개 이하입니다. $n^{i+1}$의 나머지는 $n^i$의 나머지와 $n$의 나머지를 곱한 수를 $a$로 나누면 나오므로 한 번씩이면 됩니다. 모두 $a + b^2 - 2$번 이하이고, $a \le r_0$이며 $b^2 < r_0$이므로 $2r_0$번보다 적습니다. $a$는 $2, \dots, r_0$ 가운데 있으므로 $r_0 - 1$개를 넘지 않고, 전체는 $2r_0^2$번보다 적습니다.

*4단계.* $2^{b-1} \le n < 2^b$이므로 [[power-by-repeated-squaring-in-a-ring|환에서 반복 제곱으로 거듭제곱 구하기]]의 (나)에 의해 $(\zeta + j)^n$ 하나는 곱셈 $2(b-1)$번 이하로 구합니다. $\zeta^n$은 $n$을 $r$로 나눈 나머지를 $k$라 할 때 $\zeta^k$이므로($r \nmid n$이어서 $1 \le k \le r - 1$입니다) 곱셈이 필요 없습니다. 등식은 $r - 2$개이므로 $A_{n,r}$의 곱셈은 모두 $2(b-1)(r-2)$번 이하입니다.

곱셈 하나를 봅시다. 두 원소를 $u = u_0 + u_1 \zeta + \cdots + u_{r-2} \zeta^{r-2}$, $v = v_0 + v_1 \zeta + \cdots + v_{r-2} \zeta^{r-2}$으로 적고 계수를 $0$ 이상 $n - 1$ 이하인 정수로 잡습니다. $c_0 = \cdots = c_{r-1} = 0$에서 시작해 $0 \le k, l \le r - 2$인 $(r-1)^2$개의 쌍 $(k, l)$마다 $k + l$을 $r$로 나눈 나머지 $e$를 보고 $c_e$에 $u_k v_l$을 더합니다. $k + l < 2r$이므로 $e$는 $k + l$이거나 $k + l - r$입니다. $\zeta^r = 1$이므로 마지막에 $uv = c_0 + c_1 \zeta + \cdots + c_{r-1} \zeta^{r-1}$이고, $\zeta^{r-1} = -(1 + \zeta + \cdots + \zeta^{r-2})$이므로
$$
\begin{aligned}
uv &= (c_0 - c_{r-1}) + (c_1 - c_{r-1}) \zeta \\
&\quad + \cdots + (c_{r-2} - c_{r-1}) \zeta^{r-2}
\end{aligned}
$$
입니다. 계수 $r - 1$개를 $n$으로 나눈 나머지로 바꾸면 처음의 꼴이 됩니다. 계수끼리의 곱셈은 $(r-1)^2$번입니다.

따라서 4단계 전체의 계수끼리의 곱셈은
$$
2(b-1)(r-2)(r-1)^2 < 2br^3
$$
번 이하이고, (다)의 $r < (2b)^7$에 의해 $2br^3 < 2b \cdot (2b)^{21} = (2b)^{22}$입니다.

## 예시와 반례

:::example[$n = 13$과 $n = 91$은 3단계에서 끝난다]
$n = 13$이면 $2^3 \le 13 < 2^4$이므로 $b = 4$이고, $13$은 완전 거듭제곱이 아닙니다. (다)에 의해 $r_0 > b^2 = 16$이므로 $r_0$을 만나기 전에 $a = 13$에 이르고 '소수'를 출력합니다.

$n = 91$이면 $2^6 \le 91 < 2^7$이므로 $b = 7$이고 $r_0 > 49$입니다. $a = 2, 3, 4, 5, 6$은 $91$을 나누지 않고 $a = 7$이 나누므로 '합성수'를 출력합니다.
:::

:::example[$n = 361$은 2단계에서 끝난다]
$2^8 \le 361 < 2^9$이므로 $b = 9$이고 지수 $k = 2, \dots, 8$을 봅니다. $k = 2$에서 제곱이 $361$ 이하인 가장 큰 자연수는 $19$이고 $19^2 = 361$이므로 완전 거듭제곱입니다. '합성수'를 출력합니다.
:::

:::counterexample[$r$의 조건만으로는 작은 소인수가 없다고 할 수 없는 $n = 561$]
$2^9 \le 561 < 2^{10}$이므로 $b = 10$이고 $b^2 = 100$입니다. 소수 $107$은 $561$을 나누지 않고, $561 = 5 \cdot 107 + 26$입니다. 위수는 $106 = 2 \cdot 53$의 약수입니다. $26^2 = 676 = 6 \cdot 107 + 34$이므로 $26^2 \not\equiv 1$이고, [[legendre-symbol|르장드르 기호]]로
$$
\begin{aligned}
26^{53} &\equiv \left(\frac{26}{107}\right) \\
&= \left(\frac{2}{107}\right)\left(\frac{13}{107}\right) = -1
\end{aligned}
$$
입니다. 합동은 법 $107$에서의 것입니다. $107 \equiv 3 \pmod 8$이어서 [[legendre-symbol-of-two|2의 르장드르 기호]]가 $-1$이고, $13 \equiv 1 \pmod 4$이므로 [[quadratic-reciprocity|이차 상호법칙]]에 의해 $13$의 기호는 $\left(\frac{107}{13}\right) = \left(\frac{3}{13}\right)$이며 $4^2 \equiv 3 \pmod{13}$이어서 $1$이기 때문입니다. 따라서 $\operatorname{ord}_{107}(561) = 106 > 100$입니다.

소수 $107$은 $r$의 조건을 만족하지만 $561 = 3 \cdot 11 \cdot 17$에는 $107$보다 작은 소인수가 있습니다. $a \mid n$을 함께 보지 않으면 AKS 정리의 (i)을 확인한 것이 아닙니다. 위의 절차는 $a = 3$에서 '합성수'를 출력합니다.
:::

## 확인 질문

:::check[$n = 2$, $n = 3$, $n = 4$에서 절차는 어떻게 끝납니까?]
$n = 2$이면 $b = 2$이고, 3단계의 첫 $a = 2$가 $n$과 같으므로 '소수'입니다. $n = 3$이면 $b = 2$이고, $a = 2$는 $3$을 나누지 않으며 $3 \equiv 1 \pmod 2$여서 $r$이 되지 못합니다. 다음 $a = 3$에서 '소수'입니다. $n = 4$이면 $b = 3$이고 $4 = 2^2$이므로 2단계에서 '합성수'입니다.
:::

:::check[2단계를 빼면 증명의 어디가 무너집니까?]
4단계의 등식이 모두 맞을 때 '소수'라고 하는 곳입니다. 2단계가 없으면 AKS 정리의 (1)만 쓸 수 있고, 그것은 $n$이 소수의 거듭제곱이라고만 말합니다. 지수가 $1$이라는 것은 완전 거듭제곱이 아니라는 데서 나옵니다.
:::

:::check[이진 자릿수가 $b = 20$이고 4단계로 갔다면 $r$과 $n$에 관하여 무엇을 알 수 있습니까?]
(다)에 의해 $400 < r < n$이고, $r$ 이하의 정수 $a \ge 2$는 모두 $n$을 나누지 않습니다. 그래서 $n$이 합성수라면 소인수는 모두 $400$보다 큽니다. 위쪽으로는 $r < 40^7$이라는 어림을 얻는데, $n < 2^{20}$이므로 이 크기에서는 $r < n$이 더 좋은 어림입니다.
:::
