---
title: 양자 위수 찾기
title_en: Quantum Order Finding
aliases: [quantum order finding, order finding algorithm, 위수 찾기 알고리즘, 양자 위수 찾기 알고리즘, 어림 분모, period finding modulo n]
kind: theorem
field: quantum-theory
msc: ["81P68", "68Q12", "11Y16"]
level: undergrad
summary: "법 n 에서 a 의 위수 r 을 위상 추정과 연분수로 구하는 절차를 다룬다. 한 번에 r 이 나올 확률이 (4/π²)φ(r)/r 이상이고, 두 번 독립으로 하여 얻은 두 수의 최소공배수가 r 일 확률이 8/π⁴ 이상임을 증명한다. 나온 수가 r 이 아닐 때 무엇을 알 수 있고 무엇을 알 수 없는지도 밝힌다."
requires: [quantum-register, pauli-and-hadamard-operators, quantum-circuit, controlled-gates, quantum-fourier-transform-circuit, phase-estimation, modular-multiplication-operator, reversible-computation-of-functions, rational-legendre-criterion, convergent-determinant-identity, rational-numbers-field, order-modulo-n, euler-phi-function, euler-phi-is-multiplicative, euler-phi-of-prime-power, distinct-prime-factors-bound, coprime-to-modulus, greatest-common-divisor, least-common-multiple, prime-factorization-exists, congruence-modulo-n, discrete-probability-space, product-probability-space, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, floor-function]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 7, 7.3절 Shor's algorithm, pp.217–227"
    checked: original
    note: "위수 찾기 문제(p.217), 고유벡터 하나로 위수를 읽는 방법(pp.222–224), 연분수로 분수를 되찾는 사실(p.225), 여러 번 되풀이해 최소공배수를 구한다는 것(pp.225–226), 고유벡터 대신 1 의 기준 기저 벡터를 넣는 것(p.226), 비용(p.227)이 있다. 최소공배수가 위수일 확률은 증명 없이 말한다. (5)의 상수 8/π⁴ 은 (2)의 하한 4/π² 의 제곱에 1/2 을 곱한 것이다. 예시 '$n = 21$, $a = 2$'에 쓴 위수 6 은 p.217 의 법 21 의 위수의 예에 있다."
  - ref: cleve-quantum-algorithms-revisited
    loc: "6절 The Order-Finding Problem, pp.12–13"
    checked: original
    note: "나온 수를 거듭제곱으로 확인하는 것(p.12)과, 두 번 독립으로 하여 얻은 두 분자가 서로소일 확률을 소수의 제곱의 역수의 합으로 어림하는 것(p.13 의 식 (6.3))이 있다. 출처의 하한은 0.54 이다. (5)의 증명은 이 어림을 쓰되, 두 수가 서로소라는 조건 대신 두 수와 r 에 공통인 소인수가 없다는 조건을 쓰고, 합의 어림을 1/2 로 잡는다."
  - ref: de-wolf-quantum-computing
    loc: "5.3절, 5.4절, pp.39–42; 5장 연습문제 2, p.42"
    checked: original
    note: "인수분해할 수를 N, 레지스터의 크기를 q 로 적고, p.39 는 q 를 N² 과 2N² 사이의 2 의 거듭제곱으로 잡는다. 이 항목의 n 이 출처의 N 이고 N 이 출처의 q 이다. p.40 은 φ(r)/r 이 1/log log r 의 상수배보다 크다는 것을 인용한다. 이 항목의 (4)는 그보다 약한 1/(s + 1) 을 증명한다. p.40 의 각주 3 은 되풀이하는 횟수를 O(log log N)에서 상수로 줄일 수 있다고 적는다. 두 번으로 상수의 확률을 얻는 (5)와 같은 방향이다. pp.41–42 가 연분수로 분모를 되찾는 부분이다. p.40 의 주기가 q 를 나누는 경우와, 7 의 거듭제곱을 10 으로 나눈 나머지를 q = 128 로 다루는 연습문제 2 는 예시 '$n = 15$, $a = 2$'와 같은 발상이다. 셋 다 위수가 레지스터의 크기를 나눈다."
  - ref: sqir-verified-quantum-algorithms
    loc: "examples/shor/Shor.v:58 OF_post, :861 QPE_MMI_correct; Main.v:79 shor_body_returns_order; EulerTotient.v:116 ϕ_n_over_n_lowerbound"
    checked: original
    note: "고유벡터마다 가장 가까운 결과가 나올 확률이 4/(π² r) 이상이라는 것과, 한 번에 위수가 나올 확률의 하한을 형식 증명한다. 하한의 꼴은 κ/(log₂ n)⁴ 이다. φ(n)/n 이 e^{−2}/⌊log₂ n⌋⁴ 이상이라는 보조정리에서 나온 것이고, 이 항목의 (4)가 같은 자리에 쓰인다. 출처의 후처리는 연분수의 분모를 차례로 보며 a 의 거듭제곱이 1 이 되는 첫 분모를 낸다. 이 항목은 가까운 분수의 분모 하나만 본다."
  - ref: lomonaco-rosetta-stone
    loc: "13.4–13.10절, pp.64–80"
    checked: original
    note: "한 번의 절차가 같은 내용이다. Q 를 N² ≤ Q < 2N² 인 2 의 거듭제곱으로 잡고(p.64), 결과마다의 확률의 하한(Proposition 2, p.70)과 한 번에 위수를 얻을 확률의 하한 (4/π²)·(φ(P)/P)·(1 − 1/N)²(Proposition 3, p.73)을 적는다. (3)은 마지막 인수가 없는 꼴이다. 출처의 후처리는 수렴분수의 분모를 차례로 시험한다(p.75). 13.10절은 법 91 에서 3 의 위수 6 을 찾는 예이고, 위수가 레지스터의 크기를 나누지 않는 점이 예시 '$n = 21$, $a = 2$'와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터와 작용소는 [[quantum-register|레지스터와 상태공간]]의 것이고, $M_a$와 비트열의 전단사 $f_a$, $e_y = e_{[y]}$는 [[modular-multiplication-operator|법 n 의 곱셈 작용소]], 위상 추정, "결과가 $k$이다", $q_\theta(k)$는 [[phase-estimation|위상 추정]]의 것이다. (7)에 쓰는 양자 회로와 게이트는 [[quantum-circuit|양자 회로와 게이트]], $\mathsf{H}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]], $C(U)$는 [[controlled-gates|제어 게이트]], $\operatorname{val}$과 $\mathsf{Q}_m$은 [[quantum-fourier-transform-circuit|푸리에 변환의 회로]], $\Pi_f$는 [[reversible-computation-of-functions|함수의 가역 계산]]의 것이다. 합동은 [[congruence-modulo-n|합동]]의 것이다. 수렴분수와 "$M$에 대한 가까운 분수"는 [[rational-legendre-criterion|유리수의 수렴분수 판정]], $\operatorname{ord}_n(a)$는 [[order-modulo-n|법 n에서의 위수]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], $\gcd$는 [[greatest-common-divisor|최대공약수]], $\operatorname{lcm}$은 [[least-common-multiple|최소공배수]], 서로 다른 소인수의 개수는 [[distinct-prime-factors-bound|서로 다른 소인수의 개수]]의 (1)의 것이다. 이산 확률공간은 [[discrete-probability-space|이산 확률공간]], 곱 확률공간은 [[product-probability-space|곱 확률공간과 베르누이 시행]], $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

$n \ge 2$가 정수이고 $a$가 $\gcd(a, n) = 1$인 정수이며 $r = \operatorname{ord}_n(a)$라 하자. $m$은
$$
n^2 \le 2^m < 2n^2
$$
인 자연수이고 $N = 2^m$이다. 이런 $m$은 정확히 하나 있다(아래 증명).

**어림 분모.** $k$가 $0 \le k \le N - 1$인 정수라 하자. 유리수 $\tfrac{k}{N}$의 수렴분수 $\tfrac{p_j}{q_j}$ 가운데 $n$에 대한 가까운 분수가 있으면, 곧
$$
q_j < n, \qquad \Bigl| \frac{k}{N} - \frac{p_j}{q_j} \Bigr| \le \frac{1}{2n^2}
$$
인 것이 있으면 그 $q_j$를 $D(k)$라 하고, 없으면 $D(k) = 1$이라 한다. 그런 $j$가 여럿이어도 $q_j$는 모두 같다(아래 증명). $D(k)$를 $k$의 **어림 분모**라 한다. $D(k)$는 $n$, $N$, $k$만으로 계산되고 $r$을 쓰지 않는다.

**절차.** (한 번) $e_1$로 하는 $M_a$의 위상 추정을 하고, 결과가 $k$이면 $D(k)$를 낸다. (두 번) 이것을 서로 독립으로 두 번 하여 결과가 $k$, $k'$이면 $R = \operatorname{lcm}(D(k), D(k'))$을 낸다.

한 번의 위상 추정에서 결과가 $k$일 확률을 $p_a(k)$로 쓴다. 두 번의 절차의 확률은 $\{0, 1, \dots, N - 1\}$ 위의 이산 확률공간을 $p_a$로 정한 것 둘의 곱 확률공간에서 잰다. 곧 $(k, k')$의 확률은 $p_a(k)p_a(k')$이다.

다음이 성립한다.

1. (결과의 확률) $0 \le k \le N - 1$인 모든 정수 $k$에서
   $$
   p_a(k) = \frac{1}{r} \sum_{c=0}^{r-1} q_{c/r}(k)
   $$
   이다.
2. (가까운 결과) $c$가 $0 \le c \le r - 1$인 정수라 하자.
   - (i) $0 \le k \le N - 1$인 정수 $k$가 $\bigl| \tfrac{c}{r} - \tfrac{k}{N} \bigr| \le \tfrac{1}{2N}$을 만족하면 $q_{c/r}(k) \ge \tfrac{4}{\pi^2}$이고, $D(k)$는 $r$을 $\gcd(c, r)$로 나눈 몫이다.
   - (ii) (i)의 조건을 만족하는 $k$가 있다.
3. (한 번) $D(k) = r$일 확률은
   $$
   \frac{4}{\pi^2} \cdot \frac{\varphi(r)}{r}
   $$
   이상이다.
4. ($\tfrac{\varphi(r)}{r}$의 하한) $r$의 서로 다른 소인수의 개수를 $s$라 하면
   $$
   \frac{\varphi(r)}{r} \ge \frac{1}{s + 1} \ge \frac{1}{1 + \frac{\ln r}{\ln 2}}
   $$
   이다.
5. (두 번) $R = r$일 확률은 $\tfrac{8}{\pi^4}$ 이상이다.
6. (확인) $1 \le D(k) \le n - 1$이다. 자연수 $R$에 대하여 $a^R \equiv 1 \pmod n$인 것은 정확히 $r \mid R$일 때이다. 따라서 절차가 낸 수가 이 합동식을 만족하면 그 수는 $r$의 배수이다. $r$과 같다는 결론은 나오지 않는다.
7. (회로) $l$이 $n \le 2^l$인 자연수이고, $j \ge 0$에 대하여 $a^{2^j}$을 $n$으로 나눈 나머지를 $a_j$라 하자. [[phase-estimation|위상 추정]]의 (7)의 회로를 $Y = \mathbb{Z}_2^l$, $U = \Pi_{f_a}$로 두고 만들어 $e_0 \otimes e_{0 \cdots 01}$에 쓴 뒤 앞의 $m$ 큐비트를 기준 측정으로 재면, $\operatorname{val}$의 값이 $k$인 비트열이 나올 확률은 $p_a(k)$이다. 이 회로의 게이트는 다음과 같다.
   - $m$개의 $\mathsf{H}$
   - $0 \le j \le m - 1$인 $j$마다 하나씩, 모두 $m$개의 제어 게이트 $C(\Pi_{f_{a_j}})$
   - $\mathsf{Q}_m^*$의 회로의 게이트 $\tfrac{m(m+1)}{2} + \lfloor \tfrac{m}{2} \rfloor$개

   또 $m < 1 + \tfrac{2 \ln n}{\ln 2}$이다.
:::

:::english
Registers and operators are as in the entry on registers and state spaces; $M_a$, the bijection $f_a$ of bit strings and $e_y = e_{[y]}$ are from the multiplication operator modulo $n$; phase estimation, "the outcome is $k$" and $q_\theta(k)$ are from phase estimation. Quantum circuits and gates, $\mathsf{H}$, $C(U)$, $\operatorname{val}$, $\mathsf{Q}_m$ and $\Pi_f$, used in (7), and congruence are as in their entries. Convergents and "close fraction for $M$" are from Legendre's criterion for rational numbers; $\operatorname{ord}_n(a)$, $\varphi$, $\gcd$, $\operatorname{lcm}$, the number of distinct prime factors, discrete probability spaces, product probability spaces and $\ln$ are as in their entries.

Let $n \ge 2$ be an integer, let $a$ be an integer with $\gcd(a, n) = 1$, and let $r = \operatorname{ord}_n(a)$. Let $m$ be the positive integer with $n^2 \le 2^m < 2n^2$, and put $N = 2^m$. There is exactly one such $m$ (proved below).

**The approximate denominator.** Let $k$ be an integer with $0 \le k \le N - 1$. If some convergent $\tfrac{p_j}{q_j}$ of the rational number $\tfrac{k}{N}$ is a close fraction for $n$, that is, if
$$
q_j < n, \qquad \Bigl| \frac{k}{N} - \frac{p_j}{q_j} \Bigr| \le \frac{1}{2n^2},
$$
let $D(k)$ be that $q_j$; otherwise let $D(k) = 1$. If there are several such $j$, the $q_j$ are all equal (proved below). We call $D(k)$ the **approximate denominator** of $k$. It is computed from $n$, $N$ and $k$ alone, without using $r$.

**The procedure.** (Once) Perform phase estimation with $M_a$ and $e_1$, and if the outcome is $k$, output $D(k)$. (Twice) Do this twice independently, and if the outcomes are $k$ and $k'$, output $R = \operatorname{lcm}(D(k), D(k'))$.

We write $p_a(k)$ for the probability that one phase estimation has outcome $k$. Probabilities for the procedure run twice are taken in the product of two copies of the discrete probability space on $\{0, 1, \dots, N - 1\}$ given by $p_a$. Thus $(k, k')$ has probability $p_a(k)p_a(k')$.

The following hold.

1. (Probability of an outcome) For every integer $k$ with $0 \le k \le N - 1$,
   $$
   p_a(k) = \frac{1}{r} \sum_{c=0}^{r-1} q_{c/r}(k).
   $$
2. (Close outcomes) Let $c$ be an integer with $0 \le c \le r - 1$.
   - (i) If an integer $k$ with $0 \le k \le N - 1$ satisfies $\bigl| \tfrac{c}{r} - \tfrac{k}{N} \bigr| \le \tfrac{1}{2N}$, then $q_{c/r}(k) \ge \tfrac{4}{\pi^2}$, and $D(k)$ is the quotient of $r$ by $\gcd(c, r)$.
   - (ii) There is a $k$ satisfying the condition in (i).
3. (Once) The probability that $D(k) = r$ is at least
   $$
   \frac{4}{\pi^2} \cdot \frac{\varphi(r)}{r}.
   $$
4. (A lower bound for $\tfrac{\varphi(r)}{r}$) If $s$ is the number of distinct prime factors of $r$, then
   $$
   \frac{\varphi(r)}{r} \ge \frac{1}{s + 1} \ge \frac{1}{1 + \frac{\ln r}{\ln 2}}.
   $$
5. (Twice) The probability that $R = r$ is at least $\tfrac{8}{\pi^4}$.
6. (Checking) We have $1 \le D(k) \le n - 1$. For a positive integer $R$, $a^R \equiv 1 \pmod n$ if and only if $r \mid R$. Hence if the number output by the procedure satisfies this congruence, it is a multiple of $r$. It does not follow that it equals $r$.
7. (Circuit) Let $l$ be a positive integer with $n \le 2^l$, and for $j \ge 0$ let $a_j$ be the remainder of $a^{2^j}$ on division by $n$. Take the circuit in (7) of phase estimation with $Y = \mathbb{Z}_2^l$ and $U = \Pi_{f_a}$, apply it to $e_0 \otimes e_{0 \cdots 01}$, and measure the first $m$ qubits in the standard basis. Then the bit string whose value under $\operatorname{val}$ is $k$ occurs with probability $p_a(k)$. The gates of this circuit are as follows.
   - $m$ gates $\mathsf{H}$
   - $m$ controlled gates in all, one $C(\Pi_{f_{a_j}})$ for each $j$ with $0 \le j \le m - 1$
   - the $\tfrac{m(m+1)}{2} + \lfloor \tfrac{m}{2} \rfloor$ gates of the circuit for $\mathsf{Q}_m^*$

   Moreover $m < 1 + \tfrac{2 \ln n}{\ln 2}$.
:::

## 직관

$e_1$은 $M_a$의 고유벡터 $w_0, \dots, w_{r-1}$을 고르게 더한 것입니다. 그래서 위상 추정의 결과는 $c$를 $0, \dots, r - 1$에서 고르게 고른 다음 $\tfrac{c}{r}$를 어림한 것과 같은 확률로 나옵니다. 어림이 충분히 가까우면 연분수가 $\tfrac{c}{r}$를 되찾아 줍니다. 되찾는 것은 기약분수이므로, 분모로 $r$이 그대로 나오는 것은 $c$와 $r$이 서로소일 때입니다. $c$와 $r$에 공통인 약수가 있으면 $r$의 진약수가 나옵니다.

한 번의 확률 (3)의 $\tfrac{\varphi(r)}{r}$는 서로소인 $c$가 뽑힐 비율입니다. (4)의 마지막 하한은 $r$이 커지면 $0$으로 갑니다. 두 번 하면 사정이 나아집니다. $c$와 $r$에 공통인 약수 때문에 잃은 부분은, $c'$이 그 약수의 소인수를 모두 피하면 $c'$ 쪽에서 되찾을 수 있습니다. 그래서 $c$, $c'$, $r$ 셋 모두에 공통인 소인수만 없으면 최소공배수가 $r$이 됩니다. 이것은 $r$이 무엇이든 절반 이상의 쌍에서 일어나고, (5)의 하한에는 $r$이 나타나지 않습니다.

(3)에는 위상 추정의 (6)의 (ii)를 그대로 쓸 수 있습니다. 좋은 $c$의 집합과 좋은 결과의 집합이 하나씩이기 때문입니다. (5)는 다릅니다. 두 번째 결과 $k'$이 좋은지가 첫 번째 결과 $k$에 달려 있으므로 좋은 결과의 집합을 하나 정해 둘 수 없습니다. 그래서 (1)의 식을 두 번 곱해 쌍 $(c, c')$마다 확률을 더합니다.

어림이 나쁘면 $D(k)$는 $r$의 약수도 배수도 아닌 수가 될 수 있습니다. (6)의 확인은 그런 수를 걸러 내지만, 통과한 수가 $r$의 배수라는 것까지만 알려 줍니다.

## 증명

:::idea
$r < n$이고 $N \ge n^2$이므로, $\tfrac{c}{r}$에서 $\tfrac{1}{2N}$ 이내인 $\tfrac{k}{N}$에 대하여 $\tfrac{c}{r}$는 $n$에 대한 가까운 분수이다. 그런 분수의 값은 하나뿐이므로 연분수로 얻은 기약분수의 분모가 $\tfrac{c}{r}$의 기약분수의 분모이다. 나머지는 좋은 $c$와 좋은 쌍 $(c, c')$의 개수를 세는 일이다.
:::

:::hint
위상 추정의 (4)의 (ii)는 $\bigl| \tfrac{c}{r} - \tfrac{k}{N} - z \bigr| \le \tfrac{1}{2N}$인 정수 $z$가 있다고만 합니다. $\tfrac{c}{r} \le 1 - \tfrac{1}{r}$과 $r < n \le N$을 써서 $z = 0$임을 확인해 봅시다.
:::

:::hint
(5)에서 $L = \operatorname{lcm}(D(k), D(k'))$이고 $r = Lu$이면 $u$는 $c$와 $c'$을 모두 나눕니다.
:::

:::hint
소수 $p$가 $r$을 나눌 때 $c$와 $c'$이 모두 $p$의 배수인 쌍은 $\bigl( \tfrac{r}{p} \bigr)^2$개입니다. $\tfrac{1}{p^2}$의 합은 $p = 2$를 떼어 내고 $\tfrac{1}{(2t+1)^2} < \tfrac{1}{4t(t+1)}$로 어림해 봅시다.
:::

:::proof
위상 추정을 **E**, 유리수의 수렴분수 판정을 **L** 로 줄여 쓴다. $K = \{0, 1, \dots, r - 1\}$로 두고, $c \in K$마다 $\theta_c = \tfrac{c}{r}$로 둔다. [[order-modulo-n|법 n에서의 위수]]의 (4)와 오일러 피 함수의 (3)에 의해 $1 \le r \le \varphi(n) \le n - 1$이다.

**$m$이 하나 있다.** $\lambda = \bigl\lfloor \tfrac{\ln(n^2)}{\ln 2} \bigr\rfloor$로 두면 $\lambda \ge 0$이고 $\lambda \ln 2 \le \ln(n^2) < (\lambda + 1) \ln 2$이다([[floor-function|바닥 함수]]의 (1), $\ln 2 > 0$). [[laws-of-logarithm|로그의 성질]]의 (3)과 자연로그의 (3)에 의해 $2^\lambda \le n^2 < 2^{\lambda+1}$이다. $2^\lambda = n^2$이면 $m = \lambda$로, $2^\lambda < n^2$이면 $m = \lambda + 1$로 두면 $n^2 \le 2^m < 2n^2$이다. $n^2 \ge 4$이므로 $m \ge 1$이다. $m < m'$이고 $2^m \ge n^2$이면 $2^{m'} \ge 2 \cdot 2^m \ge 2n^2$이므로 이런 $m$은 하나뿐이다.

**어림 분모가 정해진다.** $\tfrac{p_j}{q_j}$와 $\tfrac{p_{j'}}{q_{j'}}$이 모두 $n$에 대한 가까운 분수이면 L 의 (2)의 (i)에 의해 두 수는 같다. [[convergent-determinant-identity|수렴분수의 행렬식 항등식과 기약성]]의 (4)의 (i)에 의해 둘 다 기약분수 꼴이므로, [[rational-numbers-field|유리수체]]의 (2)의 (iii)에 의해 $q_j = q_{j'}$이다.

**(1)** 법 n 의 곱셈 작용소의 (2)에 의해 $(w_c)_{c \in K}$는 정규직교 족이고 $M_aw_c = \exp(2\pi i\theta_c)w_c$이며, 그 (3)에 의해 $e_1 = \sum_{c \in K} \tfrac{1}{\sqrt{r}}w_c$이다. E 의 (6)의 (i)을 $\alpha_c = \tfrac{1}{\sqrt{r}}$로 쓰면 된다.

**(2)** (i) E 의 (4)의 (i)을 $z = 0$으로 쓰면 $q_{c/r}(k) \ge \tfrac{4}{\pi^2}$이다. $g = \gcd(c, r)$, $c = gu$, $r = gt$라 하자. $\gcd(u, t) = 1$이다. 실제로 $u$와 $t$의 공약수 $d \ge 1$에 대하여 $gd$는 $c$와 $r$의 공약수이므로 $gd \le g$이고 $d = 1$이다. $t \le r < n$이고
$$
\Bigl| \frac{k}{N} - \frac{u}{t} \Bigr| = \Bigl| \frac{k}{N} - \frac{c}{r} \Bigr| \le \frac{1}{2N} \le \frac{1}{2n^2}
$$
이므로 $\tfrac{u}{t}$는 $\tfrac{k}{N}$의 $n$에 대한 가까운 분수이다. L 의 (2)의 (iii)에 의해 가까운 분수인 수렴분수 $\tfrac{p_j}{q_j}$가 있고 $\tfrac{p_j}{q_j} = \tfrac{u}{t}$이다. 두 분수가 모두 기약분수 꼴이므로 $D(k) = q_j = t$이다.

(ii) E 의 (4)의 (ii)에 의해 $0 \le k \le N - 1$인 정수 $k$와 정수 $z$가 있어 $\bigl| \tfrac{c}{r} - \tfrac{k}{N} - z \bigr| \le \tfrac{1}{2N}$이다. $z = 0$임을 보이면 된다. $0 \le \tfrac{c}{r} \le 1 - \tfrac{1}{r}$이고 $0 \le \tfrac{k}{N} \le 1 - \tfrac{1}{N}$이다. $z \ge 1$이면
$$
\frac{c}{r} - \frac{k}{N} - z \le \frac{c}{r} - 1 \le -\frac{1}{r} < -\frac{1}{2N}
$$
이다($r < n \le N$). $z \le -1$이면
$$
\begin{aligned}
\frac{c}{r} - \frac{k}{N} - z &\ge -\Bigl( 1 - \frac{1}{N} \Bigr) + 1 \\
&= \frac{1}{N} > \frac{1}{2N}
\end{aligned}
$$
이다. 둘 다 조건에 어긋난다.

**(3)** $K' = \{c \in K : \gcd(c, r) = 1\}$, $S = \{k : 0 \le k \le N - 1,\ D(k) = r\}$로 두자. $c \in K'$이면 (2)에 의해 $\bigl| \theta_c - \tfrac{k}{N} \bigr| \le \tfrac{1}{2N}$인 $k$가 있고 $D(k) = r$, 곧 $k \in S$이다. 따라서 E 의 (6)의 (ii)에 의해 결과가 $S$에 속할 확률은 $\tfrac{4}{\pi^2} \cdot \tfrac{|K'|}{r}$ 이상이다. $r = 1$이면 $\gcd(0, 1) = 1$이므로 $K' = \{0\}$이고 $|K'| = 1 = \varphi(1)$이다. $r \ge 2$이면 $\gcd(0, r) = r \ne 1$이므로 오일러 피 함수의 (3)에 의해 $K' = P_r$이고 $|K'| = \varphi(r)$이다.

**(4)** $r = 1$이면 $s = 0$이고 세 수가 모두 $1$이다. $r \ge 2$라 하고 $r$의 소인수를 작은 것부터 $\rho_1 < \rho_2 < \dots < \rho_s$, $r$에서 $\rho_t$의 지수를 $\epsilon_t$라 하자. 서로 다른 소인수의 개수의 (4)에 의해 $r = \rho_1^{\epsilon_1} \cdots \rho_s^{\epsilon_s}$이고 인자들은 둘씩 서로소이다. 앞의 인자들의 곱은 다음 인자와 서로소이므로([[coprime-to-modulus|법과 서로소인 수의 성질]]의 (3)) [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)을 되풀이해 쓸 수 있고, [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)과 함께
$$
\begin{aligned}
\varphi(r) &= \prod_{t=1}^{s} \rho_t^{\epsilon_t - 1}(\rho_t - 1) \\
&= r \prod_{t=1}^{s} \Bigl( 1 - \frac{1}{\rho_t} \Bigr)
\end{aligned}
$$
이다. $\rho_1 \ge 2$이고 $\rho_{t+1} \ge \rho_t + 1$이므로 $\rho_t \ge t + 1$이다. 따라서
$$
\frac{\varphi(r)}{r} \ge \prod_{t=1}^{s} \frac{t}{t + 1} = \frac{1}{s + 1}
$$
이다. 서로 다른 소인수의 개수의 (3)에 의해 $s \le \tfrac{\ln r}{\ln 2}$이므로 둘째 부등식이 성립한다.

**(5)** 쌍 $(c, c') \in K \times K$ 가운데 $r$, $c$, $c'$을 모두 나누는 소수가 없는 것 전체의 집합을 $G$라 하자.

(최소공배수) $(c, c') \in G$이고 $k$, $k'$이 $c$, $c'$에 대하여 (2)의 (i)의 조건을 만족한다고 하자. $g = \gcd(c, r)$이면 (2)에 의해 $r = g\,D(k)$이고, $r = \gcd(c', r)\,D(k')$이다. $r$은 $D(k)$와 $D(k')$의 공배수이므로 [[least-common-multiple|최소공배수]]의 (2)에 의해 $L = \operatorname{lcm}(D(k), D(k'))$은 $r$을 나눈다. $r = Lu$, $L = D(k)v$라 하면 $g\,D(k) = D(k)vu$이므로 $g = vu$이고, $u \mid g \mid c$이다. 같은 까닭으로 $u \mid c'$이고, $u \mid r$이다. $u \ge 2$이면 [[prime-factorization-exists|소인수분해의 존재]]에 의해 $u$를 나누는 소수가 있고, 그것이 $r$, $c$, $c'$을 모두 나누므로 $(c, c') \in G$에 어긋난다. 따라서 $u = 1$이고 $L = r$이다.

(좋은 쌍의 개수) $r$의 소인수 $p$마다 $K$의 원소 가운데 $p$의 배수는 $0 \le v < \tfrac{r}{p}$인 정수 $v$에 대한 $pv$들이고 $\tfrac{r}{p}$개이다. $G$에 속하지 않는 쌍은 $c$와 $c'$이 모두 $p$의 배수인 $r$의 소인수 $p$를 가지므로
$$
r^2 - |G| \le \sum_{p} \Bigl( \frac{r}{p} \Bigr)^2 = r^2 \sum_{p} \frac{1}{p^2}
$$
이다. 합은 $r$의 소인수 $p$ 위의 합이고, $r = 1$이면 빈 합이다. $2$가 아닌 소인수는 $2t + 1$($1 \le t \le r$) 꼴이고 서로 다른 소인수는 서로 다른 $t$를 준다. $(2t + 1)^2 > 4t(t + 1)$이므로
$$
\begin{aligned}
\sum_{p} \frac{1}{p^2} &\le \frac{1}{4} + \sum_{t=1}^{r} \frac{1}{4t(t + 1)} \\
&= \frac{1}{4} + \frac{1}{4} \sum_{t=1}^{r} \Bigl( \frac{1}{t} - \frac{1}{t + 1} \Bigr) \\
&= \frac{1}{4} + \frac{1}{4} \Bigl( 1 - \frac{1}{r + 1} \Bigr) < \frac{1}{2}
\end{aligned}
$$
이다. 따라서 $|G| \ge \tfrac{r^2}{2}$이다.

(확률) $B = \{(k, k') : \operatorname{lcm}(D(k), D(k')) = r\}$로 두자. $k$, $k'$은 $0$ 이상 $N - 1$ 이하인 정수이다. (1)과 [[sum-over-a-finite-set|유한집합 위의 합]]의 (7), (8)에 의해
$$
\begin{aligned}
&\sum_{(k, k') \in B} p_a(k)\,p_a(k') \\
&\ \ = \frac{1}{r^2} \sum_{\substack{c \in K \\ c' \in K}} \sum_{(k, k') \in B} q_{\theta_c}(k)\,q_{\theta_{c'}}(k')
\end{aligned}
$$
이다. 모든 항이 $0$ 이상이다. $(c, c') \in G$마다 (2)의 (ii)로 $c$, $c'$에 대한 $k$, $k'$이 있고, 위에서 본 대로 $(k, k') \in B$이며, (2)의 (i)에 의해 $q_{\theta_c}(k)\,q_{\theta_{c'}}(k') \ge \tfrac{16}{\pi^4}$이다. 따라서 위의 합은
$$
\frac{1}{r^2} \cdot |G| \cdot \frac{16}{\pi^4} \ge \frac{8}{\pi^4}
$$
이상이다.

**(6)** 가까운 분수가 있으면 $D(k) = q_j$이고 $1 \le q_j < n$이다. 없으면 $D(k) = 1 \le n - 1$이다. 합동식의 조건은 법 n에서의 위수의 (2)이다.

**(7)** 곱셈 작용소의 (5)를 쓴다. $T$가 그 번호의 유니터리 사상이면 $n \ge 2$이므로 $Te_1 = e_{\operatorname{val}^{-1}(1)}$이고, $\operatorname{val}(0 \cdots 01) = 1$이다. 그 (iii)에 의해 $\Pi_{f_a}$와 $e_{0 \cdots 01}$로 하는 위상 추정의 결과가 $k$일 확률은 $p_a(k)$이고, E 의 (7)의 (ii)에 의해 이것은 회로를 쓰고 재어 $\operatorname{val}$의 값이 $k$인 비트열을 얻을 확률이다. 회로의 제어 게이트는 $C(\Pi_{f_a}^{2^j})$($0 \le j \le m - 1$)이고, 곱셈 작용소의 (5)의 (i)에 의해 $\Pi_{f_a}^{2^j} = \Pi_{f_{a_j}}$이다($a_j \equiv a^{2^j}$). 게이트의 개수는 E 의 (7)과 그 (iii)의 것이다.

$2^m < 2n^2$의 양변에 $\ln$을 쓰면 [[laws-of-logarithm|로그의 성질]]과 자연로그의 (3)에 의해 $m \ln 2 < \ln 2 + 2 \ln n$이고, $\ln 2 > 0$으로 나누면 마지막 부등식이다.
:::

## 예시와 반례

:::example[$n = 15$, $a = 2$]
$r = 4$이고 $225 \le 256 < 450$이므로 $N = 256$, $m = 8$입니다. $\tfrac{c}{4} = \tfrac{64c}{256}$이므로 위상 추정의 (3)의 (i)에 의해 결과는 $0, 64, 128, 192$만 나오고 확률은 각각 $\tfrac{1}{4}$입니다. $\tfrac{k}{256}$는 차례로 $0, \tfrac{1}{4}, \tfrac{1}{2}, \tfrac{3}{4}$이고 어림 분모는 $1, 4, 2, 4$입니다.

한 번에 $r = 4$가 나올 확률은 $\tfrac{1}{2} = \tfrac{\varphi(4)}{4}$입니다. 두 번 하면 최소공배수가 $4$가 아닌 것은 두 번 다 $1$이나 $2$가 나올 때뿐이므로 확률은 $1 - \tfrac{1}{4} = \tfrac{3}{4}$입니다. (5)의 하한 $\tfrac{8}{\pi^4} = 0.082\cdots$보다 훨씬 큽니다. (5)는 $n$, $a$와 상관없이 통하는 하한이고, 실제 확률에 가까운 값은 아닙니다.
:::

:::example[$n = 21$, $a = 2$]
$r = 6$이고 $441 \le 512 < 882$이므로 $N = 512$입니다. $\tfrac{512c}{6}$에 가장 가까운 정수와 그 어림 분모는 다음과 같습니다.

| $c$ | $k$ | 가까운 수렴분수 | $D(k)$ |
|---|---|---|---|
| $0$ | $0$ | $\tfrac{0}{1}$ | $1$ |
| $1$ | $85$ | $\tfrac{1}{6}$ | $6$ |
| $2$ | $171$ | $\tfrac{1}{3}$ | $3$ |
| $3$ | $256$ | $\tfrac{1}{2}$ | $2$ |
| $4$ | $341$ | $\tfrac{2}{3}$ | $3$ |
| $5$ | $427$ | $\tfrac{5}{6}$ | $6$ |

예컨대 $\tfrac{85}{512}$의 수렴분수는 $\tfrac{0}{1}, \tfrac{1}{6}, \tfrac{42}{253}, \tfrac{85}{512}$이고, 분모가 $21$보다 작은 것 가운데 $\tfrac{1}{2 \cdot 21^2} = \tfrac{1}{882}$ 이내인 것은 $\tfrac{1}{6}$뿐입니다($\tfrac{1}{6} - \tfrac{85}{512} = \tfrac{1}{1536}$). 두 번의 결과가 $171$과 $256$이면 어느 쪽도 $6$을 주지 않지만 $\operatorname{lcm}(3, 2) = 6$입니다. 분포 전체로 계산하면 한 번에 $6$이 나올 확률은 약 $0.228$이고, 두 번의 최소공배수가 $6$일 확률은 약 $0.476$입니다.
:::

:::example[경계: $r = 1$ 과 $n = 2$]
$a \equiv 1 \pmod n$이면 $r = 1$이고 $e_1$이 고윳값 $1$의 고유벡터입니다. 결과는 확률 $1$로 $0$이고 $D(0) = 1 = r$입니다. $n = 2$이면 $4 \le 2^m < 8$이므로 $N = 4$이고, $n$과 서로소인 $a$는 모두 이 경우입니다.
:::

:::counterexample[확인을 통과했지만 위수가 아닌 수]
$n = 21$, $a = 4$이면 $r = 3$이고 $N = 512$입니다. 결과 $k = 85$의 확률은 $0$이 아닙니다. $\tfrac{1}{3} - \tfrac{85}{512}$의 $512$배가 정수가 아니므로 위상 추정의 (3)의 (ii)에 의해 $q_{1/3}(85) > 0$이기 때문입니다. 위의 예에서 본 대로 $D(85) = 6$입니다. 두 번 다 $85$가 나오면 $R = 6$이고
$$
4^6 = (4^3)^2 \equiv 1 \pmod{21}
$$
이므로 확인을 통과합니다. 그러나 위수는 $3$입니다. 한 번에 $85$가 나올 확률은 약 $0.000005$로 아주 작습니다.
:::

:::counterexample[약수도 배수도 아닌 수]
같은 $n = 21$, $a = 4$에서 결과가 $102$이면 $\tfrac{1}{5} - \tfrac{102}{512} = \tfrac{1}{1280} \le \tfrac{1}{882}$이고 $\tfrac{1}{5}$이 수렴분수이므로 $D(102) = 5$입니다. 위와 같은 까닭으로 이 결과의 확률도 $0$이 아닙니다. $5$는 $r = 3$의 약수도 배수도 아니고, $4^5 = 1024 = 48 \cdot 21 + 16$이므로 확인을 통과하지 못합니다.
:::

## 확인 질문

:::check[결과 $k$ 가 $\tfrac{2}{6}$ 을 $\tfrac{1}{2N}$ 이내로 어림했다면, $r = 6$ 을 한 번에 알아낼 수 있습니까?]
이 결과 하나로는 안 됩니다. (2)에 의해 $D(k) = 3$입니다. $\tfrac{2}{6}$과 $\tfrac{1}{3}$은 같은 수이므로 어림값에는 분모가 원래 $6$이었다는 정보가 없습니다. $n = 21$, $a = 2$에서 $2^3 = 8 \not\equiv 1$이므로 $3$이 위수가 아니라는 것은 확인할 수 있습니다.
:::

:::check[(5)의 증명에서 $c$ 와 $c'$ 이 서로소라고 하지 않고 $r$, $c$, $c'$ 에 공통인 소인수가 없다고 한 까닭은 무엇입니까?]
필요한 것은 $r$의 소인수마다 $c$와 $c'$ 가운데 하나가 그것을 피하는 것뿐이기 때문입니다. 예컨대 $r = 4$, $c = c' = 3$이면 $c$와 $c'$은 서로소가 아니지만 둘 다 어림 분모로 $4$를 줍니다. $r = 1$이면 $c = c' = 0$뿐이고, 공통인 소인수가 없으므로 이 쌍도 좋은 쌍입니다.
:::
