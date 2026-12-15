---
title: 에르되시의 소수 개수의 아래 어림
title_en: Erdős's Lower Bound for the Number of Primes
aliases: [에르되시의 세는 논법, Erdős counting argument, Erdős's lower bound]
kind: theorem
field: number-theory
msc: ["11N05", "11A41"]
level: undergrad
summary: 1 부터 N 까지의 자연수 가운데 소인수가 모두 k 이하인 것은 2^{|Pr(k)|}·⌊√N⌋ 개 이하이다. k = N 으로 두면 N ≤ 2^{|Pr(N)|}√N 이고, 따라서 N 이하인 소수의 개수는 ln N/(2 ln 2) 이상이다.
requires: [set, subset, function, injective-surjective-bijective, cartesian-product, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, divisibility, real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, power-of-a-real-number, floor-function, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, prime-counting, squarefree-number]
proof: full
sources:
  - ref: mestrovic-infinitude-of-primes-survey
    loc: 2.4절, 에르되시의 증명을 소개하는 문단 (p.20); 2.4절 Remarks (p.21)
    checked: original
    note: "출처 20쪽은 1938 년 에르되시가 소수의 역수의 합이 발산한다는 것을 세는 논법으로 증명했다고 소개한다. 21쪽의 Remarks 는 에르되시의 증명에서 π(x) ≥ log x/(2 log 2) = log₂ x/2 (x ≥ 1)가 쉽게 나온다고 적고 Hardy–Wright 의 Theorem 20 을 가리키며, 그 유도 자체는 적지 않는다. 이 항목의 (3)이 그 부등식이고, (1)과 (2)는 이 항목이 쓴 유도이다. 출처는 같은 문단에서 본세 부등식(Bonse's inequality)에서 나온 pₙ ≤ 2ⁿ 으로 얻는 다른 어림 π(x) ≥ log₂ x − 1 (x ≥ 2) 도 적는다."
  - ref: mathlib4-prime-estimates
    loc: 정리 card_le_two_pow_mul_sqrt, SumOfPrimeReciprocalsDiverges.lean:162–196
    checked: original
    note: "출처의 card_le_two_pow_mul_sqrt 는 소인수가 모두 k 이하인 x 이하의 자연수(출처의 M x k 를 1 만큼 옮긴 것)가 2^k · Nat.sqrt x 개 이하라는 것을 진술한다. 이 항목의 (1)은 2^k 대신 2^{|Pr(k)|} 로 어림한 같은 꼴이다. 출처의 파일은 이것을 소수의 역수의 합의 발산에만 쓰고 소수의 개수의 아래 어림 (2), (3)은 이 파일에 없다."
  - ref: stein-elementary-number-theory
    loc: 1.2.5 소절 How Many Primes are There?, Table 1.1 (p.16)
    checked: original
    note: "예 'N = 1000 에서 (3)의 어림' 이 쓰는 값 |Pr(1000)| = 168 은 출처 Table 1.1 의 π(1000) = 168 과 같다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
$\operatorname{Pr}(N)$과 그 원소의 개수는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, 소인수, 제곱 인수가 없는 수, $a(n)$, $b(n)$, $Q_P$는 [[squarefree-number|제곱 인수가 없는 수]]의 것이다. 정수의 거듭제곱 $2^k$와 실수의 거듭제곱은 그 항목의 (4)에 의해 같은 수이다. $\sqrt{x}$는 [[square-root-exists|제곱근의 존재]]의 것이고, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이며, 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

$N$과 $k$를 자연수라 하자.

1. (소인수가 작은 수의 개수) $\{1, \dots, N\}$의 원소 가운데 소인수가 모두 $k$ 이하인 것 전체의 집합을 $M(N, k)$라 하면, $M(N, k)$는 유한집합이고
   $$
   \begin{aligned}
   |M(N, k)| &\le 2^{|\operatorname{Pr}(k)|} \lfloor \sqrt{N} \rfloor \\
   &\le 2^{|\operatorname{Pr}(k)|} \sqrt{N}
   \end{aligned}
   $$
   이다.
2. ($k = N$) $N \le 2^{|\operatorname{Pr}(N)|} \sqrt{N}$이고 $\sqrt{N} \le 2^{|\operatorname{Pr}(N)|}$이다.
3. (소수의 개수의 아래 어림)
   $$
   |\operatorname{Pr}(N)| \ge \frac{\ln N}{2 \ln 2}
   $$
   이다.
:::

:::english
$\operatorname{Pr}(N)$ and its number of elements are as in the entry on the set and number of primes up to $x$, and prime divisors, squarefree numbers, $a(n)$, $b(n)$ and $Q_P$ are as in the entry on squarefree numbers. By (4) of that entry the integer power $2^k$ equals the real power. $\sqrt{x}$ is as in the entry on the existence of square roots, the floor $\lfloor x \rfloor$ as in the entry on the floor function, and the natural logarithm $\ln$ as in the entry on the natural logarithm.

Let $N$ and $k$ be natural numbers.

1. (Numbers with small prime divisors) Let $M(N, k)$ be the set of elements of $\{1, \dots, N\}$ all of whose prime divisors are at most $k$. Then $M(N, k)$ is a finite set and
   $$
   \begin{aligned}
   |M(N, k)| &\le 2^{|\operatorname{Pr}(k)|} \lfloor \sqrt{N} \rfloor \\
   &\le 2^{|\operatorname{Pr}(k)|} \sqrt{N}.
   \end{aligned}
   $$
2. ($k = N$) $N \le 2^{|\operatorname{Pr}(N)|} \sqrt{N}$ and $\sqrt{N} \le 2^{|\operatorname{Pr}(N)|}$.
3. (Lower bound for the number of primes)
   $$
   |\operatorname{Pr}(N)| \ge \frac{\ln N}{2 \ln 2}.
   $$
:::

## 직관

자연수 $n$은 제곱 인수가 없는 수 $a$와 자연수 $b$로 $n = ab^2$처럼 한 가지로 쪼개집니다. $n \le N$이면 $b$는 $\sqrt{N}$ 이하이고, $n$의 소인수가 모두 $k$ 이하이면 $a$는 $k$ 이하인 소수의 집합 $\operatorname{Pr}(k)$의 어떤 부분집합의 원소들의 곱입니다. 그래서 그런 $n$은 ($a$를 고르는 방법 수) × ($b$를 고르는 방법 수) $\le 2^{|\operatorname{Pr}(k)|} \cdot \sqrt{N}$개를 넘지 않습니다. $k = N$이면 $1$부터 $N$까지의 수가 모두 이렇게 세어지므로 $N \le 2^{|\operatorname{Pr}(N)|} \sqrt{N}$이 되고, 소수가 적으면 $2^{|\operatorname{Pr}(N)|}$이 $\sqrt{N}$을 따라잡지 못합니다.

## 증명

:::idea
$n$에 쌍 $(a(n), b(n))$을 대응시키는 단사 함수가 $M(N, k)$를 $Q_{\operatorname{Pr}(k)} \times \{1, \dots, \lfloor \sqrt{N} \rfloor\}$ 안으로 보낸다.
:::

:::hint
$b(n)^2 \le n \le N$에서 $b(n) \le \sqrt{N}$을 얻고, $b(n)$이 정수이므로 바닥 함수의 (1)의 (i)로 $b(n) \le \lfloor \sqrt{N} \rfloor$를 얻습니다.
:::

:::proof
**(1)** $M(N, k)$는 $\{1, \dots, N\}$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다. $s = \lfloor \sqrt{N} \rfloor$로 두면 $0 \le \sqrt{N}$이므로 [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $s \ge 0$인 정수이다. $P = \operatorname{Pr}(k)$로 둔다.

$n \in M(N, k)$라 하자. [[squarefree-number|제곱 인수가 없는 수]]의 (2)에 의해 $a(n)$은 제곱 인수가 없는 수이고 그 소인수는 $n$의 소인수이므로 $k$ 이하인 소수, 곧 $P$의 원소이다. 따라서 $a(n) \in Q_P$이다. 또 그 항목의 (2)의 (iii)에 의해 $b(n) \le \sqrt{n}$이고, $n \le N$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{n} \le \sqrt{N}$이다. $b(n)$은 자연수이므로 바닥 함수의 (1)의 (i)에 의해 $b(n) \le s$이고, $b(n) \in \{1, \dots, s\}$이다.

그래서 $n$에 $(a(n), b(n))$을 대응시키는 함수 $\varphi : M(N, k) \to Q_P \times \{1, \dots, s\}$가 정해진다. $\varphi(n) = \varphi(n')$이면 $n = a(n)\,b(n)^2 = a(n')\,b(n')^2 = n'$이므로 $\varphi$는 단사이다. 제곱 인수가 없는 수의 (3)의 (ii)에 의해 $Q_P$는 유한집합이고 $|Q_P| \le 2^{|P|}$이며, [[sum-over-a-finite-set|유한집합 위의 합]]의 (7)에 의해 곱집합은 원소를 $|Q_P| \cdot s$개 갖는다. $\varphi$가 단사이므로 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 (3)에 의해
$$
|M(N, k)| \le |Q_P| \cdot s \le 2^{|P|} s
$$
이다(둘째 부등식은 $s \ge 0$이므로 (Z3)). 끝으로 바닥 함수의 (1)에 의해 $s \le \sqrt{N}$이고 $0 < 2^{|P|}$이므로 $2^{|P|} s \le 2^{|P|} \sqrt{N}$이다. 여기서 정수 $2^{|P|}$는 제곱 인수가 없는 수의 (4)에 의해 실수의 거듭제곱 $2^{|P|}$와 같다.

**(2)** $n \in \{1, \dots, N\}$의 소인수 $t$는 $n$의 양의 약수이므로 $t \le n \le N$이다. 따라서 $M(N, N) = \{1, \dots, N\}$이고 (F2)에 의해 $|M(N, N)| = N$이다. (1)에 $k = N$을 넣으면 $N \le 2^{|\operatorname{Pr}(N)|}\sqrt{N}$이다. $N = \sqrt{N}\sqrt{N}$이고 $0 < \sqrt{N}$이므로, 양변에 $(\sqrt{N})^{-1}$을 곱하면(순서의 (6)의 (i)과 (4)의 (iii)) $\sqrt{N} \le 2^{|\operatorname{Pr}(N)|}$이다.

**(3)** (2)의 둘째 부등식의 양변은 양수이므로 [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln \sqrt{N} \le \ln 2^{|\operatorname{Pr}(N)|}$이다. [[laws-of-logarithm|로그의 법칙]]의 (4)와 (3)에 의해 이것은
$$
\frac{1}{2} \ln N \le |\operatorname{Pr}(N)| \ln 2
$$
이다. 자연로그의 (6)에 의해 $0 < \ln 2$이므로 양변에 $(\ln 2)^{-1}$을 곱하면 (3)이 나온다.
:::

## 예시와 반례

:::example[N = 100, k = 3]
$100$ 이하인 자연수 가운데 소인수가 모두 $3$ 이하인 것은 $2^i 3^j$ 꼴의
$$
\begin{gathered}
1, 2, 3, 4, 6, 8, 9, 12, 16, 18, 24, \\
27, 32, 36, 48, 54, 64, 72, 81, 96
\end{gathered}
$$
의 $20$개입니다. (1)의 어림은 $2^{|\operatorname{Pr}(3)|} \lfloor \sqrt{100} \rfloor = 2^2 \cdot 10 = 40$입니다.
:::

:::example[N = 1000 에서 (3)의 어림]
$1000$ 이하인 소수는 $168$개입니다. (3)의 오른쪽은 $\dfrac{\ln 1000}{2 \ln 2} \approx 4.98$이므로, 이 어림은 참이지만 실제 개수보다 훨씬 작습니다. 이 항목의 어림은 소수가 $N$이 커질 때 위로 유계 없이 늘어난다는 것을 보여 줄 만큼은 충분합니다.
:::

:::counterexample[제곱 부분을 빼고 세면]
(1)에서 $\lfloor \sqrt{N} \rfloor$을 빼고 "$|M(N, k)| \le 2^{|\operatorname{Pr}(k)|}$"라고 할 수는 없습니다. $N = 100$, $k = 3$이면 위 예처럼 $|M(100, 3)| = 20$이지만 $2^{|\operatorname{Pr}(3)|} = 4$입니다. $2^{|\operatorname{Pr}(k)|}$는 제곱 인수가 없는 부분 $a(n)$만 셉니다.
:::

## 확인 질문

:::check[$N = 1$이면 (3)은 무엇을 말하는가?]
$\ln 1 = 0$이므로 (3)은 $|\operatorname{Pr}(1)| \ge 0$이고, 실제로 $\operatorname{Pr}(1) = \emptyset$입니다. (2)는 $1 \le 2^0 \cdot 1$로 등호입니다.
:::

:::check[(3)에서 $|\operatorname{Pr}(N)| \ge 10$이 보장되는 $N$은?]
$\dfrac{\ln N}{2 \ln 2} \ge 10$은 로그의 법칙의 (3)에 의해 $\ln N \ge \ln 2^{20}$, 곧 자연로그의 (3)에 의해 $N \ge 2^{20} = 1048576$일 때입니다. 실제로는 $|\operatorname{Pr}(29)| = 10$입니다.
:::
