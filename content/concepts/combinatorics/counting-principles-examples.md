---
title: 세기의 기본 원리의 예
title_en: Examples of the Basic Counting Principles
aliases: [덧셈 원리와 곱의 원리의 예, 홀짝이 같은 쌍의 개수, 이웃한 항이 다른 열의 개수, 약수의 개수, examples of the sum and product principles, number of divisors]
kind: proposition
field: combinatorics
msc: ["05A15"]
level: undergrad
summary: 곱의 원리와 함수의 개수를 함께 써서 세 가지를 센다. 1 부터 2m 까지의 수의 순서쌍 가운데 합이 짝수인 것은 2m² 개이고, 원소가 b 개인 집합의 원소로 된 길이 n 인 열 가운데 이웃한 두 항이 늘 다른 것은 b(b − 1)^(n − 1) 개이며, 서로 다른 소수 p, q 에 대하여 p^a q^c 의 양의 약수는 (a + 1)(c + 1) 개이다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, mathematical-induction, recursion-theorem, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, even-and-odd, prime-number, well-ordering-principle, integer-cancellation, divisibility, divisibility-is-transitive, greatest-common-divisor, coprime-divides-product, prime-power-divisors, double-counting, number-of-functions]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "3.2 Combining Outcomes, 소절 Combining Principles, source/sec_counting-combine-outcomes.ptx:654–743 (Example 3.2.16, 715–742); 3.2 Additional Exercises 2번, source/exercises/counting-combine-outcomes.ptx:47–61; 3.3 Non-Disjoint Outcomes, Additional Exercises 2번, source/exercises/counting-non-disjoint.ptx:35–50; 0.2 Discrete Structures, 소절 Graphs, source/sec_intro-structures.ptx:380–405"
    checked: original
    note: "출처의 소절 Combining Principles(654–743)는 덧셈 원리로 경우를 서로소인 조각으로 나누고 조각마다 곱의 원리로 세는 예를 든다. (1)은 Example 3.2.16(숫자 {1, 2, 3, 4, 5} 로 만든 두 자리 수 가운데 숫자의 합이 짝수인 것을 '홀수-홀수'와 '짝수-짝수'로 나누어 9 + 4 = 13 개로 세기)과 같은 발상이고, 3.3절 Additional Exercises 2번(세 자리 수 가운데 숫자의 합이 짝수인 것)과도 같은 발상이다. 이 항목의 (1)의 증명은 경우를 나누지 않고 첫째 성분마다 둘째 성분의 개수가 m 으로 같다는 곱의 원리로 센다. 3.3절 Additional Exercises 2번의 힌트(source/exercises/counting-non-disjoint.ptx:45–49)는 앞 두 자리가 54 인 세 자리 수와 19 인 세 자리 수 가운데 숫자의 합이 짝수인 것을 세어 보라고 하는데, 첫째 성분을 정해 두고 둘째 성분을 세는 (1)의 증명과 같은 발상이다. 0.2절의 소절 Graphs(380–405)는 1 부터 6 까지의 수 가운데 합이 짝수인 두 수의 쌍을 그래프로 그리는데, 이것은 예시 '1 부터 4 까지의 수의 순서쌍'과 가까운 대상이다(출처의 쌍은 순서가 없고 서로 다른 두 수이다). (3)은 3.2절 Additional Exercises 2번(735000 = 2³·3·5⁴·7² 의 약수의 개수를 곱의 원리로 설명하기)과 같은 발상이고, 그 힌트(56–60)는 6 = 2·3 의 약수 넷을 2^i 3^j 꼴로 적는다. 그 연습문제에는 힌트(56–60)만 있고 풀이가 붙어 있지 않다. 약수가 그 꼴뿐이라는 것과 지수의 쌍이 하나로 정해진다는 것은 이 항목의 (3)의 (i)(ii)가 증명한다. 예시 '12 의 약수'의 12 = 2²·3 은 그 힌트의 6 = 2·3 과 같은 꼴이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(예의 셈 2m², b(b−1)ⁿ⁻¹ 재계산). 자기 검토에서 출처를 틀리게 옮긴 직관 문장 1건, 부정 주장 1건, 범위가 넓던 일반 문장 2곳을 고쳤다."
added: 2026-12-02
---

:::statement
집합, 곱집합, 함수와 전단사, 함수 전체의 집합 $B^A$와 길이 $n$인 열, 그 항목의 (2)의 전단사 $\Phi$는 [[set]], [[cartesian-product|곱집합]], [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이다. 유한집합, $\{1, \dots, n\}$은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 짝수와 홀수는 [[even-and-odd]], 소수와 양의 약수는 [[prime-number|소수]], 나누어떨어짐은 [[divisibility|나누어떨어짐]], 최대공약수는 [[greatest-common-divisor|최대공약수]]의 것이고, $0$ 이상인 지수의 정수의 거듭제곱 $a^k$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다.

1. (합이 짝수인 순서쌍) $m$이 자연수이고 $X = \{1, \dots, 2m\}$이라 하자.
   - (i) $X$의 원소 가운데 짝수인 것 전체와 홀수인 것 전체는 둘 다 원소를 $m$개 갖는다.
   - (ii) $E = \{(x, y) \in X \times X : x + y\text{는 짝수}\}$는 원소를 $2m^2$개 갖는다.
2. (이웃한 두 항이 다른 열) $B$가 원소를 $b$개 갖는 집합이고 $b \ge 1$이며 $n$이 자연수라 하자. $B$의 원소의 길이 $n$인 열 $g$ 가운데 $1 \le i \le n - 1$인 모든 정수 $i$에서 $g(i) \ne g(i + 1)$인 것 전체의 집합을 $W_n$이라 하면 $W_n$은 원소를 $b \cdot (b - 1)^{n - 1}$개 갖는다.
3. (두 소수의 거듭제곱의 곱의 약수) $p$, $q$가 서로 다른 소수이고 $a$, $c$가 $0$ 이상인 정수이며 $N = p^a q^c$라 하자.
   - (i) 자연수 $d$가 $N$의 양의 약수인 것은 정확히 $0 \le i \le a$, $0 \le j \le c$이고 $d = p^i q^j$인 정수 $i$, $j$가 있을 때이다.
   - (ii) $0 \le i, i' \le a$, $0 \le j, j' \le c$이고 $p^i q^j = p^{i'} q^{j'}$이면 $i = i'$이고 $j = j'$이다.
   - (iii) $N$의 양의 약수는 $(a + 1)(c + 1)$개이다.

증명과 예시에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합, 차, 곱이 정수라는 것과 정수는 짝수이거나 홀수이며 둘 다인 것은 없다는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Sets, Cartesian products, functions and bijections, the set of all functions $B^A$ and sequences of length $n$, and the bijection $\Phi$ of (2) of the entry on the number of functions are as in the entries on sets, Cartesian products, functions, injections, surjections and bijections, and the number of functions and the number of subsets. Finite sets and $\{1, \dots, n\}$ are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. Even and odd integers, primes and positive divisors, divisibility and greatest common divisors are as in the entries on even and odd integers, prime numbers, divisibility and greatest common divisors, and integer powers $a^k$ with exponents at least $0$ are those of the entry on prime-power divisors.

1. (Ordered pairs with even sum) Let $m$ be a natural number and $X = \{1, \dots, 2m\}$.
   - (i) The set of even elements of $X$ and the set of odd elements of $X$ both have $m$ elements.
   - (ii) $E = \{(x, y) \in X \times X : x + y \text{ is even}\}$ has $2m^2$ elements.
2. (Sequences with distinct neighbouring terms) Let $B$ be a set with $b$ elements, $b \ge 1$, and let $n$ be a natural number. If $W_n$ is the set of sequences $g$ of length $n$ of elements of $B$ with $g(i) \ne g(i + 1)$ for every integer $i$ with $1 \le i \le n - 1$, then $W_n$ has $b \cdot (b - 1)^{n - 1}$ elements.
3. (Divisors of a product of powers of two primes) Let $p$ and $q$ be distinct primes, let $a$ and $c$ be integers at least $0$, and let $N = p^a q^c$.
   - (i) A natural number $d$ is a positive divisor of $N$ exactly when there are integers $i$, $j$ with $0 \le i \le a$, $0 \le j \le c$ and $d = p^i q^j$.
   - (ii) If $0 \le i, i' \le a$, $0 \le j, j' \le c$ and $p^i q^j = p^{i'} q^{j'}$, then $i = i'$ and $j = j'$.
   - (iii) $N$ has $(a + 1)(c + 1)$ positive divisors.

In the proofs and examples we use (Z1)–(Z3) from the entry on prime numbers, the accepted laws of integer arithmetic and (Z5)–(Z7), (L1)–(L3) from the entry on the well-ordering principle, and the accepted facts that sums, differences and products of integers are integers and that every integer is even or odd but not both.
:::

## 직관

(1)과 (2)의 셈은 "무엇을 먼저 정하고, 그다음을 몇 가지로 정할 수 있는가"를 묻습니다. (1)에서 첫째 수 $x$를 정하면 합이 짝수가 되게 하는 둘째 수는 $x$와 홀짝이 같은 수뿐이고, 그런 수는 $x$가 홀수든 짝수든 $m$개입니다. 둘째 수의 집합은 $x$에 따라 다르지만 개수가 같으므로 곱의 원리로 $2m \cdot m$입니다. 경우를 "홀수-홀수"와 "짝수-짝수"로 나누어 $m^2 + m^2$로 세어도 같은 답이 나옵니다.

(2)는 색이 $b$가지인 구슬을 한 줄로 꿰되 이웃한 두 구슬의 색이 같지 않게 하는 방법입니다. 첫 구슬은 $b$가지, 그 뒤의 구슬은 바로 앞 구슬의 색만 피하면 되므로 $b - 1$가지씩입니다. 구슬이 하나뿐이면 피할 것이 없어 $b$가지이고, 색이 한 가지뿐이면 구슬이 둘 이상일 때 방법이 없습니다($b - 1 = 0$).

(3)은 약수 $d$를 "$p$를 몇 번, $q$를 몇 번 곱했는가"의 쌍 $(i, j)$로 바꾸어 셉니다. 이 바꾸기가 전단사라는 것, 곧 모든 약수가 그 꼴이고 쌍이 하나로 정해진다는 것이 (i)과 (ii)이고, 그 뒤는 곱집합의 원소의 개수입니다.

## 증명

:::idea
(1)과 (2)는 [[double-counting|두 가지로 세기]]의 곱의 원리를 쓴다. (2)는 열의 길이에 대한 귀납법이고, 길이를 하나 늘릴 때 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (2)의 전단사를 이 조건에 맞게 제한한다. (3)은 [[prime-power-divisors|소수의 거듭제곱인 약수]]로 약수를 $p$의 거듭제곱과 $p$로 나누어떨어지지 않는 부분으로 쪼갠다.
:::

:::hint
(1)에서 짝수 $x \in X$는 $x = 2t$이고 $1 \le t \le m$인 정수 $t$로, 홀수 $x \in X$는 $x = 2t - 1$이고 $1 \le t \le m$인 정수 $t$로 쓸 수 있습니다.
:::

:::hint
(3)의 (i)에서 $d = p^i e$, $p \nmid e$로 쪼개면 $e$는 $p^a$와 서로소이므로 $q^c$를 나눕니다.
:::

:::proof
**(1)의 증명.** (i) $X$의 짝수 전체를 $X_0$, 홀수 전체를 $X_1$이라 하자. $1 \le t \le m$이면 $2 \le 2t \le 2m$이고 $1 \le 2t - 1 \le 2m - 1$이므로([[prime-number]]의 (Z3), [[well-ordering-principle]]의 (Z6), (Z7)) $2t \in X_0$, $2t - 1 \in X_1$이다. 따라서 $t$에 $2t$를 대응시키는 함수 $u_0 : \{1, \dots, m\} \to X_0$과 $2t - 1$을 대응시키는 함수 $u_1 : \{1, \dots, m\} \to X_1$이 있다. 둘 다 단사이다. $2t = 2t'$이면 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 2에 의해 $t = t'$이고, $2t - 1 = 2t' - 1$이면 양변에 $1$을 더해 같은 결론을 얻는다.

둘 다 전사이다. $x \in X_0$이면 [[even-and-odd]]의 정의에 의해 $x = 2t$인 정수 $t$가 있다. $t \le 0$이면 (Z2)에 의해 $x = 2t \le 0$이어서 $x \ge 1$에 어긋나므로, (Z5)에 의해 $t > 0$이고 (Z1)에 의해 $t \ge 1$이다. $t \ge m + 1$이면 (Z3)에 의해 $x = 2t \ge 2m + 2 > 2m$이어서 $x \le 2m$에 어긋나므로 (Z5)와 (Z1)에 의해 $t \le m$이다. 따라서 $x = u_0(t)$이다. $x \in X_1$이면 $x = 2s + 1$인 정수 $s$가 있고, $t = s + 1$로 두면 $x = 2t - 1$이다. $t \le 0$이면 (Z2)에 의해 $2t \le 0$이어서 $x = 2t - 1 \le -1 < 1$이 되어 $x \ge 1$에 어긋나므로, (Z5)와 (Z1)에 의해 $t \ge 1$이다. $t \ge m + 1$이면 (Z3)에 의해 $2t \ge 2m + 2$이어서 $x = 2t - 1 \ge 2m + 1 > 2m$이 되어 $x \le 2m$에 어긋나므로, (Z5)와 (Z1)에 의해 $t \le m$이다. 따라서 $x = u_1(t)$이다. [[finite-set]]의 (F2)와 (F4)에 의해 $X_0$과 $X_1$은 둘 다 원소를 $m$개 갖는다.

(ii) 두 정수 $x$, $y$에 대하여 $x + y$가 짝수인 것은 정확히 $x$와 $y$가 둘 다 짝수이거나 둘 다 홀수일 때이다. $x = 2s$, $y = 2t$이면 $x + y = 2(s + t)$이고, $x = 2s + 1$, $y = 2t + 1$이면 $x + y = 2(s + t + 1)$이어서 짝수이다. 하나가 짝수 $2s$이고 다른 하나가 홀수 $2t + 1$이면 $x + y = 2(s + t) + 1$은 홀수이므로, 짝수이면서 홀수인 정수가 없다는 사실에 의해 짝수가 아니다. 정수는 짝수이거나 홀수이므로 이것으로 모든 경우를 다 보았다.

[[double-counting|두 가지로 세기]]의 기호로 $E \subseteq X \times X$의 $E_x = \{y \in X : x + y\text{는 짝수}\}$는 위 문단에 의해 $x$가 짝수이면 $X_0$이고 $x$가 홀수이면 $X_1$이며, (i)에 의해 어느 쪽이든 원소를 $m$개 갖는다. $X$는 (F2)에 의해 원소를 $2m$개 가지므로 두 가지로 세기의 (4)에 의해 $|E| = 2m \cdot m = 2m^2$이다.

**(2)의 증명.** $n$에 대한 [[mathematical-induction]]이다. $n = 1$이면 $1 \le i \le 0$인 $i$가 없으므로 조건이 없고, $W_1 = B^{\{1\}}$이다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)과 [[prime-power-divisors]]의 (1)의 (i)과 $0$제곱의 정의에 의해 $|W_1| = b^1 = b = b \cdot (b - 1)^0$이다.

$n$에서 성립한다고 하자. [[finite-set]]의 (F1)에 의해 $\{1, \dots, n + 1\} = \{1, \dots, n\} \cup \{n + 1\}$이고 $n + 1 \notin \{1, \dots, n\}$이므로, 함수의 개수 항목의 (2)를 $A = \{1, \dots, n\}$, $x = n + 1$에 쓰면 $g$에 $(g|_{\{1, \dots, n\}}, g(n + 1))$을 대응시키는 $\Phi$는 전단사이다. $R = \{(h, e) \in W_n \times B : e \ne h(n)\}$로 둔다.

$g \in W_{n+1}$이면 $h = g|_{\{1, \dots, n\}}$은 $1 \le i \le n - 1$에서 $h(i) = g(i) \ne g(i + 1) = h(i + 1)$이므로 $W_n$에 들고, $g(n + 1) \ne g(n) = h(n)$이므로 $\Phi(g) \in R$이다. $\Phi$가 단사이므로 $\Phi$를 $W_{n+1}$로 제한하고 공역을 $R$로 선언한 함수도 단사이다. 그 함수는 전사이다. $(h, e) \in R$이면 같은 (2)에 의해 $g = h \cup \{(n + 1, e)\}$는 $B^{\{1, \dots, n+1\}}$의 원소이고 $g|_{\{1, \dots, n\}} = h$, $g(n + 1) = e$이다. $1 \le i \le n - 1$이면 $g(i) = h(i) \ne h(i + 1) = g(i + 1)$이고, $i = n$이면 $g(n) = h(n) \ne e = g(n + 1)$이므로 $g \in W_{n+1}$이고 $\Phi(g) = (h, e)$이다.

두 가지로 세기의 기호로 $h \in W_n$이면 $R_h = B - \{h(n)\}$이다. $\{h(n)\}$은 원소를 $1$개 갖는 $B$의 부분집합이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $R_h$는 원소를 $b - 1$개 갖는다($b \ge 1$이므로 (Z7)에 의해 $b - 1 \ge 0$). $W_n$은 귀납 가정에 의해 유한집합이므로 두 가지로 세기의 (4)에 의해
$$
\begin{aligned}
|R| &= b \cdot (b - 1)^{n - 1} \cdot (b - 1) \\
&= b \cdot (b - 1)^n
\end{aligned}
$$
이다(prime-power-divisors 의 (1)의 (i)). 제한한 $\Phi$가 전단사이므로 (F3), (F4)에 의해 $W_{n+1}$도 원소를 $b \cdot (b - 1)^{(n + 1) - 1}$개 갖는다.

**(3)의 증명.** 먼저 $p \nmid q^j$($j \ge 0$)이다. $p \mid q^j$이면 $p$는 $q^j$의 양의 약수이므로 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (3)(소수 $q$에 쓴 것)에 의해 $p = q^t$인 정수 $t \ge 0$이 있다. $t = 0$이면 $p = 1$이어서 소수가 아니고, $t \ge 1$이면 같은 항목의 (2)에 의해 $q \mid p$이다. $q$는 $1$보다 큰 $p$의 양의 약수이고 $p$가 소수이므로 $q = p$이어서 가정에 어긋난다.

(i) $d$가 $N$의 양의 약수라 하자. prime-power-divisors 의 (5)에 의해 $d = p^i e$이고 $p \nmid e$인 $0$ 이상인 정수 $i$와 자연수 $e$가 있다. $p^i \mid d$이고 $e \mid d$이므로 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $p^i \mid N = p^a q^c$이고 $e \mid N$이다. $p \nmid q^c$이므로 prime-power-divisors 의 (4)에 의해 $p^i \mid p^a$이고, 같은 항목의 (2)에 의해 $i \le a$이다. 또 $p \nmid e$이므로 (4)에 의해 $\gcd(p^a, e) = 1$이고, 공약수의 집합은 두 수의 순서와 상관없으므로([[greatest-common-divisor|최대공약수]]의 정의) $\gcd(e, p^a) = 1$이다. [[coprime-divides-product|곱의 한 인수와 서로소인 약수는 다른 인수를 나눈다]]에 의해 $e \mid q^c$이고, $e$는 $q^c$의 양의 약수이므로 (3)에 의해 $e = q^j$이고 $0 \le j \le c$인 정수 $j$가 있다. 따라서 $d = p^i q^j$이다. 거꾸로 $0 \le i \le a$, $0 \le j \le c$이면 (2)에 의해 $p^a = p^i p^{a - i}$이고 $q^c = q^j q^{c - j}$이므로 $N = (p^i q^j)(p^{a - i} q^{c - j})$이고, $p^i q^j$는 (1)의 (iv)에 의해 자연수인 $N$의 양의 약수이다.

(ii) $M = p^i q^j = p^{i'} q^{j'}$이라 하자. 이 $M$은 자연수이고 $p \nmid q^j$, $p \nmid q^{j'}$이므로, prime-power-divisors 의 (5)가 $M$에 대하여 $M = p^r m$, $p \nmid m$인 쌍 $(r, m)$이 하나뿐이라고 말하므로 $i = i'$이고 $q^j = q^{j'}$이다. 같은 항목의 (2)를 소수 $q$에 쓰면 $j = j'$이다.

(iii) $\{0, \dots, a\} = \{t \in \mathbb{Z} : 0 \le t \le a\}$로 쓰자. $\{1, \dots, a + 1\}$의 $s$에 $s - 1$을 대응시키는 함수는 $\{0, \dots, a\}$로의 전단사이므로(역은 $t$에 $t + 1$을 대응시킨다) $\{0, \dots, a\}$는 원소를 $a + 1$개 갖고, 같은 까닭으로 $\{0, \dots, c\}$는 원소를 $c + 1$개 갖는다. $N$의 양의 약수 전체를 $D$라 하면 (i)과 (ii)에 의해 $(i, j)$에 $p^i q^j$를 대응시키는 함수 $\{0, \dots, a\} \times \{0, \dots, c\} \to D$는 전단사이다. [[double-counting|두 가지로 세기]]의 (4)에 의해 곱집합은 원소를 $(a + 1)(c + 1)$개 가지므로 (F3), (F4)에 의해 $D$도 원소를 $(a + 1)(c + 1)$개 갖는다. $\blacksquare$
:::

## 예시와 반례

:::example[1 부터 4 까지의 수의 순서쌍]
$m = 2$이면 $X = \{1, 2, 3, 4\}$이고, 합이 짝수인 순서쌍은
$$
\begin{aligned}
&(1, 1), (1, 3), (3, 1), (3, 3), \\
&(2, 2), (2, 4), (4, 2), (4, 4)
\end{aligned}
$$
의 여덟 개입니다. (1)의 (ii)가 말하는 수 $2 \cdot 2^2 = 8$과 같습니다. 첫째 성분이 $1$이면 둘째 성분은 $\{1, 3\}$, 첫째 성분이 $2$이면 $\{2, 4\}$이어서 집합은 다르지만 개수는 모두 $2$입니다.
:::

:::example[세 가지 색의 길이 3 인 열]
$B = \{\text{빨}, \text{파}, \text{노}\}$이고 $n = 3$이면 (2)에 의해 이웃한 두 항이 다른 열은 $3 \cdot 2^2 = 12$개입니다. 첫째 항이 빨인 것만 적으면 (빨, 파, 빨), (빨, 파, 노), (빨, 노, 빨), (빨, 노, 파)의 넷이고, 첫째 항이 파인 것과 노인 것도 넷씩입니다. 첫째 항과 셋째 항은 같아도 됩니다. 조건은 이웃한 항에만 걸려 있기 때문입니다. 같은 $B$에서 길이 $3$인 열 전체는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $3^3 = 27$개입니다.
:::

:::example[12 의 약수]
$12 = 2^2 \cdot 3^1$이고 $2$, $3$은 서로 다른 소수이므로 (3)의 (iii)에 의해 $12$의 양의 약수는 $(2 + 1)(1 + 1) = 6$개입니다. (i)이 주는 꼴로 적으면
$$
\begin{aligned}
&2^0 3^0 = 1, \quad 2^0 3^1 = 3, \\
&2^1 3^0 = 2, \quad 2^1 3^1 = 6, \\
&2^2 3^0 = 4, \quad 2^2 3^1 = 12
\end{aligned}
$$
이고, $12$를 $1$부터 $12$까지의 수로 나누어 보아 얻는 양의 약수 $1, 2, 3, 4, 6, 12$와 같습니다.
:::

:::counterexample[두 소수가 같을 때]
$p = q = 2$, $a = c = 1$이면 $N = 2 \cdot 2 = 4$의 양의 약수는 $1, 2, 4$의 셋뿐인데 $(a + 1)(c + 1) = 4$입니다. 이때 $(i, j) = (1, 0)$과 $(0, 1)$이 둘 다 $2^1 2^0 = 2^0 2^1 = 2$를 주어, (3)의 (ii)가 말하는 "쌍이 하나로 정해진다"가 성립하지 않습니다. (3)은 $p \ne q$를 가정하고, 증명에서는 그 가정이 $p \nmid q^j$를 주는 첫 문단에서 쓰입니다.
:::

## 확인 질문

:::check[$72$의 양의 약수는 몇 개인가?]
$72 = 2^3 \cdot 3^2$이고 $2 \ne 3$이 소수이므로 (3)의 (iii)에 의해 $(3 + 1)(2 + 1) = 12$개입니다.
:::

:::check[원소가 2개인 집합의 원소로 된 길이 5 인 열 가운데 이웃한 두 항이 늘 다른 것은 몇 개인가?]
(2)를 $b = 2$, $n = 5$로 쓰면 $2 \cdot 1^4 = 2$개입니다([[prime-power-divisors]]의 (1)의 (iv)에 의해 $1^4 = 1$). 두 원소를 $s$, $t$라 하면 첫째 항을 정한 뒤로는 바로 앞 항이 아닌 원소가 하나뿐이므로, 그 둘은 $s, t, s, t, s$와 $t, s, t, s, t$입니다.
:::
