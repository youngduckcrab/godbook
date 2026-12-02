---
title: 최소공배수
title_en: Least Common Multiple
aliases: [공배수, 최소 공배수, lcm, least common multiple, common multiple]
kind: theorem
field: number-theory
msc: ["11A05"]
level: intro
summary: 공집합이 아닌 자연수의 유한집합 S에서, S의 모든 원소가 나누는 자연수 가운데 가장 작은 것이 최소공배수 lcm S이다. 정수 n을 S의 모든 원소가 나누는 것은 정확히 lcm S가 n을 나눌 때이고, 두 자연수 a, b에서는 lcm(a, b)·gcd(a, b) = ab이다.
requires: [set, subset, finite-set, adding-or-removing-an-element, mathematical-induction, proof-by-contradiction, divisibility, divisibility-is-transitive, prime-number, well-ordering-principle, even-and-odd, division-theorem, integer-cancellation, greatest-common-divisor, coprime-divides-product, order-of-a-power, subgroup-examples]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "2.4 Exercises, 연습문제 23 (p.25–26)과 그 힌트 (p.319), 24, 25 (p.26); 9.2절 Direct Products, Theorem 9.17, Corollary 9.18, Example 9.19 (p.119), Theorem 9.21 의 증명 (p.119), Corollary 9.22 (p.119); 9.4 Exercises, 연습문제 54 (p.124); 5.4 Exercises, 연습문제 13 (p.72); 22.1절, Theorem 22.10 의 증명 (p.281)"
    checked: original
    note: "출처는 최소공배수를 연습문제 2.4.23(p.25–26)에서 정의한다: 0 이 아닌 두 정수 a, b 에 대하여 lcm(a, b) 는 a 와 b 가 모두 나누고, a 와 b 가 모두 나누는 모든 정수를 나누는 0 이상인 정수이며, 그런 수가 하나만 있음을 증명하라고 한다(정의는 0 이 아닌 두 정수에 대해 하고, 증명하라는 문장은 'any two integers a and b' 라고 적는다). 증명은 출처에 없다(셋 모두 연습문제이고, 2.4.23 의 힌트(p.319)는 'Use the Principle of Well-Ordering and the division algorithm' 이라고만 적는다). 이 항목은 공집합이 아닌 자연수의 유한집합 S 에 대해 정의하고, 최소 원소로 정의한 뒤 출처의 정의(공배수를 모두 나누는 공배수)와 같다는 것을 (2)와 (3)으로 증명한다. (5)의 첫 등식은 연습문제 2.4.24(p.26, d = gcd(a, b), m = lcm(a, b) 이면 dm = |ab|)를 자연수에서 진술한 것이고, 둘째 문장은 연습문제 2.4.25(p.26, lcm(a, b) = ab 일 필요충분조건은 gcd(a, b) = 1)를 자연수에서 진술한 것이다. 연습문제 2.4.25 를 출처의 정의대로 0 이 아닌 두 정수에서 읽으면, a = 1, b = −1 일 때 gcd(a, b) = 1 이지만 lcm(a, b) 는 0 이상이므로 1 이고 ab = −1 이다. 출처는 셋 이상의 수의 최소공배수를 정의 없이 Corollary 9.18(p.119, 직곱의 원소 (g₁, …, gₙ) 의 위수는 r₁, …, rₙ 의 최소공배수), 연습문제 5.4.13(p.72, 서로소인 순환치환의 곱의 위수는 길이들의 최소공배수), Theorem 22.10 의 증명(p.281, 'Let m be the least common multiple of p₁^{e₁}, …, p_k^{e_k}')에서 쓴다. (4)의 (iv)는 셋 이상의 최소공배수를 두 수의 것으로 차례로 구하게 해 준다. Theorem 9.21 의 증명(p.119)은 'lcm(m, n) = mn if and only if gcd(m, n) = 1' 을 쓴다. 예시 '$\\{4, 6, 10\\}$의 최소공배수'는 출처 Example 9.19(p.119, 3 과 15 의 최소공배수는 15)처럼 최소공배수를 구하는 계산이다. 반례 '$\\{2, 3, 4\\}$에서 곱과 최소공배수'의 쌍마다의 조건은 출처 Corollary 9.22(p.119)가 k 개의 수에 둔 조건 'gcd(n_i, n_j) = 1 for i ≠ j' 와 같은 꼴이다. 확인 질문 '$(\\mathbb{Z}, +)$에서 $4\\mathbb{Z} \\cap 6\\mathbb{Z}$는 무엇인가?'는 출처 연습문제 9.4.54(p.124, ⟨m⟩ ∩ ⟨n⟩ = ⟨l⟩ 일 필요충분조건은 l = lcm(m, n))와 같은 발상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(|G×H| 출처 주장 대조, 출처 2.4.25 의 음수 반례). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$\mathbb{N} = \{1, 2, 3, \dots\}$이고, $a \mid b$는 [[divisibility|나누어떨어짐]], 유한집합과 "원소를 $k$개 갖는다"는 [[finite-set|유한집합]]의 것이다. $S$가 $\mathbb{N}$의 부분집합으로서 유한집합이고 $S \ne \emptyset$이라 하자.
$$\begin{aligned} M(S) = \{m \in \mathbb{N} : \ &\text{모든 } s \in S \text{에서} \\ &s \mid m\} \end{aligned}$$
을 $S$의 **양의 공배수**(positive common multiple) 전체의 집합이라 한다.

1. (존재) $M(S) \ne \emptyset$이다. 따라서 [[well-ordering-principle|정렬 원리]]의 (2)에 의해 $M(S)$는 최소 원소를 갖고, 그 (1)에 의해 최소 원소는 하나뿐이다. 이 자연수를 $S$의 **최소공배수**(least common multiple)라 하고 $\operatorname{lcm} S$로 쓴다. 곧 $\operatorname{lcm} S$는 자연수이고, 모든 $s \in S$가 $\operatorname{lcm} S$를 나누며, 모든 $s \in S$가 나누는 자연수 $m$에서 $\operatorname{lcm} S \le m$이다. 자연수 $a$, $b$에 대하여 $\operatorname{lcm}\{a, b\}$를 $\operatorname{lcm}(a, b)$로 쓴다.
2. (공배수는 최소공배수의 배수) 정수 $n$에 대하여, 모든 $s \in S$가 $n$을 나누는 것은 정확히 $\operatorname{lcm} S \mid n$일 때이다. 특히 모든 $s \in S$에서 $s \mid \operatorname{lcm} S$이고 $s \le \operatorname{lcm} S$이다.
3. (판정) 자연수 $\ell$이 "모든 정수 $n$에 대하여, 모든 $s \in S$가 $n$을 나누는 것은 정확히 $\ell \mid n$일 때"를 만족하면 $\ell = \operatorname{lcm} S$이다.
4. (계산 규칙) 아래에서 $a$, $b$, $x$는 자연수이다.
   - (i) $\operatorname{lcm}\{a\} = a$이다.
   - (ii) $S \cup \{1\}$은 $\mathbb{N}$의 공집합이 아닌 유한 부분집합이고 $\operatorname{lcm}(S \cup \{1\}) = \operatorname{lcm} S$이다.
   - (iii) $T$도 $\mathbb{N}$의 공집합이 아닌 유한 부분집합이고 $S \subseteq T$이면 $\operatorname{lcm} S \mid \operatorname{lcm} T$이다.
   - (iv) $S \cup \{x\}$는 $\mathbb{N}$의 공집합이 아닌 유한 부분집합이고 $\operatorname{lcm}(S \cup \{x\}) = \operatorname{lcm}(\operatorname{lcm} S, x)$이다.
   - (v) $a \mid b$이면 $\operatorname{lcm}(a, b) = b$이다.
5. (두 자연수) 자연수 $a$, $b$에 대하여 $\gcd(a, b)$는 [[greatest-common-divisor|최대공약수]]의 것이고
   $$\operatorname{lcm}(a, b) \cdot \gcd(a, b) = ab$$
   이다. 또 $\operatorname{lcm}(a, b) = ab$인 것은 정확히 $\gcd(a, b) = 1$일 때이다.

증명에서 정수와 부등식에 관하여 [[prime-number]]의 (Z1)–(Z3)과 "자연수 $n$의 양의 약수 $d$는 $1 \le d \le n$이다", [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)과 그 진술에서 받아들인 계산 법칙, 정수끼리의 곱과 차가 정수라는 [[even-and-odd]]의 사실을 쓴다.
:::

:::english
Let $\mathbb{N} = \{1, 2, 3, \dots\}$; $a \mid b$ is divisibility, and finite sets and "has $k$ elements" are as in the entry on finite sets. Let $S$ be a finite subset of $\mathbb{N}$ with $S \ne \emptyset$. The set
$$\begin{aligned} M(S) = \{m \in \mathbb{N} : \ &s \mid m \text{ for} \\ &\text{every } s \in S\} \end{aligned}$$
is called the set of **positive common multiples** of $S$.

1. (Existence) $M(S) \ne \emptyset$. Hence, by the well-ordering principle (2), $M(S)$ has a least element, and by (1) of that entry the least element is unique. This natural number is called the **least common multiple** of $S$ and is denoted $\operatorname{lcm} S$. That is, $\operatorname{lcm} S$ is a natural number, every $s \in S$ divides $\operatorname{lcm} S$, and $\operatorname{lcm} S \le m$ for every natural number $m$ divisible by every $s \in S$. For natural numbers $a$, $b$ we write $\operatorname{lcm}(a, b)$ for $\operatorname{lcm}\{a, b\}$.
2. (Common multiples are multiples of the lcm) For an integer $n$, every $s \in S$ divides $n$ if and only if $\operatorname{lcm} S \mid n$. In particular, $s \mid \operatorname{lcm} S$ and $s \le \operatorname{lcm} S$ for every $s \in S$.
3. (Criterion) If a natural number $\ell$ satisfies "for every integer $n$, every $s \in S$ divides $n$ if and only if $\ell \mid n$", then $\ell = \operatorname{lcm} S$.
4. (Rules of computation) Below, $a$, $b$, $x$ are natural numbers.
   - (i) $\operatorname{lcm}\{a\} = a$.
   - (ii) $S \cup \{1\}$ is a nonempty finite subset of $\mathbb{N}$ and $\operatorname{lcm}(S \cup \{1\}) = \operatorname{lcm} S$.
   - (iii) If $T$ is also a nonempty finite subset of $\mathbb{N}$ and $S \subseteq T$, then $\operatorname{lcm} S \mid \operatorname{lcm} T$.
   - (iv) $S \cup \{x\}$ is a nonempty finite subset of $\mathbb{N}$ and $\operatorname{lcm}(S \cup \{x\}) = \operatorname{lcm}(\operatorname{lcm} S, x)$.
   - (v) If $a \mid b$, then $\operatorname{lcm}(a, b) = b$.
5. (Two natural numbers) For natural numbers $a$, $b$, with $\gcd(a, b)$ the greatest common divisor,
   $$\operatorname{lcm}(a, b) \cdot \gcd(a, b) = ab.$$
   Moreover, $\operatorname{lcm}(a, b) = ab$ if and only if $\gcd(a, b) = 1$.

The proof uses, for integers and inequalities, (Z1)–(Z3) and "a positive divisor $d$ of a natural number $n$ satisfies $1 \le d \le n$" from the entry on primes, (Z5)–(Z8), (L1)–(L3) and the rules of computation accepted in the well-ordering principle, and the fact from the entry on even and odd integers that products and differences of integers are integers.
:::

## 직관

두 신호등이 있는데 하나는 $4$초마다, 다른 하나는 $6$초마다 깜빡인다고 합시다. 둘이 함께 깜빡이는 시각은 $4$의 배수이면서 $6$의 배수인 시각, 곧 양의 공배수 $12, 24, 36, \dots$이고, 그 가운데 가장 이른 것이 최소공배수 $12$입니다. 비유에서 깜빡이는 주기가 $S$의 원소, 함께 깜빡이는 시각이 $M(S)$의 원소에 해당합니다. 함께 깜빡이는 시각이 모두 $12$의 배수라는 것이 (2)입니다. 첫 만남 뒤로는 $12$초마다 다시 만날 뿐 그 사이에 만나는 일이 없다는 뜻입니다.

(2)가 성립하는 까닭은 나눗셈입니다. 공배수 $n$을 $\operatorname{lcm} S$로 나눈 나머지도 $S$의 모든 원소가 나누는데, 그 나머지는 $\operatorname{lcm} S$보다 작으므로 양수일 수 없습니다. (3)은 거꾸로 "공배수를 정확히 자기의 배수로 갖는 자연수는 최소공배수뿐"이라는 것이고, (4)의 계산 규칙은 (2)와 (3)으로 보입니다. 특히 (4)의 (iv)로 세 수 이상의 최소공배수를 두 수의 최소공배수를 거듭 구해 얻습니다.

두 수에서는 최대공약수와 곱해 $ab$가 된다는 (5)가 있습니다. $a$와 $b$가 공유하는 부분 $\gcd(a, b)$가 곱 $ab$에는 두 번 들어 있지만 최소공배수에는 한 번만 들어 있다고 읽을 수 있습니다.

## 증명

:::idea
존재는 원소의 개수에 대한 귀납으로 공배수를 하나 만들어 보인다. (2)는 공배수를 최소공배수로 나눈 나머지가 더 작은 공배수가 될 수 없다는 것이고, (3)은 서로 나누는 두 자연수가 같다는 것이다. (4)와 (5)는 (3)에 넣어 확인한다.
:::

:::hint
(2)에서 $n = q \cdot \operatorname{lcm} S + r$, $0 \le r < \operatorname{lcm} S$로 나누고, $r$이 $0$이 아니면 $r \in M(S)$임을 보이세요.
:::

:::hint
(5)에서는 $d = \gcd(a, b)$로 $a = da'$, $b = db'$, $\gcd(b', a') = 1$로 쓰고, $\ell = ab'$이 (3)의 조건을 만족함을 보이세요.
:::

:::proof
아래에서 "(2)의 판정"처럼 번호만 적은 것은 이 항목의 번호이다. 정수 $u$, $v$, $q$에 대하여 $n = su$, $m = sv$이면 $n - qm = s(u - qv)$이고 $u - qv$는 정수이므로([[even-and-odd]]) $s \mid n - qm$이다. 이것을 (가)라 부른다. 또 $s \mid m$이면 모든 정수 $c$에서 $s \mid mc$이다($m = sv$이면 $mc = s(vc)$). 이것을 (나)라 부른다. 자연수 $a$, $b$에 대하여 $ab$는 자연수이다. [[prime-number]]의 (Z1)에 의해 $1 \le a$이고 $b > 0$이므로 (Z3)에 의해 $b = 1 \cdot b \le ab$이고, [[well-ordering-principle]]의 (Z6)에 의해 $0 < b \le ab$에서 $ab > 0$이기 때문이다. 이것을 (다)라 부른다.

**(1)** 정수 $k \ge 1$에 대한 명제 $P_k$를 "$\mathbb{N}$의 부분집합으로서 원소를 $k$개 갖는 모든 $S$에서 $M(S) \ne \emptyset$"이라 하고 [[mathematical-induction|수학적 귀납법]]으로 보인다. $S$는 유한집합이므로 어떤 정수 $k \ge 0$에 대하여 원소를 $k$개 갖고, $S \ne \emptyset$이므로 [[finite-set|유한집합]]의 (F2)에 의해 $k \ne 0$이고, (Z5)에 의해 $k > 0$, (Z1)에 의해 $k \ge 1$이다. 따라서 모든 $P_k$를 보이면 된다.

*기초 단계.* $S$가 원소를 $1$개 가지면 전단사 $h : \{1\} \to S$가 있고, 전사이므로 $S$의 모든 원소는 $h(1)$이다. $s_0 = h(1)$로 두면 $s_0 \in \mathbb{N}$이고, $S$의 모든 원소 $t$는 $t = s_0$이며 $s_0 = s_0 \cdot 1$이므로 $t \mid s_0$이다. 따라서 $s_0 \in M(S)$이다.

*귀납 단계.* $k \ge 1$에서 $P_k$를 가정하고, $S$가 원소를 $k + 1$개 갖는다고 하자. $k + 1 \ge 1$이므로 전단사 $\{1, \dots, k + 1\} \to S$의 $1$에서의 값으로 $S$의 원소 $b$가 있다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $S - \{b\}$는 원소를 $k$개 갖는 $\mathbb{N}$의 부분집합이므로, 귀납 가정에 의해 $m \in M(S - \{b\})$가 있다. (다)에 의해 $mb \in \mathbb{N}$이다. $t \in S$라 하자. $t = b$이면 $mb = b \cdot m$이므로 $t \mid mb$이다. $t \ne b$이면 $t \in S - \{b\}$이므로 $t \mid m$이고, (나)에 의해 $t \mid mb$이다. 따라서 $mb \in M(S)$이고 $P_{k+1}$이 성립한다.

$M(S)$는 $\mathbb{N}$의 공집합이 아닌 부분집합이므로 나머지 문장은 진술에 적은 대로 [[well-ordering-principle|정렬 원리]]의 (2)와 (1)에서 나온다. $L = \operatorname{lcm} S$로 두면 $L \in M(S)$이므로 모든 $s \in S$가 $L$을 나누고, $L$이 $M(S)$의 최소 원소이므로 모든 $m \in M(S)$에서 $L \le m$이다.

**(2)** $L = \operatorname{lcm} S$이고 $n$이 정수라 하자.

$L \mid n$이면, 모든 $s \in S$에서 $s \mid L$이므로 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $s \mid n$이다.

거꾸로 모든 $s \in S$가 $n$을 나눈다고 하자. $L$은 양의 정수이므로 [[division-theorem|나눗셈 정리]]에 의해 $n = qL + r$, $0 \le r < L$인 정수 $q$, $r$이 있다. $s \in S$이면 $s \mid n$이고 $s \mid L$이므로 (가)에 의해 $s \mid n - qL = r$이다. $r \ne 0$이라 가정하자([[proof-by-contradiction|귀류법]]). $0 \le r$이고 $r \ne 0$이므로 $r > 0$, 곧 $r \in \mathbb{N}$이고, $S$의 모든 원소가 $r$을 나누므로 $r \in M(S)$이다. 그러면 (1)에 의해 $L \le r$인데, 이것은 $r < L$과 [[well-ordering-principle]]의 (L1)에 의해 함께 성립할 수 없다. 따라서 $r = 0$이고 $n = qL$, 곧 $L \mid n$이다.

특히 $n = L$로 두면 $L = L \cdot 1$이므로 $L \mid L$이고, 따라서 모든 $s \in S$에서 $s \mid L$이다. $s$는 자연수 $L$의 양의 약수이므로 [[prime-number]]의 진술에 의해 $s \le L$이다.

**(3)** $\ell$이 진술의 조건을 만족하는 자연수이고 $L = \operatorname{lcm} S$라 하자. $\ell = \ell \cdot 1$이므로 $\ell \mid \ell$이고, 조건에서 $n = \ell$로 두면 모든 $s \in S$가 $\ell$을 나눈다. (2)에 의해 $L \mid \ell$이다. 또 (2)에 의해 모든 $s \in S$가 $L$을 나누므로, 조건에서 $n = L$로 두면 $\ell \mid L$이다. $L$은 자연수 $\ell$의 양의 약수이고 $\ell$은 자연수 $L$의 양의 약수이므로 [[prime-number]]의 진술에 의해 $L \le \ell$이고 $\ell \le L$이다. [[well-ordering-principle]]의 (L2)에 의해 $\ell = L$이다.

**(4)** 아래에서 $n$은 임의의 정수이고, 각 경우에 (3)을 쓴다.

(i) $\{a\}$의 모든 원소가 $n$을 나누는 것은 정확히 $a \mid n$일 때이다. (3)에 $\ell = a$를 넣으면 $\operatorname{lcm}\{a\} = a$이다.

(ii) $1 \notin S$이면 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해, $1 \in S$이면 $S \cup \{1\} = S$이므로 $S \cup \{1\}$은 유한집합이고, $1 \in \mathbb{N}$이며 $S \subseteq S \cup \{1\}$이므로 $\mathbb{N}$의 공집합이 아닌 부분집합이다. $n = 1 \cdot n$이므로 $1 \mid n$이다. 따라서 $S \cup \{1\}$의 모든 원소가 $n$을 나누는 것은 정확히 $S$의 모든 원소가 $n$을 나눌 때이고, (2)에 의해 그것은 정확히 $\operatorname{lcm} S \mid n$일 때이다. (3)을 집합 $S \cup \{1\}$과 $\ell = \operatorname{lcm} S$에 쓰면 $\operatorname{lcm}(S \cup \{1\}) = \operatorname{lcm} S$이다.

(iii) (2)를 $T$에 쓰면 모든 $t \in T$가 $\operatorname{lcm} T$를 나누고, $S \subseteq T$이므로 모든 $s \in S$가 $\operatorname{lcm} T$를 나눈다. (2)를 $S$와 $n = \operatorname{lcm} T$에 쓰면 $\operatorname{lcm} S \mid \operatorname{lcm} T$이다.

(iv) (ii)와 같은 까닭으로 $S \cup \{x\}$는 $\mathbb{N}$의 공집합이 아닌 유한 부분집합이다. $L = \operatorname{lcm} S$로 두면 $\{L, x\}$도 $\mathbb{N}$의 공집합이 아닌 유한 부분집합이다(원소 하나인 $\{L\}$에 (a)로 $x$를 더하거나, $x = L$이면 $\{L\}$이다). $S \cup \{x\}$의 모든 원소가 $n$을 나누는 것은 정확히 $S$의 모든 원소가 $n$을 나누고 $x \mid n$일 때이고, (2)에 의해 정확히 $L \mid n$이고 $x \mid n$일 때이며, 이것은 정확히 $\{L, x\}$의 모든 원소가 $n$을 나눌 때이므로 (2)를 $\{L, x\}$에 쓰면 정확히 $\operatorname{lcm}(L, x) \mid n$일 때이다. (3)을 집합 $S \cup \{x\}$와 $\ell = \operatorname{lcm}(L, x)$에 쓰면 $\operatorname{lcm}(S \cup \{x\}) = \operatorname{lcm}(L, x)$이다.

(v) $a \mid b$라 하자. $a \mid n$이고 $b \mid n$이면 물론 $b \mid n$이다. 거꾸로 $b \mid n$이면 추이성에 의해 $a \mid n$이다. 따라서 $\{a, b\}$의 모든 원소가 $n$을 나누는 것은 정확히 $b \mid n$일 때이고, (3)에 $\ell = b$를 넣으면 $\operatorname{lcm}(a, b) = b$이다.

**(5)** $a$, $b$는 자연수이므로 둘 다 $0$이 아니고 $d = \gcd(a, b)$가 정해지며, [[greatest-common-divisor|최대공약수]]의 (i)에 의해 $d \ge 1$이다. [[order-of-a-power|거듭제곱의 위수]]의 (2)를 그 항목의 $n$, $k$ 자리에 $b$, $a$를 넣어 쓰면(그 항목의 $d = \gcd(k, n)$이 여기의 $\gcd(a, b)$이다), $b = d \cdot b'$, $a = d \cdot a'$인 정수 $b'$, $a'$이 있고 $b'$은 자연수이며 $\gcd(b', a') = 1$이다. $a' \le 0$이면 (Z2)에 의해 $a = da' \le 0$이 되어 $a > 0$과 어긋나므로, (Z5)에 의해 $a' > 0$, 곧 $a'$도 자연수이다.

$\ell = ab'$로 두면 (다)에 의해 $\ell$은 자연수이고, $\ell = (da')b' = a'(db') = a'b$이다. $n$이 정수라 하자. $a \mid n$이고 $b \mid n$이면 $n = au$, $n = bw$인 정수 $u$, $w$가 있고, $d(a'u) = au = bw = d(b'w)$이다. $d \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $a'u = b'w$이고, 따라서 $b' \mid a'u$이다. $b'$, $a'$은 둘 다 $0$이 아니고 $\gcd(b', a') = 1$이므로 [[coprime-divides-product|곱의 한 인수와 서로소인 약수]]에 의해 $b' \mid u$이다. $u = b'z$이면 $n = ab'z = \ell z$이므로 $\ell \mid n$이다. 거꾸로 $\ell \mid n$이면, $\ell = ab' = a'b$이므로 $a \mid \ell$이고 $b \mid \ell$이며 추이성에 의해 $a \mid n$이고 $b \mid n$이다. (3)에 의해 $\operatorname{lcm}(a, b) = \ell$이고
$$\operatorname{lcm}(a, b) \cdot d = (ab')d = a(db') = ab$$
이다.

$d = 1$이면 이 등식에서 $\operatorname{lcm}(a, b) = ab$이다. 거꾸로 $\operatorname{lcm}(a, b) = ab$이면 $ab \cdot d = ab = ab \cdot 1$이고, (다)에 의해 $ab \ne 0$이므로 소거 법칙의 (2)에 의해 $d = 1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\{4, 6, 10\}$의 최소공배수]
먼저 두 수의 최대공약수를 구합니다. [[prime-number|소수]]의 진술에 의해 양의 약수는 그 수 이하이므로 하나씩 따져 보면, $4$의 양의 약수는 $1, 2, 4$, $6$의 양의 약수는 $1, 2, 3, 6$, $10$의 양의 약수는 $1, 2, 5, 10$, $12$의 양의 약수는 $1, 2, 3, 4, 6, 12$입니다. 따라서 $\gcd(4, 6) = 2$이고 $\gcd(12, 10) = 2$입니다.

(5)에 의해 $\operatorname{lcm}(4, 6) \cdot 2 = 24$이므로 $\operatorname{lcm}(4, 6) = 12$이고, 같은 방법으로 $\operatorname{lcm}(12, 10) \cdot 2 = 120$이므로 $\operatorname{lcm}(12, 10) = 60$입니다. $\{4, 6, 10\} = \{4, 6\} \cup \{10\}$이므로 (4)의 (iv)에 의해
$$\operatorname{lcm}\{4, 6, 10\} = \operatorname{lcm}(12, 10) = 60$$
입니다. 실제로 $60 = 4 \cdot 15 = 6 \cdot 10 = 10 \cdot 6$입니다. (2)에 의해 세 수가 모두 나누는 정수는 정확히 $60$의 배수입니다. 예를 들어 $90 = 6 \cdot 15 = 10 \cdot 9$는 $6$과 $10$이 나누지만 $60$의 배수가 아니고($60 < 90 < 120$), 실제로 $4$는 $90$을 나누지 않습니다. $90 = 4 \cdot 22 + 2$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $90$을 $4$로 나눈 나머지는 $0$이 아니기 때문입니다.
:::

:::counterexample[$\{2, 3, 4\}$에서 곱과 최소공배수]
(5)는 두 수에 대한 것입니다. 세 수 $2$, $3$, $4$를 모두 나누는 자연수는 $1$뿐입니다($2$의 양의 약수 $1$, $2$ 가운데 $2 \nmid 3$). 그런데 (5)에 의해 $\operatorname{lcm}(2, 3) = 6$이고($\gcd(2, 3) = 1$), $6$의 양의 약수 $1, 2, 3, 6$과 $4$의 양의 약수 $1, 2, 4$에서 $\gcd(6, 4) = 2$이므로 $\operatorname{lcm}(6, 4) \cdot 2 = 24$에서 $\operatorname{lcm}(6, 4) = 12$입니다. (4)의 (iv)에 의해
$$\operatorname{lcm}\{2, 3, 4\} = 12 \ne 24 = 2 \cdot 3 \cdot 4$$
입니다. 세 수를 모두 나누는 공약수가 $1$뿐이어도, $2$와 $4$ 두 수가 공약수 $2$를 공유하면 곱보다 작아집니다.
:::

## 확인 질문

:::check[$6$과 $10$이 모두 나누는 자연수 가운데 $100$ 이하인 것은 몇 개인가?]
$6$의 양의 약수 $1, 2, 3, 6$과 $10$의 양의 약수 $1, 2, 5, 10$에서 $\gcd(6, 10) = 2$이므로, (5)에 의해 $\operatorname{lcm}(6, 10) \cdot 2 = 60$이고 $\operatorname{lcm}(6, 10) = 30$입니다. (2)에 의해 그런 자연수는 정확히 $30$의 양의 배수 $30c$($c \in \mathbb{N}$)이고, $30 \cdot 3 = 90 \le 100 < 120 = 30 \cdot 4$이므로 $30$, $60$, $90$의 세 개입니다.
:::

:::check[$(\mathbb{Z}, +)$에서 $4\mathbb{Z} \cap 6\mathbb{Z}$는 무엇인가?]
$12\mathbb{Z}$입니다. [[subgroup-examples|부분군의 예]]의 (1)에 의해 정수 $x$가 $4\mathbb{Z} \cap 6\mathbb{Z}$에 드는 것은 정확히 $4 \mid x$이고 $6 \mid x$일 때이고, (2)에 의해 그것은 정확히 $\operatorname{lcm}(4, 6) = 12$가 $x$를 나눌 때, 곧 $x \in 12\mathbb{Z}$일 때입니다.
:::
