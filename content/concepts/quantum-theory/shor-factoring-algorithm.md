---
title: 쇼어 알고리즘
title_en: Shor's Factoring Algorithm
aliases: [Shor's algorithm, Shor factoring algorithm, 쇼어의 인수분해 알고리즘, 양자 인수분해 알고리즘, quantum factoring algorithm]
kind: method
field: quantum-theory
msc: ["81P68", "68Q12", "11Y05"]
level: undergrad
summary: "서로 다른 소인수가 둘 이상인 홀수 n 의 약수를 양자 위수 찾기로 구하는 방법이다. 낸 수가 언제나 1 과 n 사이의 약수이고, 한 번의 시행에서 약수가 나올 확률이 4/π⁴ 이상임을 보인다. 여러 번 되풀이할 때의 실패 확률과 게이트의 개수를 적고, 소인수가 하나뿐인 수와 짝수를 먼저 갈라야 하는 까닭을 밝힌다."
requires: [quantum-order-finding, factoring-from-the-order, controlled-gates, reversible-computation-of-functions, order-modulo-n, congruence-modulo-n, greatest-common-divisor, gcd-subtract-multiple, euclidean-algorithm, euler-phi-function, least-common-multiple, distinct-prime-factors-bound, square-roots-modulo-n, perfect-power-test, aks-algorithm, discrete-probability-space, properties-of-probability, uniform-distribution, product-probability-space, sum-over-a-finite-set, power-of-a-real-number, definition-of-pi]
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 7, 7.3절, Factoring by order finding 소절, pp.227–229"
    checked: original
    note: "p.228 의 절차가 이 항목의 1, 2단계와 5단계이다. 출처는 a 를 2 이상에서 고르고, 이 항목은 1 도 넣어 1 이상 n − 1 이하에서 고른다. 출처는 위수를 정확히 안다고 할 때 한 번의 성공 확률이 1/2 이상이고 되풀이하면 실패 확률이 2 의 거듭제곱의 역수로 줄어든다고 적는다. 이 항목은 위수 찾기가 실패할 확률까지 넣어 4/π⁴ 을 얻는다. 짝수와 소수의 거듭제곱을 먼저 가르는 것도 출처에 있고(pp.227–228), 소수의 거듭제곱에는 이 방법이 도움이 되지 않는다는 말(p.228)이 반례 '소수의 거듭제곱에 쓴 절차'와 (마)에 해당한다. 예시 '$n = 15$'와 '$n = 21$, $a = 2$'의 수는 같은 절의 p.218 과 p.217 에서 위수의 예로 쓰인 수이다."
  - ref: de-wolf-quantum-computing
    loc: "5.2절, 5.3절, pp.37–41"
    checked: original
    note: "p.37 과 p.38 이 약수 찾기를 위수 찾기로 바꾸는 부분이고, p.40 은 얻은 후보가 약수인지 나눗셈으로 확인하면 된다고 적는다. (가)와 같은 까닭이다."
  - ref: sqir-verified-quantum-algorithms
    loc: "examples/shor/Main.v:118 shor_factoring_succeeds, :177 end_to_end_shors_correct, :326 shor_body_succeeds_with_high_probability, :417 end_to_end_shors_fails_with_low_probability"
    checked: original
    note: "낸 수가 약수라는 것, 한 번의 성공 확률의 하한, 되풀이할 때의 실패 확률의 상한을 형식 증명한다. 118행은 위수를 정확히 안다고 할 때의 하한 1/2 이다. 출처의 한 번의 하한은 위수 찾기를 한 번만 하는 것이어서 (1/2)κ/(log₂ n)⁴ 꼴로 n 에 따라 작아진다."
  - ref: lomonaco-rosetta-stone
    loc: "13.3절 Overview of Shor's algorithm, pp.62–63; 13.10절 An example of Shor's algorithm, pp.76–80"
    checked: original
    note: "p.63 의 다섯 단계가 이 항목의 시행과 같은 뼈대이다. 출처는 최대공약수를 먼저 보고, 주기가 홀수이거나 m^{P/2} ≡ −1 이면 처음으로 돌아간다. 13.10절은 N = 91, m = 3 에서 주기 6 을 얻어 약수 13 을 내는 과정을 끝까지 계산한다. 예시 '$n = 15$'가 더 작은 수로 같은 계산을 한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
합동은 [[congruence-modulo-n|합동]], $\gcd$는 [[greatest-common-divisor|최대공약수]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], $\operatorname{ord}_n(a)$는 [[order-modulo-n|법 n에서의 위수]], $\operatorname{lcm}$은 [[least-common-multiple|최소공배수]], 서로 다른 소인수의 개수는 [[distinct-prime-factors-bound|서로 다른 소인수의 개수]]의 (1)의 것이다. $m$, $N = 2^m$, 어림 분모 $D(k)$, 결과의 확률 $p_a(k)$, 회로의 $l$과 $a_j$는 [[quantum-order-finding|양자 위수 찾기]]의 것이다. 이산 확률공간은 [[discrete-probability-space|이산 확률공간]], 곱 확률공간과 $\operatorname{Seq}$는 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 것이다.

**입력.** 홀수인 자연수 $n$. 서로 다른 소인수의 개수 $s$가 $2$ 이상이다. $m$은 $n^2 \le 2^m < 2n^2$인 자연수이다.

**한 번의 시행.**

1. (밑 고르기) $a \in \{1, 2, \dots, n - 1\}$을 [[uniform-distribution|균등 분포]]로 고른다.
2. (최대공약수) $\gcd(a, n) > 1$이면 $\gcd(a, n)$을 내고 끝낸다.
3. (위수 찾기) $a$로 양자 위수 찾기를 서로 독립으로 두 번 하여 결과 $k$, $k'$을 얻고 $R = \operatorname{lcm}(D(k), D(k'))$을 구한다.
4. (확인) $a^R \equiv 1 \pmod n$이고 $R = 2h$인 자연수 $h$가 있는지 본다. 아니면 "실패"를 내고 끝낸다.
5. (약수) $g = \gcd(a^h - 1, n)$을 구한다. $1 < g < n$이면 $g$를 내고, 아니면 "실패"를 낸다.

**되풀이.** $t$가 자연수일 때, 시행을 서로 독립으로 많아야 $t$번 하고, 약수가 나오면 거기서 멈춘다.

**확률공간.** 한 번의 시행의 확률은
$$
\begin{aligned}
\Omega = {}&\{1, \dots, n - 1\} \\
&\times \{0, \dots, N - 1\}^2
\end{aligned}
$$
위의 함수
$$
\mu(a, k, k') = \frac{1}{n - 1}\, p_a(k)\, p_a(k')
$$
로 잰다. $\gcd(a, n) > 1$이면 2단계에서 끝나 $k$, $k'$이 없으므로, 이때는 $p_a(0) = 1$이고 $k \ne 0$에서 $p_a(k) = 0$이라고 약속한다. $t$번의 시행의 확률은 $(\Omega, \mu)$ $t$개의 곱 확률공간에서 잰다.

이 방법은 다음을 만족한다.

- (가) (출력) "실패"가 아닌 출력은 언제나 $1 < d < n$인 $n$의 약수 $d$이다.
- (나) (한 번) $(\Omega, \mu)$는 이산 확률공간이고, 한 번의 시행에서 약수가 나올 확률은 $\tfrac{4}{\pi^4}$ 이상이다.
- (다) (되풀이) $t$번의 시행이 모두 실패할 확률은 $\bigl( 1 - \tfrac{4}{\pi^4} \bigr)^t$ 이하이다.
- (라) (게이트의 개수) 한 번의 시행은 양자 위수 찾기의 (7)의 회로를 많아야 두 번 쓴다. 쓰는 게이트는 제어 게이트 $C(\Pi_{f_{a_j}})$가 많아야 $2m$개, 그 밖의 게이트가 많아야 $2m + m(m + 1) + 2\lfloor \tfrac{m}{2} \rfloor$개이고, $m < 1 + \tfrac{2 \ln n}{\ln 2}$이다.
- (마) (소인수가 하나일 때) $n \ge 3$이 홀수이고 $s = 1$일 때 같은 절차를 쓰면, 3단계에 이른 시행은 언제나 실패한다. $n$이 소수이면 어떤 시행에서도 약수가 나오지 않는다.
:::

:::english
Congruence, $\gcd$, $\varphi$, $\operatorname{ord}_n(a)$, $\operatorname{lcm}$ and the number of distinct prime factors are as in number theory. $m$, $N = 2^m$, the approximate denominator $D(k)$, the outcome probabilities $p_a(k)$, and the $l$ and $a_j$ of the circuit are from quantum order finding. Discrete probability spaces, product probability spaces and $\operatorname{Seq}$ are as in their entries.

**Input.** An odd positive integer $n$ whose number $s$ of distinct prime factors is at least $2$. Let $m$ be the positive integer with $n^2 \le 2^m < 2n^2$.

**One trial.**

1. (Choosing the base) Choose $a \in \{1, 2, \dots, n - 1\}$ uniformly.
2. (Greatest common divisor) If $\gcd(a, n) > 1$, output $\gcd(a, n)$ and stop.
3. (Order finding) Run quantum order finding with $a$ twice independently to obtain outcomes $k$, $k'$, and compute $R = \operatorname{lcm}(D(k), D(k'))$.
4. (Checking) See whether $a^R \equiv 1 \pmod n$ and $R = 2h$ for some positive integer $h$. If not, output "failure" and stop.
5. (Divisor) Compute $g = \gcd(a^h - 1, n)$. If $1 < g < n$, output $g$; otherwise output "failure".

**Repetition.** For a positive integer $t$, perform at most $t$ independent trials, stopping as soon as a divisor is output.

**The probability space.** Probabilities for one trial are measured by the function
$$
\mu(a, k, k') = \frac{1}{n - 1}\, p_a(k)\, p_a(k')
$$
on $\Omega = \{1, \dots, n - 1\} \times \{0, \dots, N - 1\}^2$. If $\gcd(a, n) > 1$, the trial ends at step 2 and there are no $k$, $k'$; in this case we agree that $p_a(0) = 1$ and $p_a(k) = 0$ for $k \ne 0$. Probabilities for $t$ trials are measured in the product of $t$ copies of $(\Omega, \mu)$.

The method satisfies the following.

- (가) (Output) Every output other than "failure" is a divisor $d$ of $n$ with $1 < d < n$.
- (나) (One trial) $(\Omega, \mu)$ is a discrete probability space, and the probability that one trial outputs a divisor is at least $\tfrac{4}{\pi^4}$.
- (다) (Repetition) The probability that $t$ trials all fail is at most $\bigl( 1 - \tfrac{4}{\pi^4} \bigr)^t$.
- (라) (Number of gates) One trial uses the circuit in (7) of quantum order finding at most twice. The gates used are at most $2m$ controlled gates $C(\Pi_{f_{a_j}})$ and at most $2m + m(m + 1) + 2\lfloor \tfrac{m}{2} \rfloor$ other gates, and $m < 1 + \tfrac{2 \ln n}{\ln 2}$.
- (마) (A single prime factor) If the same procedure is used when $n \ge 3$ is odd and $s = 1$, every trial that reaches step 3 fails. If $n$ is prime, no trial outputs a divisor.
:::

## 직관

양자 회로가 하는 일은 3단계뿐입니다. 나머지는 정수의 계산입니다. 위수 $r$을 알고 $r = 2h$이면 $x = a^h$은 $x^2 \equiv 1 \pmod n$인 수이고, $x$가 $1$도 $-1$도 아니면 $x - 1$과 $n$의 최대공약수가 약수입니다. 소인수가 둘 이상인 홀수에는 이런 제곱근이 있고, 고르게 고른 $a$의 절반 이상이 $\gcd(a, n)$이나 위수로 약수를 줍니다.

확률이 들어오는 곳은 둘입니다. 먼저 $a$를 고르고, 그 $a$가 정하는 분포 $p_a$에서 $k$와 $k'$이 나옵니다. $n$은 고르는 것이 아니라 주어진 수입니다. 그래서 (나)는 어떤 $n$을 넣어도 통하는 말이고, $n$에 관한 평균이 아닙니다.

위수 찾기가 틀린 수를 내도 (가)는 그대로입니다. 약수인지는 마지막에 확인하고 내기 때문입니다. 틀릴 때 잃는 것은 시행 한 번입니다. 4단계의 확인은 $R$이 위수의 배수인지를 봅니다. $R$이 위수와 다른 배수여도 5단계에서 약수가 나오면 그것은 맞는 약수입니다.

(라)는 이 회로의 게이트를 센 것이고 다른 알고리즘과의 비교가 아닙니다. 고전 알고리즘으로는 이보다 적은 계산으로 할 수 없다는 정리는 여기서 말하지도 쓰지도 않습니다.

## 왜 올바른가

[[quantum-order-finding|양자 위수 찾기]]를 **V**, [[factoring-from-the-order|위수에서 인수 찾기]]를 **W** 로 줄여 씁니다.

**(가) 출력.** 2단계에서 낸 수는 $n$의 약수이고, $1 < \gcd(a, n) \le a \le n - 1$입니다. 5단계에서 낸 수는 $n$의 약수이고 $1 < g < n$을 확인한 것입니다.

5단계의 $g$를 구할 때 $a^h$을 다 계산할 필요는 없습니다. $a^h$을 $n$으로 나눈 나머지를 $x$라 하면 $a^h - 1$과 $x - 1$의 차가 $n$의 배수이므로, [[gcd-subtract-multiple|한 수에서 다른 수의 배수를 빼도 최대공약수는 같다]]에 의해 $g = \gcd(x - 1, n)$입니다. 이것은 [[euclidean-algorithm|유클리드 호제법]]으로 구합니다.

**(나) 한 번의 성공 확률.** $a$를 고정하면 $p_a$의 값은 $0$ 이상이고 합이 $1$입니다. $\gcd(a, n) = 1$이면 위상 추정의 확률이기 때문이고, 아니면 약속에서 나옵니다. 따라서 $(k, k')$에 대한 $p_a(k)p_a(k')$의 합은 $1$이고([[sum-over-a-finite-set|유한집합 위의 합]]의 (7), (8)), $\mu$의 합은 $\tfrac{n - 1}{n - 1} = 1$입니다. $(\Omega, \mu)$는 이산 확률공간입니다.

$\{1, \dots, n - 1\}$에서 $n$과 서로소인 수는 [[euler-phi-function|오일러 피 함수]]의 (3)에 의해 $\varphi(n)$개입니다. 그 가운데 위수에서 실패하는 밑의 집합이 W 의 $W_n$입니다. 다음 두 종류의 $a$를 봅니다.

- $\gcd(a, n) > 1$인 $a$는 $n - 1 - \varphi(n)$개이고, 이때 시행은 2단계에서 반드시 성공합니다.
- $\gcd(a, n) = 1$이고 $a \notin W_n$인 $a$는 $\varphi(n) - |W_n|$개입니다. $r = \operatorname{ord}_n(a)$는 짝수이고, $R = r$이면 4단계를 통과하며 W 의 (2)의 (i)에 의해 5단계에서 약수가 나옵니다. V 의 (5)에 의해 $p_a$ 둘의 곱에서 $R = r$일 확률은 $\tfrac{8}{\pi^4}$ 이상입니다.

약수가 나올 확률을 $P$라 하면, 한 번의 시행의 확률공간에서 $a$마다 더하여
$$
\begin{aligned}
&(n - 1)P \\
&\quad \ge \bigl( n - 1 - \varphi(n) \bigr) \\
&\quad\qquad + \bigl( \varphi(n) - |W_n| \bigr) \frac{8}{\pi^4} \\
&\quad \ge \bigl( n - 1 - |W_n| \bigr) \frac{8}{\pi^4}
\end{aligned}
$$
입니다. 둘째 부등식은 $\varphi(n) \le n - 1$과 $\tfrac{8}{\pi^4} < 1$에서 나옵니다. [[definition-of-pi|원주율]]의 (4)에 의해 $\pi > 2$이고 $\pi^4 > 16$입니다. $s \ge 2$이므로 W 의 (4)에 의해 $2|W_n| \le \varphi(n) \le n - 1$이고, 따라서 $n - 1 - |W_n| \ge \tfrac{n - 1}{2}$입니다. 양변을 $n - 1$로 나누면 $P \ge \tfrac{4}{\pi^4}$입니다.

**(다) 되풀이.** 한 번의 시행이 실패하는 사건을 $A \subseteq \Omega$라 하면 [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 $A$의 확률은 $1 - P \le 1 - \tfrac{4}{\pi^4}$입니다. 시행을 $t$번 하는 곱 확률공간에서 모두 실패하는 사건은 $\operatorname{Seq}(A, \dots, A)$이고, 곱 확률공간과 베르누이 시행의 (3)에 의해 그 확률은 $(1 - P)^t$입니다. [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (ii)에 의해 이것은 $\bigl( 1 - \tfrac{4}{\pi^4} \bigr)^t$ 이하입니다. 약수가 나온 뒤에 멈추는 것은 모두 실패하는 사건을 바꾸지 않습니다.

**(라) 게이트의 개수.** V 의 (7)의 개수를 두 배 한 것입니다.

$C(\Pi_{f_{a_j}})$는 $1 + l$ 큐비트의 게이트이고, 여기서는 하나로 세었습니다. 이것을 더 작은 게이트로 바꾸는 일은 다음만큼 말할 수 있습니다. 길이가 $\lambda$, $\lambda'$인 직선 프로그램이 각각 $f_{a_j}$와 그 역함수를 계산하면, [[reversible-computation-of-functions|함수의 가역 계산]]의 (5)에 의해 $\mathsf{X}$, $\mathsf{CNOT}$, $C^2(\mathsf{X})$로 된 크기가 $4(\lambda + \lambda' + l)$ 이하인 회로가 작업 큐비트를 써서 $\Pi_{f_{a_j}}$를 구현합니다. [[controlled-gates|제어 게이트]]의 (2)의 (iv)에 의해 이 회로의 게이트를 하나씩 제어하면 같은 크기의 회로가 되고, 제어 게이트의 (1)에 의해 그것은 같은 작업 큐비트로 $C(\Pi_{f_{a_j}})$를 구현합니다. 그런 프로그램이 있다는 것은 함수의 가역 계산의 (2)입니다. $f_{a_j}$를 계산하는 짧은 프로그램을 만드는 일은 이 항목에서 다루지 않으므로, $\lambda$와 $\lambda'$의 크기는 말하지 않습니다.

**(마) 소인수가 하나일 때.** 3단계에 이르렀으면 $\gcd(a, n) = 1$입니다. 4단계를 통과했다면 $(a^h)^2 = a^R \equiv 1 \pmod n$이고, $s = 1$이므로 [[square-roots-modulo-n|법 n의 제곱근의 개수]]의 (5)의 (i)에 의해 $a^h \equiv 1$이거나 $a^h \equiv -1 \pmod n$입니다. 앞의 경우 $n \mid a^h - 1$이므로 $g = n$입니다. 뒤의 경우 $a^h - 1 \equiv -2$이므로 $g = \gcd(-2, n)$이고, $n$이 홀수이므로 $g = 1$입니다. 어느 쪽도 $1 < g < n$이 아니므로 실패입니다. $R$이 위수와 같지 않아도 이 논증은 그대로입니다. $n$이 소수이면 $1 \le a \le n - 1$인 $a$는 모두 $n$과 서로소이므로 2단계에서도 약수가 나오지 않습니다.

**입력을 먼저 가르기.** $n \ge 2$가 아무 자연수일 때는 다음 차례로 봅니다.

- $n$이 짝수이면 $2$가 $n$의 약수입니다($n = 2$이면 소수입니다).
- [[perfect-power-test|완전 거듭제곱의 판정]]의 (4)로 $n = b^k$, $b \ge 2$, $k \ge 2$인지 봅니다. 그렇다면 $b$가 $1$과 $n$ 사이의 약수입니다.
- [[aks-algorithm|AKS 판정]]으로 $n$이 소수인지 봅니다. 소수이면 찾을 약수가 없습니다.

홀수인 $n \ge 3$이 소수도 완전 거듭제곱도 아니면 $s \ge 2$입니다. $s = 1$이면 서로 다른 소인수의 개수의 (4)에 의해 $n = p^e$이고, $e = 1$이면 소수, $e \ge 2$이면 완전 거듭제곱이기 때문입니다.

## 예시와 반례

:::example[$n = 15$]
$N = 256$입니다. $a$ $14$개 가운데 $3, 5, 6, 9, 10, 12$의 여섯은 2단계에서 약수를 줍니다. 서로소인 여덟 개는 다음과 같습니다.

| $a$ | $\operatorname{ord}_{15}(a)$ | $R = \operatorname{ord}_{15}(a)$일 때 |
|---|---|---|
| $1$ | $1$ | 실패(홀수) |
| $14$ | $2$ | 실패($14 \equiv -1$) |
| $4$, $11$ | $2$ | $\gcd(3, 15) = 3$, $\gcd(10, 15) = 5$ |
| $2$, $7$, $8$, $13$ | $4$ | $a^2 \equiv 4$이고 $\gcd(3, 15) = 3$ |

위수가 모두 $256$의 약수이므로 $\tfrac{c}{r}$가 정확히 $\tfrac{k}{256}$ 꼴입니다. 위수가 $2$나 $4$이면 두 번의 최소공배수가 위수일 확률은 $\tfrac{3}{4}$이고, 그렇지 않으면 $R$은 위수의 진약수여서 4단계에서 실패합니다. 따라서 한 번의 성공 확률은 정확히
$$
\frac{1}{14}\Bigl( 6 + 6 \cdot \frac{3}{4} \Bigr) = \frac{3}{4}
$$
입니다. (나)의 하한 $\tfrac{4}{\pi^4} = 0.041\cdots$은 모든 $n$에 통하도록 잡은 것이어서 이보다 훨씬 작습니다.
:::

:::example[$n = 21$, $a = 2$]
$\operatorname{ord}_{21}(2) = 6$이고 $N = 512$입니다. 결과가 $k = 85$, $k' = 171$이면 어림 분모는 $6$과 $3$이고 $R = 6$입니다. $2^6 = 64 \equiv 1 \pmod{21}$이므로 확인을 통과하고 $h = 3$입니다. $g = \gcd(2^3 - 1, 21) = 7$이 나옵니다. $a = 5$이면 위수가 $6$이지만 $5^3 = 125 \equiv -1 \pmod{21}$이므로 $R = 6$이 나와도 $\gcd(124, 21) = 1$이어서 실패입니다.

모든 $a$와 결과의 분포를 넣어 계산하면 한 번의 성공 확률은 약 $0.571$입니다.
:::

:::example[몇 번 되풀이하면 되는가]
$1 - \tfrac{4}{\pi^4} < 0.959$이므로 (다)에 의해 $100$번 모두 실패할 확률은 $0.016$보다 작습니다. 되풀이하는 횟수를 정하는 데 $n$의 크기는 필요하지 않습니다. 시행 한 번의 게이트의 개수는 $n$에 따라 커집니다.
:::

:::counterexample[소수의 거듭제곱에 쓴 절차]
$n = 9$이면 $s = 1$입니다. $a = 2$의 위수는 $6$이고 $2^3 = 8 \equiv -1 \pmod 9$이므로 $\gcd(7, 9) = 1$이고 실패입니다. (마)에 의해 서로소인 어떤 $a$도 마찬가지이고, 약수 $3$은 2단계에서 $a = 3, 6$을 골랐을 때만 나옵니다. $n = 7$이면 2단계도 약수를 주지 않으므로 몇 번을 되풀이해도 "실패"만 나옵니다. 되풀이해서 실패했다는 것만으로는 $n$이 소수라고 말할 수 없습니다.
:::

:::counterexample[흔한 실수: 확인을 통과한 $R$ 을 위수로 믿기]
$n = 21$, $a = 4$이면 위수는 $3$입니다. 두 번 다 결과가 $85$이면 $R = 6$이고 $4^6 \equiv 1$이므로 4단계를 통과하며 $R$은 짝수입니다. 그러나 $4^3 = 64 \equiv 1$이므로 $g = \gcd(63, 21) = 21$이고 약수가 나오지 않습니다. 5단계에서 $1 < g < n$을 확인하지 않고 $g$를 내면 약수가 아니라 $n$ 자신을 내게 됩니다.
:::

## 확인 질문

:::check[이 방법이 약수를 냈다면, 그 약수가 맞을 확률은 얼마입니까?]
확률을 따질 일이 아닙니다. (가)에 의해 낸 수는 언제나 $1$과 $n$ 사이의 약수입니다. 확률이 들어가는 것은 약수가 나오는지 "실패"가 나오는지입니다.
:::

:::check[2단계에서 끝나는 경우를 빼고 $n$ 과 서로소인 $a$ 만 고르게 고르면, 한 번의 성공 확률의 하한은 어떻게 됩니까?]
하한은 그대로 $\tfrac{4}{\pi^4}$입니다. 서로소인 $a$는 $\varphi(n)$개이고 그 가운데 $\varphi(n) - |W_n| \ge \tfrac{\varphi(n)}{2}$개에서 확률이 $\tfrac{8}{\pi^4}$ 이상이므로, 평균은 $\tfrac{1}{2} \cdot \tfrac{8}{\pi^4}$ 이상입니다.
:::
