---
title: x 이하인 소수의 집합과 개수
title_en: The Set and Number of Primes up to x
aliases: [소수 세기, 소수 계량 함수, prime counting, prime-counting function, Pr(x)]
kind: definition
field: number-theory
msc: ["11A41", "11N05"]
level: undergrad
summary: 실수 x 에 대하여 x 이하인 소수 전체의 집합을 Pr(x) 로, 그 원소의 개수를 |Pr(x)| 로 쓴다. Pr(x) 는 유한집합이고 Pr(⌊x⌋) 와 같으며, x 가 커지면 커지고, 정수 n ≥ 2 에서 |Pr(n)| − |Pr(n − 1)| 은 n 이 소수이면 1, 아니면 0 이다. 소수 위의 합 Σ_{p≤x} f(p) 와 Σ_{x<p≤y} f(p) 를 정의하고 쪼개는 식과, 0 이상인 f 에서 Σ_{p≤N} f(p) ≤ Σ_{n=2}^N f(n) 을 진술한다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, floor-function, finite-sum-of-reals, sum-over-a-finite-set]
sources:
  - ref: stein-elementary-number-theory
    loc: 1.2.2 소절 Enumerating Primes 의 체 예 (p.12); 1.2.5 소절 How Many Primes are There?, Question 1.2.8 과 그 뒤 정의 (p.15); Table 1.1 (p.16); 1.3절 Exercises 1.2, 1.7 (p.19)
    checked: original
    note: "출처는 π(x) = #{p ∈ N : p ≤ x is a prime} 로 정의하고 π(6) = #{2, 3, 5} = 3 을 예로 든다. 이 항목은 π 를 소수의 개수에 쓰지 않고 집합 Pr(x) 와 그 원소의 개수 |Pr(x)| 로 쓴다. 출처는 Table 1.1(p.16)에 π(x) 의 값을 늘어놓고 Figures 1.1, 1.2 에 그래프를 그린다. 예 '30 이하인 소수' 는 출처의 π(6) 의 예와 같은 발상이고, 출처 1.3절 연습문제 1.2(p.19, 체로 100 까지의 소수를 늘어놓기)와 1.7 (a)(p.19, π(10000) 을 계산하기)도 같은 종류의 계산이다. 출처 1.2.2 소절(p.12)은 체(Algorithm 1.2.3)로 40 보다 작은 소수 2, 3, 5, …, 37 을 늘어놓으며, 이 목록은 예 '30 이하인 소수' 의 열 개를 모두 포함한다."
  - ref: mestrovic-infinitude-of-primes-survey
    loc: 2.3절의 문단 (p.16); 2.4절 Remarks (p.21)
    checked: original
    note: "출처는 π(x) 를 'the prime-counting function defined as the number of primes not exceeding x (x is any real number)' 라 적는다(p.16). 21쪽의 Remarks 는 π(x) ≥ log x/(2 log 2) 를 적으며 이것은 에르되시의 소수 개수의 아래 어림 항목의 (3)이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
소수는 [[prime-number|소수]]의 것이고, 유한집합, $\{1, \dots, n\}$과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. 실수의 순서는 [[real-order-axioms|실수의 순서 공리]]와 [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, (K7)에 의해 정수는 실수이며 순서의 (10)에 의해 정수 사이의 부등식은 정수로 읽으나 실수로 읽으나 같다. 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이고, 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

**정의.** 실수 $x$에 대하여 $x$ 이하인 소수 전체의 집합을
$$
\begin{aligned}
\operatorname{Pr}(x) = \{p \in \mathbb{N} : {}&p\text{는 소수이고} \\
&p \le x\}
\end{aligned}
$$
로 쓴다. 아래 (1)에 의해 $\operatorname{Pr}(x)$는 유한집합이고, 그 원소의 개수 $|\operatorname{Pr}(x)|$를 **$x$ 이하인 소수의 개수**라 한다.

**소수 위의 합.** $x \le y$인 실수 $x$, $y$에 대하여 $\operatorname{Pr}(y) - \operatorname{Pr}(x)$도 유한집합이다(아래 (5)). 소수 $p$마다 실수 $f(p)$가 $p$에 대한 식이나 소수 전체의 집합을 포함하는 집합 위의 실숫값 함수로 정해져 있을 때
$$
\begin{aligned}
\sum_{p \le x} f(p) &= \sum_{p \in \operatorname{Pr}(x)} f(p), \\
\sum_{x < p \le y} f(p) &= \sum_{p \in \operatorname{Pr}(y) - \operatorname{Pr}(x)} f(p)
\end{aligned}
$$
로 쓴다. 합의 첨자 $p$는 기호 안에서만 쓰는 이름이고, 이 두 기호에서 $p$는 늘 소수 위를 움직인다.

다음이 성립한다. 아래에서 $x$, $y$는 실수이다.

1. (유한집합)
   - (i) $\operatorname{Pr}(x) = \operatorname{Pr}(\lfloor x \rfloor)$이다.
   - (ii) $x < 2$이면 $\operatorname{Pr}(x) = \emptyset$이다.
   - (iii) $N$이 자연수이면 $\operatorname{Pr}(N) \subseteq \{1, \dots, N\} - \{1\}$이고, $\operatorname{Pr}(N)$은 유한집합이며 $|\operatorname{Pr}(N)| \le N - 1$이다.
   - (iv) 따라서 $\operatorname{Pr}(x)$는 유한집합이다.
2. (단조성) $x \le y$이면 $\operatorname{Pr}(x) \subseteq \operatorname{Pr}(y)$이고 $|\operatorname{Pr}(x)| \le |\operatorname{Pr}(y)|$이다.
3. (한 칸씩) $n \ge 2$인 정수 $n$에 대하여 다음이 성립한다.
   - (i) $n$이 소수이면 $n \notin \operatorname{Pr}(n-1)$이고 $\operatorname{Pr}(n) = \operatorname{Pr}(n-1) \cup \{n\}$이며 $|\operatorname{Pr}(n)| = |\operatorname{Pr}(n-1)| + 1$이다.
   - (ii) $n$이 소수가 아니면 $\operatorname{Pr}(n) = \operatorname{Pr}(n-1)$이고 $|\operatorname{Pr}(n)| = |\operatorname{Pr}(n-1)|$이다.
   - (iii) 따라서 $|\operatorname{Pr}(n)| - |\operatorname{Pr}(n-1)|$은 $0$이거나 $1$이고, $1$인 것은 정확히 $n$이 소수일 때이다.
4. (소수 위의 합의 기본 성질)
   - (i) $\sum_{p \le x} 1 = |\operatorname{Pr}(x)|$이다. $x < 2$이면 $\sum_{p \le x} f(p) = 0$이다.
   - (ii) $n \ge 2$인 정수 $n$에 대하여, $n$이 소수이면 $\sum_{p \le n} f(p) = \sum_{p \le n-1} f(p) + f(n)$이고, $n$이 소수가 아니면 $\sum_{p \le n} f(p) = \sum_{p \le n-1} f(p)$이다.
   - (iii) $\sum_{p \le x} f(p) = \sum_{p \le \lfloor x \rfloor} f(p)$이다.
5. (구간 위의 합) $x \le y$라 하자.
   - (i) $\operatorname{Pr}(y) - \operatorname{Pr}(x)$는 $x < p \le y$인 소수 $p$ 전체의 집합이고 유한집합이다.
   - (ii) $\sum_{p \le y} f(p) = \sum_{p \le x} f(p) + \sum_{x < p \le y} f(p)$이다.
   - (iii) 모든 소수 $p$에서 $0 \le f(p)$이면 $0 \le \sum_{x < p \le y} f(p)$이고 $\sum_{p \le x} f(p) \le \sum_{p \le y} f(p)$이다.
6. (정수 위의 합과 비교) $N$이 자연수이고, $2 \le n \le N$인 정수 $n$마다 실수 $f(n)$이 $n$에 대한 식이나 그런 정수 전체를 포함하는 집합 위의 실숫값 함수로 정해져 있으며 모두 $0$ 이상이면
   $$
   \sum_{p \le N} f(p) \le \sum_{n=2}^{N} f(n)
   $$
   이다. 오른쪽은 [[finite-sum-of-reals|실수의 유한 합]]의 합이다($N = 1$이면 빈 합 $0$이다).
:::

:::english
Primes are as in the entry on prime numbers, and finite sets, $\{1, \dots, n\}$ and the number of elements $|A|$ are as in the entries on finite sets and on the uniqueness of the number of elements. The order of real numbers is as in the entries on the order axioms and the order properties of real numbers; by (K7) integers are real numbers, and by (10) of the order properties an inequality between integers means the same whether read for integers or for real numbers. The floor $\lfloor x \rfloor$ is as in the entry on the floor function, and the sum $\sum_{x \in A}$ over a finite set is as in the entry on sums over a finite set.

**Definition.** For a real number $x$, write
$$
\begin{aligned}
\operatorname{Pr}(x) = \{p \in \mathbb{N} : {}&p \text{ is prime and} \\
&p \le x\}
\end{aligned}
$$
for the set of all primes at most $x$. By (1) below, $\operatorname{Pr}(x)$ is a finite set, and its number of elements $|\operatorname{Pr}(x)|$ is called the **number of primes up to $x$**.

**Sums over primes.** For real numbers $x \le y$, $\operatorname{Pr}(y) - \operatorname{Pr}(x)$ is also a finite set ((5) below). When for each prime $p$ a real number $f(p)$ is given by an expression in $p$ or by a real-valued function on a set containing all primes, write
$$
\begin{aligned}
\sum_{p \le x} f(p) &= \sum_{p \in \operatorname{Pr}(x)} f(p), \\
\sum_{x < p \le y} f(p) &= \sum_{p \in \operatorname{Pr}(y) - \operatorname{Pr}(x)} f(p).
\end{aligned}
$$
The summation index $p$ is a name used only inside the symbol, and in these two symbols $p$ always runs over primes.

The following hold. Below, $x$ and $y$ are real numbers.

1. (Finite sets)
   - (i) $\operatorname{Pr}(x) = \operatorname{Pr}(\lfloor x \rfloor)$.
   - (ii) If $x < 2$, then $\operatorname{Pr}(x) = \emptyset$.
   - (iii) If $N$ is a natural number, then $\operatorname{Pr}(N) \subseteq \{1, \dots, N\} - \{1\}$, $\operatorname{Pr}(N)$ is a finite set, and $|\operatorname{Pr}(N)| \le N - 1$.
   - (iv) Hence $\operatorname{Pr}(x)$ is a finite set.
2. (Monotonicity) If $x \le y$, then $\operatorname{Pr}(x) \subseteq \operatorname{Pr}(y)$ and $|\operatorname{Pr}(x)| \le |\operatorname{Pr}(y)|$.
3. (One step at a time) For an integer $n \ge 2$:
   - (i) If $n$ is prime, then $n \notin \operatorname{Pr}(n-1)$, $\operatorname{Pr}(n) = \operatorname{Pr}(n-1) \cup \{n\}$, and $|\operatorname{Pr}(n)| = |\operatorname{Pr}(n-1)| + 1$.
   - (ii) If $n$ is not prime, then $\operatorname{Pr}(n) = \operatorname{Pr}(n-1)$ and $|\operatorname{Pr}(n)| = |\operatorname{Pr}(n-1)|$.
   - (iii) Hence $|\operatorname{Pr}(n)| - |\operatorname{Pr}(n-1)|$ is $0$ or $1$, and it is $1$ exactly when $n$ is prime.
4. (Basic properties of sums over primes)
   - (i) $\sum_{p \le x} 1 = |\operatorname{Pr}(x)|$. If $x < 2$, then $\sum_{p \le x} f(p) = 0$.
   - (ii) For an integer $n \ge 2$: if $n$ is prime, then $\sum_{p \le n} f(p) = \sum_{p \le n-1} f(p) + f(n)$; if $n$ is not prime, then $\sum_{p \le n} f(p) = \sum_{p \le n-1} f(p)$.
   - (iii) $\sum_{p \le x} f(p) = \sum_{p \le \lfloor x \rfloor} f(p)$.
5. (Sums over an interval) Let $x \le y$.
   - (i) $\operatorname{Pr}(y) - \operatorname{Pr}(x)$ is the set of all primes $p$ with $x < p \le y$, and it is a finite set.
   - (ii) $\sum_{p \le y} f(p) = \sum_{p \le x} f(p) + \sum_{x < p \le y} f(p)$.
   - (iii) If $0 \le f(p)$ for every prime $p$, then $0 \le \sum_{x < p \le y} f(p)$ and $\sum_{p \le x} f(p) \le \sum_{p \le y} f(p)$.
6. (Comparison with a sum over integers) If $N$ is a natural number and for each integer $n$ with $2 \le n \le N$ a real number $f(n)$ is given by an expression in $n$ or by a real-valued function on a set containing all such integers, and all of them are at least $0$, then
   $$
   \sum_{p \le N} f(p) \le \sum_{n=2}^{N} f(n).
   $$
   The right side is the sum of the entry on finite sums of reals (the empty sum $0$ if $N = 1$).
:::

## 직관

수직선 위에 소수 $2, 3, 5, 7, 11, \dots$에 깃발을 꽂아 두고 $x$를 왼쪽에서 오른쪽으로 옮기면, $\operatorname{Pr}(x)$는 $x$ 왼쪽(과 $x$ 위)에 있는 깃발의 모임입니다. $x$가 정수 사이를 움직이는 동안에는 새 깃발을 지나지 않으므로 $\operatorname{Pr}(x)$가 바뀌지 않고((1)의 (i)), 정수 $n$에 닿을 때 그 자리에 깃발이 있으면 하나가 늘어납니다((3)). 깃발은 한 자리에 하나뿐이므로 한 칸에 늘어나는 개수는 $0$ 아니면 $1$입니다.

## 증명

:::idea
소수는 $2$ 이상인 정수이므로, "$p \le x$"는 "$p \le \lfloor x \rfloor$"와 같고 $\operatorname{Pr}(N)$은 $\{2, \dots, N\}$ 안에 들어간다. 나머지는 유한집합에 원소 하나를 더하는 식과 서로소인 합집합 위의 합으로 나온다.
:::

:::hint
소수 $p$는 $p \ne 1$인 자연수이므로 (Z1)에 의해 $2 \le p$입니다. (1)의 (i)는 바닥 함수의 (1)의 (i)를 정수 $p$에 쓰면 됩니다.
:::

:::proof
먼저 소수 $p$는 $2 \le p$를 만족한다. $p$는 자연수이므로 $1 \le p$이고, $1$은 소수가 아니므로([[prime-number|소수]]의 진술) $p \ne 1$이다. 따라서 $1 < p$이고 (Z1)에 의해 $2 \le p$이다.

**(1)** (i) 자연수 $p$는 정수이므로 [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $p \le x$인 것은 정확히 $p \le \lfloor x \rfloor$일 때이다. 따라서 두 집합의 원소는 같다.

(ii) $p \in \operatorname{Pr}(x)$라면 $2 \le p \le x < 2$가 되어 순서의 추이성에 의해 $2 < 2$이고, 이것은 순서 공리와 어긋난다. 따라서 $\operatorname{Pr}(x)$는 원소가 없다.

(iii) $p \in \operatorname{Pr}(N)$이면 $1 \le p \le N$이므로 $p \in \{1, \dots, N\}$이고 $p \ne 1$이다. 그래서 $\operatorname{Pr}(N) \subseteq \{1, \dots, N\} - \{1\}$이다. (F2)에 의해 $\{1, \dots, N\}$은 원소를 $N = (N - 1) + 1$개 갖고 $1$을 원소로 가지므로, [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $\{1, \dots, N\} - \{1\}$은 원소를 $N - 1$개 갖는다. [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $\operatorname{Pr}(N)$은 유한집합이고 $|\operatorname{Pr}(N)| \le N - 1$이다.

(iv) $x < 2$이면 (ii)에 의해 $\operatorname{Pr}(x) = \emptyset$이고 (F2)에 의해 유한집합이다. $2 \le x$이면 바닥 함수의 (1)의 (i)에 의해 $2 \le \lfloor x \rfloor$이므로 $\lfloor x \rfloor$는 자연수이고, (i)과 (iii)에 의해 $\operatorname{Pr}(x) = \operatorname{Pr}(\lfloor x \rfloor)$는 유한집합이다.

**(2)** $p \in \operatorname{Pr}(x)$이면 $p \le x \le y$이므로 $p \le y$이고 $p \in \operatorname{Pr}(y)$이다. $\operatorname{Pr}(y)$는 (1)에 의해 원소를 $|\operatorname{Pr}(y)|$개 갖는 집합이므로, 유한집합의 부분집합의 (1)에 의해 $|\operatorname{Pr}(x)| \le |\operatorname{Pr}(y)|$이다.

**(3)** 정수 $p$에 대하여 $p \le n$인 것은 정확히 $p \le n - 1$이거나 $p = n$일 때이다. 실제로 $p \le n - 1$이면 (L3)과 (Z6)에 의해 $p < n$이고, 거꾸로 $p < n$이면 (Z1)에 의해 $p + 1 \le n$, 곧 (Z7)에 의해 $p \le n - 1$이다. 따라서 $\operatorname{Pr}(n)$의 원소는 $\operatorname{Pr}(n-1)$의 원소와, $n$이 소수일 때의 $n$뿐이다. 곧 $\operatorname{Pr}(n) = \operatorname{Pr}(n-1) \cup \{q \in \{n\} : q\text{는 소수}\}$이다. 또 $n - 1 < n$이므로 (L1)에 의해 $n \le n - 1$이 아니고, $n \notin \operatorname{Pr}(n-1)$이다.

(i) $n$이 소수이면 위 식에서 $\operatorname{Pr}(n) = \operatorname{Pr}(n-1) \cup \{n\}$이다. $\operatorname{Pr}(n-1)$은 원소를 $|\operatorname{Pr}(n-1)|$개 갖고 $n \notin \operatorname{Pr}(n-1)$이므로, 원소 하나를 더하거나 빼기의 (a)에 의해 $\operatorname{Pr}(n)$은 원소를 $|\operatorname{Pr}(n-1)| + 1$개 갖는다.

(ii) $n$이 소수가 아니면 위 식의 $\{q \in \{n\} : q\text{는 소수}\}$가 공집합이므로 $\operatorname{Pr}(n) = \operatorname{Pr}(n-1)$이다.

(iii) (i)과 (ii)에서 바로 나온다. $n$이 소수가 아니면 차는 $0$이고 (L3)에 의해 $0 \ne 1$이다.

**(4)** (i) [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)에 의해 $\sum_{p \in \operatorname{Pr}(x)} 1 = |\operatorname{Pr}(x)|$이다. $x < 2$이면 (1)의 (ii)와 그 항목의 (1)의 (ii)에 의해 합은 $0$이다.

(ii) $n$이 소수이면 (3)의 (i)에 의해 $\operatorname{Pr}(n)$은 서로소인 두 집합 $\operatorname{Pr}(n-1)$과 $\{n\}$의 합집합이므로, 유한집합 위의 합의 (5)의 (i)과 (1)의 (iii)에 의해
$$
\sum_{p \le n} f(p) = \sum_{p \le n-1} f(p) + f(n)
$$
이다. $n$이 소수가 아니면 (3)의 (ii)에 의해 두 합은 같은 집합 위의 합이다.

(iii) (1)의 (i)에 의해 두 합은 같은 집합 위의 합이다.

**(5)** (i) $p \in \operatorname{Pr}(y) - \operatorname{Pr}(x)$인 것은 정확히 $p$가 $p \le y$인 소수이고 $p \le x$가 아닐 때, 곧 순서 공리의 삼분법에 의해 $x < p \le y$인 소수일 때이다. 이 집합은 유한집합 $\operatorname{Pr}(y)$의 부분집합이므로 유한집합의 부분집합의 (1)에 의해 유한집합이다.

(ii) (2)에 의해 $\operatorname{Pr}(x) \subseteq \operatorname{Pr}(y)$이므로 유한집합 위의 합의 (5)의 (ii)를 $E = \operatorname{Pr}(x)$, $A = \operatorname{Pr}(y)$로 쓰면 된다.

(iii) 유한집합 위의 합의 (4)의 (ii)에 의해 $0 \le \sum_{x < p \le y} f(p)$이고, 이것을 (ii)에 넣으면 둘째 부등식이 나온다.

**(6)** $I = \{n \in \mathbb{Z} : 2 \le n \le N\}$로 두면 $I = \{1, \dots, N\} - \{1\}$이고(정수 $n$에 대하여 $n \ne 1$이고 $1 \le n$인 것은 (Z1)에 의해 정확히 $2 \le n$일 때이다), (1)의 (iii)에 의해 $\operatorname{Pr}(N) \subseteq I$이다. $I - \operatorname{Pr}(N)$의 원소 $n$에서 $0 \le f(n)$이므로 유한집합 위의 합의 (5)의 (iii)에 의해 $\sum_{p \le N} f(p) \le \sum_{n \in I} f(n)$이다. $1 \le 2$이고 $2 - 1 \le N$이므로 그 항목의 (2)의 (i)에 의해 $\sum_{n \in I} f(n) = \sum_{n=2}^{N} f(n)$이다.
:::

## 예시와 반례

:::example[30 이하인 소수]
$2$부터 $30$까지의 정수 가운데 소수는
$$
2, 3, 5, 7, 11, 13, 17, 19, 23, 29
$$
이므로 $\operatorname{Pr}(30)$은 이 열 개의 수의 집합이고 $|\operatorname{Pr}(30)| = 10$입니다. $\lfloor 30.7 \rfloor = 30$이므로 (1)의 (i)에 의해 $\operatorname{Pr}(30.7)$도 같은 집합입니다. $31$은 소수이므로 (3)의 (i)에 의해 $|\operatorname{Pr}(31)| = 11$이고, $32 = 2 \cdot 16$은 소수가 아니므로 $|\operatorname{Pr}(32)| = 11$입니다.
:::

:::example[소수의 역수의 합]
$f(p) = \dfrac{1}{p}$로 두면
$$
\sum_{p \le 10} \frac{1}{p} = \frac{1}{2} + \frac{1}{3} + \frac{1}{5} + \frac{1}{7} = \frac{247}{210}
$$
입니다. (5)의 (ii)에 의해 $\sum_{p \le 30} \dfrac{1}{p} = \dfrac{247}{210} + \sum_{10 < p \le 30} \dfrac{1}{p}$이고, 오른쪽 둘째 합은 $11, 13, 17, 19, 23, 29$의 역수의 합입니다.
:::

:::counterexample[x 가 커져도 개수가 늘지 않는 구간]
(2)의 부등식을 "$x < y$이면 $|\operatorname{Pr}(x)| < |\operatorname{Pr}(y)|$"로 강하게 할 수는 없습니다. $24, 25, 26, 27, 28$은 모두 소수가 아니므로(각각 $2 \cdot 12$, $5 \cdot 5$, $2 \cdot 13$, $3 \cdot 9$, $2 \cdot 14$) (3)의 (ii)를 거듭 쓰면 $|\operatorname{Pr}(23)| = |\operatorname{Pr}(28)| = 9$입니다.
:::

## 확인 질문

:::check[$|\operatorname{Pr}(1)|$과 $|\operatorname{Pr}(2)|$는?]
$1 < 2$이므로 (1)의 (ii)에 의해 $\operatorname{Pr}(1) = \emptyset$이고 $|\operatorname{Pr}(1)| = 0$입니다. $2$는 소수이므로 (3)의 (i)에 의해 $|\operatorname{Pr}(2)| = 1$입니다. 이때 (1)의 (iii)의 부등식 $|\operatorname{Pr}(N)| \le N - 1$은 $N = 1$, $N = 2$에서 모두 등호입니다.
:::

:::check[$|\operatorname{Pr}(n)| - |\operatorname{Pr}(n-1)|$이 $n = 2$부터 $n = 10$까지 $1$인 $n$은 몇 개인가?]
(3)의 (iii)에 의해 그런 $n$은 $2$부터 $10$까지의 소수 $2, 3, 5, 7$이므로 네 개입니다. 이 차들을 모두 더하면 $|\operatorname{Pr}(10)| - |\operatorname{Pr}(1)| = 4 - 0$이 됩니다.
:::
