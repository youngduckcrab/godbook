---
title: 제곱 인수가 없는 수
title_en: Squarefree Number
aliases: [무제곱수, 제곱 인수 없는 수, squarefree, square-free number]
kind: definition
field: number-theory
msc: ["11A51"]
level: undergrad
summary: 자연수 n 이 2 이상인 어떤 자연수의 제곱으로도 나누어떨어지지 않으면 n 을 제곱 인수가 없는 수라 한다. 모든 자연수는 제곱 인수가 없는 수 a 와 자연수 b 로 n = ab² 꼴로 쓰이고(b 는 b² | n 인 가장 큰 자연수, b ≤ √n), 제곱 인수가 없는 수는 소인수의 집합으로 정해지므로 소인수가 모두 유한집합 P 에 드는 것은 2^{|P|} 개 이하이다. 정수의 거듭제곱과 실수의 거듭제곱이 같은 수라는 것도 진술한다.
requires: [set, subset, function, injective-surjective-bijective, power-set, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, strong-induction, divisibility, divisibility-is-transitive, integer-cancellation, euclids-lemma, prime-power-divisors, number-of-functions, real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, power-of-a-real-number]
sources:
  - ref: mathlib4-prime-estimates
    loc: SumOfPrimeReciprocalsDiverges.lean:12–37 (파일 머리의 증명 줄거리 5단계); 정리 card_le_two_pow, SumOfPrimeReciprocalsDiverges.lean:129–160; 정리 card_le_two_pow_mul_sqrt, SumOfPrimeReciprocalsDiverges.lean:162–196
    checked: original
    note: "출처의 줄거리 5단계는 e + 1 = (m + 1)²(r + 1) 로 인수분해해 r + 1 은 squarefree 이고 m + 1 ≤ √x 라 적고, squarefree 수가 [1, k] 의 부분집합에 대응한다고 적는다. card_le_two_pow 는 소인수가 모두 k 이하인 squarefree 수를 소인수의 목록이 이루는 [1, k] 의 부분집합으로 보내 개수를 2^k 로 어림하고, card_le_two_pow_mul_sqrt 는 라이브러리의 분해 보조정리(Nat.sq_mul_squarefree_of_pos')로 n = b²a 꼴을 얻는다. 이 항목은 b 를 b² | n 인 가장 큰 자연수로 정해 분해를 하나로 정하고, 부분집합을 소수만의 집합 P 의 부분집합으로 잡아 2^{|P|} 로 어림한다. squarefree 의 정의(라이브러리의 Squarefree)는 이 파일에 적혀 있지 않다."
  - ref: oi-wiki-arithmetic-functions
    loc: 狄利克雷卷积 (dirichlet.md), Dirichlet 生成函数 절의 Euler 乘积 소절의 예 7번, c_dirichlet.md:310; 莫比乌斯反演 (mobius.md), 莫比乌斯函数 절의 정의, c_mobius.md:9–24
    checked: original
    note: "출처는 无平方因子数(제곱 인수가 없는 수)의 지시함수를 |μ(n)| = μ²(n) 로 적고 곱셈적 함수라 한다. dirichlet.md 는 제곱 인수가 없는 수를 따로 정의하지 않는다. 같은 출처의 mobius.md 는 뫼비우스 함수의 정의에서 μ(n) = 0 인 경우를 'n is divisible by a square >1' 로 적고 이것을 소인수분해에서 어떤 소인수가 두 번 이상 나오는 경우로 풀어 쓰며(c_mobius.md:9–24), 이 조건의 부정이 이 항목의 정의와 (1)의 (i)의 판정과 같다. 지시함수와 뫼비우스 함수는 이 단원에서 다루지 않는다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
소수와 양의 약수는 [[prime-number|소수]]의 것이고, 나누어떨어짐은 [[divisibility|나누어떨어짐]]의 것이다. 유한집합, 원소의 개수 $|A|$, 멱집합 $\mathscr{P}(A)$는 [[finite-set|유한집합]], [[number-of-elements-is-unique|원소의 개수의 유일성]], [[power-set|멱집합]]의 것이다. 정수 $m$에 대하여 $m^2 = mm$이다. 소수 $p$가 자연수 $n$을 나눌 때 $p$를 $n$의 **소인수**라 한다.

**정의.** 자연수 $n$이 **제곱 인수가 없는 수**(squarefree number)인 것은 정확히 $m \ge 2$이고 $m^2 \mid n$인 자연수 $m$이 없을 때이다.

다음이 성립한다. 아래에서 $n$은 자연수이다.

1. (소수의 제곱으로 판정)
   - (i) $n$이 제곱 인수가 없는 수인 것은 정확히 모든 소수 $p$에 대하여 $p^2 \nmid n$일 때이다.
   - (ii) $1$은 제곱 인수가 없는 수이다. 제곱 인수가 없는 수의 양의 약수는 제곱 인수가 없는 수이다.
   - (iii) $2$ 이상인 자연수는 소인수를 갖는다. 따라서 소인수가 없는 자연수는 $1$뿐이다.
2. (제곱 부분 떼기) $b^2 \mid n$인 자연수 $b$ 전체의 집합은 $1$을 원소로 갖고 위로 유계이므로 [[well-ordering-principle|정렬 원리]]의 (나)에 의해 최대 원소를 갖는다. 그것을 $b(n)$이라 하고, $n = a \cdot b(n)^2$인 자연수 $a$를 $a(n)$이라 한다($a(n)$은 [[integer-cancellation|정수의 소거법칙]]에 의해 하나뿐이다). 그러면
   - (i) $a(n)$은 제곱 인수가 없는 수이고 $n = a(n)\,b(n)^2$이다.
   - (ii) $a(n)$은 $n$의 양의 약수이고, $a(n)$의 소인수는 모두 $n$의 소인수이다.
   - (iii) $b(n)^2 \le n$이고, 실수로서 $b(n) \le \sqrt{n}$이다($\sqrt{n}$은 [[square-root-exists|제곱근의 존재]]의 것).
3. (소인수의 집합으로 정해진다)
   - (i) $a$, $a'$이 제곱 인수가 없는 수이고 $a$의 소인수 전체의 집합과 $a'$의 소인수 전체의 집합이 같으면 $a = a'$이다.
   - (ii) $P$가 소수로 이루어진 유한집합이라 하자. 소인수가 모두 $P$에 드는 제곱 인수가 없는 수 전체의 집합을 $Q_P$라 하면, $Q_P$는 유한집합이고 $|Q_P| \le 2^{|P|}$이다. 여기서 $2^{|P|}$는 정수의 거듭제곱이다.
4. (정수의 거듭제곱과 실수의 거듭제곱) 정수 $a$와 $0$ 이상인 정수 $k$에 대하여, [[prime-power-divisors|소수의 거듭제곱인 약수]]의 정수의 거듭제곱 $a^k$와, $a$를 (K7)로 실수로 보아 [[power-of-a-real-number|실수의 거듭제곱]]으로 정한 $a^k$는 같은 수이다.
:::

:::english
Primes and positive divisors are as in the entry on prime numbers, and divisibility is as in the entry on divisibility. Finite sets, the number of elements $|A|$ and the power set $\mathscr{P}(A)$ are as in the entries on finite sets, on the uniqueness of the number of elements and on power sets. For an integer $m$, $m^2 = mm$. When a prime $p$ divides a natural number $n$, $p$ is called a **prime divisor** of $n$.

**Definition.** A natural number $n$ is **squarefree** exactly when there is no natural number $m$ with $m \ge 2$ and $m^2 \mid n$.

The following hold. Below, $n$ is a natural number.

1. (Test by squares of primes)
   - (i) $n$ is squarefree exactly when $p^2 \nmid n$ for every prime $p$.
   - (ii) $1$ is squarefree. Every positive divisor of a squarefree number is squarefree.
   - (iii) Every natural number $n \ge 2$ has a prime divisor. Hence $1$ is the only natural number with no prime divisor.
2. (Splitting off the square part) The set of natural numbers $b$ with $b^2 \mid n$ contains $1$ and is bounded above, so by (b) of the well-ordering principle it has a greatest element. Call it $b(n)$, and let $a(n)$ be the natural number $a$ with $n = a \cdot b(n)^2$ ($a(n)$ is unique by the cancellation law for integers). Then:
   - (i) $a(n)$ is squarefree and $n = a(n)\,b(n)^2$.
   - (ii) $a(n)$ is a positive divisor of $n$, and every prime divisor of $a(n)$ is a prime divisor of $n$.
   - (iii) $b(n)^2 \le n$, and as real numbers $b(n) \le \sqrt{n}$ ($\sqrt{n}$ as in the entry on the existence of square roots).
3. (Determined by the set of prime divisors)
   - (i) If $a$ and $a'$ are squarefree and the set of prime divisors of $a$ equals the set of prime divisors of $a'$, then $a = a'$.
   - (ii) Let $P$ be a finite set of primes. If $Q_P$ denotes the set of squarefree numbers all of whose prime divisors lie in $P$, then $Q_P$ is a finite set and $|Q_P| \le 2^{|P|}$. Here $2^{|P|}$ is an integer power.
4. (Integer powers and real powers) For an integer $a$ and an integer $k \ge 0$, the integer power $a^k$ of the entry on prime-power divisors and the real power $a^k$ of the entry on powers of a real number, with $a$ regarded as a real number by (K7), are the same number.
:::

## 직관

$72 = 2 \cdot 36 = 2 \cdot 6^2$처럼 자연수에서 가장 큰 제곱수 인수를 떼어 내면 남는 부분에는 같은 소수가 두 번 들어 있지 않습니다. 그런 수, 곧 소인수가 모두 한 번씩만 곱해진 수가 제곱 인수가 없는 수입니다. 이런 수는 "어떤 소수를 곱했는가"만으로 정해지므로, 쓸 수 있는 소수가 $P$의 원소들뿐이면 $P$의 부분집합마다 많아야 하나씩, 모두 $2^{|P|}$개 이하입니다. 이것이 (3)이고, 에르되시가 소수의 개수를 아래에서 어림할 때 쓰는 셈입니다.

## 증명

:::idea
(2)는 가장 큰 $b$를 고르면 나머지 $a$에 제곱 인수가 남을 수 없다는 것이고, (3)은 소인수 하나를 떼어 내는 강한 귀납이다. (4)는 실수의 거듭제곱의 유일성을 정수의 거듭제곱에 쓴다.
:::

:::hint
(3)의 (i)에서, 제곱 인수가 없는 수 $a$가 소수 $p$로 나누어떨어지면 $a = pc$로 쓰고 $p \nmid c$임을 보이세요. $c$의 소인수의 집합은 $a$의 것에서 $p$를 뺀 것입니다.
:::

:::proof
**(1)의 (iii)** (다른 번호에서 쓰므로 먼저 보인다.) $n \ge 2$이면 $d \ge 2$이고 $d \mid n$인 자연수 $d$ 전체의 집합은 $n$을 원소로 가지므로 정렬 원리의 (2)에 의해 최소 원소 $q$를 갖는다. $q$가 소수가 아니면 $q \ge 2$이므로 $1$과 $q$가 아닌 양의 약수 $e$가 있고, $1 \le e \le q$이므로 $2 \le e < q$이다. [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $e \mid n$이므로 $q$의 최소성과 어긋난다. 따라서 $q$는 $n$의 소인수이다. $1$의 양의 약수는 $1$뿐이고 $1$은 소수가 아니므로 $1$은 소인수가 없다. 이것으로 (1)의 (iii)이 증명되었다.

**(1)** (i) $n$이 제곱 인수가 없는 수이고 $p$가 소수이면 $p \ge 2$이므로 $p^2 \nmid n$이다. 거꾸로 모든 소수 $p$에서 $p^2 \nmid n$이라 하고, $m \ge 2$이고 $m^2 \mid n$인 자연수 $m$이 있다고 하자. (1)의 (iii)에 의해 $m$의 소인수 $p$가 있고 $m = pc$인 정수 $c$가 있다. 그러면 $m^2 = p^2 c^2$이므로 $p^2 \mid m^2$이고, 나누어떨어짐의 추이성에 의해 $p^2 \mid n$이다. 이것은 가정과 어긋난다.

(ii) $m \ge 2$인 자연수 $m$에 대해 $m^2 \ge 2m > 1$이고, $1$의 양의 약수는 $1$뿐이므로 $m^2 \nmid 1$이다. 다음으로 $n$이 제곱 인수가 없는 수이고 $d$가 $n$의 양의 약수라 하자. $m \ge 2$이고 $m^2 \mid d$이면 추이성에 의해 $m^2 \mid n$이 되어 모순이다.

**(2)** $1^2 = 1 \mid n$이다. $b^2 \mid n$이면 $b \le b \cdot b = b^2$이고(곧 $b \ge 1$이므로 (Z3)) $b^2$는 $n$의 양의 약수이므로 $b^2 \le n$이다. 따라서 집합은 $n$으로 위로 유계이고, 정렬 원리의 (나)에 의해 최대 원소 $b(n)$을 갖는다. $b(n)^2 \mid n$이므로 $n = a \cdot b(n)^2$인 정수 $a$가 있고, $n > 0$, $b(n)^2 > 0$이므로 (Z2)에 의해 $a > 0$, 곧 $a$는 자연수이다. 그런 $a$가 둘이면 $b(n)^2 \ne 0$이므로 정수의 소거법칙의 (2)에 의해 같다.

(i) $m \ge 2$이고 $m^2 \mid a(n)$인 자연수 $m$이 있다고 하자. $a(n) = m^2 c$이면 $n = (m\,b(n))^2 c$이므로 $m\,b(n)$은 위 집합의 원소이다. 그런데 $b(n) \ge 1$이고 $m \ge 2$이므로 $m\,b(n) \ge 2b(n) > b(n)$이 되어 $b(n)$이 최대 원소라는 것과 어긋난다.

(ii) $n = a(n) \cdot b(n)^2$이므로 $a(n) \mid n$이고, $a(n)$의 소인수 $p$는 추이성에 의해 $n$을 나눈다.

(iii) 위에서 $b(n)^2 \le n$을 보였다. (K7)과 순서의 (10)에 의해 이것은 실수의 부등식 $b(n)\,b(n) \le n$이다. [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $b(n) = \sqrt{b(n)\,b(n)}$이고, 같은 (2)에 의해 $b(n)\,b(n) < n$이면 $\sqrt{b(n)\,b(n)} < \sqrt{n}$이며 $b(n)\,b(n) = n$이면 두 제곱근이 같다. 따라서 $b(n) \le \sqrt{n}$이다.

**(3)** (i) 먼저 다음을 보인다.

> (ㄱ) $a$가 제곱 인수가 없는 수이고 $p$가 $a$의 소인수이면, $a = pc$인 자연수 $c$가 있고 $p \nmid c$이며, $c$는 제곱 인수가 없는 수이고, $c$의 소인수 전체의 집합은 $a$의 소인수 전체의 집합에서 $p$를 뺀 것이다. 또 $c < a$이다.

$p \mid a$이므로 $a = pc$인 정수 $c$가 있고, (Z2)에 의해 $c$는 자연수이다. $p \mid c$이면 $p^2 \mid a$가 되어 (1)의 (i)과 어긋나므로 $p \nmid c$이다. $c$는 $a$의 양의 약수이므로 (1)의 (ii)에 의해 제곱 인수가 없는 수이다. $q$가 $c$의 소인수이면 $q \mid a$이고, $p \nmid c$이므로 $q \ne p$이다. 거꾸로 $q$가 $a$의 소인수이고 $q \ne p$이면, $p$의 양의 약수는 $1$과 $p$뿐이고 $q \ne 1$, $q \ne p$이므로 $q \nmid p$이며, [[euclids-lemma|유클리드의 보조정리]]의 (1)에 의해 $q \mid c$이다. 끝으로 $p \ge 2$, $c \ge 1$이므로 $a = pc \ge 2c > c$이다.

이제 $a$에 대한 [[strong-induction|강한 귀납법]]으로 "모든 제곱 인수가 없는 수 $a'$에 대하여, $a$도 제곱 인수가 없는 수이고 두 소인수의 집합이 같으면 $a = a'$이다"를 보인다. $a = 1$이면 $1$의 소인수는 없으므로 $a'$의 소인수도 없고, (1)의 (iii)에 의해 $a' = 1$이다. $a \ge 2$라 하고 $a$보다 작은 자연수에 대해 명제가 참이라 하자. (1)의 (iii)에 의해 $a$의 소인수 $p$가 있고, 가정에 의해 $p$는 $a'$의 소인수이기도 하다. (ㄱ)을 $a$와 $a'$에 쓰면 $a = pc$, $a' = pc'$이고, $c$와 $c'$의 소인수의 집합은 같은 집합에서 $p$를 뺀 것이므로 같다. $c < a$이므로 귀납 가정에 의해 $c = c'$이고, $a = pc = pc' = a'$이다.

(ii) $a \in Q_P$에 $a$의 소인수 전체의 집합을 대응시키면, 그 집합은 $P$의 부분집합이므로 함수 $s : Q_P \to \mathscr{P}(P)$가 정해진다. (i)에 의해 $s$는 단사이다. [[number-of-functions|함수의 개수]]의 (5)의 (ii)에 의해 $\mathscr{P}(P)$는 원소를 $2^{|P|}$개 갖는 유한집합이다. $s$의 치역 $s(Q_P)$는 $\mathscr{P}(P)$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이고 $|s(Q_P)| \le 2^{|P|}$이다. $s$는 단사이므로 공역을 $s(Q_P)$로 선언한 $s$는 전단사이고, (F3)과 (F4)에 의해 $Q_P$는 원소를 $|s(Q_P)|$개 갖는다. 따라서 $|Q_P| \le 2^{|P|}$이다.

**(4)** $0$ 이상인 정수 전체의 집합에서 $\mathbb{R}$로의 함수 $q$를, $k$에서의 값이 정수의 거듭제곱 $a^k$(를 (K7)로 실수로 본 것)인 함수로 두자. [[prime-power-divisors|소수의 거듭제곱인 약수]]의 $0$제곱의 정의와 (1)의 (i)에 의해 $q(0) = 1$이고 $q(k+1) = a^k \cdot a$이며, 이 정수의 곱은 (K7)에 의해 실수의 곱 $q(k)\,a$와 같다. [[power-of-a-real-number|실수의 거듭제곱]]의 (1)의 둘째 문장에 의해 모든 $k$에서 $q(k)$는 실수의 거듭제곱 $a^k$와 같다.
:::

## 예시와 반례

:::example[360 의 분해]
$360 = 2^3 \cdot 3^2 \cdot 5$입니다. $b^2 \mid 360$인 자연수 $b$ 가운데 가장 큰 것은 $b(360) = 6$이고($36 \mid 360$이며, $6$보다 큰 $b$는 $b^2 \mid 360$을 만족하지 않습니다), $a(360) = 360/36 = 10$입니다. $10 = 2 \cdot 5$는 제곱 인수가 없는 수이고 $6 \le \sqrt{360}$입니다. $12^2 = 144 \le 360$이지만 $144 \nmid 360$이므로, $b(n)$은 $b^2 \le n$인 가장 큰 $b$와는 다릅니다.
:::

:::example[소인수가 2, 3, 5 뿐인 제곱 인수가 없는 수]
$P = \{2, 3, 5\}$이면 $Q_P = \{1, 2, 3, 5, 6, 10, 15, 30\}$이고 원소는 $8 = 2^3$개입니다. $P$의 부분집합마다 그 원소들의 곱이 하나씩 대응하여 (3)의 (ii)의 부등식이 등호로 성립합니다.
:::

:::counterexample[제곱 인수가 있으면 소인수만으로 정해지지 않는다]
(3)의 (i)에서 "제곱 인수가 없는 수"라는 가정을 뺄 수 없습니다. $6$과 $12$는 소인수의 집합이 모두 $\{2, 3\}$이지만 $6 \ne 12$입니다. $12 = 3 \cdot 2^2$는 $2^2$로 나누어떨어지므로 제곱 인수가 없는 수가 아닙니다.
:::

## 확인 질문

:::check[$a(72)$와 $b(72)$는?]
$72 = 2^3 \cdot 3^2$이고 $6^2 = 36 \mid 72$이며 $b^2 \mid 72$인 $b$는 $b^2 \le 72$에서 $b \le 8$이고 $7^2 = 49$, $8^2 = 64$는 $72$를 나누지 않으므로 $b(72) = 6$입니다. $a(72) = 72/36 = 2$입니다.
:::

:::check[$P = \emptyset$이면 $Q_P$는?]
소인수가 하나도 없는 자연수는 (1)의 (iii)에 의해 $1$뿐이고 $1$은 제곱 인수가 없는 수이므로 $Q_\emptyset = \{1\}$입니다. $2^{|\emptyset|} = 2^0 = 1$이므로 (3)의 (ii)가 등호로 성립합니다.
:::
